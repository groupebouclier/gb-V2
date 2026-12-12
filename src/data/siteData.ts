import heroLogoImg from '../assets/images/groupe_bouclier_logo_transparent.png';
import ambassadeursCardImg from '../assets/images/card_ambassadeurs_dark_1797083207314.jpg';
import seancesCardImg from '../assets/images/card_seances_dark_1797083207028.jpg';
import ldvelhCardImg from '../assets/images/card_ldvelh_dark_1797083206859.jpg';

export type PageRoute =
  | 'accueil'
  | 'ambassadeurs'
  | 'presentations'
  | 'ressources'
  | 'seances'
  | 'jeux';

export interface ResourceLink {
  label: string;
  href: string;
  kind?: 'doc' | 'slide' | 'sheet' | 'pdf' | 'video' | 'game' | 'interactive' | 'folder' | 'site';
  meta?: string;
}

export interface AmbassadorModule {
  id: string;
  number: string;
  title: string;
  description: string;
  slideUrl?: string;
  exercisesUrl?: string;
  extraLinks?: ResourceLink[];
}

export interface AmbassadorGame {
  id: string;
  title: string;
  theme: string;
  description: string;
  href: string;
  cycle: string;
}

export interface PresentationItem {
  id: string;
  number: string;
  title: string;
  category: 'MPP' | 'Parents & Loi' | '3PF';
  description: string;
  duration?: string;
  href: string;
}

export interface SessionItem {
  number: string;
  title: string;
  theme?: string;
  activity?: string;
  links: ResourceLink[];
}

export interface LevelData {
  id: string;
  name: string;
  shortName: string;
  cycle: 'Maternelle' | 'Élémentaire' | 'Collège';
  summary: string;
  introLinks?: ResourceLink[];
  externalModule?: {
    title: string;
    description: string;
    href: string;
    provider: string;
  };
  sessions: SessionItem[];
  comingSoon?: boolean;
}

export const SITE_IMAGES = {
  hero: heroLogoImg,
  ambassadeurs: ambassadeursCardImg,
  seances: seancesCardImg,
  ldvelh: ldvelhCardImg,
};

export const EXTERNAL_ORIGIN = 'https://sites.google.com/view/groupebouclier';

export const AMBASSADOR_PRIMARY_DOCS: ResourceLink[] = [
  {
    label: 'Élèves ambassadeurs primaire',
    href: 'https://docs.google.com/presentation/d/1aiqYaldigCw_82REYYzxTAkoNGEAJrfKbjEo4l4tfBU/present?slide=id.g3aca8bbeeae_0_63',
    kind: 'slide',
    meta: 'Présentation · Primaire',
  },
  {
    label: 'Élèves ambassadeurs collège',
    href: 'https://docs.google.com/presentation/d/1wwim1EhVJ1PbiS7jQLjeXAtLX88A56sGIlvRQz2FLfs/present?slide=id.g3c205915188_0_0',
    kind: 'slide',
    meta: 'Présentation · Collège',
  },
  {
    label: 'Un calendrier',
    href: 'https://docs.google.com/spreadsheets/d/12cZYZloPvomRQgiRq-DD2BJsFXGOJNFqJwUs8LqTuCY/edit?usp=sharing',
    kind: 'sheet',
    meta: 'Planification · Tableur',
  },
  {
    label: 'La fiche mission',
    href: 'https://docs.google.com/document/d/1AEoCO-PQ-3hCAXkQxo1rziQ5UEZcyhkSbbIuZjjMyEc/edit?usp=sharing',
    kind: 'doc',
    meta: 'Document · Organisation',
  },
  {
    label: 'La fiche élève',
    href: 'https://docs.google.com/document/d/1MV-ATjkU7s11rSHaC7ryo8eyCtNsGET1NrCZwgIUU7g/edit?usp=sharing',
    kind: 'doc',
    meta: 'Document · Élève',
  },
  {
    label: 'La charte',
    href: 'https://docs.google.com/document/d/1Apre1PqMkNHu5DxeyfRo7IFAOswJ0hDX9P71WT0qRJI/edit?usp=sharing',
    kind: 'doc',
    meta: 'Document · Engagement',
  },
  {
    label: 'Lettre pour les parents des délégués',
    href: 'https://docs.google.com/document/d/1fj5_hJotZfuUIs3tFuvXkpcmyUtpnsUZnynjIb_9Sj4/edit?usp=sharing',
    kind: 'doc',
    meta: 'Courrier · Parents délégués',
  },
  {
    label: 'Lettre pour les parents',
    href: 'https://docs.google.com/document/d/1K3G1a6nmOOOJm5N5YASoqNtbOtANI62htCzTt5Sv5fQ/edit?usp=sharing',
    kind: 'doc',
    meta: 'Courrier · Familles',
  },
];

export const AMBASSADOR_TRAINING: AmbassadorModule[] = [
  {
    id: 'role',
    number: '01',
    title: "Le rôle de l'ambassadeur",
    description:
      "Comprendre la mission, les limites de l'intervention par les pairs et quand relayer aux adultes référents.",
    slideUrl:
      'https://docs.google.com/presentation/d/1uVlnAA-imqepURapjGH5LTqvPR6xy76wi3YBC4YTYeI/present?slide=id.p1',
    exercisesUrl:
      'https://pierrearnaldi-ndt.github.io/Formation-ambassadeurs/introduction/',
  },
  {
    id: 'physique',
    number: '02',
    title: 'Le harcèlement physique',
    description:
      'Identifier les gestes répétés, les bousculades et les atteintes matérielles pour réagir rapidement.',
    slideUrl:
      'https://docs.google.com/presentation/d/1B-UlQlNh_tWKA5QjHsiVbRX52rpbjDSsFzpw344SRZ4/present?slide=id.p1',
    exercisesUrl:
      'https://pierrearnaldi-ndt.github.io/Formation-ambassadeurs/harcelement%20physique/',
  },
  {
    id: 'moral',
    number: '03',
    title: 'Le harcèlement moral',
    description:
      "Repérer l'exclusion, la mise à l'écart, les rumeurs silencieuses et l'isolement progressif d'un élève.",
    slideUrl:
      'https://docs.google.com/presentation/d/1Oo2yNwab_zCCVZEWmIjkiWA6OC8CmV7l/present?slide=id.p1',
    exercisesUrl:
      'https://pierrearnaldi-ndt.github.io/Formation-ambassadeurs/harcelement%20moral/',
  },
  {
    id: 'verbal',
    number: '04',
    title: 'Le harcèlement verbal',
    description:
      'Mesurer le poids des moqueries, surnoms blessants et insultes répétées dans la cour et en classe.',
    slideUrl:
      'https://docs.google.com/presentation/d/1PzcvEGNkJLk0DIEa8Z_fG8XzowqLwwviO9qcUlcmNyg/present?slide=id.p1',
    exercisesUrl:
      'https://pierrearnaldi-ndt.github.io/Formation-ambassadeurs/harc%C3%A8lement%20verbal/',
  },
  {
    id: 'cyber',
    number: '05',
    title: 'Cyberharcèlement',
    description:
      'Prévenir les dérives sur les messageries et réseaux sociaux, conserver les preuves et briser le silence.',
    slideUrl:
      'https://docs.google.com/presentation/d/1gpnfXt3Za69LfqaX05jRJbPp2AkygJyL0NPY7AnDHRo/present?slide=id.p1',
    exercisesUrl:
      'https://pierrearnaldi-ndt.github.io/Formation-ambassadeurs/cyberharcelement/',
  },
  {
    id: 'ecoute',
    number: '06',
    title: "L'écoute active",
    description:
      'Accueillir la parole sans jugement, reformuler avec justesse et sécuriser le camarade qui se confie.',
    slideUrl:
      'https://docs.google.com/presentation/d/1Y4yZp_o4WRXMncO75qTO0WB3QT8_Xok9RQbcMbGxE_8/present?slide=id.p1',
  },
  {
    id: 'cnv',
    number: '07',
    title: 'La communication non violente',
    description:
      'Observer sans juger, exprimer son ressenti, nommer un besoin et formuler une demande claire et apaisée.',
    slideUrl:
      'https://docs.google.com/presentation/d/1iY8sGtWU9BhtmrFWCgShHr3qtFIuySk3OmEC-JHgk_I/edit?slide=id.p1#slide=id.p1',
    exercisesUrl: 'https://pierrearnaldi-ndt.github.io/Formation-ambassadeurs/CNV/',
  },
];

