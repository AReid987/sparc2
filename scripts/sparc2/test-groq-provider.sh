#!/bin/bash

# Test Mock provider with SPARC2

echo "Testing SPARC2 with Mock Provider"
echo "================================="

# Test the analyze command with our test file using Mock provider
echo "Testing SPARC2 analyze command with Mock provider..."
echo "Running: deno run --allow-read --allow-env --allow-run --allow-net src/cli/cli.ts analyze --files test-file.js --provider mock --model mock-model"

# Run the analyze command
deno run --allow-read --allow-env --allow-run --allow-net src/cli/cli.ts analyze --files test-file.js --provider mock --model mock-model

echo "Mock provider test completed."