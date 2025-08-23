/**
 * Z-AI Provider
 * Implementation of the LLM provider interface for Z-AI (GLM models)
 */

import { ChatCompletionOptions, ChatMessage, CompletionOptions, LLMProvider } from "../types.ts";
import { logMessage } from "../../logger.ts";

/**
 * Z-AI provider options
 */
export interface ZAIProviderOptions {
  apiKeyEnv?: string;
  apiKey?: string;
  defaultModel?: string;
}

/**
 * Z-AI provider implementation
 */
export class ZAIProvider implements LLMProvider {
  private apiKey: string;
  private defaultModel: string;
  private baseURL: string = "https://api.z-api.io/v1";

  /**
   * Create a new Z-AI provider
   * @param options Provider options
   */
  constructor(options: ZAIProviderOptions) {
    // Get API key from environment variable or options
    const apiKey = Deno.env.get(options.apiKeyEnv || "ZAI_API_KEY") || options.apiKey;

    if (!apiKey) {
      throw new Error(
        `API key not found for Z-AI provider (${options.apiKeyEnv || "ZAI_API_KEY"})`,
      );
    }

    this.apiKey = apiKey;
    this.defaultModel = options.defaultModel || "GLM-4.5-flash";
  }

  /**
   * Get the provider name
   */
  getName(): string {
    return "zai";
  }

  /**
   * Get a completion from the LLM
   * @param prompt The prompt to send to the LLM
   * @param options Options for the completion
   */
  async getCompletion(prompt: string, options?: CompletionOptions): Promise<string> {
    const model = options?.model || this.defaultModel;
    const maxTokens = options?.maxTokens || 1000;
    const temperature = options?.temperature || 0.7;

    try {
      const response = await fetch(`${this.baseURL}/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model,
          prompt,
          max_tokens: maxTokens,
          temperature,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Z-AI API error: ${response.status} ${response.statusText} - ${errorText}`);
      }

      const data = await response.json();

      await logMessage("info", "Z-AI completion received", {
        model,
        promptLength: prompt.length,
      });

      return data.choices[0]?.text || "";
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      await logMessage("error", "Z-AI completion error", { error: errorMessage });
      throw error;
    }
  }

  /**
   * Get a chat completion from the LLM
   * @param messages The messages to send to the LLM
   * @param options Options for the chat completion
   */
  async getChatCompletion(
    messages: ChatMessage[],
    options?: ChatCompletionOptions,
  ): Promise<ChatMessage> {
    const model = options?.model || this.defaultModel;
    const temperature = options?.temperature || 0.7;

    try {
      const response = await fetch(`${this.baseURL}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model,
          messages: messages.map((msg) => {
            const message: any = {
              role: msg.role,
              content: msg.content,
            };

            if (msg.name) {
              message.name = msg.name;
            }

            return message;
          }),
          temperature,
          tools: options?.tools,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Z-AI API error: ${response.status} ${response.statusText} - ${errorText}`);
      }

      const data = await response.json();

      await logMessage("info", "Z-AI chat completion received", {
        model,
        messageCount: messages.length,
      });

      return {
        role: "assistant" as const,
        content: data.choices[0]?.message?.content || "",
        tool_calls: data.choices[0]?.message?.tool_calls,
      };
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      await logMessage("error", "Z-AI chat completion error", { error: errorMessage });
      throw error;
    }
  }

  /**
   * Check if the provider supports assistants
   */
  supportsAssistants(): boolean {
    return false;
  }
}