import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { AMBASSADOR_GAMES, FEATURED_INTERACTIVES } from '../data/siteData';
import { SafeImage } from '../components/Shared';

export function JeuxPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-20 pt-12">
      <div className="border-b border-white/[0.08] pb-10">
        <p className="text-sm font-medium text-amber-400">Apprendre par le jeu et le récit</p>
        <h1 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-zinc-50 [text-wrap:balance]">
          Jeux &amp; Livres dont vous êtes le héros
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
          Retrouvez le Trivial Harcèlement, le Tome 1 des Livres dont vous êtes le héros pour les 6ème, le jeu de formation des ambassadeurs et les cinq ateliers ludiques.
        </p>
      </div>

      {/* Featured interactive experiences */}
      <section className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {FEATURED_INTERACTIVES.map((item, idx) => (
          <motion.a
            key={item.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#111115] hover:border-amber-500/40 transition-colors"
          >
            <div className="relative h-48 w-full overflow-hidden border-b border-white/[0.06]">
              <SafeImage
                src={item.image}
                alt={item.title}
                fallbackTitle={item.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111115] via-[#111115]/20 to-transparent" />
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="text-xs text-zinc-400">{item.subtitle}</p>
                <h2 className="mt-2 font-display text-xl font-semibold text-zinc-100 group-hover:text-amber-400 transition-colors">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {item.description}
                </p>
              </div>

              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400">
                {item.actionLabel}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </span>
            </div>
          </motion.a>
        ))}
      </section>

      {/* Ambassador mini-games */}
      <section className="mt-16">
        <div className="mb-8">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-zinc-100">
            Les mini-jeux des élèves ambassadeurs
          </h2>
          <p className="mt-2 max-w-xl text-sm text-zinc-400">
            Cinq activités interactives courtes pour animer les ateliers de sensibilisation.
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
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-200 group-hover:text-amber-400">
                Lancer l’activité
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
