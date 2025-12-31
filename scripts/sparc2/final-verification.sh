#!/bin/bash

# Final verification script for SPARC2 with free tier providers

echo "Final Verification of SPARC2 with Free Tier Providers"
echo "===================================================="

# Load environment variables from .env file if it exists
if [ -f ".env" ]; then
  echo "Loading environment variables from .env file"
  while IFS= read -r line; do
    if [[ ! "$line" =~ ^#.* ]] && [[ -n "$line" ]]; then
      export "$line"
    fi
  done < .env
else
  echo "No .env file found"
fi

# Check if required environment variables are set
if [ -z "$E2B_API_KEY" ]; then
  echo "Error: E2B_API_KEY is not set"
  echo "Please set your E2B API key in the .env file"
  exit 1
fi

echo "E2B API key is set"

# Check if at least one free tier provider key is set
if [ -z "$OPENROUTER_API_KEY" ] && [ -z "$GROQ_API_KEY" ] && [ -z "$ZAI_API_KEY" ]; then
  echo "Warning: No free tier provider API keys are set"
  echo "Please set at least one of OPENROUTER_API_KEY, GROQ_API_KEY, or ZAI_API_KEY in the .env file"
else
  echo "At least one free tier provider API key is set"
fi

# Debug: Show the first 10 characters of the OpenRouter API key
if [ -n "$OPENROUTER_API_KEY" ]; then
  echo "OpenRouter API key is set (first 10 chars): ${OPENROUTER_API_KEY:0:10}"
fi

# Test the analyze command with our test file
echo "Testing SPARC2 analyze command..."
echo "Running: deno run --allow-read --allow-env --allow-run --allow-net src/cli/cli.ts analyze --files test-file.js"

# Run the analyze command
deno run --allow-read --allow-env --allow-run --allow-net src/cli/cli.ts analyze --files test-file.js

echo "Final verification completed."
echo "If you see analysis results above, SPARC2 is properly configured and working with free tier providers."