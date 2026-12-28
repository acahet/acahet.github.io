---
layout: post
section: blog
title: "A verificação que passava e não fazia nada"
description: "Parte 4: tínhamos muitas regras escritas para os nossos testes. Algumas delas não tinham nada por trás."
series: Selenium to Playwright
part: 4
date: 2026-12-28 09:00:00 +0100
---

Por cerca de 19 semanas, uma das nossas verificações de qualidade passou todas as vezes. Ela não estava verificando nada.

Sei quem a desligou, porque fui eu.

## Uma luz verde sem nada por trás

No segundo mês da nossa mudança do <span lang="en">Selenium</span> para o <span lang="en">Playwright</span>, uma pessoa do time melhorou a verificação que rodava antes de cada alteração ser salva no projeto. Ela olhava só os arquivos que você tinha mexido, então era rápida.

Uma semana depois, eu a desativei. A etapa continuava rodando, mas não havia mais nada dentro dela, então sempre passava.

Cerca de sete semanas depois, eu a liguei de novo, porque muito código sem uso estava passando. Três semanas mais tarde, desliguei outra vez, dentro de uma alteração sobre outro assunto. Não deixei nenhuma nota dizendo por quê.

Ela ficou desligada até reconstruirmos nossas verificações no nono mês. Até lá, cerca de 160 alterações do time inteiro tinham passado por ela. Isso não quer dizer 160 problemas. Quer dizer 160 vezes em que uma luz verde não nos disse nada.

## Regras são fáceis de escrever

Enquanto isso, nossas regras escritas não paravam de crescer. O primeiro arquivo de instruções para os nossos assistentes de IA tinha cerca de 300 linhas. No fim do terceiro mês, todo o nosso material para eles somava cerca de 4.900.

Acrescentar uma frase dá a sensação de resolver o problema. Mas algumas das nossas regras eram só frases:

- Proibimos um atalho arriscado do <span lang="en">TypeScript</span>, mas a regra automática para isso estava desligada.
- Tínhamos uma regra de nome para <span lang="en">branches</span>, mas quebrá-la só mostrava uma mensagem.
- Escrevemos uma regra própria e nunca a conectamos a nada.

O texto também começou a se contradizer. Três arquivos davam três respostas diferentes sobre como encontrar elementos na página. Uma pessoa teria que adivinhar qual seguir, e um assistente de IA também.

## Menos palavras, mais verificações

No nono mês, adicionamos um guia compartilhado e curto, de cerca de 30 linhas. Ao lado dele, colocamos um verificador pequeno que barra uma alteração quando ela quebra uma de poucas regras claras, como usar uma espera fixa ou deixar um teste marcado para rodar sozinho.

O código antigo já quebrava algumas dessas regras. Corrigir tudo antes teria atrasado as verificações, então listamos os problemas existentes e bloqueamos só os novos. A lista começou com 24 itens e depois caiu para 19.

Gosto dessa abordagem porque os problemas antigos continuam visíveis. Eles não ficam escondidos atrás de uma verificação que alguém desligou.

## O que eu faria hoje

**Quebre uma regra de propósito.** Faça isso de vez em quando e veja se a verificação realmente te barra. É a forma mais rápida de achar uma que não faz nada.

**Deixe o "desligado" visível.** Às vezes é preciso desativar uma verificação. Anote o motivo e quando ela deve voltar. Sem verificação, você sabe que precisa olhar. Com uma que sempre passa, todo mundo acha que alguém já olhou.

**Pergunte o que falha.** Antes de adicionar uma regra, pergunte o que acontece quando alguém a ignora. Se a resposta for "nada", é um conselho. Conselho é útil, mas alguém precisa revisar para que seja seguido.

Ainda não terminamos. Na última vez que olhei, as instruções antigas continuavam lá, ao lado do guia curto, e algumas regras ainda eram só palavras.

Mas eu não confio mais em uma verificação só porque ela está verde. Quero tê-la visto falhar.
