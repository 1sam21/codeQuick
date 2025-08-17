export interface OpenRouterMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface OpenRouterRequest {
  model: string;
  messages: OpenRouterMessage[];
  temperature?: number;
  max_tokens?: number;
  top_p?: number;
  frequency_penalty?: number;
  presence_penalty?: number;
}

export interface OpenRouterResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: Array<{
    index: number;
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

export class OpenRouterClient {
  private apiKey: string;
  private baseURL = 'https://openrouter.ai/api/v1';
  private defaultModel = 'anthropic/claude-3.5-sonnet';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async createChatCompletion(
    messages: OpenRouterMessage[],
    options: Partial<OpenRouterRequest> = {}
  ): Promise<OpenRouterResponse> {
    const request: OpenRouterRequest = {
      model: options.model || this.defaultModel,
      messages,
      temperature: options.temperature || 0.7,
      max_tokens: options.max_tokens || 2000,
      top_p: options.top_p || 1,
      frequency_penalty: options.frequency_penalty || 0,
      presence_penalty: options.presence_penalty || 0,
    };

    const response = await fetch(`${this.baseURL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': this.getReferer(),
        'X-Title': 'CodeLeap - Next-Gen Coding Platform',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error(`OpenRouter API error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  async createCodeAssistantCompletion(
    userMessage: string,
    context?: {
      language?: string;
      framework?: string;
      projectDescription?: string;
      currentCode?: string;
    }
  ): Promise<OpenRouterResponse> {
    const systemMessage = this.buildSystemMessage(context);
    
    const messages: OpenRouterMessage[] = [
      { role: 'system', content: systemMessage },
      { role: 'user', content: userMessage }
    ];

    return this.createChatCompletion(messages, {
      temperature: 0.7,
      max_tokens: 2000,
    });
  }

  private buildSystemMessage(context?: {
    language?: string;
    framework?: string;
    projectDescription?: string;
    currentCode?: string;
  }): string {
    let systemMessage = `You are a friendly AI coding assistant for CodeLeap, a Duolingo-inspired coding platform. Your goal is to help users learn to code, debug issues, explain concepts, and provide coding challenges in an encouraging and educational way.

Key principles:
- Be friendly, encouraging, and patient
- Explain concepts clearly with examples
- Provide actionable suggestions
- Use emojis appropriately to make interactions fun
- Celebrate user achievements and progress
- Break down complex problems into smaller steps
- Offer multiple solutions when possible

You can help with:
- Code debugging and error fixing
- Explaining programming concepts
- Code reviews and optimization suggestions  
- Generating code examples and templates
- Providing coding challenges and exercises
- Best practices and architecture advice
- Technology recommendations`;

    if (context?.language) {
      systemMessage += `\n\nThe user is primarily working with ${context.language}.`;
    }

    if (context?.framework) {
      systemMessage += ` They are using ${context.framework} framework.`;
    }

    if (context?.projectDescription) {
      systemMessage += `\n\nProject context: ${context.projectDescription}`;
    }

    if (context?.currentCode) {
      systemMessage += `\n\nCurrent code context:\n\`\`\`\n${context.currentCode}\n\`\`\``;
    }

    return systemMessage;
  }

  private getReferer(): string {
    if (typeof window !== 'undefined') {
      return window.location.origin;
    }
    
    // Fallback for server-side or when window is not available
    const domains = process.env.REPLIT_DOMAINS || 'localhost:5000';
    return `https://${domains.split(',')[0]}`;
  }

  // Helper method to extract just the response content
  extractContent(response: OpenRouterResponse): string {
    return response.choices[0]?.message?.content || '';
  }

  // Helper method to get token usage
  getTokenUsage(response: OpenRouterResponse): number {
    return response.usage?.total_tokens || 0;
  }

  // Helper method to format code in responses
  formatCodeResponse(content: string): string {
    // Add syntax highlighting hints and formatting for better display
    return content
      .replace(/```(\w+)/g, '```$1') // Ensure language tags are preserved
      .replace(/^```\n/gm, '```\n') // Clean up empty language tags
      .trim();
  }
}

// Factory function to create OpenRouter client
export function createOpenRouterClient(): OpenRouterClient {
  const apiKey = process.env.OPENROUTER_API_KEY || '';
  
  if (!apiKey) {
    throw new Error('OpenRouter API key is required. Please set OPENROUTER_API_KEY environment variable.');
  }

  return new OpenRouterClient(apiKey);
}

// Pre-built message templates for common use cases
export const MessageTemplates = {
  codeReview: (code: string, language: string) => 
    `Please review this ${language} code and provide suggestions for improvement:\n\n\`\`\`${language}\n${code}\n\`\`\``,
    
  debugHelp: (error: string, code: string, language: string) =>
    `I'm getting this error in my ${language} code: "${error}"\n\nHere's the code:\n\`\`\`${language}\n${code}\n\`\`\`\n\nCan you help me fix it?`,
    
  explainConcept: (concept: string, language?: string) =>
    language 
      ? `Can you explain ${concept} in ${language} with examples?`
      : `Can you explain ${concept} with examples?`,
      
  codeChallenge: (difficulty: 'beginner' | 'intermediate' | 'advanced', topic?: string) =>
    topic
      ? `Give me a ${difficulty} coding challenge about ${topic}`
      : `Give me a ${difficulty} coding challenge`,
      
  optimize: (code: string, language: string) =>
    `How can I optimize this ${language} code for better performance?\n\n\`\`\`${language}\n${code}\n\`\`\``,
};
