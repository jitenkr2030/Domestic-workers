'use client';

import React from 'react';
import { getInitials } from '@/lib/utils';

interface AvatarProps {
  name: string;
  photo?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export function Avatar({ name, photo, size = 'md', className = '' }: AvatarProps) {
  const sizes = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-lg',
  };

  const initials = getInitials(name);

  if (photo) {
    return (
      <img
        src={photo}
        alt={name}
        className={`${sizes[size]} rounded-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`
        ${sizes[size]}
        rounded-full bg-gradient-to-br from-blue-500 to-blue-600
        flex items-center justify-center text-white font-medium
        ${className}
      `}
    >
      {initials}
    </div>
  );
}
