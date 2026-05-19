import { NextRequest, NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import { requireUser } from "@/lib/auth";
import { updateUserSettings } from "@/lib/db";
import { userSettingsSchema } from "@/lib/validations";

export async function PUT(request: NextRequest) {
  const user = await requireUser();
  const body = await request.json();
  const parsed = userSettingsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.errors[0]?.message ?? "Dados inválidos." }, { status: 400 });
  }

  const updatedUser = await updateUserSettings(user.id, {
    name: parsed.data.name.trim(),
    institution: parsed.data.institution || null,
    course: parsed.data.course || null,
    area: parsed.data.area || null,
    teachingLevel: parsed.data.teachingLevel || null,
    aiTone: parsed.data.aiTone || null,
    recommendationProfile: parsed.data.recommendationProfile || null,
  });

  return NextResponse.json(updatedUser);
}
