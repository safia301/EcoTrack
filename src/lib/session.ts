import { cookies } from 'next/headers';
import { getUserById } from '@/lib/data';
import type { User } from './definitions';

export async function getCurrentUser(): Promise<User | null> {
    const cookieStore = cookies();
    const userId = cookieStore.get('eco-track-user-id')?.value;
    if (!userId) return null;
    try {
        const user = await getUserById(userId);
        return user || null;
    } catch (error) {
        console.error("Failed to fetch user:", error);
        return null;
    }
}
