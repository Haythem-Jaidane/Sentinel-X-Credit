'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CreditAccountsManager } from '@/components/credit-accounts-manager';
import { CreditScoreChart } from '@/components/credit-score-chart';
import { CreditMetrics } from '@/components/credit-metrics';
import { AIInsights } from '@/components/ai-insights';
import { Users, Plus, ArrowRight } from 'lucide-react';
import type { CreditProfile } from '@/components/profile-manager';

interface CreditAccount {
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

interface CreditDashboardProps {
  profiles: CreditProfile[];
  activeProfileId: string | null;
  activeProfileAccounts: CreditAccount[];
  onProfileSelect: (profileId: string) => void;
  onAddProfile: () => void;
  onEditAccount?: (accountId: string) => void;
}

export function CreditDashboard({
  profiles,
  activeProfileId,
  activeProfileAccounts,
  onProfileSelect,
  onAddProfile,
  onEditAccount,
}: CreditDashboardProps) {
  const activeProfile = profiles.find((p) => p.id === activeProfileId);
  const totalDebt = activeProfileAccounts.reduce((sum, acc) => sum + acc.currentBalance, 0);

  return (
    <div className="space-y-8">
      {/* Profile Selector */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-foreground">Your Credit Profiles</h2>
          <Button className="gap-2 bg-accent hover:bg-accent/90" onClick={onAddProfile}>
            <Plus className="h-4 w-4" />
            New Profile
          </Button>
        </div>

        {profiles.length > 0 ? (
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {profiles.map((profile) => (
              <Card
                key={profile.id}
                className={`border-2 cursor-pointer transition-all ${
                  activeProfileId === profile.id
                    ? 'border-accent bg-accent/10'
                    : 'border-border/50 bg-card/50 hover:border-accent/50 hover:bg-card/80'
                }`}
                onClick={() => onProfileSelect(profile.id)}
              >
                <div className="p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-foreground">{profile.name}</p>
                      <p className="text-xs text-muted-foreground">{profile.email}</p>
                    </div>
                    {activeProfileId === profile.id && (
                      <ArrowRight className="h-4 w-4 text-accent" />
                    )}
                  </div>
                  <div className="space-y-2 border-t border-border/30 pt-3">
                    <div>
                      <p className="text-xs text-muted-foreground">Credit Score</p>
                      <p className="text-2xl font-bold text-accent">{profile.creditScore}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="border-border/50 bg-card/50 p-8 text-center">
            <Users className="mx-auto mb-3 h-10 w-10 text-muted-foreground/50" />
            <p className="text-muted-foreground mb-4">No credit profiles yet</p>
            <Button className="gap-2 bg-accent hover:bg-accent/90" onClick={onAddProfile}>
              <Plus className="h-4 w-4" />
              Create First Profile
            </Button>
          </Card>
        )}
      </div>

      {/* Active Profile Details */}
      {activeProfile && (
        <div className="space-y-8">
          {/* Header */}
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-foreground">{activeProfile.name}</h2>
            <p className="text-muted-foreground">{activeProfile.email}</p>
          </div>

          {/* Score and Metrics */}
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <CreditScoreChart
                score={activeProfile.creditScore}
                trendData={[
                  { month: 'Jun', score: activeProfile.creditScore - 27 },
                  { month: 'Jul', score: activeProfile.creditScore - 22 },
                  { month: 'Aug', score: activeProfile.creditScore - 14 },
                  { month: 'Sep', score: activeProfile.creditScore - 10 },
                  { month: 'Oct', score: activeProfile.creditScore - 4 },
                  { month: 'Nov', score: activeProfile.creditScore },
                ]}
              />
            </div>
            <div className="lg:col-span-2">
              <CreditMetrics
                metrics={[
                  {
                    label: 'Payment History',
                    value: `${activeProfile.paymentHistory}%`,
                    status: 'good',
                  },
                  {
                    label: 'Debt Utilization',
                    value: `${activeProfile.debtUtilization}%`,
                    status: 'good',
                  },
                  {
                    label: 'Active Accounts',
                    value: `${activeProfile.accounts}`,
                    status: 'good',
                  },
                  {
                    label: 'Recent Inquiries',
                    value: `${activeProfile.inquiries}`,
                    status: 'fair',
                  },
                ]}
              />
            </div>
          </div>

          {/* Credit Accounts */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-foreground">Credit Accounts</h3>
            <CreditAccountsManager
              accounts={activeProfileAccounts}
              totalDebt={totalDebt}
              onEditAccount={onEditAccount}
            />
          </div>

          {/* AI Insights */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-foreground">AI-Powered Insights</h3>
            <AIInsights
              creditScore={activeProfile.creditScore}
              paymentHistory={activeProfile.paymentHistory}
              debtUtilization={activeProfile.debtUtilization}
              accounts={activeProfile.accounts}
              inquiries={activeProfile.inquiries}
            />
          </div>
        </div>
      )}
    </div>
  );
}
