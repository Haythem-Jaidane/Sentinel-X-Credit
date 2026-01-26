'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';

interface AIInsightsProps {
  creditScore: number;
  paymentHistory: number;
  debtUtilization: number;
  accounts: number;
  inquiries: number;
}

export function AIInsights({ creditScore, paymentHistory, debtUtilization, accounts, inquiries }: AIInsightsProps) {
  const [analysis, setAnalysis] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAnalysis = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          creditScore,
          paymentHistory,
          debtUtilization,
          accounts,
          inquiries,
        }),
      });

      if (!response.ok) throw new Error('Failed to analyze');

      const data = await response.json();
      setAnalysis(data.analysis);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  /*useEffect(() => {
    fetchAnalysis();
  }, []);*/

  return (
    <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5 p-6">
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/20">
          <span className="text-xs font-bold text-accent">✨</span>
        </div>
        <h3 className="font-semibold">AI Credit Analysis</h3>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-8">
          <Spinner />
        </div>
      )}

      {error && (
        <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
          <p>Unable to generate analysis. Please try again.</p>
          <Button
            onClick={fetchAnalysis}
            variant="outline"
            size="sm"
            className="mt-2 bg-transparent"
          >
            Retry
          </Button>
        </div>
      )}

      {analysis && !loading && (
        <div className="space-y-3 text-sm leading-relaxed text-foreground/90">
          {analysis.split('\n').filter(line => line.trim()).map((line, idx) => (
            <p key={idx} className="text-pretty">
              {line}
            </p>
          ))}
        </div>
      )}
    </Card>
  );
}
