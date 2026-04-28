import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { disruption, shipment, weatherContext } = body;

    const prompt = `You are the AI engine for FluxRoute AI, a supply chain optimization platform.
A disruption has occurred for a shipment.
Shipment: ${shipment.name}
Destination: ${shipment.destination}
Disruption: ${disruption}
Weather Context: ${weatherContext || "Normal"}

Please provide:
1. An explanation of WHY this disruption is affecting the route.
2. A recommendation for an alternative route or mode of transport.
3. A brief summary of expected time/cost savings for the new route.

Format the output strictly as a JSON object with these keys:
{
  "explanation": "...",
  "recommendation": "...",
  "impact": "..."
}
Do not use markdown blocks around the JSON.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const textResponse = response.text || "";
    let parsed = { explanation: textResponse, recommendation: "Wait for clearance", impact: "High" };
    try {
      const jsonMatch = textResponse.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsed = JSON.parse(jsonMatch[0]);
      }
    } catch (e) {
      console.error("Failed to parse JSON from AI", e);
    }

    return NextResponse.json(parsed);
  } catch (error: any) {
    console.error("AI Error:", error.message || error);
    return NextResponse.json({ error: "Failed to generate AI response", details: error.message }, { status: 500 });
  }
}
