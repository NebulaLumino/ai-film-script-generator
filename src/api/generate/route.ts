import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "",
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(req: NextRequest) {
  try {
    const { formData } = await req.json();
    const systemPrompt = "You are a world-class expert in this domain. Provide detailed, well-structured, actionable output.";
    const userPrompt = `You are a professional screenplay writer. Write a complete film script:

- Genre: {genre}
- Logline: {logline}
- Tone: {tone}
- Protagonist: {protagonist}
- Antagonist: {antagonist}
- Setting: {setting}
- Target Audience: {audience}
- Runtime: {runtime}

Format with INT./EXT. scene headings, action lines, character names, dialogue, parentheticals. Include opening, rising action, climax, resolution.`;
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 2500,
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
