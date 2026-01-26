"use client";

import { Shield, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function DashboardHeader() {
  return (
    <header className="border-b border-border/40 bg-card shadow-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md">
              <Shield className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-foreground">
                Credit Risk Dashboard
              </h1>
              <p className="text-sm text-muted-foreground">
                Loan Officer Portal
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="gap-1.5 px-3 py-1.5 text-xs font-medium border-primary/30 text-primary bg-primary/5">
              <Sparkles className="h-3.5 w-3.5" />
              AI-Powered Analysis
            </Badge>
            <div className="flex items-center gap-2">
              <div className="h-2.5 w-2.5 rounded-full bg-success animate-pulse shadow-sm shadow-success/50" />
              <span className="text-xs font-medium text-muted-foreground">System Online</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
