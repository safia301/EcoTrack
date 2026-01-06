'use client';

import { useTransition } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Complaint, User } from "@/lib/definitions";
import { useToast } from '@/hooks/use-toast';
import { updateComplaintAction } from './actions';
import { Loader2 } from 'lucide-react';

interface UpdateComplaintFormProps {
    complaint: Complaint;
    supportUsers: User[];
    currentUser: User;
}

export default function UpdateComplaintForm({ complaint, supportUsers, currentUser }: UpdateComplaintFormProps) {
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();
    const isAdmin = currentUser.role === 'admin';
    
    const handleSubmit = (formData: FormData) => {
        startTransition(async () => {
            const result = await updateComplaintAction(complaint.id, formData);
            if(result.success) {
                toast({
                    title: 'Complaint Updated',
                    description: 'The complaint details have been saved.',
                });
            } else {
                toast({
                    variant: 'destructive',
                    title: 'Update Failed',
                    description: result.message,
                });
            }
        });
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-xl font-headline">Update Complaint</CardTitle>
            </CardHeader>
            <CardContent>
                <form action={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {isAdmin && (
                            <div className="space-y-2">
                                <Label htmlFor="assignedTo">Assign To</Label>
                                <Select name="assignedTo" defaultValue={complaint.assignedTo}>
                                    <SelectTrigger id="assignedTo">
                                        <SelectValue placeholder="Select a support officer" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="unassigned">Unassigned</SelectItem>
                                        {supportUsers.map(user => (
                                            <SelectItem key={user.id} value={user.id}>{user.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        )}
                        <div className="space-y-2">
                             <Label htmlFor="status">Status</Label>
                            <Select name="status" defaultValue={complaint.status}>
                                <SelectTrigger id="status">
                                    <SelectValue placeholder="Select status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Pending">Pending</SelectItem>
                                    <SelectItem value="In Progress">In Progress</SelectItem>
                                    <SelectItem value="Resolved">Resolved</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    
                    <div className="space-y-2">
                        <Label htmlFor="resolution">Resolution / Comments</Label>
                        <Textarea 
                            id="resolution"
                            name="resolution"
                            placeholder="Add comments or resolution details..."
                            defaultValue={complaint.resolution}
                            rows={4}
                        />
                    </div>

                    <div className="flex justify-end">
                        <Button type="submit" disabled={isPending}>
                            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Save Changes
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    )
}
