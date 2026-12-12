import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  MPP_EXERCISES,
  MPP_RESOURCES,
  PRESENTATIONS,
  THREE_PF_DOCS,
  THREE_PF_VIDEOS,
} from '../data/siteData';
import { ResourceIcon } from '../components/Shared';

type ResourceTab = 'mpp' | '3pf' | 'parents';

export function RessourcesPage() {
  const [tab, setTab] = useState<ResourceTab>('mpp');

  const parentPresentations = PRESENTATIONS.filter(
    (p) => p.id === 'parents' || p.id === 'mpp-role-parents'
  );

  return (
    <div className="mx-auto max-w-6xl px-6 pb-20 pt-12">
      <div className="border-b border-white/[0.08] pb-10">
        <p className="text-sm font-medium text-amber-400">Bibliothèque documentaire</p>
        <h1 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-zinc-50 [text-wrap:balance]">
          Les ressources
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
          Retrouvez les outils opérationnels de la Méthode de la Préoccupation Partagée (MPP), les guides et webinaires de protection des mineurs (3PF) ainsi que l’espace dédié aux parents.
        </p>

        {/* Segmented tabs */}
        <div className="mt-8 inline-flex items-center gap-1 rounded-lg bg-[#141419] p-1 border border-white/[0.06]">
          {(
            [
              { id: 'mpp', label: 'MPP' },
              { id: '3pf', label: '3PF' },
              { id: 'parents', label: 'Pour les parents' },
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

      <AnimatePresence mode="wait">
        {tab === 'mpp' && (
          <motion.div
            key="mpp"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 space-y-12"
          >
            <section>
              <h2 className="font-display text-xl font-semibold text-zinc-100">
                Outils MPP
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                Fiche de suivi d’alerte intimidation et document de référence de la méthode.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                {MPP_RESOURCES.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#111115] p-6 hover:border-amber-500/40 hover:bg-[#15151B] transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 text-amber-400">
                        <ResourceIcon kind={item.kind} className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-base font-semibold text-zinc-100 group-hover:text-white">
                          {item.label}
                        </h3>
                        <p className="mt-1 text-xs text-zinc-400">{item.meta}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 group-hover:text-amber-400 transition-colors" />
                  </a>
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-zinc-100">
                Exercices et simulateurs d’entretiens
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                Entraînez-vous à mener des entretiens individuels auprès de l’intimidateur présumé et de la cible.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                {MPP_EXERCISES.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#111115] p-5 hover:border-amber-500/40 hover:bg-[#15151B] transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 text-zinc-400 group-hover:text-amber-400 transition-colors">
                        <ResourceIcon kind={item.kind} className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-zinc-100 group-hover:text-white">
                          {item.label}
                        </h3>
                        <p className="mt-1 text-xs text-zinc-400">{item.meta}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 group-hover:text-amber-400 transition-colors" />
                  </a>
                ))}
              </div>
            </section>
          </motion.div>
        )}

        {tab === '3pf' && (
          <motion.div
            key="3pf"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 space-y-12"
          >
            <section>
              <h2 className="font-display text-xl font-semibold text-zinc-100">
                Des documents (PDF)
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                Guides de procédures, bientraitance éducative, dispositifs d’écoute et cadre de confidentialité.
              </p>
              <div className="mt-6 divide-y divide-white/[0.07] border-y border-white/[0.07]">
                {THREE_PF_DOCS.map((doc) => (
                  <a
                    key={doc.href}
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between hover:bg-white/[0.02] -mx-3 px-3 rounded-lg transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 text-amber-400">
                        <ResourceIcon kind={doc.kind} className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-zinc-100 group-hover:text-amber-400 transition-colors">
                          {doc.label}
                        </h3>
                        <p className="mt-1 text-xs text-zinc-400">{doc.meta}</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 group-hover:text-amber-400 shrink-0">
                      Ouvrir le PDF
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </a>
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-zinc-100">
                Des vidéos et webinaires
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                Conférences et webinaires sur la protection des mineurs en milieu scolaire.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {THREE_PF_VIDEOS.map((vid) => (
                  <a
                    key={vid.href}
                    href={vid.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111115] p-6 hover:border-amber-500/40 hover:bg-[#15151B] transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-zinc-400">
                        <span>{vid.meta}</span>
                        <ResourceIcon kind="video" className="h-4 w-4 text-amber-400" />
                      </div>
                      <h3 className="mt-3 text-sm font-semibold leading-snug text-zinc-100 group-hover:text-amber-400 transition-colors">
                        {vid.label}
                      </h3>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-200 group-hover:text-amber-400">
                      Regarder sur YouTube
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </a>
                ))}
              </div>
            </section>
          </motion.div>
        )}

        {tab === 'parents' && (
          <motion.div
            key="parents"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 space-y-8"
          >
            <div>
              <h2 className="font-display text-xl font-semibold text-zinc-100">
                Pour les parents
              </h2>
              <p className="mt-1 text-sm text-zinc-400 max-w-2xl">
                La page dédiée aux parents sur le site d’origine est actuellement en cours d’enrichissement. Retrouvez dès maintenant les présentations conçues pour accompagner les familles.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {parentPresentations.map((pres) => (
                <a
                  key={pres.id}
                  href={pres.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111115] p-6 hover:border-amber-500/40 hover:bg-[#15151B] transition-colors"
                >
                  <div>
                    <p className="text-xs text-zinc-400">Diaporama · Familles</p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-zinc-100 group-hover:text-amber-400 transition-colors">
                      {pres.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {pres.description}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400">
                    Ouvrir le diaporama
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
