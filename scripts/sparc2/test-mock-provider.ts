import { MockProvider } from "./src/agent/providers/mock-provider.ts";

console.log("Testing Mock provider...");

try {
  const provider = new MockProvider({
    defaultModel: "mock-model",
    mockResponses: {
      "Say hello world": "Hello, World! This is a mock response."
    }
  });
  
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
    model: "mock-model",
    temperature: 0.7
  });
  
  console.log("Response:", response.content);
  console.log("Test completed successfully!");
} catch (error) {
  console.error("Error:", error.message);
  Deno.exit(1);
}