import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getComplaints } from "@/lib/data"
import { getCurrentUser } from "@/lib/session"
import { redirect } from "next/navigation"
import ReportsChart from "@/components/dashboard/reports-chart";
import { Complaint } from "@/lib/definitions";

export default async function ReportsPage() {
    const user = await getCurrentUser();
    if (!user || user.role !== 'admin') {
        redirect('/dashboard');
    }

    const complaints = await getComplaints();

    const statusCounts = complaints.reduce((acc, complaint) => {
        acc[complaint.status] = (acc[complaint.status] || 0) + 1;
        return acc;
    }, {} as Record<Complaint['status'], number>);
    
    const chartData = [
        { status: 'Pending', total: statusCounts.Pending || 0 },
        { status: 'In Progress', total: statusCounts['In Progress'] || 0 },
        { status: 'Resolved', total: statusCounts.Resolved || 0 },
    ];

    const totalComplaints = complaints.length;

    return (
        <div className="space-y-6">
            <h1 className="text-lg font-semibold md:text-2xl font-headline">Reports & Analytics</h1>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Total Complaints
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalComplaints}</div>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Pending
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{statusCounts.Pending || 0}</div>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Resolved
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{statusCounts.Resolved || 0}</div>
                    </CardContent>
                </Card>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Complaints by Status</CardTitle>
                </CardHeader>
                <CardContent>
                    <ReportsChart data={chartData} />
                </CardContent>
            </Card>
        </div>
    )
}
