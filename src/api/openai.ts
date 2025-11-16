import { Temperature, TopP, Persona, ReasoningStyle, PERSONA_PROMPTS, REASONING_PROMPTS } from '../types';

export interface OpenAIRequestParams {
  prompt: string;
  temperature: Temperature;
  topP: TopP;
  persona: Persona;
  reasoningStyle: ReasoningStyle;
}

export async function callOpenAI(params: OpenAIRequestParams): Promise<string> {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  
  if (!apiKey) {
    throw new Error('OpenAI API key not found. Please set VITE_OPENAI_API_KEY in your .env file.');
  }

  // Build system prompt
  let systemPrompt = PERSONA_PROMPTS[params.persona];
  const reasoningPrompt = REASONING_PROMPTS[params.reasoningStyle];
  
  if (reasoningPrompt) {
    systemPrompt = `${systemPrompt}\n\n${reasoningPrompt}`;
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          {
            role: 'user',
            content: params.prompt
          }
        ],
        temperature: params.temperature,
        top_p: params.topP
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || `API request failed with status ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || 'No response received';
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('An unexpected error occurred');
  }
}

