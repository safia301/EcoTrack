import { getComplaints } from "@/lib/data"
import { User } from "@/lib/definitions"
import ComplaintCard from "./complaint-card"
import Link from "next/link"
import { Button } from "../ui/button"
import { PlusCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"

export default async function CustomerDashboard({ user }: { user: User }) {
    const allComplaints = await getComplaints()
    const userComplaints = allComplaints.filter(c => c.customerId === user.id)

    return (
        <div className="flex flex-col gap-4">
             <div className="flex items-center">
                <div className="ml-auto flex items-center gap-2">
                    <Link href="/dashboard/complaints/new">
                        <Button size="sm">
                            <PlusCircle className="h-4 w-4 mr-2" />
                            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                                New Complaint
                            </span>
                        </Button>
                    </Link>
                </div>
            </div>
             <Card>
                <CardHeader>
                    <CardTitle>My Complaints</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {userComplaints.map(complaint => (
                            <ComplaintCard key={complaint.id} complaint={complaint} userRole="customer" />
                        ))}
                    </div>
                    {userComplaints.length === 0 && (
                        <div className="text-center py-10 border-2 border-dashed rounded-lg">
                            <h3 className="text-xl font-semibold">No complaints yet!</h3>
                            <p className="text-muted-foreground">Submit a new complaint to get started.</p>
                        </div>
                    )}
                </CardContent>
             </Card>
        </div>
    )
}
