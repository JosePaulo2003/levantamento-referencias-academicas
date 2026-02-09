# 📚 Levantamento Automático de Referências Acadêmicas

Este projeto consiste em um script JavaScript executável diretamente no navegador que realiza o **levantamento automático de possíveis referências acadêmicas** a partir do conteúdo textual de uma página web.

O objetivo é identificar títulos, trechos e textos relevantes relacionados a **Pensamento Computacional, Computação Desplugada, Organização Visual, Sequência Lógica e Minecraft**, organizando-os em categorias pré-definidas e exportando o resultado em um arquivo `.txt`.

---

## 🎯 Objetivo

Facilitar o processo de:
- Mapeamento de referências acadêmicas
- Organização temática de textos educacionais
- Apoio a revisões bibliográficas e levantamentos teóricos
- Análise exploratória de conteúdo educacional em páginas web

---

## 🧠 Estrutura de Classificação

O script utiliza uma estrutura hierárquica baseada em áreas e subáreas:

- **Pensamento Computacional**
- **Computação Desplugada**
- **Organização Visual**
  - Interface Visual
  - Ordenação Visual
  - Sequência Visual
  - Padrões Visuais
- **Sequência Lógica**
  - Ordenação Lógica
  - Raciocínio Sequencial
  - Passos Lógicos
  - Algoritmo
- **Minecraft**

Cada categoria possui palavras-chave associadas para identificação contextual.

---

## 🔍 Critérios de Seleção dos Textos

Um texto é considerado relevante quando:
- Possui entre **25 e 200 caracteres**
- Contém ao menos uma **palavra-chave temática**
- Apresenta indícios de linguagem acadêmica, como:
  - ensino, aprendizagem, educação
  - metodologia, análise, proposta
  - estudo, experiência, computação

---

## ⚙️ Funcionamento

O script:
1. Varre elementos textuais da página (`h1` a `h5`, `p`, `span`, `div`, `a`)
2. Analisa o conteúdo com base em palavras-chave e indícios acadêmicos
3. Organiza os textos por categoria e subcategoria
4. Gera automaticamente o arquivo:

