import Link from "next/link";
import type React from "react";
import { ArrowRight, BookOpen, CalendarClock, FilePlus2, Sparkles, Tags, Wand2 } from "lucide-react";
import { countLessonPlans, listLessonPlanStatsRows, listRecentLessonPlans } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { LessonPlanCard } from "@/components/lesson-plans/LessonPlanCard";
import { EmptyState } from "@/components/lesson-plans/EmptyState";

export const dynamic = "force-dynamic";

export default async function Home() {
  const user = await requireUser();
  const [plans, total, disciplines] = await Promise.all([
    listRecentLessonPlans(user.id, 3),
    countLessonPlans(user.id),
    listLessonPlanStatsRows(user.id),
  ]);

  const uniqueDisciplines = new Set(disciplines.map((item) => item.discipline)).size;
  const tags = disciplines.flatMap((item) => item.tags);
  const uniqueTags = new Set(tags).size;
  const now = new Date();
  const nextSevenDays = new Date(now);
  nextSevenDays.setDate(now.getDate() + 7);
  const upcoming = disciplines.filter((item) => item.scheduledDate >= now && item.scheduledDate <= nextSevenDays).length;

  return (
    <div className="space-y-8">
      <section className="glass-card relative overflow-hidden rounded-[2rem] p-8 md:p-12">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#7A2CFF]/20 blur-3xl" />
        <div className="absolute -bottom-24 left-20 h-72 w-72 rounded-full bg-[#63E3FF]/10 blur-3xl" />
        <div className="relative grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#63E3FF]/20 bg-[#63E3FF]/10 px-4 py-2 text-sm font-bold text-[#9DEEFF]">
              <Sparkles className="h-4 w-4" /> Smart Assist para professores
            </p>
            <h2 className="max-w-4xl text-4xl font-black tracking-tight text-white md:text-6xl">
              Olá, {user.name.split(" ")[0]}. Planeje aulas com organização, segurança e <span className="gradient-text">Smart Assist.</span>
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/60">
              Organize planos, filtre disciplinas, acompanhe datas e gere recomendações pedagógicas em um fluxo visual inspirado na Versia.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/lesson-plans/new" className="primary-button">
                <FilePlus2 className="h-5 w-5" /> Criar plano
              </Link>
              <Link href="/lesson-plans" className="secondary-button">
                Ver listagem <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div className="glass-card rounded-[2rem] p-5">
            <div className="rounded-[1.5rem] bg-gradient-to-br from-[#63E3FF]/15 via-[#7A2CFF]/15 to-[#E548FF]/15 p-5">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#63E3FF]">
                <Wand2 className="h-7 w-7" />
              </div>
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#63E3FF]/70">IA pedagógica</p>
              <h3 className="mt-3 text-2xl font-black text-white">Sugestões em JSON, validação e fallback seguro.</h3>
              <p className="mt-3 text-sm leading-6 text-white/55">O backend monta um prompt claro e retorna conteúdos, tópicos, recursos e tags para preencher o formulário.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        <MetricCard icon={<BookOpen />} label="Planos cadastrados" value={total} />
        <MetricCard icon={<CalendarClock />} label="Próximos 7 dias" value={upcoming} />
        <MetricCard icon={<Tags />} label="Disciplinas" value={uniqueDisciplines} />
        <MetricCard icon={<Sparkles />} label="Tags únicas" value={uniqueTags} />
      </section>

      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#63E3FF]/70">Recentes</p>
            <h2 className="mt-1 text-3xl font-black text-white">Planos adicionados</h2>
            <p className="mt-1 text-white/55">Acompanhe os últimos planejamentos cadastrados.</p>
          </div>
          <Link href="/lesson-plans" className="secondary-button px-4 py-2">Ver todos</Link>
        </div>
        {plans.length ? <div className="grid gap-4 md:grid-cols-3">{plans.map((plan) => <LessonPlanCard key={plan.id} plan={plan} />)}</div> : <EmptyState />}
      </section>
    </div>
  );
}

function MetricCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <div className="glass-card glass-card-hover rounded-[1.7rem] p-5">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#63E3FF]/20 to-[#7A2CFF]/20 text-[#63E3FF]">{icon}</div>
      <p className="text-4xl font-black text-white">{value}</p>
      <p className="mt-1 text-sm font-semibold text-white/55">{label}</p>
    </div>
  );
}
