export class HttpError extends Error {
  constructor(public status: number) {
    super('HTTP ' + status)
  }
}
export function createClient(base: string) {
  return async function get<T>(path: string): Promise<T> {
    const response = await fetch(new URL(path, base), { signal: AbortSignal.timeout(15000) })
    if (!response.ok) throw new HttpError(response.status)
    return response.json() as Promise<T>
  }
}
