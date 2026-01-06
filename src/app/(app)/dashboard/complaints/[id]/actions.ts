'use server';

import { updateComplaint } from "@/lib/data";
import { Complaint } from "@/lib/definitions";
import { revalidatePath } from "next/cache";

export async function updateComplaintAction(id: string, formData: FormData) {
    try {
        const status = formData.get('status') as Complaint['status'];
        const resolution = formData.get('resolution') as string;
        const assignedToValue = formData.get('assignedTo') as string;
        
        const updateData: Partial<Complaint> = {
            status,
            resolution,
        };

        if (assignedToValue) {
            updateData.assignedTo = assignedToValue === 'unassigned' ? undefined : assignedToValue;
        }
        
        await updateComplaint(id, updateData);

        revalidatePath(`/dashboard/complaints/${id}`);
        revalidatePath('/dashboard');
        
        return { success: true };
    } catch (error) {
        return { success: false, message: 'Failed to update complaint.' };
    }
}
