import { useState, useEffect } from 'react';
import { BookOpen, CheckCircle2, X } from 'lucide-react';
import { apiRequest } from '../services/api';

const CATEGORIES = [
  'All',
  'Climate Change',
  'Global Warming',
  'Tree Plantation',
  'Water Conservation',
  'Renewable Energy',
  'Waste Management',
  'Plastic Pollution',
  'Sustainable Lifestyle',
];

export const LearnPage = () => {
  const [articles, setArticles] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeArticle, setActiveArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      setLoading(true);
      try {
        const query = selectedCategory !== 'All' ? `?category=${encodeURIComponent(selectedCategory)}` : '';
        const data = await apiRequest(`/articles${query}`);
        setArticles(data.articles);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, [selectedCategory]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-[#14532D] sm:text-4xl">Climate Awareness & Learn</h1>
        <p className="mt-3 text-slate-600">
          Explore practical, science-backed articles on climate action, conservation, and sustainable living.
        </p>
      </div>

      {/* Category Filter */}
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              selectedCategory === cat
                ? 'bg-[#198754] text-white'
                : 'bg-emerald-50 text-slate-700 hover:bg-[#DCFCE7]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="mt-12 flex justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#DCFCE7] border-t-[#198754]" />
        </div>
      ) : articles.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-emerald-100 bg-white p-10 text-center text-slate-500">
          No articles found in this category yet.
        </div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <div
              key={article._id}
              className="flex flex-col justify-between rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div>
                <span className="inline-block rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-semibold text-[#14532D]">
                  {article.category}
                </span>
                <h2 className="mt-4 text-lg font-bold text-[#14532D]">{article.title}</h2>
                <p className="mt-2 text-sm text-slate-600">{article.description}</p>
              </div>
              <button
                onClick={() => setActiveArticle(article)}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#198754] hover:text-[#14532D]"
              >
                <BookOpen className="h-4 w-4" /> Read More
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Article Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-semibold text-[#14532D]">
                  {activeArticle.category}
                </span>
                <h2 className="mt-3 text-2xl font-bold text-[#14532D]">{activeArticle.title}</h2>
              </div>
              <button
                onClick={() => setActiveArticle(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-4 leading-relaxed text-slate-700">{activeArticle.content}</p>
            {activeArticle.tips?.length > 0 && (
              <div className="mt-6 rounded-xl bg-emerald-50/70 p-4">
                <h3 className="text-sm font-semibold text-[#14532D]">Actionable Tips</h3>
                <ul className="mt-3 space-y-2">
                  {activeArticle.tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#198754]" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
