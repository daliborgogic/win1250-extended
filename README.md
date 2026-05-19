# Windows-1250 Extended Decoder

A high-performance utility for decoding legacy Windows-1250 (Central European) encoded strings in TypeScript/JavaScript environments.

## Features

- **Hybrid Implementation**: Uses the native `TextDecoder` API when available for maximum performance.
- **Fast Fallback**: Includes an "ultrafast" string-builder fallback for environments without `TextDecoder` (using a packed mapping string to minimize lookup overhead).
- **Full Coverage**: Handles the complete Windows-1250 extended ASCII range (0x80 - 0xFF).
- **Lightweight**: Zero external dependencies.

## Installation

```bash
npm install
```

## Usage

```typescript
import { decodeWindows1250Legacy } from './src/index';

// Example: Decoding a string containing Windows-1250 specific characters
const encoded = String.fromCharCode(0x5A, 0x61, 0xBF, 0xF3, 0xB3, 0xE6); // Zażółć
const decoded = decodeWindows1250Legacy(encoded);

console.log(decoded); // Output: Zażółć
```

## Implementation Details

The decoder maps the extended ASCII range (0x80 - 0xFF) using a static mapping string. It processes input by masking character codes to ensure they are treated as 8-bit values (`code & 0xFF`), making it compatible with legacy string representations.

## Development

### Running Tests

Tests are powered by [Vitest](https://vitest.dev/) and verify both the native `TextDecoder` implementation and the legacy fallback logic by stubbing out the global `TextDecoder`.

```bash
npm test
```

### Building

The project uses TypeScript. You can check types using:

```bash
npx tsc --noEmit
```
