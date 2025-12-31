// Test environment variable loading
const groqApiKey = Deno.env.get("GROQ_API_KEY");

if (!groqApiKey) {
  console.error("GROQ_API_KEY environment variable not set");
  Deno.exit(1);
}

console.log("GROQ_API_KEY:", groqApiKey);
console.log("First 10 chars:", groqApiKey.substring(0, 10));