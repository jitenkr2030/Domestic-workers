'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { WorkerCard } from '@/components/features/worker-card';
import { Button } from '@/components/ui/button';
import { dataStore } from '@/lib/store';
import { SKILLS, DELHI_AREAS } from '@/types';

export default function WorkersPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [workers, setWorkers] = useState(dataStore.getWorkerProfiles());
  const [filters, setFilters] = useState({
    skill: '',
    location: '',
    experience: '',
    availability: 'available',
    salaryMin: '',
    salaryMax: '',
  });

  useEffect(() => {
    if (!user || user.role !== 'client') {
      router.push('/dashboard');
    }
  }, [user, router]);

  useEffect(() => {
    let filtered = dataStore.getWorkerProfiles();
    
    if (filters.skill) {
      filtered = filtered.filter(w => w.skills.includes(filters.skill));
    }
    if (filters.location) {
      filtered = filtered.filter(w => w.preferredLocation === filters.location);
    }
    if (filters.experience) {
      filtered = filtered.filter(w => w.experience === filters.experience);
    }
    if (filters.availability) {
      filtered = filtered.filter(w => w.availability === filters.availability);
    }
    if (filters.salaryMin) {
      filtered = filtered.filter(w => w.hourlyRate >= parseInt(filters.salaryMin));
    }
    if (filters.salaryMax) {
      filtered = filtered.filter(w => w.hourlyRate <= parseInt(filters.salaryMax));
    }
    
    setWorkers(filtered);
  }, [filters]);

  if (!user || user.role !== 'client') return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Find Workers</h1>
        <p className="text-gray-600">Browse verified domestic workers</p>
      </div>

      {/* Filters */}
      <Card padding="md">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          <Select
            label="Skill"
            value={filters.skill}
            onChange={(e) => setFilters({ ...filters, skill: e.target.value })}
            options={[
              { value: '', label: 'All Skills' },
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
          <Select
            label="Experience"
            value={filters.experience}
            onChange={(e) => setFilters({ ...filters, experience: e.target.value })}
            options={[
              { value: '', label: 'Any' },
              { value: '0-2', label: '0-2 years' },
              { value: '2-5', label: '2-5 years' },
              { value: '5+', label: '5+ years' },
            ]}
          />
          <Select
            label="Availability"
            value={filters.availability}
            onChange={(e) => setFilters({ ...filters, availability: e.target.value })}
            options={[
              { value: '', label: 'Any' },
              { value: 'available', label: 'Available' },
              { value: 'busy', label: 'Busy' },
              { value: 'unavailable', label: 'Unavailable' },
            ]}
          />
          <Input
            label="Min Rate"
            type="number"
            value={filters.salaryMin}
            onChange={(e) => setFilters({ ...filters, salaryMin: e.target.value })}
            placeholder="₹"
          />
          <Input
            label="Max Rate"
            type="number"
            value={filters.salaryMax}
            onChange={(e) => setFilters({ ...filters, salaryMax: e.target.value })}
            placeholder="₹"
          />
        </div>
        <div className="mt-4 flex justify-end">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setFilters({
              skill: '',
              location: '',
              experience: '',
              availability: 'available',
              salaryMin: '',
              salaryMax: '',
            })}
          >
            Clear Filters
          </Button>
        </div>
      </Card>

      {/* Workers Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {workers.map((worker) => (
          <WorkerCard key={worker.id} worker={worker} />
        ))}
        {workers.length === 0 && (
          <Card className="col-span-full py-12 text-center">
            <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <p className="text-gray-500">No workers match your filters.</p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setFilters({
                skill: '',
                location: '',
                experience: '',
                availability: 'available',
                salaryMin: '',
                salaryMax: '',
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
