// Contract ABI
export const VOTING_ABI = [
  {
    inputs: [],
    stateMutability: "nonpayable",
    type: "constructor"
  },
  {
    inputs: [],
    name: "AlreadyRegistered",
    type: "error"
  },
  {
    inputs: [],
    name: "AlreadyVoted",
    type: "error"
  },
  {
    inputs: [],
    name: "InvalidAddress",
    type: "error"
  },
  {
    inputs: [],
    name: "InvalidCandidate",
    type: "error"
  },
  {
    inputs: [],
    name: "NameRequired",
    type: "error"
  },
  {
    inputs: [],
    name: "NoCandidates",
    type: "error"
  },
  {
    inputs: [],
    name: "NotRegistered",
    type: "error"
  },
  {
    inputs: [],
    name: "Unauthorized",
    type: "error"
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "uint256",
        name: "candidateId",
        type: "uint256"
      },
      {
        indexed: false,
        internalType: "string",
        name: "name",
        type: "string"
      }
    ],
    name: "CandidateAdded",
    type: "event"
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "address",
        name: "voter",
        type: "address"
      },
      {
        indexed: true,
        internalType: "uint256",
        name: "candidateId",
        type: "uint256"
      }
    ],
    name: "Voted",
    type: "event"
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "address",
        name: "voter",
        type: "address"
      }
    ],
    name: "VoterRegistered",
    type: "event"
  },
  {
    inputs: [
      {
        internalType: "string",
        name: "name",
        type: "string"
      }
    ],
    name: "addCandidate",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function"
  },
  {
    inputs: [],
    name: "admin",
    outputs: [
      {
        internalType: "address",
        name: "",
        type: "address"
      }
    ],
    stateMutability: "view",
    type: "function"
  },
  {
    inputs: [],
    name: "candidateCount",
    outputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256"
      }
    ],
    stateMutability: "view",
    type: "function"
  },
  {
    inputs: [],
    name: "getAllCandidates",
    outputs: [
      {
        components: [
          {
            internalType: "uint256",
            name: "id",
            type: "uint256"
          },
          {
            internalType: "string",
            name: "name",
            type: "string"
          },
          {
            internalType: "uint256",
            name: "voteCount",
            type: "uint256"
          }
        ],
        internalType: "struct Voting.Candidate[]",
        name: "candidates",
        type: "tuple[]"
      }
    ],
    stateMutability: "view",
    type: "function"
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "candidateId",
        type: "uint256"
      }
    ],
    name: "getCandidate",
    outputs: [
      {
        internalType: "uint256",
        name: "id",
        type: "uint256"
      },
      {
        internalType: "string",
        name: "name",
        type: "string"
      },
      {
        internalType: "uint256",
        name: "voteCount",
        type: "uint256"
      }
    ],
    stateMutability: "view",
    type: "function"
  },
  {
    inputs: [],
    name: "getWinningCandidate",
    outputs: [
      {
        internalType: "uint256",
        name: "id",
        type: "uint256"
      },
      {
        internalType: "string",
        name: "name",
        type: "string"
      },
      {
        internalType: "uint256",
        name: "voteCount",
        type: "uint256"
      }
    ],
    stateMutability: "view",
    type: "function"
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "account",
        type: "address"
      }
    ],
    name: "hasVoted",
    outputs: [
      {
        internalType: "bool",
        name: "",
        type: "bool"
      }
    ],
    stateMutability: "view",
    type: "function"
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "account",
        type: "address"
      }
    ],
    name: "isRegistered",
    outputs: [
      {
        internalType: "bool",
        name: "",
        type: "bool"
      }
    ],
    stateMutability: "view",
    type: "function"
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "voter",
        type: "address"
      }
    ],
    name: "registerVoter",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function"
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "candidateId",
        type: "uint256"
      }
    ],
    name: "vote",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function"
  }
] as const;

