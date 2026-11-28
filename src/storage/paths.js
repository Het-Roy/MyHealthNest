import { Paths, Directory } from 'expo-file-system';

let baseDocDir = null;
let dataDir = null;
let recordsDir = null;
let exportsDir = null;

export function getDocumentDirectory() {
  if (!baseDocDir) {
    try {
      baseDocDir = Paths.document;
    } catch {
      baseDocDir = new Directory('file:///data/user/0/myhealthnest/files');
    }
  }
  return baseDocDir;
}

export function getDataDirectory() {
  if (!dataDir) {
    dataDir = new Directory(getDocumentDirectory(), 'data');
  }
  return dataDir;
}

export function getRecordsDirectory() {
  if (!recordsDir) {
    recordsDir = new Directory(getDocumentDirectory(), 'records');
  }
  return recordsDir;
}

export function getExportsDirectory() {
  if (!exportsDir) {
    exportsDir = new Directory(getDocumentDirectory(), 'exports');
  }
  return exportsDir;
}

export function getRecordDirectory(recordId) {
  return new Directory(getRecordsDirectory(), recordId);
}
