import { tid } from './suporte';

// Digita só depois que o campo habilita. Telas que se re-desabilitam durante a
// inicialização quebram o teste de forma intermitente se o texto for digitado direto.
Cypress.Commands.add('digitarQuandoHabilitado', (seletor, valor, { tentativas = 8, log = true } = {}) => {
  const tentar = (restantes) => {
    cy.get(seletor, { timeout: 20000 }).then(($el) => {
      if ($el.is(':disabled') && restantes > 0) {
        cy.wait(1000);
        tentar(restantes - 1);
        return;
      }
      cy.wrap($el).clear({ force: true }).type(valor, { delay: 15, log });
    });
  };
  tentar(tentativas);
});

// Login reaproveitado entre testes. Troque <sistema> e os seletores pelos do ambiente real.
Cypress.Commands.add('entrarNo<Sistema>', (email, senha) => {
  cy.session(
    ['<sistema>', email],
    () => {
      cy.visit('/login');
      cy.digitarQuandoHabilitado(tid('login-input-email'), email);
      cy.digitarQuandoHabilitado(tid('login-input-senha'), senha, { log: false });
      cy.get(tid('login-btn-entrar')).click();
      cy.location('pathname', { timeout: 15000 }).should('not.eq', '/login');
    },
    {
      cacheAcrossSpecs: true,
      validate() {
        cy.visit('/');
        // Falha se a sessão expirou e a app voltou para o login.
        cy.get(tid('header-btn-entrar')).should('not.exist');
      },
    },
  );
});
