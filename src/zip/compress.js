import { createReadStream, createWriteStream } from 'fs';
import { createGzip } from 'zlib';
import { pipeline } from 'stream/promises';

const compress = async () => {
  const fileToCompress = 'src/zip/files/fileToCompress.txt';
  const archivedFile = 'src/zip/files/archive.gz';

  const inputStream = createReadStream(fileToCompress);
  const outputStream = createWriteStream(archivedFile);
  const gzipStream = createGzip();

  try {
    await pipeline(inputStream, gzipStream, outputStream);
  } catch (error) {
    throw error;
  }
};

await compress();
