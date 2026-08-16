/**
 * Admin statistics queries for ResuMatch AI.
 * Aggregates core business metrics from the SQLite database for the admin dashboard.
 *
 * NOTE: These metrics reflect DB-persisted activity (analyses, cover letters,
 * resumes, payments). Funnel/visit metrics are captured client-side via PostHog —
 * see docs/analytics-funnel.md for the event taxonomy and baseline.
 */
import { sql } from "drizzle-orm";
import { getDb } from "./db";
import * as schema from "./schema";

export interface AdminStats {
  totals: {
    users: number;
    resumes: number;
    analyses: number;
    coverLetters: number;
    payments: number;
  };
  averages: {
    matchScore: number;
    analysesPerUser: number;
  };
  planDistribution: Record<string, number>;
  dailyActivity: { date: string; analyses: number; coverLetters: number }[];
  recentAnalyses: {
    id: string;
    score: number;
    createdAt: string;
    matchedKeywords: number;
    missingKeywords: number;
  }[];
}

function countRows(table: any): number {
  const db = getDb();
  if (!db) return 0;
  try {
    const result = db.select({ value: sql<number>`count(*)` }).from(table).all();
    return Number(result[0]?.value ?? 0);
  } catch {
    return 0;
  }
}

export function getAdminStats(): AdminStats {
  const db = getDb();

  // Safe fallback when SQLite is unavailable (returns zeros, dashboard still renders)
  if (!db) {
    return {
      totals: { users: 0, resumes: 0, analyses: 0, coverLetters: 0, payments: 0 },
      averages: { matchScore: 0, analysesPerUser: 0 },
      planDistribution: {},
      dailyActivity: [],
      recentAnalyses: [],
    };
  }

  try {
    const totals = {
      users: countRows(schema.users),
      resumes: countRows(schema.resumes),
      analyses: countRows(schema.analyses),
      coverLetters: countRows(schema.coverLetters),
      payments: countRows(schema.payments),
    };

    // Average match score
    const avgRow = db
      .select({ value: sql<number>`avg(score)` })
      .from(schema.analyses)
      .all();
    const avgScore = Number(avgRow[0]?.value ?? 0) || 0;

    // Analyses per user
    const analysesPerUser =
      totals.users > 0 ? Number((totals.analyses / totals.users).toFixed(2)) : 0;

    // Plan distribution
    const planRows = db
      .select({ plan: schema.users.plan, count: sql<number>`count(*)` })
      .from(schema.users)
      .groupBy(schema.users.plan)
      .all();
    const planDistribution: Record<string, number> = {};
    for (const row of planRows) {
      planDistribution[row.plan ?? "unknown"] = Number(row.count ?? 0);
    }

    // Daily activity (last 14 days) — date() groups by calendar day
    const dailyRows = db
      .select({
        date: sql<string>`date(created_at)`,
        analyses: sql<number>`count(*)`,
      })
      .from(schema.analyses)
      .groupBy(sql`date(created_at)`)
      .orderBy(sql`date(created_at) desc`)
      .limit(14)
      .all();

    const dailyActivity = dailyRows
      .map((row) => ({ date: row.date, analyses: Number(row.analyses ?? 0), coverLetters: 0 }))
      .reverse();

    // Recent analyses
    const recentRows = db
      .select({
        id: schema.analyses.id,
        score: schema.analyses.score,
        createdAt: schema.analyses.createdAt,
        matchedKeywords: schema.analyses.matchedKeywords,
        missingKeywords: schema.analyses.missingKeywords,
      })
      .from(schema.analyses)
      .orderBy(sql`created_at desc`)
      .limit(10)
      .all();

    const recentAnalyses = recentRows.map((row) => ({
      id: row.id,
      score: row.score,
      createdAt: row.createdAt,
      matchedKeywords: (() => {
        try {
          return JSON.parse(row.matchedKeywords ?? "[]").length;
        } catch {
          return 0;
        }
      })(),
      missingKeywords: (() => {
        try {
          return JSON.parse(row.missingKeywords ?? "[]").length;
        } catch {
          return 0;
        }
      })(),
    }));

    return {
      totals,
      averages: {
        matchScore: Number(avgScore.toFixed(1)),
        analysesPerUser,
      },
      planDistribution,
      dailyActivity,
      recentAnalyses,
    };
  } catch (err) {
    console.error("Admin stats error:", err);
    return {
      totals: { users: 0, resumes: 0, analyses: 0, coverLetters: 0, payments: 0 },
      averages: { matchScore: 0, analysesPerUser: 0 },
      planDistribution: {},
      dailyActivity: [],
      recentAnalyses: [],
    };
  }
}
