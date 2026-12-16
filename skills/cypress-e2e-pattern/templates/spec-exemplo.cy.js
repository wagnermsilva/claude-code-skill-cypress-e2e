import { ExemploPage } from '../support/pageObjects/ExemploPage';
import { evd } from '../support/suporte';

const exemplo = new ExemploPage();

describe('Exemplo', () => {
  beforeEach(() => exemplo.abrir());

  // Validações simples e relacionadas ficam juntas num único it.
  it('Cenários 01 a 02 - Tela exibe os campos e o botão de envio', () => {
    exemplo.validarCampos();
    evd('formulario');
  });

  // Um it por cenário executável, com evidência a cada passo.
  it('Cenário 03 - Envio sem preencher não conclui o cadastro', () => {
    exemplo.enviar();
    exemplo.permaneceEm('/exemplo');
    evd('envio vazio');
  });

  // Pré-condição que pode não existir: confira e pule com explicação.
  it('Cenário 04 - Fluxo que depende de uma conta de teste', function () {
    const email = Cypress.env('contaTesteEmail');
    if (!email) {
      cy.log('Sem conta de teste em cypress.env.json: cenário pulado');
      return this.skip();
    }
    exemplo.preencher({ nome: 'QA Teste', email });
    evd('dados preenchidos');
  });

  // Cenário que não dá para automatizar de forma confiável vira pendência rastreável.
  it.skip('Cenário 05 - Perda real de conexão durante o envio', () => {});
});
