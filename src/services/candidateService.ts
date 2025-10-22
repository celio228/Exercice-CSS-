import axios from 'axios';
import { Candidate, CandidateFormData, ApiResponse, CandidateListResponse } from '../types/Candidate';

// Configuration de l'URL de base de votre API Laravel
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Intercepteur pour gérer les erreurs globalement
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('Erreur API:', error);
    return Promise.reject(error);
  }
);

export class CandidateService {
  /**
   * Récupère la liste de tous les candidats
   */
  static async getAllCandidates(): Promise<Candidate[]> {
    try {
      const response = await api.get<CandidateListResponse>('/candidates');
      return response.data.data;
    } catch (error) {
      console.error('Erreur lors de la récupération des candidats:', error);
      throw error;
    }
  }

  /**
   * Récupère un candidat par son ID
   */
  static async getCandidateById(id: number): Promise<Candidate> {
    try {
      const response = await api.get<ApiResponse<Candidate>>(`/candidates/${id}`);
      return response.data.data;
    } catch (error) {
      console.error(`Erreur lors de la récupération du candidat ${id}:`, error);
      throw error;
    }
  }

  /**
   * Crée un nouveau candidat
   */
  static async createCandidate(candidateData: CandidateFormData): Promise<Candidate> {
    try {
      const response = await api.post<ApiResponse<Candidate>>('/candidates', candidateData);
      return response.data.data;
    } catch (error) {
      console.error('Erreur lors de la création du candidat:', error);
      throw error;
    }
  }

  /**
   * Met à jour un candidat existant
   */
  static async updateCandidate(id: number, candidateData: Partial<CandidateFormData>): Promise<Candidate> {
    try {
      const response = await api.put<ApiResponse<Candidate>>(`/candidates/${id}`, candidateData);
      return response.data.data;
    } catch (error) {
      console.error(`Erreur lors de la mise à jour du candidat ${id}:`, error);
      throw error;
    }
  }

  /**
   * Supprime un candidat
   */
  static async deleteCandidate(id: number): Promise<void> {
    try {
      await api.delete(`/candidates/${id}`);
    } catch (error) {
      console.error(`Erreur lors de la suppression du candidat ${id}:`, error);
      throw error;
    }
  }
}

export default CandidateService;