---
layout: post
section: blog
title: "Abbiamo insegnato all'AI le nostre regole, e il manuale è diventato troppo grande"
description: "Parte 3: cosa è successo quando abbiamo messo per iscritto le nostre regole di test per un assistente AI, e cosa valeva la pena tenere quando il lavoro è cambiato."
series: Selenium to Playwright
part: 3
date: 2026-12-26 10:00:00 +0100
---

La nostra prima <span lang="en">skill</span> per l'AI era un unico file di 164 righe. Una settimana dopo ne aveva 380.

Una <span lang="en">skill</span> è un insieme di istruzioni scritte che un assistente AI segue per un tipo di lavoro. La nostra ne aveva uno semplice: prendere un test che funzionava ma era disordinato e rimodellarlo secondo le nostre convenzioni.

## Insegnarle il nostro metodo

Un test può passare ed essere comunque difficile da leggere. Al secondo mese del nostro passaggio da <span lang="en">Selenium</span> a <span lang="en">Playwright</span> avevamo deciso come doveva essere un buon test: passaggi con nomi chiari, parti condivise riutilizzate e dettagli della pagina fuori dal test.

La <span lang="en">skill</span> metteva per iscritto quelle convenzioni. L'abbiamo usata su test veri, e quello che imparavamo tornava nel file. È anche per questo che continuava ad allungarsi.

## Dividere il manuale

Circa una settimana dopo averla creata, l'ho divisa. È diventata una pagina iniziale breve di circa 50 righe, un indice e un piccolo file per ogni argomento.

In totale era persino più lunga. Ma quello che si apriva per primo era molto più corto.

L'ho fatto per rendere le regole più facili da trovare e da mantenere. C'era anche un altro vantaggio: una pagina iniziale breve dà all'assistente meno da leggere prima di cominciare.

Era ancora una sola <span lang="en">skill</span>, solo in file più piccoli. Le <span lang="en">skill</span> separate per altri lavori sono arrivate dopo.

## Lasciare le cose semplici ai controlli semplici

Non tutte le regole hanno bisogno dell'AI. Più o meno nello stesso periodo, una persona del team ha aggiunto un controllo automatico che partiva prima di salvare una modifica nel progetto. Bloccava i test che accedevano direttamente alla pagina invece di usare il nostro codice condiviso.

Un controllo così intercetta uno schema vietato senza chiedere nulla a un'AI. Quello che non sa fare è dirti se un test è facile da seguire. Rimodellare un test richiede giudizio, ed è lì che la <span lang="en">skill</span> ha aiutato.

## Quando il lavoro è cambiato

A metà della migrazione è comparsa una nuova priorità, così il lavoro sull'AI è stato messo in pausa.

Quando il nuovo lavoro ha avuto bisogno dello stesso tipo di aiuto, ho ripreso tre delle nostre <span lang="en">skill</span>: una per fare <span lang="en">refactoring</span> dei test, una per scegliere come trovare gli elementi in una pagina e una per descrivere una modifica a chi la deve rivedere.

Così com'erano non andavano bene. Le versioni che sono durate sono quelle che abbiamo riscritto. La <span lang="en">skill</span> di <span lang="en">refactoring</span> è finita a 14 righe, con un rimando a una guida condivisa. Era la stessa idea della divisione: partire da qualcosa di breve.

Abbiamo anche usato più di un assistente AI. Una persona del team ha aggiunto un unico file di istruzioni che li leggevano tutti. Più avanti, ogni <span lang="en">skill</span> è stata scritta una volta sola, e le versioni per gli altri assistenti AI venivano generate da quella.

## Fermare gli errori prima

Col tempo i controlli si sono spostati più vicino all'assistente. Alcuni ora lo fermano prima che scriva qualcosa che viola una regola, invece di scoprire il problema dopo.

Molto più tardi ne abbiamo aggiunto uno che gli impedisce di riscrivere da zero un documento già rivisto. Sprecherebbe <span lang="en">token</span>, le unità con cui si misura l'uso dell'AI. E butterebbe via un lavoro che delle persone hanno già controllato.

## Cosa ci siamo portati dietro

Il punto di partenza erano i file. Quello che è rimasto sono le idee che c'erano dietro:

- Dai all'assistente un punto di partenza breve.
- Lascia le cose semplici ai controlli semplici.
- Metti in conto di riscrivere le regole.

Le <span lang="en">skill</span> non si trasferiscono come file. Si trasferiscono come idee che riscrivi quando il lavoro cambia.
