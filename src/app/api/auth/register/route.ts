import { NextRequest, NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import { hashPassword, setSessionCookie } from "@/lib/auth";
import { createUser, findUserByEmail } from "@/lib/db";
import { registerSchema } from "@/lib/validations";
import { logger } from "@/lib/logger";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.errors[0]?.message ?? "Dados inválidos." }, { status: 400 });
    }

    const email = parsed.data.email.toLowerCase().trim();
    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      return NextResponse.json({ error: "Este e-mail já está cadastrado." }, { status: 409 });
    }

    const user = await createUser({
      name: parsed.data.name.trim(),
      email,
      passwordHash: hashPassword(parsed.data.password),
      institution: parsed.data.institution || null,
      course: parsed.data.course || null,
      area: parsed.data.area || null,
      teachingLevel: parsed.data.teachingLevel || null,
      aiTone: parsed.data.aiTone || "Prático, claro e direto",
      recommendationProfile: parsed.data.recommendationProfile || "Recomendações objetivas com exemplos aplicáveis",
    });

    await setSessionCookie(user.id);
    logger.info("User registered", { id: user.id, email: user.email });
    return NextResponse.json({ id: user.id, name: user.name, email: user.email }, { status: 201 });
  } catch (error) {
    logger.error("Register failed", { error: error instanceof Error ? error.message : "unknown" });
    return NextResponse.json({ error: "Erro ao criar cadastro." }, { status: 500 });
  }
}
