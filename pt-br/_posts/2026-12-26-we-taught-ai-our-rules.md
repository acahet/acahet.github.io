---
layout: post
section: blog
title: "Ensinamos nossas regras à IA, e o manual ficou grande demais"
description: "Parte 3: o que aconteceu quando escrevemos nossas regras de teste para um assistente de IA, e o que valeu a pena manter quando o trabalho mudou."
series: Selenium to Playwright
part: 3
date: 2026-12-26 10:00:00 +0100
---

Nossa primeira <span lang="en">skill</span> de IA era um único arquivo de 164 linhas. Uma semana depois, tinha 380.

Uma <span lang="en">skill</span> é um conjunto de instruções escritas que um assistente de IA segue para um tipo de tarefa. A nossa tinha uma função simples: pegar um teste que funcionava, mas estava bagunçado, e reorganizá-lo para seguir as nossas convenções.

## Ensinando o nosso jeito

Um teste pode passar e ainda assim ser difícil de ler. No segundo mês da nossa mudança do <span lang="en">Selenium</span> para o <span lang="en">Playwright</span>, já tínhamos combinado o que era um bom teste: passos com nomes claros, peças compartilhadas reaproveitadas e detalhes da página fora do teste em si.

A <span lang="en">skill</span> colocou essas convenções no papel. Usamos em testes reais, e o que aprendíamos voltava para o arquivo. Por isso ele não parava de crescer.

## Dividindo o manual

Cerca de uma semana depois de criá-la, eu a dividi. Ela virou uma página inicial curta, de umas 50 linhas, um índice e um arquivo pequeno para cada assunto.

No total, ficou até mais longa. O que se abria primeiro ficou muito mais curto.

Fiz isso para deixar as regras mais fáceis de achar e de manter. Houve outro benefício: uma página inicial curta dá ao assistente menos para ler antes de começar.

Continuava sendo uma <span lang="en">skill</span> só, apenas em arquivos menores. As <span lang="en">skills</span> separadas para outras tarefas vieram depois.

## Deixe as verificações simples fazerem o trabalho simples

Nem toda regra precisa de IA. Mais ou menos nessa época, uma pessoa do time adicionou uma verificação automática que rodava antes de uma alteração ser salva no projeto. Ela barrava testes que mexiam direto na página em vez de usar o nosso código compartilhado.

Uma verificação assim pega um padrão proibido sem perguntar nada a uma IA. O que ela não consegue é dizer se um teste é fácil de acompanhar. Reorganizar um teste exige julgamento, e foi nisso que a <span lang="en">skill</span> ajudou.

## Quando o trabalho mudou

No meio da migração, surgiu uma nova prioridade, e o trabalho com IA nela foi pausado.

Quando o novo trabalho pediu o mesmo tipo de ajuda, comecei por três das nossas <span lang="en">skills</span>: uma para refatorar testes, uma para escolher como encontrar elementos na página e uma para descrever uma alteração para quem faz a revisão.

Elas não serviram do jeito que estavam. As versões que duraram foram as que reescrevemos. A <span lang="en">skill</span> de refatoração acabou com 14 linhas, apontando para um guia compartilhado. Era a mesma ideia da divisão: começar curto.

Também usamos mais de um assistente de IA. Uma pessoa do time adicionou um arquivo de instruções que todos eles liam. Mais tarde, cada <span lang="en">skill</span> passou a ser escrita uma vez só, e as versões para os outros assistentes de IA eram geradas a partir dela.

## Barrando erros mais cedo

Com o tempo, as verificações foram chegando mais perto do assistente. Algumas agora interrompem o assistente antes que ele escreva algo que quebra uma regra, em vez de pegar o problema depois.

Bem mais tarde, adicionamos uma que o impede de reescrever do zero um documento que já foi revisado. Isso desperdiça <span lang="en">tokens</span>, a unidade em que o uso de IA é medido. E também joga fora um trabalho que as pessoas já revisaram.

## O que viajou

Comecei pelos arquivos. O que durou foram as ideias por trás deles:

- Dê ao assistente um lugar curto para começar.
- Deixe as verificações simples fazerem o trabalho simples.
- Espere reescrever as regras.

As <span lang="en">skills</span> não viajam como arquivos. Elas viajam como ideias que você reescreve quando o trabalho muda.
