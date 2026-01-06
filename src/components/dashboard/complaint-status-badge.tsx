import { Badge } from "@/components/ui/badge";
import { Complaint } from "@/lib/definitions";
import { cn } from "@/lib/utils";
import { Circle, RefreshCw, CheckCircle2 } from "lucide-react";

export default function ComplaintStatusBadge({ status }: { status: Complaint['status'] }) {
    const statusConfig = {
        'Pending': {
            label: 'Pending',
            className: 'bg-yellow-400 border-yellow-400 text-yellow-900 hover:bg-yellow-400/90',
            icon: <Circle className="mr-1 h-3 w-3" />
        },
        'In Progress': {
            label: 'In Progress',
            className: 'bg-blue-400 border-blue-400 text-blue-900 hover:bg-blue-400/90',
            icon: <RefreshCw className="mr-1 h-3 w-3 animate-spin" />
        },
        'Resolved': {
            label: 'Resolved',
            className: 'bg-green-400 border-green-400 text-green-900 hover:bg-green-400/90',
            icon: <CheckCircle2 className="mr-1 h-3 w-3" />
        }
    };

    const config = statusConfig[status];

    return (
        <Badge className={cn("shrink-0", config.className)}>
            {config.icon}
            {config.label}
        </Badge>
    );
}
