"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  CheckCircle2, 
  XCircle, 
  FileText, 
  Brain, 
  AlertCircle, 
  ClipboardList,
  Sparkles
} from "lucide-react";

export interface AssessmentResult {
  decision: {
    decision: string;
    reasoning: string;
  };
  evidence: string | object;
}

interface RiskAssessmentProps {
  result: AssessmentResult | null;
  error: string | null;
}

export function RiskAssessment({ result, error }: RiskAssessmentProps) {
  // Determine approval status from the decision text
  const decisionText = result?.decision?.decision?.toLowerCase() || "";
  const isApproved = decisionText.includes("approve") || 
                     decisionText.includes("accepted") || 
                     decisionText.includes("granted") ||
                     decisionText.includes("pass");
  const isRejected = decisionText.includes("reject") || 
                     decisionText.includes("denied") || 
                     decisionText.includes("decline") ||
                     decisionText.includes("fail");

  // Format evidence for display
  const formatEvidence = (evidence: string | object): string => {
    if (typeof evidence === "string") {
      return evidence;
    }
    return JSON.stringify(evidence, null, 2);
  };

  if (error) {
    return (
      <Card className="h-full border-destructive/30 shadow-lg bg-card">
        <CardHeader className="pb-4 border-b border-destructive/20 bg-destructive/5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-destructive text-destructive-foreground shadow-sm">
              <AlertCircle className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-xl font-semibold tracking-tight text-destructive">Assessment Error</CardTitle>
              <CardDescription>Unable to complete risk analysis</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-8 pb-8">
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="rounded-full bg-destructive/10 p-5 mb-5">
              <XCircle className="h-10 w-10 text-destructive" />
            </div>
            <p className="text-destructive font-semibold text-lg mb-2">Analysis Failed</p>
            <p className="text-sm text-muted-foreground max-w-md leading-relaxed">{error}</p>
            <p className="text-xs text-muted-foreground mt-4">
              Please check your connection to the API server at localhost:8000
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!result) {
    return (
      <Card className="h-full border-border/60 shadow-lg bg-card">
        <CardHeader className="pb-4 border-b border-border/40 bg-muted/30">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <Brain className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-xl font-semibold tracking-tight">Risk Assessment</CardTitle>
              <CardDescription>AI-powered credit analysis results</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-8 pb-8">
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="rounded-full bg-muted p-5 mb-5 animate-pulse">
              <Sparkles className="h-10 w-10 text-muted-foreground" />
            </div>
            <p className="text-foreground font-semibold text-lg mb-2">Awaiting Analysis</p>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              Complete the applicant form on the left and click <span className="font-medium text-primary">&quot;Analyze Risk&quot;</span> to generate an AI-powered credit risk assessment.
            </p>
            <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
              <div className="h-2 w-2 rounded-full bg-primary/50 animate-pulse" />
              <span>AI Model Ready</span>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full border-border/60 shadow-lg bg-card">
      <CardHeader className="pb-4 border-b border-border/40 bg-muted/30">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <Brain className="h-5 w-5" />
          </div>
          <div>
            <CardTitle className="text-xl font-semibold tracking-tight">Risk Assessment</CardTitle>
            <CardDescription>AI-powered credit analysis results</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-6 pb-6 space-y-6">
        {/* Decision Badge */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="h-1 w-1 rounded-full bg-primary" />
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Final Decision
            </span>
          </div>
          <div className={`p-5 rounded-xl border-2 ${
            isApproved 
              ? "bg-success/10 border-success/30" 
              : isRejected 
                ? "bg-destructive/10 border-destructive/30" 
                : "bg-muted/50 border-border/50"
          }`}>
            <div className="flex items-center gap-4">
              {isApproved ? (
                <Badge className="bg-success text-success-foreground hover:bg-success/90 px-4 py-2.5 text-base font-bold shadow-sm">
                  <CheckCircle2 className="h-5 w-5 mr-2" />
                  APPROVED
                </Badge>
              ) : isRejected ? (
                <Badge variant="destructive" className="px-4 py-2.5 text-base font-bold shadow-sm">
                  <XCircle className="h-5 w-5 mr-2" />
                  REJECTED
                </Badge>
              ) : (
                <Badge variant="secondary" className="px-4 py-2.5 text-base font-bold shadow-sm">
                  <AlertCircle className="h-5 w-5 mr-2" />
                  REVIEW
                </Badge>
              )}
            </div>
            <p className="mt-3 text-sm font-medium text-foreground/80">
              {result.decision.decision}
            </p>
          </div>
        </div>

        <Separator />

        {/* Reasoning Card */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-primary" />
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              AI Reasoning
            </span>
          </div>
          <Card className="border-border/50 bg-muted/20 shadow-none">
            <CardContent className="p-4">
              <p className="text-sm leading-relaxed text-foreground/90 whitespace-pre-wrap">
                {result.decision.reasoning}
              </p>
            </CardContent>
          </Card>
        </div>

        <Separator />

        {/* Evidence Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <ClipboardList className="h-4 w-4 text-primary" />
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Supporting Evidence
            </span>
          </div>
          <div className="rounded-xl bg-foreground/[0.03] border border-border/50 overflow-hidden">
            <div className="px-4 py-2 bg-foreground/[0.02] border-b border-border/30">
              <span className="text-xs font-mono text-muted-foreground">evidence.json</span>
            </div>
            <pre className="p-4 text-xs font-mono text-foreground/80 whitespace-pre-wrap overflow-x-auto max-h-64 overflow-y-auto">
              {formatEvidence(result.evidence)}
            </pre>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
