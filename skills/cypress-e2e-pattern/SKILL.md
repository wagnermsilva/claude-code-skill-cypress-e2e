---
name: cypress-e2e-pattern
description: Cria ou mantém automação E2E em Cypress seguindo um padrão de projeto - explora o ambiente real antes de escrever seletores, Page Object em classes, um spec por área, login com cy.session, um it por cenário executável, evidência (print) por passo organizada por área e cenário, e execução até ficar verde. Use quando o usuário pedir para automatizar um fluxo, tela ou cenário com Cypress, ou para organizar e dar manutenção em uma automação existente.
---

# Padrão de automação E2E com Cypress

Esta skill descreve **como** montar automação em Cypress de forma consistente. Ela não substitui as convenções de um projeto que já existe: leia os arquivos atuais (`*.cy.js`, page objects, `commands.js`, `cypress.config.js`) e encaixe o que for novo no que já está lá.

## Regras que valem sempre

1. **Nunca invente seletor, mensagem ou comportamento.** Tudo vem do ambiente real, aberto e observado.
2. **Dados de teste são fictícios.** Gere na hora (CPF com dígito válido, e-mail em domínio reservado `.invalid`). Nunca use dado real de pessoa ou cliente.
3. **Nenhum segredo no repositório.** Credenciais ficam em `cypress.env.json` (no `.gitignore`), com um `cypress.env.example.json` como modelo. Nunca digite uma senha do usuário em arquivo.
4. **Não entregue sem executar.** Um spec só conta como pronto depois de rodar e ficar verde. Diga o que passou, o que falhou e o que foi pulado.
5. **Só automatize o que existe.** Tela que não carrega ou função ausente não vira teste de mentira.

## Fluxo

1. Entender o pedido e o plano de testes, se houver.
2. Explorar o ambiente real e mapear os seletores.
3. Montar a estrutura de arquivos.
4. Garantir um login robusto com `cy.session`.
5. Escrever os specs.
6. Ligar as evidências.
7. Usar asserções resilientes onde o comportamento varia.
8. Rodar e iterar até ficar verde.
9. Relatar o resultado e as divergências.

## 1. Explorar antes de escrever

Abra o ambiente, faça o fluxo à mão e descubra:

- **Seletores estáveis**, nesta ordem de preferência: `data-testid` ou atributo de teste, atributo semântico (`name`, `aria-label`), classe CSS estável, texto visível com `cy.contains`. Evite cadeias de `nth-child` copiadas do inspetor.
- **Seletores que casam mais de um elemento** (a mesma classe no wrapper e no input quebra o `type`). Use um seletor único.
- **Estados do elemento:** tempo real, condicional, desabilitado até a app inicializar.
- **O comportamento real de cada cenário.** Se divergir do plano, anote para o relatório.

Se uma tela não existir ou responder 404, registre como limitação em vez de escrever teste para ela.

## 2. Estrutura de arquivos

```
cypress/
├── e2e/<Modulo>/<area>.cy.js      um arquivo por área, tela ou funcionalidade
├── support/
│   ├── pageObjects/               uma classe por tela, mais uma BasePage comum
│   ├── commands.js                cy.entrarNo<Sistema> com cy.session
│   ├── dados.js                   massa de dados fictícia
│   ├── suporte.js                 helper de evidência e seletor por data-testid
│   └── e2e.js
└── evidencias/                    prints por passo (gerados, não versionados)
```

- **Page Object é uma classe**, com métodos em verbo + contexto (`validarListagem`, `preencher`, `enviar`). Cada método faz uma ação ou uma validação coesa.
- **Um `.cy.js` por área**, não por cenário e não um arquivo único para tudo.
- Templates prontos estão na pasta `templates/`: copie, renomeie e adapte os seletores.

## 3. Login robusto com cy.session

Campos de login que se re-desabilitam durante a inicialização quebram o teste de forma intermitente. Use `cy.session` com uma validação, e um helper que espera o campo habilitar antes de digitar. O modelo está em `templates/commands.js`.

- A chave da sessão inclui o usuário e a URL.
- `validate()` confirma que a sessão ainda vale e falha se voltou para o login.
- `cacheAcrossSpecs: true` evita repetir o login a cada spec.

## 4. Escrever os specs

- `beforeEach` abre a tela (ou chama o login e navega).
- **Um `it` por cenário executável** (fluxo de ação). Validações simples e relacionadas (colunas, campos, filtros, links) ficam agrupadas no mesmo `it`.
- `afterEach` limpa o estado quando o teste deixa algo pendente (modal aberto, item criado).
- Use `function () {}` nos `it` que precisam de `this.skip()`.
- **Pré-condição que pode não existir** (um item offline, uma conta de teste): verifique e use `this.skip()` com um `cy.log` explicando.
- **Cenário não automatizável de forma confiável** (queda real de rede, hardware ausente): registre como `it.skip` com título descritivo, para virar pendência rastreável.

## 5. Evidência por passo

Meta: `cypress/evidencias/<Área>/<Cenário>/NN - <passo>.png`.

- O helper `evd(passo)` (em `templates/suporte.js`) monta o caminho a partir do nome do spec (área) e do título do teste (cenário), numerando os passos. Chame depois de cada ação relevante.
- Dois handlers no `cypress.config.js` (modelo em `templates/config-handlers.js`): `after:screenshot` remove o segmento do nome do spec do caminho; `after:spec` apaga prints de retentativa quando o spec passou.
- No `.gitignore`: `cypress/evidencias/*` e `!cypress/evidencias/.gitkeep`.
- No CI, guarde `cypress/evidencias` como artefato.

## 6. Asserções resilientes

Quando o ambiente é tempo real, ou quando a regra está marcada como "a confirmar", não trave o teste em um único resultado. Aceite as saídas válidas conhecidas e **explique no comentário por que mais de uma é aceita**. Isso vira evidência para a conversa com quem define a regra.

## 7. Rodar e iterar

```json
"test": "cypress run --browser chrome",
"test:headed": "cypress run --browser chrome --headed"
```

1. Rode headless, leia as falhas e abra o screenshot `(failed)` de cada uma.
2. Corrija pela causa raiz: seletor errado, timing, elemento duplicado, estado sujo, asserção rígida demais.
3. Cenários com mídia ou WebRTC podem não funcionar em headless. Se não conectarem, viram `pending` informativo, nunca falha.
4. Repita até zero falhas nos dois modos.

## 8. Relato final

Entregue:

- Arquivos criados ou alterados e o que cada spec cobre.
- O resultado da execução: passou, falhou, pendente.
- Onde estão as evidências.
- **Divergências em relação ao plano**: comportamento diferente do previsto, regras aceitas de forma flexível, cenários pulados e o motivo.
- Como rodar.
