---
layout: post
section: blog
title: "Il controllo che passava e non faceva niente"
description: "Parte 4: avevamo moltissime regole scritte per i nostri test. Dietro ad alcune non c'era niente."
series: Selenium to Playwright
part: 4
date: 2026-12-28 09:00:00 +0100
---

Per circa 19 settimane, uno dei nostri controlli di qualità è passato ogni volta. Non controllava niente.

So chi l'ha spento: io.

## Una luce verde senza niente dietro

Nel secondo mese del nostro passaggio da <span lang="en">Selenium</span> a <span lang="en">Playwright</span>, una persona del team ha migliorato il controllo che partiva prima di salvare ogni modifica nel progetto. Guardava solo i file che avevi toccato, quindi era veloce.

Una settimana dopo l'ho disattivato. Il passaggio girava ancora, ma dentro non c'era più niente, quindi passava sempre.

Circa sette settimane dopo l'ho riattivato, perché passava troppo codice inutilizzato. Tre settimane più tardi l'ho spento di nuovo, dentro una modifica che riguardava tutt'altro. Non ho lasciato nessuna nota sul perché.

È rimasto spento fino a quando abbiamo ricostruito i controlli al nono mese. Fino ad allora erano passate da lì circa 160 modifiche di tutto il team. Non significa 160 problemi. Significa 160 volte in cui una luce verde non ci ha detto niente.

## Le regole sono facili da scrivere

Intanto le nostre regole scritte continuavano a crescere. Il primo file di istruzioni per i nostri assistenti AI aveva circa 300 righe. Alla fine del terzo mese, tutte le indicazioni per loro arrivavano a circa 4.900.

Aggiungere una frase dà la sensazione di risolvere il problema. Ma alcune delle nostre regole erano soltanto frasi:

- Avevamo vietato una scorciatoia rischiosa di <span lang="en">TypeScript</span>, ma la regola automatica era spenta.
- Avevamo una regola sui nomi dei <span lang="en">branch</span>, ma violarla stampava solo un messaggio.
- Avevamo scritto una regola personalizzata e non l'avevamo mai collegata a niente.

Il testo cominciava anche a contraddirsi. Tre file davano tre risposte diverse su come trovare gli elementi in una pagina. Una persona doveva tirare a indovinare quale seguire, e lo stesso valeva per un assistente AI.

## Meno parole, più controlli

Al nono mese abbiamo aggiunto una breve guida condivisa di circa 30 righe. Accanto, un piccolo controllo che blocca una modifica quando viola una di poche regole chiare, come usare un'attesa fissa o lasciare un test segnato per essere eseguito da solo.

Il codice vecchio violava già alcune di quelle regole. Sistemare tutto prima avrebbe ritardato i controlli, così abbiamo elencato i problemi esistenti e bloccato solo quelli nuovi. L'elenco è partito con 24 voci ed è poi sceso a 19.

Mi piace questo approccio perché i vecchi problemi restano visibili. Non sono nascosti dietro un controllo che qualcuno ha spento.

## Cosa farei adesso

**Viola una regola di proposito.** Fallo ogni tanto, e guarda se il controllo ti ferma davvero. È il modo più rapido per scoprire quelli che non fanno niente.

**Rendi visibile lo "spento".** A volte serve disattivare un controllo. Scrivi perché, e quando dovrebbe tornare. Se il controllo non c'è, sai che devi guardare. Se ce n'è uno che passa sempre, tutti pensano che qualcuno abbia già guardato.

**Chiediti cosa fallisce.** Prima di aggiungere una regola, chiediti cosa succede quando qualcuno la ignora. Se la risposta è "niente", è un consiglio. I consigli sono utili, ma qualcuno deve controllare che vengano seguiti.

Non abbiamo finito. L'ultima volta che ho controllato, le vecchie istruzioni erano ancora lì accanto alla guida breve, e alcune regole erano ancora solo parole.

Ma non mi fido più di un controllo solo perché è verde. Voglio averlo visto fallire.
