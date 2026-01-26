"use client";

import React from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { 
  User, 
  DollarSign, 
  Briefcase, 
  Home, 
  AlertTriangle, 
  CreditCard, 
  Percent, 
  Banknote,
  TrendingUp,
  Dices,
  Send
} from "lucide-react";

export interface ApplicantData {
  applicant_id: string;
  net_income: number;
  monthly_debt: number;
  dti: number;
  disposable_income: number;
  emp_duration: string;
  residential_status: string;
  nsf_count: number;
  overdraft_usage: number;
  gambling_percent: number;
  loan_amount: number;
}

interface ApplicantFormProps {
  formData: ApplicantData;
  onFormChange: (data: ApplicantData) => void;
  onSubmit: () => Promise<void>;
  isLoading: boolean;
}

export function ApplicantForm({ formData, onFormChange, onSubmit, isLoading }: ApplicantFormProps) {
  const handleInputChange = (field: keyof ApplicantData, value: string | number) => {
    onFormChange({ ...formData, [field]: value });
  };

  const handleNumberInput = (field: keyof ApplicantData, value: string) => {
    const numValue = value === "" ? 0 : parseFloat(value);
    handleInputChange(field, isNaN(numValue) ? 0 : numValue);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit();
  };

  const isFormValid = formData.applicant_id && 
    formData.emp_duration && 
    formData.residential_status && 
    formData.loan_amount > 0;

  return (
    <Card className="border-border/60 shadow-lg bg-card">
      <CardHeader className="pb-4 border-b border-border/40 bg-muted/30">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <User className="h-5 w-5" />
          </div>
          <div>
            <CardTitle className="text-xl font-semibold tracking-tight">Applicant Details</CardTitle>
            <CardDescription className="text-muted-foreground">Enter loan application information for risk analysis</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-6 pb-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Applicant ID */}
          <div className="space-y-2">
            <Label htmlFor="applicant_id" className="text-sm font-semibold flex items-center gap-2">
              <User className="h-4 w-4 text-primary" />
              Applicant ID
            </Label>
            <Input
              id="applicant_id"
              type="text"
              placeholder="e.g., APP-2024-001"
              value={formData.applicant_id}
              onChange={(e) => handleInputChange("applicant_id", e.target.value)}
              className="h-11 bg-background border-input focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>

          {/* Financial Information */}
          <div className="space-y-4 p-4 rounded-xl bg-muted/40 border border-border/40">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-primary" />
              Financial Information
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="net_income" className="text-sm font-medium text-muted-foreground">
                  Net Income ($)
                </Label>
                <Input
                  id="net_income"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="5000.00"
                  value={formData.net_income || ""}
                  onChange={(e) => handleNumberInput("net_income", e.target.value)}
                  className="h-10 bg-background border-input focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="monthly_debt" className="text-sm font-medium text-muted-foreground">
                  Monthly Debt ($)
                </Label>
                <Input
                  id="monthly_debt"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="1500.00"
                  value={formData.monthly_debt || ""}
                  onChange={(e) => handleNumberInput("monthly_debt", e.target.value)}
                  className="h-10 bg-background border-input focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dti" className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                  <Percent className="h-3 w-3" />
                  DTI Ratio (0.0-1.0)
                </Label>
                <Input
                  id="dti"
                  type="number"
                  step="0.01"
                  min="0"
                  max="1"
                  placeholder="0.30"
                  value={formData.dti || ""}
                  onChange={(e) => handleNumberInput("dti", e.target.value)}
                  className="h-10 bg-background border-input focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="disposable_income" className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                  <Banknote className="h-3 w-3" />
                  Disposable Income ($)
                </Label>
                <Input
                  id="disposable_income"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="2000.00"
                  value={formData.disposable_income || ""}
                  onChange={(e) => handleNumberInput("disposable_income", e.target.value)}
                  className="h-10 bg-background border-input focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Employment & Residential */}
          <div className="space-y-4 p-4 rounded-xl bg-muted/40 border border-border/40">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-primary" />
              Employment & Housing
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="emp_duration" className="text-sm font-medium text-muted-foreground">
                  Employment Duration
                </Label>
                <Select
                  value={formData.emp_duration}
                  onValueChange={(value) => handleInputChange("emp_duration", value)}
                >
                  <SelectTrigger id="emp_duration" className="h-10 bg-background border-input focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all">
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Unemployed">Unemployed</SelectItem>
                    <SelectItem value="<1 yr">Less than 1 year</SelectItem>
                    <SelectItem value=">2 yr">More than 2 years</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="residential_status" className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                  <Home className="h-3 w-3" />
                  Residential Status
                </Label>
                <Select
                  value={formData.residential_status}
                  onValueChange={(value) => handleInputChange("residential_status", value)}
                >
                  <SelectTrigger id="residential_status" className="h-10 bg-background border-input focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="RENT">Renting</SelectItem>
                    <SelectItem value="OWN">Home Owner</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Risk Indicators */}
          <div className="space-y-4 p-4 rounded-xl bg-muted/40 border border-border/40">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-primary" />
              Risk Indicators
            </h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nsf_count" className="text-sm font-medium text-muted-foreground">
                  NSF Count
                </Label>
                <Input
                  id="nsf_count"
                  type="number"
                  min="0"
                  step="1"
                  placeholder="0"
                  value={formData.nsf_count || ""}
                  onChange={(e) => handleNumberInput("nsf_count", e.target.value)}
                  className="h-10 bg-background border-input focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="overdraft_usage" className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" />
                  Overdraft ($)
                </Label>
                <Input
                  id="overdraft_usage"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={formData.overdraft_usage || ""}
                  onChange={(e) => handleNumberInput("overdraft_usage", e.target.value)}
                  className="h-10 bg-background border-input focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="gambling_percent" className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                  <Dices className="h-3 w-3" />
                  Gambling %
                </Label>
                <Input
                  id="gambling_percent"
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  placeholder="0.00"
                  value={formData.gambling_percent || ""}
                  onChange={(e) => handleNumberInput("gambling_percent", e.target.value)}
                  className="h-10 bg-background border-input focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Loan Amount */}
          <div className="space-y-2 p-4 rounded-xl bg-primary/5 border border-primary/20">
            <Label htmlFor="loan_amount" className="text-sm font-semibold flex items-center gap-2 text-primary">
              <CreditCard className="h-4 w-4" />
              Requested Loan Amount ($)
            </Label>
            <Input
              id="loan_amount"
              type="number"
              step="0.01"
              min="0"
              placeholder="10000.00"
              value={formData.loan_amount || ""}
              onChange={(e) => handleNumberInput("loan_amount", e.target.value)}
              className="h-12 text-lg font-semibold bg-background border-primary/30 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>

          <Button
            type="submit"
            className="w-full h-12 text-base font-semibold shadow-md hover:shadow-lg transition-all"
            disabled={isLoading || !isFormValid}
          >
            {isLoading ? (
              <>
                <Spinner className="mr-2 h-5 w-5" />
                Analyzing Risk...
              </>
            ) : (
              <>
                <Send className="mr-2 h-5 w-5" />
                Analyze Risk
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
