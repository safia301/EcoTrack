'use server';

import { addComplaint } from "@/lib/data";
import { revalidatePath } from "next/cache";

export async function createComplaintAction(formData: FormData) {
    try {
        const title = formData.get('title') as string;
        const description = formData.get('description') as string;
        const customerId = formData.get('customerId') as string;

        if (!title || !description || !customerId) {
            return { success: false, message: 'Missing required fields.' };
        }

        const newComplaint = await addComplaint({ title, description, customerId });
        
        revalidatePath('/dashboard');
        revalidatePath(`/dashboard/complaints/${newComplaint.id}`);
        return { success: true, newComplaintId: newComplaint.id };
    } catch (error) {
        return { success: false, message: 'Failed to create complaint.' };
    }
}
