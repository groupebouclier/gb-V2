import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  LEVELS_DATA,
  PRESENTATIONS,
  SITE_IMAGES,
  THREE_PF_DOCS,
  THREE_PF_VIDEOS,
  type PageRoute,
} from '../data/siteData';
import { SafeImage } from '../components/Shared';

interface HomePageProps {
  onNavigate: (page: PageRoute, sub?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const totalSessions = LEVELS_DATA.reduce(
    (sum, lvl) => sum + lvl.sessions.length + (lvl.externalModule ? 1 : 0),
    0
  );

  return (
    <div className="mx-auto max-w-6xl px-6 pb-20">
      {/* Hero Split */}
      <section className="grid grid-cols-1 gap-10 pt-12 pb-12 lg:grid-cols-12 lg:items-stretch lg:gap-12 lg:pt-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-center lg:col-span-6"
        >
          <p className="text-sm font-medium text-amber-400 mb-4">
            Prévention et lutte contre le harcèlement scolaire
          </p>

          <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.85rem)] font-bold leading-[1.06] tracking-tight text-zinc-50 [text-wrap:balance]">
            Protéger, former et agir ensemble au cœur de l’école.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400">
            Groupe Bouclier rassemble dans un même espace toutes les séances clé en main de la Petite section à la 3ème, la formation des élèves ambassadeurs, les présentations MPP et 3PF ainsi que des jeux pédagogiques interactifs.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('seances')}
              className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-amber-400 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              Explorer les séances
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('ambassadeurs')}
              className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Découvrir les ambassadeurs
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex items-center justify-center lg:col-span-6 lg:min-h-[420px]"
        >
          <SafeImage
            src={SITE_IMAGES.hero}
            alt="Blason Groupe Bouclier — Laudare, Benedicere, Praedicare"
            fallbackTitle="Groupe Bouclier"
            className="max-h-[440px] w-full object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)]"
          />
        </motion.div>
      </section>

      {/* Full-width 4-column quantitative overview strip */}
      <section
        aria-label="Vue d’ensemble des ressources"
        className="grid grid-cols-2 gap-6 border-y border-white/[0.08] py-8 md:grid-cols-4 md:gap-8"
      >
        <div>
          <p className="font-mono text-2xl font-medium text-zinc-100 tabular-nums md:text-3xl">
            12
          </p>
          <p className="mt-1 text-sm text-zinc-400">Niveaux couverts (PS à 3e)</p>
        </div>
        <div>
          <p className="font-mono text-2xl font-medium text-zinc-100 tabular-nums md:text-3xl">
            {totalSessions}+
          </p>
          <p className="mt-1 text-sm text-zinc-400">Séances et parcours clé en main</p>
        </div>
        <div>
          <p className="font-mono text-2xl font-medium text-zinc-100 tabular-nums md:text-3xl">
            {PRESENTATIONS.length}
          </p>
          <p className="mt-1 text-sm text-zinc-400">Présentations MPP, parents et 3PF</p>
        </div>
        <div>
          <p className="font-mono text-2xl font-medium text-zinc-100 tabular-nums md:text-3xl">
            {THREE_PF_DOCS.length + THREE_PF_VIDEOS.length}
          </p>
          <p className="mt-1 text-sm text-zinc-400">Guides et webinaires 3PF</p>
        </div>
      </section>

      {/* Asymmetric Bento Hub — All 6 core destinations */}
      <section className="mt-16">
        <div className="mb-10 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-zinc-100 md:text-3xl">
              Toutes les rubriques du site
            </h2>
            <p className="mt-2 max-w-xl text-sm text-zinc-400">
              Accédez directement aux séances par classe, aux modules de formation, aux diaporamas et aux activités interactives.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Card 1: Séances clé en main (Large) */}
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => onNavigate('seances')}
            className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#111115] text-left md:col-span-7 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70"
          >
            <div className="relative h-56 w-full overflow-hidden border-b border-white/[0.06]">
              <SafeImage
                src={SITE_IMAGES.seances}
                alt="Cahiers pédagogiques et fiches de séance disposés sur un bureau en ardoise sombre"
                fallbackTitle="Séances clé en main"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111115] via-[#111115]/20 to-transparent" />
            </div>
            <div className="p-6 md:p-7">
              <p className="text-xs text-zinc-400">
                01. Maternelle · Élémentaire · Collège
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-zinc-100 group-hover:text-amber-400 transition-colors">
                Séances « Clé en main »
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400 max-w-lg">
                Fiches pédagogiques, fiches élèves, diaporamas, vidéos et scénarios prêts à utiliser de la Petite section jusqu’à la 3ème.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-amber-400">
                Ouvrir les niveaux
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </span>
            </div>
          </motion.button>

          {/* Card 2: Élèves ambassadeurs */}
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => onNavigate('ambassadeurs')}
            className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#111115] text-left md:col-span-5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70"
          >
            <div className="relative h-56 w-full overflow-hidden border-b border-white/[0.06]">
              <SafeImage
                src={SITE_IMAGES.ambassadeurs}
                alt="Élèves échangeant calmement autour d’une table dans une bibliothèque"
                fallbackTitle="Élèves ambassadeurs"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111115] via-[#111115]/20 to-transparent" />
            </div>
            <div className="p-6 md:p-7">
              <p className="text-xs text-zinc-400">
                02. Primaire &amp; Collège · 7 modules
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-zinc-100 group-hover:text-amber-400 transition-colors">
                Élèves ambassadeurs
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Chartes, fiches mission, lettres aux parents, calendrier, formation interactive et 5 mini-jeux dédiés.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-amber-400">
                Accéder à l’espace
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </span>
            </div>
          </motion.button>

          {/* Card 3: Les présentations */}
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => onNavigate('presentations')}
            className="group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111115] p-6 md:p-7 text-left md:col-span-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70"
          >
            <div>
              <p className="text-xs text-zinc-400">03. 9 diaporamas</p>
              <h3 className="mt-2 font-display text-xl font-semibold text-zinc-100 group-hover:text-amber-400 transition-colors">
                Les présentations
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Formations MPP 01 à 03, format 20 min, grille de signaux faibles, éducation à la loi, parents et 3PF.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-200 group-hover:text-amber-400 transition-colors">
              Voir les slides
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </span>
          </motion.button>

          {/* Card 4: Les ressources */}
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => onNavigate('ressources')}
            className="group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111115] p-6 md:p-7 text-left md:col-span-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70"
          >
            <div>
              <p className="text-xs text-zinc-400">04. MPP · 3PF · Parents</p>
              <h3 className="mt-2 font-display text-xl font-semibold text-zinc-100 group-hover:text-amber-400 transition-colors">
                Les ressources
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Fiche alerte intimidation, simulateurs d’entretiens, guides PDF de protection des mineurs et webinaires.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-200 group-hover:text-amber-400 transition-colors">
              Consulter la bibliothèque
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </span>
          </motion.button>

          {/* Card 5: LDVELH */}
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => onNavigate('jeux')}
            className="group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111115] p-6 md:p-7 text-left md:col-span-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70"
          >
            <div>
              <p className="text-xs text-zinc-400">05. Récit interactif · 6ème</p>
              <h3 className="mt-2 font-display text-xl font-semibold text-zinc-100 group-hover:text-amber-400 transition-colors">
                Livres dont vous êtes le héros
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Découvrez le Tome 1 destiné aux 6ème ainsi que le Trivial Harcèlement et tous les jeux de prévention.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-200 group-hover:text-amber-400 transition-colors">
              Ouvrir les jeux
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </span>
          </motion.button>
        </div>
      </section>

      {/* Highlight Banner: Trivial Harcèlement */}
      <section className="mt-14 overflow-hidden rounded-xl border border-white/[0.08] bg-[#111115]">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-center">
          <div className="p-8 md:p-10 lg:col-span-7">
            <p className="text-xs font-medium text-amber-400">Activité interactive</p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-100 md:text-3xl [text-wrap:balance]">
              Trivial Harcèlement
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
              Un jeu de questions-réponses en ligne pour tester les connaissances des élèves et des équipes sur les différentes formes de harcèlement, la loi et les postures d’entraide.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="https://ariock06600.github.io/trivial-harc/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-zinc-100 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-white transition-colors whitespace-nowrap shrink-0"
              >
                Lancer le jeu
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="https://ariock06600.github.io/ldvelh-6eme-tome-1/#home"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-zinc-300 hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
              >
                Lire le LDVELH 6ème
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="relative h-56 w-full lg:col-span-5 lg:h-full lg:min-h-[260px]">
            <SafeImage
              src={SITE_IMAGES.ldvelh}
              alt="Livre d’aventure ouvert sur une table en bois sombre éclairée d’une lampe chaude"
              fallbackTitle="Trivial Harcèlement"
              className="h-full w-full object-cover lg:absolute lg:inset-0"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#111115] via-[#111115]/30 to-transparent hidden lg:block" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111115] via-transparent to-transparent lg:hidden" />
          </div>
        </div>
      </section>
    </div>
  );
}
