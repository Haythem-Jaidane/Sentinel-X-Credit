import { generateText } from 'ai';

function generateDemoAnalysis(creditScore: number, paymentHistory: number, debtUtilization: number, accounts: number, inquiries: number): string {
  let assessment = '';
  let strengths: string[] = [];
  let improvements: string[] = [];
  let recommendations: string[] = [];

  // Overall assessment based on credit score
  if (creditScore >= 750) {
    assessment = `Your credit score of ${creditScore} is excellent and demonstrates strong financial management. You have excellent creditworthiness and qualify for favorable rates on loans and credit products.`;
    strengths = [
      'Exceptional credit score in the excellent range (750+)',
      `Outstanding payment history with ${paymentHistory}% on-time payments`,
      `Low debt utilization at ${debtUtilization}%, indicating responsible credit management`,
    ];
  } else if (creditScore >= 700) {
    assessment = `Your credit score of ${creditScore} is good and shows solid financial responsibility. You're well-positioned for most credit products with competitive rates.`;
    strengths = [
      `Good credit score (${creditScore}) in the favorable range`,
      `Strong payment history at ${paymentHistory}% on-time payments`,
      `Healthy debt utilization ratio of ${debtUtilization}%`,
    ];
  } else if (creditScore >= 650) {
    assessment = `Your credit score of ${creditScore} is fair. While you may qualify for credit, focusing on improvements could help you get better rates.`;
    strengths = [
      `Active credit account management with ${accounts} accounts`,
      `Payment history of ${paymentHistory}% demonstrates commitment`,
    ];
  } else {
    assessment = `Your credit score of ${creditScore} is below average. Prioritizing improvements will help you access better credit terms and interest rates.`;
    strengths = [
      `You have ${accounts} active credit accounts`,
      'Taking steps to improve your score shows financial awareness',
    ];
  }

  // Improvements based on metrics
  if (debtUtilization > 50) {
    improvements.push(`High debt utilization at ${debtUtilization}% - focus on paying down balances to improve this metric`);
  }
  if (paymentHistory < 95) {
    improvements.push(`Payment history of ${paymentHistory}% could be improved by ensuring all payments are made on time`);
  }
  if (inquiries > 2) {
    improvements.push(`${inquiries} recent inquiries suggest active credit seeking - limit new credit applications for now`);
  }
  if (improvements.length === 0) {
    improvements = ['Continue maintaining excellent payment discipline', 'Monitor your accounts for any anomalies'];
  }

  // Recommendations
  recommendations = [
    'Set up automatic payments for at least the minimum amount on all accounts to avoid missed payments',
    `Target reducing debt utilization to below 30% for optimal credit impact - current: ${debtUtilization}%`,
    'Review your credit report annually for errors and dispute any inaccuracies',
    'Maintain a mix of credit types (cards, installment loans, mortgages) to demonstrate diverse credit management',
  ];

  return `CREDIT ANALYSIS REPORT

OVERALL ASSESSMENT:
${assessment}

KEY STRENGTHS:
${strengths.map(s => `• ${s}`).join('\n')}

AREAS FOR IMPROVEMENT:
${improvements.map(i => `• ${i}`).join('\n')}

RECOMMENDATIONS:
${recommendations.map(r => `• ${r}`).join('\n')}

---
Note: This is a demo analysis. For AI-powered insights, please add a payment method to your Vercel account.`;
}

export async function POST(req: Request) {
  try {
    const { creditScore, paymentHistory, debtUtilization, accounts, inquiries } = await req.json();

    // Try to use AI, but fall back to demo analysis on credential errors
    try {
      const prompt = `You are a credit score analysis expert. Analyze the following credit profile and provide detailed, actionable insights:

Credit Score: ${creditScore}
Payment History: ${paymentHistory}% on-time payments
Debt-to-Income Ratio: ${debtUtilization}%
Active Accounts: ${accounts}
Recent Inquiries: ${inquiries}

Please provide:
1. A brief overall assessment (2-3 sentences)
2. Key strengths (2-3 bullet points)
3. Areas for improvement (2-3 bullet points)
4. Specific actionable recommendations (3-4 bullet points)

Format your response in a clear, professional manner suitable for a fintech application.`;

      const result = await generateText({
        model: 'openai/gpt-4o-mini',
        prompt,
        temperature: 0.7,
        maxOutputTokens: 500,
      });

      return Response.json({
        analysis: result.text,
        success: true,
        aiPowered: true,
      });
    } catch (aiError: any) {
      // If AI Gateway requires payment, use demo analysis
      if (aiError?.message?.includes('customer_verification_required') || aiError?.status === 403) {
        const demoAnalysis = generateDemoAnalysis(creditScore, paymentHistory, debtUtilization, accounts, inquiries);
        return Response.json({
          analysis: demoAnalysis,
          success: true,
          aiPowered: false,
          message: 'Using demo analysis. Add a payment method for AI-powered insights.',
        });
      }
      // Re-throw other errors
      throw aiError;
    }
  } catch (error) {
    console.error('Analysis error:', error);
    return Response.json(
      { error: 'Failed to analyze credit profile' },
      { status: 500 }
    );
  }
}
