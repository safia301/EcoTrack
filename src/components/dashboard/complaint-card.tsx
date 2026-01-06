import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Complaint, User } from "@/lib/definitions"
import ComplaintStatusBadge from "./complaint-status-badge"
import Link from "next/link"
import { formatDistanceToNow } from "date-fns"
import { Separator } from "../ui/separator"
import { Button } from "../ui/button"
import { ArrowRight } from "lucide-react"

interface ComplaintCardProps {
    complaint: Complaint;
    userRole: 'admin' | 'support' | 'customer';
    supportUsers?: User[];
}

export default function ComplaintCard({ complaint, userRole, supportUsers }: ComplaintCardProps) {
    return (
        <Card className="hover:shadow-lg transition-shadow duration-200 h-full flex flex-col bg-card">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <CardTitle className="text-lg font-headline leading-tight pr-4 line-clamp-2">{complaint.title}</CardTitle>
                    <ComplaintStatusBadge status={complaint.status} />
                </div>
                <CardDescription>
                    Submitted {formatDistanceToNow(new Date(complaint.submittedAt), { addSuffix: true })}
                </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground line-clamp-3">{complaint.description}</p>
            </CardContent>
            <Separator className="my-4" />
            <CardFooter className="flex justify-between items-center">
                 <p className="text-xs text-muted-foreground">ID: {complaint.id}</p>
                 <Link href={`/dashboard/complaints/${complaint.id}`} aria-label={`View details for complaint ${complaint.title}`}>
                    <Button variant="ghost" size="sm">
                        Details
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </Link>
            </CardFooter>
        </Card>
    )
}
