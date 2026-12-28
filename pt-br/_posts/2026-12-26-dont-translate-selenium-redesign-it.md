---
layout: post
section: blog
title: "Não traduza o <span lang='en'>Selenium</span>, redesenhe"
description: "Parte 1: por que redesenhamos nossa suíte de testes em vez de copiá-la, e as primeiras decisões que a moldaram."
series: Selenium to Playwright
part: 1
date: 2026-12-26
---

Quando comecei a migrar nossos testes do <span lang="en">Selenium</span> para o <span lang="en">Playwright</span>, a suíte antiga tinha cerca de 90 deles. O plano mais óbvio era traduzir um por um: trocar as chamadas do <span lang="en">Selenium</span> pelas do <span lang="en">Playwright</span> e deixar o resto como estava.

Eu não quis fazer isso. Trocar de ferramenta era a chance de repensar como os testes eram organizados, como preparavam seus dados e quanto alguém precisava saber para escrever um teste útil.

Várias pessoas contribuíram com a migração. Eu construí a maior parte da base, mas fazer a suíte crescer foi um trabalho de time. Estas são as decisões que tomamos no começo, e por quê.

## Faça os testes parecerem comportamento

Eu queria que um teste descrevesse o que a pessoa usuária faz, e não uma lista de cliques e seletores.

Então, para cada funcionalidade, separamos duas coisas: **onde as coisas estão** na página e **o que a pessoa faz** ali. O teste pede uma ação e depois confere o resultado. Aqui vai um exemplo ilustrativo, não é código real do projeto:

```ts
await customerPage.do.createCustomer(customer);
await expect(customerPage.check.confirmation).toBeVisible();
```

Os nomes não importam muito. O que importa é que dá para acompanhar o teste sem saber como a página foi construída.

## Não clique no que você não está testando

Muitos testes precisam que algo exista antes de começar, como um cliente. Se você cria esse cliente pelo navegador toda vez, cada teste gasta a maior parte dos passos em algo que ele não está ali para verificar.

Na quarta semana, já conseguíamos criar clientes de teste pela API. Quando o que estamos testando é a criação do cliente, ainda passamos pelas telas. Quando é só preparação, pulamos essa parte e mantemos o teste focado.

## Dê um lugar só para a configuração compartilhada

Os testes também compartilham muita configuração: páginas para usar, dados de teste, monitoramento de erros, conexão com o banco de dados. No <span lang="en">Playwright</span>, esses blocos se chamam <span lang="en">fixtures</span>.

Montamos cada um como uma camada separada e juntamos todas atrás de uma única importação. O teste usa só o que precisa, sem montar as peças sozinho. O objetivo era facilitar a escrita do próximo teste, sem deixá-lo responsável pelo <span lang="en">framework</span>.

## Combinem onde cada coisa fica

Já o primeiro envio de código incluía verificações automáticas de coisas como formatação e nomes. Elas mantinham o código organizado, mas não diziam se um teste estava bem estruturado.

Para isso, precisávamos de uma resposta comum para uma pergunta simples: quando eu adiciono algo, onde isso fica?

- **Um teste** descreve o fluxo de negócio, seus dados e o resultado esperado.
- **Um <span lang="en">Page Object</span>** sabe onde as coisas estão e o que a pessoa pode fazer.
- **O código compartilhado** guarda o que mais de um teste precisa.

Escrito assim, parece óbvio. Na prática, as regras foram se formando ao longo dos dois primeiros meses, enquanto descobríamos o que era bom.

## Reestruture enquanto ainda é pequeno

Mais ou menos na sexta semana, reorganizei o repositório inteiro. As áreas de negócio viraram o nível principal dos testes de interface, e o código compartilhado ganhou um lugar próprio. Foram cerca de 260 arquivos em uma única alteração.

Mexeu com o trabalho de todo mundo, e eu não recomendaria uma mudança desse tamanho sem pensar bem. Mas naquela época tínhamos uns 60 arquivos de teste, e no quinto mês já eram 195. Cada novo teste e cada nova pessoa no time tornariam a mesma mudança mais difícil.

Você não precisa copiar a nossa estrutura. A pergunta útil é se alguém que acabou de chegar consegue dizer onde cada coisa fica.

## O que durou

Desde então, reaproveitamos as mesmas bases em mais dois projetos no trabalho. A migração também me deu a ideia do `playwright-boilerplate`, um ponto de partida de código aberto para projetos com <span lang="en">Playwright</span>.

Se você está planejando uma migração, meu conselho é olhar a suíte antiga antes de traduzi-la. Decida o que quer manter e por quê. A ferramenta é a parte fácil de trocar.
