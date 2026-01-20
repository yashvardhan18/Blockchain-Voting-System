import { NextResponse } from "next/server";
import { contractService } from "@/lib/services/contractService";
import { parseContractError } from "@/lib/utils/errors";
import { isValidAddress } from "@/lib/utils/validation";

export async function GET(
  request: Request,
  { params }: { params: { address: string } }
) {
  try {
    const address = params.address;
    
    if (!isValidAddress(address)) {
      return NextResponse.json(
        { error: "Invalid address format" },
        { status: 400 }
      );
    }

    const status = await contractService.getVoterStatus(address);
    
    return NextResponse.json({
      isRegistered: status.isRegistered,
      hasVoted: status.hasVoted,
    });
  } catch (error: any) {
    console.error("Error fetching voter status:", error);
    return NextResponse.json(
      { error: parseContractError(error) },
      { status: 500 }
    );
  }
}
