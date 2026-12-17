import { useState, useEffect } from 'react';
import { User, ShieldCheck } from 'lucide-react';
import { apiRequest } from '../services/api';
import { useAuth } from '../context/AuthContext';

export const ProfilePage = () => {
  const { setUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [totalActivities, setTotalActivities] = useState(0);
  const [name, setName] = useState('');
  const [leaderboardVisibility, setLeaderboardVisibility] = useState(true);
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: '',
  });
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  useEffect(() => {
    apiRequest('/profile')
      .then((data) => {
        setProfile(data.user);
        setTotalActivities(data.totalActivities);
        setName(data.user.name);
        setLeaderboardVisibility(data.user.leaderboardVisibility);
      })
      .catch(console.error);
  }, []);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setMsg('');
    setErr('');
    try {
      const data = await apiRequest('/profile', {
        method: 'PUT',
        body: JSON.stringify({ name, leaderboardVisibility }),
      });
      setProfile(data.user);
      setUser(data.user);
      setMsg('Profile updated successfully.');
    } catch (error) {
      setErr(error.message);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setMsg('');
    setErr('');
    try {
      await apiRequest('/profile/password', {
        method: 'PUT',
        body: JSON.stringify(passwords),
      });
      setPasswords({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
      setMsg('Password changed successfully.');
    } catch (error) {
      setErr(error.message);
    }
  };

  if (!profile) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#DCFCE7] border-t-[#198754]" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-[#14532D] sm:text-3xl">My Profile</h1>

      {msg && (
        <div className="mt-4 rounded-xl border border-emerald-200 bg-[#DCFCE7] p-3 text-sm font-medium text-[#14532D]">
          {msg}
        </div>
      )}
      {err && (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
          {err}
        </div>
      )}

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#198754]">
            <User className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-[#14532D]">{profile.name}</h2>
          <p className="text-sm text-slate-500">{profile.email}</p>
          <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Total Points</span>
              <span className="font-bold text-[#198754]">{profile.totalPoints}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Total Activities</span>
              <span className="font-bold text-[#14532D]">{totalActivities}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Level</span>
              <span className="font-semibold text-[#14532D]">{profile.level}</span>
            </div>
          </div>
        </div>

        <div className="space-y-6 md:col-span-2">
          <form onSubmit={handleProfileUpdate} className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-[#14532D]">Profile Settings</h3>
            <div className="mt-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-[#198754] focus:outline-none"
                />
              </div>
              <label className="flex items-center gap-3 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={leaderboardVisibility}
                  onChange={(e) => setLeaderboardVisibility(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-[#198754]"
                />
                Show my name & points on the public leaderboard
              </label>
              <button
                type="submit"
                className="rounded-xl bg-[#198754] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#14532D]"
              >
                Save Changes
              </button>
            </div>
          </form>

          <form onSubmit={handlePasswordChange} className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
            <h3 className="flex items-center gap-2 text-lg font-bold text-[#14532D]">
              <ShieldCheck className="h-5 w-5 text-[#198754]" /> Change Password
            </h3>
            <div className="mt-4 space-y-3">
              <input
                type="password"
                required
                placeholder="Current Password"
                value={passwords.currentPassword}
                onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-[#198754] focus:outline-none"
              />
              <input
                type="password"
                required
                minLength={6}
                placeholder="New Password"
                value={passwords.newPassword}
                onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-[#198754] focus:outline-none"
              />
              <input
                type="password"
                required
                minLength={6}
                placeholder="Confirm New Password"
                value={passwords.confirmNewPassword}
                onChange={(e) => setPasswords({ ...passwords, confirmNewPassword: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-[#198754] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-xl border border-[#198754] px-5 py-2 text-sm font-semibold text-[#198754] transition hover:bg-[#DCFCE7]/50"
              >
                Update Password
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
