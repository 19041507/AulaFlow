"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { BookOpenCheck, Loader2, LockKeyhole, Sparkles, UserPlus } from "lucide-react";
import { AulaFlowLogo } from "@/components/layout/AulaFlowLogo";

type Mode = "login" | "register";

type AuthForm = {
  name: string;
  email: string;
  password: string;
  institution: string;
  course: string;
  area: string;
  teachingLevel: string;
  aiTone: string;
  recommendationProfile: string;
};

const initialForm: AuthForm = {
  name: "",
  email: "",
  password: "",
  institution: "",
  course: "",
  area: "",
  teachingLevel: "Ensino técnico / superior inicial",
  aiTone: "Prático, claro e direto",
  recommendationProfile: "Recomendações objetivas com exemplos aplicáveis",
};

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/";
  const [mode, setMode] = useState<Mode>("login");
  const [form, setForm] = useState<AuthForm>(initialForm);
  const [loading, setLoading] = useState(false);

  function updateField(field: keyof AuthForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";
    const payload = mode === "login" ? { email: form.email, password: form.password } : form;

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || "Erro ao autenticar.");
      toast.success(mode === "login" ? "Login realizado com sucesso." : "Cadastro criado com sucesso.");
      router.push(redirectTo);
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Erro ao autenticar.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
      <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#63E3FF]/15 blur-3xl" />
      <div className="absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-[#7A2CFF]/20 blur-3xl" />
      <div className="relative grid w-full max-w-6xl gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <section className="glass-card rounded-[2.2rem] p-8 md:p-10">
          <AulaFlowLogo />
          <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#63E3FF]/20 bg-[#63E3FF]/10 px-4 py-2 text-sm font-bold text-[#9DEEFF]">
            <Sparkles className="h-4 w-4" /> Acesso protegido
          </p>
          <h1 className="mt-5 text-4xl font-black tracking-tight text-white md:text-6xl">
            Entre para acessar seus <span className="gradient-text">planos de aula</span>.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-white/60">
            O sistema agora possui login, cadastro no banco de dados e só libera o dashboard após autenticação.
          </p>
          <div className="mt-8 grid gap-3 text-sm text-white/65">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4"><BookOpenCheck className="mb-2 h-5 w-5 text-[#63E3FF]" /> CRUD, filtros, paginação e ordenação protegidos por usuário.</div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4"><LockKeyhole className="mb-2 h-5 w-5 text-[#E548FF]" /> Senha salva com hash e sessão em cookie HTTP-only.</div>
          </div>
        </section>

        <section className="glass-card rounded-[2.2rem] p-6 md:p-8">
          <div className="mb-6 grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-white/5 p-2">
            <button type="button" onClick={() => setMode("login")} className={`rounded-xl px-4 py-3 text-sm font-black transition ${mode === "login" ? "bg-white text-black" : "text-white/60 hover:bg-white/5 hover:text-white"}`}>Entrar</button>
            <button type="button" onClick={() => setMode("register")} className={`rounded-xl px-4 py-3 text-sm font-black transition ${mode === "register" ? "bg-white text-black" : "text-white/60 hover:bg-white/5 hover:text-white"}`}>Cadastrar</button>
          </div>

          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#63E3FF]/70">{mode === "login" ? "Login" : "Cadastro completo"}</p>
            <h2 className="mt-1 text-3xl font-black text-white">{mode === "login" ? "Acesse sua conta" : "Crie seu perfil"}</h2>
            <p className="mt-2 text-white/55">{mode === "login" ? "Use seu e-mail e senha cadastrados." : "Esses dados personalizam seu perfil e as recomendações do Smart Assist."}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <>
                <label className="block space-y-2">
                  <span className="label-text">Nome completo</span>
                  <input className="field" value={form.name} onChange={(event) => updateField("name", event.target.value)} placeholder="Seu nome completo" required />
                </label>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="block space-y-2">
                    <span className="label-text">Instituição</span>
                    <input className="field" value={form.institution} onChange={(event) => updateField("institution", event.target.value)} placeholder="Faculdade, laboratório..." />
                  </label>
                  <label className="block space-y-2">
                    <span className="label-text">Curso/área</span>
                    <input className="field" value={form.course} onChange={(event) => updateField("course", event.target.value)} placeholder="ADS, Licenciatura, TI..." />
                  </label>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="block space-y-2">
                    <span className="label-text">Área de foco</span>
                    <input className="field" value={form.area} onChange={(event) => updateField("area", event.target.value)} placeholder="Tecnologia, Matemática..." />
                  </label>
                  <label className="block space-y-2">
                    <span className="label-text">Nível de ensino</span>
                    <input className="field" value={form.teachingLevel} onChange={(event) => updateField("teachingLevel", event.target.value)} />
                  </label>
                </div>
                <label className="block space-y-2">
                  <span className="label-text">Perfil do Smart Assist</span>
                  <input className="field" value={form.recommendationProfile} onChange={(event) => updateField("recommendationProfile", event.target.value)} />
                </label>
              </>
            )}

            <div className="grid gap-4 md:grid-cols-2">
              <label className="block space-y-2 md:col-span-1">
                <span className="label-text">E-mail</span>
                <input type="email" className="field" value={form.email} onChange={(event) => updateField("email", event.target.value)} placeholder="voce@email.com" required />
              </label>
              <label className="block space-y-2 md:col-span-1">
                <span className="label-text">Senha</span>
                <input type="password" className="field" value={form.password} onChange={(event) => updateField("password", event.target.value)} placeholder="Mínimo 6 caracteres" required minLength={6} />
              </label>
            </div>

            <button disabled={loading} className="primary-button w-full justify-center">
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : mode === "login" ? <LockKeyhole className="h-5 w-5" /> : <UserPlus className="h-5 w-5" />}
              {loading ? "Processando..." : mode === "login" ? "Entrar no sistema" : "Criar conta e entrar"}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
