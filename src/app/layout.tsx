import type { Metadata } from "next";
import { Toaster } from "sonner";
import { AppShell } from "@/components/layout/AppShell";
import { getCurrentUser } from "@/lib/auth";
import "./globals.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "AulaFlow AI",
  description: "Gerenciamento inteligente de planos de aula com IA.",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const user = await getCurrentUser();
  return (
    <html lang="pt-BR">
      <body>
        <AppShell user={user}>{children}</AppShell>
        <Toaster richColors position="top-right" theme="dark" />
      </body>
    </html>
  );
}
