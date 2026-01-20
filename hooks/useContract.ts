"use client";

import { useMemo } from "react";
import { ethers } from "ethers";
import { useWeb3 } from "@/contexts/Web3Context";
import { VOTING_ABI, getContractAddress } from "@/lib/constants";

export const useContract = () => {
  const { signer, provider } = useWeb3();

  const contract = useMemo(() => {
    const contractAddress = getContractAddress();
    if (!contractAddress) {
      return null;
    }

    if (signer) {
      return new ethers.Contract(contractAddress, VOTING_ABI, signer);
    } else if (provider) {
      return new ethers.Contract(contractAddress, VOTING_ABI, provider);
    }

    return null;
  }, [signer, provider]);

  return contract;
};
