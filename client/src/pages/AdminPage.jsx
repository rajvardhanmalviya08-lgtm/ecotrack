import { useState, useEffect } from 'react';
import { Users, Activity, Award, Trash2, Plus } from 'lucide-react';
import { apiRequest } from '../services/api';

export const AdminPage = () => {
  const [overview, setOverview] = useState(null);
  const [users, setUsers] = useState([]);
  const [challenges, setChallenges] = useState([]);
  const [articles, setArticles] = useState([]);
  const [newChallenge, setNewChallenge] = useState({ title: '', description: '', points: 30, duration: 7 });
  const [newArticle, setNewArticle] = useState({
    title: '',
    category: 'Climate Change',
    description: '',
    content: '',
  });
  const [msg, setMsg] = useState('');

  const loadAll = async () => {
    try {
      const [ov, us, ch, ar] = await Promise.all([
        apiRequest('/admin/overview'),
        apiRequest('/admin/users'),
        apiRequest('/challenges'),
        apiRequest('/articles'),
      ]);
      setOverview(ov);
      setUsers(us.users);
      setChallenges(ch.challenges);
      setArticles(ar.articles);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Delete this user and all their activities?')) return;
    await apiRequest(`/admin/users/${id}`, { method: 'DELETE' });
    setMsg('User deleted.');
    loadAll();
  };

  const handleCreateChallenge = async (e) => {
    e.preventDefault();
    await apiRequest('/admin/challenges', {
      method: 'POST',
      body: JSON.stringify(newChallenge),
    });
    setNewChallenge({ title: '', description: '', points: 30, duration: 7 });
    setMsg('Challenge created.');
    loadAll();
  };

  const handleDeleteChallenge = async (id) => {
    await apiRequest(`/admin/challenges/${id}`, { method: 'DELETE' });
    setMsg('Challenge deleted.');
    loadAll();
  };

  const handleCreateArticle = async (e) => {
    e.preventDefault();
    await apiRequest('/admin/articles', {
      method: 'POST',
      body: JSON.stringify(newArticle),
    });
    setNewArticle({ title: '', category: 'Climate Change', description: '', content: '' });
    setMsg('Article published.');
    loadAll();
  };

  const handleDeleteArticle = async (id) => {
    await apiRequest(`/admin/articles/${id}`, { method: 'DELETE' });
    setMsg('Article deleted.');
    loadAll();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-[#14532D] sm:text-3xl">Admin Dashboard</h1>
      <p className="mt-1 text-sm text-slate-600">Manage users, green challenges, and climate awareness articles.</p>

      {msg && (
        <div className="mt-4 rounded-xl border border-emerald-200 bg-[#DCFCE7] p-3 text-sm font-medium text-[#14532D]">
          {msg}
        </div>
      )}

      {/* Overview Cards */}
      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500">Registered Users</span>
            <Users className="h-5 w-5 text-[#198754]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#14532D]">{overview?.totalUsers || 0}</p>
        </div>
        <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500">Total Activities</span>
            <Activity className="h-5 w-5 text-[#198754]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#14532D]">{overview?.totalActivities || 0}</p>
        </div>
        <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500">Total Green Points</span>
            <Award className="h-5 w-5 text-[#198754]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#14532D]">{overview?.totalGreenPoints || 0}</p>
        </div>
      </div>

      {/* Users Table */}
      <div className="mt-8 rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-[#14532D]">Manage Users</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-100 text-xs uppercase text-slate-500">
              <tr>
                <th className="py-3">Name</th>
                <th className="py-3">Email</th>
                <th className="py-3">Points</th>
                <th className="py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u._id}>
                  <td className="py-3 font-medium text-slate-800">{u.name}</td>
                  <td className="py-3 text-slate-600">{u.email}</td>
                  <td className="py-3 font-semibold text-[#198754]">{u.totalPoints}</td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => handleDeleteUser(u._id)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Manage Challenges & Articles */}
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-[#14532D]">Manage Challenges</h2>
          <form onSubmit={handleCreateChallenge} className="mt-4 space-y-3">
            <input
              type="text"
              required
              placeholder="Challenge Title"
              value={newChallenge.title}
              onChange={(e) => setNewChallenge({ ...newChallenge, title: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
            <textarea
              required
              rows={2}
              placeholder="Description"
              value={newChallenge.description}
              onChange={(e) => setNewChallenge({ ...newChallenge, description: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                required
                min={5}
                placeholder="Points"
                value={newChallenge.points}
                onChange={(e) => setNewChallenge({ ...newChallenge, points: Number(e.target.value) })}
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
              <input
                type="number"
                required
                min={1}
                placeholder="Duration (days)"
                value={newChallenge.duration}
                onChange={(e) => setNewChallenge({ ...newChallenge, duration: Number(e.target.value) })}
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#198754] px-4 py-2 text-sm font-semibold text-white hover:bg-[#14532D]"
            >
              <Plus className="h-4 w-4" /> Add Challenge
            </button>
          </form>

          <div className="mt-5 divide-y divide-slate-100">
            {challenges.map((c) => (
              <div key={c._id} className="flex items-center justify-between py-2.5 text-sm">
                <span className="font-medium text-slate-700">{c.title}</span>
                <button
                  onClick={() => handleDeleteChallenge(c._id)}
                  className="text-slate-400 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-[#14532D]">Manage Awareness Articles</h2>
          <form onSubmit={handleCreateArticle} className="mt-4 space-y-3">
            <input
              type="text"
              required
              placeholder="Article Title"
              value={newArticle.title}
              onChange={(e) => setNewArticle({ ...newArticle, title: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
            <input
              type="text"
              required
              placeholder="Category"
              value={newArticle.category}
              onChange={(e) => setNewArticle({ ...newArticle, category: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
            <input
              type="text"
              required
              placeholder="Short Description"
              value={newArticle.description}
              onChange={(e) => setNewArticle({ ...newArticle, description: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
            <textarea
              required
              rows={3}
              placeholder="Full Content"
              value={newArticle.content}
              onChange={(e) => setNewArticle({ ...newArticle, content: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#198754] px-4 py-2 text-sm font-semibold text-white hover:bg-[#14532D]"
            >
              <Plus className="h-4 w-4" /> Publish Article
            </button>
          </form>

          <div className="mt-5 divide-y divide-slate-100">
            {articles.map((a) => (
              <div key={a._id} className="flex items-center justify-between py-2.5 text-sm">
                <span className="font-medium text-slate-700">{a.title}</span>
                <button
                  onClick={() => handleDeleteArticle(a._id)}
                  className="text-slate-400 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
