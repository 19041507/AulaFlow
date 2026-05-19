import Link from "next/link";
import { Filter, FilePlus2, Search } from "lucide-react";
import { listLessonPlans } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { LessonPlanCard } from "@/components/lesson-plans/LessonPlanCard";
import { EmptyState } from "@/components/lesson-plans/EmptyState";

export const dynamic = "force-dynamic";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function LessonPlansPage({ searchParams }: { searchParams: SearchParams }) {
  const user = await requireUser();
  const params = await searchParams;
  const page = Math.max(Number(params.page ?? 1), 1);
  const limit = 9;
  const search = typeof params.search === "string" ? params.search : "";
  const discipline = typeof params.discipline === "string" ? params.discipline : "";
  const tag = typeof params.tag === "string" ? params.tag : "";
  const date = typeof params.date === "string" ? params.date : "";
  const sortByParam = typeof params.sortBy === "string" ? params.sortBy : "createdAt";
  const sortBy = ["title", "createdAt", "scheduledDate"].includes(sortByParam) ? sortByParam : "createdAt";
  const order = params.order === "asc" ? "asc" : "desc";

  const { items: plans, total, totalPages } = await listLessonPlans({
    userId: user.id,
    page,
    limit,
    search: search || undefined,
    discipline: discipline || undefined,
    tag: tag || undefined,
    date: date || undefined,
    sortBy,
    order,
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#63E3FF]/70">Biblioteca</p>
          <h2 className="mt-1 text-4xl font-black text-white">Planos de aula</h2>
          <p className="mt-2 text-white/55">Busque, filtre e organize seus planejamentos com uma listagem completa.</p>
        </div>
        <Link href="/lesson-plans/new" className="primary-button">
          <FilePlus2 className="h-5 w-5" /> Novo plano
        </Link>
      </div>

      <form className="glass-card grid gap-3 rounded-[1.7rem] p-4 md:grid-cols-6">
        <div className="relative md:col-span-2">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/35" />
          <input name="search" defaultValue={search} placeholder="Buscar por título" className="field pl-12" />
        </div>
        <input name="discipline" defaultValue={discipline} placeholder="Disciplina" className="field" />
        <input name="tag" defaultValue={tag} placeholder="Tag exata" className="field" />
        <input type="date" name="date" defaultValue={date} className="field" />
        <select name="sortBy" defaultValue={sortBy} className="field">
          <option value="createdAt">Cadastro</option>
          <option value="title">Título</option>
          <option value="scheduledDate">Data prevista</option>
        </select>
        <select name="order" defaultValue={order} className="field">
          <option value="desc">Desc</option>
          <option value="asc">Asc</option>
        </select>
        <button className="primary-button md:col-span-6">
          <Filter className="h-5 w-5" /> Aplicar filtros
        </button>
      </form>

      <div className="flex items-center justify-between text-sm text-white/55">
        <span>{total} plano(s) encontrado(s)</span>
        <span>Página {page} de {totalPages}</span>
      </div>

      {plans.length ? <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{plans.map((plan) => <LessonPlanCard key={plan.id} plan={plan} />)}</div> : <EmptyState />}

      <div className="flex justify-center gap-3">
        {page > 1 && <Link className="secondary-button px-4 py-2" href={{ pathname: "/lesson-plans", query: { ...params, page: page - 1 } }}>Anterior</Link>}
        {page < totalPages && <Link className="secondary-button px-4 py-2" href={{ pathname: "/lesson-plans", query: { ...params, page: page + 1 } }}>Próxima</Link>}
      </div>
    </div>
  );
}
