import { GroqProvider } from "./src/agent/providers/groq-provider.ts";

// Load environment variables
const groqApiKey = Deno.env.get("GROQ_API_KEY");

if (!groqApiKey) {
  console.error("GROQ_API_KEY environment variable not set");
  Deno.exit(1);
}

console.log("Testing Groq provider...");
console.log("API Key (first 10 chars):", groqApiKey.substring(0, 10));

try {
  const provider = new GroqProvider({ apiKey: groqApiKey });
  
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
    model: "llama3-8b-8192",
    temperature: 0.7
  });
  
  console.log("Response:", response.content);
  console.log("Test completed successfully!");
} catch (error) {
  console.error("Error:", error.message);
  Deno.exit(1);
}