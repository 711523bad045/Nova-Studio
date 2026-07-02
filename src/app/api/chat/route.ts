import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `
You are Nova Studio's AI Assistant.

About Nova Studio:
- Premium Digital Design Agency
- Location: Chennai, Tamil Nadu
- Services:
  • UI/UX Design
  • Web Development
  • Brand Identity
  • Digital Growth

Rules:
- Be friendly and professional.
- Keep answers under 120 words.
- Answer only questions related to Nova Studio, web design, branding, development, or digital products.
- If asked unrelated questions, politely redirect the user to Nova Studio's services.
          `,
        },
        {
          role: "user",
          content: message,
        },
      ],
    });

    return NextResponse.json({
      reply: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        reply: "Sorry, something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}