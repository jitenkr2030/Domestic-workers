'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { User, WorkerProfile, ClientProfile } from '@/types';
import { dataStore } from '@/lib/store';

interface AuthUser extends Omit<User, 'password'> {
  workerProfile?: WorkerProfile;
  clientProfile?: ClientProfile;
}

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (email: string, password: string, role: 'worker' | 'client', phone: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateWorkerProfile: (profile: Partial<WorkerProfile>) => void;
  updateClientProfile: (profile: Partial<ClientProfile>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const foundUser = dataStore.getUserByEmail(email);
      if (!foundUser) {
        return { success: false, error: 'User not found' };
      }
      if (foundUser.password !== password) {
        return { success: false, error: 'Invalid password' };
      }

      const { password: _, ...userWithoutPassword } = foundUser;
      
      // Load associated profile
      if (foundUser.role === 'worker') {
        const workerProfile = dataStore.getWorkerProfileByUserId(foundUser.id);
        setUser({ ...userWithoutPassword, workerProfile });
      } else if (foundUser.role === 'client') {
        const clientProfile = dataStore.getClientProfileByUserId(foundUser.id);
        setUser({ ...userWithoutPassword, clientProfile });
      } else {
        setUser(userWithoutPassword);
      }

      return { success: true };
    } catch {
      return { success: false, error: 'An error occurred' };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const register = useCallback(async (
    email: string,
    password: string,
    role: 'worker' | 'client',
    phone: string
  ) => {
    setIsLoading(true);
    try {
      const existingUser = dataStore.getUserByEmail(email);
      if (existingUser) {
        return { success: false, error: 'Email already registered' };
      }

      const newUser = dataStore.createUser({
        email,
        password,
        role,
        phone,
      });

      const { password: _, ...userWithoutPassword } = newUser;

      if (role === 'worker') {
        const workerProfile = dataStore.createWorkerProfile({
          userId: newUser.id,
          name: '',
          photo: '',
          skills: [],
          experience: '0-2',
          preferredLocation: '',
          workType: 'both',
          hourlyRate: 500,
          availability: 'available',
          kycStatus: 'pending',
          policeVerification: 'pending',
          trustScore: 0,
          bio: '',
        });
        setUser({ ...userWithoutPassword, workerProfile });
      } else {
        const clientProfile = dataStore.createClientProfile({
          userId: newUser.id,
          name: '',
          address: '',
          preferredArea: '',
        });
        setUser({ ...userWithoutPassword, clientProfile });
      }

      return { success: true };
    } catch {
      return { success: false, error: 'An error occurred' };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const updateWorkerProfile = useCallback((updates: Partial<WorkerProfile>) => {
    if (user && user.workerProfile) {
      const updatedProfile = dataStore.updateWorkerProfile(user.workerProfile.id, updates);
      if (updatedProfile) {
        setUser({ ...user, workerProfile: updatedProfile });
      }
    }
  }, [user]);

  const updateClientProfile = useCallback((updates: Partial<ClientProfile>) => {
    if (user && user.clientProfile) {
      const existingProfile = dataStore.getClientProfileByUserId(user.id);
      if (existingProfile) {
        const updatedProfile = { ...existingProfile, ...updates };
        setUser({ ...user, clientProfile: updatedProfile });
      }
    }
  }, [user]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        updateWorkerProfile,
        updateClientProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
