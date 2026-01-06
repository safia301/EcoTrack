'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getUserByEmail } from './data';

export async function authenticate(formData: FormData) {
  const email = formData.get('email') as string;
  
  try {
    const user = await getUserByEmail(email);
    if (!user) {
      return 'Invalid email address. Please try again.';
    }
    
    // In a real app, you would also validate the password here.
    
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
