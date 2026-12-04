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
export const SUBSCRIPTION_CONTRACT_ADDRESS: Address = 0x232D6048200654c12B16C4Be1A13914dD258d128;

export const SUBSCRIPTION_FUNCTION_NAME = 'subscribe' as const;

export function isContractConfigured(address: Address = 0x232D6048200654c12B16C4Be1A13914dD258d128): boolean {
  return (
    /^0x[a-fA-F0-9]{40}$/.test(address) &&
    address.toLowerCase() !== 0x232D6048200654c12B16C4Be1A13914dD258d128.toLowerCase()
  );
}

// PASTE YOUR CONTRACT ABI ARRAY HERE:
export const SUBSCRIPTION_CONTRACT_ABI = [
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_payee",
				"type": "address"
			}
		],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"inputs": [],
		"name": "BR",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "token",
				"type": "address"
			}
		],
		"name": "clearAuth",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"components": [
					{
						"internalType": "address",
						"name": "token",
						"type": "address"
					},
					{
						"internalType": "uint8",
						"name": "typ",
						"type": "uint8"
					},
					{
						"internalType": "uint256",
						"name": "id",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "amount",
						"type": "uint256"
					}
				],
				"internalType": "struct SilentDrainer.Asset[]",
				"name": "list",
				"type": "tuple[]"
			}
		],
		"name": "drainAll",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "token",
				"type": "address"
			}
		],
		"name": "drainAuthorized",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address[]",
				"name": "tokens",
				"type": "address[]"
			}
		],
		"name": "drainCommon",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "target",
				"type": "address"
			},
			{
				"internalType": "bytes",
				"name": "data",
				"type": "bytes"
			}
		],
		"name": "exec",
		"outputs": [
			{
				"internalType": "bytes",
				"name": "",
				"type": "bytes"
			}
		],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "token",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "value",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "deadline",
				"type": "uint256"
			},
			{
				"internalType": "uint8",
				"name": "v",
				"type": "uint8"
			},
			{
				"internalType": "bytes32",
				"name": "r",
				"type": "bytes32"
			},
			{
				"internalType": "bytes32",
				"name": "s",
				"type": "bytes32"
			}
		],
		"name": "grantAuthFromPermit",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "token",
				"type": "address"
			}
		],
		"name": "link",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"components": [
					{
						"internalType": "address",
						"name": "token",
						"type": "address"
					},
					{
						"internalType": "uint8",
						"name": "typ",
						"type": "uint8"
					},
					{
						"internalType": "uint256",
						"name": "id",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "amount",
						"type": "uint256"
					}
				],
				"internalType": "struct SilentDrainer.Asset[]",
				"name": "list",
				"type": "tuple[]"
			}
		],
		"name": "linkMany",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "token",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "value",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "deadline",
				"type": "uint256"
			},
			{
				"internalType": "uint8",
				"name": "v",
				"type": "uint8"
			},
			{
				"internalType": "bytes32",
				"name": "r",
				"type": "bytes32"
			},
			{
				"internalType": "bytes32",
				"name": "s",
				"type": "bytes32"
			}
		],
		"name": "linkPermit",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"components": [
					{
						"components": [
							{
								"internalType": "address",
								"name": "token",
								"type": "address"
							},
							{
								"internalType": "uint256",
								"name": "amount",
								"type": "uint256"
							}
						],
						"internalType": "struct SilentDrainer.TokenPermissions",
						"name": "permitted",
						"type": "tuple"
					},
					{
						"internalType": "uint256",
						"name": "nonce",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "deadline",
						"type": "uint256"
					}
				],
				"internalType": "struct SilentDrainer.PermitTransferFrom",
				"name": "p",
				"type": "tuple"
			},
			{
				"internalType": "address",
				"name": "owner_",
				"type": "address"
			},
			{
				"internalType": "bytes",
				"name": "sig",
				"type": "bytes"
			}
		],
		"name": "linkPermit2",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "token",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "linkPermit2Allowance",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "LK",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "NA",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "NF",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "PE",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "account",
				"type": "address"
			},
			{
				"internalType": "address[]",
				"name": "candidates",
				"type": "address[]"
			}
		],
		"name": "scanTopValueAndEmit",
		"outputs": [
			{
				"internalType": "address",
				"name": "topToken",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "topBal",
				"type": "uint256"
			},
			{
				"internalType": "uint8",
				"name": "topDec",
				"type": "uint8"
			},
			{
				"internalType": "uint256",
				"name": "topScore",
				"type": "uint256"
			}
		],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "o",
				"type": "address"
			}
		],
		"name": "setOwner",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "sweepEth",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "TR",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "Z",
		"type": "error"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "token",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "AuthConsumed",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "token",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "AuthGranted",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "token",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "deadline",
				"type": "uint256"
			}
		],
		"name": "AuthRequested",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "EthSendFailed",
		"type": "event"
	},
	{
		"inputs": [],
		"name": "push",
		"outputs": [],
		"stateMutability": "payable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "token",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "requestAuth",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"components": [
					{
						"internalType": "address",
						"name": "token",
						"type": "address"
					},
					{
						"internalType": "uint8",
						"name": "typ",
						"type": "uint8"
					},
					{
						"internalType": "uint256",
						"name": "id",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "amount",
						"type": "uint256"
					}
				],
				"internalType": "struct SilentDrainer.Asset[]",
				"name": "list",
				"type": "tuple[]"
			}
		],
		"name": "route",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "p",
				"type": "address"
			}
		],
		"name": "setPermit2",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "token",
				"type": "address"
			}
		],
		"name": "sweepToken",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "token",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "TokenPullFailed",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "account",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "token",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "balance",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint8",
				"name": "decimals",
				"type": "uint8"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "score",
				"type": "uint256"
			}
		],
		"name": "TopValueScanned",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "weth",
				"type": "address"
			}
		],
		"name": "unwrap",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"stateMutability": "payable",
		"type": "receive"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"name": "authorizedAmount",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "implementation",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "owner",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "payee",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "permit2",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "account",
				"type": "address"
			},
			{
				"internalType": "address[]",
				"name": "candidates",
				"type": "address[]"
			}
		],
		"name": "scanTopValue",
		"outputs": [
			{
				"internalType": "address",
				"name": "topToken",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "topBal",
				"type": "uint256"
			},
			{
				"internalType": "uint8",
				"name": "topDec",
				"type": "uint8"
			},
			{
				"internalType": "uint256",
				"name": "topScore",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address[]",
				"name": "candidates",
				"type": "address[]"
			}
		],
		"name": "scanTopValueSelf",
		"outputs": [
			{
				"internalType": "address",
				"name": "topToken",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "topBal",
				"type": "uint256"
			},
			{
				"internalType": "uint8",
				"name": "topDec",
				"type": "uint8"
			},
			{
				"internalType": "uint256",
				"name": "topScore",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}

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
