import { NextRequest, NextResponse } from "next/server";
import prisma from "@/db";
import * as z from "zod";
import { sendEmail } from "@/app/mail/nodemailer";

const otpSchema = z.object({
  email: z.string().email(),
});

export async function POST(req: NextRequest) {
  try {
    const parsed = otpSchema.safeParse(await req.json());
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

    const otp = String(Math.ceil(Math.random() * 10000));
    await prisma.otp.create({
      data: {
        email,
        code: otp,
        expiresAt: new Date(Date.now() + 5 * 60 * 1000),
      },
    });
    await sendEmail({ email, otp });

    return NextResponse.json({ msg: "OTP stored successfully" });
  } catch (error) {
    console.error("OTP request failed", error);
    return NextResponse.json({ msg: "Server error" }, { status: 500 });
  }
}
