'use client';

import React from 'react';
import { WorkerProfile } from '@/types';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  getVerificationStatusColor,
  getVerificationStatusLabel,
  getAvailabilityColor,
  getAvailabilityLabel,
  formatCurrency,
  getSkillColor,
} from '@/lib/utils';
import { useRouter } from 'next/navigation';

interface WorkerCardProps {
  worker: WorkerProfile;
  showActions?: boolean;
  onApply?: () => void;
  isApplying?: boolean;
}

export function WorkerCard({ worker, showActions = false, onApply, isApplying = false }: WorkerCardProps) {
  const router = useRouter();

  return (
    <Card hover onClick={() => router.push(`/dashboard/worker/${worker.id}`)}>
      <div className="flex items-start gap-4">
        <div className="relative">
          <Avatar name={worker.name} size="lg" />
          <div
            className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${getAvailabilityColor(worker.availability)}`}
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-gray-900">{worker.name}</h3>
            {worker.kycStatus === 'verified' && (
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5 mb-2">
            {worker.skills.map((skill) => (
              <span
                key={skill}
                className={`px-2 py-0.5 rounded-full text-xs font-medium ${getSkillColor(skill)}`}
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500">
            <span>{worker.experience} years exp</span>
            <span>{worker.preferredLocation}</span>
            <span className="font-medium text-gray-700">
              {formatCurrency(worker.hourlyRate)}/day
            </span>
          </div>

          <div className="flex items-center gap-3 mt-3">
            <Badge
              variant={
                worker.kycStatus === 'verified' ? 'success' :
                worker.kycStatus === 'pending' ? 'warning' : 'error'
              }
              size="sm"
            >
              KYC {getVerificationStatusLabel(worker.kycStatus)}
            </Badge>
            <Badge
              variant={
                worker.policeVerification === 'verified' ? 'success' :
                worker.policeVerification === 'pending' ? 'warning' : 'error'
              }
              size="sm"
            >
              Police {getVerificationStatusLabel(worker.policeVerification)}
            </Badge>
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-sm font-medium text-gray-700">{worker.trustScore.toFixed(1)}</span>
            </div>
          </div>
        </div>
      </div>

      {showActions && (
        <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/dashboard/worker/${worker.id}`);
            }}
          >
            View Profile
          </Button>
          {onApply && (
            <Button
              variant="primary"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                onApply();
              }}
              isLoading={isApplying}
            >
              Apply
            </Button>
          )}
        </div>
      )}
    </Card>
  );
}
