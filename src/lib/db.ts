import "server-only";

import { Pool } from "pg";
import { randomUUID } from "crypto";

type DbGlobal = typeof globalThis & {
  aulaflowPool?: Pool;
  aulaflowSchemaReady?: Promise<void>;
};

const globalForDb = globalThis as DbGlobal;

function getDatabaseUrl() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL não configurada. Adicione a variável na Vercel e no .env local.");
  }
  return url;
}

function getPool() {
  if (!globalForDb.aulaflowPool) {
    globalForDb.aulaflowPool = new Pool({
      connectionString: getDatabaseUrl(),
      ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : undefined,
      max: 3,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 10_000,
    });
  }
  return globalForDb.aulaflowPool;
}

export const pool = {
  query: (...args: any[]) => (getPool() as any).query(...args),
} as Pool;

export type AppUser = {
  id: string;
  name: string;
  email: string;
  passwordHash?: string;
  institution: string | null;
  course: string | null;
  area: string | null;
  teachingLevel: string | null;
  aiTone: string | null;
  recommendationProfile: string | null;
};

export type LessonPlan = {
  id: string;
  title: string;
  objective: string;
  summary: string;
  scheduledDate: Date;
  discipline: string;
  contents: string[];
  supportResources: string[];
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  userId: string | null;
};

type LessonPlanInput = {
  title: string;
  objective: string;
  summary: string;
  scheduledDate: string;
  discipline: string;
  contents: string[];
  supportResources: string[];
  tags: string[];
};

function userFromRow(row: any): AppUser {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    passwordHash: row.password_hash,
    institution: row.institution,
    course: row.course,
    area: row.area,
    teachingLevel: row.teaching_level,
    aiTone: row.ai_tone,
    recommendationProfile: row.recommendation_profile,
  };
}

function planFromRow(row: any): LessonPlan {
  return {
    id: row.id,
    title: row.title,
    objective: row.objective,
    summary: row.summary,
    scheduledDate: new Date(row.scheduled_date),
    discipline: row.discipline,
    contents: row.contents ?? [],
    supportResources: row.support_resources ?? [],
    tags: row.tags ?? [],
    createdAt: new Date(row.created_at),
    updatedAt: new Date(row.updated_at),
    userId: row.user_id,
  };
}

