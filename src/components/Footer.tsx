import { ArrowUpRight } from 'lucide-react';
import type { PageRoute } from '../data/siteData';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-white/[0.08] bg-[#09090B]">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5 space-y-3">
            <button
              type="button"
              onClick={() => onNavigate('accueil')}
              className="font-display text-lg font-semibold tracking-tight text-zinc-100 hover:text-white transition-colors cursor-pointer"
            >
              Groupe Bouclier
            </button>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              Ressources pédagogiques, outils de formation et supports interactifs dédiés à la prévention et à la lutte contre le harcèlement scolaire, de la Petite section à la 3ème.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-zinc-200">Navigation</h3>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-6 text-sm text-zinc-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('accueil')}
                  className="hover:text-zinc-100 transition-colors cursor-pointer"
                >
                  Accueil
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('ambassadeurs')}
                  className="hover:text-zinc-100 transition-colors cursor-pointer"
                >
                  Élèves ambassadeurs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('presentations')}
                  className="hover:text-zinc-100 transition-colors cursor-pointer"
                >
                  Les présentations
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('ressources')}
                  className="hover:text-zinc-100 transition-colors cursor-pointer"
                >
                  Les ressources
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('seances')}
                  className="hover:text-zinc-100 transition-colors cursor-pointer"
                >
                  Séances clé en main
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('jeux')}
                  className="hover:text-zinc-100 transition-colors cursor-pointer"
                >
                  Jeux &amp; Livres
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-zinc-200">Accès rapides</h3>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <a
                  href="https://ariock06600.github.io/trivial-harc/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-amber-400 transition-colors"
                >
                  Trivial Harcèlement
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </a>
              </li>
              <li>
                <a
                  href="https://ariock06600.github.io/ldvelh-6eme-tome-1/#home"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-amber-400 transition-colors"
                >
                  LDVELH 6ème — Tome 1
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </a>
              </li>
              <li>
                <a
                  href="https://sites.google.com/view/groupebouclier/accueil"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-amber-400 transition-colors"
                >
                  Google Site d’origine
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Groupe Bouclier · Prévention du harcèlement scolaire</p>
          <p>Toutes les ressources pédagogiques sont reliées aux supports originaux.</p>
        </div>
      </div>
    </footer>
  );
}
