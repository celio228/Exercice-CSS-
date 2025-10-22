import axios, { AxiosResponse } from 'axios';
import { Candidate, CreateCandidateRequest, UpdateCandidateRequest, ApiResponse, PaginatedResponse } from '../types/Candidate';
import { MockCandidateService } from './mockApi';

// Configuration de base d'axios
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Intercepteur pour gérer les erreurs
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Utiliser les données mockées en mode développement
const USE_MOCK_DATA = process.env.NODE_ENV === 'development' && !process.env.REACT_APP_API_URL;

export class CandidateService {
  // Récupérer tous les candidats
  static async getAllCandidates(): Promise<Candidate[]> {
    if (USE_MOCK_DATA) {
      return MockCandidateService.getAllCandidates();
    }
    
    try {
      const response: AxiosResponse<ApiResponse<Candidate[]>> = await api.get('/candidates');
      return response.data.data;
    } catch (error) {
      console.error('Erreur lors de la récupération des candidats:', error);
      throw error;
    }
  }

  // Récupérer un candidat par ID
  static async getCandidateById(id: number): Promise<Candidate> {
    if (USE_MOCK_DATA) {
      return MockCandidateService.getCandidateById(id);
    }
    
    try {
      const response: AxiosResponse<ApiResponse<Candidate>> = await api.get(`/candidates/${id}`);
      return response.data.data;
    } catch (error) {
      console.error(`Erreur lors de la récupération du candidat ${id}:`, error);
      throw error;
    }
  }

  // Créer un nouveau candidat
  static async createCandidate(candidateData: CreateCandidateRequest): Promise<Candidate> {
    if (USE_MOCK_DATA) {
      return MockCandidateService.createCandidate(candidateData);
    }
    
    try {
      const response: AxiosResponse<ApiResponse<Candidate>> = await api.post('/candidates', candidateData);
      return response.data.data;
    } catch (error) {
      console.error('Erreur lors de la création du candidat:', error);
      throw error;
    }
  }

  // Mettre à jour un candidat
  static async updateCandidate(id: number, candidateData: Partial<CreateCandidateRequest>): Promise<Candidate> {
    if (USE_MOCK_DATA) {
      return MockCandidateService.updateCandidate(id, candidateData);
    }
    
    try {
      const response: AxiosResponse<ApiResponse<Candidate>> = await api.put(`/candidates/${id}`, candidateData);
      return response.data.data;
    } catch (error) {
      console.error(`Erreur lors de la mise à jour du candidat ${id}:`, error);
      throw error;
    }
  }

  // Supprimer un candidat
  static async deleteCandidate(id: number): Promise<void> {
    if (USE_MOCK_DATA) {
      return MockCandidateService.deleteCandidate(id);
    }
    
    try {
      await api.delete(`/candidates/${id}`);
    } catch (error) {
      console.error(`Erreur lors de la suppression du candidat ${id}:`, error);
      throw error;
    }
  }

  // Rechercher des candidats
  static async searchCandidates(query: string): Promise<Candidate[]> {
    if (USE_MOCK_DATA) {
      return MockCandidateService.searchCandidates(query);
    }
    
    try {
      const response: AxiosResponse<ApiResponse<Candidate[]>> = await api.get(`/candidates/search?q=${encodeURIComponent(query)}`);
      return response.data.data;
    } catch (error) {
      console.error('Erreur lors de la recherche des candidats:', error);
      throw error;
    }
  }
}

export default api;