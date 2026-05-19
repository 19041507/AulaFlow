"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useMemo, useState } from "react";
import { BarChart3, BookOpen, FilePlus2, LogOut, Menu, Search, Settings, Sparkles, User, X } from "lucide-react";
import { toast } from "sonner";
import { AulaFlowLogo } from "./AulaFlowLogo";

type ShellUser = {
  id: string;
  name: string;
  email: string;
  institution: string | null;
  course: string | null;
} | null;

const navItems = [
  { href: "/", label: "Dashboard", icon: BarChart3 },
  { href: "/lesson-plans", label: "Planos de Aula", icon: BookOpen },
  { href: "/lesson-plans/new", label: "Novo Plano", icon: FilePlus2 },
  { href: "/profile", label: "Perfil", icon: User },
  { href: "/settings", label: "Configurações", icon: Settings },
];

export function AppShell({ children, user }: { children: ReactNode; user: ShellUser }) {
  const pathname = usePathname();
  const router = useRouter();
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const isAuthPage = pathname === "/login";

  const pageTitle = useMemo(() => {
    if (pathname === "/") return "Dashboard";
    if (pathname === "/login") return "Acesso";
    if (pathname === "/lesson-plans/new") return "Novo plano";
    if (pathname?.includes("/edit")) return "Editar plano";
    if (pathname?.startsWith("/lesson-plans/")) return "Detalhes do plano";
    if (pathname === "/profile") return "Perfil";
    if (pathname === "/settings") return "Configurações";
    return "Planos de aula";
  }, [pathname]);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      toast.success("Você saiu da conta.");
      router.push("/login");
      router.refresh();
    } catch {
      toast.error("Não foi possível sair agora.");
    } finally {
      setLoggingOut(false);
    }
  }

  if (isAuthPage) {
    return <main className="min-h-screen bg-[#050505]">{children}</main>;
  }

  const displayName = user?.name || "Usuário";
  const subtitle = user?.course || user?.institution || user?.email || "AulaFlow AI";

  return (
    <div className="min-h-screen bg-[#050505]">
      <button
        onClick={() => setShowMobileMenu((current) => !current)}
        className="fixed left-4 top-4 z-50 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-black/40 text-white backdrop-blur-xl lg:hidden"
        aria-label="Abrir menu"
      >
        {showMobileMenu ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      <aside className={`fixed left-0 top-0 z-50 flex h-full w-72 flex-col border-r border-white/10 bg-black/40 p-6 backdrop-blur-xl transition-transform duration-300 lg:translate-x-0 ${showMobileMenu ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="pointer-events-none absolute bottom-0 right-0 top-0 w-10 bg-gradient-to-r from-transparent to-[#050505]/50" />
        <AulaFlowLogo />

        <div className="mt-8 rounded-3xl border border-white/10 bg-gradient-to-br from-[#63E3FF]/10 to-[#7A2CFF]/10 p-4">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-[#63E3FF]">
            <Sparkles className="h-5 w-5" />
          </div>
          <p className="text-sm font-bold text-white">Smart Assist ativo</p>
          <p className="mt-1 text-xs leading-5 text-white/55">Gere recomendações pedagógicas locais, sem chave paga e sem expor credenciais.</p>
        </div>

        <nav className="mt-8 flex-1 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setShowMobileMenu(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-all ${active ? "bg-gradient-to-r from-[#63E3FF]/20 to-[#7A2CFF]/20 text-white" : "text-white/60 hover:bg-white/5 hover:text-white"}`}
              >
                <Icon className="h-5 w-5" />
                <span className="font-semibold">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 pt-4">
          <Link href="/profile" onClick={() => setShowMobileMenu(false)} className="mb-3 flex items-center gap-3 rounded-2xl bg-white/5 p-3 transition hover:bg-white/10">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white">
              <User className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-white">{displayName}</p>
              <p className="truncate text-xs text-white/45">{subtitle}</p>
            </div>
          </Link>
          <button onClick={handleLogout} disabled={loggingOut} className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-bold text-white/70 transition hover:bg-white/10 hover:text-white disabled:opacity-60">
            <LogOut className="h-4 w-4" /> {loggingOut ? "Saindo..." : "Sair"}
          </button>
        </div>
      </aside>

      {showMobileMenu && <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden" onClick={() => setShowMobileMenu(false)} />}

      <main className="lg:ml-72">
        <header className="sticky top-0 z-30 border-b border-white/5 bg-black/40 px-4 py-4 backdrop-blur-xl md:px-8">
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-b from-transparent to-[#050505]/30" />
          <div className="flex items-center justify-between gap-4">
            <div className="hidden flex-1 md:block">
              <div className="relative max-w-xl">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/35" />
                <input placeholder="Buscar planos, disciplinas ou tags..." className="field py-3 pl-12" readOnly />
              </div>
            </div>
            <div className="ml-14 lg:ml-0">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#63E3FF]/70">AulaFlow AI</p>
              <h1 className="text-xl font-black text-white md:text-2xl">{pageTitle}</h1>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">{children}</div>
      </main>
    </div>
  );
}
