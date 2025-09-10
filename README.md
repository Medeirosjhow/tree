# Projeto Tree

Este projeto exibe a estrutura de arquivos e pastas de um diretório no formato hierárquico em árvore, semelhante ao comando `tree` do Linux.

---

## 📦 Estrutura

```
tree/
├── app/
│   ├── tree.js         # Ponto de entrada
│   ├── treePrinter.js  # Lógica de renderização
│   └── promptPath.js   # Input do usuário
├── output/             # Pasta de saída do arquivo gerado
├── package.json
└── README.md
```

---

## ▶️ Como usar

1. **Pré-requisitos:**
   - Node.js (versão 14+)

2. **Instale as dependências (opcional):**
   ```bash
   npm install
   ```

3. **Execute o programa:**
   ```bash
   node app/tree.js
   ```

4. **Digite o caminho absoluto** do projeto (ex: `/home/user/meuprojeto`)

---

## 📤 Exportando a árvore para arquivo

Ao rodar o script, o resultado será salvo automaticamente em:

```
output/tree.txt
```

### 📁 Exemplo

```
meu-projeto
├── pom.xml
└── src
    └── main
        ├── java
        │   └── com
        │       └── example
        │           └── app
        │               └── App.java
        └── resources
            └── application.properties
```

---

## 📊 Complexidade (Big-O)

### Função `generateTree(dir)`
- **Tempo:** O(n)  
  *(n = número total de arquivos e diretórios no caminho)*
- **Espaço:** O(d)  
  *(d = profundidade da estrutura de pastas)*

---

## 🧼 Padrões e Boas Práticas

- SOLID: código separado por responsabilidade.
- Clean Code: nomes claros, simples, legíveis.
- Sem dependências externas.
- Modularização com ESModules (`type: "module"`).

---

## 👤 Autor

- Jhonatas Medeiros de melo

---

> Dúvidas? Sugestões? Abra uma issue ou fale comigo.