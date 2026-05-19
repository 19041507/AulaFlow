import { z } from "zod";

const textArray = z.array(z.string().min(1)).default([]);

export const lessonPlanSchema = z.object({
  title: z.string().min(3, "Informe um título com pelo menos 3 caracteres."),
  objective: z.string().min(5, "Informe o objetivo da aula."),
  summary: z.string().min(5, "Informe a ementa ou resumo."),
  scheduledDate: z.string().min(1, "Informe a data prevista."),
  discipline: z.string().min(2, "Informe a disciplina."),
  contents: textArray,
  supportResources: textArray,
  tags: textArray,
});

export const aiRecommendationSchema = z.object({
  title: z.string().min(3),
  discipline: z.string().min(2),
  summary: z.string().min(5),
});

export const loginSchema = z.object({
  email: z.string().email("Informe um e-mail válido."),
  password: z.string().min(6, "A senha precisa ter pelo menos 6 caracteres."),
});

export const registerSchema = z.object({
  name: z.string().min(3, "Informe seu nome completo."),
  email: z.string().email("Informe um e-mail válido."),
  password: z.string().min(6, "A senha precisa ter pelo menos 6 caracteres."),
  institution: z.string().optional().default(""),
  course: z.string().optional().default(""),
  area: z.string().optional().default(""),
  teachingLevel: z.string().optional().default(""),
  aiTone: z.string().optional().default("Prático, claro e direto"),
  recommendationProfile: z.string().optional().default("Recomendações objetivas com exemplos aplicáveis"),
});

export const userSettingsSchema = z.object({
  name: z.string().min(3, "Informe seu nome."),
  institution: z.string().optional().default(""),
  course: z.string().optional().default(""),
  area: z.string().optional().default(""),
  teachingLevel: z.string().optional().default(""),
  aiTone: z.string().min(3, "Informe o estilo da IA."),
  recommendationProfile: z.string().min(3, "Informe o perfil de recomendação."),
});

export type LessonPlanInput = z.infer<typeof lessonPlanSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
