import { notFound } from "next/navigation";
import { findLessonPlanById } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { LessonPlanForm } from "@/components/lesson-plans/LessonPlanForm";

export const dynamic = "force-dynamic";

type Params = Promise<{ id: string }>;

export default async function EditLessonPlanPage({ params }: { params: Params }) {
  const user = await requireUser();
  const { id } = await params;
  const plan = await findLessonPlanById(id, user.id);
  if (!plan) notFound();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#63E3FF]/70">Edição</p>
        <h2 className="mt-1 text-4xl font-black text-white">Editar plano de aula</h2>
        <p className="mt-2 text-white/55">Atualize os dados ou gere novas recomendações com IA.</p>
      </div>
      <LessonPlanForm initialPlan={{ ...plan, scheduledDate: plan.scheduledDate.toISOString() }} />
    </div>
  );
}
