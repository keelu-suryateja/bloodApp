import prisma from "@/db";
import { NextResponse } from "next/server";
import { sign } from "jsonwebtoken";
import * as z from "zod";

const verificationSchema = z.object({
  email: z.string().email(),
  otp: z.string().min(1),
});

export async function POST(req: Request) {
  try {
    const parsed = verificationSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ msg: "Invalid input" }, { status: 400 });
    }

    const email = parsed.data.email.trim().toLowerCase();
    const existingUser = await prisma.user.findFirst({
      where: { email: { equals: email, mode: "insensitive" } },
      select: { id: true },
    });
    if (existingUser) {
      return NextResponse.json(
        { msg: "email already registered" },
        { status: 409 },
      );
    }

    const record = await prisma.otp.findFirst({
      where: { email, code: parsed.data.otp },
      orderBy: { createdAt: "desc" },
    });
    if (!record || record.expiresAt < new Date()) {
      return NextResponse.json(
        { msg: "Invalid or expired OTP" },
        { status: 400 },
      );
    }

    const secret = process.env.JWT_PASS;
    if (!secret) {
      console.error("JWT_PASS is not configured");
      return NextResponse.json({ msg: "Server error" }, { status: 500 });
    }

    const verificationToken = sign(
      { email, purpose: "signup" },
      secret,
      { expiresIn: "10m" },
    );
    await prisma.otp.delete({ where: { id: record.id } });

    return NextResponse.json({ msg: "Verified", verificationToken });
  } catch (error) {
    console.error("OTP verification failed", error);
    return NextResponse.json({ msg: "Server error" }, { status: 500 });
  }
}
