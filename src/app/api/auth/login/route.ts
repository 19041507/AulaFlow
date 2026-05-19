import { NextRequest, NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import { setSessionCookie, verifyPassword } from "@/lib/auth";
import { findUserByEmail } from "@/lib/db";
import { loginSchema } from "@/lib/validations";
import { logger } from "@/lib/logger";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.errors[0]?.message ?? "Dados inválidos." }, { status: 400 });
    }

    const email = parsed.data.email.toLowerCase().trim();
    const user = await findUserByEmail(email);
    if (!user?.passwordHash || !verifyPassword(parsed.data.password, user.passwordHash)) {
      return NextResponse.json({ error: "E-mail ou senha inválidos." }, { status: 401 });
    }

    await setSessionCookie(user.id);
    logger.info("User logged in", { id: user.id, email: user.email });
    return NextResponse.json({ id: user.id, name: user.name, email: user.email });
  } catch (error) {
    logger.error("Login failed", { error: error instanceof Error ? error.message : "unknown" });
    return NextResponse.json({ error: "Erro ao entrar." }, { status: 500 });
  }
}
