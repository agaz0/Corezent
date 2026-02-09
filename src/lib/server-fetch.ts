import { headers } from "next/headers";

export function getBaseUrl() {
  const base = process.env.NEXT_PUBLIC_SITE_URL;
  if (base) return base;

  const headerList = headers();
  const host = headerList.get("host") || "localhost:3000";
  const proto = headerList.get("x-forwarded-proto") || "http";
  return `${proto}://${host}`;
}

export async function fetchFromApi<T>(path: string, revalidate = 60): Promise<T> {
  const baseUrl = getBaseUrl();
  const response = await fetch(`${baseUrl}${path}`, {
    next: { revalidate }
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch ${path}`);
  }

  return response.json() as Promise<T>;
}
