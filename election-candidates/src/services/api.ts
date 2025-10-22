import axios from 'axios';
import { Candidate, CandidateFormData, ApiResponse, PaginatedResponse } from '../types/Candidate';
import { mockCandidates } from '../data/mockCandidates';

// Configuration de base de l'API
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Intercepteur pour gérer les erreurs
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export const candidateService = {
  // Récupérer tous les candidats
  getAllCandidates: async (): Promise<Candidate[]> => {
    try {
      const response = await api.get<ApiResponse<Candidate[]>>('/candidates');
      return response.data.data;
    } catch (error) {
      console.warn('API Laravel non disponible, utilisation des données de démonstration');
      return mockCandidates;
    }
  },

  // Récupérer un candidat par ID
  getCandidateById: async (id: number): Promise<Candidate> => {
    try {
      const response = await api.get<ApiResponse<Candidate>>(`/candidates/${id}`);
      return response.data.data;
    } catch (error) {
      console.warn('API Laravel non disponible, utilisation des données de démonstration');
      const candidate = mockCandidates.find(c => c.id === id);
      if (!candidate) {
        throw new Error('Candidat non trouvé');
      }
      return candidate;
    }
  },

  // Créer un nouveau candidat
  createCandidate: async (candidateData: CandidateFormData): Promise<Candidate> => {
    const response = await api.post<ApiResponse<Candidate>>('/candidates', candidateData);
    return response.data.data;
  },

  // Mettre à jour un candidat
  updateCandidate: async (id: number, candidateData: Partial<CandidateFormData>): Promise<Candidate> => {
    const response = await api.put<ApiResponse<Candidate>>(`/candidates/${id}`, candidateData);
    return response.data.data;
  },

  // Supprimer un candidat
  deleteCandidate: async (id: number): Promise<void> => {
    await api.delete(`/candidates/${id}`);
  },

  // Récupérer les candidats avec pagination
  getCandidatesPaginated: async (page: number = 1, perPage: number = 10): Promise<PaginatedResponse<Candidate>> => {
    const response = await api.get<PaginatedResponse<Candidate>>(`/candidates?page=${page}&per_page=${perPage}`);
    return response.data;
  },
};

export default api;