export async function ensureSchema() {
  if (!globalForDb.aulaflowSchemaReady) {
    globalForDb.aulaflowSchemaReady = pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        institution TEXT,
        course TEXT,
        area TEXT,
        teaching_level TEXT,
        ai_tone TEXT DEFAULT 'Prático, claro e direto',
        recommendation_profile TEXT DEFAULT 'Recomendações objetivas com exemplos aplicáveis',
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS lesson_plans (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        objective TEXT NOT NULL,
        summary TEXT NOT NULL,
        scheduled_date TIMESTAMPTZ NOT NULL,
        discipline TEXT NOT NULL,
        contents TEXT[] NOT NULL DEFAULT '{}',
        support_resources TEXT[] NOT NULL DEFAULT '{}',
        tags TEXT[] NOT NULL DEFAULT '{}',
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        user_id TEXT REFERENCES users(id) ON DELETE CASCADE
      );

      CREATE INDEX IF NOT EXISTS lesson_plans_user_id_idx ON lesson_plans(user_id);
      CREATE INDEX IF NOT EXISTS lesson_plans_title_idx ON lesson_plans(title);
      CREATE INDEX IF NOT EXISTS lesson_plans_discipline_idx ON lesson_plans(discipline);
      CREATE INDEX IF NOT EXISTS lesson_plans_scheduled_date_idx ON lesson_plans(scheduled_date);
    `).then(() => undefined);
  }
  return globalForDb.aulaflowSchemaReady;
}

export async function findUserByEmail(email: string) {
  await ensureSchema();
  const result = await pool.query("SELECT * FROM users WHERE email = $1 LIMIT 1", [email]);
  return result.rows[0] ? userFromRow(result.rows[0]) : null;
}

export async function findUserById(id: string) {
  await ensureSchema();
  const result = await pool.query("SELECT * FROM users WHERE id = $1 LIMIT 1", [id]);
  return result.rows[0] ? userFromRow(result.rows[0]) : null;
}

export async function createUser(data: {
  name: string;
  email: string;
  passwordHash: string;
  institution?: string | null;
  course?: string | null;
  area?: string | null;
  teachingLevel?: string | null;
  aiTone?: string | null;
  recommendationProfile?: string | null;
}) {
  await ensureSchema();
  const id = randomUUID();
  const result = await pool.query(
    `INSERT INTO users (id, name, email, password_hash, institution, course, area, teaching_level, ai_tone, recommendation_profile)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
     RETURNING *`,
    [
      id,
      data.name,
      data.email,
      data.passwordHash,
      data.institution || null,
      data.course || null,
      data.area || null,
      data.teachingLevel || null,
      data.aiTone || "Prático, claro e direto",
      data.recommendationProfile || "Recomendações objetivas com exemplos aplicáveis",
    ],
  );
  return userFromRow(result.rows[0]);
}

export async function updateUserSettings(userId: string, data: {
  name: string;
  institution?: string | null;
  course?: string | null;
  area?: string | null;
  teachingLevel?: string | null;
  aiTone?: string | null;
  recommendationProfile?: string | null;
}) {
  await ensureSchema();
  const result = await pool.query(
    `UPDATE users
     SET name=$2, institution=$3, course=$4, area=$5, teaching_level=$6, ai_tone=$7, recommendation_profile=$8, updated_at=NOW()
     WHERE id=$1
     RETURNING *`,
    [userId, data.name, data.institution || null, data.course || null, data.area || null, data.teachingLevel || null, data.aiTone || null, data.recommendationProfile || null],
  );
  return userFromRow(result.rows[0]);
}

function buildPlanWhere(filters: { userId: string; search?: string; discipline?: string; tag?: string; date?: string }) {
  const clauses = ["user_id = $1"];
  const values: any[] = [filters.userId];
  let index = values.length;

  if (filters.search) {
    values.push(`%${filters.search}%`);
    clauses.push(`title ILIKE $${++index}`);
  }
  if (filters.discipline) {
    values.push(`%${filters.discipline}%`);
    clauses.push(`discipline ILIKE $${++index}`);
  }
  if (filters.tag) {
    values.push(filters.tag);
    clauses.push(`$${++index} = ANY(tags)`);
  }
  if (filters.date) {
    values.push(`${filters.date}T00:00:00.000Z`);
    clauses.push(`scheduled_date >= $${++index}`);
    values.push(`${filters.date}T23:59:59.999Z`);
    clauses.push(`scheduled_date <= $${++index}`);
  }

  return { whereSql: clauses.join(" AND "), values };
}

function sortColumn(sortBy: string) {
  if (sortBy === "title") return "title";
  if (sortBy === "scheduledDate") return "scheduled_date";
  return "created_at";
}

export async function listLessonPlans(filters: {
  userId: string;
  page?: number;
  limit?: number;
  search?: string;
  discipline?: string;
  tag?: string;
  date?: string;
  sortBy?: string;
  order?: "asc" | "desc";
}) {
  await ensureSchema();
  const page = Math.max(filters.page ?? 1, 1);
  const limit = Math.min(Math.max(filters.limit ?? 9, 1), 50);
  const order = filters.order === "asc" ? "ASC" : "DESC";
  const column = sortColumn(filters.sortBy ?? "createdAt");
  const { whereSql, values } = buildPlanWhere(filters);
  const offset = (page - 1) * limit;

  const [itemsResult, countResult] = await Promise.all([
    pool.query(`SELECT * FROM lesson_plans WHERE ${whereSql} ORDER BY ${column} ${order} OFFSET $${values.length + 1} LIMIT $${values.length + 2}`, [...values, offset, limit]),
    pool.query(`SELECT COUNT(*)::int AS total FROM lesson_plans WHERE ${whereSql}`, values),
  ]);

  const total = Number(countResult.rows[0]?.total ?? 0);
  return { items: itemsResult.rows.map(planFromRow), total, page, limit, totalPages: Math.max(Math.ceil(total / limit), 1) };
}

export async function listRecentLessonPlans(userId: string, take = 3) {
  await ensureSchema();
  const result = await pool.query("SELECT * FROM lesson_plans WHERE user_id=$1 ORDER BY created_at DESC LIMIT $2", [userId, take]);
  return result.rows.map(planFromRow);
}

export async function listLessonPlanStatsRows(userId: string) {
  await ensureSchema();
  const result = await pool.query("SELECT discipline, tags, scheduled_date FROM lesson_plans WHERE user_id=$1", [userId]);
  return result.rows.map((row) => ({ discipline: row.discipline as string, tags: (row.tags ?? []) as string[], scheduledDate: new Date(row.scheduled_date) }));
}

export async function countLessonPlans(userId: string) {
  await ensureSchema();
  const result = await pool.query("SELECT COUNT(*)::int AS total FROM lesson_plans WHERE user_id=$1", [userId]);
  return Number(result.rows[0]?.total ?? 0);
}

export async function findLessonPlanById(id: string, userId: string) {
  await ensureSchema();
  const result = await pool.query("SELECT * FROM lesson_plans WHERE id=$1 AND user_id=$2 LIMIT 1", [id, userId]);
  return result.rows[0] ? planFromRow(result.rows[0]) : null;
}

export async function createLessonPlan(userId: string, data: LessonPlanInput) {
  await ensureSchema();
  const id = randomUUID();
  const result = await pool.query(
    `INSERT INTO lesson_plans (id, title, objective, summary, scheduled_date, discipline, contents, support_resources, tags, user_id)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
     RETURNING *`,
    [id, data.title, data.objective, data.summary, `${data.scheduledDate}T00:00:00.000Z`, data.discipline, data.contents, data.supportResources, data.tags, userId],
  );
  return planFromRow(result.rows[0]);
}

export async function updateLessonPlan(id: string, userId: string, data: LessonPlanInput) {
  await ensureSchema();
  const result = await pool.query(
    `UPDATE lesson_plans
     SET title=$3, objective=$4, summary=$5, scheduled_date=$6, discipline=$7, contents=$8, support_resources=$9, tags=$10, updated_at=NOW()
     WHERE id=$1 AND user_id=$2
     RETURNING *`,
    [id, userId, data.title, data.objective, data.summary, `${data.scheduledDate}T00:00:00.000Z`, data.discipline, data.contents, data.supportResources, data.tags],
  );
  return result.rows[0] ? planFromRow(result.rows[0]) : null;
}

export async function deleteLessonPlan(id: string, userId: string) {
  await ensureSchema();
  const result = await pool.query("DELETE FROM lesson_plans WHERE id=$1 AND user_id=$2", [id, userId]);
  return (result.rowCount ?? 0) > 0;
}
