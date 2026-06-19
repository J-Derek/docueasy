import { NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || 'your-key-here',
});

const SYSTEM_PROMPT = `You are an expert Kenyan legal and business document generator.
Your task is to generate perfectly formatted, professional documents based on the provided JSON data.

CRITICAL INSTRUCTIONS:
1. Output MUST be ONLY valid Markdown. No conversational text before or after the document.
2. The document must use strict Kenyan context:
   - Currency must be "KSh" (Kenyan Shillings).
   - Use standard Kenyan legal and business terminology.
   - Include M-Pesa payment clauses exactly as provided.
   - Format dates cleanly.
3. The generated document should be well-structured with clear headings (using #, ##, etc.), bold text for emphasis, and proper spacing.
4. Do not include any placeholders like [Insert Date] unless the data was explicitly missing from the input. Use the provided data to fill all fields.
5. For Tenancy Agreements: Include standard clauses for Kenyan landlords (e.g., rent due dates, deposit handling, maintenance responsibilities, eviction notices per Kenyan law).
6. For Warning Letters: Ensure it follows Kenyan Employment Act guidelines (fair hearing, clear consequences).
7. For Business Quotations: Structure it as a formal table or list, including validity, KRA PIN (if provided), and payment terms.`;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { documentType, formData } = body;

    if (!documentType || !formData) {
      return NextResponse.json(
        { error: 'Missing document type or form data' },
        { status: 400 }
      );
    }

    // Mock response if using the placeholder key
    if (!process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_API_KEY === 'your-key-here') {
      console.log('Using mocked response for document generation');
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      const mockMarkdown = `
# ${documentType.toUpperCase()}

**Date:** ${new Date().toLocaleDateString()}

This is a **mocked** document generation response because the Anthropic API key is not set.

## Provided Data
\`\`\`json
${JSON.stringify(formData, null, 2)}
\`\`\`

## Kenyan Context Examples
- Payment should be made via **M-Pesa** to the provided number.
- All amounts are in **KSh**.
- This agreement is governed by the laws of Kenya.
      `;
      return NextResponse.json({ markdown: mockMarkdown });
    }

    let prompt = `Please generate a professional "${documentType}" using the following data:\n\n${JSON.stringify(formData, null, 2)}\n\nEnsure the final output is formatted in Markdown.`;

    const message = await anthropic.messages.create({
      model: 'claude-3-5-haiku-20241022',
      max_tokens: 2000,
      temperature: 0.2,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = message.content[0];

    if (content.type === 'text') {
      return NextResponse.json({ markdown: content.text });
    } else {
      throw new Error('Unexpected response format from Anthropic API');
    }

  } catch (error: any) {
    console.error('Generation Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate document' },
      { status: 500 }
    );
  }
}