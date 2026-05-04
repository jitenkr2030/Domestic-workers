'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { Card } from '@/components/ui/card';
import { WorkerCard } from '@/components/features/worker-card';
import { Button } from '@/components/ui/button';
import { dataStore } from '@/lib/store';

export default function AdminWorkersPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [workers, setWorkers] = useState(dataStore.getWorkerProfiles());

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      router.push('/dashboard');
    }
  }, [user, router]);

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Workers Management</h1>
        <p className="text-gray-600">View and manage all registered workers</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {workers.map((worker) => (
          <WorkerCard key={worker.id} worker={worker} />
        ))}
        {workers.length === 0 && (
          <Card className="col-span-full py-12 text-center">
            <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <p className="text-gray-500">No workers found.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
