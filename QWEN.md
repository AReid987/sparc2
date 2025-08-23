# SPARC2 Project Context

## Project Overview

SPARC 2.0 (SPARC Code Agent + MCP Server) is an intelligent coding agent framework designed to automate and streamline software development. It combines secure execution environments, version control, and Model Context Protocol (MCP) capabilities into a unified system where specialized agents collaborate to understand, modify, and manage code.

Key features include:
- Automated code analysis and intelligent modifications
- Secure code execution in sandboxed environments
- Git integration for version control and rollback capabilities
- Vector search for finding similar code patterns
- Flexible processing modes (parallel, sequential, concurrent, swarm)
- Multiple execution modes (automatic, semi-automatic, manual)
- Cross-platform support via Deno runtime
- MCP server integration for AI agent connectivity

## Technology Stack

- **Primary Runtime**: Deno (JavaScript/TypeScript)
- **CLI Framework**: Custom command-line interface
- **AI Integration**: OpenAI Agents API
- **Code Execution**: E2B Code Interpreter SDK
- **Data Storage**: Vector database for code indexing
- **Version Control**: Git integration
- **Protocol**: Model Context Protocol (MCP) server
- **Communication**: Server-Sent Events for real-time updates

## Project Structure

The project contains several key directories:
- `scripts/`: Contains various sub-projects and utilities
  - `mcp-generator/`: A CLI tool for creating MCP server projects
  - `sparc2/`: Core SPARC2 implementation
  - Other specialized tools and scripts
- `bin/`: Executable scripts
- `assets/`: Project assets like images
- `.roo/`: Configuration and metadata files

## Building and Running

### Installation

```bash
# Install globally via npm
npm install -g @agentics.org/sparc2

# Or install locally in your project
npm install --save-dev @agentics.org/sparc2
```

### Manual Installation

```bash
# Clone the repository
git clone https://github.com/agentics-org/sparc2.git
cd sparc2

# Install dependencies
deno cache --reload src/cli/cli.ts
```

### CLI Usage

After installation, the SPARC2 CLI is available as `sparc2`:
```bash
sparc2 --help
```

Key commands include:
- `analyze`: Analyze code files for issues and improvements
- `modify`: Apply suggested modifications to code files
- `execute`: Execute code in a sandbox
- `search`: Search for similar code changes
- `checkpoint`: Create a git checkpoint
- `rollback`: Rollback to a previous checkpoint
- `config`: Manage configuration
- `api`: Start an MCP HTTP API server
- `mcp`: Start an MCP server using stdio transport

### Using as a Library

SPARC2 can also be used as a library in other projects:
```typescript
import { SPARC2Agent } from '@agentics.org/sparc2';
```

## MCP Generator Tool

The `scripts/mcp-generator` directory contains a CLI tool for creating new MCP server projects. This tool:
- Prompts users for project details and requirements
- Generates a complete MCP server project structure
- Includes options for different complexity levels (basic, standard, advanced)
- Supports additional features like Docker, testing setups, and authentication

To use the MCP generator:
```bash
# Navigate to the mcp-generator directory
cd scripts/mcp-generator

# Run the CLI tool
node mcp-creator.js
```

The tool will:
1. Prompt for project name, description, and complexity level
2. Ask about additional features based on complexity
3. Create the project directory structure
4. Generate all necessary files (package.json, tsconfig.json, source files, etc.)
5. Install dependencies automatically

## Development Conventions

- Configuration is managed through TOML files
- Environment variables are used for API keys and settings
- The codebase follows TypeScript best practices
- Git is used for version control with checkpoint/rollback features
- Testing is done through the project's own testing framework

## Environment Variables

Key environment variables include:
- `OPENAI_API_KEY`: OpenAI API key (if using OpenAI models)
- `E2B_API_KEY`: E2B API key
- `OPENROUTER_API_KEY`: OpenRouter API key (optional, for using OpenRouter models)
- `GROQ_API_KEY`: Groq API key (optional, for using Groq models)
- `ZAI_API_KEY`: Z-AI API key (optional, for using Z-AI models)
- `SPARC2_CONFIG_PATH`: Custom path to config file
- `SPARC2_AGENT_CONFIG_PATH`: Custom path to agent config file
- `NPM_TOKEN`: NPM token (for publishing)
- `MCP_SECRET_KEY`: Secret key for MCP server authentication

## Using Free Tier Models

SPARC2 can be configured to use free tier models instead of paid ones like Anthropic's Claude:

1. **OpenRouter Models**: OpenRouter provides access to many models with a free tier. Get a free API key at https://openrouter.ai/ and set the `OPENROUTER_API_KEY` environment variable.

2. **Groq Models**: Groq provides a generous free tier for their Llama models. Get a free API key at https://console.groq.com/ and set the `GROQ_API_KEY` environment variable.

3. **Z-AI Models**: Z-AI provides free access to GLM models. Get a free API key at https://z-api.io/ and set the `ZAI_API_KEY` environment variable.

Run `./scripts/sparc2/setup-free-models.sh` to configure SPARC2 to use free tier models.

## Testing

Tests can be run with:
```bash
deno test --allow-read --allow-write --allow-env --allow-net --allow-run tests/cli-test.ts
```

For the MCP generator tool:
```bash
cd scripts/mcp-generator
npm test
```