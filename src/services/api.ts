import axios from 'axios';
import { Candidate, CreateCandidateDTO, UpdateCandidateDTO } from '../types/candidate';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

export const candidateService = {
  // Récupérer tous les candidats
  getAllCandidates: async (): Promise<Candidate[]> => {
    const response = await api.get<Candidate[]>('/candidates');
    return response.data;
  },

  // Récupérer un candidat par ID
  getCandidateById: async (id: number): Promise<Candidate> => {
    const response = await api.get<Candidate>(`/candidates/${id}`);
    return response.data;
  },

  // Créer un nouveau candidat
  createCandidate: async (candidate: CreateCandidateDTO): Promise<Candidate> => {
    const response = await api.post<Candidate>('/candidates', candidate);
    return response.data;
  },

  // Mettre à jour un candidat
  updateCandidate: async (id: number, candidate: UpdateCandidateDTO): Promise<Candidate> => {
    const response = await api.put<Candidate>(`/candidates/${id}`, candidate);
    return response.data;
  },

  // Supprimer un candidat
  deleteCandidate: async (id: number): Promise<void> => {
    await api.delete(`/candidates/${id}`);
  },
};

export default api;
