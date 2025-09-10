import fs from 'fs';
import path from 'path';

/**
 * Retorna a árvore de diretórios como string
 * 
 * @param {string} dirPath - Caminho inicial
 * @param {string} prefix - Indentação
 * @returns {string}
 */
export function generateTree(dirPath, prefix = '') {
  const entries = fs.readdirSync(dirPath)
    .filter(f => !f.startsWith('.')) // Ignora ocultos
    .sort();

  let output = '';

  entries.forEach((entry, index) => {
    const fullPath = path.join(dirPath, entry);
    const isLast = index === entries.length - 1;
    const connector = isLast ? '└── ' : '├── ';
    output += `${prefix}${connector}${entry}\n`;

    if (fs.statSync(fullPath).isDirectory()) {
      const newPrefix = prefix + (isLast ? '    ' : '│   ');
      output += generateTree(fullPath, newPrefix);
    }
  });

  return output;
}
