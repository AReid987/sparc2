/**
 * DeepSeek Provider Tests
 */

import { DeepSeekProvider } from "./deepseek-provider.ts";
import { assertEquals } from "https://deno.land/std@0.203.0/testing/asserts.ts";

Deno.test("DeepSeekProvider - should create provider with API key", () => {
  // Create provider with custom API key
  const provider = new DeepSeekProvider({
    apiKey: "test-key"
  });

  // Check provider name
  assertEquals(provider.getName(), "deepseek");

  // Check that it doesn't support assistants
  assertEquals(provider.supportsAssistants(), false);
});

Deno.test("DeepSeekProvider - should use custom API key", () => {
  // Create provider with custom API key
  const provider = new DeepSeekProvider({
    apiKey: "custom-key",
  });

  // Check provider name
  assertEquals(provider.getName(), "deepseek");
});

Deno.test("DeepSeekProvider - should throw error without API key", () => {
  // Save original environment variable
  const originalKey = Deno.env.get("DEEPSEEK_API_KEY");
  
  // Delete environment variable
  if (originalKey !== undefined) {
    Deno.env.delete("DEEPSEEK_API_KEY");
  }

  // Try to create provider
  try {
    new DeepSeekProvider({});
    // If we get here, the test failed
    assertEquals(true, false, "Should have thrown an error");
  } catch (error) {
    // Check that the error message is correct
    if (error instanceof Error) {
      assertEquals(
        error.message,
        "API key not found for DeepSeek provider (DEEPSEEK_API_KEY)",
      );
    } else {
      assertEquals(true, false, "Error should be an instance of Error");
    }
  }

  // Restore environment variable
  if (originalKey !== undefined) {
    Deno.env.set("DEEPSEEK_API_KEY", originalKey);
  }
});