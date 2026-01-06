import { getComplaints } from "@/lib/data"
import { User } from "@/lib/definitions"
import ComplaintCard from "./complaint-card"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"

export default async function SupportDashboard({ user }: { user: User }) {
    const allComplaints = await getComplaints()
    const assignedComplaints = allComplaints.filter(c => c.assignedTo === user.id)

    return (
        <div className="flex flex-col gap-4">
             <Card>
                <CardHeader>
                    <CardTitle>My Assigned Complaints</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {assignedComplaints.map(complaint => (
                            <ComplaintCard key={complaint.id} complaint={complaint} userRole="support" />
                        ))}
                    </div>
                    {assignedComplaints.length === 0 && (
                        <div className="text-center py-10 border-2 border-dashed rounded-lg">
                            <h3 className="text-xl font-semibold">No assigned complaints!</h3>
                            <p className="text-muted-foreground">You're all caught up.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
