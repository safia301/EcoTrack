'use client';
import { useTransition } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { createComplaintAction } from './actions';
import { useRouter } from 'next/navigation';

export default function ComplaintForm({ customerId }: { customerId: string }) {
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();
    const router = useRouter();

    const handleSubmit = (formData: FormData) => {
        formData.append('customerId', customerId);
        startTransition(async () => {
            const result = await createComplaintAction(formData);
            if (result.success && result.newComplaintId) {
                toast({
                    title: 'Complaint Submitted',
                    description: 'Your support ticket has been created successfully.',
                });
                router.push(`/dashboard`);
            } else {
                 toast({
                    variant: 'destructive',
                    title: 'Submission Failed',
                    description: result.message,
                });
            }
        });
    }

    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle className="text-2xl font-headline">Submit a New Complaint</CardTitle>
                <CardDescription>
                    Please provide as much detail as possible so we can assist you effectively.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form action={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="title">Title</Label>
                        <Input id="title" name="title" placeholder="e.g., Solar panel issue" required />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                            id="description"
                            name="description"
                            placeholder="Describe the issue in detail..."
                            required
                            rows={8}
                        />
                    </div>
                    <div className="flex justify-end">
                        <Button type="submit" disabled={isPending}>
                            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Submit Complaint
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    )
}
