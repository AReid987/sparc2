#!/bin/bash

# Test SPARC2 with the free tier configuration

echo "Testing SPARC2 with free tier providers"
echo "======================================"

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

# Try to run a simple SPARC2 command to check if it's working
echo "Testing SPARC2 configuration..."
deno run --allow-read --allow-env src/cli/cli.ts --help

echo "Test completed. If you see the help output above, SPARC2 is properly configured."