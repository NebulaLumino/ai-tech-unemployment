import { NextRequest, NextResponse } from 'next/server';
let _clientPromise: Promise<any> | null = null;

async function getClient() {
  if (!_clientPromise) {
    _clientPromise = (async () => {
      const { default: OpenAI } = await import('openai');
      return new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: 'https://api.deepseek.com/v1' });
    })();
  }
  return _clientPromise;
}

export async function POST(req: NextRequest) {
  try {
    const { field1, field2, field3 } = await req.json();
    const client = await getClient();
    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: `You are an economist specializing in technological unemployment and labor markets. Analyze the impact of AI-driven automation.

Sector: {field1}
Automation Risk: {field2}
Demographics: {field3}

Analyze: 1) Current state of AI adoption in this sector, 2) Specific job categories and tasks most at risk, 3) Historical parallels (industrial revolution, automation waves) and lessons, 4) Quantified impact estimates for employment over 5, 10, and 20 year horizons, 5) Distributional effects — who wins and who loses, 6) Policy interventions (UBI, retraining programs, wealth taxes, labor laws) with pros and cons, 7) Individual-level advice for workers in affected demographics. Be specific and data-informed.` }],
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}