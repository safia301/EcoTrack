import { getComplaintById, getUserById, getUsers } from "@/lib/data"
import { getCurrentUser } from "@/lib/session"
import { notFound, redirect } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { format } from "date-fns"
import ComplaintStatusBadge from "@/components/dashboard/complaint-status-badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import UpdateComplaintForm from "./update-form"

export default async function ComplaintDetailsPage({ params }: { params: { id: string } }) {
    const [complaint, currentUser] = await Promise.all([
        getComplaintById(params.id),
        getCurrentUser()
    ]);
    
    if (!complaint || !currentUser) {
        notFound();
    }
    
    if (currentUser.role === 'customer' && complaint.customerId !== currentUser.id) {
        redirect('/dashboard');
    }

    const [customer, assignedTo, supportUsers] = await Promise.all([
        getUserById(complaint.customerId),
        complaint.assignedTo ? getUserById(complaint.assignedTo) : null,
        currentUser.role === 'admin' ? getUsers('support') : []
    ]);

    if (!customer) {
        notFound();
    }

    const canUpdate = currentUser.role === 'admin' || currentUser.role === 'support';

    return (
        <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-4">
            <div className="md:col-span-2 lg:col-span-3 space-y-6">
                <Card>
                    <CardHeader>
                        <div className="flex justify-between items-start gap-4">
                            <CardTitle className="text-2xl font-headline">{complaint.title}</CardTitle>
                            <ComplaintStatusBadge status={complaint.status} />
                        </div>
                        <CardDescription>
                            Submitted on {format(new Date(complaint.submittedAt), "MMMM d, yyyy 'at' h:mm a")}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="whitespace-pre-wrap text-foreground/80">{complaint.description}</p>
                    </CardContent>
                </Card>

                {canUpdate && (
                    <UpdateComplaintForm 
                        complaint={complaint} 
                        supportUsers={supportUsers} 
                        currentUser={currentUser}
                    />
                )}

                 {complaint.resolution && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-xl font-headline">Resolution</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="whitespace-pre-wrap text-foreground/80">{complaint.resolution}</p>
                        </CardContent>
                    </Card>
                )}
            </div>

            <div className="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-xl font-headline">Customer</CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center gap-4">
                        <Avatar>
                            {customer.avatarUrl && <AvatarImage src={customer.avatarUrl} alt={customer.name} />}
                            <AvatarFallback>{customer.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold">{customer.name}</p>
                            <p className="text-sm text-muted-foreground">{customer.email}</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="text-xl font-headline">Assigned To</CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center gap-4">
                        {assignedTo ? (
                            <>
                                <Avatar>
                                    {assignedTo.avatarUrl && <AvatarImage src={assignedTo.avatarUrl} alt={assignedTo.name} />}
                                    <AvatarFallback>{assignedTo.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold">{assignedTo.name}</p>
                                    <p className="text-sm text-muted-foreground">{assignedTo.email}</p>
                                </div>
                            </>
                        ) : (
                            <p className="text-sm text-muted-foreground">Not yet assigned</p>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
