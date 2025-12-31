#!/bin/bash

# Test Groq provider with SPARC2

echo "Testing SPARC2 with Groq Provider"
echo "================================="

# Test the analyze command with our test file using Groq provider
echo "Testing SPARC2 analyze command with Groq provider..."
echo "Running: deno run --allow-read --allow-env --allow-run --allow-net --allow-write src/cli/cli.ts analyze --files test-file.js --provider groq --model llama3-8b-8192"

# Run the analyze command
deno run --allow-read --allow-env --allow-run --allow-net --allow-write src/cli/cli.ts analyze --files test-file.js --provider groq --model llama3-8b-8192

echo "Groq provider test completed."