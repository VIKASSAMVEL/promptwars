import { streamText, convertToModelMessages } from 'ai';
import { createGoogle } from '@ai-sdk/google';

export const maxDuration = 30; // 30 seconds

// Simple in-memory rate limiting (for demo / basic protection)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const limit = 20; // 20 requests per minute
  const windowMs = 60 * 1000;

  const client = rateLimitMap.get(ip);
  if (!client) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
    return false;
  }

  if (now > client.resetTime) {
    client.count = 1;
    client.resetTime = now + windowMs;
    return false;
  }

  client.count++;
  return client.count > limit;
}

export async function POST(req: Request) {
  // Get IP address for rate limiting
  const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'anonymous';

  if (isRateLimited(ip)) {
    return new Response(JSON.stringify({ error: 'Too many requests. Please try again later.' }), {
      status: 429,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const body = await req.json();
    const { messages, mode } = body;

    // Validate inputs
    if (!Array.isArray(messages) || messages.length === 0) {
      return new Response(JSON.stringify({ error: 'Invalid or empty messages array' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Limit maximum messages to process to prevent context window attacks
    const maxMessages = 20;
    const sanitizedMessages = messages.slice(-maxMessages);

    // Validate each message structure and content length
    for (const msg of sanitizedMessages) {
      if (!msg.role || !['user', 'assistant', 'system'].includes(msg.role)) {
        return new Response(JSON.stringify({ error: 'Invalid message role' }), {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        });
      }

      // Check parts content length
      if (Array.isArray(msg.parts)) {
        for (const part of msg.parts) {
          if (part.type === 'text' && typeof part.text === 'string') {
            if (part.text.length > 2000) {
              return new Response(JSON.stringify({ error: 'Message content exceeds maximum length of 2000 characters' }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' },
              });
            }
          }
        }
      }
    }

    // Validate mode parameter
    const allowedModes = ['fan', 'accessibility', 'organizer'];
    const sanitizedMode = allowedModes.includes(mode) ? mode : 'organizer';

    let systemPrompt = "You are the VenueSync AI Assistant for the FIFA World Cup 2026. ";
    
    if (sanitizedMode === 'fan') {
      systemPrompt += "Your primary goal is to help fans navigate the stadium, find amenities like food, restrooms, and merchandise, and provide real-time event updates. Keep your answers concise, helpful, and polite. Assume the fan is currently inside the stadium.";
    } else if (sanitizedMode === 'accessibility') {
      systemPrompt += "Your primary goal is to assist users with accessibility needs. You help find accessible routes, wheelchair seating, elevators, and sensory-friendly zones. Be extremely clear, empathetic, and prioritize safety and ease of access.";
    } else {
      systemPrompt += "You assist stadium organizers with operational intelligence and crowd management.";
    }

    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY || process.env.GEMINI_API_KEY;
    const isPlaceholder = (key: string) => {
      const val = key.trim().toLowerCase();
      return val === '' || val === 'your_api_key_here' || val.includes('placeholder') || val.includes('your_key_here');
    };

    if (!apiKey || isPlaceholder(apiKey)) {
      return new Response(
        "⚠️ [API Key Configuration Needed]\nTo activate live Gemini-powered stadium operations and fan assistance, please define `GEMINI_API_KEY` or `GOOGLE_GENERATIVE_AI_API_KEY` in your environment variables.\n\nOnce configured, I will help you with real-time stadium navigation, amenity searches, and accessibility pathway routing!",
        {
          status: 200,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        }
      );
    }

    const googleProvider = createGoogle({
      apiKey: apiKey,
    });

    const result = streamText({
      model: googleProvider('gemini-1.5-flash'),
      system: systemPrompt,
      messages: await convertToModelMessages(sanitizedMessages),
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error('API Error:', error);
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
