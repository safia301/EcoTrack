import { getComplaints, getUsers } from "@/lib/data"
import ComplaintCard from "./complaint-card"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default async function AdminDashboard() {
    const allComplaints = await getComplaints()
    const supportUsers = await getUsers('support');

    const unassigned = allComplaints.filter(c => !c.assignedTo);
    const pending = allComplaints.filter(c => c.status === 'Pending');
    const inProgress = allComplaints.filter(c => c.status === 'In Progress');
    
    return (
        <div className="flex flex-col gap-4">
             <Tabs defaultValue="all">
                <div className="flex items-center">
                    <TabsList>
                        <TabsTrigger value="all">All</TabsTrigger>
                        <TabsTrigger value="unassigned">Unassigned</TabsTrigger>
                        <TabsTrigger value="pending">Pending</TabsTrigger>
                        <TabsTrigger value="in-progress">In Progress</TabsTrigger>
                    </TabsList>
                </div>
                <TabsContent value="all">
                    <Card>
                        <CardHeader>
                            <CardTitle>All Complaints</CardTitle>
                            <CardDescription>An overview of every complaint in the system.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {allComplaints.map(complaint => (
                                <ComplaintCard key={complaint.id} complaint={complaint} userRole="admin" supportUsers={supportUsers} />
                            ))}
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="unassigned">
                     <Card>
                        <CardHeader>
                            <CardTitle>Unassigned Complaints</CardTitle>
                             <CardDescription>These complaints need to be assigned to a support officer.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {unassigned.map(complaint => (
                                <ComplaintCard key={complaint.id} complaint={complaint} userRole="admin" supportUsers={supportUsers} />
                            ))}
                             {unassigned.length === 0 && <p className="text-muted-foreground col-span-full text-center p-8">No unassigned complaints.</p>}
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="pending">
                     <Card>
                        <CardHeader>
                            <CardTitle>Pending Complaints</CardTitle>
                             <CardDescription>These complaints are awaiting action.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {pending.map(complaint => (
                                <ComplaintCard key={complaint.id} complaint={complaint} userRole="admin" supportUsers={supportUsers} />
                            ))}
                            {pending.length === 0 && <p className="text-muted-foreground col-span-full text-center p-8">No pending complaints.</p>}
                        </CardContent>
                    </Card>
                </TabsContent>
                 <TabsContent value="in-progress">
                     <Card>
                        <CardHeader>
                            <CardTitle>In Progress Complaints</CardTitle>
                             <CardDescription>These complaints are actively being worked on.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {inProgress.map(complaint => (
                                <ComplaintCard key={complaint.id} complaint={complaint} userRole="admin" supportUsers={supportUsers} />
                            ))}
                            {inProgress.length === 0 && <p className="text-muted-foreground col-span-full text-center p-8">No complaints in progress.</p>}
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}
