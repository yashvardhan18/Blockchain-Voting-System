import { NextResponse } from "next/server";
import { contractService } from "@/lib/services/contractService";
import { parseContractError } from "@/lib/utils/errors";

export async function GET() {
  try {
    const candidates = await contractService.getAllCandidates();
    
    // Convert BigInt to string for JSON serialization
    const serializedCandidates = candidates.map((c) => ({
      id: Number(c.id),
      name: c.name,
      voteCount: Number(c.voteCount),
    }));

    return NextResponse.json({ candidates: serializedCandidates });
  } catch (error: any) {
    console.error("Error fetching candidates:", error);
    return NextResponse.json(
      { error: parseContractError(error) },
      { status: 500 }
    );
  }
}
