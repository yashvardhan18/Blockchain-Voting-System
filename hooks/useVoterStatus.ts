"use client";

import { useState, useEffect } from "react";
import { useWeb3 } from "@/contexts/Web3Context";
import axios from "axios";

interface VoterStatus {
  isRegistered: boolean;
  hasVoted: boolean;
}

export const useVoterStatus = () => {
  const { account, isConnected } = useWeb3();
  const [status, setStatus] = useState<VoterStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStatus = async () => {
      if (!account || !isConnected) {
        setStatus(null);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const response = await axios.get(`/api/voter/status/${account}`);
        setStatus(response.data);
      } catch (err: any) {
        console.error("Error fetching voter status:", err);
        setError(err.response?.data?.error || "Failed to fetch voter status");
      } finally {
        setLoading(false);
      }
    };

    fetchStatus();
  }, [account, isConnected]);

  return { status, loading, error, refetch: () => {
    if (account && isConnected) {
      const fetchStatus = async () => {
        setLoading(true);
        setError(null);
        try {
          const response = await axios.get(`/api/voter/status/${account}`);
          setStatus(response.data);
        } catch (err: any) {
          setError(err.response?.data?.error || "Failed to fetch voter status");
        } finally {
          setLoading(false);
        }
      };
      fetchStatus();
    }
  }};
};
