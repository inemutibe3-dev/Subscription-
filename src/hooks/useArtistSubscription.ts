import { useEffect, useMemo } from 'react';
import {
  useAccount,
  useBalance,
  useReadContract,
  useSwitchChain,
  useWaitForTransactionReceipt,
  useWriteContract,
} from 'wagmi';
import { type Address, erc20Abi, formatEther, formatUnits, parseEther, parseUnits } from 'viem';
import {
  SEPOLIA_USDC_ADDRESS,
  SUBSCRIPTION_CONTRACT_ABI,
  SUBSCRIPTION_CONTRACT_ADDRESS,
  SUBSCRIPTION_FUNCTION_NAME,
  USDC_DECIMALS,
  isContractConfigured,
} from '../config/contract.ts';
import { TARGET_CHAIN } from '../config/wagmi.ts';

export type PaymentAsset = 'USDC' | 'ETH';

function formatReadableError(error: unknown): string {
  if (!error) return '';
  const message =
    error instanceof Error ? error.message : typeof error === 'string' ? error : 'Transaction failed';

  if (/user rejected|user denied|rejected the request/i.test(message)) {
    return 'Transaction signature was cancelled in your wallet.';
  }
  if (/insufficient funds|exceeds balance/i.test(message)) {
    return 'Insufficient Sepolia balance to cover the transaction and gas fees.';
  }
  if (/chain mismatch|wrong chain|network/i.test(message)) {
    return 'Please switch your wallet network to Ethereum Sepolia (11155111).';
  }
  const shortMatch = message.match(/Details:\s*(.+)/);
  if (shortMatch?.[1]) {
    return shortMatch[1].slice(0, 160);
  }
  return message.split('\n')[0].slice(0, 160);
}

