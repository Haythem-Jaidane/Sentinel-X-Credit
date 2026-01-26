'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

interface CreditScoreChartProps {
  currentScore: number;
  trend: Array<{ month: string; score: number }>;
}

export function CreditScoreChart({ currentScore, trend }: CreditScoreChartProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex items-end gap-2">
          <span className="text-5xl font-bold text-accent">{currentScore}</span>
          <span className="text-sm text-muted-foreground mb-2">/ 850</span>
        </div>
        <p className="text-sm text-muted-foreground">
          {currentScore >= 750 ? 'Excellent' : currentScore >= 670 ? 'Good' : currentScore >= 580 ? 'Fair' : 'Poor'} Credit Score
        </p>
      </div>

      <div className="pt-4">
        <p className="text-xs text-muted-foreground mb-2">6-Month Trend</p>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={trend}>
            <defs>
              <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} domain={[300, 850]} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
              }}
              labelStyle={{ color: 'hsl(var(--foreground))' }}
            />
            <Area type="monotone" dataKey="score" stroke="hsl(var(--accent))" fill="url(#colorScore)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
