import { NextRequest, NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import { logger } from "@/lib/logger";
import { requireUser } from "@/lib/auth";
import { deleteLessonPlan, findLessonPlanById, updateLessonPlan } from "@/lib/db";
import { lessonPlanSchema } from "@/lib/validations";

type Params = { params: Promise<{ id: string }> };

export async function GET(_: NextRequest, { params }: Params) {
  const user = await requireUser();
  const { id } = await params;
  const plan = await findLessonPlanById(id, user.id);
  if (!plan) return NextResponse.json({ error: "Plano não encontrado." }, { status: 404 });
  return NextResponse.json(plan);
}

export async function PUT(request: NextRequest, { params }: Params) {
  const user = await requireUser();
  try {
    const { id } = await params;
    const body = await request.json();
    const parsed = lessonPlanSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.errors[0]?.message ?? "Dados inválidos." }, { status: 400 });
    }

    const plan = await updateLessonPlan(id, user.id, parsed.data);
    if (!plan) return NextResponse.json({ error: "Plano não encontrado." }, { status: 404 });

    logger.info("Lesson plan updated", { id: plan.id, title: plan.title, userId: user.id });
    return NextResponse.json(plan);
  } catch (error) {
    logger.error("Update lesson plan failed", { error: error instanceof Error ? error.message : "unknown" });
    return NextResponse.json({ error: "Erro ao atualizar plano de aula." }, { status: 500 });
  }
}

export async function DELETE(_: NextRequest, { params }: Params) {
  const user = await requireUser();
  try {
    const { id } = await params;
    const deleted = await deleteLessonPlan(id, user.id);
    if (!deleted) return NextResponse.json({ error: "Plano não encontrado." }, { status: 404 });
    logger.info("Lesson plan deleted", { id, userId: user.id });
    return NextResponse.json({ ok: true });
  } catch (error) {
    logger.error("Delete lesson plan failed", { error: error instanceof Error ? error.message : "unknown" });
    return NextResponse.json({ error: "Erro ao excluir plano de aula." }, { status: 500 });
  }
}
