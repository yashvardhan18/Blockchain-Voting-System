import { ethers } from "ethers";

// Get RPC URL from environment
export const getRpcUrl = (): string => {
  // Prefer Polygon env var (Amoy/mainnet), but keep BSC for older setups.
  return (
    process.env.POLYGON_RPC_URL ||
    process.env.BSC_RPC_URL ||
    process.env.NEXT_PUBLIC_RPC_URL ||
    ""
  );
};

// Create provider for server-side operations
export const getProvider = (): ethers.JsonRpcProvider => {
  const rpcUrl = getRpcUrl();
  if (!rpcUrl) {
    throw new Error("RPC URL not configured. Please set POLYGON_RPC_URL or NEXT_PUBLIC_RPC_URL");
  }
  return new ethers.JsonRpcProvider(rpcUrl);
};

// Create wallet for admin operations (server-side only)
export const getAdminWallet = (): ethers.Wallet | null => {
  const privateKey = process.env.PRIVATE_KEY;
  if (!privateKey) {
    return null;
  }
  const provider = getProvider();
  return new ethers.Wallet(privateKey, provider);
};

// Network ID
export const getNetworkId = (): number => {
  // Default to Polygon Amoy (80002)
  return parseInt(process.env.NEXT_PUBLIC_NETWORK_ID || "80002", 10);
};
