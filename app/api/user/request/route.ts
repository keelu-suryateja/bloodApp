import prisma from "@/db";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { verify } from "jsonwebtoken";
import * as z from "zod";

const requestSchema = z.object({
  bloodtype: z.enum(["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]),
  mobile: z.string().trim().min(10),
  location: z.string().trim().min(1),
});

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ msg: "Input errors" }, { status: 400 });
  }

  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ msg: "Input errors" }, { status: 400 });
  }

  const token = (await cookies()).get("token")?.value;
  if (!token) {
    return NextResponse.json({ msg: "Authentication required" }, { status: 401 });
  }

  const secret = process.env.JWT_PASS;
  if (!secret) {
    return NextResponse.json({ msg: "Authentication is not configured" }, { status: 500 });
  }

  let email: string;
  try {
    const decoded = verify(token, secret);
    if (typeof decoded === "string" || typeof decoded.email !== "string") {
      return NextResponse.json({ msg: "Invalid authentication token" }, { status: 401 });
    }
    email = decoded.email;
  } catch {
    return NextResponse.json({ msg: "Invalid authentication token" }, { status: 401 });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, username: true },
    });

    if (!user) {
      return NextResponse.json({ msg: "User not found" }, { status: 401 });
    }

    await prisma.post.create({
      data: {
        requestedBY: user.id,
        bloodtype: parsed.data.bloodtype,
        issolved: false,
        reciever: user.username,
        donor: "none",
        phonenumber: parsed.data.mobile,
        location: parsed.data.location,
      },
    });

    return NextResponse.json({ msg: "Done" });
  } catch (error) {
    console.error("Failed to create blood request:", error);
    return NextResponse.json({ msg: "Unable to create request" }, { status: 500 });
  }
}
