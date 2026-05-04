'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { dataStore } from '@/lib/store';
import { Agreement } from '@/types';

export default function AdminAgreementsPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [agreements, setAgreements] = useState<Agreement[]>([]);
  const [selectedAgreement, setSelectedAgreement] = useState<Agreement | null>(null);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      router.push('/dashboard');
    } else {
      setAgreements(dataStore.getAgreements());
    }
  }, [user, router]);

  if (!user || user.role !== 'admin') return null;

  const getStatusBadgeVariant = (status: Agreement['status']) => {
    switch (status) {
      case 'signed':
        return 'success';
      case 'pending_worker':
      case 'pending_client':
        return 'warning';
      case 'cancelled':
        return 'error';
      case 'draft':
      default:
        return 'default';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Legal & Compliance</h1>
        <p className="text-gray-600">Manage employment agreements and compliance</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-sm text-gray-600">Total Agreements</p>
          <p className="text-2xl font-bold text-gray-900">{agreements.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-600">Signed</p>
          <p className="text-2xl font-bold text-green-600">
            {agreements.filter((a) => a.status === 'signed').length}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-600">Pending Signature</p>
          <p className="text-2xl font-bold text-yellow-600">
            {agreements.filter((a) => a.status.includes('pending')).length}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-600">Draft</p>
          <p className="text-2xl font-bold text-gray-600">
            {agreements.filter((a) => a.status === 'draft').length}
          </p>
        </Card>
      </div>

      {/* Agreements List */}
      <Card>
        <div className="p-4 border-b">
          <h2 className="text-lg font-semibold text-gray-900">Employment Agreements</h2>
        </div>
        <div className="divide-y">
          {agreements.map((agreement) => (
            <div
              key={agreement.id}
              className="p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-900">
                      Agreement #{agreement.id}
                    </span>
                    <Badge variant={getStatusBadgeVariant(agreement.status)}>
                      {agreement.status.replace('_', ' ')}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-6 text-sm text-gray-600">
                    <span>
                      <span className="font-medium">Client:</span> {agreement.clientName}
                    </span>
                    <span>
                      <span className="font-medium">Worker:</span> {agreement.workerName}
                    </span>
                    <span>
                      <span className="font-medium">Work Type:</span> {agreement.workType}
                    </span>
                  </div>
                  <div className="flex items-center gap-6 text-sm text-gray-500">
                    <span>
                      Salary: ₹{agreement.salary}/day
                    </span>
                    <span>
                      Period: {formatDate(agreement.startDate)} - {agreement.endDate ? formatDate(agreement.endDate) : 'Ongoing'}
                    </span>
                    <span>
                      Created: {formatDate(agreement.createdAt)}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedAgreement(agreement)}
                  >
                    View Details
                  </Button>
                </div>
              </div>
            </div>
          ))}
          {agreements.length === 0 && (
            <div className="py-12 text-center">
              <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-gray-500">No agreements found.</p>
            </div>
          )}
        </div>
      </Card>

      {/* Agreement Details Modal */}
      {selectedAgreement && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  Agreement #{selectedAgreement.id}
                </h2>
                <button
                  onClick={() => setSelectedAgreement(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-6">
                {/* Status Badge */}
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Status:</span>
                  <Badge variant={getStatusBadgeVariant(selectedAgreement.status)}>
                    {selectedAgreement.status.replace('_', ' ')}
                  </Badge>
                </div>

                {/* Parties */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Client</p>
                    <p className="font-semibold text-gray-900">{selectedAgreement.clientName}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Worker</p>
                    <p className="font-semibold text-gray-900">{selectedAgreement.workerName}</p>
                  </div>
                </div>

                {/* Work Details */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Work Type</p>
                    <p className="font-medium text-gray-900">{selectedAgreement.workType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Salary</p>
                    <p className="font-medium text-gray-900">₹{selectedAgreement.salary}/day</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Work Timing</p>
                    <p className="font-medium text-gray-900">{selectedAgreement.workTiming}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Job ID</p>
                    <p className="font-medium text-gray-900">{selectedAgreement.jobId}</p>
                  </div>
                </div>

                {/* Contract Period */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Start Date</p>
                    <p className="font-medium text-gray-900">{formatDate(selectedAgreement.startDate)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">End Date</p>
                    <p className="font-medium text-gray-900">
                      {selectedAgreement.endDate ? formatDate(selectedAgreement.endDate) : 'Ongoing'}
                    </p>
                  </div>
                </div>

                {/* Terms */}
                <div>
                  <p className="text-sm text-gray-600 mb-2">Terms & Conditions</p>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-700">{selectedAgreement.terms}</p>
                  </div>
                </div>

                {/* Signatures */}
                <div className="grid grid-cols-2 gap-4">
                  <div className={`p-4 rounded-lg ${selectedAgreement.workerSigned ? 'bg-green-50' : 'bg-gray-50'}`}>
                    <p className="text-sm text-gray-600">Worker Signature</p>
                    <p className={`font-medium ${selectedAgreement.workerSigned ? 'text-green-600' : 'text-gray-900'}`}>
                      {selectedAgreement.workerSigned ? (
                        <>
                          Signed
                          {selectedAgreement.workerSignedAt && (
                            <span className="block text-sm text-gray-500 mt-1">
                              {formatDate(selectedAgreement.workerSignedAt)}
                            </span>
                          )}
                        </>
                      ) : (
                        'Pending'
                      )}
                    </p>
                  </div>
                  <div className={`p-4 rounded-lg ${selectedAgreement.clientSigned ? 'bg-green-50' : 'bg-gray-50'}`}>
                    <p className="text-sm text-gray-600">Client Signature</p>
                    <p className={`font-medium ${selectedAgreement.clientSigned ? 'text-green-600' : 'text-gray-900'}`}>
                      {selectedAgreement.clientSigned ? (
                        <>
                          Signed
                          {selectedAgreement.clientSignedAt && (
                            <span className="block text-sm text-gray-500 mt-1">
                              {formatDate(selectedAgreement.clientSignedAt)}
                            </span>
                          )}
                        </>
                      ) : (
                        'Pending'
                      )}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t">
                  <p className="text-sm text-gray-500">
                    Created: {formatDate(selectedAgreement.createdAt)}
                  </p>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" onClick={() => setSelectedAgreement(null)}>
                      Close
                    </Button>
                    {selectedAgreement.status !== 'signed' && selectedAgreement.status !== 'cancelled' && (
                      <Button variant="danger">
                        Cancel Agreement
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
