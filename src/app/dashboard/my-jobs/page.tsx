'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { Card } from '@/components/ui/card';
import { JobCard } from '@/components/features/job-card';
import { dataStore } from '@/lib/store';

export default function MyJobsPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [jobs, setJobs] = useState<any[]>([]);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    
    if (user.role === 'client' && user.clientProfile) {
      setJobs(dataStore.getJobsByClientId(user.clientProfile.id));
    } else if (user.role === 'worker' && user.workerProfile) {
      setJobs(dataStore.getApplicationsByWorkerId(user.workerProfile.id).map(app => dataStore.getJobById(app.jobId)).filter(Boolean));
    } else if (user.role === 'admin') {
      setJobs(dataStore.getJobs());
    }
  }, [user, router]);

  if (!user) return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          {user.role === 'client' ? 'My Posted Jobs' : 
           user.role === 'worker' ? 'Jobs I Applied For' : 'All Jobs'}
        </h1>
        <p className="text-gray-600">
          {user.role === 'client' ? 'Manage your job postings' : 
           user.role === 'worker' ? 'Track your applications' : 'Manage all job postings'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {jobs.map((job: any) => (
          <JobCard
            key={job.id}
            job={job}
            applicantCount={dataStore.getApplicationsByJobId(job.id).length}
          />
        ))}
        {jobs.length === 0 && (
          <Card className="col-span-full py-12 text-center">
            <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <p className="text-gray-500">
              {user.role === 'client' ? 'You have not posted any jobs yet.' :
               user.role === 'worker' ? 'You have not applied to any jobs yet.' : 'No jobs found.'}
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
