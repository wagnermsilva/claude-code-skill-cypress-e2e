// Cole dentro de setupNodeEvents(on) no cypress.config.js.
// Requer, no topo do arquivo: const fs = require('fs'); const path = require('path');
// E em e2e: screenshotsFolder: 'cypress/evidencias'

function limparPastasVazias(dir) {
  if (!fs.existsSync(dir)) return;
  for (const nome of fs.readdirSync(dir)) {
    const sub = path.join(dir, nome);
    if (fs.statSync(sub).isDirectory()) limparPastasVazias(sub);
  }
  if (fs.readdirSync(dir).length === 0) fs.rmdirSync(dir);
}

// 1) Evidências como <Área>/<Cenário>/NN - passo.png.
//    O Cypress inclui o nome do spec no caminho; aqui esse nível é removido.
on('after:screenshot', (detalhes) => {
  const raiz = path.resolve('cypress/evidencias');
  const rel = path.relative(raiz, detalhes.path).split(path.sep);
  if (rel.length >= 3 && rel[0].endsWith('.cy.js')) rel.shift();
  const destino = path.join(raiz, ...rel);
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  if (destino !== detalhes.path) fs.renameSync(detalhes.path, destino);
  limparPastasVazias(raiz);
  return { path: destino };
});

// 2) Spec que passou não precisa guardar print de retentativa.
on('after:spec', (spec, resultado) => {
  if (!resultado || resultado.stats.failures > 0) return;
  const raiz = path.resolve('cypress/evidencias');
  const apagar = (dir) => {
    if (!fs.existsSync(dir)) return;
    for (const nome of fs.readdirSync(dir)) {
      const p = path.join(dir, nome);
      if (fs.statSync(p).isDirectory()) apagar(p);
      else if (/\(attempt \d+\)|\(failed\)/.test(nome)) fs.unlinkSync(p);
    }
  };
  apagar(raiz);
  limparPastasVazias(raiz);
});
