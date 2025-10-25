import { promises as fs } from 'fs';

const read = async () => {
  const fileToRead = 'src/fs/files/fileToRead.txt';
  const errorMessage = 'FS operation failed';

  try {
    const fileContent = await fs.readFile(fileToRead, 'utf8');
    console.log(fileContent);
  } catch {
    throw new Error(errorMessage);
  }
};

await read();