export const AMBASSADOR_EXTRA_TOOLS: ResourceLink[] = [
  {
    label: 'Les 7 familles des ambassadeurs',
    href: 'https://drive.google.com/drive/folders/1ZJbL4pLXG5E5Bo7yGs6ffNWqStJgJDe3?usp=drive_link',
    kind: 'folder',
    meta: 'Dossier Google Drive · Jeu de cartes',
  },
  {
    label: 'Le jeu des ambassadeurs',
    href: 'https://latramprimaire-beep.github.io/test-ambassadeurs-01/',
    kind: 'game',
    meta: 'Activité interactive en ligne',
  },
];

export const AMBASSADOR_GAMES: AmbassadorGame[] = [
  {
    id: 'detective-physique',
    title: 'Détective physique',
    theme: 'Observation',
    cycle: 'Ambassadeurs',
    description:
      'Mener l’enquête pour distinguer une taquinerie isolée d’une situation de harcèlement physique répétée.',
    href: 'https://sites.google.com/view/groupebouclier/les-%C3%A9l%C3%A8ves-ambassadeurs/les-jeux/d%C3%A9tective-physique',
  },
  {
    id: 'le-poids-des-mots',
    title: 'Le poids des mots',
    theme: 'Empathie',
    cycle: 'Ambassadeurs',
    description:
      'Évaluer l’impact émotionnel des paroles et s’entraîner à reformuler des échanges respectueux.',
    href: 'https://sites.google.com/view/groupebouclier/les-%C3%A9l%C3%A8ves-ambassadeurs/les-jeux/le-poids-des-mots',
  },
  {
    id: 'la-couleur-du-respect',
    title: 'La couleur du respect',
    theme: 'Inclusion',
    cycle: 'Ambassadeurs',
    description:
      'Valoriser les différences et construire des réflexes d’entraide au sein du groupe classe.',
    href: 'https://sites.google.com/view/groupebouclier/les-%C3%A9l%C3%A8ves-ambassadeurs/les-jeux/la-couleur-du-respect',
  },
  {
    id: 'tous-capables',
    title: 'Tous capables',
    theme: 'Coopération',
    cycle: 'Ambassadeurs',
    description:
      'Défis collectifs pour renforcer la confiance mutuelle et la capacité à agir ensemble.',
    href: 'https://sites.google.com/view/groupebouclier/les-%C3%A9l%C3%A8ves-ambassadeurs/les-jeux/tous-capables',
  },
  {
    id: 'mission-sentinelle',
    title: 'Mission sentinelle',
    theme: 'Vigilance',
    cycle: 'Ambassadeurs',
    description:
      'S’exercer à repérer les signaux faibles dans l’établissement et alerter l’équipe référente.',
    href: 'https://sites.google.com/view/groupebouclier/les-%C3%A9l%C3%A8ves-ambassadeurs/les-jeux/mission-sentinelle',
  },
];

export const PRESENTATIONS: PresentationItem[] = [
  {
    id: 'mpp-01',
    number: '01',
    title: 'MPP — Formation 01',
    category: 'MPP',
    description:
      'Premier volet de formation à la Méthode de la Préoccupation Partagée : cadre théorique, principes et posture.',
    href: 'https://docs.google.com/presentation/d/1rbWrBY7mXgn9r4uOBMN_VgXNhAtioFte1bADAuwVnzs/present',
  },
  {
    id: 'mpp-02',
    number: '02',
    title: 'MPP — Formation 02',
    category: 'MPP',
    description:
      'Approfondissement de la conduite des entretiens individuels auprès de la cible et des intimidateurs présumés.',
    href: 'https://docs.google.com/presentation/d/106IGBfwQlGPtVb3rNs1o0oj4OHhpawYr4-YchXRCabI/present',
  },
  {
    id: 'mpp-03',
    number: '03',
    title: 'MPP — Formation 03',
    category: 'MPP',
    description:
      'Troisième module : suivi dans la durée, coordination d’équipe et évaluation de la résolution de la situation.',
    href: 'https://docs.google.com/presentation/d/1bKrhs_up2EuLfYp-dvbV-vSaPIYbcI9sZWlrOrKO5ko/present?slide=id.g3abcd620dfa_0_16',
  },
  {
    id: 'mpp-20mn',
    number: '04',
    title: 'MPP en 20 minutes',
    category: 'MPP',
    description:
      'Format synthétique pour présenter rapidement la méthode en réunion d’équipe ou conseil pédagogique.',
    duration: '20 min',
    href: 'https://docs.google.com/presentation/d/19hAA8-t084s2cknsQe5Z6yqNEc_HSVnPeHPzKKF16p4/edit?usp=sharing',
  },
  {
    id: 'signaux-faibles',
    number: '05',
    title: 'Grille de signaux faibles',
    category: 'MPP',
    description:
      'Support de repérage précoce des changements de comportement, d’isolement et des dynamiques de groupe.',
    href: 'https://docs.google.com/presentation/d/1l7I3QfjUVqZYpmraNdZQcQKDF1_yERZqUDfW_rxFq1w/present',
  },
  {
    id: 'parents',
    number: '06',
    title: 'Présentation pour les parents',
    category: 'Parents & Loi',
    description:
      'Diaporama de sensibilisation destiné aux familles pour comprendre le phénomène et dialoguer avec l’école.',
    href: 'https://docs.google.com/presentation/d/1FWeyIaQNhjqN29Joon28US8TOurAamyFoEMQAN1tznQ/present?slide=id.g3ac91d4ddab_0_5',
  },
  {
    id: 'mpp-role-parents',
    number: '07',
    title: 'MPP : le rôle des parents',
    category: 'Parents & Loi',
    description:
      'Expliquer comment accompagner sereinement les familles dans le respect du protocole de préoccupation partagée.',
    href: 'https://docs.google.com/presentation/d/1jn_cfWYefw0T8hQ_vLDCPepaj-f9Ed1B2QMFpBXrW6k/present?slide=id.g3c898555247_0_0',
  },
  {
    id: 'mpp-loi',
    number: '08',
    title: "MPP et l'éducation à la loi",
    category: 'Parents & Loi',
    description:
      'Mettre en perspective la prévention éducative, le cadre légal scolaire et la responsabilisation des élèves.',
    href: 'https://docs.google.com/presentation/d/1978rxzy15FilhktzufVxPIGwUSYSpgiF98HHqh7jAOo/present?slide=id.g3c89d320122_0_0',
  },
  {
    id: '3pf',
    number: '09',
    title: 'Présentation 3PF',
    category: '3PF',
    description:
      'Support de présentation dédié au dispositif de protection des mineurs et à la bientraitance éducative.',
    href: 'https://docs.google.com/presentation/d/1Qv2KEqFZgzoNdDaLJlt9_p4sTEtnnBevJ0E50rtULuQ/present',
  },
];

export const MPP_RESOURCES: ResourceLink[] = [
  {
    label: 'Fiche Alerte intimidation',
    href: 'https://docs.google.com/spreadsheets/d/1S1ZH7bkKHkVg812jm0dNRMA9CDgXtkwOIdtrQ2lcwE8/edit?gid=736447114#gid=736447114',
    kind: 'sheet',
    meta: 'Google Sheets · Suivi des alertes',
  },
  {
    label: 'Document de référence MPP',
    href: 'https://drive.google.com/file/d/1w9GUeioivm8j1JIghaM91Cb9jlrJScMA/preview',
    kind: 'pdf',
    meta: 'Google Drive · Aperçu PDF',
  },
];

