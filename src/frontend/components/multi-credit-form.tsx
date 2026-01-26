'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AlertCircle, CheckCircle, Loader2, Plus, X, Upload, FileText } from 'lucide-react';

interface CreditItem {
  id: string;
  creditorName: string;
  accountNumber: string;
  creditType: string;
  creditLimit: string;
  currentBalance: string;
  minimumPayment: string;
  interestRate: string;
  status: string;
}

interface FormData {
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
  credits: CreditItem[];
  financialFiles: File[];
}

interface MultiCreditFormProps {
  onSubmit?: (data: FormData) => void;
  defaultValues?: Partial<FormData>;
}

export function MultiCreditForm({ onSubmit, defaultValues }: MultiCreditFormProps) {
  const [formData, setFormData] = useState<FormData>({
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
    credits: defaultValues?.credits || [
      {
        id: '1',
        creditorName: '',
        accountNumber: '',
        creditType: 'credit-card',
        creditLimit: '',
        currentBalance: '',
        minimumPayment: '',
        interestRate: '',
        status: 'active',
      },
    ],
    financialFiles: defaultValues?.financialFiles || [],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<{ name: string; size: string }[]>([]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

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

    formData.credits.forEach((credit, index) => {
      if (!credit.creditorName.trim())
        newErrors[`credit-${index}-creditor`] = 'Creditor name is required';
      if (!credit.accountNumber.trim())
        newErrors[`credit-${index}-account`] = 'Account number is required';
      if (credit.creditLimit && isNaN(parseInt(credit.creditLimit)))
        newErrors[`credit-${index}-limit`] = 'Must be a valid number';
      if (credit.currentBalance && isNaN(parseInt(credit.currentBalance)))
        newErrors[`credit-${index}-balance`] = 'Must be a valid number';
    });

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
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleCreditChange = (
    index: number,
    field: keyof CreditItem,
    value: string
  ) => {
    const newCredits = [...formData.credits];
    newCredits[index] = {
      ...newCredits[index],
      [field]: value,
    };
    setFormData((prev) => ({
      ...prev,
      credits: newCredits,
    }));
    const errorKey = `credit-${index}-${field}`;
    if (errors[errorKey]) {
      setErrors((prev) => ({
        ...prev,
        [errorKey]: '',
      }));
    }
  };

  const addCredit = () => {
    const newCredit: CreditItem = {
      id: String(Date.now()),
      creditorName: '',
      accountNumber: '',
      creditType: 'credit-card',
      creditLimit: '',
      currentBalance: '',
      minimumPayment: '',
      interestRate: '',
      status: 'active',
    };
    setFormData((prev) => ({
      ...prev,
      credits: [...prev.credits, newCredit],
    }));
  };

  const removeCredit = (index: number) => {
    if (formData.credits.length > 1) {
      setFormData((prev) => ({
        ...prev,
        credits: prev.credits.filter((_, i) => i !== index),
      }));
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const newUploadedFiles = files.map((file) => ({
        name: file.name,
        size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
      }));

      setUploadedFiles((prev) => [...prev, ...newUploadedFiles]);
      setFormData((prev) => ({
        ...prev,
        financialFiles: [...prev.financialFiles, ...files],
      }));
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index));
    setFormData((prev) => ({
      ...prev,
      financialFiles: prev.financialFiles.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      if (onSubmit) {
        onSubmit(formData);
      }

      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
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
          <p className="text-sm text-muted-foreground">
            Provide your basic information
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="fullName" className="text-foreground">
              Full Name
            </Label>
            <Input
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="mt-1.5"
              placeholder="John Doe"
            />
            {errors.fullName && (
              <p className="mt-1 flex items-center gap-1 text-sm text-destructive">
                <AlertCircle className="h-4 w-4" />
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="email" className="text-foreground">
              Email
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className="mt-1.5"
              placeholder="john@example.com"
            />
            {errors.email && (
              <p className="mt-1 flex items-center gap-1 text-sm text-destructive">
                <AlertCircle className="h-4 w-4" />
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="phone" className="text-foreground">
              Phone
            </Label>
            <Input
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="mt-1.5"
              placeholder="(555) 000-0000"
            />
            {errors.phone && (
              <p className="mt-1 flex items-center gap-1 text-sm text-destructive">
                <AlertCircle className="h-4 w-4" />
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="employmentStatus" className="text-foreground">
              Employment Status
            </Label>
            <select
              id="employmentStatus"
              name="employmentStatus"
              value={formData.employmentStatus}
              onChange={handleChange}
              className="mt-1.5 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base text-foreground ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="employed">Employed</option>
              <option value="self-employed">Self-Employed</option>
              <option value="retired">Retired</option>
              <option value="unemployed">Unemployed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Credit Profile Section */}
      <div className="space-y-4 border-t border-border pt-8">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Credit Profile</h3>
          <p className="text-sm text-muted-foreground">
            Your overall credit metrics
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Label htmlFor="creditScore" className="text-foreground">
              Credit Score
            </Label>
            <Input
              id="creditScore"
              name="creditScore"
              type="number"
              value={formData.creditScore}
              onChange={handleChange}
              className="mt-1.5"
              min="300"
              max="850"
            />
            {errors.creditScore && (
              <p className="mt-1 flex items-center gap-1 text-sm text-destructive">
                <AlertCircle className="h-4 w-4" />
                {errors.creditScore}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="paymentHistory" className="text-foreground">
              Payment History (%)
            </Label>
            <Input
              id="paymentHistory"
              name="paymentHistory"
              type="number"
              value={formData.paymentHistory}
              onChange={handleChange}
              className="mt-1.5"
              min="0"
              max="100"
            />
            {errors.paymentHistory && (
              <p className="mt-1 flex items-center gap-1 text-sm text-destructive">
                <AlertCircle className="h-4 w-4" />
                {errors.paymentHistory}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="debtUtilization" className="text-foreground">
              Debt Utilization (%)
            </Label>
            <Input
              id="debtUtilization"
              name="debtUtilization"
              type="number"
              value={formData.debtUtilization}
              onChange={handleChange}
              className="mt-1.5"
              min="0"
              max="100"
            />
            {errors.debtUtilization && (
              <p className="mt-1 flex items-center gap-1 text-sm text-destructive">
                <AlertCircle className="h-4 w-4" />
                {errors.debtUtilization}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="activeAccounts" className="text-foreground">
              Active Accounts
            </Label>
            <Input
              id="activeAccounts"
              name="activeAccounts"
              type="number"
              value={formData.activeAccounts}
              onChange={handleChange}
              className="mt-1.5"
              min="0"
            />
          </div>

          <div>
            <Label htmlFor="recentInquiries" className="text-foreground">
              Recent Inquiries
            </Label>
            <Input
              id="recentInquiries"
              name="recentInquiries"
              type="number"
              value={formData.recentInquiries}
              onChange={handleChange}
              className="mt-1.5"
              min="0"
            />
          </div>

          <div>
            <Label htmlFor="creditAge" className="text-foreground">
              Credit Age (years)
            </Label>
            <Input
              id="creditAge"
              name="creditAge"
              type="number"
              value={formData.creditAge}
              onChange={handleChange}
              className="mt-1.5"
              min="0"
            />
          </div>
        </div>
      </div>

      {/* Financial Information Section */}
      <div className="space-y-4 border-t border-border pt-8">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Financial Information</h3>
          <p className="text-sm text-muted-foreground">
            Your income and debt overview
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="totalDebt" className="text-foreground">
              Total Debt ($)
            </Label>
            <Input
              id="totalDebt"
              name="totalDebt"
              type="number"
              value={formData.totalDebt}
              onChange={handleChange}
              className="mt-1.5"
              min="0"
            />
          </div>

          <div>
            <Label htmlFor="annualIncome" className="text-foreground">
              Annual Income ($)
            </Label>
            <Input
              id="annualIncome"
              name="annualIncome"
              type="number"
              value={formData.annualIncome}
              onChange={handleChange}
              className="mt-1.5"
              min="0"
            />
          </div>
        </div>
      </div>

      {/* Credits Section */}
      <div className="space-y-4 border-t border-border pt-8">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Your Credits</h3>
            <p className="text-sm text-muted-foreground">
              Add and manage your credit accounts
            </p>
          </div>
          <Button
            type="button"
            onClick={addCredit}
            variant="outline"
            className="gap-2 bg-transparent"
          >
            <Plus className="h-4 w-4" />
            Add Credit
          </Button>
        </div>

        <div className="space-y-4">
          {formData.credits.map((credit, index) => (
            <Card
              key={credit.id}
              className="border-border/50 bg-secondary/5 p-4 sm:p-6"
            >
              <div className="mb-4 flex items-center justify-between">
                <h4 className="font-medium text-foreground">
                  Credit Account {index + 1}
                </h4>
                {formData.credits.length > 1 && (
                  <Button
                    type="button"
                    onClick={() => removeCredit(index)}
                    variant="ghost"
                    size="sm"
                    className="text-destructive hover:text-destructive"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <Label className="text-foreground">Creditor Name</Label>
                  <Input
                    value={credit.creditorName}
                    onChange={(e) =>
                      handleCreditChange(index, 'creditorName', e.target.value)
                    }
                    className="mt-1.5"
                    placeholder="e.g., Chase, Bank of America"
                  />
                  {errors[`credit-${index}-creditor`] && (
                    <p className="mt-1 text-sm text-destructive">
                      {errors[`credit-${index}-creditor`]}
                    </p>
                  )}
                </div>

                <div>
                  <Label className="text-foreground">Account Number</Label>
                  <Input
                    value={credit.accountNumber}
                    onChange={(e) =>
                      handleCreditChange(index, 'accountNumber', e.target.value)
                    }
                    className="mt-1.5"
                    placeholder="Last 4 digits"
                  />
                  {errors[`credit-${index}-account`] && (
                    <p className="mt-1 text-sm text-destructive">
                      {errors[`credit-${index}-account`]}
                    </p>
                  )}
                </div>

                <div>
                  <Label className="text-foreground">Credit Type</Label>
                  <select
                    value={credit.creditType}
                    onChange={(e) =>
                      handleCreditChange(index, 'creditType', e.target.value)
                    }
                    className="mt-1.5 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base text-foreground ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <option value="credit-card">Credit Card</option>
                    <option value="auto-loan">Auto Loan</option>
                    <option value="mortgage">Mortgage</option>
                    <option value="personal-loan">Personal Loan</option>
                    <option value="student-loan">Student Loan</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <Label className="text-foreground">Credit Limit ($)</Label>
                  <Input
                    type="number"
                    value={credit.creditLimit}
                    onChange={(e) =>
                      handleCreditChange(index, 'creditLimit', e.target.value)
                    }
                    className="mt-1.5"
                    placeholder="0"
                    min="0"
                  />
                </div>

                <div>
                  <Label className="text-foreground">Current Balance ($)</Label>
                  <Input
                    type="number"
                    value={credit.currentBalance}
                    onChange={(e) =>
                      handleCreditChange(index, 'currentBalance', e.target.value)
                    }
                    className="mt-1.5"
                    placeholder="0"
                    min="0"
                  />
                </div>

                <div>
                  <Label className="text-foreground">Interest Rate (%)</Label>
                  <Input
                    type="number"
                    value={credit.interestRate}
                    onChange={(e) =>
                      handleCreditChange(index, 'interestRate', e.target.value)
                    }
                    className="mt-1.5"
                    placeholder="0.0"
                    min="0"
                    step="0.01"
                  />
                </div>

                <div>
                  <Label className="text-foreground">Minimum Payment ($)</Label>
                  <Input
                    type="number"
                    value={credit.minimumPayment}
                    onChange={(e) =>
                      handleCreditChange(index, 'minimumPayment', e.target.value)
                    }
                    className="mt-1.5"
                    placeholder="0"
                    min="0"
                  />
                </div>

                <div>
                  <Label className="text-foreground">Account Status</Label>
                  <select
                    value={credit.status}
                    onChange={(e) =>
                      handleCreditChange(index, 'status', e.target.value)
                    }
                    className="mt-1.5 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base text-foreground ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <option value="active">Active</option>
                    <option value="closed">Closed</option>
                    <option value="delinquent">Delinquent</option>
                  </select>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* File Upload Section */}
      <div className="space-y-4 border-t border-border pt-8">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Financial Documents</h3>
          <p className="text-sm text-muted-foreground">
            Upload bank statements, tax returns, or other financial documents
          </p>
        </div>

        <div className="space-y-4">
          <div className="rounded-lg border-2 border-dashed border-border/50 p-6 text-center hover:border-primary/50 transition-colors">
            <input
              type="file"
              id="files"
              multiple
              onChange={handleFileUpload}
              accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png"
              className="hidden"
            />
            <label
              htmlFor="files"
              className="flex cursor-pointer flex-col items-center justify-center gap-2"
            >
              <div className="rounded-lg bg-primary/10 p-3">
                <Upload className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  Click to upload or drag and drop
                </p>
                <p className="text-xs text-muted-foreground">
                  PDF, DOC, DOCX, XLS, XLSX, JPG, PNG up to 10MB each
                </p>
              </div>
            </label>
          </div>

          {uploadedFiles.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-foreground">
                Uploaded Files ({uploadedFiles.length})
              </h4>
              <div className="space-y-2">
                {uploadedFiles.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between rounded-lg border border-border bg-card/50 p-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="rounded bg-primary/10 p-2">
                        <FileText className="h-4 w-4 text-primary" />
                      </div>
                      <div className="text-sm">
                        <p className="font-medium text-foreground">{file.name}</p>
                        <p className="text-xs text-muted-foreground">{file.size}</p>
                      </div>
                    </div>
                    <Button
                      type="button"
                      onClick={() => removeFile(index)}
                      variant="ghost"
                      size="sm"
                      className="text-destructive hover:text-destructive"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex gap-3 border-t border-border pt-8">
        <Button
          type="submit"
          disabled={loading}
          className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <CheckCircle className="h-4 w-4" />
              Submit Credit Information
            </>
          )}
        </Button>
      </div>

      {/* Success Message */}
      {submitted && (
        <div className="flex items-center gap-3 rounded-lg border border-primary/30 bg-primary/10 p-4 text-primary">
          <CheckCircle className="h-5 w-5 flex-shrink-0" />
          <div>
            <p className="font-medium">Credit information submitted successfully!</p>
            <p className="text-sm opacity-90">
              Your AI analysis will be ready in moments.
            </p>
          </div>
        </div>
      )}
    </form>
  );
}
