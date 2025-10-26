import { createWriteStream } from 'node:fs';

const write = async () => {
  const fileToWrite = createWriteStream('src/streams/files/fileToWrite.txt');

  process.stdin.on('data', (chunk) => {
    fileToWrite.write(chunk);
  });

  process.stdin.on('end', () => {
    fileToWrite.end();
  });
};

await write();
