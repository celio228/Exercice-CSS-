import { apiFetch } from './client';
import type { Candidate, PaginatedResponse } from '../types/candidate';

// Adjust endpoints to match your Laravel routes
// Example assumes routes like /api/candidates and /api/candidates/:id

export async function listCandidates(): Promise<PaginatedResponse<Candidate>> {
  return apiFetch<PaginatedResponse<Candidate>>('/api/candidates');
}

export async function getCandidate(id: number): Promise<Candidate> {
  return apiFetch<Candidate>(`/api/candidates/${id}`);
}

export async function createCandidate(payload: Omit<Candidate, 'id'>): Promise<Candidate> {
  return apiFetch<Candidate>('/api/candidates', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateCandidate(
  id: number,
  payload: Partial<Omit<Candidate, 'id'>>
): Promise<Candidate> {
  return apiFetch<Candidate>(`/api/candidates/${id}` , {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function deleteCandidate(id: number): Promise<void> {
  await apiFetch<void>(`/api/candidates/${id}`, { method: 'DELETE' });
}
