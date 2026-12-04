import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export function proxy(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  if (!token) {
    return NextResponse.next();
  }

  try {
    jwt.verify(token, process.env.JWT_PASS!);
    return NextResponse.redirect(new URL("/home", req.url));
  } catch {
    const response = NextResponse.next();
    response.cookies.delete("token");
    return response;
  }
}

export const config = { matcher: ["/signin", "/signup"] };