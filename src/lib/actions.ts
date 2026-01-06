'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getUserByEmail } from './data';

export async function authenticate(
  prevState: string | undefined,
  formData: FormData
) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  
  try {
    const user = await getUserByEmail(email);
    if (!user) {
      return 'Invalid email or password. Please try again.';
    }
    
    // In a real app, you would use a secure password hashing and comparison library.
    if (user.password !== password) {
      return 'Invalid email or password. Please try again.';
    }
    
    cookies().set('eco-track-user-id', user.id, { httpOnly: true, path: '/' });
  } catch (error) {
    if ((error as Error).message.includes('CredentialsSignin')) {
      return 'CredentialSignin';
    }
    return 'An unexpected error occurred.';
  }
  redirect('/dashboard');
}

export async function logout() {
    cookies().delete('eco-track-user-id');
    redirect('/login');
}
