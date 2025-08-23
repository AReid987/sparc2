/**
 * Generic OpenAI-Compatible Provider
 * Implementation of the LLM provider interface for OpenAI-compatible APIs
 */

import { ChatCompletionOptions, ChatMessage, CompletionOptions, LLMProvider } from "../types.ts";
import { logMessage } from "../../logger.ts";

/**
 * Generic OpenAI-Compatible provider options
 */
export interface GenericOpenAIProviderOptions {
  apiKeyEnv?: string;
  apiKey?: string;
  defaultModel?: string;
  baseURL?: string;
  providerName?: string;
}

/**
 * Generic OpenAI-Compatible provider implementation
 */
export class GenericOpenAIProvider implements LLMProvider {
  private apiKey: string;
  private defaultModel: string;
  private baseURL: string;
  private providerName: string;

  /**
   * Create a new Generic OpenAI-Compatible provider
   * @param options Provider options
   */
  constructor(options: GenericOpenAIProviderOptions) {
    // Get API key from environment variable or options
    const apiKey = Deno.env.get(options.apiKeyEnv || "OPENAI_API_KEY") || options.apiKey;

    if (!apiKey) {
      throw new Error(
        `API key not found for provider (${options.apiKeyEnv || "OPENAI_API_KEY"})`,
      );
    }

    this.apiKey = apiKey;
    this.defaultModel = options.defaultModel || "gpt-4o";
    this.baseURL = options.baseURL || "https://api.openai.com/v1";
    this.providerName = options.providerName || "generic-openai";
  }

  /**
   * Get the provider name
   */
  getName(): string {
    return this.providerName;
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
        throw new Error(`API error: ${response.status} ${response.statusText} - ${errorText}`);
      }

      const data = await response.json();

      await logMessage("info", "Completion received", {
        provider: this.providerName,
        model,
        promptLength: prompt.length,
      });

      return data.choices[0]?.text || "";
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      await logMessage("error", "Completion error", { 
        provider: this.providerName,
        error: errorMessage 
      });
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
        throw new Error(`API error: ${response.status} ${response.statusText} - ${errorText}`);
      }

      const data = await response.json();

      await logMessage("info", "Chat completion received", {
        provider: this.providerName,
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
      await logMessage("error", "Chat completion error", { 
        provider: this.providerName,
        error: errorMessage 
      });
      throw error;
    }
  }

  /**
   * Check if the provider supports assistants
   */
  supportsAssistants(): boolean {
    // Most providers don't support assistants, only OpenAI does
    return this.providerName === "openai";
  }
}