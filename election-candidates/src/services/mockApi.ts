import { Candidate, CreateCandidateRequest, UpdateCandidateRequest } from '../types/Candidate';
import { mockCandidates, getMockCandidateById, searchMockCandidates } from '../data/mockCandidates';

// Simulation d'un délai réseau
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export class MockCandidateService {
  private static candidates: Candidate[] = [...mockCandidates];
  private static nextId = 6;

  static async getAllCandidates(): Promise<Candidate[]> {
    await delay(500); // Simulation du délai réseau
    return [...this.candidates];
  }

  static async getCandidateById(id: number): Promise<Candidate> {
    await delay(300);
    const candidate = getMockCandidateById(id);
    if (!candidate) {
      throw new Error('Candidat non trouvé');
    }
    return candidate;
  }

  static async createCandidate(candidateData: CreateCandidateRequest): Promise<Candidate> {
    await delay(800);
    const newCandidate: Candidate = {
      id: this.nextId++,
      ...candidateData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.candidates.push(newCandidate);
    return newCandidate;
  }

  static async updateCandidate(id: number, candidateData: Partial<CreateCandidateRequest>): Promise<Candidate> {
    await delay(600);
    const index = this.candidates.findIndex(c => c.id === id);
    if (index === -1) {
      throw new Error('Candidat non trouvé');
    }
    
    this.candidates[index] = {
      ...this.candidates[index],
      ...candidateData,
      updatedAt: new Date().toISOString()
    };
    
    return this.candidates[index];
  }

  static async deleteCandidate(id: number): Promise<void> {
    await delay(400);
    const index = this.candidates.findIndex(c => c.id === id);
    if (index === -1) {
      throw new Error('Candidat non trouvé');
    }
    this.candidates.splice(index, 1);
  }

  static async searchCandidates(query: string): Promise<Candidate[]> {
    await delay(300);
    return searchMockCandidates(query);
  }
}