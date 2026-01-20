import { NextResponse } from "next/server";
import { contractService } from "@/lib/services/contractService";
import { parseContractError } from "@/lib/utils/errors";
import { isValidAddress } from "@/lib/utils/validation";

export async function POST(request: Request) {
  try {
    // Some clients / aborted requests can reach here with an empty body, which would
    // throw "Unexpected end of JSON input". Treat that as a bad request instead.
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }
    const { address } = body;

    if (!address) {
      return NextResponse.json(
        { error: "Address is required" },
        { status: 400 }
      );
    }

    if (!isValidAddress(address)) {
      return NextResponse.json(
        { error: "Invalid address format" },
        { status: 400 }
      );
    }

    const adminAddress = await contractService.getAdmin();
    const isAdmin = adminAddress.toLowerCase() === address.toLowerCase();
    
    return NextResponse.json({
      isAdmin,
      adminAddress,
    });
  } catch (error: any) {
    console.error("Error checking admin status:", error);
    return NextResponse.json(
      { error: parseContractError(error) },
      { status: 500 }
    );
  }
}
