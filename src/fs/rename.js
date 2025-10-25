import { promises as fs } from 'fs';

const rename = async () => {
  const oldName = 'src/fs/files/wrongFilename.txt';
  const newName = 'src/fs/files/properFilename.md';
  const errorMessage = 'FS operation failed';

  try {
    await fs.rename(oldName, newName, {force: true});
  } catch (err) {
    throw new Error(errorMessage);
  }
};

await rename();
