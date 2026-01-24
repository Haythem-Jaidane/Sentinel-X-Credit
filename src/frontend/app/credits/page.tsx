'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CreditAccountsManager } from '@/components/credit-accounts-manager';
import { ProfileManager } from '@/components/profile-manager';
import { useProfiles } from '@/hooks/use-profiles';
import { CreditCard, Plus, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CreditsPage() {
  const {
    profiles,
    activeProfileId,
    isLoaded,
    createProfile,
    deleteProfile,
    updateProfileMetadata,
    selectProfile,
    getActiveProfile,
  } = useProfiles();

  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-secondary/5">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <Link href="/">
                  <Button variant="ghost" size="sm" className="gap-2">
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </Button>
                </Link>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-primary">
                    <CreditCard className="h-5 w-5 text-accent-foreground" />
                  </div>
                  <h1 className="text-2xl font-bold text-foreground">Credit Accounts</h1>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">Manage and track all your credit accounts</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-4">
          {/* Sidebar - Profile Manager */}
          <Card className="border-border/50 bg-card/50 p-6 h-fit lg:col-span-1">
            <ProfileManager
              profiles={profiles}
              activeProfileId={activeProfileId}
              onProfileSelect={selectProfile}
              onProfileCreate={createProfile}
              onProfileDelete={deleteProfile}
              onProfileUpdate={updateProfileMetadata}
            />
          </Card>

          {/* Main Content - Credits Management */}
          <div className="space-y-6 lg:col-span-3">
            {activeProfileId && getActiveProfile() ? (
              <>
                {/* Summary Section */}
                <div className="space-y-2">
                  <h2 className="text-xl font-bold text-foreground">
                    {getActiveProfile()?.name}
                  </h2>
                  <p className="text-sm text-muted-foreground">{getActiveProfile()?.email}</p>
                </div>

                {/* Summary Cards */}
                <div className="grid gap-4 md:grid-cols-3">
                  <Card className="border-border/50 bg-gradient-to-br from-card/50 to-card/30 p-4">
                    <p className="text-xs font-medium text-muted-foreground">Total Accounts</p>
                    <p className="text-3xl font-bold text-primary mt-2">
                      {getActiveProfile()?.creditAccounts?.length || 0}
                    </p>
                  </Card>
                  <Card className="border-border/50 bg-gradient-to-br from-card/50 to-card/30 p-4">
                    <p className="text-xs font-medium text-muted-foreground">Total Debt</p>
                    <p className="text-3xl font-bold text-accent mt-2">
                      ${(
                        getActiveProfile()?.creditAccounts?.reduce((sum, acc) => sum + acc.currentBalance, 0) || 0
                      ).toLocaleString()}
                    </p>
                  </Card>
                  <Card className="border-border/50 bg-gradient-to-br from-card/50 to-card/30 p-4">
                    <p className="text-xs font-medium text-muted-foreground">Avg Interest Rate</p>
                    <p className="text-3xl font-bold text-primary mt-2">
                      {getActiveProfile()?.creditAccounts && getActiveProfile().creditAccounts.length > 0
                        ? (
                            getActiveProfile().creditAccounts.reduce((sum, acc) => sum + acc.interestRate, 0) /
                            getActiveProfile().creditAccounts.length
                          ).toFixed(2)
                        : '0.00'}
                      %
                    </p>
                  </Card>
                </div>

                {/* Accounts Manager */}
                <Card className="border-border/50 bg-card/50 p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-foreground">Credit Accounts</h3>
                      <Link href="/">
                        <Button className="gap-2 bg-accent hover:bg-accent/90">
                          <Plus className="h-4 w-4" />
                          Add Account
                        </Button>
                      </Link>
                    </div>
                    <CreditAccountsManager
                      accounts={getActiveProfile()?.creditAccounts || []}
                      totalDebt={getActiveProfile()?.creditAccounts?.reduce((sum, acc) => sum + acc.currentBalance, 0) || 0}
                    />
                  </div>
                </Card>
              </>
            ) : (
              <Card className="border-border/50 bg-card/50 p-8">
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CreditCard className="mb-4 h-12 w-12 text-muted-foreground/50" />
                  <p className="text-muted-foreground">Select or create a profile to manage credit accounts</p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
