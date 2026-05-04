'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/components/ui/avatar';
import { dataStore } from '@/lib/store';
import { SKILLS, DELHI_AREAS } from '@/types';
import {
  getVerificationStatusColor,
  getVerificationStatusLabel,
  getAvailabilityColor,
  getAvailabilityLabel,
  formatCurrency,
} from '@/lib/utils';

export default function WorkerProfilePage() {
  const router = useRouter();
  const { user, updateWorkerProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    preferredLocation: '',
    workType: 'both',
    hourlyRate: '',
    bio: '',
  });

  useEffect(() => {
    if (!user || user.role !== 'worker') {
      router.push('/dashboard');
    }
  }, [user, router]);

  useEffect(() => {
    if (user?.workerProfile) {
      setFormData({
        name: user.workerProfile.name,
        preferredLocation: user.workerProfile.preferredLocation,
        workType: user.workerProfile.workType,
        hourlyRate: user.workerProfile.hourlyRate.toString(),
        bio: user.workerProfile.bio,
      });
    }
  }, [user?.workerProfile]);

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const handleSave = async () => {
    setIsSaving(true);
    updateWorkerProfile({
      name: formData.name,
      preferredLocation: formData.preferredLocation,
      workType: formData.workType as 'live-in' | 'live-out' | 'both',
      hourlyRate: parseInt(formData.hourlyRate),
      bio: formData.bio,
    });
    setTimeout(() => {
      setIsSaving(false);
      setIsEditing(false);
    }, 500);
  };

  if (!user || user.role !== 'worker' || !user.workerProfile) return null;

  const worker = user.workerProfile;

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
          <p className="text-gray-600">Manage your profile information</p>
        </div>
        {!isEditing && (
          <Button onClick={() => setIsEditing(true)}>
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Edit Profile
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <Card padding="lg" className="lg:col-span-1">
          <div className="text-center">
            <Avatar name={worker.name} size="xl" className="mx-auto mb-4" />
            <h2 className="text-xl font-bold text-gray-900">{worker.name || 'Your Name'}</h2>
            <p className="text-gray-500 text-sm">{user.email}</p>
            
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
              <span className="font-medium text-gray-900">{worker.preferredLocation || 'Not set'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Work Type</span>
              <span className="font-medium text-gray-900 capitalize">{worker.workType.replace('-', ' ')}</span>
            </div>
          </div>
        </Card>

        {/* Edit Form */}
        <div className="lg:col-span-2 space-y-6">
          {isEditing ? (
            <Card padding="lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Edit Profile</h3>
              <div className="space-y-6">
                <Input
                  label="Full Name"
                  value={formData.name}
                  onChange={handleChange('name')}
                  placeholder="Enter your full name"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Select
                    label="Preferred Location"
                    value={formData.preferredLocation}
                    onChange={handleChange('preferredLocation')}
                    options={[
                      { value: '', label: 'Select location' },
                      ...DELHI_AREAS.map(a => ({ value: a, label: a })),
                    ]}
                  />

                  <Select
                    label="Work Type Preference"
                    value={formData.workType}
                    onChange={handleChange('workType')}
                    options={[
                      { value: 'live-in', label: 'Live-in' },
                      { value: 'live-out', label: 'Live-out' },
                      { value: 'both', label: 'Both' },
                    ]}
                  />
                </div>

                <Input
                  label="Daily Rate (₹)"
                  type="number"
                  value={formData.hourlyRate}
                  onChange={handleChange('hourlyRate')}
                  placeholder="500"
                />

                <Textarea
                  label="Bio / About Me"
                  value={formData.bio}
                  onChange={handleChange('bio')}
                  placeholder="Tell clients about yourself, your experience, and what makes you unique..."
                />

                <div className="flex items-center gap-4 pt-4">
                  <Button onClick={handleSave} isLoading={isSaving}>
                    Save Changes
                  </Button>
                  <Button variant="outline" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </Card>
          ) : (
            <>
              {/* Skills */}
              <Card padding="lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">My Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {worker.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                  {worker.skills.length === 0 && (
                    <p className="text-gray-500">No skills added yet.</p>
                  )}
                </div>
              </Card>

              {/* Bio */}
              <Card padding="lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">About Me</h3>
                <p className="text-gray-600">
                  {worker.bio || 'No bio added yet. Edit your profile to add a bio.'}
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
                    <Badge
                      className={getVerificationStatusColor(worker.kycStatus)}
                    >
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
                        <p className="text-sm text-gray-500">Background check completed</p>
                      </div>
                    </div>
                    <Badge
                      className={getVerificationStatusColor(worker.policeVerification)}
                    >
                      {getVerificationStatusLabel(worker.policeVerification)}
                    </Badge>
                  </div>
                </div>
              </Card>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
