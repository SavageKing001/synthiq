export type AIModel = "chatgpt" | "claude" | "gemini";

export interface AIResponse {
  model: AIModel;
  modelLabel: string;
  response: string;
  confidence: number;
  processingTime: number;
}

export interface SynthesisResult {
  answer: string;
  sources: {
    model: AIModel;
    modelLabel: string;
    contribution: string;
  }[];
  reasoning: string;
  overallConfidence: number;
}

export interface Query {
  id: string;
  prompt: string;
  createdAt: string;
  responses: AIResponse[];
  synthesis: SynthesisResult;
  divergencePoints: DivergencePoint[];
}

export interface DivergencePoint {
  topic: string;
  models: AIModel[];
  chatgptStance: string;
  claudeStance: string;
  geminiStance: string;
  resolution: string;
}

export interface PricingTier {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  cta: string;
  highlighted: boolean;
}
