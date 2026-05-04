'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { dataStore } from '@/lib/store';
import {
  getVerificationStatusColor,
  getVerificationStatusLabel,
  getAvailabilityColor,
  getAvailabilityLabel,
  formatCurrency,
  formatDate,
  getSkillColor,
} from '@/lib/utils';

export default function WorkerDetailPage() {
  const router = useRouter();
  const params = useParams();
  const { user } = useAuth();
  const [worker, setWorker] = useState<any>(null);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    
    const workerId = params.id as string;
    const foundWorker = dataStore.getWorkerProfileById(workerId);
    if (foundWorker) {
      setWorker(foundWorker);
    }
  }, [user, router, params.id]);

  if (!user || !worker) return null;

  const userAccount = dataStore.getUserById(worker.userId);

  return (
    <div className="max-w-4xl space-y-6">
      <Button variant="outline" size="sm" onClick={() => router.back()}>
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <Card padding="lg" className="lg:col-span-1">
          <div className="text-center">
            <Avatar name={worker.name} size="xl" className="mx-auto mb-4" />
            <h2 className="text-xl font-bold text-gray-900">{worker.name}</h2>
            <p className="text-gray-500 text-sm">{userAccount?.email}</p>
            <p className="text-gray-500 text-sm">{userAccount?.phone}</p>
            
            <div className="mt-4 flex items-center justify-center gap-2">
              <div className={`w-3 h-3 rounded-full ${getAvailabilityColor(worker.availability)}`} />
              <span className="text-sm font-medium text-gray-700">
                {getAvailabilityLabel(worker.availability)}
              </span>
            </div>

            <div className="mt-4 flex items-center justify-center gap-1">
              <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="font-bold text-gray-900">{worker.trustScore.toFixed(1)}</span>
              <span className="text-sm text-gray-500">Trust Score</span>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Daily Rate</span>
              <span className="font-medium text-gray-900">{formatCurrency(worker.hourlyRate)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Experience</span>
              <span className="font-medium text-gray-900">{worker.experience} years</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Location</span>
              <span className="font-medium text-gray-900">{worker.preferredLocation}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Work Type</span>
              <span className="font-medium text-gray-900 capitalize">{worker.workType.replace('-', ' ')}</span>
            </div>
          </div>

          {user.role === 'client' && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <Button className="w-full">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Contact Worker
              </Button>
            </div>
          )}
        </Card>

        {/* Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Skills */}
          <Card padding="lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {worker.skills.map((skill: string) => (
                <span
                  key={skill}
                  className={`px-4 py-2 rounded-full text-sm font-medium ${getSkillColor(skill)}`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </Card>

          {/* Bio */}
          <Card padding="lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">About</h3>
            <p className="text-gray-600">
              {worker.bio || 'No bio provided.'}
            </p>
          </Card>

          {/* Verification Status */}
          <Card padding="lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Verification Status</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11m-1 0a1 1 0 102 0 1 1 0 10-2 0" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">KYC Verification</p>
                    <p className="text-sm text-gray-500">Aadhaar and Photo ID</p>
                  </div>
                </div>
                <Badge className={getVerificationStatusColor(worker.kycStatus)}>
                  {getVerificationStatusLabel(worker.kycStatus)}
                </Badge>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Police Verification</p>
                    <p className="text-sm text-gray-500">Background check</p>
                  </div>
                </div>
                <Badge className={getVerificationStatusColor(worker.policeVerification)}>
                  {getVerificationStatusLabel(worker.policeVerification)}
                </Badge>
              </div>
            </div>
          </Card>

          {/* Address */}
          <Card padding="lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Home Address</h3>
            <p className="text-gray-600">
              {worker.address || 'Address not provided.'}
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
