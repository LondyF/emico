import { NextRequest, NextResponse } from "next/server";

const MAGENTO_URL = "https://magento.emico.dev/graphql";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const response = await fetch(MAGENTO_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { errors: [{ message: "Proxy request failed" }] },
      { status: 500 }
    );
  }
}
