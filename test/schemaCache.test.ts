import { describe, it, expect, vi, beforeEach } from 'vitest';
import { SchemaCache } from '../src/schemaCache';

// Mock https.get
vi.mock('https', () => ({
  get: vi.fn((url: string, callback: (res: { on: Function; statusCode: number }) => void) => {
    const chunks: string[] = [];
    if (url.includes('valid-schema')) {
      const res = {
        statusCode: 200,
        on: (event: string, handler: Function) => {
          if (event === 'data') handler(JSON.stringify({ title: 'test-schema', properties: {} }));
          if (event === 'end') handler();
          return res;
        },
      };
      callback(res);
    } else if (url.includes('bad-json')) {
      const res = {
        statusCode: 200,
        on: (event: string, handler: Function) => {
          if (event === 'data') handler('not valid json{{{');
          if (event === 'end') handler();
          return res;
        },
      };
      callback(res);
    } else {
      const res = {
        statusCode: 404,
        on: (event: string, handler: Function) => {
          if (event === 'data') handler('');
          if (event === 'end') handler();
          return res;
        },
      };
      callback(res);
    }
    return { on: () => {} };
  }),
}));

describe('SchemaCache', () => {
  let cache: SchemaCache;

  beforeEach(() => {
    cache = new SchemaCache();
  });

  it('returns null for undefined url', async () => {
    const result = await cache.get(undefined);
    expect(result).toBeNull();
  });

  it('returns null for empty url', async () => {
    const result = await cache.get('');
    expect(result).toBeNull();
  });

  it('fetches and caches a valid schema', async () => {
    const result = await cache.get('https://example.com/valid-schema.json');
    expect(result).toEqual({ title: 'test-schema', properties: {} });
  });

  it('returns cached result on second call', async () => {
    const result1 = await cache.get('https://example.com/valid-schema.json');
    const result2 = await cache.get('https://example.com/valid-schema.json');
    expect(result1).toBe(result2);
  });

  it('returns null for invalid JSON', async () => {
    const result = await cache.get('https://example.com/bad-json.json');
    expect(result).toBeNull();
  });

  it('returns null for 404', async () => {
    const result = await cache.get('https://example.com/not-found.json');
    expect(result).toBeNull();
  });
});
