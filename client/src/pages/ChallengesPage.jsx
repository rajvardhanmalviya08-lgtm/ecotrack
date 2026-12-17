import { useState, useEffect } from 'react';
import { Trophy, CheckCircle2, Play, PlusCircle } from 'lucide-react';
import { apiRequest } from '../services/api';
import { useAuth } from '../context/AuthContext';

export const ChallengesPage = () => {
  const { refreshUser } = useAuth();
  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const loadChallenges = async () => {
    try {
      const data = await apiRequest('/challenges');
      setChallenges(data.challenges);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadChallenges();
  }, []);

  const handleStart = async (id) => {
    setMessage('');
    try {
      await apiRequest(`/challenges/${id}/start`, { method: 'POST' });
      await loadChallenges();
      setMessage('Challenge started! Log your daily progress to complete it.');
    } catch (err) {
      setMessage(err.message);
    }
  };

  const handleProgress = async (id) => {
    setMessage('');
    try {
      const data = await apiRequest(`/challenges/${id}/progress`, { method: 'POST' });
      await loadChallenges();
      await refreshUser();
      if (data.progress.status === 'completed') {
        setMessage('Challenge completed! Green Points have been added to your total.');
      } else {
        setMessage('Daily progress recorded!');
      }
    } catch (err) {
      setMessage(err.message);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#DCFCE7] border-t-[#198754]" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-[#14532D] sm:text-3xl">Green Challenges</h1>
      <p className="mt-1 text-sm text-slate-600">
        Join sustainability challenges, track your daily progress, and earn bonus Green Points.
      </p>

      {message && (
        <div className="mt-5 rounded-xl border border-emerald-200 bg-[#DCFCE7] p-3.5 text-sm font-medium text-[#14532D]">
          {message}
        </div>
      )}

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {challenges.map((ch) => {
          const prog = ch.userProgress;
          const pct = prog ? Math.round((prog.progress / ch.duration) * 100) : 0;

          return (
            <div
              key={ch._id}
              className="flex flex-col justify-between rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-semibold text-[#14532D]">
                    <Trophy className="h-3.5 w-3.5" /> +{ch.points} pts
                  </span>
                  <span className="text-xs font-medium text-slate-500">{ch.duration} days</span>
                </div>
                <h2 className="mt-4 text-lg font-bold text-[#14532D]">{ch.title}</h2>
                <p className="mt-2 text-sm text-slate-600">{ch.description}</p>
              </div>

              <div className="mt-6">
                {!prog ? (
                  <button
                    onClick={() => handleStart(ch._id)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#198754] py-2.5 text-sm font-semibold text-white transition hover:bg-[#14532D]"
                  >
                    <Play className="h-4 w-4" /> Start Challenge
                  </button>
                ) : prog.status === 'completed' ? (
                  <div className="flex items-center justify-center gap-2 rounded-xl bg-[#DCFCE7] py-2.5 text-sm font-semibold text-[#14532D]">
                    <CheckCircle2 className="h-4 w-4" /> Completed
                  </div>
                ) : (
                  <div>
                    <div className="flex justify-between text-xs font-medium text-slate-600">
                      <span>Progress</span>
                      <span>
                        {prog.progress} / {ch.duration} days ({pct}%)
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-emerald-100">
                      <div
                        className="h-full rounded-full bg-[#198754] transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <button
                      onClick={() => handleProgress(ch._id)}
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-[#198754] bg-white py-2 text-sm font-semibold text-[#198754] transition hover:bg-[#DCFCE7]/50"
                    >
                      <PlusCircle className="h-4 w-4" /> Log Day Progress
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
