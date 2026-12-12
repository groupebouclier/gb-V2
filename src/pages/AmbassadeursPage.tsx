import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  AMBASSADOR_EXTRA_TOOLS,
  AMBASSADOR_GAMES,
  AMBASSADOR_PRIMARY_DOCS,
  AMBASSADOR_TRAINING,
  SITE_IMAGES,
} from '../data/siteData';
import { ResourceIcon, SafeImage } from '../components/Shared';

type AmbassadorTab = 'documents' | 'formation' | 'jeux';

export function AmbassadeursPage() {
  const [tab, setTab] = useState<AmbassadorTab>('documents');

  return (
    <div className="mx-auto max-w-6xl px-6 pb-20 pt-12">
      {/* Header split */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch pb-10 border-b border-white/[0.08]">
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="text-sm font-medium text-amber-400">Dispositif par les pairs</p>
          <h1 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-zinc-50 [text-wrap:balance]">
            Élèves ambassadeurs
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400">
            Tout le nécessaire pour lancer, encadrer et former une équipe d’élèves ambassadeurs en primaire comme au collège : documents officiels, sept modules de formation et cinq jeux pédagogiques.
          </p>

          {/* Segmented interactive control */}
          <div className="mt-8 inline-flex w-fit items-center gap-1 rounded-lg bg-[#141419] p-1 border border-white/[0.06]">
            {(
              [
                { id: 'documents', label: 'Documents & Outils' },
                { id: 'formation', label: 'La formation' },
                { id: 'jeux', label: 'Les jeux' },
              ] as const
            ).map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-zinc-900 lg:col-span-5 min-h-[220px]">
          <SafeImage
            src={SITE_IMAGES.ambassadeurs}
            alt="Élèves ambassadeurs collaborant ensemble"
            fallbackTitle="Élèves ambassadeurs"
            className="h-full w-full object-cover lg:absolute lg:inset-0"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/60 via-transparent to-transparent" />
        </div>
      </div>

      {/* Tab panels */}
      <AnimatePresence mode="wait">
        {tab === 'documents' && (
          <motion.section
            key="documents"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10"
          >
            <div className="mb-6">
              <h2 className="font-display text-xl font-semibold text-zinc-100">
                Supports de pilotage et courriers
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                Accès direct aux diaporamas primaire et collège, au calendrier, aux fiches et aux lettres aux familles.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {AMBASSADOR_PRIMARY_DOCS.map((doc) => (
                <a
                  key={doc.href}
                  href={doc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#111115] p-5 hover:border-amber-500/40 hover:bg-[#15151B] transition-colors duration-150"
                >
                  <div className="flex items-start gap-4 min-w-0">
                    <span className="mt-0.5 text-zinc-400 group-hover:text-amber-400 transition-colors">
                      <ResourceIcon kind={doc.kind} className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-zinc-100 group-hover:text-white truncate">
                        {doc.label}
                      </h3>
                      <p className="mt-1 text-xs text-zinc-400">{doc.meta}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 group-hover:text-amber-400 transition-colors" />
                </a>
              ))}
            </div>
          </motion.section>
        )}

        {tab === 'formation' && (
          <motion.section
            key="formation"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 space-y-10"
          >
            <div>
              <h2 className="font-display text-xl font-semibold text-zinc-100">
                Parcours de formation (7 modules)
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                Chaque module associe un diaporama de présentation et, lorsqu’il est disponible, une série d’exercices interactifs.
              </p>
            </div>

            <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
              {AMBASSADOR_TRAINING.map((mod) => (
                <div
                  key={mod.id}
                  className="flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between md:gap-8"
                >
                  <div className="max-w-2xl">
                    <h3 className="font-display text-lg font-semibold text-zinc-100">
                      <span className="font-mono text-sm font-normal text-amber-400 mr-3 tabular-nums">
                        {mod.number}.
                      </span>
                      {mod.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                      {mod.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    {mod.slideUrl && (
                      <a
                        href={mod.slideUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.12] bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-100 hover:bg-white/[0.09] hover:border-white/[0.2] transition-colors whitespace-nowrap"
                      >
                        <ResourceIcon kind="slide" className="h-3.5 w-3.5 text-amber-400" />
                        Le slide
                      </a>
                    )}
                    {mod.exercisesUrl && (
                      <a
                        href={mod.exercisesUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md bg-amber-500 px-3.5 py-2 text-xs font-semibold text-zinc-950 hover:bg-amber-400 transition-colors whitespace-nowrap"
                      >
                        Les exercices
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold text-zinc-100 mb-4">
                Outils complémentaires de formation
              </h3>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {AMBASSADOR_EXTRA_TOOLS.map((tool) => (
                  <a
                    key={tool.href}
                    href={tool.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#111115] p-5 hover:border-amber-500/40 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 text-amber-400">
                        <ResourceIcon kind={tool.kind} className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-zinc-100">{tool.label}</p>
                        <p className="mt-1 text-xs text-zinc-400">{tool.meta}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 group-hover:text-amber-400 transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {tab === 'jeux' && (
          <motion.section
            key="jeux"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10"
          >
            <div className="mb-6">
              <h2 className="font-display text-xl font-semibold text-zinc-100">
                Les 5 jeux des élèves ambassadeurs
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                Ateliers ludiques et mises en situation issus directement du Google Site Groupe Bouclier.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {AMBASSADOR_GAMES.map((game, idx) => (
                <a
                  key={game.id}
                  href={game.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111115] p-6 hover:border-amber-500/40 hover:bg-[#15151B] transition-colors"
                >
                  <div>
                    <p className="text-xs text-zinc-400">
                      <span className="font-mono tabular-nums">0{idx + 1}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{game.theme}</span>
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-zinc-100 group-hover:text-amber-400 transition-colors">
                      {game.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {game.description}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400">
                    Ouvrir le jeu
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
