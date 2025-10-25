import { promises as fs } from 'fs';

const remove = async () => {
  const fileToRemove = 'src/fs/files/fileToRemove.txt';
  const errorMessage = 'FS operation failed';

  try {
    await fs.unlink(fileToRemove)
  }
  catch {
    throw new Error(errorMessage);
  }
};

await remove();
