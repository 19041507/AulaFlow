import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, CalendarDays, Edit3, ListChecks, Tags } from "lucide-react";
import { findLessonPlanById } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { DeleteButton } from "@/components/lesson-plans/DeleteButton";

export const dynamic = "force-dynamic";

type Params = Promise<{ id: string }>;

export default async function LessonPlanDetailsPage({ params }: { params: Params }) {
  const user = await requireUser();
  const { id } = await params;
  const plan = await findLessonPlanById(id, user.id);
  if (!plan) notFound();

  return (
    <div className="space-y-6">
      <section className="glass-card relative overflow-hidden rounded-[2rem] p-8">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#7A2CFF]/20 blur-3xl" />
        <div className="relative flex flex-wrap items-start justify-between gap-5">
          <div className="max-w-3xl">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#63E3FF]/20 bg-[#63E3FF]/10 px-4 py-2 text-sm font-bold text-[#9DEEFF]">
              <BookOpen className="h-4 w-4" /> {plan.discipline}
            </p>
            <h2 className="text-4xl font-black tracking-tight text-white md:text-5xl">{plan.title}</h2>
            <p className="mt-4 flex items-center gap-2 text-white/55">
              <CalendarDays className="h-5 w-5 text-[#E548FF]" /> Data prevista: {new Date(plan.scheduledDate).toLocaleDateString("pt-BR", { timeZone: "UTC" })}
            </p>
          </div>
          <div className="flex gap-2">
            <Link href={`/lesson-plans/${plan.id}/edit`} className="primary-button px-4 py-2"><Edit3 className="h-4 w-4" /> Editar</Link>
            <DeleteButton id={plan.id} />
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <InfoBlock title="Objetivo" content={plan.objective} />
        <InfoBlock title="Ementa/Resumo" content={plan.summary} />
        <ListBlock title="Conteúdos" items={plan.contents} />
        <ListBlock title="Recursos de apoio" items={plan.supportResources} />
      </section>

      <section className="glass-card rounded-[1.7rem] p-6">
        <h3 className="flex items-center gap-2 text-xl font-black text-white"><Tags className="h-5 w-5 text-[#63E3FF]" /> Tags</h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {plan.tags.length ? plan.tags.map((tag) => <span key={tag} className="chip">{tag}</span>) : <span className="text-white/45">Sem tags</span>}
        </div>
      </section>
    </div>
  );
}

function InfoBlock({ title, content }: { title: string; content: string }) {
  return (
    <div className="glass-card rounded-[1.7rem] p-6">
      <h3 className="text-xl font-black text-white">{title}</h3>
      <p className="mt-3 leading-7 text-white/60">{content}</p>
    </div>
  );
}

function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="glass-card rounded-[1.7rem] p-6">
      <h3 className="flex items-center gap-2 text-xl font-black text-white"><ListChecks className="h-5 w-5 text-[#63E3FF]" /> {title}</h3>
      {items.length ? (
        <ul className="mt-4 space-y-3 text-white/60">
          {items.map((item) => <li key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">{item}</li>)}
        </ul>
      ) : <p className="mt-3 text-white/45">Nenhum item cadastrado.</p>}
    </div>
  );
}
