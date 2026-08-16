"use client";

import { useEffect, useState } from "react";
import PageViewTracker from "@/components/PageViewTracker";
import type { AdminStats } from "@/lib/admin-stats";

export default function AdminPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const resp = await fetch("/api/admin/stats");
        if (!resp.ok) throw new Error("Failed to load stats");
        setStats(await resp.json());
      } catch (err) {
        setError("Failed to load admin stats.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const cards = stats
    ? [
        { label: "Total Users", value: stats.totals.users, color: "text-indigo-600" },
        { label: "Resumes Uploaded", value: stats.totals.resumes, color: "text-emerald-600" },
        { label: "Analyses Run", value: stats.totals.analyses, color: "text-sky-600" },
        { label: "Cover Letters", value: stats.totals.coverLetters, color: "text-amber-600" },
        { label: "Payments", value: stats.totals.payments, color: "text-rose-600" },
        { label: "Avg Match Score", value: stats.averages.matchScore, color: "text-violet-600" },
      ]
    : [];

  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <PageViewTracker page="admin" />

      <div className="max-w-5xl mx-auto">
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">
            Key business metrics. Visit/analytics funnel data is captured in PostHog — see
            docs/analytics-funnel.md for the funnel configuration.
          </p>
        </header>

        {loading ? (
          <div className="flex items-center justify-center p-16">
            <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : error ? (
          <div className="p-6 bg-rose-50 border border-rose-100 rounded-xl text-rose-600 font-medium">
            {error}
          </div>
        ) : stats ? (
          <>
            {/* Metric cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              {cards.map((card) => (
                <div
                  key={card.label}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm"
                >
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
                    {card.label}
                  </p>
                  <p className={`text-3xl font-extrabold ${card.color}`}>{card.value}</p>
                </div>
              ))}
            </div>

            {/* Plan distribution */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-8">
              <h2 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wider">
                Plan Distribution
              </h2>
              {Object.keys(stats.planDistribution).length > 0 ? (
                <div className="flex flex-wrap gap-3">
                  {Object.entries(stats.planDistribution).map(([plan, count]) => (
                    <div
                      key={plan}
                      className="px-4 py-2 bg-slate-50 rounded-lg border border-slate-200"
                    >
                      <span className="font-bold text-slate-900 capitalize">{plan}</span>
                      <span className="ml-2 text-slate-500">{count} users</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-500 text-sm">No users yet.</p>
              )}
            </div>

            {/* Daily activity */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-8">
              <h2 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wider">
                Daily Analyses (Last 14 Days)
              </h2>
              {stats.dailyActivity.length > 0 ? (
                <div className="flex items-end gap-2 h-40">
                  {stats.dailyActivity.map((day) => (
                    <div key={day.date} className="flex-1 flex flex-col items-center gap-1">
                      <span className="text-xs font-bold text-slate-600">{day.analyses}</span>
                      <div
                        className="w-full bg-indigo-500 rounded-t"
                        style={{
                          height: `${Math.max(
                            4,
                            (day.analyses / Math.max(...stats.dailyActivity.map((d) => d.analyses), 1)) * 100
                          )}px`,
                        }}
                      />
                      <span className="text-[10px] text-slate-400">{day.date.slice(5)}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-500 text-sm">No analyses recorded yet.</p>
              )}
            </div>

            {/* Recent analyses */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h2 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wider">
                Recent Analyses
              </h2>
              {stats.recentAnalyses.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-left text-slate-500">
                        <th className="py-2 pr-4 font-medium">Date</th>
                        <th className="py-2 pr-4 font-medium">Score</th>
                        <th className="py-2 pr-4 font-medium">Matched</th>
                        <th className="py-2 font-medium">Missing</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stats.recentAnalyses.map((a) => (
                        <tr key={a.id} className="border-b border-slate-100 last:border-0">
                          <td className="py-2 pr-4 text-slate-600">{a.createdAt}</td>
                          <td className="py-2 pr-4 font-bold text-slate-900">{a.score}</td>
                          <td className="py-2 pr-4 text-emerald-600">{a.matchedKeywords}</td>
                          <td className="py-2 text-rose-600">{a.missingKeywords}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-slate-500 text-sm">No analyses recorded yet.</p>
              )}
            </div>
          </>
        ) : null}
      </div>
    </main>
  );
}
