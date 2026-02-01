import { cookies } from 'next/headers';

// Серверная функция для чтения cookies
export async function getServerCookie(name: string): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(name)?.value;
}