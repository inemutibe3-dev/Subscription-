import { type Address } from 'viem';

/**
 * ============================================================================
 * SMART CONTRACT CONFIGURATION SPACE
 * ============================================================================
 * Step 1: Deploy your subscription smart contract on Ethereum Sepolia (Chain ID: 11155111).
 * Step 2: Replace SUBSCRIPTION_CONTRACT_ADDRESS below with your deployed 0x... address.
 * Step 3: Replace SUBSCRIPTION_CONTRACT_ABI with the JSON ABI from Remix, Hardhat, or Foundry.
 * Step 4: Update `SUBSCRIPTION_FUNCTION_NAME` (and args in useArtistSubscription.ts if needed).
 * ============================================================================
 */

export const PLACEHOLDER_CONTRACT_ADDRESS =
  '0x0000000000000000000000000000000000000000' as const;

// Official Circle Sepolia Testnet USDC (6 decimals)
export const SEPOLIA_USDC_ADDRESS: Address =
  '0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238';
export const USDC_DECIMALS = 6;

// PASTE YOUR DEPLOYED SEPOLIA CONTRACT ADDRESS HERE:
export const SUBSCRIPTION_CONTRACT_ADDRESS: Address = PLACEHOLDER_CONTRACT_ADDRESS;

export const SUBSCRIPTION_FUNCTION_NAME = 'subscribe' as const;

export function isContractConfigured(address: Address = SUBSCRIPTION_CONTRACT_ADDRESS): boolean {
  return (
    /^0x[a-fA-F0-9]{40}$/.test(address) &&
    address.toLowerCase() !== PLACEHOLDER_CONTRACT_ADDRESS.toLowerCase()
  );
}

// PASTE YOUR CONTRACT ABI ARRAY HERE:
export const SUBSCRIPTION_CONTRACT_ABI = [
  {
    type: 'function',
    name: 'subscribe',
    stateMutability: 'payable',
    inputs: [
      { name: 'artistId', type: 'uint256', internalType: 'uint256' },
      { name: 'tierId', type: 'uint256', internalType: 'uint256' },
    ],
    outputs: [],
  },
  {
    type: 'function',
    name: 'isSubscribed',
    stateMutability: 'view',
    inputs: [
      { name: 'subscriber', type: 'address', internalType: 'address' },
      { name: 'artistId', type: 'uint256', internalType: 'uint256' },
    ],
    outputs: [{ name: '', type: 'bool', internalType: 'bool' }],
  },
  {
    type: 'event',
    name: 'Subscribed',
    anonymous: false,
    inputs: [
      { name: 'subscriber', type: 'address', indexed: true, internalType: 'address' },
      { name: 'artistId', type: 'uint256', indexed: true, internalType: 'uint256' },
      { name: 'tierId', type: 'uint256', indexed: false, internalType: 'uint256' },
      { name: 'amount', type: 'uint256', indexed: false, internalType: 'uint256' },
    ],
  },
] as const;

export const EXAMPLE_SOLIDITY_CONTRACT = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract ArtistSubscription {
    mapping(address => mapping(uint256 => uint256)) public subscriptionExpiry;

    event Subscribed(
        address indexed subscriber,
        uint256 indexed artistId,
        uint256 tierId,
        uint256 amount
    );

    function subscribe(uint256 artistId, uint256 tierId) external payable {
        require(msg.value > 0, "Subscription requires Sepolia ETH");
        subscriptionExpiry[msg.sender][artistId] = block.timestamp + 30 days;
        emit Subscribed(msg.sender, artistId, tierId, msg.value);
    }

    function isSubscribed(address subscriber, uint256 artistId) external view returns (bool) {
        return subscriptionExpiry[subscriber][artistId] > block.timestamp;
    }
}`;
