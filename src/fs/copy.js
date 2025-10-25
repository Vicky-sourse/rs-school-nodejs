import { promises as fs } from 'fs';

const copy = async () => {
  const parentFolder = 'src/fs/files';
  const copyFolder = 'src/fs/files_copy'
  const errorMessage = 'FS operation failed';
  try {
    await fs.access(parentFolder);
  } catch {
    throw new Error(errorMessage);
  }
  
  try {
    await fs.cp(parentFolder, copyFolder, {recursive: true, force: false, errorOnExist: true})
  } catch (err) {
    throw new Error(errorMessage);
  }
};

await copy();
