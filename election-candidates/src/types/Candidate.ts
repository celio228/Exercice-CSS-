export interface Candidate {
  id: number;
  nom: string;
  prenom: string;
  nationalite: string;
  age: number;
  poids: number; // en kg
  taille: number; // en cm
  descriptionRapide: string;
  descriptionComplete: string;
  photoProfil: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateCandidateRequest {
  nom: string;
  prenom: string;
  nationalite: string;
  age: number;
  poids: number;
  taille: number;
  descriptionRapide: string;
  descriptionComplete: string;
  photoProfil: string;
}

export interface UpdateCandidateRequest extends Partial<CreateCandidateRequest> {
  id: number;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}