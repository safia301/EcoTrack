import { getCurrentUser } from '@/lib/session';
import AdminDashboard from '@/components/dashboard/admin-dashboard';
import SupportDashboard from '@/components/dashboard/support-dashboard';
import CustomerDashboard from '@/components/dashboard/customer-dashboard';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
    const user = await getCurrentUser();

    if (!user) {
        redirect('/login');
    }
    
    return (
        <>
            <div className="flex items-center justify-between">
                <h1 className="text-lg font-semibold md:text-2xl font-headline">Dashboard</h1>
            </div>
            {user.role === 'admin' && <AdminDashboard />}
            {user.role === 'support' && <SupportDashboard user={user} />}
            {user.role === 'customer' && <CustomerDashboard user={user} />}
        </>
    );
}
