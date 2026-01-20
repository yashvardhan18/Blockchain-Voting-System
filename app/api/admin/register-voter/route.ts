import { NextResponse } from "next/server";
import { isValidAddress } from "@/lib/utils/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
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

    // This project no longer submits admin transactions server-side.
    // Admin actions must be signed by the admin's MetaMask wallet in the browser.
    return NextResponse.json(
      { error: "Admin transactions must be signed in MetaMask (client-side). This endpoint is retired." },
      { status: 410 }
    );
  } catch (error: any) {
    console.error("Error registering voter:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to register voter" },
      { status: 500 }
    );
  }
}
