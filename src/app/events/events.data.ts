export interface CampusEvent {
  id: number;
  title: string;
  category: string;
  date: string;
  place: string;
  price: number;
  imageUrl: string;
  description: string;
}

export const EVENTS: readonly CampusEvent[] = [
  {
    id: 1,
    title: 'Atelier TypeScript',
    category: 'Atelier',
    date: '2027-02-12',
    place: 'Campus, salle 204',
    price: 0,
    imageUrl: 'assets/typescript.jpg',
    description: 'Apprenez à typer vos données et à repérer les erreurs plus tôt. Vous repartirez avec une petite application TypeScript créée en binôme. Apportez votre ordinateur.',
  },
  {
    id: 2,
    title: 'Les métiers du numérique',
    category: 'Conférence',
    date: '2027-02-16',
    place: 'Amphithéâtre A',
    price: 0,
    imageUrl: 'assets/conference.jpg',
    description: 'Des diplômés racontent leur parcours dans le développement, le design et la gestion de produit. La rencontre se termine par une séance de questions et des échanges avec les intervenants.',
  },
  {
    id: 3,
    title: 'Tournoi de basket 3×3',
    category: 'Sport',
    date: '2027-02-20',
    place: 'Terrain du campus',
    price: 8,
    imageUrl: 'assets/basket.jpg',
    description: 'Formez une équipe de trois et participez à un tournoi amical sur le terrain du campus. Tous les niveaux sont les bienvenus. Prévoyez des chaussures de sport et une gourde.',
  },
  {
    id: 4,
    title: 'Café des associations',
    category: 'Rencontre',
    date: '2027-02-23',
    place: 'Cour centrale',
    price: 0,
    imageUrl: 'assets/rencontre.jpg',
    description: 'Rencontrez les associations étudiantes autour d’un café. Découvrez leurs projets, posez vos questions et trouvez une équipe à rejoindre ce semestre.',
  },
  {
    id: 5,
    title: 'Prototyper une interface',
    category: 'Atelier',
    date: '2027-02-26',
    place: 'Studio créatif',
    price: 12,
    imageUrl: 'assets/design.jpg',
    description: 'En petit groupe, passez d’un croquis à un prototype interactif. Le matériel de dessin est fourni. Prévoyez un ordinateur pour la partie numérique.',
  },
  {
    id: 6,
    title: 'Cinéma en plein air',
    category: 'Culture',
    date: '2027-03-05',
    place: 'Jardin du campus',
    price: 5,
    imageUrl: 'assets/cinema.jpg',
    description: 'Installez-vous dans le jardin pour une projection organisée par le ciné-club. Un échange avec l’équipe du club suivra le film. Pensez à apporter une couverture.',
  },
];
