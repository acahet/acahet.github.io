---
layout: post
section: blog
title: "Non tradurre <span lang='en'>Selenium</span>, ridisegnalo"
description: "Parte 1: perché abbiamo ridisegnato la nostra suite di test invece di copiarla, e le prime decisioni che l'hanno plasmata."
series: Selenium to Playwright
part: 1
date: 2026-12-26
---

Quando ho iniziato a spostare i nostri test da <span lang="en">Selenium</span> a <span lang="en">Playwright</span>, la vecchia suite ne contava circa 90. Il piano più ovvio era tradurli uno a uno: sostituire le chiamate a <span lang="en">Selenium</span> con quelle di <span lang="en">Playwright</span> e lasciare tutto il resto com'era.

Non volevo farlo. Cambiare strumento era l'occasione per ripensare come erano organizzati i test, come preparavano i dati e quanto bisognava sapere prima di scriverne uno utile.

Alla migrazione hanno contribuito diverse persone. Io ho costruito la maggior parte delle fondamenta, ma far crescere la suite è stato un lavoro di squadra. Ecco le decisioni prese all'inizio, e perché.

## Test che si leggono come comportamenti

Volevo che un test descrivesse quello che fa un utente, non un elenco di clic e selettori.

Per ogni funzionalità abbiamo quindi tenuto separate due cose: **dove si trovano gli elementi** nella pagina e **cosa fa l'utente** lì. Un test chiede un'azione, poi controlla il risultato. Ecco un esempio illustrativo, non codice reale del progetto:

```ts
await customerPage.do.createCustomer(customer);
await expect(customerPage.check.confirmation).toBeVisible();
```

I nomi contano poco. Conta che si possa seguire il test senza sapere come è fatta la pagina.

## Non cliccare ciò che non stai testando

Molti test hanno bisogno che qualcosa esista prima di partire, per esempio un cliente. Se lo crei ogni volta dal browser, ogni test spende la maggior parte dei suoi passaggi su qualcosa che non deve verificare.

Già alla quarta settimana potevamo creare i clienti di test tramite API. Quando il test riguarda proprio la creazione di un cliente, passiamo ancora dalle schermate. Quando serve solo come preparazione, le saltiamo e il test resta concentrato.

## Una casa sola per la preparazione condivisa

I test condividono anche molta preparazione: pagine con cui lavorare, dati di test, monitoraggio degli errori, una connessione al <span lang="en">database</span>. In <span lang="en">Playwright</span> questi elementi si chiamano <span lang="en">fixture</span>.

Abbiamo costruito ogni <span lang="en">fixture</span> come un livello a sé e le abbiamo riunite dietro un solo <span lang="en">import</span>. Un test usa quello che gli serve senza doverlo assemblare. L'obiettivo era rendere facile scrivere il test successivo, senza renderlo responsabile del <span lang="en">framework</span>.

## Mettersi d'accordo su cosa va dove

Il primo <span lang="en">commit</span> includeva già controlli automatici su cose come formattazione e nomi. Tenevano il codice in ordine, ma non potevano dirci se un test fosse ben strutturato.

Per questo serviva una risposta condivisa a una domanda semplice: quando aggiungo qualcosa, dove lo metto?

- **Un test** descrive il flusso di business, i suoi dati e il risultato atteso.
- **Un <span lang="en">Page Object</span>** sa dove sono le cose e cosa può fare un utente.
- **Il codice condiviso** contiene ciò che serve a più di un test.

Scritto così sembra ovvio. In pratica, le regole si sono accumulate nei primi due mesi, mentre capivamo come dovesse essere un buon test.

## Ristrutturare finché è piccolo

Dopo circa sei settimane ho riorganizzato l'intero <span lang="en">repository</span>. Le aree di business sono diventate il livello principale per i test della UI, e il codice condiviso ha avuto un posto tutto suo. Un'unica modifica ha toccato circa 260 file.

È stato un cambiamento pesante, e non consiglierei a cuor leggero uno spostamento di quelle dimensioni. Ma allora avevamo circa 60 file di test, e al quinto mese erano 195. Ogni nuovo test e ogni nuova persona nel progetto avrebbero reso lo stesso spostamento più difficile.

Non serve copiare la nostra struttura. La domanda utile è se una persona nuova capisce dove vanno le cose.

## Cosa è rimasto

Da allora abbiamo riutilizzato le stesse fondamenta in altri due progetti al lavoro. La migrazione mi ha anche dato l'idea per `playwright-boilerplate`, un punto di partenza <span lang="en">open source</span> per i progetti <span lang="en">Playwright</span>.

Se stai pianificando una migrazione, il mio consiglio è di guardare la vecchia suite prima di tradurla. Decidi cosa vuoi tenere, e perché. Lo strumento è la parte facile da cambiare.
