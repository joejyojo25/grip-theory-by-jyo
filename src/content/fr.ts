import type { Post } from "../types";
import type { SiteCopy } from "./en";

export const posts: Post[] = [
  {
    slug: "first-weekend-fontainebleau",
    category: "places",
    tag: "BLOC · FONTAINEBLEAU",
    title: "Votre premier week-end à Fontainebleau",
    body: "Un plan simple pour choisir un circuit, préparer les crash pads et respecter le grès.",
    time: "6",
    date: "2026-03-14",
    image:
      "https://images.unsplash.com/photo-1601024445121-e5b82f020549?auto=format&fit=crop&w=1100&q=84",
    alt: "Grimpeur sur un bloc au cœur de la forêt",
    sections: [
      {
        heading: "Choisir un circuit, pas un spot",
        paragraphs: [
          "Fontainebleau est autant un exercice de planning que de force. Les blocs s'étendent dans une vaste forêt et, sans circuit précis, vous pouvez passer votre matinée à marcher entre les sommets. Commencez par un circuit jaune ou bleu simple et étudiez la carte la veille.",
          "Un circuit gradue les réceptions autant que les problèmes. Sur les circuits souples, vous resterez surtout près du sol : un seul crash pad et un assureur suffisent. Réservez les lignes highball pour un jour où vous vous sentez en forme.",
        ],
      },
      {
        heading: "Préparer les pads, le reste suivra",
        paragraphs: [
          "Deux crash pads constituent un minimum confortable pour la plupart de la forêt. Ajoutez une brosse pour le grès, une serviette pour la roche humide après la pluie et un sac qui vous permet de tout porter sans transformer l'approche en séance d'entraînement.",
          "Le sable sous les blocs est indulgent, mais il dérive après de fortes pluies. Dégagez la zone de réception et testez chaque prise avant de vous engager vers le sommet.",
        ],
      },
      {
        heading: "Respecter la roche",
        paragraphs: [
          "Le grès de Fontainebleau est réputé pour son adhérence et sa fragilité. Crayez avec modération, brossez les prises et gardez la forêt propre. L'accès dépend de chaque visiteur respectant les mêmes règles discrètes.",
          "Les meilleures sessions se terminent ici avec les avant-bras endoloris, des réceptions propres et le sentiment d'avoir à peine effleuré la surface d'un des grands terrains de jeu d'Europe.",
        ],
      },
    ],
  },
  {
    slug: "verdon-think-bigger-than-the-climb",
    category: "practice",
    tag: "CARNET DE VOIE · VERDON",
    title: "Verdon : penser au-delà de la voie",
    body: "Le vide, l'approche, l'eau et le retour : ces détails qui construisent une belle journée au-dessus des gorges.",
    time: "8",
    date: "2026-04-02",
    image:
      "https://images.unsplash.com/photo-1564769662533-4f00a87b4056?auto=format&fit=crop&w=1100&q=84",
    alt: "Grimpeur en hauteur sur une paroi de montagne",
    sections: [
      {
        heading: "L'approche fait partie de la voie",
        paragraphs: [
          "Le Verdon n'est pas une falaise où l'on grimpe vite. Les parois sont immenses et les belles voies dominent l'eau turquoise : il faut donc une descente engagée, une longueur d'exposition, et une sortie à la nage ou en escalade qui mérite autant de préparation que la longueur elle-même.",
          "Repérez votre descente de jour. La différence entre une sortie propre et un bain forcé peut représenter une heure de route lorsque le soleil passe derrière la crête.",
        ],
      },
      {
        heading: "L'eau, la chaleur et le retour",
        paragraphs: [
          "Remplissez en haut et rationnez prudemment. Les approches d'été dans les gorges sont sèches et chaudes, et l'exposition accentue tout. Un buff mouillé dans la rivière peut sauver un long après-midi.",
          "À la fin, l'échappée n'est pas le parking mais le haut de la corniche. Gardez une seconde corde ou un plan de traversée, et ne quittez jamais le relais sans avoir décidé où et comment vous remonterez.",
        ],
      },
      {
        heading: "Penser en journées, pas en longueurs",
        paragraphs: [
          "Les voies ici punissent la planification à court terme. Météo, eau, approche et sortie appartiennent au même modèle mental que la cotation. Traitez-les comme un seul problème continu et le Verdon vous offrira quelques-unes des plus belles grandes voies d'Europe.",
          "Ressortez fatigué mais souriant, et prenez le temps de vous asseoir au-dessus des gorges. Cette vue est le vrai sommet.",
        ],
      },
    ],
  },
  {
    slug: "limestone-above-the-mediterranean",
    category: "gear",
    tag: "LISTE MATÉRIEL · CALANQUES",
    title: "Du calcaire face à la Méditerranée",
    body: "Ce qui mérite une place dans le sac quand le soleil, le rocher abrasif et l'approche font partie de la voie.",
    time: "5",
    date: "2026-04-20",
    image:
      "https://images.unsplash.com/photo-1508287459906-37445322fdf6?auto=format&fit=crop&w=1100&q=84",
    alt: "Grimpeur sur une voie extérieure raide",
    sections: [
      {
        heading: "Le soleil et le calcaire fixent les règles",
        paragraphs: [
          "Les Calanques mêlent chaleur méditerranéenne, calcaire abrasif et approches longues et exposées. Le matériel doit mériter sa place : chaque gramme se paie deux fois, une fois sur le sentier, une fois sur la paroi.",
          "Un casque léger, quelques dégaines par point et une corde fine maîtrisent le volume. Laissez le rack trad à la maison sauf si une voie le demande expressément.",
        ],
      },
      {
        heading: "Un sac pensé pour l'approche",
        paragraphs: [
          "Prenez l'eau dans des flasques souples qui se compressent, une veste légère pour l'ombre et de la nourriture qui ne s'écrase pas. Un téléphone et un topo papier dans un sac étanche survivent aux embruns comme à la transpiration.",
          "Des chaussures d'approche à gomme collante vous mènent là-haut en sécurité ; passez aux chaussons seulement au pied de la paroi pour épargner vos orteils à la descente.",
        ],
      },
      {
        heading: "Le matériel qui sauve la journée discrètement",
        paragraphs: [
          "Les petits objets méritent leur poids : du scotch pour les arêtes vives, de la crème solaire, une couche coupe-vent et une trousse de premiers secours assez fournie pour une égratignure. Sur calcaire, une brosse garde les prises honnêtes.",
          "Quand l'approche est la partie la plus dure de la voie, de bons choix dans le sac transforment une longue journée en un souvenir mémorable.",
        ],
      },
    ],
  },
];

