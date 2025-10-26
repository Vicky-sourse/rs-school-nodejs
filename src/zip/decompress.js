import { createReadStream, createWriteStream } from 'fs';
import { createGunzip } from 'zlib';
import { pipeline } from 'stream/promises';

const decompress = async () => {
  const archivedFile = 'src/zip/files/archive.gz';
  const uncompressedFile = 'src/zip/files/fileToCompress.txt';

  const inputStream = createReadStream(archivedFile);
  const outputStream = createWriteStream(uncompressedFile);
  const uncompressedStream = createGunzip();

  try {
    await pipeline(inputStream, uncompressedStream, outputStream);
  } catch (error) {
    throw error;
  }
};

await decompress();
