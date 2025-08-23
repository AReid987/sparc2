# SPARC2 Free Models Refactor

This refactor enables SPARC2 to use free models instead of requiring paid Anthropic models.

## Changes Made

1. **Added DeepSeek Provider**:
   - Created a new `DeepSeekProvider` that implements the `LLMProvider` interface
   - Supports DeepSeek's API for chat completions
   - Can be configured with API key from environment or direct configuration

2. **Updated Provider Factory**:
   - Added support for creating DeepSeek providers
   - Updated the factory to handle the new provider type

3. **Updated Agent Configuration Parser**:
   - Modified to recognize and configure DeepSeek providers
   - Added proper handling of DeepSeek provider configuration

4. **Updated Main Agent**:
   - Refactored `SPARC2Agent` to use the provider abstraction instead of directly using OpenAI
   - Added support for specifying a provider in agent options
   - Updated the `planAndExecute` method to use the provider abstraction

5. **Added Configuration Files**:
   - Created `agent-config-deepseek.toml` with configuration for using DeepSeek models
   - Updated default configurations to use OpenRouter models instead of Anthropic models

6. **Added Setup Script**:
   - Created `setup-free-models.sh` to help users configure SPARC2 for free models
   - Script helps set up environment variables and configuration files

7. **Updated Documentation**:
   - Updated README files to document the new free model options
   - Added information about DeepSeek and OpenRouter free tiers
   - Updated environment variable documentation

8. **Added Tests**:
   - Created tests for the DeepSeek provider
   - Tests cover provider creation, API key handling, and error cases

## Usage

To use free models with SPARC2:

1. **DeepSeek Models**:
   - Get a free API key at https://www.deepseek.com/
   - Set `DEEPSEEK_API_KEY` in your `.env` file
   - Run `./scripts/sparc2/setup-free-models.sh` to configure SPARC2 to use DeepSeek models

2. **OpenRouter Models**:
   - Get a free API key at https://openrouter.ai/
   - Set `OPENROUTER_API_KEY` in your `.env` file
   - SPARC2 is pre-configured to use OpenRouter models in the default configuration

## Benefits

- **No Paid Account Required**: Users can now use SPARC2 without needing a paid Anthropic account
- **Cost-Effective**: Free models provide a cost-effective way to use SPARC2
- **Flexible**: Users can choose between different providers based on their needs
- **Backward Compatible**: Existing configurations continue to work