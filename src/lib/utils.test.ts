import { describe, expect, it } from 'vitest';
import { normalizePathname } from './utils';

describe('normalizePathname', () => {
  it('matches slash variants while preserving the root path', () => {
    expect(normalizePathname('/scrap-sell/')).toBe(normalizePathname('/scrap-sell'));
    expect(normalizePathname('/')).toBe('/');
  });

  it('leaves encoded path segments intact', () => {
    expect(normalizePathname('/products/encoded%2Fpart/')).toBe('/products/encoded%2Fpart');
  });
});
