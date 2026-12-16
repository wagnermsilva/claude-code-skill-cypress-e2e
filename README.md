# Skill de Claude Code para automação E2E com Cypress

Uma [skill](https://docs.claude.com/en/docs/claude-code/skills) para o Claude Code que orienta a criação e a manutenção de automação E2E em **Cypress** com um padrão de projeto definido: explorar o ambiente real antes de escrever, Page Object em classes, login com `cy.session`, evidência por passo e execução até ficar verde.

> **Status: versão 0.1.** A skill e os templates vêm de um padrão que está em uso no projeto de exemplo abaixo. A skill em si ainda não foi medida com avaliações automatizadas; veja [Limitações](#limitações).

## Problema que resolve

Pedir "automatize este fluxo" a um assistente costuma render testes que parecem prontos, mas têm seletores inventados, login repetido em cada teste, prints soltos e nenhuma execução. A skill dá ao assistente um padrão explícito e regras que evitam esses vícios.

## Como funciona

```mermaid
flowchart TD
    A[Pedido de automação] --> B[Explorar o ambiente real e mapear seletores]
    B --> C[Criar Page Object, suporte.js e specs por área]
    C --> D[Login com cy.session]
    D --> E[Um it por cenário, evidência por passo]
    E --> F[Executar]
    F --> G{Verde?}
    G -->|Não| H[Corrigir pela causa raiz]
    H --> F
    G -->|Sim| I[Relato: passou, falhou, pulou e divergiu do plano]
```

## Como a IA participa

A skill é lida pelo Claude Code quando o pedido combina com a descrição. Ela não executa nada sozinha: orienta o assistente a seguir o padrão, e a execução dos testes e a decisão sobre o que entra no projeto continuam com quem pediu.

## Valor para a rotina de qualidade

- Dois pedidos parecidos geram a mesma estrutura de arquivos, o que facilita revisão.
- Seletor inventado e teste sem execução deixam de ser aceitos como entrega.
- Cada cenário sai com evidência por passo, então o resultado pode ser auditado.

## Exemplo de uso

Pedido:

```text
Automatize o fluxo de cadastro desta aplicação com Cypress.
```

Estrutura que a skill leva o assistente a produzir (como no projeto de exemplo):

```text
cypress/e2e/cadastro.cy.js                 um it por cenário executável
cypress/support/pageObjects/CadastroPage.js
cypress/support/suporte.js                 helper evd (print por passo)
cypress/evidencias/Cadastro/<Cenário>/01 - passo.png
```

## O que a skill impõe

- **Explorar antes de escrever.** Seletores vêm do ambiente aberto e observado, nunca inventados. Tela inexistente vira limitação registrada, não teste falso.
- **Estrutura previsível:** um spec por área, Page Object em classe, `suporte.js` com o helper de evidência.
- **Login com `cy.session`**, com espera de campo habilitado e validação da sessão.
- **Um `it` por cenário executável**; validações simples agrupadas; `this.skip()` para pré-condição ausente; `it.skip` para o que não dá para automatizar com confiança.
- **Evidência por passo** em `cypress/evidencias/<Área>/<Cenário>/NN - passo.png`.
- **Asserções resilientes** quando o comportamento varia, com a razão explicada em comentário.
- **Regras de segurança:** dados fictícios, nenhum segredo no repositório, nada entregue sem execução.
- **Relato final** com o que passou, falhou, foi pulado e divergiu do plano.

## Conteúdo

```
skills/cypress-e2e-pattern/
├── SKILL.md                    instruções da skill
└── templates/
    ├── suporte.js              helper de evidência e seletor por data-testid
    ├── commands.js             login com cy.session e digitação após habilitar
    ├── config-handlers.js      handlers do cypress.config.js para as evidências
    ├── page-object-exemplo.js  BasePage e uma página de exemplo
    └── spec-exemplo.cy.js      spec com os quatro tipos de cenário
```

## Como instalar

Copie a pasta `skills/cypress-e2e-pattern` para o diretório de skills do Claude Code:

- Para todos os projetos: `~/.claude/skills/`
- Para um projeto: `<projeto>/.claude/skills/`

Depois peça, por exemplo: *"Automatize o fluxo de cadastro desta aplicação com Cypress."* O Claude Code carrega a skill pela descrição.

## Exemplo em funcionamento

O padrão está aplicado, com execução em CI, em [qarena-cypress-framework](https://github.com/wagnermsilva/qarena-cypress-framework), que usa o ambiente público de treino QARENA como alvo.

## Limitações

- Não há avaliação automatizada do comportamento da skill (por exemplo, comparar a saída com e sem ela). O resultado depende do modelo e do pedido.
- Os templates são ponto de partida: seletores, rotas e nomes precisam ser adaptados ao ambiente real. O `page-object-exemplo.js` aponta para uma rota fictícia (`/exemplo`).
- Foi pensada para Cypress com JavaScript. Não cobre TypeScript nem outros frameworks.

## Licença

MIT. Veja [LICENSE](LICENSE).

## Tópicos

`claude-code` `claude-code-skills` `cypress` `test-automation` `end-to-end-testing` `page-object-model` `quality-assurance` `qa-engineering`
