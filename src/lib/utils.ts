import { VerificationStatus, WorkerAvailability, ApplicationStatus } from '@/types';

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateTime(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(dateString);
}

export function getVerificationStatusColor(status: VerificationStatus): string {
  switch (status) {
    case 'verified':
      return 'bg-green-100 text-green-700';
    case 'in_review':
      return 'bg-yellow-100 text-yellow-700';
    case 'pending':
      return 'bg-gray-100 text-gray-700';
    case 'rejected':
      return 'bg-red-100 text-red-700';
    default:
      return 'bg-gray-100 text-gray-700';
  }
}

export function getVerificationStatusLabel(status: VerificationStatus): string {
  switch (status) {
    case 'verified':
      return 'Verified';
    case 'in_review':
      return 'In Review';
    case 'pending':
      return 'Pending';
    case 'rejected':
      return 'Rejected';
    default:
      return 'Unknown';
  }
}

export function getAvailabilityColor(availability: WorkerAvailability): string {
  switch (availability) {
    case 'available':
      return 'bg-green-500';
    case 'busy':
      return 'bg-yellow-500';
    case 'unavailable':
      return 'bg-gray-400';
    default:
      return 'bg-gray-400';
  }
}

export function getAvailabilityLabel(availability: WorkerAvailability): string {
  switch (availability) {
    case 'available':
      return 'Available';
    case 'busy':
      return 'Busy';
    case 'unavailable':
      return 'Not Available';
    default:
      return 'Unknown';
  }
}

export function getApplicationStatusColor(status: ApplicationStatus): string {
  switch (status) {
    case 'applied':
      return 'bg-blue-100 text-blue-700';
    case 'reviewed':
      return 'bg-purple-100 text-purple-700';
    case 'interview':
      return 'bg-yellow-100 text-yellow-700';
    case 'accepted':
      return 'bg-green-100 text-green-700';
    case 'rejected':
      return 'bg-red-100 text-red-700';
    default:
      return 'bg-gray-100 text-gray-700';
  }
}

export function getApplicationStatusLabel(status: ApplicationStatus): string {
  switch (status) {
    case 'applied':
      return 'Applied';
    case 'reviewed':
      return 'Reviewed';
    case 'interview':
      return 'Interview';
    case 'accepted':
      return 'Accepted';
    case 'rejected':
      return 'Rejected';
    default:
      return 'Unknown';
  }
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function getSkillColor(skill: string): string {
  const colors: Record<string, string> = {
    Maid: 'bg-pink-100 text-pink-700',
    Cook: 'bg-orange-100 text-orange-700',
    Babysitter: 'bg-purple-100 text-purple-700',
    Driver: 'bg-blue-100 text-blue-700',
    Cleaner: 'bg-green-100 text-green-700',
    Security: 'bg-red-100 text-red-700',
    'Elderly Care': 'bg-teal-100 text-teal-700',
    'Pet Care': 'bg-amber-100 text-amber-700',
  };
  return colors[skill] || 'bg-gray-100 text-gray-700';
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
  }).format(amount);
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}

export function classNames(...classes: (string | undefined | false)[]): string {
  return classes.filter(Boolean).join(' ');
}
