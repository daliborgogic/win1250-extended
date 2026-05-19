import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { decodeWindows1250Legacy } from './index';

describe('decodeWindows1250Legacy', () => {
  describe('Native TextDecoder Environment', () => {
    it('decodes extended characters correctly via native API', () => {
      const euro = String.fromCharCode(0x80);
      const capA = String.fromCharCode(0xA5);
      const sharpS = String.fromCharCode(0xDF);

      expect(decodeWindows1250Legacy(euro)).toBe('€');
      expect(decodeWindows1250Legacy(capA)).toBe('Ą');
      expect(decodeWindows1250Legacy(sharpS)).toBe('ß');
    });
  });

  describe('Fallback Environment (No TextDecoder)', () => {
    const originalTextDecoder = globalThis.TextDecoder;

    beforeEach(() => {
      // @ts-ignore - Force fallback loop execution
      delete globalThis.TextDecoder;
    });

    afterEach(() => {
      globalThis.TextDecoder = originalTextDecoder;
    });

    it('decodes extended characters identically when TextDecoder is missing', () => {
      const euro = String.fromCharCode(0x80);
      const capA = String.fromCharCode(0xA5);
      const sharpS = String.fromCharCode(0xDF);

      expect(decodeWindows1250Legacy(euro)).toBe('€');
      expect(decodeWindows1250Legacy(capA)).toBe('Ą'); 
      expect(decodeWindows1250Legacy(sharpS)).toBe('ß'); 
    });

    it('handles mixed strings in legacy fallback mode', () => {
      // Z(0x5A) a(0x61) ż(0xBF) ó(0xF3) ł(0xB3) ć(0xE6)
      const input = String.fromCharCode(0x5A, 0x61, 0xBF, 0xF3, 0xB3, 0xE6);
      expect(decodeWindows1250Legacy(input)).toBe('Zażółć');
    });
  });
});
