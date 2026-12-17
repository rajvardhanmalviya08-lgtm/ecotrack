import { Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="border-t border-emerald-100 bg-[#14532D] text-emerald-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#198754] text-white">
                <Leaf className="h-4 w-4" />
              </div>
              <span className="text-lg font-bold text-white">EcoTrack</span>
            </div>
            <p className="mt-3 text-sm text-emerald-100/80">
              Small Daily Actions. Bigger Environmental Impact. Supporting UN Sustainable Development Goal 13 — Climate Action.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-emerald-200">Platform</h4>
            <ul className="mt-3 space-y-2 text-sm text-emerald-100/80">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li><Link to="/learn" className="hover:text-white">Climate Awareness</Link></li>
              <li><Link to="/register" className="hover:text-white">Get Started</Link></li>
              <li><Link to="/login" className="hover:text-white">Login</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-emerald-200">Transparency</h4>
            <p className="mt-3 text-sm text-emerald-100/80">
              All logged activities on EcoTrack are self-reported by users to encourage personal climate awareness and sustainable daily habits.
            </p>
          </div>
        </div>
        <div className="mt-8 border-t border-emerald-800 pt-6 text-center text-xs text-emerald-200/70">
          © {new Date().getFullYear()} EcoTrack — Smart Climate Action & Environmental Awareness Platform.
        </div>
      </div>
    </footer>
  );
};
