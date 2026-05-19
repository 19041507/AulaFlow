import { Settings2 } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { SecurityChecklist, UserSettingsForm } from "@/components/user/UserSettingsForm";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const user = await requireUser();

  return (
    <div className="space-y-6">
      <section className="glass-card rounded-[2rem] p-8">
        <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#63E3FF]/20 bg-[#63E3FF]/10 px-3 py-1 text-xs font-bold text-[#9DEEFF]">
          <Settings2 className="h-4 w-4" /> Configurações do usuário
        </p>
        <h2 className="text-4xl font-black text-white md:text-5xl">Personalize seu perfil</h2>
        <p className="mt-3 max-w-3xl text-white/60">
          Edite seus dados de usuário e preferências do Smart Assist. As informações são salvas no banco de dados.
        </p>
      </section>

      <UserSettingsForm
        initialSettings={{
          name: user.name,
          institution: user.institution || "",
          course: user.course || "",
          area: user.area || "",
          teachingLevel: user.teachingLevel || "Ensino técnico / superior inicial",
          aiTone: user.aiTone || "Prático, claro e direto",
          recommendationProfile: user.recommendationProfile || "Recomendações objetivas com exemplos aplicáveis",
        }}
      />

      <SecurityChecklist />
    </div>
  );
}
