import { ethers } from "ethers";
import { VOTING_ABI, getContractAddress } from "@/lib/constants";
import { getProvider } from "@/lib/config/blockchain";

export interface Candidate {
  id: bigint;
  name: string;
  voteCount: bigint;
}

export interface VoterStatus {
  isRegistered: boolean;
  hasVoted: boolean;
}

// Get contract instance (read-only, for view functions)
export const getContract = (): ethers.Contract => {
  const contractAddress = getContractAddress();
  if (!contractAddress) {
    throw new Error("Contract address not configured");
  }
  const provider = getProvider();
  return new ethers.Contract(contractAddress, VOTING_ABI, provider);
};

// Get contract instance with signer (for write operations)
export const getContractWithSigner = (signer: ethers.Signer): ethers.Contract => {
  const contractAddress = getContractAddress();
  if (!contractAddress) {
    throw new Error("Contract address not configured");
  }
  return new ethers.Contract(contractAddress, VOTING_ABI, signer);
};

// Contract interaction functions
export const contractService = {
  // View functions
  async getAllCandidates(): Promise<Candidate[]> {
    const contract = getContract();
    const candidates = await contract.getAllCandidates();
    return candidates.map((c: any) => ({
      id: c.id,
      name: c.name,
      voteCount: c.voteCount,
    }));
  },

  async getCandidate(candidateId: number): Promise<Candidate> {
    const contract = getContract();
    const result = await contract.getCandidate(candidateId);
    return {
      id: result.id,
      name: result.name,
      voteCount: result.voteCount,
    };
  },

  async getWinningCandidate(): Promise<Candidate> {
    const contract = getContract();
    const result = await contract.getWinningCandidate();
    return {
      id: result.id,
      name: result.name,
      voteCount: result.voteCount,
    };
  },

  async isRegistered(address: string): Promise<boolean> {
    const contract = getContract();
    return await contract.isRegistered(address);
  },

  async hasVoted(address: string): Promise<boolean> {
    const contract = getContract();
    return await contract.hasVoted(address);
  },

  async getVoterStatus(address: string): Promise<VoterStatus> {
    const contract = getContract();
    const [isRegistered, hasVoted] = await Promise.all([
      contract.isRegistered(address),
      contract.hasVoted(address),
    ]);
    return { isRegistered, hasVoted };
  },

  async getAdmin(): Promise<string> {
    const contract = getContract();
    return await contract.admin();
  },

  async getCandidateCount(): Promise<bigint> {
    const contract = getContract();
    return await contract.candidateCount();
  },
};
