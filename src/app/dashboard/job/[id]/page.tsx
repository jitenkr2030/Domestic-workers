'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { dataStore } from '@/lib/store';
import { formatCurrency, formatTimeAgo, formatDate } from '@/lib/utils';

export default function JobDetailPage() {
  const router = useRouter();
  const params = useParams();
  const { user } = useAuth();
  const [job, setJob] = useState<any>(null);
  const [isApplying, setIsApplying] = useState(false);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    
    const jobId = params.id as string;
    const foundJob = dataStore.getJobById(jobId);
    if (foundJob) {
      setJob(foundJob);
    }
  }, [user, router, params.id]);

  const handleApply = () => {
    if (!user?.workerProfile || !job) return;
    
    setIsApplying(true);
    
    const existingApplication = dataStore.getApplications().find(
      a => a.jobId === job.id && a.workerId === user.workerProfile!.id
    );
    
    if (existingApplication) {
      alert('You have already applied to this job');
      setIsApplying(false);
      return;
    }
    
    dataStore.createApplication({
      jobId: job.id,
      workerId: user.workerProfile.id,
      workerName: user.workerProfile.name,
      clientId: job.clientId,
      message: 'I am interested in this position',
    });
    
    setTimeout(() => {
      setIsApplying(false);
      alert('Application submitted successfully!');
      router.push('/dashboard/applications');
    }, 500);
  };

  if (!user || !job) return null;

  const applications = dataStore.getApplicationsByJobId(job.id);
  const clientProfile = dataStore.getClientProfileById(job.clientId);

  return (
    <div className="max-w-4xl space-y-6">
      <Button variant="outline" size="sm" onClick={() => router.back()}>
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Job Card */}
        <Card padding="lg" className="lg:col-span-2">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold text-gray-900">{job.workType}</h1>
                <Badge variant={job.urgency === 'urgent' ? 'error' : 'info'}>
                  {job.urgency === 'urgent' ? 'Urgent' : 'Normal'}
                </Badge>
              </div>
              <p className="text-gray-500">Posted {formatTimeAgo(job.createdAt)}</p>
            </div>
            <Badge variant={job.status === 'open' ? 'success' : 'default'}>
              {job.status === 'open' ? 'Open' : job.status}
            </Badge>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-semibold text-gray-900">
                {formatCurrency(job.salaryMin)} - {formatCurrency(job.salaryMax)}/day
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-gray-700">{job.location}</span>
              </div>

              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span className="text-gray-700">{job.householdSize}</span>
              </div>

              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-gray-700">{job.workTiming}</span>
              </div>
            </div>
          </div>

          {job.specialRequirements && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="text-sm font-medium text-gray-700 mb-2">Special Requirements</h3>
              <p className="text-gray-600">{job.specialRequirements}</p>
            </div>
          )}

          {user.role === 'worker' && job.status === 'open' && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <Button onClick={handleApply} isLoading={isApplying} className="w-full">
                Apply for this Job
              </Button>
            </div>
          )}
        </Card>

        {/* Client Info */}
        <Card padding="lg">
          <h3 className="text-sm font-medium text-gray-500 mb-4">Posted By</h3>
          <div className="text-center">
            <Avatar name={job.clientName} size="xl" className="mx-auto mb-3" />
            <h4 className="font-semibold text-gray-900">{job.clientName}</h4>
            {clientProfile && (
              <>
                <p className="text-sm text-gray-500 mt-1">{clientProfile.address}</p>
                <p className="text-sm text-gray-500">{clientProfile.preferredArea}</p>
              </>
            )}
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="text-sm font-medium text-gray-500 mb-4">
              Applicants ({applications.length})
            </h3>
            <div className="space-y-3">
              {applications.slice(0, 5).map((app) => {
                const worker = dataStore.getWorkerProfileById(app.workerId);
                return worker ? (
                  <div key={app.id} className="flex items-center gap-3">
                    <Avatar name={worker.name} size="sm" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{worker.name}</p>
                      <p className="text-xs text-gray-500">{worker.experience} years exp</p>
                    </div>
                  </div>
                ) : null;
              })}
              {applications.length > 5 && (
                <p className="text-sm text-gray-500">+{applications.length - 5} more</p>
              )}
              {applications.length === 0 && (
                <p className="text-sm text-gray-500">No applicants yet.</p>
              )}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
