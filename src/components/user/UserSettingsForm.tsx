"use client";

import { FormEvent, useState } from "react";
import { toast } from "sonner";
import { Bot, GraduationCap, LockKeyhole, Save, Settings2, ShieldCheck, UserRound } from "lucide-react";

type UserSettings = {
  name: string;
  institution: string;
  course: string;
  area: string;
  teachingLevel: string;
  aiTone: string;
  recommendationProfile: string;
};

export function UserSettingsForm({ initialSettings }: { initialSettings: UserSettings }) {
  const [settings, setSettings] = useState(initialSettings);
  const [saving, setSaving] = useState(false);

  function updateField(field: keyof UserSettings, value: string) {
    setSettings((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    try {
      const response = await fetch("/api/user/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || "Erro ao salvar configurações.");
      setSettings({
        name: data.name || "",
        institution: data.institution || "",
        course: data.course || "",
        area: data.area || "",
        teachingLevel: data.teachingLevel || "",
        aiTone: data.aiTone || "Prático, claro e direto",
        recommendationProfile: data.recommendationProfile || "Recomendações objetivas com exemplos aplicáveis",
      });
      toast.success("Configurações salvas no banco de dados.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Erro ao salvar configurações.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 lg:grid-cols-[1.4fr_0.8fr]">
      <section className="glass-card rounded-[2rem] p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-[#63E3FF]"><UserRound className="h-5 w-5" /></div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#63E3FF]/70">Perfil</p>
            <h3 className="text-2xl font-black text-white">Dados do usuário</h3>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2">
            <span className="label-text">Nome completo</span>
            <input className="field" value={settings.name} onChange={(event) => updateField("name", event.target.value)} required />
          </label>
          <label className="space-y-2">
            <span className="label-text">Instituição</span>
            <input className="field" value={settings.institution} onChange={(event) => updateField("institution", event.target.value)} placeholder="Faculdade, escola, laboratório..." />
          </label>
          <label className="space-y-2">
            <span className="label-text">Curso/área</span>
            <input className="field" value={settings.course} onChange={(event) => updateField("course", event.target.value)} placeholder="ADS, Ciência da Computação..." />
          </label>
          <label className="space-y-2">
            <span className="label-text">Área de foco</span>
            <input className="field" value={settings.area} onChange={(event) => updateField("area", event.target.value)} placeholder="Tecnologia, Matemática, Redes..." />
          </label>
          <label className="space-y-2 md:col-span-2">
            <span className="label-text">Nível de ensino</span>
            <input className="field" value={settings.teachingLevel} onChange={(event) => updateField("teachingLevel", event.target.value)} placeholder="Ensino técnico / superior inicial" />
          </label>
        </div>
      </section>

      <section className="space-y-5">
        <div className="glass-card rounded-[2rem] p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-[#E548FF]"><Bot className="h-5 w-5" /></div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E548FF]/70">Smart Assist</p>
              <h3 className="text-2xl font-black text-white">Perfil da IA local</h3>
            </div>
          </div>
          <div className="space-y-4">
            <label className="block space-y-2">
              <span className="label-text">Tom das recomendações</span>
              <input className="field" value={settings.aiTone} onChange={(event) => updateField("aiTone", event.target.value)} required />
            </label>
            <label className="block space-y-2">
              <span className="label-text">Profundidade</span>
              <textarea className="field min-h-28" value={settings.recommendationProfile} onChange={(event) => updateField("recommendationProfile", event.target.value)} required />
            </label>
          </div>
        </div>

        <div className="glass-card rounded-[2rem] p-6">
          <p className="mb-3 flex items-center gap-2 font-bold text-white"><LockKeyhole className="h-4 w-4 text-[#63E3FF]" /> Segurança</p>
          <p className="text-sm leading-6 text-white/60">A URL do banco fica somente em variável de ambiente. Nenhuma connection string é exibida em tela, README ou código.</p>
        </div>

        <button disabled={saving} className="primary-button w-full justify-center">
          <Save className="h-5 w-5" /> {saving ? "Salvando..." : "Salvar configurações"}
        </button>
      </section>
    </form>
  );
}

export function SecurityChecklist() {
  const items = [
    "Login obrigatório antes de acessar o dashboard.",
    "Cadastro salvo no PostgreSQL/Neon.",
    "Senha armazenada com hash, não em texto puro.",
    "Smart Assist gratuito sem chave de API paga.",
  ];
  return (
    <section className="glass-card rounded-[2rem] p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-[#63E3FF]"><ShieldCheck className="h-5 w-5" /></div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#63E3FF]/70">Checklist</p>
          <h3 className="text-2xl font-black text-white">Requisitos de acesso e segurança</h3>
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {items.map((item) => (
          <div key={item} className="flex items-start gap-3 rounded-3xl border border-white/10 bg-white/5 p-4 text-white/70">
            <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-[#63E3FF]" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
