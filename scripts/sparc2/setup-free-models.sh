#!/bin/bash

# SPARC2 Setup Script for Free Tier Models
# This script helps set up SPARC2 to use free tier models instead of paid ones

echo "SPARC2 Free Tier Models Setup"
echo "============================="
echo

# Check if .env file exists
if [ ! -f ".env" ]; then
  echo "Creating .env file..."
  touch .env
fi

# Function to prompt for API key
prompt_for_key() {
  local provider_name=$1
  local env_var=$2
  local website=$3
  
  if grep -q "$env_var" .env; then
    echo "$provider_name API key already set in .env"
  else
    echo "To use $provider_name models (free tier available), you need an API key."
    echo "You can get one for free at: $website"
    echo
    echo "If you have a $provider_name API key, please enter it below (or press Enter to skip):"
    read -p "$provider_name API Key: " api_key
    
    if [ ! -z "$api_key" ]; then
      echo "$env_var=$api_key" >> .env
      echo "Added $provider_name API key to .env"
    else
      echo "Skipping $provider_name setup. You can add your API key to .env later."
    fi
  fi
}

# Prompt for API keys
prompt_for_key "OpenRouter" "OPENROUTER_API_KEY" "https://openrouter.ai/"
prompt_for_key "Groq" "GROQ_API_KEY" "https://console.groq.com/"
prompt_for_key "Z-AI" "ZAI_API_KEY" "https://z-api.io/"

echo
echo "Setting up agent configuration to use free tier models..."

# Create a symlink to the free tier config or copy it
if [ -f "agent-config-free-tier.toml" ]; then
  # Check if agent-config.toml is a symlink or doesn't exist
  if [ ! -f "agent-config.toml" ] || [ -L "agent-config.toml" ]; then
    ln -sf agent-config-free-tier.toml agent-config.toml
    echo "Agent configuration set to use free tier models"
  else
    echo "Existing agent-config.toml found. To use free tier models, run:"
    echo "  ln -sf agent-config-free-tier.toml agent-config.toml"
  fi
else
  echo "Warning: agent-config-free-tier.toml not found"
fi

echo
echo "Setup complete!"
echo
echo "To use the free tier configuration, make sure you have set your API keys in the .env file."
echo "You can now run SPARC2 commands as usual."