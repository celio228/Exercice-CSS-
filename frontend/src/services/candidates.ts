import { api } from '../lib/api';
import type { Candidate, CandidateBase } from '../types';

export interface CandidateCreateInput extends CandidateBase {
  profileImageFile?: File | null;
}

export interface CandidateUpdateInput extends Partial<CandidateBase> {
  profileImageFile?: File | null;
}

const endpoint = '/candidates';

function toApiPayload(input: CandidateBase): Record<string, any> {
  return {
    first_name: input.firstName,
    last_name: input.lastName,
    nationality: input.nationality,
    age: input.age,
    weight_kg: input.weightKg,
    height_cm: input.heightCm,
    short_bio: input.shortBio,
    full_bio: input.fullBio,
    // also include camelCase for flexibility with various backends
    firstName: input.firstName,
    lastName: input.lastName,
    weightKg: input.weightKg,
    heightCm: input.heightCm,
    shortBio: input.shortBio,
    fullBio: input.fullBio,
  };
}

function fromApi(data: any): Candidate {
  return {
    id: data.id ?? data.ID ?? data.uuid ?? 0,
    firstName: data.first_name ?? data.firstName ?? '',
    lastName: data.last_name ?? data.lastName ?? '',
    nationality: data.nationality ?? '',
    age: Number(data.age ?? 0),
    weightKg: Number(data.weight_kg ?? data.weightKg ?? 0),
    heightCm: Number(data.height_cm ?? data.heightCm ?? 0),
    shortBio: data.short_bio ?? data.shortBio ?? '',
    fullBio: data.full_bio ?? data.fullBio ?? '',
    profileImageUrl:
      data.profile_image_url ?? data.profile_image ?? data.profileImageUrl ?? null,
    createdAt: data.created_at ?? data.createdAt,
    updatedAt: data.updated_at ?? data.updatedAt,
  };
}

export async function listCandidates(): Promise<Candidate[]> {
  const res = await api.get(endpoint);
  const raw = (res.data?.data ?? res.data) as any[];
  return Array.isArray(raw) ? raw.map(fromApi) : [];
}

export async function getCandidate(id: number | string): Promise<Candidate> {
  const res = await api.get(`${endpoint}/${id}`);
  const raw = res.data?.data ?? res.data;
  return fromApi(raw);
}

export async function createCandidate(
  input: CandidateCreateInput
): Promise<Candidate> {
  const form = new FormData();
  const payload = toApiPayload(input);
  Object.entries(payload).forEach(([k, v]) => {
    form.append(k, String(v ?? ''));
  });
  if (input.profileImageFile) {
    form.append('profile_image', input.profileImageFile);
  }
  const res = await api.post(endpoint, form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  const raw = res.data?.data ?? res.data;
  return fromApi(raw);
}

export async function updateCandidate(
  id: number | string,
  input: CandidateUpdateInput
): Promise<Candidate> {
  const form = new FormData();
  const payload = toApiPayload({
    firstName: input.firstName ?? '',
    lastName: input.lastName ?? '',
    nationality: input.nationality ?? '',
    age: Number(input.age ?? 0),
    weightKg: Number(input.weightKg ?? 0),
    heightCm: Number(input.heightCm ?? 0),
    shortBio: input.shortBio ?? '',
    fullBio: input.fullBio ?? '',
    profileImageUrl: input.profileImageUrl ?? null,
  });
  Object.entries(payload).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') form.append(k, String(v));
  });
  if (input.profileImageFile) {
    form.append('profile_image', input.profileImageFile);
  }
  // Some Laravel apps require method spoofing when using form-data; try real PUT first
  const res = await api.put(`${endpoint}/${id}`, form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  const raw = res.data?.data ?? res.data;
  return fromApi(raw);
}

export async function deleteCandidate(id: number | string): Promise<void> {
  await api.delete(`${endpoint}/${id}`);
}
