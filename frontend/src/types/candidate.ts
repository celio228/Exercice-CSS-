export interface Candidate {
  id: number;
  firstName: string;
  lastName: string;
  nationality: string;
  age: number;
  weightKg: number;
  heightCm: number;
  shortDescription: string;
  fullDescription: string;
  avatarUrl: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta?: {
    current_page: number;
    per_page: number;
    total: number;
  };
}
