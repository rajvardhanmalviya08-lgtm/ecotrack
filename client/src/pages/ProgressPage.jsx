import { useState, useEffect } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { apiRequest } from '../services/api';

const COLORS = ['#198754', '#14532D', '#22c55e', '#10b981', '#059669', '#84cc16', '#0d9488'];

export const ProgressPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest('/activities/stats')
      .then(setStats)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#DCFCE7] border-t-[#198754]" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-[#14532D] sm:text-3xl">My Progress & Analytics</h1>
      <p className="mt-1 text-sm text-slate-600">
        Real-time visualization of your self-reported eco-friendly activities.
      </p>

      {/* Summary Banner */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total Points Earned</p>
          <p className="mt-1 text-2xl font-bold text-[#198754]">{stats?.totalPoints || 0}</p>
        </div>
        <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Completed Activities</p>
          <p className="mt-1 text-2xl font-bold text-[#14532D]">{stats?.totalActivities || 0}</p>
        </div>
        <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Current Level</p>
          <p className="mt-1 text-2xl font-bold text-[#14532D]">{stats?.level || 'Seedling'}</p>
        </div>
      </div>

      {stats?.totalActivities === 0 ? (
        <div className="mt-8 rounded-2xl border border-emerald-100 bg-white p-10 text-center text-slate-500">
          Log some activities to see your weekly, monthly, and category-wise analytics charts.
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#14532D]">Weekly Activity Chart (Points)</h2>
            <div className="mt-4 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats?.weeklyChart || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="points" fill="#198754" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#14532D]">Monthly Activity Trend (30 Days)</h2>
            <div className="mt-4 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={stats?.monthlyChart || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} interval={4} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="points" stroke="#14532D" strokeWidth={2.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm lg:col-span-2">
            <h2 className="text-lg font-bold text-[#14532D]">Category-wise Activity Distribution</h2>
            <div className="mt-4 grid items-center gap-6 md:grid-cols-2">
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={stats?.categoryStats || []}
                      dataKey="count"
                      nameKey="category"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      label
                    >
                      {(stats?.categoryStats || []).map((_entry, idx) => (
                        <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-3">
                {(stats?.categoryStats || []).map((cat, idx) => (
                  <div key={cat.category} className="flex items-center justify-between rounded-xl bg-emerald-50/50 px-4 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                      />
                      <span className="text-sm font-medium text-slate-700">{cat.category}</span>
                    </div>
                    <span className="text-sm font-semibold text-[#14532D]">
                      {cat.count} activities ({cat.points} pts)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
