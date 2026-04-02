"use client";

import { useState } from "react";
import { DashboardHeader } from "@/components/dashboard-header";
import { ApplicantForm, type ApplicantData } from "@/components/applicant-form";
import { RiskAssessment, type AssessmentResult } from "@/components/risk-assessment";
import { ApplicantSummary } from "@/components/applicant-summary";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { TestTube2 } from "lucide-react";

const initialFormData: ApplicantData = {
  applicant_id: "",
  net_income: 0,
  monthly_debt: 0,
  dti: 0,
  disposable_income: 0,
  emp_duration: "",
  residential_status: "",
  nsf_count: 0,
  overdraft_usage: 0,
  gambling_percent: 0,
  loan_amount: 0,
};

// Demo mode generates realistic responses based on the form data
function generateDemoAssessment(data: ApplicantData): AssessmentResult {
  // Calculate risk score
  let riskScore = 0;
  const factors: string[] = [];
  const positives: string[] = [];

  // DTI evaluation
  if (data.dti > 0.50) {
    riskScore += 30;
    factors.push("Critical: DTI ratio exceeds 50%");
  } else if (data.dti > 0.43) {
    riskScore += 20;
    factors.push("Warning: DTI ratio above 43% threshold");
  } else if (data.dti <= 0.36) {
    positives.push("Healthy DTI ratio under 36%");
  }

  // Employment evaluation
  if (data.emp_duration === "Unemployed") {
    riskScore += 40;
    factors.push("Critical: Applicant is currently unemployed");
  } else if (data.emp_duration === "<1 yr") {
    riskScore += 15;
    factors.push("Note: Employment duration less than 1 year");
  } else if (data.emp_duration === ">2 yr") {
    positives.push("Stable employment history (2+ years)");
  }

  // NSF evaluation
  if (data.nsf_count > 3) {
    riskScore += 25;
    factors.push(`High NSF count: ${data.nsf_count} incidents recorded`);
  } else if (data.nsf_count > 0) {
    riskScore += 10;
    factors.push(`NSF incidents: ${data.nsf_count} on record`);
  } else {
    positives.push("No NSF incidents on record");
  }

  // Gambling evaluation
  if (data.gambling_percent > 10) {
    riskScore += 30;
    factors.push(`Critical: Gambling activity at ${data.gambling_percent}% of income`);
  } else if (data.gambling_percent > 5) {
    riskScore += 15;
    factors.push(`Elevated gambling activity: ${data.gambling_percent}%`);
  } else if (data.gambling_percent === 0) {
    positives.push("No gambling activity detected");
  }

  // Overdraft evaluation
  if (data.overdraft_usage > 1000) {
    riskScore += 15;
    factors.push(`High overdraft usage: $${data.overdraft_usage.toLocaleString()}`);
  } else if (data.overdraft_usage > 500) {
    riskScore += 8;
    factors.push(`Moderate overdraft usage: $${data.overdraft_usage.toLocaleString()}`);
  }

  // Home ownership bonus
  if (data.residential_status === "OWN") {
    riskScore -= 10;
    positives.push("Home ownership indicates financial stability");
  }

  // Loan to income ratio
  const loanToIncome = data.net_income > 0 ? data.loan_amount / (data.net_income * 12) : 1;
  if (loanToIncome > 0.5) {
    riskScore += 20;
    factors.push("Loan amount exceeds 50% of annual income");
  } else if (loanToIncome < 0.25) {
    positives.push("Conservative loan-to-income ratio");
  }

  // Disposable income check
  const monthlyPayment = data.loan_amount * 0.03; // Rough 3% monthly payment estimate
  if (data.disposable_income < monthlyPayment * 1.5) {
    riskScore += 15;
    factors.push("Disposable income may not adequately cover payments");
  } else {
    positives.push("Sufficient disposable income for loan payments");
  }

  // Determine decision
  const isApproved = riskScore < 50;
  const decision = isApproved 
    ? "APPROVED - Application meets credit risk thresholds"
    : "REJECTED - Application exceeds acceptable risk parameters";

  // Generate reasoning
  let reasoning = isApproved
    ? `The application for ${data.applicant_id} has been approved based on our comprehensive risk analysis. `
    : `The application for ${data.applicant_id} has been rejected due to elevated risk factors. `;

  if (positives.length > 0) {
    reasoning += `Positive factors include: ${positives.join("; ")}. `;
  }
  if (factors.length > 0) {
    reasoning += `Risk considerations: ${factors.join("; ")}.`;
  }

  // Generate evidence object
  const evidence = {
    applicant_id: data.applicant_id,
    risk_score: Math.min(100, Math.max(0, riskScore)),
    risk_rating: riskScore < 30 ? "LOW" : riskScore < 50 ? "MODERATE" : riskScore < 70 ? "HIGH" : "CRITICAL",
    metrics: {
      dti_ratio: data.dti,
      dti_status: data.dti <= 0.36 ? "GOOD" : data.dti <= 0.43 ? "FAIR" : "POOR",
      loan_to_income: Math.round(loanToIncome * 100) / 100,
      employment_stability: data.emp_duration === ">2 yr" ? "STABLE" : data.emp_duration === "<1 yr" ? "NEW" : "NONE",
      housing_status: data.residential_status,
    },
    risk_factors: factors,
    positive_factors: positives,
    recommendation: isApproved 
      ? "Proceed with standard loan terms" 
      : "Recommend applicant reapply after addressing risk factors",
    analyzed_at: new Date().toISOString(),
  };

  return {
    decision: {
      decision,
      reasoning,
    },
    evidence: JSON.stringify(evidence, null, 2),
  };
}

