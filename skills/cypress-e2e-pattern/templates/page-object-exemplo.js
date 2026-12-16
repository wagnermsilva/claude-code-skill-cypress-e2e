import { tid } from './suporte';

// Classe base com o que é comum a todas as telas.
export class BasePage {
  visitar(caminho = '/') {
    cy.visit(caminho);
    cy.get(tid('header-logo')).should('be.visible');
  }

  permaneceEm(caminho) {
    cy.location('pathname').should('eq', caminho);
  }
}

// Uma classe por tela. Métodos em verbo + contexto; cada um faz uma ação ou uma validação coesa.
export class ExemploPage extends BasePage {
  abrir() {
    this.visitar('/exemplo');
  }

  validarCampos() {
    ['exemplo-input-nome', 'exemplo-input-email', 'exemplo-btn-enviar'].forEach((id) =>
      cy.get(tid(id)).should('be.visible'),
    );
  }

  preencher({ nome, email }) {
    cy.get(tid('exemplo-input-nome')).clear().type(nome);
    cy.get(tid('exemplo-input-email')).clear().type(email);
  }

  enviar() {
    cy.get(tid('exemplo-btn-enviar')).click();
  }
}
