import { ethers } from "ethers";

export const isValidAddress = (address: string): boolean => {
  try {
    return ethers.isAddress(address);
  } catch {
    return false;
  }
};

export const validateCandidateName = (name: string): { valid: boolean; error?: string } => {
  if (!name || name.trim().length === 0) {
    return { valid: false, error: "Candidate name is required" };
  }
  if (name.length > 100) {
    return { valid: false, error: "Candidate name must be less than 100 characters" };
  }
  return { valid: true };
};

export const validateCandidateId = (id: number, maxId: number): { valid: boolean; error?: string } => {
  if (!id || id < 1) {
    return { valid: false, error: "Invalid candidate ID" };
  }
  if (id > maxId) {
    return { valid: false, error: "Candidate ID does not exist" };
  }
  return { valid: true };
};
