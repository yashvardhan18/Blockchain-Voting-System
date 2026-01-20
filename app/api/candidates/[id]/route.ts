import { NextResponse } from "next/server";
import { contractService } from "@/lib/services/contractService";
import { parseContractError } from "@/lib/utils/errors";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const candidateId = parseInt(params.id, 10);
    
    if (isNaN(candidateId) || candidateId < 1) {
      return NextResponse.json(
        { error: "Invalid candidate ID" },
        { status: 400 }
      );
    }

    const candidate = await contractService.getCandidate(candidateId);
    
    return NextResponse.json({
      id: Number(candidate.id),
      name: candidate.name,
      voteCount: Number(candidate.voteCount),
    });
  } catch (error: any) {
    console.error("Error fetching candidate:", error);
    return NextResponse.json(
      { error: parseContractError(error) },
      { status: 500 }
    );
  }
}
