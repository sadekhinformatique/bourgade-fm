import { StationConfig } from '../types';

/**
 * ============================================================
 *  CONFIGURATION DE LA STATION
 *  C'est LE seul fichier à modifier pour adapter l'application
 *  à un nouveau client. Tout le reste du code est générique.
 * ============================================================
 */
export const station: StationConfig = {
  // ---------- Identité ----------
  name: 'BOURGADE FM',
  shortName: 'BFM',
  slogan: "C'est l'auditoire qui décide !",
  description:
    'La radio des bourgs, faubourgs et bourgades. Une station patriote et professionnelle au cœur du Burkina Faso, à Ouahigouya.',
  frequency: '94.3 MHZ',
  location: 'Ouahigouya, Burkina Faso',

  // ---------- Diffusion ----------
  streamUrl: 'https://a10.asurahosting.com:8020/radio.mp3?type=.mp3',
  streamType: 'audio/mpeg',

  // ---------- Logo ----------
  logo: '/logo.png',

  // ---------- Couleurs ----------
  theme: {
    primary: '#009e49',
    accent: '#fcd116',
  },

  // ---------- À propos ----------
  about: {
    title: 'Notre mission',
    text: "Bourgade FM émet depuis Ouahigouya, cité de Naaba Kango, au cœur du Yadga. Portée par 22 ans d'expérience médiatique, la station donne la parole aux bourgs, aux faubourgs et aux bourgades du Burkina Faso, avec rigueur et impartialité.",
    highlights: [
      {
        icon: 'fas fa-tree',
        title: 'Le symbole du baobab',
        text: "Notre logo représente la force et la bienveillance de cet arbre sacré qui nourrit et protège.",
      },
      {
        icon: 'fas fa-microphone-lines',
        title: "L'expérience au micro",
        text: "Sous la direction de Ladji Hamed Nabalma, Bourgade FM bénéficie de 22 ans d'expertise médiatique.",
      },
      {
        icon: 'fas fa-tower-broadcast',
        title: '94.3 FM à Ouahigouya',
        text: "Au cœur du Yadga, nous portons la voix des bourgs et des faubourgs jusqu'à vos oreilles.",
      },
    ],
  },

  // ---------- Contact ----------
  contact: {},

  // ---------- Réseaux sociaux ----------
  socials: [
    {
      label: 'Facebook — Radio Bourgade FM',
      url: 'https://www.facebook.com/people/RADIO-Bourgade-FM/61583368133672/',
      icon: 'fab fa-facebook-f',
    },
    {
      label: 'Site officiel Bourgade FM',
      url: 'https://bourgadefm.com/',
      icon: 'fas fa-globe',
    },
  ],

  // ---------- Modules affichés ----------
  features: {
    visualizer: false,
    facts: true,
    schedule: false,
    about: true,
    socials: true,
  },

  // ---------- Grille des programmes ----------
  schedule: [],

  // ---------- Faits de secours (sans IA) ----------
  facts: [
    {
      title: 'En direct 24 h/24',
      content:
        'La station émet sans interruption : appuyez sur lecture et laissez-vous porter par le direct.',
    },
    {
      title: '94.3 MHZ depuis Ouahigouya',
      content:
        'Écoutez Bourgade FM sur 94.3 MHZ dans la zone de Ouahigouya, et partout dans le monde depuis votre navigateur.',
    },
    {
      title: 'Sous la direction de Ladji Hamed',
      content:
        "Journaliste émérite et patriote, El Hadj Hamadé Nabalma porte les valeurs de rigueur et d'impartialité de Bourgade FM.",
    },
  ],

  // ---------- Référencement / onglet navigateur ----------
  seo: {
    title: 'BOURGADE FM 94.3 — La radio des bourgs et des bourgades',
    description:
      "Écoutez Bourgade FM 94.3 en direct depuis Ouahigouya : la radio des bourgs, faubourgs et bourgades du Burkina Faso, 24 h/24.",
  },

  footerNote: 'Diffusion en direct 24 h/24 — 94.3 MHZ',
};
