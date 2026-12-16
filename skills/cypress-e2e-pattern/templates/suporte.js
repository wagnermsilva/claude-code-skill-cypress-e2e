// Helpers compartilhados pelos specs. Não termina em .cy.js, para o Cypress não tentar executá-lo.

const limpar = (texto) =>
  String(texto)
    .replace(/[\\/:*?"<>|]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80);

let contador = 0;
let testeAtual = '';

// Evidência por passo: cypress/evidencias/<Área>/<Cenário>/NN - <passo>.png
// A Área vem do nome do spec (cadastro.cy.js -> Cadastro); o Cenário, do título do teste.
export function evd(passo) {
  const titulo = Cypress.currentTest.title;
  if (titulo !== testeAtual) {
    testeAtual = titulo;
    contador = 0;
  }
  contador += 1;
  const area = Cypress.spec.name.replace('.cy.js', '');
  const areaTitulo = area.charAt(0).toUpperCase() + area.slice(1);
  const nn = String(contador).padStart(2, '0');
  cy.screenshot(`${areaTitulo}/${limpar(titulo)}/${nn} - ${limpar(passo)}`, {
    capture: 'viewport',
    overwrite: true,
  });
}

// Seletor por data-testid.
export const tid = (id) => `[data-testid="${id}"]`;
