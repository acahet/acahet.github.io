---
layout: post
section: blog
title: "O hábito do <span lang='en'>Selenium</span> que trouxemos junto"
description: "Parte 2: queríamos redesenhar nossa suíte de testes e, mesmo assim, copiamos um hábito antigo sem questionar."
series: Selenium to Playwright
part: 2
date: 2026-12-26 09:00:00 +0100
---

["Não traduza, redesenhe"]({{ '/pt-br/blog/dont-translate-selenium-redesign-it/' | relative_url }}) era a ideia central da nossa mudança do <span lang="en">Selenium</span> para o <span lang="en">Playwright</span>. Mesmo assim, pegamos um hábito da suíte antiga e o copiamos sem questionar.

Era um hábito pequeno. Na suíte antiga, cada teste tinha seu próprio arquivo de dados: os valores que ele digitava nos formulários ou esperava ver na tela. Então, na suíte nova, cada teste também ganhou o seu arquivo de dados.

## Parecia organizado

Não foi por acaso. O nosso próprio guia de conversão mandava fazer isso: pegar o arquivo de dados antigo, transformá-lo em um novo, um por teste.

Tinha muita coisa a favor. Todo teste tinha um lugar óbvio para os seus dados, e as pastas eram previsíveis. Se você conhecia o teste, sabia onde achar o arquivo.

É isso que torna esse tipo de hábito difícil de enxergar. Nada estava quebrado. Era familiar e parecia organizado.

## Aí a suíte cresceu

No fim do primeiro mês, tínhamos 43 arquivos de teste. No quinto mês, o time já tinha levado esse número para quase 200. Cada teste novo trazia seu arquivo de dados, precisasse dele ou não.

Foi aí que as rachaduras apareceram. Os mesmos valores se repetiam arquivo após arquivo. Alguns arquivos estavam vazios. Outros não eram usados por nada.

Tínhamos montado tudo para que os testes fossem todos iguais, e não para o que cada um realmente precisava. Cada teste novo pagava essa conta com mais um arquivo para criar.

## Colocando os dados no lugar certo

A solução não teve nada de genial. Ao longo do quarto e do quinto mês, levamos os dados para onde eles eram usados:

- **Valores compartilhados por vários testes** foram para alguns arquivos, agrupados por área de negócio.
- **Valores que só um teste usava** foram para dentro desse teste.

Mais de 180 arquivos sumiram, a maioria em cerca de uma semana.

A regra a que chegamos cabe em uma linha: **não crie um arquivo para um teste até que o teste precise dele.**

## A palavra "<span lang="en">flaky</span>" também merecia uma segunda olhada

Os arquivos antigos não foram a única coisa que precisamos olhar com mais cuidado. Quando um teste falha só de vez em quando, é fácil chamá-lo de <span lang="en">flaky</span> e seguir em frente.

Alguns dos nossos eram outra coisa. Um <span lang="en">timeout</span> era, na verdade, um erro do servidor. Em outro caso, um seletor de data tinha ficado aberto na página. Chamar de "<span lang="en">flaky</span>" não nos diria nada de útil em nenhum dos dois.

É o mesmo erro em outro lugar: aceitar uma explicação conhecida sem conferir se ela é verdadeira.

## O que eu perguntaria hoje

Dá para reescrever cada linha de uma suíte de testes e ainda assim carregar junto a estrutura antiga. O código era novo. A suposição por trás dele, não.

Então, antes de recriar algo da suíte antiga, pergunte qual problema aquilo resolve na nova. Se você tiver uma boa resposta, mantenha. Se a resposta for "sempre fizemos assim", deixe para trás.
