import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  Award,
  Flame,
  Trophy,
  Plus,
  Leaf,
  CheckCircle2,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { apiRequest } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { PageTransition, HoverCard, AnimatedCounter } from '../components/MotionPrimitives';

export const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await apiRequest('/activities/stats');
        setStats(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#DCFCE7] border-t-[#198754]" />
      </div>
    );
  }

  const statCards = [
    { label: 'Total Activities', value: stats?.totalActivities || 0, icon: Activity, color: 'bg-emerald-50 text-[#198754]' },
    { label: 'Total Green Points', value: stats?.totalPoints || 0, icon: Award, color: 'bg-[#DCFCE7] text-[#14532D]' },
    { label: 'Current Daily Streak', value: `${stats?.currentStreak || 0} days`, icon: Flame, color: 'bg-amber-50 text-amber-600' },
    { label: 'Completed Challenges', value: stats?.completedChallenges || 0, icon: Trophy, color: 'bg-teal-50 text-teal-700' },
  ];

  return (
    <PageTransition className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#14532D] sm:text-3xl">
            Welcome back, {user?.name}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Level: <span className="font-semibold text-[#198754]">{stats?.level || 'Seedling'}</span>
          </p>
        </div>
        <Link
          to="/activities"
          className="inline-flex items-center gap-2 rounded-xl bg-[#198754] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#14532D]"
        >
          <Plus className="h-4 w-4" /> Add Activity
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          const numericVal = parseInt(card.value, 10) || 0;
          const suffix = typeof card.value === 'string' && card.value.includes('days') ? ' days' : '';
          return (
            <HoverCard key={card.label} className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-500">{card.label}</span>
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-3 text-2xl font-bold text-[#14532D]">
                <AnimatedCounter value={numericVal} suffix={suffix} />
              </p>
            </HoverCard>
          );
        })}
      </div>

      {/* Empty State */}
      {stats?.totalActivities === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-emerald-200 bg-emerald-50/40 p-12 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#198754]">
            <Leaf className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-[#14532D]">No Green Activities Logged Yet</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
            Start your climate action journey today! Log your first eco-friendly activity to earn Green Points and unlock your first badge.
          </p>
          <Link
            to="/activities"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#198754] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#14532D]"
          >
            <Plus className="h-4 w-4" /> Log Your First Activity
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {/* Weekly Activity Chart */}
          <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm lg:col-span-2">
            <h2 className="text-lg font-bold text-[#14532D]">Weekly Activity Points</h2>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats?.weeklyChart || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="points" fill="#198754" radius={[6, 6, 0, 0]} name="Points" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Badges */}
          <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#14532D]">Earned Badges</h2>
            {stats?.badges?.length > 0 ? (
              <div className="mt-4 space-y-3">
                {stats.badges.map((badge) => (
                  <div key={badge.id} className="flex items-start gap-3 rounded-xl bg-emerald-50/70 p-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#198754]" />
                    <div>
                      <p className="text-sm font-semibold text-[#14532D]">{badge.name}</p>
                      <p className="text-xs text-slate-600">{badge.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-500">Complete activities to unlock achievement badges.</p>
            )}
          </div>

          {/* Recent Activities */}
          <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#14532D]">Recent Activities</h2>
              <Link to="/activities" className="text-sm font-semibold text-[#198754] hover:underline">
                View All
              </Link>
            </div>
            <div className="mt-4 divide-y divide-slate-100">
              {stats?.recentActivities?.map((act) => (
                <div key={act._id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="font-medium text-slate-800">
                      {act.category} ({act.quantity} {act.unit})
                    </p>
                    <p className="text-xs text-slate-500">
                      {new Date(act.date).toLocaleDateString()} •{' '}
                      <span className="font-medium text-emerald-700">SELF-REPORTED</span>
                    </p>
                  </div>
                  <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-bold text-[#14532D]">
                    +{act.points} pts
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#14532D]">Category Summary</h2>
            <div className="mt-4 space-y-3">
              {stats?.categoryStats?.map((cat) => (
                <div key={cat.category} className="flex items-center justify-between text-sm">
                  <span className="text-slate-700">{cat.category}</span>
                  <span className="font-semibold text-[#198754]">
                    {cat.count}x ({cat.points} pts)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </PageTransition>
  );
};
