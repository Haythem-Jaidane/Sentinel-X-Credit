'use client';

import { Card } from '@/components/ui/card';
import { AlertCircle, HelpCircle, Info } from 'lucide-react';

export function FormGuidance() {
  return (
    <div className="space-y-4">
      <Card className="border-accent/20 bg-accent/5 p-4">
        <div className="flex gap-3">
          <Info className="h-5 w-5 flex-shrink-0 text-accent" />
          <div className="space-y-2">
            <h4 className="font-medium text-foreground">What is a Credit Score?</h4>
            <p className="text-sm text-muted-foreground">
              A credit score is a number between 300 and 850 that reflects your creditworthiness. It's based on
              your credit history and helps lenders assess the risk of lending to you.
            </p>
          </div>
        </div>
      </Card>

      <Card className="border-border/50 bg-card/50 p-4">
        <h4 className="mb-3 font-medium text-foreground">Credit Score Ranges</h4>
        <div className="space-y-2">
          {[
            { range: '800-850', label: 'Excellent', description: 'Best rates and terms' },
            { range: '740-799', label: 'Very Good', description: 'Good rates available' },
            { range: '670-739', label: 'Good', description: 'Most lenders approve' },
            { range: '580-669', label: 'Fair', description: 'Higher interest rates' },
            { range: '300-579', label: 'Poor', description: 'Limited options' },
          ].map((item) => (
            <div key={item.range} className="flex justify-between border-b border-border/30 pb-2 last:border-0">
              <div>
                <p className="text-sm font-medium text-foreground">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.description}</p>
              </div>
              <span className="text-xs font-semibold text-primary">{item.range}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card className="border-blue-200/50 bg-blue-50 p-4 dark:border-blue-900/50 dark:bg-blue-950/20">
        <div className="flex gap-3">
          <HelpCircle className="h-5 w-5 flex-shrink-0 text-blue-600 dark:text-blue-400" />
          <div className="space-y-2">
            <h4 className="font-medium text-blue-900 dark:text-blue-100">How We Calculate Recommendations</h4>
            <p className="text-sm text-blue-800 dark:text-blue-200">
              Our AI analyzes your credit profile across multiple factors to generate personalized recommendations.
              Submit your information to get started.
            </p>
          </div>
        </div>
      </Card>

      <Card className="border-amber-200/50 bg-amber-50 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
        <div className="flex gap-3">
          <AlertCircle className="h-5 w-5 flex-shrink-0 text-amber-600 dark:text-amber-400" />
          <div className="space-y-2">
            <h4 className="font-medium text-amber-900 dark:text-amber-100">Privacy & Security</h4>
            <p className="text-sm text-amber-800 dark:text-amber-200">
              Your information is encrypted and never shared. We use industry-standard security practices to
              protect your data.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
