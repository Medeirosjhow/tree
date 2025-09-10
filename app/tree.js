import { getUserPath } from './promptPath.js';
import { generateTree } from './treePrinter.js';
import fs from 'fs';
import path from 'path';

const OUTPUT_DIR = 'output';
const OUTPUT_FILE = 'tree.txt';

const main = async () => {
  try {
    const userPath = await getUserPath();
    console.log(`\n📁 Gerando estrutura para: ${userPath}\n`);

    const treeText = generateTree(userPath);

    // Cria a pasta de saída se não existir
    if (!fs.existsSync(OUTPUT_DIR)) {
      fs.mkdirSync(OUTPUT_DIR);
    }

    // Salva a saída
    const outputPath = path.join(OUTPUT_DIR, OUTPUT_FILE);
    fs.writeFileSync(outputPath, treeText, 'utf-8');

    console.log(`✅ Estrutura salva com sucesso em: ${outputPath}`);
  } catch (error) {
    console.error('❌ Erro:', error.message);
  }
};

main();
