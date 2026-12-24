/**
 * Central API client placeholder.
 *
 * Before integration:
 * 1. Inspect the backend's actual routes and request/response models.
 * 2. Replace the example path names below with verified endpoints.
 * 3. Keep secrets server-side; never expose private API keys in NEXT_PUBLIC_*.
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "");

export class ApiError extends Error {
  constructor(message: string, public readonly status?: number) {
    super(message);
    this.name = "ApiError";
  }
}

export async function apiRequest<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  if (!API_BASE_URL) {
    throw new ApiError(
      "Backend API is not configured. Set NEXT_PUBLIC_API_BASE_URL in .env.local.",
    );
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new ApiError(
      body || `Backend request failed with status ${response.status}.`,
      response.status,
    );
  }

  return (await response.json()) as T;
}
