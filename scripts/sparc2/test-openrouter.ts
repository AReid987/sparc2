import { OpenRouterProvider } from "./src/agent/providers/openrouter-provider.ts";

// Load environment variables
const openRouterApiKey = Deno.env.get("OPENROUTER_API_KEY");

if (!openRouterApiKey) {
  console.error("OPENROUTER_API_KEY environment variable not set");
  Deno.exit(1);
}

console.log("Testing OpenRouter provider...");
console.log("API Key (first 10 chars):", openRouterApiKey.substring(0, 10));

try {
  const provider = new OpenRouterProvider({ apiKey: openRouterApiKey });
  
  console.log("Provider created successfully");
  console.log("Provider name:", provider.getName());
  
  // Test a simple completion
  console.log("Testing chat completion...");
  const response = await provider.getChatCompletion([
    {
      role: "user",
      content: "Say hello world"
    }
  ], {
    model: "openai/gpt-4o",
    temperature: 0.7
  });
  
  console.log("Response:", response.content);
  console.log("Test completed successfully!");
} catch (error) {
  console.error("Error:", error.message);
  Deno.exit(1);
}