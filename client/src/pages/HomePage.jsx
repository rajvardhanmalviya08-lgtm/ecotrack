import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Leaf,
  Droplets,
  Zap,
  Bike,
  Recycle,
  TreePine,
  Footprints,
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
  Globe2,
  Award,
  BarChart3,
  Trophy,
  Users,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { FadeInUp, HoverCard } from '../components/MotionPrimitives';

export const HomePage = () => {
  const { user } = useAuth();

  const features = [
    {
      icon: ActivityIcon,
      title: 'Daily Activity Tracking',
      desc: 'Log self-reported eco-friendly actions in seconds with smart category units and optional photo proof.',
      badge: 'Core Tracker',
    },
    {
      icon: Trophy,
      title: 'Green Challenges',
      desc: 'Join 5-day and 7-day sustainability challenges, build daily streaks, and unlock achievement badges.',
      badge: 'Gamified',
    },
    {
      icon: BarChart3,
      title: 'Impact Analytics',
      desc: 'Visualize your weekly and 30-day climate habits with interactive Recharts dashboards.',
      badge: 'Real Data',
    },
    {
      icon: Users,
      title: 'Community Leaderboard',
      desc: 'Inspire others and climb the opt-in community rankings while keeping your email private.',
      badge: 'Privacy First',
    },
  ];

  const featuredActivities = [
    { icon: TreePine, title: 'Tree Plantation', pts: '20 pts', desc: 'Plant saplings and nurture urban greenery.' },
    { icon: Droplets, title: 'Save Water', pts: '10 pts', desc: 'Conserve fresh water in daily routines.' },
    { icon: Zap, title: 'Save Electricity', pts: '10 pts', desc: 'Reduce idle power and switch off unused lights.' },
    { icon: Bike, title: 'Cycling', pts: '15 pts', desc: 'Choose zero-emission commutes over fuel vehicles.' },
    { icon: Footprints, title: 'Walking', pts: '10 pts', desc: 'Walk for short errands and stay active.' },
    { icon: Recycle, title: 'Recycling', pts: '10 pts', desc: 'Sort dry recyclables and reduce landfill waste.' },
    { icon: ShoppingBag, title: 'Reduce Plastic Usage', pts: '5 pts', desc: 'Carry reusable bags and bottles.' },
  ];

  return (
    <div className="bg-[#F8FAF8]">
      {/* Full-Screen Hero Section */}
      <section className="relative flex min-h-[88vh] items-center overflow-hidden bg-gradient-to-br from-[#0B3B24] via-[#14532D] to-[#198754] text-white">
        {/* Subtle Nature Overlay & Floating Elements */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(132,204,22,0.18),transparent_45%),radial-gradient(circle_at_80%_75%,rgba(34,197,94,0.2),transparent_50%)]" />
        <div className="pointer-events-none absolute right-10 top-16 hidden opacity-20 lg:block animate-float-slow">
          <Leaf className="h-36 w-36 text-lime-300" />
        </div>
        <div className="pointer-events-none absolute bottom-12 left-12 hidden opacity-15 lg:block animate-float-slow">
          <TreePine className="h-28 w-28 text-emerald-200" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-white/10 px-4 py-1.5 text-xs font-semibold text-lime-200 backdrop-blur-sm"
            >
              <Globe2 className="h-3.5 w-3.5" /> UN SDG 13 — Climate Action Platform
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Small Actions. Big Impact.{' '}
              <span className="bg-gradient-to-r from-lime-300 to-emerald-200 bg-clip-text text-transparent">
                A Greener Tomorrow.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-emerald-100/90"
            >
              Track your eco-friendly habits, complete green challenges, visualize your progress, and become part of a sustainable future.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link
                to={user ? '/dashboard' : '/register'}
                className="inline-flex items-center gap-2 rounded-xl bg-lime-400 px-6 py-3.5 text-base font-bold text-[#0B3B24] shadow-lg shadow-lime-400/20 transition hover:bg-lime-300"
              >
                Start Tracking <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/learn"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                Explore Climate Action
              </Link>
            </motion.div>
          </div>

          {/* SaaS Preview Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="relative"
          >
            <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-md sm:p-8">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-lime-400 text-[#0B3B24]">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">EcoTrack Live Habit Log</p>
                    <p className="text-xs text-emerald-200">Self-reported climate actions</p>
                  </div>
                </div>
                <span className="rounded-full bg-lime-400/20 px-3 py-1 text-xs font-bold text-lime-200">
                  SDG 13
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  { icon: TreePine, label: 'Planted a Sapling', pts: '+20 pts' },
                  { icon: Bike, label: 'Cycled to Campus', pts: '+15 pts' },
                  { icon: Droplets, label: 'Saved Water', pts: '+10 pts' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3 text-sm"
                    >
                      <span className="flex items-center gap-2.5 font-medium text-white">
                        <Icon className="h-4 w-4 text-lime-300" />
                        {item.label}
                      </span>
                      <span className="font-bold text-lime-300">{item.pts}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Platform Features */}
      <section id="about" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp className="mx-auto max-w-3xl text-center">
            <span className="rounded-full bg-[#DCFCE7] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#14532D]">
              Platform Capabilities
            </span>
            <h2 className="mt-4 text-3xl font-bold text-[#14532D] sm:text-4xl">
              Everything You Need to Build Sustainable Habits
            </h2>
            <p className="mt-3 text-slate-600">
              Designed for students, educators, and communities to turn daily climate intentions into measurable progress.
            </p>
          </FadeInUp>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((f, idx) => {
              const Icon = f.icon;
              return (
                <FadeInUp key={f.title} delay={idx * 0.08}>
                  <HoverCard className="h-full rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#198754]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#14532D]">
                        {f.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#14532D]">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.desc}</p>
                  </HoverCard>
                </FadeInUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Green Activities */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp className="text-center">
            <h2 className="text-3xl font-bold text-[#14532D]">Featured Green Activities</h2>
            <p className="mt-3 text-slate-600">Every small action earns Green Points and builds your sustainability streak.</p>
          </FadeInUp>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredActivities.map((item, idx) => {
              const Icon = item.icon;
              return (
                <FadeInUp key={item.title} delay={idx * 0.05}>
                  <HoverCard className="rounded-2xl border border-emerald-100 bg-[#F8FAF8] p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#198754]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-xs font-bold text-[#14532D]">
                        {item.pts}
                      </span>
                    </div>
                    <h3 className="mt-4 font-semibold text-[#14532D]">{item.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
                  </HoverCard>
                </FadeInUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-[#14532D] to-[#198754] py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold">Ready to Make Every Day Count?</h2>
          <p className="mt-3 text-emerald-100">
            Join EcoTrack today, log your first green activity, and start building sustainable habits.
          </p>
          <div className="mt-7 flex justify-center gap-4">
            <Link
              to={user ? '/dashboard' : '/register'}
              className="rounded-xl bg-lime-400 px-7 py-3 text-sm font-bold text-[#0B3B24] shadow-md transition hover:bg-lime-300"
            >
              {user ? 'Go to Dashboard' : 'Create Free Account'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

function ActivityIcon(props) {
  return <CheckCircle2 {...props} />;
}
