"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { ApplicantData } from "@/components/applicant-form";
import { 
  User, 
  DollarSign, 
  Briefcase, 
  Home, 
  AlertTriangle, 
  TrendingUp,
  Percent,
  CreditCard,
  Banknote
} from "lucide-react";

interface ApplicantSummaryProps {
  data: ApplicantData;
}

export function ApplicantSummary({ data }: ApplicantSummaryProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatPercent = (value: number) => {
    return `${(value * 100).toFixed(1)}%`;
  };

  const getDTIStatus = (dti: number) => {
    if (dti <= 0.36) return { label: "Good", variant: "success" as const };
    if (dti <= 0.43) return { label: "Fair", variant: "warning" as const };
    return { label: "High", variant: "destructive" as const };
  };

  const getRiskLevel = () => {
    let riskScore = 0;
    if (data.dti > 0.43) riskScore += 2;
    else if (data.dti > 0.36) riskScore += 1;
    if (data.nsf_count > 2) riskScore += 2;
    else if (data.nsf_count > 0) riskScore += 1;
    if (data.gambling_percent > 5) riskScore += 2;
    else if (data.gambling_percent > 2) riskScore += 1;
    if (data.emp_duration === "Unemployed") riskScore += 3;
    else if (data.emp_duration === "<1 yr") riskScore += 1;
    if (data.overdraft_usage > 500) riskScore += 1;

    if (riskScore <= 2) return { label: "Low Risk", color: "bg-success text-success-foreground" };
    if (riskScore <= 5) return { label: "Medium Risk", color: "bg-amber-500 text-white" };
    return { label: "High Risk", color: "bg-destructive text-destructive-foreground" };
  };

  const dtiStatus = getDTIStatus(data.dti);
  const riskLevel = getRiskLevel();

  const hasData = data.applicant_id || data.net_income > 0 || data.loan_amount > 0;

  if (!hasData) {
    return (
      <Card className="border-border/60 shadow-lg bg-card">
        <CardHeader className="pb-3 border-b border-border/40 bg-muted/30">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            Live Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          <p className="text-sm text-muted-foreground text-center py-6">
            Start entering applicant details to see a live summary
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border/60 shadow-lg bg-card">
      <CardHeader className="pb-3 border-b border-border/40 bg-muted/30">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            Live Summary
          </CardTitle>
          <Badge className={`${riskLevel.color} text-xs font-semibold`}>
            {riskLevel.label}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-4 space-y-4">
        {/* Applicant Info */}
        {data.applicant_id && (
          <div className="flex items-center justify-between py-2 border-b border-border/30">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <User className="h-4 w-4" />
              Applicant
            </div>
            <span className="text-sm font-medium font-mono">{data.applicant_id}</span>
          </div>
        )}

        {/* Loan Amount */}
        {data.loan_amount > 0 && (
          <div className="flex items-center justify-between py-2 border-b border-border/30">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CreditCard className="h-4 w-4" />
              Loan Request
            </div>
            <span className="text-sm font-bold text-primary">{formatCurrency(data.loan_amount)}</span>
          </div>
        )}

        {/* Financial Metrics */}
        <div className="grid grid-cols-2 gap-3">
          {data.net_income > 0 && (
            <div className="p-3 rounded-lg bg-muted/40 space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <DollarSign className="h-3 w-3" />
                Net Income
              </div>
              <p className="text-sm font-semibold">{formatCurrency(data.net_income)}</p>
            </div>
          )}
          
          {data.monthly_debt > 0 && (
            <div className="p-3 rounded-lg bg-muted/40 space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Banknote className="h-3 w-3" />
                Monthly Debt
              </div>
              <p className="text-sm font-semibold">{formatCurrency(data.monthly_debt)}</p>
            </div>
          )}
        </div>

        {/* DTI Ratio */}
        {data.dti > 0 && (
          <div className="flex items-center justify-between py-2 border-b border-border/30">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Percent className="h-4 w-4" />
              DTI Ratio
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold">{formatPercent(data.dti)}</span>
              <Badge 
                variant={dtiStatus.variant === "success" ? "default" : dtiStatus.variant === "warning" ? "secondary" : "destructive"}
                className={`text-xs ${dtiStatus.variant === "success" ? "bg-success text-success-foreground" : dtiStatus.variant === "warning" ? "bg-amber-500 text-white" : ""}`}
              >
                {dtiStatus.label}
              </Badge>
            </div>
          </div>
        )}

        {/* Employment & Housing */}
        <div className="grid grid-cols-2 gap-3">
          {data.emp_duration && (
            <div className="p-3 rounded-lg bg-muted/40 space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Briefcase className="h-3 w-3" />
                Employment
              </div>
              <p className="text-sm font-semibold">{data.emp_duration}</p>
            </div>
          )}
          
          {data.residential_status && (
            <div className="p-3 rounded-lg bg-muted/40 space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Home className="h-3 w-3" />
                Housing
              </div>
              <p className="text-sm font-semibold">{data.residential_status === "OWN" ? "Owner" : "Renter"}</p>
            </div>
          )}
        </div>

        {/* Risk Indicators */}
        {(data.nsf_count > 0 || data.overdraft_usage > 0 || data.gambling_percent > 0) && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              <AlertTriangle className="h-3 w-3" />
              Risk Flags
            </div>
            <div className="flex flex-wrap gap-2">
              {data.nsf_count > 0 && (
                <Badge variant="outline" className="text-xs border-amber-500/50 text-amber-600">
                  {data.nsf_count} NSF
                </Badge>
              )}
              {data.overdraft_usage > 0 && (
                <Badge variant="outline" className="text-xs border-amber-500/50 text-amber-600">
                  {formatCurrency(data.overdraft_usage)} Overdraft
                </Badge>
              )}
              {data.gambling_percent > 0 && (
                <Badge variant="outline" className="text-xs border-amber-500/50 text-amber-600">
                  {data.gambling_percent}% Gambling
                </Badge>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
