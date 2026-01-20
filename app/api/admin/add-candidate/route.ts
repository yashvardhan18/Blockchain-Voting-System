import { NextResponse } from "next/server";
import { validateCandidateName } from "@/lib/utils/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name } = body;

    if (!name) {
      return NextResponse.json(
        { error: "Candidate name is required" },
        { status: 400 }
      );
    }

    const validation = validateCandidateName(name);
    if (!validation.valid) {
      return NextResponse.json(
        { error: validation.error },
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
    console.error("Error adding candidate:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to add candidate" },
      { status: 500 }
    );
  }
}
