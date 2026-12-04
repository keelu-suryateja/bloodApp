import prisma from "@/db";
import { NextRequest, NextResponse } from "next/server";
import { sign, verify, type JwtPayload } from "jsonwebtoken";
import * as z from "zod";
import bcrypt from "bcryptjs";

const bloodTypes = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
] as const;

const signupSchema = z.object({
  username: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(6),
  bloodtype: z.enum(bloodTypes),
  location: z.string().min(1),
  verificationToken: z.string().min(1),
});

export async function POST(req: NextRequest) {
  try {
    const parsed = signupSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json(
        { msg: "inputs are not valid" },
        { status: 400 },
      );
    }

    const email = parsed.data.email.trim().toLowerCase();
    const secret = process.env.JWT_PASS;
    if (!secret) {
      console.error("JWT_PASS is not configured");
      return NextResponse.json({ msg: "Server error" }, { status: 500 });
    }

    let verification: string | JwtPayload;
    try {
      verification = verify(parsed.data.verificationToken, secret);
    } catch {
      return NextResponse.json(
        { msg: "Email verification required" },
        { status: 400 },
      );
    }

    if (
      typeof verification === "string" ||
      verification.purpose !== "signup" ||
      typeof verification.email !== "string" ||
      verification.email.toLowerCase() !== email
    ) {
      return NextResponse.json(
        { msg: "Email verification required" },
        { status: 400 },
      );
    }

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

    const hashedPassword = await bcrypt.hash(parsed.data.password, 10);
    await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        username: parsed.data.username,
        bloodtype: parsed.data.bloodtype,
        location: parsed.data.location,
      },
    });

    const token = sign({ email }, secret, { expiresIn: "1w" });
    const response = NextResponse.json({ msg: "successful signup" });
    response.cookies.set("token", token, { httpOnly: true, path: "/" });
    return response;
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        { msg: "email already registered" },
        { status: 409 },
      );
    }

    console.error("Signup failed", error);
    return NextResponse.json({ msg: "Server error" }, { status: 500 });
  }
}
