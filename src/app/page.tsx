"use client";

import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Search, Users } from 'lucide-react';
import type { Job, NetworkContact } from '@/lib/types';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';


// Mock Data
const mockJobs: Job[] = [
  { id: '1', title: 'Frontend Developer', company: 'Innovate Inc.', type: 'Full-time', term: 'Permanent', description: 'Developing and maintaining user-facing features.', email: 'hr@innovate.com', active: true, applicantIds: ['1', '3'] },
  { id: '2', title: 'Backend Engineer', company: 'Data Solutions', type: 'Full-time', term: 'Permanent', description: 'Building server-side logic and APIs.', email: 'careers@datasolutions.com', active: true, applicantIds: [] },
  { id: '3', title: 'UX/UI Designer', company: 'Creative Minds', type: 'Part-time', term: '6 Months', description: 'Designing user-friendly interfaces.', email: 'jobs@creativeminds.io', active: true, applicantIds: ['2'] },
  { id: '4', title: 'Product Manager Intern', company: 'Innovate Inc.', type: 'Internship', term: '3 Months', description: 'Assisting the product team.', email: 'interns@innovate.com', active: false },
  { id: '5', title: 'DevOps Specialist', company: 'CloudBase', type: 'Full-time', term: 'Permanent', description: 'Managing cloud infrastructure and CI/CD pipelines.', email: 'devops@cloudbase.com', active: true, applicantIds: ['1'] },
];

const mockConnections: NetworkContact[] = [
  { id: '1', name: 'Alice Johnson', howYouKnow: 'Lead Engineer at Data Solutions', avatarUrl: 'https://placehold.co/100x100.png', isFavorite: true, phone: '123-456-7890' },
  { id: '2', name: 'Bob Williams', howYouKnow: 'Designer at Creative Minds', avatarUrl: 'https://placehold.co/100x100.png', isFavorite: false, phone: '123-456-7890' },
  { id: '3', name: 'Charlie Brown', howYouKnow: 'CTO at CloudBase', avatarUrl: 'https://placehold.co/100x100.png', isFavorite: false, phone: '123-456-7890' },
];

export default function JobsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [jobTypeFilter, setJobTypeFilter] = useState<string>('all');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value.toLowerCase());
  };

  const filteredJobs = mockJobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm) || job.company.toLowerCase().includes(searchTerm);
    const matchesType = jobTypeFilter === 'all' || job.type === jobTypeFilter;
    return matchesSearch && matchesType;
  });
  
  const activeJobs = filteredJobs.filter(job => job.active);

  const getApplicantsForJob = (job: Job | null): NetworkContact[] => {
    if (!job || !job.applicantIds) {
      return [];
    }
    return mockConnections.filter(contact => job.applicantIds!.includes(contact.id));
  };
  
  const applicantsForSelectedJob = getApplicantsForJob(selectedJob);

  return (
    <div className="flex flex-col h-full">
      <PageHeader title="Available Positions" />
      <main className="flex-1 p-4 sm:p-6 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Filter Jobs</CardTitle>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search by title or company..." className="pl-10" onChange={handleSearchChange} />
              </div>
              <Select value={jobTypeFilter} onValueChange={setJobTypeFilter}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Full-time">Full-time</SelectItem>
                  <SelectItem value="Part-time">Part-time</SelectItem>
                  <SelectItem value="Internship">Internship</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="border rounded-lg overflow-hidden">
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Position</TableHead>
                    <TableHead className="hidden md:table-cell">Company</TableHead>
                    <TableHead className="hidden sm:table-cell">Type</TableHead>
                    <TableHead className="hidden md:table-cell">Term</TableHead>
                    <TableHead><span className="sr-only">Actions</span></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {activeJobs.length > 0 ? (
                    activeJobs.map((job) => (
                        <TableRow key={job.id}>
                        <TableCell>
                            <div className="font-medium">{job.title}</div>
                            <div className="text-sm text-muted-foreground md:hidden">{job.company}</div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">{job.company}</TableCell>
                        <TableCell className="hidden sm:table-cell">
                          <Badge variant={
                            job.type === 'Full-time' ? 'default' : job.type === 'Part-time' ? 'secondary' : 'outline'
                          } className="capitalize">{job.type}</Badge>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">{job.term}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="outline" size="sm" onClick={() => setSelectedJob(job)}>
                            Details
                          </Button>
                        </TableCell>
                        </TableRow>
                    ))
                    ) : (
                    <TableRow>
                        <TableCell colSpan={5} className="text-center h-24">
                        No jobs found.
                        </TableCell>
                    </TableRow>
                    )}
                </TableBody>
                </Table>
            </div>
          </CardContent>
        </Card>
      </main>

      {selectedJob && (
        <Dialog open={!!selectedJob} onOpenChange={(isOpen) => !isOpen && setSelectedJob(null)}>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>{selectedJob.title}</DialogTitle>
              <DialogDescription>{selectedJob.company} - {selectedJob.type} ({selectedJob.term})</DialogDescription>
            </DialogHeader>
            <div className="py-4 space-y-4">
              <div>
                <h4 className="font-semibold text-sm mb-2">Job Description</h4>
                <p className="text-sm text-foreground">{selectedJob.description}</p>
              </div>
              <Separator />
               <div>
                <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                  <Users className="w-4 h-4 text-muted-foreground"/>
                  Applicants in your Network
                </h4>
                {applicantsForSelectedJob.length > 0 ? (
                  <div className="space-y-3">
                    {applicantsForSelectedJob.map(applicant => (
                      <div key={applicant.id} className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarImage src={applicant.avatarUrl} alt={applicant.name} data-ai-hint="person portrait" />
                          <AvatarFallback>{applicant.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">{applicant.name}</p>
                          <p className="text-xs text-muted-foreground">{applicant.howYouKnow}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                   <p className="text-sm text-muted-foreground italic">None of your connections have applied for this job yet.</p>
                )}
              </div>
              <Separator />
              <div>
                <h4 className="font-semibold text-sm">Contact</h4>
                <a href={`mailto:${selectedJob.email}`} className="text-sm text-primary hover:underline">
                  {selectedJob.email}
                </a>
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Close</Button>
              </DialogClose>
              <Button onClick={() => window.location.href = `mailto:${selectedJob.email}`}>Apply Now</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
