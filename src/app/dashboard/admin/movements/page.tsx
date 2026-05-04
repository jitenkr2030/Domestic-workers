'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { dataStore } from '@/lib/store';
import { MovementRecord } from '@/types';

export default function AdminMovementsPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [movements, setMovements] = useState<MovementRecord[]>([]);
  const [selectedMovement, setSelectedMovement] = useState<MovementRecord | null>(null);
  const [filter, setFilter] = useState<'all' | 'arrived' | 'in_transit' | 'planned'>('all');

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      router.push('/dashboard');
    } else {
      setMovements(dataStore.getMovementRecords());
    }
  }, [user, router]);

  if (!user || user.role !== 'admin') return null;

  const filteredMovements = filter === 'all' 
    ? movements 
    : movements.filter((m) => m.status === filter);

  const getStatusBadgeVariant = (status: MovementRecord['status']) => {
    switch (status) {
      case 'arrived':
        return 'success';
      case 'in_transit':
        return 'warning';
      case 'planned':
        return 'default';
      case 'cancelled':
        return 'error';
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
        <h1 className="text-2xl font-bold text-gray-900">Movement Tracking</h1>
        <p className="text-gray-600">Track worker travel and relocation</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-sm text-gray-600">Total Movements</p>
          <p className="text-2xl font-bold text-gray-900">{movements.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-600">In Transit</p>
          <p className="text-2xl font-bold text-yellow-600">
            {movements.filter((m) => m.status === 'in_transit').length}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-600">Arrived</p>
          <p className="text-2xl font-bold text-green-600">
            {movements.filter((m) => m.status === 'arrived').length}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-600">Planned</p>
          <p className="text-2xl font-bold text-blue-600">
            {movements.filter((m) => m.status === 'planned').length}
          </p>
        </Card>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b">
        {(['all', 'arrived', 'in_transit', 'planned'] as const).map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              filter === status
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            {status.replace('_', ' ').charAt(0).toUpperCase() + status.replace('_', ' ').slice(1)}
            <span className="ml-2 text-xs">
              ({status === 'all' ? movements.length : movements.filter((m) => m.status === status).length})
            </span>
          </button>
        ))}
      </div>

      {/* Movements List */}
      <Card>
        <div className="p-4 border-b">
          <h2 className="text-lg font-semibold text-gray-900">Worker Movement Records</h2>
        </div>
        <div className="divide-y">
          {filteredMovements.map((movement) => (
            <div
              key={movement.id}
              className="p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-900">
                      {movement.workerName}
                    </span>
                    <Badge variant={getStatusBadgeVariant(movement.status)}>
                      {movement.status.replace('_', ' ')}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-6 text-sm text-gray-600">
                    <span>
                      <span className="font-medium">From:</span> {movement.origin}
                    </span>
                    <span>
                      <span className="font-medium">To:</span> {movement.destination}
                    </span>
                  </div>
                  <div className="flex items-center gap-6 text-sm text-gray-500">
                    <span>
                      Departure: {formatDate(movement.departureDate)}
                    </span>
                    {movement.arrivalDate && (
                      <span>
                        Arrival: {formatDate(movement.arrivalDate)}
                      </span>
                    )}
                  </div>
                  {movement.notes && (
                    <p className="text-sm text-gray-500 mt-1">{movement.notes}</p>
                  )}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedMovement(movement)}
                >
                  View Details
                </Button>
              </div>
            </div>
          ))}
          {filteredMovements.length === 0 && (
            <div className="py-12 text-center">
              <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <p className="text-gray-500">No movement records found</p>
            </div>
          )}
        </div>
      </Card>

      {/* Movement Details Modal */}
      {selectedMovement && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-lg w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Movement Details</h2>
                <button
                  onClick={() => setSelectedMovement(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Worker</p>
                  <p className="font-semibold text-gray-900">{selectedMovement.workerName}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Origin</p>
                    <p className="font-medium text-gray-900">{selectedMovement.origin}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Destination</p>
                    <p className="font-medium text-gray-900">{selectedMovement.destination}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Departure Date</p>
                    <p className="font-medium text-gray-900">{formatDate(selectedMovement.departureDate)}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Arrival Date</p>
                    <p className="font-medium text-gray-900">
                      {selectedMovement.arrivalDate ? formatDate(selectedMovement.arrivalDate) : 'Not arrived'}
                    </p>
                  </div>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Status</p>
                  <Badge variant={getStatusBadgeVariant(selectedMovement.status)}>
                    {selectedMovement.status.replace('_', ' ')}
                  </Badge>
                </div>
                {selectedMovement.notes && (
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Notes</p>
                    <p className="font-medium text-gray-900">{selectedMovement.notes}</p>
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-center justify-end">
                <button
                  onClick={() => setSelectedMovement(null)}
                  className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg"
                >
                  Close
                </button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
