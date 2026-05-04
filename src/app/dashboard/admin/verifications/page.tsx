'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { Card } from '@/components/ui/card';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { dataStore } from '@/lib/store';
import { getVerificationStatusColor, getVerificationStatusLabel } from '@/lib/utils';

export default function AdminVerificationsPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [workers, setWorkers] = useState(dataStore.getWorkerProfiles());

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      router.push('/dashboard');
    }
  }, [user, router]);

  const handleVerification = (workerId: string, field: 'kycStatus' | 'policeVerification', status: 'verified' | 'rejected') => {
    dataStore.updateWorkerProfile(workerId, { [field]: status });
    setWorkers(dataStore.getWorkerProfiles());
  };

  if (!user || user.role !== 'admin') return null;

  const pendingKYC = workers.filter(w => w.kycStatus === 'pending' || w.kycStatus === 'in_review');
  const pendingPolice = workers.filter(w => w.policeVerification === 'pending' || w.policeVerification === 'in_review');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Verification Management</h1>
        <p className="text-gray-600">Review and approve worker verifications</p>
      </div>

      {/* KYC Pending */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          KYC Verification ({pendingKYC.length} pending)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pendingKYC.map((worker) => (
            <Card key={`kyc-${worker.id}`} padding="md">
              <div className="flex items-start gap-4">
                <Avatar name={worker.name} size="lg" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900">{worker.name}</h3>
                  <p className="text-sm text-gray-500">{worker.aadhaarNumber || 'No Aadhaar provided'}</p>
                  
                  <div className="mt-2">
                    <Badge className={getVerificationStatusColor(worker.kycStatus)}>
                      {getVerificationStatusLabel(worker.kycStatus)}
                    </Badge>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => handleVerification(worker.id, 'kycStatus', 'verified')}
                    >
                      Approve KYC
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleVerification(worker.id, 'kycStatus', 'rejected')}
                    >
                      Reject
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
          {pendingKYC.length === 0 && (
            <Card className="col-span-full py-8 text-center">
              <svg className="w-10 h-10 text-green-500 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-gray-500">All KYC verifications completed!</p>
            </Card>
          )}
        </div>
      </div>

      {/* Police Verification Pending */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Police Verification ({pendingPolice.length} pending)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pendingPolice.map((worker) => (
            <Card key={`police-${worker.id}`} padding="md">
              <div className="flex items-start gap-4">
                <Avatar name={worker.name} size="lg" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900">{worker.name}</h3>
                  <p className="text-sm text-gray-500">{worker.address || 'No address provided'}</p>
                  
                  <div className="mt-2">
                    <Badge className={getVerificationStatusColor(worker.policeVerification)}>
                      {getVerificationStatusLabel(worker.policeVerification)}
                    </Badge>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => handleVerification(worker.id, 'policeVerification', 'verified')}
                    >
                      Approve Police Check
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleVerification(worker.id, 'policeVerification', 'rejected')}
                    >
                      Reject
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
          {pendingPolice.length === 0 && (
            <Card className="col-span-full py-8 text-center">
              <svg className="w-10 h-10 text-green-500 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-gray-500">All police verifications completed!</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
