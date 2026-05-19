import Link from "next/link";
import { Award, BookOpen, CheckCircle2, Github, GraduationCap, Mail, Sparkles, UserRound } from "lucide-react";
import { requireUser } from "@/lib/auth";

const strengths = [
  "Next.js com App Router e TypeScript",
  "Login e cadastro funcionando com PostgreSQL/Neon",
  "API interna com validação usando Zod",
  "Smart Assist local gratuito e testável",
  "Docker, logs, CI e deploy preparado para Vercel",
];

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = await requireUser();

  return (
    <div className="space-y-6">
      <section className="glass-card overflow-hidden rounded-[2rem] p-0">
        <div className="relative p-8 md:p-10">
          <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-[#7A2CFF]/25 blur-3xl" />
          <div className="absolute bottom-0 left-20 h-44 w-44 rounded-full bg-[#63E3FF]/20 blur-3xl" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-5">
              <div className="flex h-24 w-24 items-center justify-center rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#63E3FF]/25 to-[#7A2CFF]/25 text-white shadow-2xl shadow-[#7A2CFF]/10">
                <UserRound className="h-12 w-12" />
              </div>
              <div>
                <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#63E3FF]/20 bg-[#63E3FF]/10 px-3 py-1 text-xs font-bold text-[#9DEEFF]">
                  <GraduationCap className="h-4 w-4" /> Perfil do usuário
                </p>
                <h2 className="text-4xl font-black text-white md:text-5xl">{user.name}</h2>
                <p className="mt-2 max-w-2xl text-white/60">
                  {user.course || "Usuário do AulaFlow AI"} {user.institution ? `• ${user.institution}` : ""}
                </p>
              </div>
            </div>
            <Link href="/lesson-plans/new" className="primary-button">
              <Sparkles className="h-5 w-5" /> Testar Smart Assist
            </Link>
          </div>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-3">
        <section className="glass-card rounded-[2rem] p-6 lg:col-span-2">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-[#63E3FF]"><Award className="h-5 w-5" /></div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#63E3FF]/70">Apresentação</p>
              <h3 className="text-2xl font-black text-white">Sobre esta entrega</h3>
            </div>
          </div>
          <p className="leading-7 text-white/65">
            O AulaFlow AI foi montado como uma aplicação fullstack em Next.js, com login, cadastro, CRUD completo de planos de aula, filtros, paginação, validação e Smart Assist gratuito. Cada usuário acessa apenas os próprios planos.
          </p>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {strengths.map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-3xl border border-white/10 bg-white/5 p-4 text-white/70">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#63E3FF]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="glass-card rounded-[2rem] p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-[#E548FF]"><Mail className="h-5 w-5" /></div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E548FF]/70">Dados rápidos</p>
              <h3 className="text-2xl font-black text-white">Conta</h3>
            </div>
          </div>
          <div className="space-y-3 text-sm text-white/65">
            <div className="rounded-3xl bg-white/5 p-4">
              <p className="text-white/40">Nome</p>
              <p className="mt-1 font-bold text-white">{user.name}</p>
            </div>
            <div className="rounded-3xl bg-white/5 p-4">
              <p className="text-white/40">E-mail</p>
              <p className="mt-1 font-bold text-white">{user.email}</p>
            </div>
            <div className="rounded-3xl bg-white/5 p-4">
              <p className="text-white/40">Área de foco</p>
              <p className="mt-1 font-bold text-white">{user.area || "Não informada"}</p>
            </div>
            <div className="rounded-3xl bg-white/5 p-4">
              <p className="text-white/40">Repositório</p>
              <p className="mt-1 inline-flex items-center gap-2 font-bold text-white"><Github className="h-4 w-4" /> GitHub público</p>
            </div>
          </div>
        </section>
      </div>

      <section className="glass-card rounded-[2rem] p-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#63E3FF]/70">Demonstração</p>
            <h3 className="mt-1 text-2xl font-black text-white">Roteiro ideal para o vídeo</h3>
            <p className="mt-2 text-white/55">Mostre cadastro, login, dashboard, criação de plano, Smart Assist com loading, aplicação das recomendações, filtros e paginação.</p>
          </div>
          <Link href="/lesson-plans" className="secondary-button"><BookOpen className="h-5 w-5" /> Ver planos</Link>
        </div>
      </section>
    </div>
  );
}
