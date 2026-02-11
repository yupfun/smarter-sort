# Smarter Technology – Package Sorting Challenge (TypeScript)

This repo contains a TypeScript implementation of `sort(width, height, length, mass)` that dispatches packages into the correct stack based on dimensions and mass.

## Rules

A package is:

- **Bulky** if:
  - Volume (`width * height * length`) is **>= 1,000,000 cm³**, **OR**
  - Any dimension is **>= 150 cm**

- **Heavy** if:
  - Mass is **>= 20 kg**

Dispatch stacks:

- **STANDARD**: not bulky and not heavy
- **SPECIAL**: bulky or heavy (but not both)
- **REJECTED**: bulky and heavy

## Requirements

- Node.js 16+ (18+ recommended)

## Setup

```bash
npm install
```

## Run tests

```bash
npm test
```

## Build (optional)

```bash
npm run build
npm start
```

## Usage

```ts
import { sort } from "./src/sort";

console.log(sort(10, 10, 10, 1));        // STANDARD
console.log(sort(100, 100, 100, 1));     // SPECIAL (bulky by volume)
console.log(sort(150, 10, 10, 1));       // SPECIAL (bulky by dimension)
console.log(sort(10, 10, 10, 20));       // SPECIAL (heavy)
console.log(sort(150, 100, 100, 20));    // REJECTED (heavy + bulky)
```

## Notes / Edge Cases

- Thresholds are inclusive (`>=`).
- Runtime validation is included:
  - values must be finite numbers
  - values must be `>= 0`
