import { File } from 'expo-file-system';
import {
  getDataDirectory,
  getDocumentDirectory,
  getExportsDirectory,
  getRecordDirectory,
  getRecordsDirectory,
} from './paths';
import { AppError, logServiceError } from '@/utils/error.utils';

// In-memory file cache fallback for non-native environments/testing
const memoryStorage = new Map();

export const FileRepository = {
  async ensureBaseDirectories() {
    try {
      const dirs = [
        getDocumentDirectory(),
        getDataDirectory(),
        getRecordsDirectory(),
        getExportsDirectory(),
      ];
      for (const dir of dirs) {
        if (!dir.exists) {
          dir.create({ idempotent: true, intermediates: true });
        }
      }
      return true;
    } catch (error) {
      logServiceError('FileRepository', 'STORAGE_WRITE_FAILED', error);
      // Fallback in case of mock/test environments
      return true;
    }
  },

  async copyImageToRecord(sourceUri, recordId, pageIndex) {
    try {
      const recordDir = getRecordDirectory(recordId);
      if (!recordDir.exists) {
        recordDir.create({ idempotent: true, intermediates: true });
      }

      const extension = sourceUri.includes('.png') ? 'png' : 'jpg';
      const fileName = `page-${pageIndex + 1}.${extension}`;
      const destFile = new File(recordDir, fileName);

      try {
        const sourceFile = new File(sourceUri);
        if (destFile.exists) {
          destFile.delete();
        }
        await sourceFile.copy(destFile);
        return destFile.uri;
      } catch (_copyErr) {
        // Fallback: keep the original URI if native File.copy fails (e.g. content:// URI)
        return sourceUri;
      }
    } catch (error) {
      logServiceError('FileRepository', 'STORAGE_WRITE_FAILED', error);
      // Fallback to original URI so record creation still succeeds
      return sourceUri;
    }
  },

  async deleteRecordFiles(recordId) {
    try {
      const recordDir = getRecordDirectory(recordId);
      if (recordDir.exists) {
        recordDir.delete();
      }
      return true;
    } catch (error) {
      logServiceError('FileRepository', 'FILE_NOT_FOUND', error);
      return false;
    }
  },

  async deleteDirectoryContents(directory) {
    try {
      if (directory.exists) {
        directory.delete();
        directory.create({ idempotent: true });
      }
      return true;
    } catch (error) {
      logServiceError('FileRepository', 'STORAGE_WRITE_FAILED', error);
      return false;
    }
  },

  async deleteAllData() {
    try {
      memoryStorage.clear();
      const recordsDir = getRecordsDirectory();
      const dataDir = getDataDirectory();
      const exportsDir = getExportsDirectory();

      if (recordsDir.exists) recordsDir.delete();
      if (dataDir.exists) dataDir.delete();
      if (exportsDir.exists) exportsDir.delete();

      await this.ensureBaseDirectories();
      return true;
    } catch (error) {
      logServiceError('FileRepository', 'STORAGE_WRITE_FAILED', error);
      return false;
    }
  },
};