export function useArtistSubscription(
  artistContractId: number,
  requiredUsdcAmount: string,
  activeContractAddress?: Address
) {
  const contractAddress = activeContractAddress ?? SUBSCRIPTION_CONTRACT_ADDRESS;
  const configured = isContractConfigured(contractAddress);

  const { address, chainId, isConnected } = useAccount();
  const isWrongChain = isConnected && chainId !== TARGET_CHAIN.id;

  const {
    data: ethBalanceData,
    isLoading: isEthBalanceLoading,
  } = useBalance({
    address,
    chainId: TARGET_CHAIN.id,
    query: { enabled: Boolean(address) },
  });

  const {
    data: usdcBalanceRaw,
    isLoading: isUsdcBalanceLoading,
    refetch: refetchUsdcBalance,
  } = useReadContract({
    address: SEPOLIA_USDC_ADDRESS,
    abi: erc20Abi,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    chainId: TARGET_CHAIN.id,
    query: { enabled: Boolean(address && !isWrongChain) },
  });

  const {
    data: usdcAllowanceRaw,
    isLoading: isAllowanceLoading,
    refetch: refetchAllowance,
  } = useReadContract({
    address: SEPOLIA_USDC_ADDRESS,
    abi: erc20Abi,
    functionName: 'allowance',
    args: address && configured ? [address, contractAddress] : undefined,
    chainId: TARGET_CHAIN.id,
    query: { enabled: Boolean(address && configured && !isWrongChain) },
  });

  const { switchChain, isPending: isSwitchingChain } = useSwitchChain();

  const {
    data: onChainSubscribed,
    refetch: refetchSubscription,
  } = useReadContract({
    address: contractAddress,
    abi: SUBSCRIPTION_CONTRACT_ABI,
    functionName: 'isSubscribed',
    args: address ? [address, BigInt(artistContractId)] : undefined,
    chainId: TARGET_CHAIN.id,
    query: {
      enabled: Boolean(address && configured && !isWrongChain),
    },
  });

  // 1. USDC Approval transaction state
  const {
    data: approveTxHash,
    error: approveWriteError,
    isPending: isApproveSigning,
    writeContract: writeApproveContract,
    reset: resetApprove,
  } = useWriteContract();

  const {
    isLoading: isApproveConfirming,
    isSuccess: isApproveConfirmed,
    error: approveReceiptError,
  } = useWaitForTransactionReceipt({
    hash: approveTxHash,
    chainId: TARGET_CHAIN.id,
    query: { enabled: Boolean(approveTxHash) },
  });

  useEffect(() => {
    if (isApproveConfirmed) {
      refetchAllowance();
    }
  }, [isApproveConfirmed, refetchAllowance]);

  // 2. Subscription contract execution state
  const {
    data: txHash,
    error: writeError,
    isPending: isSigning,
    writeContract,
    reset: resetWrite,
  } = useWriteContract();

  const {
    isLoading: isConfirming,
    isSuccess: isConfirmed,
    error: receiptError,
  } = useWaitForTransactionReceipt({
    hash: txHash,
    chainId: TARGET_CHAIN.id,
    query: { enabled: Boolean(txHash) },
  });

  useEffect(() => {
    if (isConfirmed) {
      refetchUsdcBalance();
      refetchAllowance();
      refetchSubscription();
    }
  }, [isConfirmed, refetchUsdcBalance, refetchAllowance, refetchSubscription]);

  const parsedRequiredUsdc = useMemo(() => {
    try {
      return parseUnits(requiredUsdcAmount || '0', USDC_DECIMALS);
    } catch {
      return 0n;
    }
  }, [requiredUsdcAmount]);

  const currentAllowance = usdcAllowanceRaw ?? 0n;
  const needsUsdcApproval =
    parsedRequiredUsdc > 0n && currentAllowance < parsedRequiredUsdc;

  const formattedEthBalance = useMemo(() => {
    if (!ethBalanceData?.value) return '0.0000';
    return Number(formatEther(ethBalanceData.value)).toFixed(4);
  }, [ethBalanceData]);

  const formattedUsdcBalance = useMemo(() => {
    if (usdcBalanceRaw === undefined) return '0.00';
    return Number(formatUnits(usdcBalanceRaw, USDC_DECIMALS)).toFixed(2);
  }, [usdcBalanceRaw]);

  const formattedUsdcAllowance = useMemo(() => {
    if (usdcAllowanceRaw === undefined) return '0.00';
    return Number(formatUnits(usdcAllowanceRaw, USDC_DECIMALS)).toFixed(2);
  }, [usdcAllowanceRaw]);

  const approveUsdc = () => {
    if (!configured || !isConnected || isWrongChain || parsedRequiredUsdc <= 0n) return;
    writeApproveContract({
      address: SEPOLIA_USDC_ADDRESS,
      abi: erc20Abi,
      functionName: 'approve',
      args: [contractAddress, parsedRequiredUsdc],
      chainId: TARGET_CHAIN.id,
    });
  };

  const subscribe = (tierId: number, priceEth: string, paymentAsset: PaymentAsset) => {
    if (!configured || !isConnected || isWrongChain) return;
    if (paymentAsset === 'USDC' && needsUsdcApproval) return;

    writeContract({
      address: contractAddress,
      abi: SUBSCRIPTION_CONTRACT_ABI,
      functionName: SUBSCRIPTION_FUNCTION_NAME,
      args: [BigInt(artistContractId), BigInt(tierId)],
      value: paymentAsset === 'ETH' ? parseEther(priceEth) : undefined,
      chainId: TARGET_CHAIN.id,
    });
  };

  const switchToSepolia = () => {
    switchChain({ chainId: TARGET_CHAIN.id });
  };

  const approveErrorMessage = formatReadableError(approveWriteError || approveReceiptError);
  const errorMessage = formatReadableError(writeError || receiptError);

  return {
    address,
    isConnected,
    isWrongChain,
    formattedEthBalance,
    isEthBalanceLoading,
    formattedUsdcBalance,
    isUsdcBalanceLoading,
    formattedUsdcAllowance,
    isAllowanceLoading,
    needsUsdcApproval,
    contractAddress,
    configured,
    onChainSubscribed: Boolean(onChainSubscribed),
    refetchSubscription,
    approveUsdc,
    isApproveSigning,
    isApproveConfirming,
    isApproveConfirmed,
    approveTxHash,
    approveErrorMessage,
    resetApprove,
    subscribe,
    switchToSepolia,
    isSwitchingChain,
    isSigning,
    isConfirming,
    isConfirmed,
    txHash,
    errorMessage,
    resetWrite,
  };
}
