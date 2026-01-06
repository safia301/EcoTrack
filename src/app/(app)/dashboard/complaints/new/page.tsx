import { getCurrentUser } from "@/lib/session"
import { redirect } from "next/navigation";
import ComplaintForm from "./complaint-form";

export default async function NewComplaintPage() {
    const user = await getCurrentUser();

    if (!user) {
        redirect('/login');
    }
    
    if (user.role !== 'customer') {
        redirect('/dashboard');
    }

    return <ComplaintForm customerId={user.id} />
}
