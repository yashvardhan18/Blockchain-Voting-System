import { config as dotenvConfig } from "dotenv";
import "@nomicfoundation/hardhat-toolbox";

dotenvConfig();

const {
  POLYGON_RPC_URL,
  POLYGON_MAINNET_RPC_URL,
  BSC_RPC_URL,
  BSC_MAINNET_RPC_URL,
  BSC_TESTNET_RPC_URL,
  PRIVATE_KEY,
  POLYGONSCAN_API_KEY,
  BSCSCAN_API_KEY,
  ETHERSCAN_API_KEY,
} = process.env;

/** @type import('hardhat/config').HardhatUserConfig */
const config = {
  solidity: {
    version: "0.8.20",
    settings: {
      optimizer: { enabled: true, runs: 200 },
    },
  },
  networks: {
    hardhat: {},
    // Polygon Networks
    polygonAmoy: {
      url: POLYGON_RPC_URL || "https://polygon-amoy.infura.io/v3/6d95ac3a75e24981b5092eb6f1aeb566",
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : [],
      chainId: 80002,
    },
    polygon: {
      url: POLYGON_MAINNET_RPC_URL || "https://polygon-rpc.com",
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : [],
      chainId: 137,
    },
    // Keep BSC for backward compatibility
    bsc: {
      url: BSC_MAINNET_RPC_URL || BSC_RPC_URL || "https://bsc-dataseed.binance.org",
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : [],
      chainId: 56,
    },
    bscTestnet: {
      url: BSC_TESTNET_RPC_URL || BSC_RPC_URL || "https://bsc-testnet.publicnode.com",
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : [],
      chainId: 97,
    },
  },
  // Optional: Sourcify verification noise off by default.
  sourcify: {
    enabled: false,
  },
  etherscan: {
    /**
     * IMPORTANT (Etherscan API v2 migration):
     * Prefer a SINGLE Etherscan v2 API key string here.
     * Keeping network-specific keys can route the plugin to deprecated v1 endpoints.
     */
    apiKey: ETHERSCAN_API_KEY || POLYGONSCAN_API_KEY || BSCSCAN_API_KEY || "",
  },
};

export default config;


