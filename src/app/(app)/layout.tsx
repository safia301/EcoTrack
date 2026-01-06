import { getCurrentUser } from '@/lib/session';
import { redirect } from 'next/navigation';
import AppSidebar from '@/components/layout/sidebar';
import AppHeader from '@/components/layout/header';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/login');
  }

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <AppSidebar user={user} />
      <div className="flex flex-col">
        <AppHeader user={user} />
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-muted/40">
          {children}
        </main>
      </div>
    </div>
  );
}
