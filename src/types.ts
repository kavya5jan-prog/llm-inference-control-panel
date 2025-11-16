export type Temperature = 0 | 0.2 | 0.5 | 0.7 | 1.0 | 1.5 | 2.0;
export type TopP = 0.2 | 0.5 | 0.7 | 1.0;

export type Persona = 
  | 'Neutral'
  | 'Friendly'
  | 'Formal'
  | 'Critical'
  | 'Engineer';

export type ReasoningStyle = 
  | 'None'
  | 'Short-thought'
  | 'Full CoT';

export interface ExperimentConfig {
  temperature: Temperature;
  topP: TopP;
  persona: Persona;
  reasoningStyle: ReasoningStyle;
}

export interface APIResponse {
  content: string;
  error?: string;
}

export interface ExperimentResult {
  config: ExperimentConfig;
  response: APIResponse;
  loading: boolean;
  label: string;
}

export const PERSONA_PROMPTS: Record<Persona, string> = {
  Neutral: 'You are a neutral, concise AI assistant. Provide balanced and factual answers without style or personality.',
  Friendly: 'You are warm, conversational, and supportive. Use simple language and a positive tone.',
  Formal: 'You are highly formal and professional. Use precise vocabulary and structured explanations.',
  Critical: 'You analyze ideas skeptically. Point out assumptions, flaws, risks, and missing context.',
  Engineer: 'You think like a pragmatic software engineer. Provide clear steps, implementation details, and edge cases.'
};

export const REASONING_PROMPTS: Record<ReasoningStyle, string> = {
  None: '',
  'Short-thought': 'Think step by step, but briefly.',
  'Full CoT': 'Think through this problem step by step. Show your reasoning process before providing your final answer.'
};

