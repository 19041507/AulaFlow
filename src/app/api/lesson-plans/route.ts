import { NextRequest, NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import { logger } from "@/lib/logger";
import { requireUser } from "@/lib/auth";
import { createLessonPlan, listLessonPlans } from "@/lib/db";
import { lessonPlanSchema } from "@/lib/validations";

export async function GET(request: NextRequest) {
  const user = await requireUser();
  const { searchParams } = new URL(request.url);
  const page = Math.max(Number(searchParams.get("page") ?? 1), 1);
  const limit = Math.min(Math.max(Number(searchParams.get("limit") ?? 9), 1), 50);
  const sortByParam = searchParams.get("sortBy") ?? "createdAt";
  const sortBy = ["title", "createdAt", "scheduledDate"].includes(sortByParam) ? sortByParam : "createdAt";
  const order = searchParams.get("order") === "asc" ? "asc" : "desc";

  const result = await listLessonPlans({
    userId: user.id,
    page,
    limit,
    search: searchParams.get("search") || undefined,
    discipline: searchParams.get("discipline") || undefined,
    tag: searchParams.get("tag") || undefined,
    date: searchParams.get("date") || undefined,
    sortBy,
    order,
  });

  return NextResponse.json(result);
}

export async function POST(request: NextRequest) {
  const user = await requireUser();
  try {
    const body = await request.json();
    const parsed = lessonPlanSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.errors[0]?.message ?? "Dados inválidos." }, { status: 400 });
    }

    const plan = await createLessonPlan(user.id, parsed.data);
    logger.info("Lesson plan created", { id: plan.id, title: plan.title, userId: user.id });
    return NextResponse.json(plan, { status: 201 });
  } catch (error) {
    logger.error("Create lesson plan failed", { error: error instanceof Error ? error.message : "unknown" });
    return NextResponse.json({ error: "Erro ao criar plano de aula." }, { status: 500 });
  }
}
