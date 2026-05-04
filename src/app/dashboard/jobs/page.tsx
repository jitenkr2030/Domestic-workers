'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { JobCard } from '@/components/features/job-card';
import { Button } from '@/components/ui/button';
import { dataStore } from '@/lib/store';
import { SKILLS, DELHI_AREAS } from '@/types';

export default function WorkerJobsPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [jobs, setJobs] = useState(dataStore.getOpenJobs());
  const [filters, setFilters] = useState({
    workType: '',
    location: '',
    salaryMin: '',
    salaryMax: '',
    urgency: '',
  });
  const [applyingJobId, setApplyingJobId] = useState<string | null>(null);

  useEffect(() => {
    if (!user || user.role !== 'worker') {
      router.push('/dashboard');
    }
  }, [user, router]);

  useEffect(() => {
    let filtered = dataStore.getOpenJobs();
    
    if (filters.workType) {
      filtered = filtered.filter(j => j.workType === filters.workType);
    }
    if (filters.location) {
      filtered = filtered.filter(j => j.location === filters.location);
    }
    if (filters.urgency) {
      filtered = filtered.filter(j => j.urgency === filters.urgency);
    }
    if (filters.salaryMin) {
      filtered = filtered.filter(j => j.salaryMin >= parseInt(filters.salaryMin));
    }
    if (filters.salaryMax) {
      filtered = filtered.filter(j => j.salaryMax <= parseInt(filters.salaryMax));
    }
    
    setJobs(filtered);
  }, [filters]);

  const handleApply = (jobId: string) => {
    if (!user?.workerProfile) return;
    
    setApplyingJobId(jobId);
    
    const existingApplication = dataStore.getApplications().find(
      a => a.jobId === jobId && a.workerId === user.workerProfile!.id
    );
    
    if (existingApplication) {
      alert('You have already applied to this job');
      setApplyingJobId(null);
      return;
    }
    
    dataStore.createApplication({
      jobId,
      workerId: user.workerProfile.id,
      workerName: user.workerProfile.name,
      clientId: dataStore.getJobById(jobId)?.clientId || '',
      message: 'I am interested in this position',
    });
    
    setTimeout(() => {
      setApplyingJobId(null);
      alert('Application submitted successfully!');
    }, 500);
  };

  if (!user || user.role !== 'worker') return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Available Jobs</h1>
        <p className="text-gray-600">Find jobs matching your skills and preferences</p>
      </div>

      {/* Filters */}
      <Card padding="md">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <Select
            label="Work Type"
            value={filters.workType}
            onChange={(e) => setFilters({ ...filters, workType: e.target.value })}
            options={[
              { value: '', label: 'All Types' },
              ...SKILLS.map(s => ({ value: s, label: s })),
            ]}
          />
          <Select
            label="Location"
            value={filters.location}
            onChange={(e) => setFilters({ ...filters, location: e.target.value })}
            options={[
              { value: '', label: 'All Areas' },
              ...DELHI_AREAS.map(a => ({ value: a, label: a })),
            ]}
          />
          <Input
            label="Min Salary"
            type="number"
            value={filters.salaryMin}
            onChange={(e) => setFilters({ ...filters, salaryMin: e.target.value })}
            placeholder="₹"
          />
          <Input
            label="Max Salary"
            type="number"
            value={filters.salaryMax}
            onChange={(e) => setFilters({ ...filters, salaryMax: e.target.value })}
            placeholder="₹"
          />
          <Select
            label="Urgency"
            value={filters.urgency}
            onChange={(e) => setFilters({ ...filters, urgency: e.target.value })}
            options={[
              { value: '', label: 'Any' },
              { value: 'urgent', label: 'Urgent Only' },
              { value: 'normal', label: 'Normal Only' },
            ]}
          />
        </div>
        <div className="mt-4 flex justify-end">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setFilters({
              workType: '',
              location: '',
              salaryMin: '',
              salaryMax: '',
              urgency: '',
            })}
          >
            Clear Filters
          </Button>
        </div>
      </Card>

      {/* Jobs List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {jobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            showActions
            onApply={() => handleApply(job.id)}
            isApplying={applyingJobId === job.id}
            applicantCount={dataStore.getApplicationsByJobId(job.id).length}
          />
        ))}
        {jobs.length === 0 && (
          <Card className="col-span-full py-12 text-center">
            <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <p className="text-gray-500">No jobs match your filters.</p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setFilters({
                workType: '',
                location: '',
                salaryMin: '',
                salaryMax: '',
                urgency: '',
              })}
              className="mt-4"
            >
              Clear Filters
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}
