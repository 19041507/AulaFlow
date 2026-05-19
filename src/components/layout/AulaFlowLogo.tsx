import { Sparkles } from "lucide-react";

export function AulaFlowLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-[#63E3FF]/25 via-[#7A2CFF]/25 to-[#E548FF]/25 shadow-glow">
        <div className="absolute inset-0 rounded-2xl bg-black/30" />
        <Sparkles className="relative h-6 w-6 text-[#63E3FF]" />
      </div>
      {!compact && (
        <div>
          <p className="text-xl font-black leading-none tracking-tight text-white">AulaFlow</p>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.24em] text-[#63E3FF]/80">AI Studio</p>
        </div>
      )}
    </div>
  );
}
