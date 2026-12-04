import prisma from "@/db";
import { NextResponse } from "next/server";
import * as z from "zod";

const emailSchema = z.object({
  email: z.string().email(),
});

export async function POST(req: Request) {
  try {
    const parsed = emailSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ msg: "Invalid email" }, { status: 400 });
    }

    const email = parsed.data.email.trim().toLowerCase();
    const existingUser = await prisma.user.findFirst({
      where: { email: { equals: email, mode: "insensitive" } },
      select: { id: true },
    });

    return NextResponse.json({ exists: Boolean(existingUser) });
  } catch (error) {
    console.error("Email availability check failed", error);
    return NextResponse.json({ msg: "Server error" }, { status: 500 });
  }
}
