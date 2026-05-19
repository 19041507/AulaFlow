import { LessonPlanForm } from "@/components/lesson-plans/LessonPlanForm";
import { requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function NewLessonPlanPage() {
  await requireUser();
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#63E3FF]/70">Criação</p>
        <h2 className="mt-1 text-4xl font-black text-white">Novo plano de aula</h2>
        <p className="mt-2 text-white/55">Preencha os dados e use o Smart Assist para enriquecer o conteúdo.</p>
      </div>
      <LessonPlanForm />
    </div>
  );
}
