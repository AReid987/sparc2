#!/bin/bash

# SPARC2 Setup Script for Free Models
# This script helps set up SPARC2 to use free models instead of paid ones

echo "SPARC2 Free Models Setup"
echo "========================"
echo

# Check if .env file exists
if [ ! -f ".env" ]; then
  echo "Creating .env file..."
  touch .env
fi

# Check if DeepSeek API key is set
if grep -q "DEEPSEEK_API_KEY" .env; then
  echo "DeepSeek API key already set in .env"
else
  echo "To use DeepSeek models (free), you need an API key."
  echo "You can get one for free at: https://www.deepseek.com/"
  echo
  echo "If you have a DeepSeek API key, please enter it below (or press Enter to skip):"
  read -p "DeepSeek API Key: " deepseek_key
  
  if [ ! -z "$deepseek_key" ]; then
    echo "DEEPSEEK_API_KEY=$deepseek_key" >> .env
    echo "Added DeepSeek API key to .env"
  else
    echo "Skipping DeepSeek setup. You can add your API key to .env later."
  fi
fi

echo
echo "Setting up agent configuration to use DeepSeek models..."

# Create a symlink to the DeepSeek config or copy it
if [ -f "agent-config-deepseek.toml" ]; then
  # Check if agent-config.toml is a symlink or doesn't exist
  if [ ! -f "agent-config.toml" ] || [ -L "agent-config.toml" ]; then
    ln -sf agent-config-deepseek.toml agent-config.toml
    echo "Agent configuration set to use DeepSeek models"
  else
    echo "Existing agent-config.toml found. To use DeepSeek models, run:"
    echo "  ln -sf agent-config-deepseek.toml agent-config.toml"
  fi
else
  echo "Warning: agent-config-deepseek.toml not found"
fi

echo
echo "Setup complete!"
echo
echo "To use the DeepSeek configuration, make sure you have set your DEEPSEEK_API_KEY in the .env file."
echo "You can now run SPARC2 commands as usual."