export const MPP_EXERCISES: ResourceLink[] = [
  {
    label: 'Entretien intimidateur — Alex',
    href: 'https://sites.google.com/view/groupebouclier/les-ressources/mpp/exercices/entretient-alex',
    kind: 'interactive',
    meta: 'Mise en situation guidée',
  },
  {
    label: 'Entretiens intimidateur',
    href: 'https://effulgent-griffin-16235a.netlify.app/',
    kind: 'game',
    meta: 'Simulateur interactif',
  },
  {
    label: 'Entretiens cible',
    href: 'https://preeminent-baklava-99fa0a.netlify.app/',
    kind: 'game',
    meta: 'Simulateur interactif',
  },
  {
    label: 'Entretiens cible 1',
    href: 'https://unrivaled-strudel-784e37.netlify.app/',
    kind: 'game',
    meta: 'Simulateur interactif',
  },
];

export const THREE_PF_DOCS: ResourceLink[] = [
  {
    label: 'Procédures en matière de protection des mineurs',
    href: 'https://drive.google.com/file/d/12JfJOcX-rjg_zDP7moV-CBcGvP505RoX/view?usp=drive_link',
    kind: 'pdf',
    meta: '20 pages · PDF',
  },
  {
    label: 'De la lutte contre la maltraitance à la bientraitance éducative',
    href: 'https://drive.google.com/file/d/13hhaiBgRYVdMjwXvPiq_KIzH2xdiMoDo/view?usp=drive_link',
    kind: 'pdf',
    meta: '40 pages · PDF',
  },
  {
    label: "Être à l'écoute : créer des dispositifs d'écoute",
    href: 'https://drive.google.com/file/d/1wkNA5S9kG6GT-7Wpacbtq4ztqwb-FOPD/view?usp=drive_link',
    kind: 'pdf',
    meta: '4 pages · PDF',
  },
  {
    label: 'Secret professionnel, discrétion professionnelle, devoir de réserve, confidentialité',
    href: 'https://drive.google.com/file/d/1e9K9mqOb6_NR1cPIixwLfKOwC2h2YTrm/view?usp=drive_link',
    kind: 'pdf',
    meta: '4 pages · PDF',
  },
  {
    label: "Recueillir la parole de l'enfant témoin ou victime",
    href: 'https://drive.google.com/file/d/11gEdP3K3ZKmPTWAc-BQPFLvKNvHA1C2L/view?usp=drive_link',
    kind: 'pdf',
    meta: '4 pages · PDF',
  },
];

export const THREE_PF_VIDEOS: ResourceLink[] = [
  {
    label: 'Webinaire n°36 — Protection des mineurs. Quel engagement des parents ? À quelle place ?',
    href: 'https://www.youtube.com/watch?v=7t-rZabd5BM&t=48s&ab_channel=Enseignementcatholique',
    kind: 'video',
    meta: '1h10 · Enseignement catholique',
  },
  {
    label: "Webinaire n°43 — L'établissement scolaire, un acteur majeur dans la protection des mineurs",
    href: 'https://www.youtube.com/watch?v=IwVSulMofgY&t=66s&ab_channel=Enseignementcatholique',
    kind: 'video',
    meta: '45 min · Enseignement catholique',
  },
  {
    label: 'Vidéo complémentaire 3PF',
    href: 'https://www.youtube.com/watch?v=NPUENGIQQpc',
    kind: 'video',
    meta: 'YouTube · Ressource vidéo',
  },
];