export default function CreditRiskDashboard() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<ApplicantData>(initialFormData);
  const [demoMode, setDemoMode] = useState(true);

  const handleFormChange = (data: ApplicantData) => {
    setFormData(data);
    // Clear previous results when form changes
    if (result || error) {
      setResult(null);
      setError(null);
    }
  };

  const handleAnalyzeRisk = async () => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    if (demoMode) {
      // Use demo mode - generate assessment locally
      const demoResult = generateDemoAssessment(formData);
      setResult(demoResult);
      setIsLoading(false);
      return;
    }

    // Real API call
    try {
      // Use the environment variable, falling back to localhost if it's missing
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
      
      const response = await fetch(`${baseUrl}/api/v1/analyze`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }

      const assessmentResult: AssessmentResult = await response.json();
      setResult(assessmentResult);
    }catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unexpected error occurred";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      
      {/* Demo Mode Toggle */}
      <div className="container mx-auto px-6 pt-6">
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <TestTube2 className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium">API Mode</p>
                  <p className="text-xs text-muted-foreground">
                    {demoMode 
                      ? "Demo mode: AI assessment simulated locally" 
                      : "Live mode: Connecting to localhost:8000"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={demoMode ? "secondary" : "default"} className="text-xs">
                  {demoMode ? "Demo" : "Live API"}
                </Badge>
                <div className="flex items-center gap-2">
                  <Label htmlFor="demo-mode" className="text-xs text-muted-foreground">
                    Demo
                  </Label>
                  <Switch
                    id="demo-mode"
                    checked={!demoMode}
                    onCheckedChange={(checked) => setDemoMode(!checked)}
                  />
                  <Label htmlFor="demo-mode" className="text-xs text-muted-foreground">
                    Live
                  </Label>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <main className="container mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Side - Input Form */}
          <div className="lg:col-span-5 space-y-6">
            <ApplicantForm 
              formData={formData}
              onFormChange={handleFormChange}
              onSubmit={handleAnalyzeRisk} 
              isLoading={isLoading} 
            />
          </div>

          {/* Right Side - Summary & Results */}
          <div className="lg:col-span-7 space-y-6">
            {/* Live Summary */}
            <ApplicantSummary data={formData} />
            
            {/* Risk Assessment Results */}
            <RiskAssessment result={result} error={error} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-card/50 mt-8">
        <div className="container mx-auto px-6 py-4">
          <p className="text-xs text-muted-foreground text-center">
            Credit Risk Assessment powered by AI. Results are advisory and should be reviewed by authorized personnel.
          </p>
        </div>
      </footer>
    </div>
  );
}
