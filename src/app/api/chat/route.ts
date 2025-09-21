import { NextRequest } from 'next/server';
import { OpenAI } from 'openai';
import { DEFAULT_MODEL } from '@/app/lib/models';
import { SYSTEM_MESSAGE } from '@/app/lib/systemMessage';

export async function POST(req: NextRequest) {
  try {
    const { messages, model = DEFAULT_MODEL, apiKey } = await req.json();

    // Validate messages array
    if (!Array.isArray(messages) || messages.length === 0) {
      return new Response(
        JSON.stringify({ 
          error: "Messages array is required"
        }),
        {
          status: 400,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
    }

    // Validate API key
    const openRouterApiKey = apiKey || process.env.OPENROUTER_API_KEY;
    if (!openRouterApiKey) {
      return new Response(
        JSON.stringify({ 
          error: "Missing OpenRouter API key"
        }),
        {
          status: 401,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
    }

    // Initialize OpenAI client with OpenRouter configuration
    const openai = new OpenAI({
      baseURL: "https://openrouter.ai/api/v1",
      apiKey: openRouterApiKey,
    });

    // Add system message if not present
    const systemMessage = {
      role: "system",
      content: SYSTEM_MESSAGE
    };

    const allMessages = messages[0]?.role === "system" 
      ? messages 
      : [systemMessage, ...messages];

    // Create chat completion with streaming
    const completion = await openai.chat.completions.create({
      model: model,
      messages: allMessages,
      stream: true,
    });

    // Return streaming response
    return new Response(
      new ReadableStream({
        async start(controller) {
          const encoder = new TextEncoder();
          try {
            for await (const chunk of completion) {
              const content = chunk.choices[0]?.delta?.content || "";
              const queue = encoder.encode(content);
              controller.enqueue(queue);
            }
            controller.close();
          } catch (error) {
            controller.error(error);
          }
        },
      }),
      {
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
        },
      }
    );
  } catch (error: unknown) {
    console.error("Chat API error:", error);
    
    // Handle specific OpenAI errors
    if (error instanceof Error) {
      // Check if it's an OpenAI API error with response property
      if ('response' in error && (error as { response?: unknown }).response) {
        const apiError = error as { response: { status?: number; data?: unknown } }; // Type assertion for OpenAI error structure
        return new Response(
          JSON.stringify({ 
            error: "OpenRouter API error",
            status: apiError.response.status,
            details: apiError.response.data
          }),
          {
            status: apiError.response.status ?? 500,
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
      }
      
      // Handle other Error instances
      return new Response(
        JSON.stringify({ 
          error: "Failed to process chat completion",
          details: error.message
        }),
        {
          status: 500,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
    }
    
    // Handle non-Error objects
    return new Response(
      JSON.stringify({ 
        error: "Failed to process chat completion",
        details: "Unknown error"
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }
}

// Add OPTIONS method for CORS preflight
export async function OPTIONS() {
  return new Response(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    },
  });
}