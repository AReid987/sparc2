# SPARC2 Free Tier Providers Refactor

This refactor enables SPARC2 to use free tier providers instead of requiring paid Anthropic accounts.

## Changes Made

1. **Removed DeepSeek Provider**:
   - Removed the DeepSeek provider since it doesn't actually have a free tier

2. **Added New Providers**:
   - Created `GenericOpenAIProvider` for OpenAI-compatible APIs
   - Created `GroqProvider` for Groq's free tier models
   - Created `ZAIProvider` for Z-AI's GLM-4.5-flash free model

3. **Updated Provider Factory**:
   - Added support for creating the new providers
   - Updated the factory to handle the new provider types

4. **Updated Agent Configuration Parser**:
   - Modified to recognize and configure the new providers
   - Added proper handling of provider configuration

5. **Added Free Tier Configuration**:
   - Created `agent-config-free-tier.toml` with configuration for using free tier providers
   - Updated default configurations to use OpenRouter models in some steps and free tier providers in others

6. **Updated Setup Script**:
   - Updated `setup-free-models.sh` to help users configure SPARC2 for free tier providers
   - Script now prompts for API keys for OpenRouter, Groq, and Z-AI

7. **Updated Documentation**:
   - Updated README files to document the new free tier provider options
   - Added information about OpenRouter, Groq, and Z-AI free tiers
   - Updated environment variable documentation

## Usage

To use free tier providers with SPARC2:

1. **OpenRouter Models**:
   - Get a free API key at https://openrouter.ai/
   - Set `OPENROUTER_API_KEY` in your `.env` file

2. **Groq Models**:
   - Get a free API key at https://console.groq.com/
   - Set `GROQ_API_KEY` in your `.env` file

3. **Z-AI Models**:
   - Get a free API key at https://z-api.io/
   - Set `ZAI_API_KEY` in your `.env` file

Run `./scripts/sparc2/setup-free-models.sh` to configure SPARC2 to use free tier providers.

## Benefits

- **No Paid Account Required**: Users can now use SPARC2 without needing a paid Anthropic account
- **Cost-Effective**: Free tier providers provide a cost-effective way to use SPARC2
- **Flexible**: Users can choose between different providers based on their needs
- **Backward Compatible**: Existing configurations continue to work