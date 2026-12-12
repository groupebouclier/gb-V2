import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PRESENTATIONS, type PresentationItem } from '../data/siteData';
import { ResourceIcon } from '../components/Shared';

type FilterCategory = 'Toutes' | PresentationItem['category'];

const FILTERS: FilterCategory[] = ['Toutes', 'MPP', 'Parents & Loi', '3PF'];

export function PresentationsPage() {
  const [filter, setFilter] = useState<FilterCategory>('Toutes');

  const visible =
    filter === 'Toutes'
      ? PRESENTATIONS
      : PRESENTATIONS.filter((p) => p.category === filter);

  return (
    <div className="mx-auto max-w-6xl px-6 pb-20 pt-12">
      <div className="border-b border-white/[0.08] pb-10">
        <p className="text-sm font-medium text-amber-400">Supports de réunion et formation</p>
        <h1 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-zinc-50 [text-wrap:balance]">
          Les présentations
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
          L’ensemble des 9 diaporamas Google Slides pour former les équipes à la Méthode de la Préoccupation Partagée (MPP), informer les parents et présenter le dispositif 3PF.
        </p>

        {/* Filter bar */}
        <div className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#141419] p-1 border border-white/[0.06]">
          {FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-zinc-100 text-zinc-950'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => (
          <motion.a
            key={item.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111115] p-6 hover:border-amber-500/40 hover:bg-[#15151B] transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-zinc-400">
                <span>
                  <span className="font-mono tabular-nums">{item.number}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{item.category}</span>
                  {item.duration && (
                    <>
                      <span aria-hidden="true"> · </span>
                      <span>{item.duration}</span>
                    </>
                  )}
                </span>
                <ResourceIcon kind="slide" className="h-4 w-4 text-zinc-500 group-hover:text-amber-400 transition-colors" />
              </div>

              <h2 className="mt-3 font-display text-lg font-semibold text-zinc-100 group-hover:text-amber-400 transition-colors">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {item.description}
              </p>
            </div>

            <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-200 group-hover:text-amber-400 transition-colors">
              Ouvrir la présentation
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </motion.a>
        ))}
      </div>
    </div>
  );
}
