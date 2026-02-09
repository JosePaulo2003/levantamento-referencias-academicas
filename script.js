(function () {
  const STRUCTURE = {
    "Pensamento Computacional": [
      "pensamento computacional"
    ],

    "Computação Desplugada": [
      "computação desplugada"
    ],

    "Organização Visual": {
      "Interface Visual": ["interface visual"],
      "Ordenação Visual": ["ordenação visual"],
      "Sequência Visual": ["sequência visual"],
      "Padrões Visuais": ["padrões visuais"]
    },

    "Sequência Lógica": {
      "Ordenação Lógica": ["ordenação lógica"],
      "Raciocínio Sequencial": ["raciocínio sequencial"],
      "Passos Lógicos": ["passos lógicos"],
      "Algoritmo": ["algoritmo"]
    },

    "Minecraft": [
      "minecraft"
    ]
  };

  const academicHints = [
    "ensino", "aprendizagem", "educação",
    "computação", "algoritmo",
    "metodologia", "estudo",
    "análise", "proposta", "experiência"
  ];

  const elements = document.querySelectorAll(
    "h1, h2, h3, h4, h5, a, p, span, div"
  );

  const texts = Array.from(elements)
    .map(e => e.innerText?.trim())
    .filter(t => t && t.length >= 25 && t.length <= 200);

  function findMatches(keywords) {
    const matches = new Set();

    texts.forEach(text => {
      const lower = text.toLowerCase();
      const hasKeyword = keywords.some(k => lower.includes(k));
      const looksAcademic = academicHints.some(h => lower.includes(h));

      if (hasKeyword && looksAcademic) {
        matches.add(text);
      }
    });

    return Array.from(matches);
  }

  let output = "";

  for (const section in STRUCTURE) {
    output += section + "\n\n";

    const content = STRUCTURE[section];

    // Caso simples (sem subcategorias)
    if (Array.isArray(content)) {
      const found = findMatches(content);

      if (found.length === 0) {
        output += "    Não foram encontrados\n\n";
      } else {
        found.forEach(t => {
          output += "    " + t + "\n\n";
        });
      }
    }

    // Caso com subcategorias
    else {
      for (const sub in content) {
        output += "- " + sub + "\n\n";

        const found = findMatches(content[sub]);

        if (found.length === 0) {
          output += "- Não foram encontrados\n\n";
        } else {
          found.forEach(t => {
            output += "    " + t + "\n\n";
          });
        }
      }
    }
  }

  const blob = new Blob([output], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "levantamento_referencias.txt";
  document.body.appendChild(a);
  a.click();

  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  console.log("✅ Arquivo levantamento_referencias.txt gerado com sucesso!");
})();
