import { NextRequest, NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import { generateRecommendations } from "@/lib/ai";
import { logger } from "@/lib/logger";
import { requireUser } from "@/lib/auth";
import { aiRecommendationSchema } from "@/lib/validations";

export async function POST(request: NextRequest) {
  const startedAt = performance.now();
  const user = await requireUser();
  try {
    const body = await request.json();
    const parsed = aiRecommendationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Informe título, disciplina e resumo válidos." }, { status: 400 });
    }

    const recommendations = await generateRecommendations({
      ...parsed.data,
      userArea: user.area,
      teachingLevel: user.teachingLevel,
      aiTone: user.aiTone,
      recommendationProfile: user.recommendationProfile,
    });
    const latency = Number(((performance.now() - startedAt) / 1000).toFixed(2));
    logger.info("AI Request", { Title: parsed.data.title, Discipline: parsed.data.discipline, UserId: user.id, Latency: `${latency}s` });
    return NextResponse.json(recommendations);
  } catch (error) {
    logger.error("AI recommendation failed", { error: error instanceof Error ? error.message : "unknown" });
    return NextResponse.json({ error: "Não foi possível gerar recomendações agora." }, { status: 500 });
  }
}