export const LEVELS_DATA: LevelData[] = [
  {
    id: 'ps',
    name: 'Petite section',
    shortName: 'PS',
    cycle: 'Maternelle',
    summary: '10 séances pour découvrir les émotions, le respect de sa bulle et la gentillesse.',
    sessions: [
      {
        number: '01',
        title: 'Les émotions, ça se voit !',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1jX9C-q7v3wxTSag79jqpZfCUpABohRDDfK_G86cj3q0/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1FqwzyfHAfwoFUiFk37ZSjmok7rPIUKQEqDLmg1QjDGA/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '02',
        title: 'Quand je suis content(e)',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1jd0Qd2xy69kv9rqpfhteQo976saxEu5nhER7FArP4y8/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1FjGDtckX53qPMv63MNKpna1_ZfW2_nobHOlEnRecKTk/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '03',
        title: 'Quand je suis triste ou pas content(e)...',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1EbMnOZqipWNobbhnyr06RmW4USgVtLr0RnhoU79gkFM/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1q2lT67xUjYdQhBZErSX_itKiFc0-UV4VDVT1Z80NyWU/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '04',
        title: 'Ma bulle et la bulle des autres',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1jNYaUI2e66kEOEyh4T_j8UTPXsh8nIp404TlqX5GhaQ/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/15kpTKjtLfHHyG3ZXjtSWmOYdbvdlQTAqhGLZ-lT-tHA/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '05',
        title: 'Les mots magiques',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/16aiy7kAeEgU4sMkoJj24kP7pD6Cb-AgWMW-BxG8kNvY/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1CA9kDI2WNfeiD2CCcNo7_bPb75wmSnqOcPtnkxLkMOQ/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '06',
        title: "Dire « NON » et l'écouter",
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1XpIXpMgj8ZG326Gc6enb2ipoheu9S5V38Fc7ZHKeJ0U/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/15VOTrvfxtsNMAhg2uc5Jqc3Kixq1E0_B7K9V51TH4cg/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '07',
        title: 'La force des mots',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1eVEvkMAHNjRoXvk-um3D3OaSMXedlSIBKsQmRwX9BtY/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/13NI4x8c1--irb25o3udJeME_lrlNImZlQBjpAwO1CWI/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '08',
        title: "L'aide des grands",
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1LFqkiL1jtVflfh1f9xEImDG4bzy2ba71xzIWux9HquM/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1pK8m_lFsAbsGOWTH-XyltB0qA9rKkZ4eT_EX-91Tbw4/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '09',
        title: 'Tous différents, tous uniques !',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1v2r4iErkBX7RK9hA4uOuGcPuIWS4K9AGQayIDJvC_NI/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1HT759B_-c4z8m1-Pbi8v0I9D7UCCXoUEJPFtHI3kM9Y/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '10',
        title: 'La gentillesse, ça se partage',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/11kK8JaYYIDUll_O0LsbRVD2risKnZSJq6gBQfUF8X_A/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1l2CN4HomCi79McetdMZd--vKp46-bQczdxHyQ2v4aRY/present?slide=id.p1', kind: 'slide' },
        ],
      },
    ],
  },
  {
    id: 'ms',
    name: 'Moyenne section',
    shortName: 'MS',
    cycle: 'Maternelle',
    summary: '10 séances autour des limites corporelles, des mots bâtisseurs et du contrat de gentillesse.',
    sessions: [
      {
        number: '01',
        title: 'Mes émotions, grandes et petites',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1KRXlEE_0XlYtDWH6TD-XBIzSUKeG_3p_u1VN4KC58M4/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1oqicACX0AMpaGzBHa-C4h5uFWRYLDsNydzQVx6XEz9I/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '02',
        title: 'Nos mots et nos gestes bâtisseurs (ou destructeurs)',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1HohjX4Feyoi3rjkyFKT2BXBu8kFvBbu-aYaIv70MvAU/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1IfIT1ccTDnyGNvsq9EmOxGb62mBxXHwBAopN2dP9JGE/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '03',
        title: 'Mon corps, mes limites, ton corps, tes limites',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1MntwXBhTwbRS9qUCtlUf7ZJFgWgHmZ94w-ZP0TVcr8Q/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1tTmimWEQ_G_Hw8JdZQrpvYMrGZSKmrunJFQKBPcq2SE/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '04',
        title: 'La boîte à outils des bons amis',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/19os7ZZJQDSOSp6-GyhLd8Wx4RVg9Zts-bRDbpq-n5Nw/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1HCHoljgdEP9YPZb92L7c93zo4r1VYDQrvGNk_UqAb2Q/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '05',
        title: 'Notre contrat de la gentillesse',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1dUFf8S9edaGEdPsftp-oWU2fWjnrSNSOxoOOeW67tCA/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1n2yf7cDA9OPX6cEiorsMRHUkvx9hKH2trBXaY6WA82s/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '06',
        title: 'Comment aider un copain triste ou en colère ?',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/17XU_V5bOsLYnz2FpIFflKBWA2m6BOllf0JD0qokXqio/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/16Eu0PNDfSLkq0gNVHCyVi-YMEN5J8jasb8VJZGzW-VU/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '07',
        title: 'Les grands sont là pour moi',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1K2rYiD2OL1NRlYH3ieKk28JgvpyO1Rsqja_Darnu6mA/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/14tIADk4DuqyUagLQBvSOh98yQohfTkeTfrCGn9IOx9A/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '08',
        title: 'Notre classe, une équipe de gentillesse !',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1yWFhqXGBfWzYfd2JURcfeh_utIQ0ErIM4TF8lVudF5Y/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1Ycacjk6XffxmthJod5gLqlIn9UlMR2cHaaIBydBF2uk/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '09',
        title: 'On est tous uniques et merveilleux !',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1ShiNLCZNtioTQlo54PCool6bMVnCFBkDDnrLEMKePSc/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1i4GoJTCWoEUy-5FQqA4Pl6vtAYuKCtQUnopBWDKdVfw/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '10',
        title: 'Ma valise de super-pouvoirs de bienveillance',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1yf92IJbB2hUCrhwqHUP5MHfvgBUGP5kwBxXTqnFa_x8/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/17F-XtR7x0CeNEfOnuIUs_bwoBcrXPpE68ObaaZgpw_U/present?slide=id.p1', kind: 'slide' },
        ],
      },
    ],
  },
  {
    id: 'gs',
    name: 'Grande section',
    shortName: 'GS',
    cycle: 'Maternelle',
    summary: '10 séances pour gérer ses émotions, résoudre les conflits et cultiver la bienveillance.',
    sessions: [
      {
        number: '01',
        title: 'Mes émotions, je les gère',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1l60jMAchffYf0g_eHVEgY_HgIWuwZ_Y_tGbvxJT02Vo/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1YHpqTk08uHkhKVXcHpdZiIMSKVAjajZ3zH2oaPBeSDw/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '02',
        title: "L'effet domino : mes actions et leurs conséquences",
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1aHjitazjqBf2375-amc48zcspA5ODSETwd0Q0i-wIng/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/15HwpnALg3Fbn3orNAX8VwTsm33GhJYHDQBv4u8lN70A/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '03',
        title: 'La boîte à outils des bons amis : résoudre les petits conflits',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1xe_VLWd0Fv5-R04eUnHki5Nc7iWD8_KVMQ6C_0VjDrA/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/13b0jT5C8q-ZBBoTrNwddzsXQfG1tfuOTu-iuEFgsWEc/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '04',
        title: "L'affirmation de soi : ma voix, ma force",
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1RAGcvSZjPQGgr_oI1KLPMaxsaqfHpIBLNucOW0WsJic/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1SpPO4jPlOTcuF5Txf78WxIkFzavS9HbyakKXohRc7-8/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '05',
        title: 'Nos différences, notre super-classe !',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1QdrgQHJFtdHjVwpf8Biw_C8R0XPaIJiVz0N_9eYxY80/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1Miqbcw_5GF9DjQkbbFYE5QQh2sqjQeDMnSdq6gDuASI/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '06',
        title: "J'aide mon copain, je suis un super-héros !",
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1uKOAmGYWFGRTyHBWR0jFRc4zii9CWgmJ-GXWSGE568w/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1cW2e4sC-Xpv5-qUXgBIYq6bYt2UpljZ4Gu53tm8UgwU/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '07',
        title: 'Les adultes, mes piliers de confiance',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1LIj8gHjxuwA-mVy5XGOjpvuNgq6zG-cRwe0FIFq-uVE/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1eG8lMIbWpJC_LmsKW80YdH-Z0ONF3d_gneF49SyufC4/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '08',
        title: 'Notre classe, notre équipe : tous responsables !',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1OybV0RUr5mWvJctY2t0mZnadUii_kD930GuBbEql1U/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1slzZkIgGjwjNV9NiBN9pFoRbhrAizTuU3BUI1KUdK8k/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '09',
        title: 'La persévérance de la bienveillance',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1ETjQj3jDE-Eb_sVvKsbhjMmt7Dnn6ZVv_xc8m2wap8Q/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1fhHUEf9RyQio7J4RcmbAyn66d3TZLQqmFkwfeJU6hIQ/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '10',
        title: 'Notre classe, un lieu où la bienveillance est un trésor !',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1K0t6cr7jMDVFAR1SNWZwitYmg3aRdl6tOzFYDgY4920/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1kXMJN5it95Nn3gfQ1xTqk2GL7anF0ERVFgnVpdn8en4/present?slide=id.p1', kind: 'slide' },
        ],
      },
    ],
  },
  {
    id: 'cp',
    name: 'CP',
    shortName: 'CP',
    cycle: 'Élémentaire',
    summary: '10 séances complètes avec thèmes, activités manuelles, fiches et diaporamas.',
    sessions: [
      {
        number: '01',
        title: 'Introduction au respect',
        theme: "Qu'est-ce que le respect ? Discussion sur le respect envers soi-même et les autres.",
        activity: "Création d'un dessin représentant le respect.",
        links: [
          { label: 'Séance 1', href: 'https://docs.google.com/document/d/1ni9aBgw6RE-b010VXBbx60twQTWYrkC2WWfbWy0ArTY/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1moLX0ZS6avAUmAY-URQwbLWSqtVRbT3oxj-39JYIehM/present?slide=id.g3b05d47b264_0_0', kind: 'slide' },
        ],
      },
      {
        number: '02',
        title: "L'importance des mots",
        theme: "Les mots peuvent blesser ou guérir. Apprendre l'impact des mots et choisir des paroles gentilles.",
        activity: "Création d'un « arbre des mots gentils » avec des feuilles positives.",
        links: [
          { label: 'Séance 2', href: 'https://docs.google.com/document/d/1PQQ1OupHvb-DW1YlldBqkmkscPHcfJt25aB52pl2DpM/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1LCv1pRvwRdiDFvzbeMVuYNogbPPgcVUAauc2zWtukQs/present?slide=id.g3b0996922b3_0_0', kind: 'slide' },
        ],
      },
      {
        number: '03',
        title: 'Différences et similitudes',
        theme: "Acceptation des différences et importance de la diversité.",
        activity: 'Création de marionnettes représentant des personnages différents.',
        links: [
          { label: 'Séance 3', href: 'https://docs.google.com/document/d/1x4MKSrbmf6MN6zlWJy50BV1p3IZEWUdMmFD0s8sxN_c/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1IIJOzYExP0JEecWXAbki8cq71_-8DXfLVzlGoCOJ2TI/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '04',
        title: 'Les émotions',
        theme: 'Comprendre, identifier et exprimer ses émotions.',
        activity: 'Création de masques expressifs représentant différentes émotions.',
        links: [
          { label: 'Séance 4', href: 'https://docs.google.com/document/d/1OTS5YlMYbqueA_963Y8W7CAbiByCafQo0RBl7hw-3bs/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1DFTL4BRD_1IBakY3fTKFQebK_2lA2H_sOuoUf-r95ds/present?slide=id.g3b4de976eac_0_0', kind: 'slide' },
        ],
      },
      {
        number: '05',
        title: 'Le pouvoir des témoins',
        theme: 'Être un ami courageux et comprendre comment les témoins peuvent aider.',
        activity: "Création de « cartes d'amitié » pour encourager la gentillesse.",
        links: [
          { label: 'Séance 5', href: 'https://docs.google.com/document/d/1N5JPV5kn8WqANa6sJ8OSzsPfZuBa8_QzlxlS_T4wEqk/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/10Pnc-ifit2-zh82jZhfCCZ8kbVvyQ4oXP36i8fdgFEw/present?slide=id.g3b4e0b8902c_0_0', kind: 'slide' },
        ],
      },
      {
        number: '06',
        title: 'Jeux coopératifs',
        theme: "Travailler ensemble pour renforcer le travail d'équipe.",
        activity: 'Jeux de groupe encourageant la coopération.',
        links: [
          { label: 'Séance 6', href: 'https://docs.google.com/document/d/1kV7AQqOrpcAIvKryzd_AR74-MSpPPnvEaPicEk8jJaQ/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1M6JUYWEOkXPhFrrAg2aLRcFRmiAflRVwsxShZDgJN80/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '07',
        title: 'La communication respectueuse',
        theme: "Discussion sur l'importance de parler gentiment.",
        activity: 'Création d’une « Boîte à Mots Doux ».',
        links: [
          { label: 'Séance 7', href: 'https://docs.google.com/document/d/1cFqT1rNkFdTmvAuRx3Zd0krrWBs8NWVuIDKxuolYwig/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1ZP1CbB3CJhafh0napqPjtemAvZT3O8TJ-F_S4QmuVNo/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '08',
        title: 'La force du pardon',
        theme: "Apprendre à pardonner pour guérir et apaiser les relations.",
        activity: 'Création de cartes de pardon avec des messages positifs.',
        links: [
          { label: 'Séance 8', href: 'https://docs.google.com/document/d/1a9oT9aV93E8ouD8jNTn614_y6MEMkFvxG9Ows7EhGr4/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1NLmBDpTa1rjaaB1HheBTQWZcZhrxJWPdxwSHpv9p_Wk/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '09',
        title: 'Le harcèlement et la différence',
        theme: "Comprendre les conséquences du harcèlement et la nécessité d'intervenir.",
        activity: "Création d'une affiche contre le harcèlement.",
        links: [
          { label: 'Séance 9', href: 'https://docs.google.com/document/d/1s7nhFR1mdiwQ0GO_l3E3wuuuYwMMInut3wTu1ruuDCQ/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1-E9P6EsL3B-f-MT4jpkuQynHkIlS5bTDpnZadiDHGmU/present?slide=id.p1', kind: 'slide' },
        ],
      },
      {
        number: '10',
        title: 'La charte du respect',
        theme: "Synthèse des thèmes abordés et élaboration d'une charte collective.",
        activity: 'Décoration et affichage de la charte dans la classe.',
        links: [
          { label: 'Séance 10', href: 'https://docs.google.com/document/d/1YtYuL5Y2YN3rSYwKtXyobftteHQja8KfQIBtjsN6VuM/edit?usp=sharing', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/196J1Ha8kgl0YLWn7XODPalflv7vRDykl5Wko0-v7qrM/present?slide=id.p1', kind: 'slide' },
        ],
      },
    ],
  },
  {
    id: 'ce1',
    name: 'CE1',
    shortName: 'CE1',
    cycle: 'Élémentaire',
    summary: 'Module interactif Genially consacré à l’empathie en CE1.',
    externalModule: {
      title: 'Empathie CE1 — Parcours interactif',
      description:
        'Un support interactif Genially clé en main pour travailler l’empathie, la reconnaissance des émotions et la bienveillance avec les élèves de CE1.',
      href: 'https://view.genially.com/677ebc33aa8d723d56cb1609/interactive-content-empathie-ce1',
      provider: 'Genially',
    },
    sessions: [],
  },
  {
    id: 'ce2',
    name: 'CE2',
    shortName: 'CE2',
    cycle: 'Élémentaire',
    summary: '10 séances clés en main accompagnées de la fiche pédagogique générale.',
    introLinks: [
      {
        label: 'La fiche pédagogique',
        href: 'https://docs.google.com/document/d/1LIh98CBVyA01OewP_-qnAfBXqIdBeS2pCT5P_Ru9Pvk/edit?usp=sharing',
        kind: 'doc',
        meta: 'Guide global CE2',
      },
    ],
    sessions: [
      {
        number: '01',
        title: 'Introduction au harcèlement',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1o6V34-k7ZIAsnSETZlgI2ANv9pj9wQvM/edit?usp=drive_link&ouid=109783224334942759807&rtpof=true&sd=true', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1tFNtUKLlKyiui6Ltdv57KDfIR_CyNO5cnZ5yake0etk/edit?usp=sharing', kind: 'slide' },
        ],
      },
      {
        number: '02',
        title: 'Conséquences du harcèlement',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1rKtAaAQIan29w9OpkiDj_G7INqxguYyq/edit?usp=drive_link&ouid=109783224334942759807&rtpof=true&sd=true', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1pj6hbtU8PuQyBfA3eImAJXrrCv-9SgiqzrZfnqA2Ltk/edit?usp=sharing', kind: 'slide' },
        ],
      },
      {
        number: '03',
        title: 'Empathie et compassion',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1fGU4c82O-YFuXEQ_ndm0hRECdjE5UWGT/edit?usp=drive_link&ouid=109783224334942759807&rtpof=true&sd=true', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1Kq5e3bh9Vw_23dAUBdvDdl_ydWR32DKmjSrLgVgYmpU/edit?usp=sharing', kind: 'slide' },
        ],
      },
      {
        number: '04',
        title: 'Les témoins',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1v2z8j-sf4C_4uLqZNh7ivO8IGtFmeFkJ/edit?usp=drive_link&ouid=109783224334942759807&rtpof=true&sd=true', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1NFn9gXdznJ4MIv6VghFufVlLVYzjrv3FVi5ufYteJTQ/edit?usp=sharing', kind: 'slide' },
        ],
      },
      {
        number: '05',
        title: "Importance de l'entraide",
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1Hpf1EgRmDiL-68KLFKTBR_d9y5fnHe7c/edit?usp=drive_link&ouid=109783224334942759807&rtpof=true&sd=true', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1W7xVCbJQsfMOHI1OQv86J1C2R2jXzJ0NzSBlV3-KR7w/edit?usp=sharing', kind: 'slide' },
        ],
      },
      {
        number: '06',
        title: 'Les signes du harcèlement',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1T19k4FL0B_WQi1IOJtwl7pUpr1pXOjRM/edit?usp=drive_link&ouid=109783224334942759807&rtpof=true&sd=true', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1RNGGqH6FMU2q6l1NhpghQ2EHI4SKRa7k8ODriXiggvI/edit?usp=sharing', kind: 'slide' },
        ],
      },
      {
        number: '07',
        title: "Rôle de l'école",
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1QQnAWWLGh2RZBVrJ-iKnZS66nqTirzxo/edit?usp=drive_link&ouid=109783224334942759807&rtpof=true&sd=true', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/19r-_k279eocZehR4mVSnFGJCIm1P_mUieXxAYLEzaYk/edit?usp=sharing', kind: 'slide' },
        ],
      },
      {
        number: '08',
        title: 'Impact positif',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1nfi1DdzOGqdnR6Y6TNUpA48oKvxRUZU0/edit?usp=drive_link&ouid=109783224334942759807&rtpof=true&sd=true', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1cpCLSpsWm0dELLQJVCJ6nX7ORB-Vy8wBIebB3mpfXjw/edit?usp=sharing', kind: 'slide' },
        ],
      },
      {
        number: '09',
        title: 'Engagement à lutter contre le harcèlement',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1XjdlphVYTIS637JQlRvSU4nALwqiF9Ui/edit?usp=drive_link&ouid=109783224334942759807&rtpof=true&sd=true', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1G-700K0g4E4LyE_bxuTmJdi5p8J800gidGXKOZvMYQg/edit?usp=sharing', kind: 'slide' },
        ],
      },
      {
        number: '10',
        title: 'Exercices de réaction positifs',
        links: [
          { label: 'Fiche séance', href: 'https://docs.google.com/document/d/1I9S4XiejwoCrmukr6aOXbEVPi_-Y3ejg/edit?usp=drive_link&ouid=109783224334942759807&rtpof=true&sd=true', kind: 'doc' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1u37CHWsrGpHXqNmJ8NbR7JMX0-A3i5lWWM-bNeQBlnU/edit?usp=sharing', kind: 'slide' },
        ],
      },
    ],
  },
  {
    id: 'cm1',
    name: 'CM1',
    shortName: 'CM1',
    cycle: 'Élémentaire',
    summary: '10 séances progressives avec vidéo d’introduction, slides, fiches élève et fiches pédagogiques.',
    sessions: [
      {
        number: '01',
        title: 'Définir le harcèlement',
        links: [
          { label: 'La vidéo', href: 'https://youtu.be/5dp1m6PtqA0', kind: 'video' },
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/18J3AFduOOVmTyFdFfbM0AXBUZ7iyN32wuNmAH3FtZcM/present?slide=id.p1', kind: 'slide' },
          { label: 'Fiche élève', href: 'https://docs.google.com/document/d/1QRuPwFPFRfWXchB1IvyDcX2OPAABmUMZaniOuXrksMI/edit?usp=drive_link', kind: 'doc' },
          { label: 'Fiche péda', href: 'https://docs.google.com/document/d/1xgTc7sZWi-DYZhNn8Igs9PaGl4OHF0aMTAvtQ5538bs/edit?usp=drive_link', kind: 'doc' },
        ],
      },
      {
        number: '02',
        title: 'Les émotions',
        links: [
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1g3Itb9zzIjjQ4z4vCKbMSV5z5xbZ4Dka/present?slide=id.p1', kind: 'slide' },
          { label: 'Fiche élève', href: 'https://docs.google.com/document/d/1k_TNafa06Wn4BAJvYBiqi2nQHSIx-X6iTKqOgS6TWUw/edit?usp=drive_link', kind: 'doc' },
          { label: 'Fiche péda', href: 'https://docs.google.com/document/d/1_K_2NJ6duc8R2PCyAg6r6BePUP0lwXe3uhTXuKhtEBU/edit?usp=drive_link', kind: 'doc' },
        ],
      },
      {
        number: '03',
        title: 'Le pouvoir du témoin',
        links: [
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1_o1mULEPSH2SM7Zed3w46ZtL79wi8RTn5uair24C-JU/present?slide=id.p1', kind: 'slide' },
          { label: 'Fiche élève', href: 'https://docs.google.com/document/d/1IQ7OWvJXLKEtDnkQ_2m_5reqsdEBcuAvo-e2JF028MY/edit?usp=drive_link', kind: 'doc' },
          { label: 'Fiche péda', href: 'https://docs.google.com/document/d/1iw0XMS4O0_i3sA1iz2xOZ4DDlevFEGWrsW_ePOcGug4/edit?usp=drive_link', kind: 'doc' },
        ],
      },
      {
        number: '04',
        title: 'Les signes qui alertent',
        links: [
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1ZiQqtojuPi52Wn1tdP2R40dBNcjBqJw9uhJc6K61tNs/present?slide=id.p1', kind: 'slide' },
          { label: 'Fiche élève', href: 'https://docs.google.com/document/d/1G5dj_T0bqTq_jF86Pp_msuCdSv4-BbfEe6aReXLy_XA/edit?usp=drive_link', kind: 'doc' },
          { label: 'Fiche péda', href: 'https://docs.google.com/document/d/1zmTflFvE0UgWRMVild9ZBNeKLB459Tq-cZCyzHjrM7E/edit?usp=drive_link', kind: 'doc' },
        ],
      },
      {
        number: '05',
        title: 'Première étape : parler !',
        links: [
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1d9tjCUEI_HYE5F2BER1d_zCRwW-dA3QjgV_oTxLNOKo/present?slide=id.p1', kind: 'slide' },
          { label: 'Fiche élève', href: 'https://docs.google.com/document/d/12mpBkp1iSA_DxJZmEvZLiPJq7ABAi10X2N5RNc84IB0/edit?usp=drive_link', kind: 'doc' },
          { label: 'Fiche péda', href: 'https://docs.google.com/document/d/1QIR5EdCANo0rBvKfjtQIbWaF6zdrYqKfXqj1vXZb1EU/edit?usp=drive_link', kind: 'doc' },
        ],
      },
      {
        number: '06',
        title: 'Comment parler ? Le message clair',
        links: [
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1WpDcCBPZJUcVQmVxIm6iDxjt5Uv9FzPwLLzu_GP1M18/present?slide=id.p1', kind: 'slide' },
          { label: 'Fiche élève', href: 'https://docs.google.com/document/d/1jsxcHfrKg1hV477RILI6wTvpAuVOEXGmh7w0aNN-6UQ/edit?usp=drive_link', kind: 'doc' },
          { label: 'Fiche péda', href: 'https://docs.google.com/document/d/1A43rBXGS9ilsExxur0tM-Bz4gfYm8M4T_T9GVVrSdzk/edit?usp=drive_link', kind: 'doc' },
        ],
      },
      {
        number: '07',
        title: 'Agir directement (en sécurité)',
        links: [
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1MFXtE8bKHugmkIWT7iURWsxW0LYxHyo2/present?slide=id.p1', kind: 'slide' },
          { label: 'Fiche élève', href: 'https://docs.google.com/document/d/1pHbXDmvui-BmaSjVMEyiyo9zspBqZxeWqiZy-lc6UfQ/edit?usp=drive_link', kind: 'doc' },
          { label: 'Fiche péda', href: 'https://docs.google.com/document/d/1SvVF4eiSI_-pLuWJotCx1GrIShw7dB9tA5DvTvWCxXQ/edit?usp=drive_link', kind: 'doc' },
        ],
      },
      {
        number: '08',
        title: "Demander de l'aide pour soi",
        links: [
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1wHu4YpcQ85Q8CjvXYMTrqEyjNiIFE939XA8UvCoQHA4/present?slide=id.p1', kind: 'slide' },
          { label: 'Fiche élève', href: 'https://docs.google.com/document/d/1yQ_7WlgoPgrBxhgytxECo91XzjA-ON6CyLFCEWkSlKI/edit?usp=drive_link', kind: 'doc' },
          { label: 'Fiche péda', href: 'https://docs.google.com/document/d/1ymGvLjLWw6d09YBm3E3Q-mDV4SBc9Sd86Pez8b5AETg/edit?usp=drive_link', kind: 'doc' },
        ],
      },
      {
        number: '09',
        title: 'Bâtir une communauté bienveillante',
        links: [
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1UttPxOPIYfihRn-JEg7T_GrussaF575r/present?slide=id.p1', kind: 'slide' },
          { label: 'Fiche élève', href: 'https://docs.google.com/document/d/1xjYQsVKPHJSmgfED57dSUpzQxpeCnrRWAtNz5aitcTc/edit?usp=drive_link', kind: 'doc' },
          { label: 'Fiche péda', href: 'https://docs.google.com/document/d/14p_qZCJLAfUOKf_4JxgYAPBx4J1K84kj5hXyjL8jpAI/edit?usp=drive_link', kind: 'doc' },
        ],
      },
      {
        number: '10',
        title: 'Mon engagement contre le harcèlement',
        links: [
          { label: 'Le slide', href: 'https://docs.google.com/presentation/d/1rBPIqajqNVn0Wd6JyDEzCKcpeTIYqe_Q/present?slide=id.p1', kind: 'slide' },
          { label: 'Fiche élève', href: 'https://docs.google.com/document/d/1zQqEAHXj20nkg-iRT8XrNfPbmrpQ_lkN3LC95vW3QVc/edit?usp=drive_link', kind: 'doc' },
          { label: 'Fiche péda', href: 'https://docs.google.com/document/d/1_FfrjbN28E_FUr0fU4y8ssoMwzE4eEFZXtjaELRDDPA/edit?usp=drive_link', kind: 'doc' },
        ],
      },
    ],
  },
  {
    id: 'cm2',
    name: 'CM2',
    shortName: 'CM2',
    cycle: 'Élémentaire',
    summary: '9 séances thématiques complètes avec fiches, scénarios, vrai/faux Genially et cartes à imprimer.',
    sessions: [
      {
        number: '01',
        title: "Qu'est-ce que le harcèlement",
        links: [
          { label: 'Fiche péda', href: 'https://docs.google.com/document/d/1Ax-XDfRI1pthBbP_YCHfsXjDalgdTNOsrpWb8fO5ruk/edit?usp=sharing', kind: 'doc' },
          { label: 'Fiche élève', href: 'https://docs.google.com/document/d/1MQZ1EDtz22qYDmCcmDINWaU1FTCWkeGvgUbnadRY1AI/edit?usp=drive_link', kind: 'doc' },
          { label: 'Le vrai / faux', href: 'https://view.genially.com/67e8c8c6351a5c9a7c044b97', kind: 'interactive' },
          { label: 'Page support', href: 'https://sites.google.com/view/groupebouclier/s%C3%A9ances-cl%C3%A9-en-main/cm2/01-quest-ce-que-le-harc%C3%A8lement', kind: 'site' },
        ],
      },
      {
        number: '02',
        title: 'Les conséquences du harcèlement',
        links: [
          { label: 'Fiche péda', href: 'https://docs.google.com/document/d/1ObZ1In7FGf4ZveMFW-0DWuXiwcQGABzoaNsFBj7urn4/edit?usp=sharing', kind: 'doc' },
          { label: 'Fiche élève', href: 'https://docs.google.com/document/d/1AajbU1OZUFSXn4THev7nX0reV12Vfuo7d6vFSOOA_7I/edit?usp=sharing', kind: 'doc' },
          { label: 'Le jeu', href: 'https://sites.google.com/view/groupebouclier/s%C3%A9ances-cl%C3%A9-en-main/cm2/02', kind: 'game' },
          { label: 'Page support', href: 'https://sites.google.com/view/groupebouclier/s%C3%A9ances-cl%C3%A9-en-main/cm2/02-les-cons%C3%A9quences-du-harc%C3%A8lement', kind: 'site' },
        ],
      },
      {
        number: '03',
        title: 'Les rôles dans une situation de harcèlement',
        links: [
          { label: 'Fiche péda', href: 'https://docs.google.com/document/d/1BXuFucHgapoASI_ErybuB7E15R4Q73-MfmocFEAuFpQ/edit?usp=sharing', kind: 'doc' },
          { label: 'Fiche élève', href: 'https://docs.google.com/document/d/1rSA_yVw7mN80Fw_0hxoLmaIRADjpyi7rujFaCk5xKrU/edit?usp=sharing', kind: 'doc' },
          { label: 'Page support', href: 'https://sites.google.com/view/groupebouclier/s%C3%A9ances-cl%C3%A9-en-main/cm2/03-les-r%C3%B4les', kind: 'site' },
        ],
      },
      {
        number: '04',
        title: 'Le respect des différences',
        links: [
          { label: 'Fiche péda', href: 'https://docs.google.com/document/d/10Rv5M7mOnAaGNEYcOnprInvgn3H5DaoPUoK6ZUYuoR4/edit?usp=sharing', kind: 'doc' },
          { label: 'Fiche élève', href: 'https://docs.google.com/document/d/1dj2hzTOBsRueh368MDXIQSYlIy_Fhs2PGd0W-qvaX84/edit?usp=sharing', kind: 'doc' },
          { label: 'Page support', href: 'https://sites.google.com/view/groupebouclier/s%C3%A9ances-cl%C3%A9-en-main/cm2/04-le-respect', kind: 'site' },
        ],
      },
      {
        number: '05',
        title: "Les émotions et l'empathie",
        links: [
          { label: 'Fiche péda', href: 'https://docs.google.com/document/d/19Q2TUofmMzI7vw2QmfQ0UJX2bg1MdzbTX5jpRwaIIqs/edit?usp=sharing', kind: 'doc' },
          { label: 'Fiche élève', href: 'https://docs.google.com/document/d/1Ph4xE1F6RrorC9djASIZh2wGmJf5DwQ2iuq-qcArLFk/edit?usp=sharing', kind: 'doc' },
          { label: 'Cartes à imprimer', href: 'https://docs.google.com/spreadsheets/d/1HwHP0pmkxJ9VmdINxejcTk-HlGhVPBV3OeIrzG82Ess/edit?usp=sharing', kind: 'sheet' },
          { label: 'Cases à cocher', href: 'https://sites.google.com/view/groupebouclier/s%C3%A9ances-cl%C3%A9-en-main/cm2/05', kind: 'interactive' },
          { label: 'Page support', href: 'https://sites.google.com/view/groupebouclier/s%C3%A9ances-cl%C3%A9-en-main/cm2/05-les-%C3%A9motions', kind: 'site' },
        ],
      },
      {
        number: '06',
        title: 'Comment réagir face au harcèlement',
        links: [
          { label: 'Fiche péda', href: 'https://docs.google.com/document/d/1K9B8SuXkOOup_MSNdPWqF24CTmn-DiurvR2Z8uqP3Eo/edit?usp=sharing', kind: 'doc' },
          { label: 'Fiche élève', href: 'https://docs.google.com/document/d/1LcnTG_m1II-b_0iYhITXFZK8JKw30WoLCSgbzubLXJ8/edit?usp=sharing', kind: 'doc' },
          { label: 'Les scénarios', href: 'https://sites.google.com/view/groupebouclier/s%C3%A9ances-cl%C3%A9-en-main/cm2/06', kind: 'interactive' },
          { label: 'Page support', href: 'https://sites.google.com/view/groupebouclier/s%C3%A9ances-cl%C3%A9-en-main/cm2/06-comment-r%C3%A9agir', kind: 'site' },
        ],
      },
      {
        number: '07',
        title: 'Le rôle des témoins',
        links: [
          { label: 'Fiche péda', href: 'https://docs.google.com/document/d/1eTPFAqQe9cm4b2nQtHu79BCwH6OCDSHImjGr1Tr62-s/edit?usp=sharing', kind: 'doc' },
          { label: 'Fiche élève', href: 'https://docs.google.com/document/d/1N4ZGQVui7VlE2wf_Rl5ZJxPo2r6v-PzmRvhJUOraaTg/edit?usp=sharing', kind: 'doc' },
          { label: 'Les scénarios', href: 'https://sites.google.com/view/groupebouclier/s%C3%A9ances-cl%C3%A9-en-main/cm2/07', kind: 'interactive' },
          { label: 'Page support', href: 'https://sites.google.com/view/groupebouclier/s%C3%A9ances-cl%C3%A9-en-main/cm2/07-le-r%C3%B4le-des-t%C3%A9moins', kind: 'site' },
        ],
      },
      {
        number: '08',
        title: "L'importance de la communication",
        links: [
          { label: 'Fiche péda', href: 'https://docs.google.com/document/d/1cPLeDBcYog0WUmQv_qUvsAQqpr1-3MDZVeb_g9C_0rs/edit?usp=sharing', kind: 'doc' },
          { label: 'Fiche élève', href: 'https://docs.google.com/document/d/1iMNeinGUQspUDXF7KJ77cm_bPK1o7pv-EAgLzQGy-Uo/edit?usp=sharing', kind: 'doc' },
          { label: 'Les phrases', href: 'https://sites.google.com/view/groupebouclier/s%C3%A9ances-cl%C3%A9-en-main/cm2/08', kind: 'interactive' },
          { label: 'Page support', href: 'https://sites.google.com/view/groupebouclier/s%C3%A9ances-cl%C3%A9-en-main/cm2/08-limportance-de-la-communication', kind: 'site' },
        ],
      },
      {
        number: '09',
        title: "L'utilisation responsable des outils numériques",
        links: [
          { label: 'Fiche péda', href: 'https://docs.google.com/document/d/1zPGK7KtDfWG3c7oPFJvQCXkFWLjZYU4imqlB_dMGlnY/edit?usp=sharing', kind: 'doc' },
          { label: 'Fiche élève', href: 'https://docs.google.com/document/d/17RAu7Er4-7d_7pDqfVV06jTzKoxafCH3LCO106ePyuw/edit?usp=sharing', kind: 'doc' },
          { label: 'Les comportements', href: 'https://sites.google.com/view/groupebouclier/s%C3%A9ances-cl%C3%A9-en-main/cm2/09', kind: 'interactive' },
          { label: 'Page support', href: 'https://sites.google.com/view/groupebouclier/s%C3%A9ances-cl%C3%A9-en-main/cm2/09-lutilisation-responsable-des-outils-num%C3%A9riques', kind: 'site' },
        ],
      },
    ],
  },
  {
    id: '6eme',
    name: '6ème',
    shortName: '6e',
    cycle: 'Collège',
    summary: '5 séances thématiques pour aborder la différence, les atteintes physiques et le cyberharcèlement.',
    sessions: [
      {
        number: '01',
        title: 'La maladie',
        links: [
          { label: 'Fiche pédagogique', href: 'https://docs.google.com/document/d/1vN1TWYt3R6b1e5_xuW1YxYqFZR4BS1h7QPOd6JbPPec/edit?usp=sharing', kind: 'doc' },
          { label: 'Fiche élève', href: 'https://docs.google.com/document/d/1IW9k9BVfpQ56Xy5bskV51OhrbkTfDn0zeLn95atD0Mw/edit?usp=sharing', kind: 'doc' },
          { label: "L'infographie", href: 'https://sites.google.com/view/groupebouclier/s%C3%A9ances-cl%C3%A9-en-main/6eme/01-la-maladie', kind: 'interactive' },
        ],
      },
      {
        number: '02',
        title: 'La différence physique',
        links: [
          { label: 'Fiche pédagogique', href: 'https://docs.google.com/document/d/1uM68SGi9u6G8AfEwWqIVGg1s8oFbOTVXLfKosnS5GJw/edit?usp=sharing', kind: 'doc' },
          { label: 'Fiche élève', href: 'https://docs.google.com/document/d/1UA_VbHqUcBlQACCANaP6i06sUkSwPjlcXGNmv_FSWc4/edit?usp=sharing', kind: 'doc' },
          { label: "L'infographie", href: 'https://sites.google.com/view/groupebouclier/s%C3%A9ances-cl%C3%A9-en-main/6eme/02-la-diff%C3%A9rence-physique', kind: 'interactive' },
        ],
      },
      {
        number: '03',
        title: 'La religion',
        links: [
          { label: 'Fiche pédagogique', href: 'https://docs.google.com/document/d/1y7FUCwgv8MAK4TthLcx23zwnUWaWL_fEAsdZfH7Chp4/edit?usp=sharing', kind: 'doc' },
          { label: 'Fiche élève', href: 'https://docs.google.com/document/d/1uKZunFKKIyF8ssD2Cx04KnTgXM8YiMxcQFhoVL3nw0c/edit?usp=sharing', kind: 'doc' },
          { label: 'Les scénarios', href: 'https://docs.google.com/document/d/1Reru--tTpdODKODllzGy5LQN7hQH6TWQtLt1T-or2qU/edit?usp=sharing', kind: 'doc' },
          { label: "L'infographie", href: 'https://sites.google.com/view/groupebouclier/s%C3%A9ances-cl%C3%A9-en-main/6eme/03-la-religion', kind: 'interactive' },
        ],
      },
      {
        number: '04',
        title: 'Le harcèlement physique',
        links: [
          { label: 'Fiche pédagogique', href: 'https://docs.google.com/document/d/1OoOp-sz98xIsZvnpv9LRsNyJ7voGS3cYznB6evGXpQ8/edit?usp=sharing', kind: 'doc' },
          { label: 'Fiche élève', href: 'https://docs.google.com/document/d/1f-gPmdzHmT61CyybrFgocNqwaNSHKJ3gKBZByHfvHoo/edit?usp=sharing', kind: 'doc' },
          { label: "L'infographie", href: 'https://sites.google.com/view/groupebouclier/s%C3%A9ances-cl%C3%A9-en-main/6eme/04-le-harc%C3%A8lement-physique', kind: 'interactive' },
        ],
      },
      {
        number: '05',
        title: 'Le cyber harcèlement',
        links: [
          { label: 'Fiche pédagogique', href: 'https://docs.google.com/document/d/1lhpvaWII6yPsNqmhwUVrElffN8JsCKTYNG1DCus8vZ4/edit?usp=sharing', kind: 'doc' },
          { label: 'Fiche élève', href: 'https://docs.google.com/document/d/1NA8r9m5KaW5NF3xbjpiZeRu3nbo0bw7WjGTeXtvDuK0/edit?usp=sharing', kind: 'doc' },
        ],
      },
    ],
  },
  {
    id: '5eme',
    name: '5ème',
    shortName: '5e',
    cycle: 'Collège',
    summary: 'Les séances clé en main de 5ème sont en cours de préparation.',
    sessions: [],
    comingSoon: true,
  },
  {
    id: '4eme',
    name: '4ème',
    shortName: '4e',
    cycle: 'Collège',
    summary: 'Les séances clé en main de 4ème sont en cours de préparation.',
    sessions: [],
    comingSoon: true,
  },
  {
    id: '3eme',
    name: '3ème',
    shortName: '3e',
    cycle: 'Collège',
    summary: 'Les séances clé en main de 3ème sont en cours de préparation.',
    sessions: [],
    comingSoon: true,
  },
];

