import { createReadStream } from 'node:fs';

const read = async () => {
  const fileToRead = 'src/streams/files/fileToRead.txt';

  const input = createReadStream(fileToRead, 'utf-8');
  input.on('data', (chunk) => {
    process.stdout.write(chunk);
  });
  input.on('end', () => {
    process.stdout.write('\n');
  });
};

await read();
