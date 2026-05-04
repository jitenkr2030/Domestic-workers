'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { dataStore } from '@/lib/store';
import { SKILLS, DELHI_AREAS, HOUSEHOLD_SIZES, WORK_TIMINGS } from '@/types';

export default function PostJobPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    workType: '',
    salaryMin: '',
    salaryMax: '',
    location: '',
    householdSize: '',
    workTiming: '',
    urgency: 'normal',
    specialRequirements: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!user || user.role !== 'client') {
      router.push('/dashboard');
    }
  }, [user, router]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.workType) newErrors.workType = 'Please select a work type';
    if (!formData.salaryMin) newErrors.salaryMin = 'Please enter minimum salary';
    if (!formData.salaryMax) newErrors.salaryMax = 'Please enter maximum salary';
    if (parseInt(formData.salaryMin) > parseInt(formData.salaryMax)) {
      newErrors.salaryMax = 'Maximum salary must be greater than minimum';
    }
    if (!formData.location) newErrors.location = 'Please select a location';
    if (!formData.householdSize) newErrors.householdSize = 'Please select household size';
    if (!formData.workTiming) newErrors.workTiming = 'Please select work timing';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    if (!user?.clientProfile) return;
    
    setIsSubmitting(true);
    
    dataStore.createJob({
      clientId: user.clientProfile.id,
      clientName: user.clientProfile.name,
      workType: formData.workType,
      salaryMin: parseInt(formData.salaryMin),
      salaryMax: parseInt(formData.salaryMax),
      location: formData.location,
      householdSize: formData.householdSize,
      workTiming: formData.workTiming,
      urgency: formData.urgency as 'urgent' | 'normal',
      specialRequirements: formData.specialRequirements,
    });
    
    setTimeout(() => {
      setIsSubmitting(false);
      router.push('/dashboard/my-jobs');
    }, 500);
  };

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [field]: e.target.value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  if (!user || user.role !== 'client') return null;

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Post a New Job</h1>
        <p className="text-gray-600">Fill in the details to find the right worker</p>
      </div>

      <Card padding="lg">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Select
              label="Work Type Required"
              value={formData.workType}
              onChange={handleChange('workType')}
              error={errors.workType}
              options={[
                { value: '', label: 'Select work type' },
                ...SKILLS.map(s => ({ value: s, label: s })),
              ]}
              required
            />

            <Select
              label="Location / Area"
              value={formData.location}
              onChange={handleChange('location')}
              error={errors.location}
              options={[
                { value: '', label: 'Select area' },
                ...DELHI_AREAS.map(a => ({ value: a, label: a })),
              ]}
              required
            />

            <Input
              label="Minimum Salary (₹/day)"
              type="number"
              value={formData.salaryMin}
              onChange={handleChange('salaryMin')}
              error={errors.salaryMin}
              placeholder="500"
              required
            />

            <Input
              label="Maximum Salary (₹/day)"
              type="number"
              value={formData.salaryMax}
              onChange={handleChange('salaryMax')}
              error={errors.salaryMax}
              placeholder="1500"
              required
            />

            <Select
              label="Property Type"
              value={formData.householdSize}
              onChange={handleChange('householdSize')}
              error={errors.householdSize}
              options={[
                { value: '', label: 'Select property type' },
                ...HOUSEHOLD_SIZES.map(h => ({ value: h, label: h })),
              ]}
              required
            />

            <Select
              label="Work Timing"
              value={formData.workTiming}
              onChange={handleChange('workTiming')}
              error={errors.workTiming}
              options={[
                { value: '', label: 'Select timing' },
                ...WORK_TIMINGS.map(t => ({ value: t, label: t })),
              ]}
              required
            />

            <Select
              label="Urgency"
              value={formData.urgency}
              onChange={handleChange('urgency')}
              options={[
                { value: 'normal', label: 'Normal' },
                { value: 'urgent', label: 'Urgent (Need ASAP)' },
              ]}
            />
          </div>

          <Textarea
            label="Special Requirements (Optional)"
            value={formData.specialRequirements}
            onChange={handleChange('specialRequirements')}
            placeholder="Any specific requirements, preferences, or instructions for the worker..."
            helperText="E.g., Must know how to cook Bihari food, Have experience with infants, etc."
          />

          <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
            <Button type="submit" isLoading={isSubmitting}>
              Post Job
            </Button>
            <Button type="button" variant="outline" onClick={() => router.back()}>
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
