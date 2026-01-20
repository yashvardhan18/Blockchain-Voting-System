"use client";

import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from "react";
import { ethers } from "ethers";
import { getEvmNetworkConfig, getNetworkId } from "@/lib/constants";
import { useToasts } from "@/contexts/ToastContext";

interface Web3ContextType {
  provider: ethers.BrowserProvider | null;
  signer: ethers.JsonRpcSigner | null;
  account: string | null;
  isConnected: boolean;
  isConnecting: boolean;
  chainId: number | null;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  switchNetwork: () => Promise<void>;
  checkNetwork: () => Promise<boolean>;
}

const Web3Context = createContext<Web3ContextType | undefined>(undefined);

export const useWeb3 = () => {
  const context = useContext(Web3Context);
  if (!context) {
    throw new Error("useWeb3 must be used within Web3Provider");
  }
  return context;
};

export const Web3Provider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null);
  const [signer, setSigner] = useState<ethers.JsonRpcSigner | null>(null);
  const [account, setAccount] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [chainId, setChainId] = useState<number | null>(null);
  const { push } = useToasts();
  // MetaMask doesn't support programmatic "disconnect"; our disconnect is local-only.
  // This flag prevents auto-reconnect logic from immediately marking the user connected again.
  const [isManuallyDisconnected, setIsManuallyDisconnected] = useState(false);
  // Use a ref to avoid races with MetaMask events before React state updates propagate.
  const isManuallyDisconnectedRef = useRef(false);

  const checkNetwork = useCallback(async (): Promise<boolean> => {
    if (!provider) return false;
    try {
      const network = await provider.getNetwork();
      const expectedChainId = getNetworkId();
      const currentChainId = Number(network.chainId);
      setChainId(currentChainId);
      return currentChainId === expectedChainId;
    } catch (error) {
      console.error("Error checking network:", error);
      return false;
    }
  }, [provider]);

  const switchNetwork = useCallback(async () => {
    if (!window.ethereum) {
      throw new Error("MetaMask is not installed");
    }

    const expectedChainId = getNetworkId();
    const networkConfig = getEvmNetworkConfig(expectedChainId);

    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: networkConfig.chainId }],
      });
    } catch (switchError: any) {
      // This error code indicates that the chain has not been added to MetaMask
      if (switchError.code === 4902) {
        try {
          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [networkConfig],
          });
        } catch (addError) {
          console.error("Error adding network:", addError);
          throw addError;
        }
      } else {
        throw switchError;
      }
    }
  }, []);

  const connectWallet = useCallback(async () => {
    if (!window.ethereum) {
      push({
        type: "warning",
        title: "MetaMask not found",
        message: "Please install MetaMask to use this application.",
        ttlMs: 8000,
      });
      return;
    }

    setIsConnecting(true);
    isManuallyDisconnectedRef.current = false;
    try {
      const newProvider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await newProvider.send("eth_requestAccounts", []);
      
      if (accounts.length === 0) {
        throw new Error("No accounts found");
      }

      const newSigner = await newProvider.getSigner();
      const address = await newSigner.getAddress();

      setProvider(newProvider);
      setSigner(newSigner);
      setAccount(address);
      setIsConnected(true);
      setIsManuallyDisconnected(false);
      isManuallyDisconnectedRef.current = false;

      // Check network
      const isCorrectNetwork = await checkNetwork();
      if (!isCorrectNetwork) {
        await switchNetwork();
        await checkNetwork();
      }
    } catch (error: any) {
      console.error("Error connecting wallet:", error);
      if (error.code !== 4001) {
        push({
          type: "error",
          title: "Wallet connection failed",
          message: error?.message || "Unable to connect wallet.",
          ttlMs: 8000,
        });
      }
    } finally {
      setIsConnecting(false);
    }
  }, [checkNetwork, switchNetwork, push]);

  const disconnectWallet = useCallback(() => {
    // Flip the ref first so listeners ignore any immediate MetaMask events.
    isManuallyDisconnectedRef.current = true;
    setIsConnecting(false);
    setProvider(null);
    setSigner(null);
    setAccount(null);
    setIsConnected(false);
    setChainId(null);
    setIsManuallyDisconnected(true);
  }, []);

  // Check if already connected
  useEffect(() => {
    if (window.ethereum) {
      const checkConnection = async () => {
        if (isManuallyDisconnectedRef.current || isManuallyDisconnected) return;
        try {
          const provider = new ethers.BrowserProvider(window.ethereum);
          const accounts = await provider.listAccounts();
          
          if (accounts.length > 0) {
            if (isManuallyDisconnectedRef.current || isManuallyDisconnected) return;
            const signer = await provider.getSigner();
            const address = await signer.getAddress();
            setProvider(provider);
            setSigner(signer);
            setAccount(address);
            setIsConnected(true);
            await checkNetwork();
          }
        } catch (error) {
          console.error("Error checking connection:", error);
        }
      };

      checkConnection();

      // Listen for account changes
      window.ethereum.on("accountsChanged", (accounts: string[]) => {
        if (isManuallyDisconnectedRef.current) return;
        if (accounts.length === 0) {
          disconnectWallet();
        } else {
          // Don't prompt with eth_requestAccounts again; just update local state.
          setAccount(accounts[0]);
          setIsConnected(true);
          checkNetwork();
        }
      });

      // Listen for chain changes
      window.ethereum.on("chainChanged", () => {
        window.location.reload();
      });

      return () => {
        if (window.ethereum) {
          window.ethereum.removeAllListeners("accountsChanged");
          window.ethereum.removeAllListeners("chainChanged");
        }
      };
    }
  }, [connectWallet, disconnectWallet, checkNetwork, isManuallyDisconnected]);

  return (
    <Web3Context.Provider
      value={{
        provider,
        signer,
        account,
        isConnected,
        isConnecting,
        chainId,
        connectWallet,
        disconnectWallet,
        switchNetwork,
        checkNetwork,
      }}
    >
      {children}
    </Web3Context.Provider>
  );
};

// Extend Window interface for TypeScript
declare global {
  interface Window {
    ethereum?: any;
  }
}
