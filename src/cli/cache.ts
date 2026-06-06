import fs from 'fs';
import path from 'path';

const CACHE_FILE = path.resolve(process.cwd(), '.threatlens-cache.json');

export const readCache = () => {
  if (fs.existsSync(CACHE_FILE)) {
    try {
      return JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8'));
    } catch {
      return {};
    }
  }
  return {};
};

export const writeCache = (data: any) => {
  fs.writeFileSync(CACHE_FILE, JSON.stringify(data, null, 2));
};

export const getCachedIntel = (cve: string) => {
  const cache = readCache();
  return cache[cve];
};

export const setCachedIntel = (cve: string, intel: any) => {
  const cache = readCache();
  cache[cve] = intel;
  writeCache(cache);
};
