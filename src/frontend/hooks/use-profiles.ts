'use client';

import { useState, useEffect, useCallback } from 'react';

export interface CreditAccount {
  id: string;
  creditorName: string;
  accountNumber: string;
  creditType: string;
  creditLimit: number;
  currentBalance: number;
  minimumPayment: number;
  interestRate: number;
  status: 'active' | 'closed' | 'delinquent';
}

export interface CreditProfile {
  id: string;
  name: string;
  email: string;
  creditScore: number;
  paymentHistory: number;
  debtUtilization: number;
  accounts: number;
  inquiries: number;
  creditAccounts: CreditAccount[];
  createdAt: string;
}

const STORAGE_KEY = 'credit_profiles';
const ACCOUNTS_KEY = 'credit_accounts';

export function useProfiles() {
  const [profiles, setProfiles] = useState<CreditProfile[]>([]);
  const [activeProfileId, setActiveProfileId] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load profiles from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsedProfiles = JSON.parse(stored);
        setProfiles(parsedProfiles);
        if (parsedProfiles.length > 0) {
          setActiveProfileId(parsedProfiles[0].id);
        }
      } catch (error) {
        console.error('[v0] Failed to parse stored profiles:', error);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save profiles to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
    }
  }, [profiles, isLoaded]);

  const createProfile = useCallback((name: string, email: string) => {
    const newProfile: CreditProfile = {
      id: `profile_${Date.now()}`,
      name,
      email,
      creditScore: 700,
      paymentHistory: 85,
      debtUtilization: 35,
      accounts: 5,
      inquiries: 0,
      creditAccounts: [],
      createdAt: new Date().toISOString(),
    };
    setProfiles((prev) => [...prev, newProfile]);
    setActiveProfileId(newProfile.id);
  }, []);

  const deleteProfile = useCallback((id: string) => {
    setProfiles((prev) => prev.filter((p) => p.id !== id));
    if (activeProfileId === id) {
      const remaining = profiles.filter((p) => p.id !== id);
      setActiveProfileId(remaining.length > 0 ? remaining[0].id : null);
    }
  }, [profiles, activeProfileId]);

  const updateProfile = useCallback((id: string, updates: Partial<CreditProfile>) => {
    setProfiles((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  }, []);

  const updateProfileMetadata = useCallback(
    (id: string, name: string, email: string) => {
      updateProfile(id, { name, email });
    },
    [updateProfile]
  );

  const updateProfileData = useCallback(
    (id: string, data: Partial<CreditProfile>) => {
      updateProfile(id, data);
    },
    [updateProfile]
  );

  const selectProfile = useCallback((id: string) => {
    if (profiles.some((p) => p.id === id)) {
      setActiveProfileId(id);
    }
  }, [profiles]);

  const getActiveProfile = useCallback(() => {
    return profiles.find((p) => p.id === activeProfileId) || null;
  }, [profiles, activeProfileId]);

  const addCreditAccount = useCallback(
    (account: Omit<CreditAccount, 'id'>) => {
      if (!activeProfileId) return;
      const newAccount: CreditAccount = {
        ...account,
        id: `account_${Date.now()}`,
      };
      setProfiles((prev) =>
        prev.map((p) =>
          p.id === activeProfileId
            ? { ...p, creditAccounts: [...(p.creditAccounts || []), newAccount] }
            : p
        )
      );
    },
    [activeProfileId]
  );

  const updateCreditAccount = useCallback(
    (accountId: string, updates: Partial<CreditAccount>) => {
      if (!activeProfileId) return;
      setProfiles((prev) =>
        prev.map((p) =>
          p.id === activeProfileId
            ? {
                ...p,
                creditAccounts: (p.creditAccounts || []).map((acc) =>
                  acc.id === accountId ? { ...acc, ...updates } : acc
                ),
              }
            : p
        )
      );
    },
    [activeProfileId]
  );

  const deleteCreditAccount = useCallback(
    (accountId: string) => {
      if (!activeProfileId) return;
      setProfiles((prev) =>
        prev.map((p) =>
          p.id === activeProfileId
            ? {
                ...p,
                creditAccounts: (p.creditAccounts || []).filter((acc) => acc.id !== accountId),
              }
            : p
        )
      );
    },
    [activeProfileId]
  );

  return {
    profiles,
    activeProfileId,
    isLoaded,
    createProfile,
    deleteProfile,
    updateProfileMetadata,
    updateProfileData,
    selectProfile,
    getActiveProfile,
    addCreditAccount,
    updateCreditAccount,
    deleteCreditAccount,
  };
}
