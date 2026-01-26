'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CreditScoreChart } from '@/components/credit-score-chart';
import { CreditMetrics } from '@/components/credit-metrics';
import { AIInsights } from '@/components/ai-insights';
import { MultiCreditForm } from '@/components/multi-credit-form';
import { FormGuidance } from '@/components/form-guidance';
import { ProfileManager } from '@/components/profile-manager';
import { useProfiles } from '@/hooks/use-profiles';
import { ArrowLeft, Zap, TrendingUp, FormInput, Users } from 'lucide-react';

export default function AnalysisPage() {
  const {
    profiles,
    activeProfileId,
    isLoaded,
    createProfile,
    deleteProfile,
    updateProfileMetadata,
    updateProfileData,
    selectProfile,
    getActiveProfile,
  } = useProfiles();

  const [activeTab, setActiveTab] = useState<'analysis' | 'form' | 'profiles'>('analysis');
  const [formData, setFormData] = useState({
    creditScore: 742,
    paymentHistory: 98,
    debtUtilization: 32,
    accounts: 8,
    inquiries: 1,
  });

  // Update formData when active profile changes
  useEffect(() => {
    if (isLoaded && activeProfileId) {
      const profile = getActiveProfile();
      if (profile) {
        setFormData({
          creditScore: profile.creditScore,
          paymentHistory: profile.paymentHistory,
          debtUtilization: profile.debtUtilization,
          accounts: profile.accounts,
          inquiries: profile.inquiries,
        });
      }
    }
  }, [activeProfileId, isLoaded, getActiveProfile]);

  const creditScore = formData.creditScore;
  const trendData = [
    { month: 'Jun', score: creditScore - 27 },
    { month: 'Jul', score: creditScore - 22 },
    { month: 'Aug', score: creditScore - 14 },
    { month: 'Sep', score: creditScore - 10 },
    { month: 'Oct', score: creditScore - 4 },
    { month: 'Nov', score: creditScore },
  ];

  const metrics = [
    { label: 'Payment History', value: `${formData.paymentHistory}%`, status: 'good' as const },
    { label: 'Debt Utilization', value: `${formData.debtUtilization}%`, status: 'good' as const },
    { label: 'Active Accounts', value: `${formData.accounts}`, status: 'good' as const },
    { label: 'Recent Inquiries', value: `${formData.inquiries}`, status: 'fair' as const },
  ];

  const handleFormSubmit = (data: any) => {
    const updatedData = {
      creditScore: parseInt(data.creditScore),
      paymentHistory: parseInt(data.paymentHistory),
      debtUtilization: parseInt(data.debtUtilization),
      accounts: parseInt(data.activeAccounts),
      inquiries: parseInt(data.recentInquiries),
    };
    setFormData(updatedData);

    // Update active profile with new data
    if (activeProfileId) {
      updateProfileData(activeProfileId, updatedData);
    }

    setActiveTab('analysis');
  };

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
                    <Zap className="h-5 w-5 text-accent-foreground" />
                  </div>
                  <h1 className="text-2xl font-bold text-foreground">CreditAI</h1>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">AI-Powered Credit Score Analysis</p>
            </div>
            <div className="flex gap-2">
              <Button
                variant={activeTab === 'profiles' ? 'default' : 'outline'}
                className="gap-2"
                onClick={() => setActiveTab('profiles')}
              >
                <Users className="h-4 w-4" />
                Profiles
              </Button>
              <Button
                variant={activeTab === 'analysis' ? 'default' : 'outline'}
                className="gap-2"
                onClick={() => setActiveTab('analysis')}
              >
                <Zap className="h-4 w-4" />
                Analysis
              </Button>
              <Button
                variant={activeTab === 'form' ? 'default' : 'outline'}
                className="gap-2"
                onClick={() => setActiveTab('form')}
              >
                <FormInput className="h-4 w-4" />
                Enter Info
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Profiles Tab */}
        {activeTab === 'profiles' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Manage Credit Profiles</h2>
              <p className="text-muted-foreground">
                Create and manage multiple credit profiles for different people or purposes
              </p>
            </div>
            <div className="grid gap-8 lg:grid-cols-4">
              <Card className="border-border/50 bg-card/50 p-6 lg:col-span-1 lg:h-fit">
                <ProfileManager
                  profiles={profiles}
                  activeProfileId={activeProfileId}
                  onProfileSelect={selectProfile}
                  onProfileCreate={createProfile}
                  onProfileDelete={deleteProfile}
                  onProfileUpdate={updateProfileMetadata}
                />
              </Card>
              {activeProfileId && getActiveProfile() && (
                <Card className="border-border/50 bg-card/50 p-6 lg:col-span-3 lg:p-8">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {getActiveProfile()?.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">{getActiveProfile()?.email}</p>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2 rounded-lg border border-border/50 bg-background p-4">
                        <p className="text-xs font-medium text-muted-foreground">Credit Score</p>
                        <p className="text-3xl font-bold text-accent">
                          {getActiveProfile()?.creditScore}
                        </p>
                      </div>
                      <div className="space-y-2 rounded-lg border border-border/50 bg-background p-4">
                        <p className="text-xs font-medium text-muted-foreground">Payment History</p>
                        <p className="text-3xl font-bold text-primary">
                          {getActiveProfile()?.paymentHistory}%
                        </p>
                      </div>
                      <div className="space-y-2 rounded-lg border border-border/50 bg-background p-4">
                        <p className="text-xs font-medium text-muted-foreground">Debt Utilization</p>
                        <p className="text-3xl font-bold text-primary">
                          {getActiveProfile()?.debtUtilization}%
                        </p>
                      </div>
                      <div className="space-y-2 rounded-lg border border-border/50 bg-background p-4">
                        <p className="text-xs font-medium text-muted-foreground">Active Accounts</p>
                        <p className="text-3xl font-bold text-primary">
                          {getActiveProfile()?.accounts}
                        </p>
                      </div>
                    </div>

                    <Button
                      className="w-full gap-2 bg-accent hover:bg-accent/90"
                      onClick={() => setActiveTab('form')}
                    >
                      <FormInput className="h-4 w-4" />
                      Edit Credit Information
                    </Button>
                  </div>
                </Card>
              )}
              {!activeProfileId && (
                <Card className="border-border/50 bg-card/50 p-6 lg:col-span-3">
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <Users className="mb-4 h-12 w-12 text-muted-foreground/50" />
                    <p className="text-muted-foreground">
                      Create your first credit profile to get started
                    </p>
                  </div>
                </Card>
              )}
            </div>
          </div>
        )}

        {/* Form Tab */}
        {activeTab === 'form' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Credit Information Form</h2>
              <p className="text-muted-foreground">
                Provide your credit details to receive personalized AI-powered insights
              </p>
            </div>
            <div className="grid gap-8 lg:grid-cols-3">
              <Card className="border-border/50 bg-card/50 p-6 lg:col-span-2 lg:p-8">
                <MultiCreditForm
                  onSubmit={handleFormSubmit}
                  defaultValues={{
                    creditScore: String(formData.creditScore),
                    paymentHistory: String(formData.paymentHistory),
                    debtUtilization: String(formData.debtUtilization),
                    activeAccounts: String(formData.accounts),
                    recentInquiries: String(formData.inquiries),
                  }}
                />
              </Card>
              <div className="space-y-4 lg:col-span-1">
                <FormGuidance />
              </div>
            </div>
          </div>
        )}

        {/* Analysis Tab */}
        {activeTab === 'analysis' && (
          <div>
            {/* Score Section */}
            <div className="grid gap-8 lg:grid-cols-3">
              {/* Left Column - Main Score */}
              <div className="lg:col-span-1">
                <Card className="border-accent/20 bg-gradient-to-br from-card via-card to-primary/5 p-8">
                  <CreditScoreChart currentScore={creditScore} trend={trendData} />
                </Card>
              </div>

              {/* Right Column - Insights */}
              <div className="space-y-6 lg:col-span-2">
                <AIInsights
                  creditScore={creditScore}
                  paymentHistory={98}
                  debtUtilization={32}
                  accounts={8}
                  inquiries={1}
                />

                {/* Quick Stats */}
                <div className="grid gap-4 md:grid-cols-2">
                  <Card className="border-green-200/50 bg-green-50 p-4 dark:border-green-900/50 dark:bg-green-950/20">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xs font-medium text-green-600 dark:text-green-400">Score Trend</p>
                        <p className="mt-1 text-2xl font-bold text-green-700 dark:text-green-300">+27 points</p>
                        <p className="text-xs text-green-600/75 dark:text-green-400/75">Over 6 months</p>
                      </div>
                      <TrendingUp className="h-8 w-8 text-green-500/30" />
                    </div>
                  </Card>

                  <Card className="border-blue-200/50 bg-blue-50 p-4 dark:border-blue-900/50 dark:bg-blue-950/20">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xs font-medium text-blue-600 dark:text-blue-400">Credit Range</p>
                        <p className="mt-1 text-2xl font-bold text-blue-700 dark:text-blue-300">Excellent</p>
                        <p className="text-xs text-blue-600/75 dark:text-blue-400/75">750 - 850</p>
                      </div>
                      <Zap className="h-8 w-8 text-blue-500/30" />
                    </div>
                  </Card>
                </div>
              </div>
            </div>

            {/* Metrics Section */}
            <div className="mt-8">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-foreground">Credit Profile Breakdown</h2>
              </div>
              <CreditMetrics metrics={metrics} />
            </div>

            {/* Factor Cards */}
            <div className="mt-8 space-y-4">
              <h2 className="text-lg font-semibold text-foreground">What Affects Your Score</h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {[
                  { factor: 'Payment History', weight: '35%', description: 'On-time payments' },
                  { factor: 'Credit Utilization', weight: '30%', description: 'Debt-to-credit ratio' },
                  { factor: 'Credit Age', weight: '15%', description: 'Average account age' },
                  { factor: 'Inquiries & Mix', weight: '20%', description: 'Account diversity' },
                ].map((item, idx) => (
                  <Card key={idx} className="border-border/50 p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <p className="font-medium text-foreground">{item.factor}</p>
                      <span className="rounded-full bg-accent/20 px-2 py-1 text-xs font-semibold text-accent">
                        {item.weight}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </Card>
                ))}
              </div>
            </div>

            {/* Recommendations */}
            <div className="mt-8 space-y-4">
              <h2 className="text-lg font-semibold text-foreground">Recommended Actions</h2>
              <div className="space-y-3">
                {[
                  { action: 'Keep Payment History Clean', timeframe: 'Ongoing' },
                  { action: 'Reduce Credit Card Balances', timeframe: 'Next 30 Days' },
                  { action: 'Avoid New Credit Inquiries', timeframe: 'Next 6 Months' },
                ].map((rec, idx) => (
                  <Card key={idx} className="border-border/50 bg-card/50 p-4">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-foreground">{rec.action}</p>
                      <span className="text-xs text-muted-foreground">{rec.timeframe}</span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
