"use client";

import React from "react";
import { useWeb3 } from "@/contexts/Web3Context";

export const ConnectWallet: React.FC = () => {
  const { connectWallet, isConnecting, isConnected } = useWeb3();

  if (isConnected) {
    return null;
  }

  return (
    <button
      onClick={connectWallet}
      disabled={isConnecting}
      className="btn-primary"
    >
      {isConnecting ? "Connecting..." : "Connect Wallet"}
    </button>
  );
};