export const fr: SiteCopy = {
  nav: ["Journal", "Thèmes", "À propos"],
  eyebrow: "ESCALADE · FRANCE · CARNETS DE TERRAIN",
  title: "Trouvez votre prochaine ligne.",
  intro:
    "Récits, guides pratiques et notes matériel pour celles et ceux qui préfèrent être dehors.",
  cta: "Explorer le journal",
  switchLabel: "Read in English",
  imageAlt: "Un grimpeur évoluant sur une paroi rocheuse ensoleillée",
  imageNote: "01 — GRIMPER AVEC INTENTION",
  journalKicker: "SUR LE TERRAIN",
  journalTitle: "La France verticale, une histoire à la fois.",
  journalIntro:
    "Voies, apprentissages, découvertes matériel et journées de grimpe issues du terrain de Jyo en France.",
  filters: { all: "Tout", places: "Spots", practice: "Pratique", gear: "Matériel" },
  readTime: "MIN DE LECTURE",
  themesKicker: "TOUTE LA PAROI",
  themesTitle: "Toute l'escalade, sous toutes ses formes.",
  themesIntro:
    "Le journal passe librement d'une discipline à l'autre, d'un spot à l'autre et s'attarde sur les détails qui rendent une session mémorable.",
  themes: [
    ["01", "Falaises & voyages", "Falaises françaises, blocs en forêt et carnets de route."],
    ["02", "Technique & entraînement", "Des idées de mouvement à tester en salle et dehors."],
    ["03", "Notes matériel", "Des observations pratiques issues des journées de grimpe."],
    ["04", "Culture grimpe", "Les personnes, rituels et histoires de la communauté."],
  ],
  quote: "Le meilleur conseil laisse toujours une place à votre propre découverte.",
  aboutKicker: "À PROPOS DU PROJET",
  aboutTitle: "Un journal d'escalade guidé par la curiosité.",
  aboutBody:
    "Grip Theory by Jyo part d'une passion et d'une idée simple : réunir des contenus utiles, sincères et inspirants autour de l'escalade. D'une nouvelle falaise en France au matériel qui améliore discrètement une sortie, tous les sujets ont leur place ici.",
  aboutNote: "De nouvelles histoires viendront enrichir le projet.",
  safety:
    "L'escalade comporte des risques. Les conditions et règles d'accès évoluent : consultez les informations locales, utilisez un équipement adapté et grimpez selon votre expérience.",
  footerLine: "Grimpez curieux. Respectez le rocher.",
  photoCredit: "Photographies issues d'Unsplash",
  privacy: "Confidentialité",
  empty: "D'autres histoires sont en préparation pour ce thème.",
  article: {
    back: "Retour au journal",
    agencyText: "Textes & terrain par Jyo",
    readMore: "Lire l'article",
  },
};
