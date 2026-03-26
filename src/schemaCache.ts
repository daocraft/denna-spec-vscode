import * as https from 'https';
import * as http from 'http';

function fetchJson(url: string): Promise<unknown> {
  return new Promise((resolve, reject) => {
    const get = url.startsWith('https') ? https.get : http.get;
    get(url, (res) => {
      if (res.statusCode !== 200) {
        reject(new Error(`HTTP ${res.statusCode}`));
        return;
      }
      let data = '';
      res.on('data', (chunk: string) => { data += chunk; });
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch {
          reject(new Error('Invalid JSON'));
        }
      });
    }).on('error', reject);
  });
}

export class SchemaCache {
  private cache = new Map<string, Promise<unknown | null>>();

  async get(url: string | undefined): Promise<unknown | null> {
    if (!url) return null;

    if (!this.cache.has(url)) {
      this.cache.set(
        url,
        fetchJson(url).catch(() => null)
      );
    }

    return this.cache.get(url)!;
  }
}
