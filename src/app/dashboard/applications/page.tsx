'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/components/ui/avatar';
import { dataStore } from '@/lib/store';
import { formatTimeAgo, getApplicationStatusColor, getApplicationStatusLabel } from '@/lib/utils';

export default function ApplicationsPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [applications, setApplications] = useState<any[]>([]);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    
    if (user.role === 'worker' && user.workerProfile) {
      setApplications(dataStore.getApplicationsByWorkerId(user.workerProfile.id));
    } else {
      router.push('/dashboard');
    }
  }, [user, router]);

  if (!user) return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Applications</h1>
        <p className="text-gray-600">Track the status of your job applications</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {applications.map((application) => {
          const job = dataStore.getJobById(application.jobId);
          if (!job) return null;
          
          return (
            <Card key={application.id} hover onClick={() => router.push(`/dashboard/job/${job.id}`)}>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <Avatar name={job.clientName} size="lg" />
                  <div>
                    <h3 className="font-semibold text-gray-900">{job.workType}</h3>
                    <p className="text-sm text-gray-500">Posted by {job.clientName}</p>
                    <p className="text-sm text-gray-500">{job.location} | {job.householdSize}</p>
                    <p className="text-xs text-gray-400 mt-2">{formatTimeAgo(application.createdAt)}</p>
                  </div>
                </div>
                <Badge className={getApplicationStatusColor(application.status)}>
                  {getApplicationStatusLabel(application.status)}
                </Badge>
              </div>
            </Card>
          );
        })}
        {applications.length === 0 && (
          <Card className="py-12 text-center">
            <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-gray-500 mb-4">You have not applied to any jobs yet.</p>
            <button
              onClick={() => router.push('/dashboard/jobs')}
              className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700"
            >
              Browse Available Jobs
            </button>
          </Card>
        )}
      </div>
    </div>
  );
}
