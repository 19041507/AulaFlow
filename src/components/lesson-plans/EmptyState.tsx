import Link from "next/link";
import { FilePlus2, Sparkles } from "lucide-react";

export function EmptyState() {
  return (
    <div className="glass-card rounded-[2rem] border-dashed p-10 text-center">
      <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-[#63E3FF]/20 to-[#7A2CFF]/20 text-[#63E3FF]">
        <Sparkles className="h-8 w-8" />
      </div>
      <h3 className="text-2xl font-black text-white">Nenhum plano encontrado</h3>
      <p className="mx-auto mt-2 max-w-lg text-white/55">Crie seu primeiro plano de aula e use o Smart Assist para gerar conteúdos, recursos e tags automaticamente.</p>
      <Link href="/lesson-plans/new" className="primary-button mt-6">
        <FilePlus2 className="h-5 w-5" /> Criar plano
      </Link>
    </div>
  );
}
