/**
 * Provider Factory
 * Creates LLM providers based on configuration
 */

import { LLMProvider } from "../types.ts";
import { MockProvider, MockProviderOptions } from "./mock-provider.ts";
import { OpenAIProvider, OpenAIProviderOptions } from "./openai-provider.ts";
import { OpenRouterProvider, OpenRouterProviderOptions } from "./openrouter-provider.ts";
import { GenericOpenAIProvider, GenericOpenAIProviderOptions } from "./generic-openai-provider.ts";
import { GroqProvider, GroqProviderOptions } from "./groq-provider.ts";
import { ZAIProvider, ZAIProviderOptions } from "./zai-provider.ts";

/**
 * Provider factory
 * Creates LLM providers based on configuration
 */
export class ProviderFactory {
  /**
   * Create a provider based on configuration
   * @param type Provider type
   * @param options Provider options
   * @returns LLM provider
   */
  static createProvider(type: string, options: any): LLMProvider {
    switch (type) {
      case "openai":
        return new OpenAIProvider(options as OpenAIProviderOptions);

      case "openrouter":
        return new OpenRouterProvider(options as OpenRouterProviderOptions);

      case "generic-openai":
        return new GenericOpenAIProvider(options as GenericOpenAIProviderOptions);

      case "groq":
        return new GroqProvider(options as GroqProviderOptions);

      case "zai":
        return new ZAIProvider(options as ZAIProviderOptions);

      case "mock":
        return new MockProvider(options as MockProviderOptions);

      default:
        throw new Error(`Unknown provider type: ${type}`);
    }
  }

  /**
   * Create an OpenAI provider
   * @param name Provider name
   * @param options Provider options
   * @returns OpenAI provider
   */
  static createOpenAIProvider(name: string, options: OpenAIProviderOptions): OpenAIProvider {
    return new OpenAIProvider(options);
  }

  /**
   * Create an OpenRouter provider
   * @param name Provider name
   * @param options Provider options
   * @returns OpenRouter provider
   */
  static createOpenRouterProvider(
    name: string,
    options: OpenRouterProviderOptions,
  ): OpenRouterProvider {
    return new OpenRouterProvider(options);
  }

  /**
   * Create a Generic OpenAI provider
   * @param name Provider name
   * @param options Provider options
   * @returns Generic OpenAI provider
   */
  static createGenericOpenAIProvider(name: string, options: GenericOpenAIProviderOptions): GenericOpenAIProvider {
    return new GenericOpenAIProvider(options);
  }

  /**
   * Create a Groq provider
   * @param name Provider name
   * @param options Provider options
   * @returns Groq provider
   */
  static createGroqProvider(name: string, options: GroqProviderOptions): GroqProvider {
    return new GroqProvider(options);
  }

  /**
   * Create a Z-AI provider
   * @param name Provider name
   * @param options Provider options
   * @returns Z-AI provider
   */
  static createZAIProvider(name: string, options: ZAIProviderOptions): ZAIProvider {
    return new ZAIProvider(options);
  }

  /**
   * Create a mock provider
   * @param name Provider name
   * @param options Provider options
   * @returns Mock provider
   */
  static createMockProvider(name: string, options: MockProviderOptions): MockProvider {
    return new MockProvider(options);
  }
}
