'use client';

import React from "react"

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AlertCircle, CheckCircle, Loader2 } from 'lucide-react';

interface CreditFormData {
  fullName: string;
  email: string;
  phone: string;
  creditScore: string;
  paymentHistory: string;
  debtUtilization: string;
  activeAccounts: string;
  recentInquiries: string;
  creditAge: string;
  totalDebt: string;
  annualIncome: string;
  employmentStatus: string;
}

interface CreditFormProps {
  onSubmit?: (data: CreditFormData) => void;
  defaultValues?: Partial<CreditFormData>;
}

export function CreditForm({ onSubmit, defaultValues }: CreditFormProps) {
  const [formData, setFormData] = useState<CreditFormData>({
    fullName: defaultValues?.fullName || '',
    email: defaultValues?.email || '',
    phone: defaultValues?.phone || '',
    creditScore: defaultValues?.creditScore || '700',
    paymentHistory: defaultValues?.paymentHistory || '95',
    debtUtilization: defaultValues?.debtUtilization || '35',
    activeAccounts: defaultValues?.activeAccounts || '5',
    recentInquiries: defaultValues?.recentInquiries || '0',
    creditAge: defaultValues?.creditAge || '8',
    totalDebt: defaultValues?.totalDebt || '15000',
    annualIncome: defaultValues?.annualIncome || '75000',
    employmentStatus: defaultValues?.employmentStatus || 'employed',
  });

  const [errors, setErrors] = useState<Partial<CreditFormData>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Partial<CreditFormData> = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Name is required';
    if (!formData.email.trim() || !formData.email.includes('@'))
      newErrors.email = 'Valid email is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';

    const score = parseInt(formData.creditScore);
    if (isNaN(score) || score < 300 || score > 850)
      newErrors.creditScore = 'Score must be between 300-850';

    const payment = parseInt(formData.paymentHistory);
    if (isNaN(payment) || payment < 0 || payment > 100)
      newErrors.paymentHistory = 'Payment history must be 0-100%';

    const utilization = parseInt(formData.debtUtilization);
    if (isNaN(utilization) || utilization < 0 || utilization > 100)
      newErrors.debtUtilization = 'Utilization must be 0-100%';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return false;
    }
    return true;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name as keyof CreditFormData]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      if (onSubmit) {
        onSubmit(formData);
      }

      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Personal Information Section */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Personal Information</h3>
          <p className="text-sm text-muted-foreground">Basic details about the applicant</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="fullName" className="text-sm font-medium">
              Full Name *
            </Label>
            <Input
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="John Doe"
              className="border-border/50"
            />
            {errors.fullName && (
              <p className="flex items-center gap-1 text-xs text-destructive">
                <AlertCircle className="h-3 w-3" />
                {errors.fullName}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium">
              Email *
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className="border-border/50"
            />
            {errors.email && (
              <p className="flex items-center gap-1 text-xs text-destructive">
                <AlertCircle className="h-3 w-3" />
                {errors.email}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-sm font-medium">
              Phone Number *
            </Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+1 (555) 123-4567"
              className="border-border/50"
            />
            {errors.phone && (
              <p className="flex items-center gap-1 text-xs text-destructive">
                <AlertCircle className="h-3 w-3" />
                {errors.phone}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="employmentStatus" className="text-sm font-medium">
              Employment Status
            </Label>
            <select
              id="employmentStatus"
              name="employmentStatus"
              value={formData.employmentStatus}
              onChange={handleChange}
              className="flex h-10 w-full rounded-md border border-border/50 bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="employed">Employed</option>
              <option value="self-employed">Self-Employed</option>
              <option value="retired">Retired</option>
              <option value="unemployed">Unemployed</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>
      </div>

      {/* Credit Score Section */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Credit Profile</h3>
          <p className="text-sm text-muted-foreground">Credit score and payment metrics</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="creditScore" className="text-sm font-medium">
              Credit Score *
            </Label>
            <Input
              id="creditScore"
              name="creditScore"
              type="number"
              min="300"
              max="850"
              value={formData.creditScore}
              onChange={handleChange}
              placeholder="742"
              className="border-border/50"
            />
            <p className="text-xs text-muted-foreground">Range: 300 - 850</p>
            {errors.creditScore && (
              <p className="flex items-center gap-1 text-xs text-destructive">
                <AlertCircle className="h-3 w-3" />
                {errors.creditScore}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="paymentHistory" className="text-sm font-medium">
              Payment History % *
            </Label>
            <Input
              id="paymentHistory"
              name="paymentHistory"
              type="number"
              min="0"
              max="100"
              value={formData.paymentHistory}
              onChange={handleChange}
              placeholder="95"
              className="border-border/50"
            />
            <p className="text-xs text-muted-foreground">On-time payments</p>
            {errors.paymentHistory && (
              <p className="flex items-center gap-1 text-xs text-destructive">
                <AlertCircle className="h-3 w-3" />
                {errors.paymentHistory}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="debtUtilization" className="text-sm font-medium">
              Debt Utilization % *
            </Label>
            <Input
              id="debtUtilization"
              name="debtUtilization"
              type="number"
              min="0"
              max="100"
              value={formData.debtUtilization}
              onChange={handleChange}
              placeholder="32"
              className="border-border/50"
            />
            <p className="text-xs text-muted-foreground">Credit usage ratio</p>
            {errors.debtUtilization && (
              <p className="flex items-center gap-1 text-xs text-destructive">
                <AlertCircle className="h-3 w-3" />
                {errors.debtUtilization}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="activeAccounts" className="text-sm font-medium">
              Active Accounts
            </Label>
            <Input
              id="activeAccounts"
              name="activeAccounts"
              type="number"
              min="0"
              value={formData.activeAccounts}
              onChange={handleChange}
              placeholder="8"
              className="border-border/50"
            />
            <p className="text-xs text-muted-foreground">Open credit accounts</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="recentInquiries" className="text-sm font-medium">
              Recent Inquiries
            </Label>
            <Input
              id="recentInquiries"
              name="recentInquiries"
              type="number"
              min="0"
              value={formData.recentInquiries}
              onChange={handleChange}
              placeholder="1"
              className="border-border/50"
            />
            <p className="text-xs text-muted-foreground">Last 6 months</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="creditAge" className="text-sm font-medium">
              Average Credit Age (years)
            </Label>
            <Input
              id="creditAge"
              name="creditAge"
              type="number"
              min="0"
              value={formData.creditAge}
              onChange={handleChange}
              placeholder="8"
              className="border-border/50"
            />
            <p className="text-xs text-muted-foreground">Account age in years</p>
          </div>
        </div>
      </div>

      {/* Financial Information Section */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Financial Information</h3>
          <p className="text-sm text-muted-foreground">Debt and income details</p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="totalDebt" className="text-sm font-medium">
              Total Debt ($)
            </Label>
            <Input
              id="totalDebt"
              name="totalDebt"
              type="number"
              min="0"
              value={formData.totalDebt}
              onChange={handleChange}
              placeholder="15000"
              className="border-border/50"
            />
            <p className="text-xs text-muted-foreground">Outstanding balance</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="annualIncome" className="text-sm font-medium">
              Annual Income ($)
            </Label>
            <Input
              id="annualIncome"
              name="annualIncome"
              type="number"
              min="0"
              value={formData.annualIncome}
              onChange={handleChange}
              placeholder="75000"
              className="border-border/50"
            />
            <p className="text-xs text-muted-foreground">Gross annual income</p>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium">Debt-to-Income Ratio</Label>
            <Card className="flex items-center justify-center bg-secondary/50 p-3">
              <p className="text-lg font-bold text-primary">
                {formData.annualIncome && formData.totalDebt
                  ? (
                      ((parseInt(formData.totalDebt) / parseInt(formData.annualIncome)) *
                        100) /
                      12
                    ).toFixed(1)
                  : '0'}
                %
              </p>
            </Card>
            <p className="text-xs text-muted-foreground">Monthly ratio</p>
          </div>
        </div>
      </div>

      {/* Submit Section */}
      <div className="space-y-4 border-t border-border/50 pt-6">
        <Button
          type="submit"
          disabled={loading}
          className="w-full gap-2 bg-primary hover:bg-primary/90"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Processing...
            </>
          ) : (
            'Submit Credit Information'
          )}
        </Button>

        {submitted && (
          <Card className="border-accent/50 bg-accent/10 p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-5 w-5 text-accent" />
              <div>
                <p className="font-medium text-foreground">Successfully submitted!</p>
                <p className="text-sm text-muted-foreground">
                  We'll analyze your credit profile and provide recommendations.
                </p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </form>
  );
}
