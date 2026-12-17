import { useState, useEffect } from 'react';
import { Trophy, Lock } from 'lucide-react';
import { apiRequest } from '../services/api';

export const LeaderboardPage = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest('/leaderboard')
      .then((data) => setLeaderboard(data.leaderboard))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#198754]">
          <Trophy className="h-6 w-6" />
        </div>
        <h1 className="mt-4 text-2xl font-bold text-[#14532D] sm:text-3xl">Community Leaderboard</h1>
        <p className="mt-2 flex items-center justify-center gap-1.5 text-sm text-slate-600">
          <Lock className="h-4 w-4 text-[#198754]" />
          Only users who opt in to public visibility are shown. Emails are never exposed.
        </p>
      </div>

      {loading ? (
        <div className="mt-12 flex justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#DCFCE7] border-t-[#198754]" />
        </div>
      ) : leaderboard.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-emerald-100 bg-white p-10 text-center text-slate-500">
          No public participants on the leaderboard yet.
        </div>
      ) : (
        <div className="mt-8 overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-emerald-50/70 text-xs font-semibold uppercase text-[#14532D]">
              <tr>
                <th className="px-6 py-3.5">Rank</th>
                <th className="px-6 py-3.5">User Name</th>
                <th className="px-6 py-3.5">Achievement Level</th>
                <th className="px-6 py-3.5 text-right">Total Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {leaderboard.map((entry) => (
                <tr key={entry.id} className="hover:bg-emerald-50/30">
                  <td className="px-6 py-4 font-bold text-[#14532D]">#{entry.rank}</td>
                  <td className="px-6 py-4 font-medium text-slate-800">{entry.name}</td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-semibold text-[#14532D]">
                      {entry.level}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-[#198754]">{entry.totalPoints} pts</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
