import readline from 'readline';
import fs from 'fs';

export function getUserPath() {
  return new Promise((resolve, reject) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    rl.question('Digite o caminho absoluto do projeto: ', (input) => {
      rl.close();

      const trimmed = input.trim();
      if (!fs.existsSync(trimmed) || !fs.lstatSync(trimmed).isDirectory()) {
        return reject(new Error('Caminho inválido ou não é um diretório.'));
      }

      resolve(trimmed);
    });
  });
}
