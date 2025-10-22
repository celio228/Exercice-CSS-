export interface CandidateBase {
  firstName: string;
  lastName: string;
  nationality: string;
  age: number;
  weightKg: number;
  heightCm: number;
  shortBio: string;
  fullBio: string;
  profileImageUrl?: string | null;
}

export interface Candidate extends CandidateBase {
  id: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  current_page?: number;
  last_page?: number;
  per_page?: number;
  total?: number;
}

export interface ApiError {
  message: string;
  errors?: Record<string, string[] | string>;
  status?: number;
}
