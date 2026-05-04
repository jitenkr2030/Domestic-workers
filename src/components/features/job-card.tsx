'use client';

import React from 'react';
import { Job } from '@/types';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatCurrency, formatTimeAgo, getSkillColor } from '@/lib/utils';
import { useRouter } from 'next/navigation';

interface JobCardProps {
  job: Job;
  showActions?: boolean;
  onApply?: () => void;
  isApplying?: boolean;
  applicantCount?: number;
}

export function JobCard({ job, showActions = false, onApply, isApplying = false, applicantCount = 0 }: JobCardProps) {
  const router = useRouter();

  return (
    <Card hover onClick={() => router.push(`/dashboard/job/${job.id}`)}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-gray-900">{job.workType}</h3>
            <Badge variant={job.urgency === 'urgent' ? 'error' : 'info'} size="sm">
              {job.urgency === 'urgent' ? 'Urgent' : 'Normal'}
            </Badge>
          </div>
          <p className="text-sm text-gray-500">Posted by {job.clientName}</p>
        </div>
        <Badge variant={job.status === 'open' ? 'success' : 'default'} size="sm">
          {job.status === 'open' ? 'Open' : job.status}
        </Badge>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-sm text-gray-700">
            {formatCurrency(job.salaryMin)} - {formatCurrency(job.salaryMax)}/day
          </span>
        </div>

        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="text-sm text-gray-700">{job.location}</span>
        </div>

        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span className="text-sm text-gray-700">{job.householdSize}</span>
        </div>

        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-sm text-gray-700">{job.workTiming}</span>
        </div>
      </div>

      {job.specialRequirements && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-sm text-gray-600">{job.specialRequirements}</p>
        </div>
      )}

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <span>{formatTimeAgo(job.createdAt)}</span>
          {applicantCount > 0 && (
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.768-.293-1.473-.725-2.046M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.768.293-1.473.725-2.046M7 4v2a3 3 0 005.356 1.857M7 4H2v-2a3 3 0 015.356-1.857m0 0a3 3 0 015.356-1.857M7 4v2a3 3 0 005.356-1.857M15 14a3 3 0 10-6 0 3 3 0 006 0z" />
              </svg>
              {applicantCount} {applicantCount === 1 ? 'applicant' : 'applicants'}
            </span>
          )}
        </div>

        {showActions && onApply && (
          <Button
            variant="primary"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onApply();
            }}
            isLoading={isApplying}
          >
            Apply Now
          </Button>
        )}
      </div>
    </Card>
  );
}
