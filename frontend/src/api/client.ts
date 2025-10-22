export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

if (!API_BASE_URL) {
  // Provide a sensible default for local dev if env is missing
  // You can override with VITE_API_BASE_URL in .env
  // eslint-disable-next-line no-console
  console.warn('VITE_API_BASE_URL is not set. Falling back to http://localhost:8000');
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL || 'http://localhost:8000'}${path}`;
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(init?.headers || {}),
    },
    ...init,
  });

  if (!response.ok) {
    let body: unknown = undefined;
    try {
      body = await response.json();
    } catch {
      // ignore
    }
    throw new Error(
      `API error ${response.status} ${response.statusText}: ${JSON.stringify(body)}`
    );
  }

  // Some delete endpoints return 204 No Content
  if (response.status === 204) return undefined as unknown as T;

  return (await response.json()) as T;
}
