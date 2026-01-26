'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CreditCard, TrendingUp, AlertCircle, CheckCircle, Clock, DollarSign } from 'lucide-react';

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

interface CreditAccountsManagerProps {
  accounts: CreditAccount[];
  totalDebt: number;
  onEditAccount?: (accountId: string) => void;
}

const creditTypeLabels: Record<string, string> = {
  'credit-card': 'Credit Card',
  'auto-loan': 'Auto Loan',
  mortgage: 'Mortgage',
  'student-loan': 'Student Loan',
  'personal-loan': 'Personal Loan',
  'home-equity': 'Home Equity',
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active':
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100';
    case 'closed':
      return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100';
    case 'delinquent':
      return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100';
    default:
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'active':
      return <CheckCircle className="h-4 w-4" />;
    case 'delinquent':
      return <AlertCircle className="h-4 w-4" />;
    default:
      return <Clock className="h-4 w-4" />;
  }
};

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
};

const calculateUtilization = (balance: number, limit: number) => {
  if (limit === 0) return 0;
  return Math.round((balance / limit) * 100);
};

export function CreditAccountsManager({
  accounts,
  totalDebt,
  onEditAccount,
}: CreditAccountsManagerProps) {
  const totalCreditLimit = accounts.reduce((sum, acc) => sum + acc.creditLimit, 0);
  const utilization = calculateUtilization(totalDebt, totalCreditLimit);

  const accountsByType = accounts.reduce(
    (acc, account) => {
      const type = creditTypeLabels[account.creditType] || account.creditType;
      if (!acc[type]) {
        acc[type] = [];
      }
      acc[type].push(account);
      return acc;
    },
    {} as Record<string, CreditAccount[]>
  );

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-border/50 bg-gradient-to-br from-card to-card/80 p-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">Total Accounts</p>
              <CreditCard className="h-4 w-4 text-primary" />
            </div>
            <p className="text-3xl font-bold text-foreground">{accounts.length}</p>
            <p className="text-xs text-muted-foreground">
              {accounts.filter((a) => a.status === 'active').length} active
            </p>
          </div>
        </Card>

        <Card className="border-border/50 bg-gradient-to-br from-card to-card/80 p-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">Total Debt</p>
              <DollarSign className="h-4 w-4 text-destructive" />
            </div>
            <p className="text-3xl font-bold text-foreground">{formatCurrency(totalDebt)}</p>
            <p className="text-xs text-muted-foreground">
              {totalDebt > 0
                ? `${((totalDebt / totalCreditLimit) * 100).toFixed(0)}% utilization`
                : 'No debt'}
            </p>
          </div>
        </Card>

        <Card className="border-border/50 bg-gradient-to-br from-card to-card/80 p-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">Avg Interest Rate</p>
              <TrendingUp className="h-4 w-4 text-accent" />
            </div>
            <p className="text-3xl font-bold text-foreground">
              {accounts.length > 0
                ? (accounts.reduce((sum, acc) => sum + acc.interestRate, 0) / accounts.length).toFixed(2)
                : '0'}
              %
            </p>
            <p className="text-xs text-muted-foreground">Weighted average</p>
          </div>
        </Card>
      </div>

      {/* Accounts by Type */}
      {Object.entries(accountsByType).map(([type, typeAccounts]) => (
        <div key={type} className="space-y-3">
          <h3 className="text-lg font-semibold text-foreground">{type}</h3>
          <div className="space-y-3">
            {typeAccounts.map((account) => {
              const util = calculateUtilization(account.currentBalance, account.creditLimit);
              const utilizationColor =
                util > 70 ? 'text-red-600' : util > 50 ? 'text-yellow-600' : 'text-green-600';

              return (
                <Card
                  key={account.id}
                  className="border-border/50 bg-card/50 p-4 transition-all hover:border-accent/50 hover:bg-card/80"
                >
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="space-y-1 flex-1">
                        <p className="font-semibold text-foreground">{account.creditorName}</p>
                        <p className="text-xs text-muted-foreground">
                          Account: ••••{account.accountNumber.slice(-4)}
                        </p>
                      </div>
                      <Badge className={getStatusColor(account.status)}>
                        <span className="mr-1">{getStatusIcon(account.status)}</span>
                        {account.status.charAt(0).toUpperCase() + account.status.slice(1)}
                      </Badge>
                    </div>

                    {/* Metrics Grid */}
                    <div className="grid gap-3 md:grid-cols-4">
                      <div className="space-y-1 rounded-lg border border-border/30 bg-background p-3">
                        <p className="text-xs font-medium text-muted-foreground">Balance</p>
                        <p className="text-lg font-semibold text-foreground">
                          {formatCurrency(account.currentBalance)}
                        </p>
                      </div>

                      <div className="space-y-1 rounded-lg border border-border/30 bg-background p-3">
                        <p className="text-xs font-medium text-muted-foreground">Limit</p>
                        <p className="text-lg font-semibold text-foreground">
                          {formatCurrency(account.creditLimit)}
                        </p>
                      </div>

                      <div className="space-y-1 rounded-lg border border-border/30 bg-background p-3">
                        <p className="text-xs font-medium text-muted-foreground">Min Payment</p>
                        <p className="text-lg font-semibold text-foreground">
                          {formatCurrency(account.minimumPayment)}
                        </p>
                      </div>

                      <div className="space-y-1 rounded-lg border border-border/30 bg-background p-3">
                        <p className="text-xs font-medium text-muted-foreground">APR</p>
                        <p className={`text-lg font-semibold ${utilizationColor}`}>
                          {account.interestRate.toFixed(2)}%
                        </p>
                      </div>
                    </div>

                    {/* Utilization Bar */}
                    {account.creditLimit > 0 && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-medium text-muted-foreground">Utilization</p>
                          <p className={`text-sm font-semibold ${utilizationColor}`}>{util}%</p>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-border/30">
                          <div
                            className={`h-full rounded-full transition-all ${
                              util > 70
                                ? 'bg-red-600'
                                : util > 50
                                  ? 'bg-yellow-600'
                                  : 'bg-green-600'
                            }`}
                            style={{ width: `${Math.min(util, 100)}%` }}
                          />
                        </div>
                      </div>
                    )}

                    {/* Action */}
                    {onEditAccount && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full bg-transparent"
                        onClick={() => onEditAccount(account.id)}
                      >
                        Edit Account
                      </Button>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      ))}

      {accounts.length === 0 && (
        <Card className="border-border/50 bg-card/50 p-12 text-center">
          <CreditCard className="mx-auto mb-4 h-12 w-12 text-muted-foreground/50" />
          <p className="text-muted-foreground">No credit accounts added yet</p>
        </Card>
      )}
    </div>
  );
}
