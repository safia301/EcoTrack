'use server';

import { addUser, getUserByEmail } from "@/lib/data";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from 'next/navigation';

type RegisterState = {
    success: boolean;
    message?: string;
};

export async function registerUser(prevState: RegisterState, formData: FormData): Promise<RegisterState> {
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    if (!name || !email || !password) {
        return { success: false, message: 'Please fill in all fields.' };
    }

    try {
        const existingUser = await getUserByEmail(email);
        if (existingUser) {
            return { success: false, message: 'An account with this email already exists.' };
        }

        const newUser = await addUser({
            name,
            email,
            password,
            role: 'customer',
        });
        
        cookies().set('eco-track-user-id', newUser.id, { httpOnly: true, path: '/' });
        
        // This revalidate is important for data freshness, but the redirect will be handled by the client
        revalidatePath('/dashboard');
        
        return { success: true };
    } catch (error) {
        console.error(error);
        return { success: false, message: 'An unexpected error occurred. Please try again.' };
    }
}
