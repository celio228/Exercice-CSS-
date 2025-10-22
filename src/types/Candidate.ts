export interface Candidate {
  id: number;
  nom: string;
  prenom: string;
  nationalite: string;
  age: number;
  poids: number; // en kg
  taille: number; // en cm
  description_rapide: string;
  description_complete: string;
  photo_profil: string; // URL de l'image
  created_at?: string;
  updated_at?: string;
}

export interface CandidateFormData {
  nom: string;
  prenom: string;
  nationalite: string;
  age: number;
  poids: number;
  taille: number;
  description_rapide: string;
  description_complete: string;
  photo_profil: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  status: number;
}

export interface CandidateListResponse {
  data: Candidate[];
  total: number;
  per_page: number;
  current_page: number;
  last_page: number;
}