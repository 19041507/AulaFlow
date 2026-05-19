import Link from "next/link";
import { ArrowRight, BookOpen, CalendarDays, Tags } from "lucide-react";

type LessonPlanCardProps = {
  plan: {
    id: string;
    title: string;
    objective: string;
    discipline: string;
    scheduledDate: Date | string;
    tags: string[];
  };
};

export function LessonPlanCard({ plan }: LessonPlanCardProps) {
  const date = new Date(plan.scheduledDate).toLocaleDateString("pt-BR", { timeZone: "UTC" });

  return (
    <article className="glass-card glass-card-hover group overflow-hidden rounded-[1.7rem] p-5">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="mb-2 inline-flex rounded-full border border-[#63E3FF]/20 bg-[#63E3FF]/10 px-3 py-1 text-xs font-bold text-[#9DEEFF]">
            {plan.discipline}
          </p>
          <h3 className="line-clamp-2 text-xl font-black leading-tight text-white">{plan.title}</h3>
          <p className="mt-3 line-clamp-2 text-sm leading-6 text-white/55">{plan.objective}</p>
        </div>
      </div>

      <div className="space-y-3 text-sm text-white/60">
        <p className="flex items-center gap-2"><BookOpen size={16} className="text-[#63E3FF]" /> {plan.discipline}</p>
        <p className="flex items-center gap-2"><CalendarDays size={16} className="text-[#E548FF]" /> {date}</p>
        <div className="flex flex-wrap items-center gap-2">
          <Tags size={16} className="text-[#7A2CFF]" />
          {plan.tags.length ? plan.tags.slice(0, 3).map((tag) => <span key={tag} className="chip">{tag}</span>) : <span>Sem tags</span>}
        </div>
      </div>

      <div className="mt-6 flex gap-2">
        <Link href={`/lesson-plans/${plan.id}`} className="secondary-button flex-1 px-4 py-2 text-sm">Detalhes</Link>
        <Link href={`/lesson-plans/${plan.id}/edit`} className="primary-button px-4 py-2 text-sm">
          Editar <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
