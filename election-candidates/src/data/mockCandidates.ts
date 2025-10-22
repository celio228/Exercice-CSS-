import { Candidate } from '../types/Candidate';

export const mockCandidates: Candidate[] = [
  {
    id: 1,
    nom: 'Dupont',
    prenom: 'Jean',
    nationalite: 'Française',
    age: 45,
    poids: 75,
    taille: 180,
    descriptionRapide: 'Ancien maire expérimenté avec 15 ans d\'expérience en politique locale.',
    descriptionComplete: 'Jean Dupont est un homme politique expérimenté qui a servi comme maire de sa ville natale pendant 15 ans. Diplômé en droit public, il a toujours défendu les valeurs de transparence et de proximité avec les citoyens. Ses principales réalisations incluent la modernisation des infrastructures urbaines et la création d\'emplois locaux.',
    photoProfil: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-15T10:30:00Z'
  },
  {
    id: 2,
    nom: 'Martin',
    prenom: 'Marie',
    nationalite: 'Française',
    age: 38,
    poids: 62,
    taille: 165,
    descriptionRapide: 'Entrepreneure dynamique engagée dans l\'économie sociale et solidaire.',
    descriptionComplete: 'Marie Martin est une entrepreneure reconnue dans le domaine de l\'économie sociale et solidaire. Fondatrice de plusieurs entreprises à impact social, elle prône une approche innovante de la politique économique. Diplômée d\'HEC, elle a également une formation en développement durable et souhaite faire de l\'écologie un pilier de son programme.',
    photoProfil: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
    createdAt: '2024-01-16T14:20:00Z',
    updatedAt: '2024-01-16T14:20:00Z'
  },
  {
    id: 3,
    nom: 'Bernard',
    prenom: 'Pierre',
    nationalite: 'Française',
    age: 52,
    poids: 82,
    taille: 175,
    descriptionRapide: 'Professeur d\'université spécialisé en sciences politiques et ancien député.',
    descriptionComplete: 'Pierre Bernard est professeur de sciences politiques à l\'université et ancien député. Avec plus de 20 ans d\'expérience dans l\'enseignement et 8 ans au Parlement, il apporte une expertise unique en matière de réformes institutionnelles. Il est également auteur de plusieurs ouvrages sur la démocratie participative.',
    photoProfil: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
    createdAt: '2024-01-17T09:15:00Z',
    updatedAt: '2024-01-17T09:15:00Z'
  },
  {
    id: 4,
    nom: 'Leroy',
    prenom: 'Sophie',
    nationalite: 'Française',
    age: 41,
    poids: 58,
    taille: 170,
    descriptionRapide: 'Médecin généraliste engagée dans la santé publique et l\'accès aux soins.',
    descriptionComplete: 'Sophie Leroy est médecin généraliste depuis 15 ans et s\'est spécialisée dans la médecine préventive. Elle a créé plusieurs associations pour améliorer l\'accès aux soins dans les zones rurales. Son engagement politique découle de son expérience sur le terrain et de sa volonté de réformer le système de santé français.',
    photoProfil: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
    createdAt: '2024-01-18T16:45:00Z',
    updatedAt: '2024-01-18T16:45:00Z'
  },
  {
    id: 5,
    nom: 'Moreau',
    prenom: 'Antoine',
    nationalite: 'Française',
    age: 35,
    poids: 70,
    taille: 185,
    descriptionRapide: 'Ingénieur en informatique passionné par la transformation numérique et l\'innovation.',
    descriptionComplete: 'Antoine Moreau est ingénieur en informatique et entrepreneur dans le secteur des nouvelles technologies. Il a fondé plusieurs startups et s\'intéresse particulièrement à la transformation numérique des services publics. Son programme politique met l\'accent sur l\'innovation, l\'éducation numérique et la modernisation de l\'administration.',
    photoProfil: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face',
    createdAt: '2024-01-19T11:30:00Z',
    updatedAt: '2024-01-19T11:30:00Z'
  }
];

export const getMockCandidateById = (id: number): Candidate | undefined => {
  return mockCandidates.find(candidate => candidate.id === id);
};

export const searchMockCandidates = (query: string): Candidate[] => {
  const lowercaseQuery = query.toLowerCase();
  return mockCandidates.filter(candidate => 
    candidate.nom.toLowerCase().includes(lowercaseQuery) ||
    candidate.prenom.toLowerCase().includes(lowercaseQuery) ||
    candidate.nationalite.toLowerCase().includes(lowercaseQuery) ||
    candidate.descriptionRapide.toLowerCase().includes(lowercaseQuery) ||
    candidate.descriptionComplete.toLowerCase().includes(lowercaseQuery)
  );
};