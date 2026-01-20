/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_CONTRACT_ADDRESS: process.env.NEXT_PUBLIC_CONTRACT_ADDRESS,
    NEXT_PUBLIC_RPC_URL: process.env.NEXT_PUBLIC_RPC_URL,
    NEXT_PUBLIC_NETWORK_ID: process.env.NEXT_PUBLIC_NETWORK_ID,
    NEXT_PUBLIC_CHAIN_NAME: process.env.NEXT_PUBLIC_CHAIN_NAME,
  },
  webpack: (config, { dev }) => {
    // In some Windows/OneDrive setups, persistent filesystem caching can cause missing chunk files
    // during fast refresh ("Cannot find module './xxx.js'" under .next/server).
    // Disabling webpack cache in dev makes it more stable.
    if (dev) {
      config.cache = false;
    }
    return config;
  },
}

module.exports = nextConfig
