const fs = require("fs");

const USER = "apeleja2";

const curated = {
  "PD6_construim-fibonacci": { pd: "PD6", alumne: "L'espiral de Fibonacci", doc: "Construïm Fibonacci i Espiral Àuria" },
  "PD6_escales-i-Fibonacci": { pd: "PD6", alumne: "Salta l'escala!", doc: "Escales i Successió de Fibonacci" },
  "PD5_Calculadora-Daus-3D": { pd: "PD5", alumne: "Daus màgics 3D", doc: "Calculadora amb Daus 3D" },
  "PD5_tasca-final": { pd: "PD5", alumne: "Canvia les regles del joc", doc: "Tasca Final: Cursa de Robots (Modding)" },
  "PD5_paraules-matematiques": { pd: "PD5", alumne: "Paraules d'atzar", doc: "Paraules Matemàtiques i Percentatges" },
  "PD5_daus-i-robots": { pd: "PD5", alumne: "Gran cursa de daus", doc: "Daus i Robots (Simulador de Freqüències)" },
  "PD5_escala-certesa": { pd: "PD5", alumne: "L'escala de certesa", doc: "Escala de Certesa (0% - 100%)" },
  "PD5_matriu-daus": { pd: "PD5", alumne: "El tauler dels 2 daus", doc: "Matriu d'Espai Mostral (2 Daus)" },
  "PD3_Calculadora-algoritmica": { pd: "PD3", alumne: "Calculadora secreta", doc: "Calculadora Algorítmica" },
  "PD2_Analistes-de-dades": { pd: "PD2", alumne: "Detectius de dades", doc: "Analistes de Dades" }
};

async function run() {
  const res = await fetch(`https://api.github.com/users/${USER}/repos?per_page=100`);
  const repos = await res.json();

  const apps = repos
    .filter(r => r.has_pages && r.name.toLowerCase() !== `${USER}.github.io` && r.name.toLowerCase() !== "pcmat-lab")
    .map(r => {
      const info = curated[r.name];
      const pdMatch = r.name.match(/^(PD\d+)/i);
      const pd = info ? info.pd : (pdMatch ? pdMatch[1].toUpperCase() : "PCMAT");
      const clean = r.name.replace(/^PD\d+[_-]/i, "").replace(/[-_]/g, " ");
      return {
        repo: r.name,
        pd,
        weight: pd.match(/\d+/) ? parseInt(pd.match(/\d+/)[0], 10) : 0,
        alumne: info ? info.alumne : clean,
        doc: info ? info.doc : (r.description || clean)
      };
    })
    .sort((a, b) => b.weight - a.weight);

  const rows = apps.map(a =>
    `| **${a.pd}** | ${a.alumne} | [${a.doc}](https://${USER}.github.io/${a.repo}/) | \`${a.repo}\` |`
  ).join("\n");

  const md = `# 🧮 PCMAT Lab — Laboratori d'Apps Matemàtiques

Portal web contenidor que centralitza les aplicacions interactives creades per treballar el **Pensament Computacional i les Matemàtiques (PCMAT)** a l'aula, ordenades de manera automàtica per Proposta Didàctica (de la **PD6** fins a la **PD2**).

🔗 **Accés directe al portal web:** [https://${USER}.github.io/PCMAT-LAB/](https://${USER}.github.io/PCMAT-LAB/)

---

## ✨ Característiques principals

* **🧒 Versió Alumnes (per defecte):** Interfície neta, visual i intuïtiva amb icones vectorials a mida, distintiu de Proposta Didàctica (\`PD\`) a cada targeta i botons d'accés directe (**🚀 VES-HI!**).
* **👩‍🏫 Versió Docents:** Vista professional amb cercador instantani per paraula clau, filtres per Proposta Didàctica, descripció pedagògica completa i accés directe tant a l'aplicació publicada com al codi font.
* **🔄 Sincronització automàtica:** Tant la web com aquest \`README.md\` detecten i incorporen automàticament nous projectes amb GitHub Pages activat.

---

## 📚 Catàleg actualitzat d'aplicacions (${apps.length} recursos)

| PD | Títol (Versió Alumnes) | Títol i Enllaç (Versió Docents) | Repositori |
| :--- | :--- | :--- | :--- |
${rows}

---

## 🌱 Programa Mentoria PCMAT

Aquests recursos s'emmarquen dins del [Programa Temporal de Mentories PCMAT](https://projectes.xtec.cat/pensament-computacional/programa-temporal-mentories-pcmat/) del Departament d'Educació i Formació Professional.

---

*Creat amb IA per Aurora Pelejà - Mentoria PCMAT*
`;

  fs.writeFileSync("README.md", md);
}

run();