// Contract address
//
// IMPORTANT: This module is imported by client components, so we must avoid dynamic
// `process.env[...]` access. Next.js can inline `process.env.NEXT_PUBLIC_*` lookups,
// but it cannot inline `process.env` as an object (which would crash in the browser).
//
// Use a single JSON env var for per-network addresses:
//   NEXT_PUBLIC_CONTRACT_ADDRESSES='{"80002":"0x...","97":"0x..."}'
const CONTRACT_ADDRESSES_RAW = process.env.NEXT_PUBLIC_CONTRACT_ADDRESSES || "";
const CONTRACT_ADDRESSES: Record<number, string> = (() => {
  if (!CONTRACT_ADDRESSES_RAW) return {};
  try {
    const parsed = JSON.parse(CONTRACT_ADDRESSES_RAW) as Record<string, string>;
    const out: Record<number, string> = {};
    for (const [k, v] of Object.entries(parsed)) {
      const id = Number(k);
      if (Number.isFinite(id) && typeof v === "string" && v) out[id] = v;
    }
    return out;
  } catch {
    return {};
  }
})();

export function getContractAddress(networkId: number = getNetworkId()): string {
  return CONTRACT_ADDRESSES[networkId] || process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || "";
}

// Back-compat: some code imports CONTRACT_ADDRESS directly.
export const CONTRACT_ADDRESS = getContractAddress();

// Network configuration
export const BSC_TESTNET = {
  chainId: "0x61", // 97
  chainName: "BNB Smart Chain Testnet",
  nativeCurrency: {
    name: "BNB",
    symbol: "tBNB",
    decimals: 18,
  },
  rpcUrls: ["https://bsc-testnet.publicnode.com"],
  blockExplorerUrls: ["https://testnet.bscscan.com"],
};

export const BSC_MAINNET = {
  chainId: "0x38", // 56
  chainName: "BNB Smart Chain",
  nativeCurrency: {
    name: "BNB",
    symbol: "BNB",
    decimals: 18,
  },
  rpcUrls: ["https://bsc-dataseed.binance.org"],
  blockExplorerUrls: ["https://bscscan.com"],
};

export const POLYGON_AMOY = {
  chainId: "0x13882", // 80002
  chainName: "Polygon Amoy Testnet",
  nativeCurrency: {
    name: "POL",
    symbol: "POL",
    decimals: 18,
  },
  // Note: MetaMask can rate-limit certain public RPCs. Prefer a more reliable default.
  // You can override via NEXT_PUBLIC_RPC_URL (used when adding chain to MetaMask).
  rpcUrls: [
    process.env.NEXT_PUBLIC_RPC_URL || "https://80002.rpc.thirdweb.com",
    "https://rpc-amoy.polygon.technology",
  ],
  blockExplorerUrls: ["https://amoy.polygonscan.com"],
};

export const POLYGON_MAINNET = {
  chainId: "0x89", // 137
  chainName: "Polygon",
  nativeCurrency: {
    name: "POL",
    symbol: "POL",
    decimals: 18,
  },
  rpcUrls: ["https://polygon-rpc.com"],
  blockExplorerUrls: ["https://polygonscan.com"],
};

export const NETWORK_CONFIGS: Record<number, any> = {
  56: BSC_MAINNET,
  97: BSC_TESTNET,
  137: POLYGON_MAINNET,
  80002: POLYGON_AMOY,
};

export const NETWORK_LABELS: Record<number, string> = {
  56: "BSC Mainnet",
  97: "BSC Testnet",
  137: "Polygon Mainnet",
  80002: "Polygon Amoy",
};

export function getEvmNetworkConfig(chainId: number) {
  return NETWORK_CONFIGS[chainId] || POLYGON_AMOY;
}

export function getExplorerTxUrl(chainId: number, txHash: string): string | undefined {
  const cfg = getEvmNetworkConfig(chainId);
  const base = cfg?.blockExplorerUrls?.[0];
  if (!base || !txHash) return undefined;
  const normalized = base.replace(/\/+$/, "");
  return `${normalized}/tx/${txHash}`;
}

// Network selection
// Set via `.env.local`, e.g. NEXT_PUBLIC_NETWORK_ID=80002
// Defaults to Polygon Amoy (80002) for local/dev if unset/invalid.
export const DEFAULT_NETWORK_ID = 80002;

export function getNetworkId(): number {
  const raw = process.env.NEXT_PUBLIC_NETWORK_ID;
  const parsed = raw ? Number(raw) : NaN;
  return Number.isFinite(parsed) ? parsed : DEFAULT_NETWORK_ID;
}