import { NextResponse } from "next/server";
import { contractService } from "@/lib/services/contractService";
import { parseContractError } from "@/lib/utils/errors";

export async function GET() {
  try {
    const candidates = await contractService.getAllCandidates();
    if (!candidates || candidates.length === 0) {
      return NextResponse.json({ error: "No candidates yet" }, { status: 404 });
    }

    const totalVotes = candidates.reduce((sum, c) => sum + (c.voteCount ?? 0n), 0n);
    if (totalVotes === 0n) {
      // No winner until at least one vote exists.
      return NextResponse.json({ error: "No votes yet" }, { status: 404 });
    }

    const winner = await contractService.getWinningCandidate();
    
    return NextResponse.json({
      id: Number(winner.id),
      name: winner.name,
      voteCount: Number(winner.voteCount),
    });
  } catch (error: any) {
    console.error("Error fetching winning candidate:", error);
    return NextResponse.json(
      { error: parseContractError(error) },
      { status: 500 }
    );
  }
}
