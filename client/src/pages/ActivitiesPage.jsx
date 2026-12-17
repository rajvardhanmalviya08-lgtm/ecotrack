import { useState, useEffect, useCallback } from 'react';
import { Plus, Edit2, Trash2, Filter, Award } from 'lucide-react';
import { apiRequest, getAssetUrl } from '../services/api';
import { useAuth } from '../context/AuthContext';

const CATEGORIES = [
  { name: 'Tree Plantation', unit: 'trees', pts: 20 },
  { name: 'Save Water', unit: 'liters', pts: 10 },
  { name: 'Save Electricity', unit: 'kWh', pts: 10 },
  { name: 'Cycling', unit: 'km', pts: 15 },
  { name: 'Walking', unit: 'km', pts: 10 },
  { name: 'Recycling', unit: 'kg', pts: 10 },
  { name: 'Reduce Plastic Usage', unit: 'items', pts: 5 },
];

export const ActivitiesPage = () => {
  const { refreshUser } = useAuth();
  const [activities, setActivities] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterDate, setFilterDate] = useState('');
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    category: 'Tree Plantation',
    quantity: 1,
    unit: 'trees',
    date: new Date().toISOString().slice(0, 10),
    description: '',
  });
  const [photo, setPhoto] = useState(null);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchActivities = useCallback(
    async (page = 1) => {
      setLoading(true);
      try {
        const params = new URLSearchParams({ page, limit: 8 });
        if (filterCategory !== 'All') params.append('category', filterCategory);
        if (filterDate) {
          params.append('startDate', filterDate);
          params.append('endDate', filterDate);
        }
        const data = await apiRequest(`/activities?${params.toString()}`);
        setActivities(data.activities);
        setPagination(data.pagination);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    },
    [filterCategory, filterDate]
  );

  useEffect(() => {
    fetchActivities(1);
  }, [fetchActivities]);

  const handleCategoryChange = (catName) => {
    const found = CATEGORIES.find((c) => c.name === catName);
    setForm({
      ...form,
      category: catName,
      unit: found ? found.unit : '',
    });
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({
      category: 'Tree Plantation',
      quantity: 1,
      unit: 'trees',
      date: new Date().toISOString().slice(0, 10),
      description: '',
    });
    setPhoto(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('category', form.category);
      formData.append('quantity', form.quantity);
      formData.append('unit', form.unit);
      formData.append('date', form.date);
      formData.append('description', form.description);
      if (photo) formData.append('photo', photo);

      const endpoint = editingId ? `/activities/${editingId}` : '/activities';
      const method = editingId ? 'PUT' : 'POST';

      const data = await apiRequest(endpoint, { method, body: formData });
      await refreshUser();
      await fetchActivities(1);

      let msg = editingId ? 'Activity updated!' : 'Activity logged!';
      if (data.newBadges?.length > 0) {
        msg += ` Unlocked badge: ${data.newBadges.map((b) => b.name).join(', ')}!`;
      }
      setSuccessMsg(msg);
      resetForm();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (act) => {
    setEditingId(act._id);
    setForm({
      category: act.category,
      quantity: act.quantity,
      unit: act.unit,
      date: new Date(act.date).toISOString().slice(0, 10),
      description: act.description || '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this activity?')) return;
    try {
      await apiRequest(`/activities/${id}`, { method: 'DELETE' });
      await refreshUser();
      await fetchActivities(pagination.page);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-[#14532D] sm:text-3xl">Daily Green Activity Tracker</h1>
      <p className="mt-1 text-sm text-slate-600">
        Log your self-reported eco-friendly actions. Points are calculated securely on the server.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Form */}
        <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm lg:col-span-1">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[#14532D]">
            <Plus className="h-5 w-5 text-[#198754]" />
            {editingId ? 'Edit Activity' : 'Log New Activity'}
          </h2>

          {error && (
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
              {error}
            </div>
          )}
          {successMsg && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-[#DCFCE7] p-3 text-sm font-medium text-[#14532D]">
              <Award className="h-4 w-4 shrink-0" /> {successMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">Activity Category</label>
              <select
                value={form.category}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:border-[#198754] focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name} (+{c.pts} base pts)
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-slate-700">Quantity</label>
                <input
                  type="number"
                  step="0.1"
                  min="0.1"
                  required
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-[#198754] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Unit</label>
                <input
                  type="text"
                  value={form.unit}
                  onChange={(e) => setForm({ ...form, unit: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-[#198754] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Activity Date</label>
              <input
                type="date"
                required
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-[#198754] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Short Description</label>
              <textarea
                rows={2}
                maxLength={300}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="e.g., Cycled 4 km to college"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-[#198754] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Optional Photo (max 2MB)</label>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => setPhoto(e.target.files[0] || null)}
                className="mt-1 block w-full text-xs text-slate-500 file:mr-3 file:rounded-lg file:border-0 file:bg-[#DCFCE7] file:px-3 file:py-1.5 file:font-semibold file:text-[#14532D]"
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 rounded-xl bg-[#198754] py-2.5 text-sm font-semibold text-white transition hover:bg-[#14532D] disabled:opacity-60"
              >
                {submitting ? 'Saving...' : editingId ? 'Update Activity' : 'Log Activity'}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Activity History */}
        <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-lg font-bold text-[#14532D]">Activity History</h2>
            <div className="flex flex-wrap items-center gap-2">
              <Filter className="h-4 w-4 text-slate-400" />
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs focus:border-[#198754] focus:outline-none"
              >
                <option value="All">All Categories</option>
                {CATEGORIES.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs focus:border-[#198754] focus:outline-none"
              />
              {filterDate && (
                <button
                  onClick={() => setFilterDate('')}
                  className="text-xs font-medium text-[#198754] hover:underline"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#DCFCE7] border-t-[#198754]" />
            </div>
          ) : activities.length === 0 ? (
            <p className="py-12 text-center text-sm text-slate-500">No activities match your filters.</p>
          ) : (
            <div className="mt-4 divide-y divide-slate-100">
              {activities.map((act) => (
                <div key={act._id} className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <div className="flex items-start gap-3">
                    {act.photoPath && (
                      <img
                        src={getAssetUrl(act.photoPath)}
                        alt={act.category}
                        className="h-12 w-12 rounded-lg object-cover border border-emerald-100"
                      />
                    )}
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-[#14532D]">{act.category}</span>
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                          {act.verificationStatus}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600">
                        {act.quantity} {act.unit} {act.description ? `— ${act.description}` : ''}
                      </p>
                      <p className="text-xs text-slate-400">{new Date(act.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-bold text-[#14532D]">
                      +{act.points} pts
                    </span>
                    <button
                      onClick={() => handleEdit(act)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-emerald-50 hover:text-[#198754]"
                      title="Edit"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(act._id)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="mt-6 flex items-center justify-center gap-2">
              <button
                disabled={pagination.page <= 1}
                onClick={() => fetchActivities(pagination.page - 1)}
                className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-medium disabled:opacity-40"
              >
                Prev
              </button>
              <span className="text-xs text-slate-600">
                Page {pagination.page} of {pagination.pages}
              </span>
              <button
                disabled={pagination.page >= pagination.pages}
                onClick={() => fetchActivities(pagination.page + 1)}
                className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-medium disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
