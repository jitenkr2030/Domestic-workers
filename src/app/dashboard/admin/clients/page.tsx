'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { Card } from '@/components/ui/card';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { dataStore } from '@/lib/store';

export default function AdminClientsPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [clients, setClients] = useState(dataStore.getClientProfiles());

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      router.push('/dashboard');
    }
  }, [user, router]);

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Clients Management</h1>
        <p className="text-gray-600">View and manage all registered clients</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {clients.map((client) => {
          const userAccount = dataStore.getUserById(client.userId);
          const clientJobs = dataStore.getJobsByClientId(client.id);
          
          return (
            <Card key={client.id} hover onClick={() => router.push(`/dashboard/admin/client/${client.id}`)}>
              <div className="flex items-start gap-4">
                <Avatar name={client.name} size="lg" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900">{client.name}</h3>
                  <p className="text-sm text-gray-500">{userAccount?.email}</p>
                  <p className="text-sm text-gray-500">{userAccount?.phone}</p>
                  
                  <div className="mt-3 flex items-center gap-4 text-sm">
                    <span className="text-gray-500">
                      <strong className="text-gray-700">{clientJobs.length}</strong> jobs posted
                    </span>
                    <span className="text-gray-500">{client.preferredArea}</span>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
        {clients.length === 0 && (
          <Card className="col-span-full py-12 text-center">
            <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            <p className="text-gray-500">No clients found.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
