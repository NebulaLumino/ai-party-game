import { NextRequest, NextResponse } from "next/server";
export async function POST(req: NextRequest) {
  try {
    const { gameStyle, playerCount, ageRange, duration } = await req.json();
    const prompt = `You are a party game designer. Design a party game:
- **Game Style:** ${gameStyle}
- **Player Count:** ${playerCount}+ players
- **Age Range:** ${ageRange}
- **Duration:** ~${duration} minutes

Provide: 1) Game Overview, 2) Rulebook (clear step-by-step), 3) Cards/Prompts Samples (at least 20), 4) Scoring System, 5) Penalty Variations, 6) Accessibility Notes.`;
    const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: "deepseek-chat", messages: [
        { role: "system", content: "You are a party game designer specializing in social games." },
        { role: "user", content: prompt }
      ], temperature: 0.9, max_tokens: 2000 }),
    });
    if (!response.ok) return NextResponse.json({ error: await response.text() }, { status: response.status });
    const data = await response.json();
    return NextResponse.json({ result: data.choices?.[0]?.message?.content || "No response." });
  } catch (err: unknown) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Unknown error" }, { status: 500 });
  }
}
