"use client";

import { useState, useEffect } from "react";
import { useWeb3 } from "@/contexts/Web3Context";
import axios from "axios";

export const useAdmin = () => {
  const { account, isConnected } = useWeb3();
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const checkAdmin = async () => {
      if (!account || !isConnected) {
        setIsAdmin(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const response = await axios.post("/api/admin/check", { address: account });
        setIsAdmin(response.data.isAdmin);
      } catch (err: any) {
        console.error("Error checking admin status:", err);
        setError(err.response?.data?.error || "Failed to check admin status");
        setIsAdmin(false);
      } finally {
        setLoading(false);
      }
    };

    checkAdmin();
  }, [account, isConnected]);

  return { isAdmin, loading, error };
};
