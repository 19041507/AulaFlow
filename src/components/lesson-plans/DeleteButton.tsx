"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export function DeleteButton({ id }: { id: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (!confirm("Tem certeza que deseja excluir este plano?")) return;
    setLoading(true);
    const response = await fetch(`/api/lesson-plans/${id}`, { method: "DELETE" });
    setLoading(false);
    if (!response.ok) {
      toast.error("Não foi possível excluir o plano.");
      return;
    }
    toast.success("Plano excluído com sucesso.");
    router.push("/lesson-plans");
    router.refresh();
  }

  return (
    <button onClick={handleDelete} disabled={loading} className="danger-button">
      {loading ? "Excluindo..." : "Excluir"}
    </button>
  );
}
