import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { LEVELS_DATA, type LevelData } from '../data/siteData';
import { ResourceIcon } from '../components/Shared';

const CYCLES: LevelData['cycle'][] = ['Maternelle', 'Élémentaire', 'Collège'];

export function SeancesPage() {
  const [selectedLevelId, setSelectedLevelId] = useState<string>('ps');
  const [query, setQuery] = useState('');

  const selectedLevel =
    LEVELS_DATA.find((l) => l.id === selectedLevelId) ?? LEVELS_DATA[0];

  const normalizedQuery = query.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!normalizedQuery) return null;
    const matches: {
      levelName: string;
      levelShort: string;
      levelId: string;
      number: string;
      title: string;
      theme?: string;
      links: LevelData['sessions'][number]['links'];
    }[] = [];

    for (const lvl of LEVELS_DATA) {
      if (lvl.externalModule) {
        const hay = `${lvl.name} ${lvl.externalModule.title} ${lvl.externalModule.description}`.toLowerCase();
        if (hay.includes(normalizedQuery)) {
          matches.push({
            levelName: lvl.name,
            levelShort: lvl.shortName,
            levelId: lvl.id,
            number: '01',
            title: lvl.externalModule.title,
            theme: lvl.externalModule.description,
            links: [
              {
                label: 'Ouvrir Genially',
                href: lvl.externalModule.href,
                kind: 'interactive',
              },
            ],
          });
        }
      }
      for (const s of lvl.sessions) {
        const hay = `${lvl.name} ${lvl.shortName} ${s.title} ${s.theme ?? ''} ${s.activity ?? ''}`.toLowerCase();
        if (hay.includes(normalizedQuery)) {
          matches.push({
            levelName: lvl.name,
            levelShort: lvl.shortName,
            levelId: lvl.id,
            number: s.number,
            title: s.title,
            theme: s.theme,
            links: s.links,
          });
        }
      }
    }
    return matches;
  }, [normalizedQuery]);

  return (
    <div className="mx-auto max-w-6xl px-6 pb-20 pt-12">
      <div className="flex flex-col gap-6 border-b border-white/[0.08] pb-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium text-amber-400">De la Petite section à la 3ème</p>
          <h1 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-zinc-50 [text-wrap:balance]">
            Séances « Clé en main »
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
            Sélectionnez un niveau scolaire ou recherchez une thématique (émotions, témoins, cyberharcèlement, respect…) pour accéder directement aux fiches et diaporamas.
          </p>
        </div>

        {/* Search input */}
        <div className="relative w-full md:w-80 shrink-0">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher une séance…"
            aria-label="Rechercher une séance"
            className="w-full rounded-lg border border-white/[0.1] bg-[#111115] py-2.5 pl-10 pr-9 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500/60 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
          />
          {query && (
            <button
              type="button"
              aria-label="Effacer la recherche"
              onClick={() => setQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Level Selector by Cycle */}
      {!searchResults && (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3 border-b border-white/[0.06] pb-8">
          {CYCLES.map((cycle) => {
            const levels = LEVELS_DATA.filter((l) => l.cycle === cycle);
            return (
              <div key={cycle} className="space-y-3">
                <p className="text-xs font-medium text-zinc-400">{cycle}</p>
                <div className="flex flex-wrap gap-2">
                  {levels.map((lvl) => {
                    const active = lvl.id === selectedLevelId;
                    return (
                      <button
                        key={lvl.id}
                        type="button"
                        onClick={() => setSelectedLevelId(lvl.id)}
                        className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-amber-500 text-zinc-950'
                            : 'border border-white/[0.08] bg-[#111115] text-zinc-300 hover:border-white/[0.18] hover:text-white'
                        }`}
                      >
                        {lvl.shortName}
                        {lvl.comingSoon ? ' ·' : ''}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Search Results View */}
      {searchResults ? (
        <section className="mt-10">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-zinc-100">
              {searchResults.length} résultat{searchResults.length > 1 ? 's' : ''} pour « {query} »
            </h2>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs font-medium text-amber-400 hover:text-amber-300 cursor-pointer"
            >
              Revenir aux niveaux
            </button>
          </div>

          {searchResults.length === 0 ? (
            <div className="rounded-xl border border-white/[0.08] bg-[#111115] p-10 text-center">
              <p className="text-sm text-zinc-400">
                Aucune séance ne correspond à votre recherche. Essayez un mot-clé comme « émotions », « respect », « témoin » ou « cyber ».
              </p>
            </div>
          ) : (
            <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
              {searchResults.map((res, idx) => (
                <div
                  key={`${res.levelId}-${res.number}-${idx}`}
                  className="flex flex-col gap-4 py-5 md:flex-row md:items-center md:justify-between md:gap-8"
                >
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-400">
                      <span>{res.levelName}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="font-mono tabular-nums">Séance {res.number}</span>
                    </p>
                    <h3 className="mt-1 font-display text-base font-semibold text-zinc-100">
                      {res.title}
                    </h3>
                    {res.theme && (
                      <p className="mt-1 text-sm text-zinc-400 max-w-xl">{res.theme}</p>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    {res.links.map((link) => (
                      <a
                        key={`${link.href}-${link.label}`}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.1] bg-[#141419] px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-amber-500/40 hover:text-amber-400 transition-colors whitespace-nowrap"
                      >
                        <ResourceIcon kind={link.kind} className="h-3.5 w-3.5" />
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      ) : (
        /* Selected Level Content */
        <AnimatePresence mode="wait">
          <motion.section
            key={selectedLevel.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10"
          >
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs text-zinc-400">
                  {selectedLevel.cycle}
                  <span aria-hidden="true"> · </span>
                  <span>
                    {selectedLevel.comingSoon
                      ? 'En préparation'
                      : selectedLevel.externalModule
                      ? 'Parcours interactif'
                      : `${selectedLevel.sessions.length} séances`}
                  </span>
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-zinc-100 md:text-3xl">
                  {selectedLevel.name}
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-zinc-400">
                  {selectedLevel.summary}
                </p>
              </div>

              {selectedLevel.introLinks && selectedLevel.introLinks.length > 0 && (
                <div className="flex flex-wrap gap-3 shrink-0">
                  {selectedLevel.introLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-amber-400 transition-colors whitespace-nowrap"
                    >
                      <ResourceIcon kind={link.kind} className="h-3.5 w-3.5" />
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {selectedLevel.externalModule ? (
              <div className="rounded-xl border border-white/[0.08] bg-[#111115] p-8 md:p-10">
                <p className="text-xs text-amber-400">
                  Module externe · {selectedLevel.externalModule.provider}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-zinc-100">
                  {selectedLevel.externalModule.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
                  {selectedLevel.externalModule.description}
                </p>
                <a
                  href={selectedLevel.externalModule.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-md bg-amber-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-amber-400 transition-colors whitespace-nowrap"
                >
                  Ouvrir le parcours interactif
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            ) : selectedLevel.comingSoon ? (
              <div className="rounded-xl border border-white/[0.08] bg-[#111115] p-8 md:p-10">
                <h3 className="font-display text-lg font-semibold text-zinc-100">
                  Séances à venir
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400">
                  Les supports spécifiques pour la classe de {selectedLevel.name} ne sont pas encore publiés sur le site d’origine. En attendant, vous pouvez vous appuyer sur les séances de 6ème ou sur la formation des élèves ambassadeurs collège.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedLevelId('6eme')}
                  className="mt-5 inline-flex items-center gap-2 rounded-md border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-xs font-semibold text-zinc-100 hover:bg-white/[0.08] transition-colors cursor-pointer"
                >
                  Voir les séances de 6ème
                </button>
              </div>
            ) : (
              <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
                {selectedLevel.sessions.map((session) => (
                  <div
                    key={session.number}
                    className="flex flex-col gap-4 py-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8"
                  >
                    <div className="max-w-2xl">
                      <h3 className="font-display text-base font-semibold text-zinc-100 md:text-lg">
                        <span className="font-mono text-sm font-normal text-amber-400 mr-3 tabular-nums">
                          {session.number}.
                        </span>
                        {session.title}
                      </h3>
                      {(session.theme || session.activity) && (
                        <div className="mt-2 space-y-1 text-sm text-zinc-400">
                          {session.theme && <p>{session.theme}</p>}
                          {session.activity && (
                            <p className="text-zinc-500">Activité : {session.activity}</p>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      {session.links.map((link) => (
                        <a
                          key={`${link.href}-${link.label}`}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.1] bg-[#141419] px-3.5 py-2 text-xs font-medium text-zinc-200 hover:border-amber-500/40 hover:text-amber-400 transition-colors whitespace-nowrap"
                        >
                          <ResourceIcon kind={link.kind} className="h-3.5 w-3.5" />
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.section>
        </AnimatePresence>
      )}
    </div>
  );
}
