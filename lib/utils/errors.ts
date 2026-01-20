import { Interface } from "ethers";
import { VOTING_ABI } from "@/lib/constants";

export class ContractError extends Error {
  constructor(message: string, public code?: string) {
    super(message);
    this.name = "ContractError";
  }
}

const votingIface = new Interface(VOTING_ABI as any);

function extractRevertData(error: any): string | undefined {
  const candidates = [
    error?.data,
    error?.error?.data,
    error?.error?.data?.data,
    error?.error?.data?.originalError?.data,
    error?.info?.error?.data,
    error?.info?.error?.data?.data,
    error?.cause?.data,
    error?.cause?.error?.data,
    error?.receipt?.revertReason,
  ];
  for (const c of candidates) {
    if (typeof c === "string" && c.startsWith("0x") && c.length >= 10) return c;
  }
  return undefined;
}

function extractHexFromMessage(message?: string): string | undefined {
  if (!message) return undefined;
  // Ethers sometimes wraps JSON-RPC errors as "could not coalesce error (error={...}, payload={...})"
  // The revert data is often still embedded as a 0x... hex string somewhere in the message.
  const matches = message.match(/0x[a-fA-F0-9]{10,}/g);
  if (!matches || matches.length === 0) return undefined;
  // Prefer the longest blob; revert data tends to be longer than selectors/addresses.
  return matches.reduce((a, b) => (b.length > a.length ? b : a), matches[0]);
}

function decodeVotingError(data: string): string | null {
  try {
    const parsed = votingIface.parseError(data);
    switch (parsed?.name) {
      case "Unauthorized":
        return "You are not authorized to perform this action (admin only).";
      case "AlreadyRegistered":
        return "Voter is already registered.";
      case "InvalidAddress":
        return "Invalid voter address.";
      case "NameRequired":
        return "Candidate name is required.";
      case "NotRegistered":
        return "You are not registered as a voter.";
      case "AlreadyVoted":
        return "You have already voted.";
      case "InvalidCandidate":
        return "Invalid candidate selection.";
      case "NoCandidates":
        return "No candidates exist yet.";
      default:
        return null;
    }
  } catch {
    return null;
  }
}

export const parseContractError = (error: any): string => {
  // Try to decode custom errors (Voting.sol) from revert data first.
  const revertData = extractRevertData(error);
  if (revertData) {
    const decoded = decodeVotingError(revertData);
    if (decoded) return decoded;
  }

  // Try to find revert data embedded in stringified errors ("could not coalesce error", etc.)
  const embedded = extractHexFromMessage(error?.message || error?.shortMessage);
  if (embedded) {
    const decoded = decodeVotingError(embedded);
    if (decoded) return decoded;
  }

  // Ethers v6 often stores a concise message in shortMessage
  if (error?.shortMessage) {
    const msg = String(error.shortMessage);
    if (msg.toLowerCase().includes("user rejected")) return "Transaction was rejected";
    return msg;
  }

  if (error?.reason) {
    return error.reason;
  }
  if (error?.message) {
    // Check for common contract errors
    const message = error.message.toLowerCase();
    if (message.includes("rpc endpoint returned too many errors")) {
      return "RPC is rate-limited/unhealthy. Switch your MetaMask Amoy RPC URL (e.g. to https://80002.rpc.thirdweb.com) and try again.";
    }
    if (message.includes("unauthorized")) {
      return "You are not authorized to perform this action";
    }
    if (message.includes("not registered")) {
      return "You are not registered as a voter";
    }
    if (message.includes("already voted")) {
      return "You have already voted";
    }
    if (message.includes("already registered")) {
      return "Voter is already registered";
    }
    if (message.includes("invalid candidate")) {
      return "Invalid candidate ID";
    }
    if (message.includes("name required")) {
      return "Candidate name is required";
    }
    if (message.includes("user rejected")) {
      return "Transaction was rejected";
    }
    if (message.includes("insufficient funds")) {
      return "Insufficient funds for transaction";
    }
    if (message.includes("internal json-rpc error")) {
      // MetaMask often hides the underlying revert reason; we tried decoding above.
      return "Transaction failed (reverted). Make sure you're connected as the contract admin and the voter isn't already registered.";
    }
    if (message.includes("could not coalesce error")) {
      return "Transaction failed. Make sure you're connected as the contract admin and on the correct network (Polygon Amoy).";
    }
    return error.message;
  }
  return "An unknown error occurred";
};
