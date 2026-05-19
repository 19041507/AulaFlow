"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Bot, Check, Loader2, Sparkles, X } from "lucide-react";
import { joinArray, splitByComma } from "@/lib/utils";

type Plan = {
  id?: string;
  title: string;
  objective: string;
  summary: string;
  scheduledDate: string | Date;
  discipline: string;
  contents: string[];
  supportResources: string[];
  tags: string[];
};

type Recommendations = {
  complementaryContents: string[];
  relatedTopics: string[];
  recommendedTags: string[];
  supportResources: string[];
};

const emptyPlan: Plan = {
  title: "",
  objective: "",
  summary: "",
  scheduledDate: "",
  discipline: "",
  contents: [],
  supportResources: [],
  tags: [],
};

function formatDateForInput(value: string | Date) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
}

export function LessonPlanForm({ initialPlan }: { initialPlan?: Plan }) {
  const router = useRouter();
  const [plan, setPlan] = useState<Plan>({ ...(initialPlan ?? emptyPlan), scheduledDate: formatDateForInput(initialPlan?.scheduledDate ?? "") });
  const [contentsText, setContentsText] = useState(joinArray(initialPlan?.contents));
  const [resourcesText, setResourcesText] = useState(joinArray(initialPlan?.supportResources));
  const [tagsText, setTagsText] = useState(joinArray(initialPlan?.tags));
  const [saving, setSaving] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<Recommendations | null>(null);

  function updateField(field: keyof Plan, value: string) {
    setPlan((current) => ({ ...current, [field]: value }));
  }

  async function handleSmartAssist() {
    if (!plan.title || !plan.discipline || !plan.summary) {
      toast.error("Preencha título, disciplina e resumo antes de usar a IA.");
      return;
    }
    setAiLoading(true);
    try {
      const response = await fetch("/api/ai/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: plan.title, discipline: plan.discipline, summary: plan.summary }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data?.error ?? "Erro ao chamar IA");
      setRecommendations(data);
      toast.success("Recomendações geradas com sucesso.");
    } catch {
      toast.error("Não foi possível gerar recomendações agora. Você ainda pode preencher manualmente.");
    } finally {
      setAiLoading(false);
    }
  }

  function applyRecommendations() {
    if (!recommendations) return;
    setContentsText(recommendations.complementaryContents.join(", "));
    setResourcesText(recommendations.supportResources.join(", "));
    setTagsText(recommendations.recommendedTags.join(", "));
    setRecommendations(null);
    toast.success("Recomendações aplicadas ao formulário.");
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    const payload = {
      ...plan,
      contents: splitByComma(contentsText),
      supportResources: splitByComma(resourcesText),
      tags: splitByComma(tagsText),
    };

    const url = initialPlan?.id ? `/api/lesson-plans/${initialPlan.id}` : "/api/lesson-plans";
    const method = initialPlan?.id ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data?.error ?? "Erro ao salvar plano");
      toast.success(initialPlan?.id ? "Plano atualizado." : "Plano criado.");
      router.push(`/lesson-plans/${data.id}`);
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Erro ao salvar plano.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="glass-card space-y-6 rounded-[2rem] p-6">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2">
            <span className="label-text">Título da aula</span>
            <input value={plan.title} onChange={(e) => updateField("title", e.target.value)} className="field" placeholder="Ex.: Introdução ao OSPF" required minLength={3} />
          </label>
          <label className="space-y-2">
            <span className="label-text">Disciplina</span>
            <input value={plan.discipline} onChange={(e) => updateField("discipline", e.target.value)} className="field" placeholder="Ex.: Redes de Computadores" required minLength={2} />
          </label>
        </div>

        <label className="block space-y-2">
          <span className="label-text">Objetivo</span>
          <textarea value={plan.objective} onChange={(e) => updateField("objective", e.target.value)} className="field min-h-24" placeholder="Descreva o objetivo da aula" required minLength={5} />
        </label>

        <label className="block space-y-2">
          <span className="label-text">Ementa/Resumo</span>
          <textarea value={plan.summary} onChange={(e) => updateField("summary", e.target.value)} className="field min-h-28" placeholder="Resumo do conteúdo abordado" required minLength={5} />
        </label>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2">
            <span className="label-text">Data prevista</span>
            <input type="date" value={String(plan.scheduledDate)} onChange={(e) => updateField("scheduledDate", e.target.value)} className="field" required />
          </label>
          <div className="space-y-2">
            <span className="label-text">Smart Assist</span>
            <button type="button" onClick={handleSmartAssist} disabled={aiLoading} className="primary-button w-full">
              {aiLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
              {aiLoading ? "A IA está analisando seu plano..." : "Gerar Recomendações com IA"}
            </button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="block space-y-2">
            <span className="label-text">Conteúdos</span>
            <textarea value={contentsText} onChange={(e) => setContentsText(e.target.value)} className="field min-h-28" placeholder="Separe por vírgula" />
          </label>

          <label className="block space-y-2">
            <span className="label-text">Recursos de apoio</span>
            <textarea value={resourcesText} onChange={(e) => setResourcesText(e.target.value)} className="field min-h-28" placeholder="Slides, vídeos, exercícios..." />
          </label>
        </div>

        <label className="block space-y-2">
          <span className="label-text">Tags</span>
          <input value={tagsText} onChange={(e) => setTagsText(e.target.value)} className="field" placeholder="redes, ospf, roteamento" />
        </label>

        <div className="flex flex-wrap justify-end gap-3 border-t border-white/10 pt-5">
          <button type="button" onClick={() => router.back()} className="secondary-button">Cancelar</button>
          <button disabled={saving} className="primary-button">
            {saving ? <Loader2 className="h-5 w-5 animate-spin" /> : <Check className="h-5 w-5" />}
            {saving ? "Salvando..." : "Salvar plano"}
          </button>
        </div>
      </form>

      {recommendations && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="glass-card max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#63E3FF]/20 bg-[#63E3FF]/10 px-3 py-1 text-xs font-bold text-[#9DEEFF]"><Bot className="h-4 w-4" /> Smart Assist</p>
                <h2 className="text-3xl font-black text-white">Sugestões da IA</h2>
                <p className="mt-2 text-white/55">Revise antes de aplicar ao formulário.</p>
              </div>
              <button onClick={() => setRecommendations(null)} className="rounded-2xl border border-white/10 bg-white/5 p-3 text-white/70 hover:bg-white/10 hover:text-white"><X className="h-5 w-5" /></button>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <RecommendationBlock title="Conteúdos" items={recommendations.complementaryContents} />
              <RecommendationBlock title="Tópicos relacionados" items={recommendations.relatedTopics} />
              <RecommendationBlock title="Tags" items={recommendations.recommendedTags} />
              <RecommendationBlock title="Recursos" items={recommendations.supportResources} />
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={() => setRecommendations(null)} className="secondary-button">Cancelar</button>
              <button onClick={applyRecommendations} className="primary-button">Aplicar recomendações</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function RecommendationBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
      <h3 className="font-black text-white">{title}</h3>
      <ul className="mt-3 space-y-2 text-sm text-white/60">
        {items.map((item) => <li key={item} className="rounded-2xl bg-black/20 px-3 py-2">{item}</li>)}
      </ul>
    </div>
  );
}