export const FEATURED_INTERACTIVES = [
  {
    id: 'trivial',
    title: 'Trivial Harcèlement',
    subtitle: 'Jeu de plateau interactif',
    description:
      'Testez vos connaissances sur les mécanismes du harcèlement, la loi et les réflexes de prévention grâce à un quiz ludique en ligne.',
    href: 'https://ariock06600.github.io/trivial-harc/',
    image: SITE_IMAGES.ambassadeurs,
    actionLabel: 'Lancer Trivial Harcèlement',
  },
  {
    id: 'ldvelh-6e',
    title: 'Livres dont vous êtes le héros — 6ème',
    subtitle: 'Tome 1 · Récit interactif',
    description:
      'Une aventure narrative à choix multiples conçue pour les élèves de 6ème afin d’expérimenter l’empathie et les décisions face aux situations sensibles.',
    href: 'https://ariock06600.github.io/ldvelh-6eme-tome-1/#home',
    image: SITE_IMAGES.ldvelh,
    actionLabel: 'Ouvrir le Tome 1',
  },
  {
    id: 'jeu-ambassadeurs',
    title: 'Le jeu des ambassadeurs',
    subtitle: 'Entraînement pratique',
    description:
      'Mettez en application les réflexes d’écoute, de repérage et d’alerte abordés pendant la formation des élèves ambassadeurs.',
    href: 'https://latramprimaire-beep.github.io/test-ambassadeurs-01/',
    image: SITE_IMAGES.seances,
    actionLabel: 'Jouer en ligne',
  },
];
