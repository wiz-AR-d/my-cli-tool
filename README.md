# My CLI Tool

A simple and fun Command Line Interface (CLI) built with TypeScript, Node.js, and Commander.

## Features

This CLI comes with a variety of built-in commands ranging from basic math operations to fetching live data from public APIs.

### Available Commands:

| Command | Description | Example |
|---|---|---|
| `greet <name>` | Greets you by name | `mycli greet Arkap` |
| `add <a> <b>` | Adds two numbers | `mycli add 5 10` |
| `sub <a> <b>` | Subtracts two numbers | `mycli sub 20 8` |
| `mul <a> <b>` | Multiplies two numbers | `mycli mul 4 6` |
| `div <a> <b>` | Divides two numbers (safe from div-by-zero) | `mycli div 100 5` |
| `joke` | Tells a random joke with a 2-second punchline delay | `mycli joke` |
| `quote` | Fetches a random inspirational quote | `mycli quote` |
| `pokemon <name>`| Fetches stats for a given Pokémon | `mycli pokemon pikachu` |
| `country <name>`| Fetches facts about a country (population, capital, etc.) | `mycli country japan` |
| `bruh` | Prints "kuchv" | `mycli bruh` |
| `ss` | Prints "shutup" | `mycli ss` |

## Installation & Setup

If you want to run this project locally or modify the commands:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/wiz-AR-d/my-cli-tool.git
   cd my-cli-tool
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Build the TypeScript code:**
   ```bash
   npm run build
   ```

4. **Run a command:**
   ```bash
   node dist/index.js <command>
   
   # Example:
   node dist/index.js quote
   ```

## Tech Stack
- **Language**: TypeScript
- **CLI Framework**: [Commander.js](https://www.npmjs.com/package/commander)
- **HTTP Client**: [Axios](https://axios-http.com/)
