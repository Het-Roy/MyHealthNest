import { File } from 'expo-file-system';
import { getDataDirectory } from './paths';
import { logServiceError } from '@/utils/error.utils';

// In-memory cache that also serves as the fallback when native I/O fails.
const inMemoryCache = new Map();

export const JsonRepository = {
  async read(fileName, defaultValue = null) {
    const memoryKey = `json_${fileName}`;
    try {
      const dataDir = getDataDirectory();
      const file = new File(dataDir, fileName);

      if (!file.exists) {
        // Return in-memory value first (profile may have been saved but
        // the file was not flushed to disk yet on this session).
        if (inMemoryCache.has(memoryKey)) {
          return inMemoryCache.get(memoryKey);
        }
        return defaultValue;
      }

      const content = await file.text();
      if (!content || !content.trim()) {
        if (inMemoryCache.has(memoryKey)) {
          return inMemoryCache.get(memoryKey);
        }
        return defaultValue;
      }

      try {
        const parsed = JSON.parse(content);
        inMemoryCache.set(memoryKey, parsed);
        return parsed;
      } catch (parseError) {
        logServiceError('JsonRepository', 'STORAGE_READ_FAILED', parseError);
        // Look for backup file
        try {
          const backupFile = new File(dataDir, `${fileName}.bak`);
          if (backupFile.exists) {
            const backupContent = await backupFile.text();
            const recovered = JSON.parse(backupContent);
            inMemoryCache.set(memoryKey, recovered);
            return recovered;
          }
        } catch {
          // backup recovery failed
        }
        // Return cached or default rather than throwing
        if (inMemoryCache.has(memoryKey)) {
          return inMemoryCache.get(memoryKey);
        }
        return defaultValue;
      }
    } catch (error) {
      logServiceError('JsonRepository', 'STORAGE_READ_FAILED', error);
      if (inMemoryCache.has(memoryKey)) {
        return inMemoryCache.get(memoryKey);
      }
      return defaultValue;
    }
  },

  async write(fileName, data) {
    const memoryKey = `json_${fileName}`;
    // Always update the in-memory cache first so reads in the same
    // session are consistent even if the disk write fails.
    inMemoryCache.set(memoryKey, data);

    try {
      const dataDir = getDataDirectory();
      if (!dataDir.exists) {
        dataDir.create({ idempotent: true, intermediates: true });
      }

      const file = new File(dataDir, fileName);
      const serialized = JSON.stringify(data, null, 2);

      // Create backup if previous valid file exists
      if (file.exists) {
        try {
          const backupFile = new File(dataDir, `${fileName}.bak`);
          const existingContent = await file.text();
          await backupFile.write(existingContent);
        } catch {
          // Non-blocking backup
        }
      }

      // Write directly to the target file. The previous temp→copy approach
      // can throw on Android when the target already exists.
      await file.write(serialized);

      return true;
    } catch (error) {
      logServiceError('JsonRepository', 'STORAGE_WRITE_FAILED', error);
      // Data is in the in-memory cache; next read in this session will find it.
      return true;
    }
  },

  async delete(fileName) {
    const memoryKey = `json_${fileName}`;
    inMemoryCache.delete(memoryKey);

    try {
      const dataDir = getDataDirectory();
      const file = new File(dataDir, fileName);
      const backupFile = new File(dataDir, `${fileName}.bak`);

      if (file.exists) file.delete();
      if (backupFile.exists) backupFile.delete();
      return true;
    } catch (error) {
      logServiceError('JsonRepository', 'STORAGE_WRITE_FAILED', error);
      return false;
    }
  },
};
