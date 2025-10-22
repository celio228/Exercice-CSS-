export interface Candidate {
  id: number;
  nom: string;
  prenom: string;
  nationalite: string;
  age: number;
  poids: number;
  taille: number;
  description_courte: string;
  description_complete: string;
  photo_profil: string;
  created_at?: string;
  updated_at?: string;
}

export interface CreateCandidateDTO {
  nom: string;
  prenom: string;
  nationalite: string;
  age: number;
  poids: number;
  taille: number;
  description_courte: string;
  description_complete: string;
  photo_profil: string;
}

export interface UpdateCandidateDTO extends Partial<CreateCandidateDTO> {
  id: number;
}
