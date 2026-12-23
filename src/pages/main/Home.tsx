import { Link } from 'react-router-dom';
import {
  Award,
  Clock,
  ShieldCheck,
  Sparkles,
  Wrench,
  ChevronRight,
  Info,
  HelpCircle,
  Settings,
  Play,
} from 'lucide-react';
import { MainLayout } from '../../components/layout/MainLayout';
import { HeroBanner } from '../../components/home/HeroBanner';
import { QuickServiceGrid } from '../../components/home/QuickServiceGrid';
import { LatestProjects } from '../../components/home/LatestProjects';
import { SectionHeader } from '../../components/common/SectionHeader';
import { ASSETS } from '../../data/assets';

export default function Home() {
  return (
    <MainLayout headerVariant="home">
      <HeroBanner />

      <QuickServiceGrid />

      {/* Featured Services Strip */}
      <section className="px-4 pt-6">
        <SectionHeader
          title="Featured Services"
          subtitle="Popular upgrades for daily drivers & enthusiasts"
          actionLabel="View All"
          actionTo="/services"
        />
        <div className="mt-3 flex gap-3 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {[
            {
              to: '/window-tinting',
              video: '/videos/featured-tinting.mp4',
              duration: '3 min',
              title: 'Ceramic Window Tinting',
              subtitle: 'Up to 60% heat rejection',
            },
            {
              to: '/services/paint-protection-film',
              video: '/videos/featured-ppf.mp4',
              duration: '2 min',
              title: 'Paint Protection Film (PPF)',
              subtitle: 'Self-healing protection',
            },
            {
              to: '/tech-repair',
              video: '/videos/featured-tech.mp4',
              duration: '2 min',
              title: 'Tech & Repair',
              subtitle: 'Keep your vehicle in top condition',
            },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="group relative flex h-60 w-44 shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-brand-border bg-brand-black p-2.5 shadow-card transition hover:border-brand-red/40"
            >
              <video
                src={item.video}
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-brand-black shadow-sm backdrop-blur-sm">
                  <Clock className="h-2.5 w-2.5" />
                  {item.duration}
                </span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-brand-black shadow-sm backdrop-blur-sm">
                  <Play className="h-2.5 w-2.5 fill-current" />
                </span>
              </div>
              <div className="relative z-10 rounded-xl bg-white/95 p-2 shadow-sm backdrop-blur-sm">
                <h3 className="text-[11px] font-bold leading-tight text-brand-black">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-[9.5px] leading-snug text-brand-muted">
                  {item.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Choose 2Shady */}
      <section className="px-4 pt-6">
        <SectionHeader
          title="Why Choose 2Shady"
          subtitle="Serving Brockton drivers since 1997"
          actionLabel="Our Story"
          actionTo="/about"
        />
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          {[
            {
              icon: ShieldCheck,
              title: 'Lifetime Warranty',
              desc: 'All window film installs covered',
            },
            {
              icon: Sparkles,
              title: 'Premium Materials',
              desc: 'Top-tier films & 9H coatings',
            },
            {
              icon: Clock,
              title: 'Fast Turnaround',
              desc: 'Same-day & next-day slots',
            },
            {
              icon: Award,
              title: '3K+ Vehicles',
              desc: '4.9★ across 518 Google reviews',
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-card border border-brand-border bg-brand-surface p-3.5 shadow-card"
            >
              <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-red/10 text-brand-red">
                <Icon className="h-4 w-4" />
              </div>
              <h3 className="text-[13px] font-bold text-brand-black">{title}</h3>
              <p className="mt-0.5 text-[11px] leading-snug text-brand-muted">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <LatestProjects />

      {/* Quick Explore Links */}
      <section className="px-4 pb-2 pt-5">
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'About Us', to: '/about', icon: Info },
            { label: 'FAQ', to: '/faq', icon: HelpCircle },
            { label: 'Settings', to: '/settings', icon: Settings },
          ].map(({ label, to, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="flex flex-col items-center gap-1 rounded-card border border-brand-border bg-brand-surface py-3 text-[11px] font-semibold text-brand-charcoal shadow-card transition hover:border-brand-red/30 hover:text-brand-red"
            >
              <Icon className="h-4 w-4 text-brand-muted" />
              {label}
            </Link>
          ))}
        </div>
      </section>
    </MainLayout>
  );
}
