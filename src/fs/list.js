import { promises as fs } from 'fs';

const list = async () => {
  const folderToRead = 'src/fs/files';
  const errorMessage = 'FS operation failed';

  try {
    const files = await fs.readdir(folderToRead);
    console.log(files);
  } catch {
    throw new Error(errorMessage);
  }
};

await list();
