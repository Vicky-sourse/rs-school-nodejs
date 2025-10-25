import { promises as fs } from 'fs';

const content = 'I am fresh and young';
const errorMessage = 'FS operation failed';

const create = async () => {
  try {
    await fs.writeFile('src/fs/files/fresh.txt', content, {flag: 'wx'})
  } catch (err) {
    throw new Error(errorMessage);
  }
};

await create();
