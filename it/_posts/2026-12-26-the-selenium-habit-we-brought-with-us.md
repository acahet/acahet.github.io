---
layout: post
section: blog
title: "L'abitudine di <span lang='en'>Selenium</span> che ci siamo portati dietro"
description: "Parte 2: volevamo ridisegnare la nostra suite di test, eppure abbiamo copiato una vecchia abitudine senza metterla in discussione."
series: Selenium to Playwright
part: 2
date: 2026-12-26 09:00:00 +0100
---

["Non tradurre, ridisegna"]({{ '/it/blog/dont-translate-selenium-redesign-it/' | relative_url }}) era l'idea di fondo del nostro passaggio da <span lang="en">Selenium</span> a <span lang="en">Playwright</span>. Poi abbiamo preso un'abitudine della vecchia suite e l'abbiamo copiata senza metterla in discussione.

Era una cosa piccola. Nella vecchia suite ogni test aveva il suo file di dati: i valori che scriveva nei moduli o che si aspettava di vedere a schermo. Così, nella nuova suite, ogni test ha avuto il suo file di dati.

## Sembrava ordinato

Non è stato un caso. La nostra stessa guida alla conversione diceva di farlo: prendi il vecchio file di dati, trasformalo in uno nuovo, uno per test.

Aveva molti vantaggi. Ogni test aveva un posto ovvio per i suoi dati e le cartelle erano prevedibili. Se conoscevi il test, sapevi dove trovare il suo file.

È proprio questo che rende difficile accorgersi di un'abitudine del genere. Niente era rotto. Era una cosa familiare, e sembrava ordinata.

## Poi la suite è cresciuta

A fine primo mese avevamo 43 file di test. Al quinto mese il team li aveva portati a quasi 200. Ogni nuovo test arrivava con il suo file di dati, ne avesse bisogno o no.

È lì che sono comparse le crepe. Gli stessi valori si ripetevano file dopo file. Alcuni file erano vuoti. Altri non li usava nessuno.

Avevamo costruito pensando che ogni test fosse uguale agli altri, non a ciò di cui ciascuno aveva bisogno. Ogni nuovo test lo pagava con un file in più da creare.

## I dati al posto giusto

La soluzione non è stata geniale. Tra il quarto e il quinto mese abbiamo spostato i dati dove venivano usati:

- **I valori condivisi da più test** sono finiti in pochi file, raggruppati per area di business.
- **I valori che servivano a un solo test** sono andati dentro quel test.

Sono spariti più di 180 file, la maggior parte in circa una settimana.

La regola a cui siamo arrivati sta in una riga: **non creare un file per un test finché il test non ne ha bisogno.**

## Anche la parola "<span lang="en">flaky</span>" meritava un'altra occhiata

I vecchi file non erano l'unica cosa da guardare meglio. Quando un test fallisce solo ogni tanto, è facile dire che è <span lang="en">flaky</span> e passare oltre.

Alcuni dei nostri si sono rivelati un'altra cosa. Un <span lang="en">timeout</span> era in realtà un errore del server. In un altro caso, un selettore di date era rimasto aperto nella pagina. "<span lang="en">Flaky</span>" non ci avrebbe detto nulla di utile in nessuno dei due casi.

È lo stesso errore in un posto diverso: accettare una spiegazione familiare senza verificare se è vera.

## Cosa chiederei adesso

Puoi riscrivere ogni riga di una suite di test e portarti dietro comunque il vecchio design. Il codice era nuovo. L'ipotesi che c'era dietro no.

Quindi, prima di ricreare qualcosa dalla vecchia suite, chiediti quale problema risolve in quella nuova. Se hai una buona risposta, tienilo. Se la risposta è "si è sempre fatto così", lascialo indietro.
