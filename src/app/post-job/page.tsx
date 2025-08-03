"use client";

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect } from 'react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { createJob } from '@/lib/actions';
import { Loader2 } from 'lucide-react';

const initialState = {
  message: '',
};

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending} className="w-full sm:w-auto">
            {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Post Job
        </Button>
    );
}

export default function PostJobPage() {
  const [state, formAction] = useFormState(createJob, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
      if (state.errors) {
        toast({
          variant: 'destructive',
          title: 'Error Submitting Form',
          description: state.message,
        });
      } else {
        toast({
          title: 'Success!',
          description: state.message,
        });
        // In a real app with `react-hook-form`, you'd call reset() here.
        // With `useFormState`, the form needs to be reset manually if desired.
      }
    }
  }, [state, toast]);

  return (
    <div className="flex flex-col h-full">
      <PageHeader title="Post a New Job" />
      <main className="flex-1 p-4 sm:p-6">
        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle>Job Details</CardTitle>
            <CardDescription>Fill out the form below to post a new job opportunity.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Position Title</Label>
                  <Input id="title" name="title" placeholder="e.g. Senior Software Engineer" required />
                  {state.errors?.title && <p className="text-sm font-medium text-destructive mt-1">{state.errors.title}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input id="company" name="company" placeholder="e.g. Acme Corporation" required />
                  {state.errors?.company && <p className="text-sm font-medium text-destructive mt-1">{state.errors.company}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <Label htmlFor="jobType">Job Type</Label>
                    <Select name="jobType" defaultValue="Full-time">
                      <SelectTrigger id="jobType">
                        <SelectValue placeholder="Select job type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Full-time">Full-time</SelectItem>
                        <SelectItem value="Part-time">Part-time</SelectItem>
                        <SelectItem value="Internship">Internship</SelectItem>
                      </SelectContent>
                    </Select>
                    {state.errors?.jobType && <p className="text-sm font-medium text-destructive mt-1">{state.errors.jobType}</p>}
                 </div>
                 <div className="space-y-2">
                    <Label htmlFor="term">Term</Label>
                    <Input id="term" name="term" placeholder="e.g. Permanent, 6-month contract" required />
                    {state.errors?.term && <p className="text-sm font-medium text-destructive mt-1">{state.errors.term}</p>}
                 </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" name="description" placeholder="Describe the role, responsibilities, and qualifications." required rows={5} />
                {state.errors?.description && <p className="text-sm font-medium text-destructive mt-1">{state.errors.description}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="contactEmail">Contact Email</Label>
                <Input id="contactEmail" name="contactEmail" type="email" placeholder="e.g. careers@example.com" required />
                {state.errors?.contactEmail && <p className="text-sm font-medium text-destructive mt-1">{state.errors.contactEmail}</p>}
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <Switch id="active" name="active" defaultChecked />
                <Label htmlFor="active">Position is active and visible</Label>
              </div>
              
              <div className="flex justify-end pt-4">
                <SubmitButton />
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
