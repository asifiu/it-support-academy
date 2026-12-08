/* Prepositions for the Präpositionen-Sprint game (Deutsch Arcade), written for this app.
   Each item: [sentence with ___, right answer, [three wrong options], short rule in English, level].
   The wrong options are chosen so that only one answer is correct in standard German. */
window.PRAEP = [
  // Wo? (Dativ) or Wohin? (Akkusativ): two-way prepositions
  ["Der Drucker steht ___ Flur.", "im", ["ins", "in den", "auf den"], "Wo? in + Dativ. in dem = im.", "A2"],
  ["Bitte stellen Sie den Laptop ___ Tisch.", "auf den", ["auf dem", "im", "am"], "Wohin? auf + Akkusativ: auf den Tisch.", "A2"],
  ["Stecken Sie das USB-Kabel ___ Monitor.", "in den", ["im", "am", "auf dem"], "Wohin? in + Akkusativ: in den Monitor.", "A2"],
  ["Der Monitor hängt ___ Wand.", "an der", ["an die", "auf der", "in der"], "Wo? an + Dativ: an der Wand.", "A2"],
  ["Hängen Sie das Whiteboard bitte ___ Wand.", "an die", ["an der", "auf der", "in die"], "Wohin? an + Akkusativ: an die Wand.", "A2"],
  ["Die Ersatzteile liegen ___ Lager.", "im", ["ins", "in das", "zum"], "Wo? in + Dativ. in dem = im.", "A2"],
  ["Bringen Sie den defekten Laptop bitte ___ Lager.", "ins", ["im", "in dem", "auf dem"], "Wohin? in + Akkusativ. in das = ins.", "A2"],
  ["Das Handbuch liegt ___ Schreibtisch.", "auf dem", ["auf den", "ins", "an den"], "Wo? auf + Dativ: auf dem Schreibtisch.", "A2"],
  ["Legen Sie die Tastatur bitte ___ Schreibtisch.", "auf den", ["auf dem", "im", "am"], "Wohin? auf + Akkusativ: auf den Schreibtisch.", "A2"],
  ["Das WLAN-Signal ist ___ Keller sehr schwach.", "im", ["in den", "ins", "am"], "Wo? in + Dativ. in dem = im.", "A2"],
  ["Ich gehe kurz ___ Serverraum.", "in den", ["im", "in dem", "am"], "Wohin? in + Akkusativ: in den Serverraum.", "A2"],
  ["Der Serverraum ist ___ der Küche.", "neben", ["zwischen", "durch", "um"], "neben = next to. Wo? neben + Dativ.", "A2"],
  ["Der Switch steht ___ dem Router und der Firewall.", "zwischen", ["durch", "gegen", "ohne"], "zwischen = between two things. Wo? + Dativ.", "B1"],

  // Dativ prepositions: aus, bei, mit, nach, seit, von, zu
  ["Ich arbeite ___ einer IT-Firma in Hamburg.", "bei", ["zu", "nach", "aus"], "Your employer: bei + Dativ. Ich arbeite bei ...", "A2"],
  ["Ich gehe jetzt ___ Kollegin in der Buchhaltung.", "zur", ["zum", "nach", "bei der"], "Wohin (to a person)? zu + Dativ. zu der = zur.", "A2"],
  ["Kommen Sie bitte morgen ___ IT-Service im zweiten Stock.", "zum", ["zur", "nach", "beim"], "Wohin? zu + Dativ. zu dem = zum (der Service).", "A2"],
  ["Um 17 Uhr gehe ich ___ Hause.", "nach", ["zu", "bei", "im"], "nach Hause = going home (Wohin?).", "A1"],
  ["Heute arbeite ich ___ Hause, im Homeoffice.", "zu", ["nach", "bei", "in"], "zu Hause = at home (Wo?).", "A1"],
  ["Ich fahre morgen ___ Kunden nach Bremen.", "zum", ["beim", "im", "am"], "Wohin (to a person)? zu + Dativ. zu dem = zum.", "A2"],
  ["Ich bin morgen den ganzen Tag ___ Kunden.", "beim", ["zum", "im", "am"], "Wo (at a person or company)? bei + Dativ. bei dem = beim.", "A2"],
  ["Ich muss morgen früh ___ Arzt, ich komme später.", "zum", ["beim", "im", "bei"], "Wohin? zum Arzt. You are going there.", "A2"],
  ["Ich war heute Vormittag ___ Arzt.", "beim", ["zum", "im", "zu"], "Wo? beim Arzt. You were there.", "A2"],
  ["Bitte melden Sie sich ___ Ihrem neuen Passwort an.", "mit", ["bei", "von", "zu"], "mit + Dativ = with (a tool or thing).", "A2"],
  ["Ich habe eine E-Mail ___ der Personalabteilung bekommen.", "von", ["bei", "nach", "um"], "von + Dativ = from (a person or department).", "A2"],
  ["Mein Kollege kommt ___ Polen.", "aus", ["zu", "in", "bei"], "Origin: aus + country or city.", "A1"],
  ["Können Sie mir ___ dem Drucker helfen?", "bei", ["für", "an", "über"], "helfen bei + Dativ = help with a task.", "B1"],
  ["Das Problem tritt nur ___ der Anmeldung auf.", "bei", ["mit", "zu", "von"], "bei + Dativ = during / when something happens.", "B1"],
  ["Die Abteilung besteht ___ zwölf Mitarbeitern.", "aus", ["von", "mit", "bei"], "bestehen aus + Dativ = consist of.", "B1"],
  ["Ich bin ___ Ihrem Vorschlag einverstanden.", "mit", ["für", "über", "von"], "einverstanden sein mit + Dativ.", "B1"],
  ["Das hängt ___ der Lizenz ab.", "von", ["an", "mit", "bei"], "abhängen von + Dativ = depend on.", "B1"],
  ["Ich nehme ___ dem Meeting um 10 Uhr teil.", "an", ["in", "bei", "zu"], "teilnehmen an + Dativ = take part in.", "B1"],

  // Akkusativ prepositions: durch, für, gegen, ohne, um
  ["Ich habe das Passwort ___ meinen Chef zurückgesetzt.", "für", ["mit", "zu", "bei"], "für + Akkusativ: für meinen Chef.", "A2"],
  ["Ich kann das Konto nicht ___ Ihre Bestätigung entsperren.", "ohne", ["mit", "bei", "von"], "ohne + Akkusativ: ohne Ihre Bestätigung.", "A2"],
  ["Der Datenverkehr geht ___ die Firewall.", "durch", ["mit", "bei", "von"], "durch + Akkusativ = through.", "A2"],

  // Time
  ["Das Meeting beginnt ___ 9 Uhr.", "um", ["am", "im", "seit"], "Clock time: um 9 Uhr.", "A1"],
  ["Wir treffen uns ___ Mittwoch.", "am", ["im", "um", "an"], "Days: am Mittwoch. an dem = am.", "A1"],
  ["Der Rollout ist ___ März geplant.", "im", ["am", "um", "an"], "Months: im März. in dem = im.", "A1"],
  ["Die neuen Laptops kommen ___ Januar.", "im", ["am", "um", "an"], "Months: im Januar.", "A1"],
  ["Der Techniker kommt ___ Nachmittag.", "am", ["im", "um", "an"], "Parts of the day: am Morgen, am Nachmittag, am Abend (but: in der Nacht).", "A1"],
  ["Ich habe ___ Wochenende Rufbereitschaft.", "am", ["im", "um", "an"], "am Wochenende.", "A1"],
  ["Ich rufe Sie ___ zehn Minuten zurück.", "in", ["vor", "seit", "um"], "in + time = from now, in the future.", "A2"],
  ["Der Server läuft ___ Montag nicht stabil.", "seit", ["um", "im", "an"], "seit = since, the problem still continues today.", "A2"],
  ["Ich bin ___ drei Jahren nach Deutschland gekommen.", "vor", ["seit", "in", "um"], "vor + time = ago (finished, in the past).", "A2"],
  ["Ich lerne ___ einem Jahr Deutsch.", "seit", ["vor", "für", "um"], "seit + Dativ + present tense: it started and still goes on.", "A2"],
  ["Das Passwort läuft ___ 90 Tagen ab.", "nach", ["seit", "vor", "um"], "nach + Dativ = after a period of time.", "A2"],
  ["___ dem Neustart funktioniert der Drucker wieder.", "Nach", ["Um", "Für", "Bis"], "nach + Dativ = after an event.", "A2"],
  ["Bitte schicken Sie mir den Bericht ___ Freitag.", "bis", ["seit", "um", "im"], "bis = by / until (a deadline).", "A2"],
  ["Die Hotline ist ___ Montag bis Freitag erreichbar.", "von", ["seit", "um", "am"], "von ... bis ... = from ... to ...", "A2"],
  ["Ich schicke Ihnen die Anleitung ___ E-Mail.", "per", ["von", "durch", "um"], "per E-Mail, per Post = by email, by post.", "A2"],

  // Genitiv (B1): wegen, während, trotz
  ["___ des Stromausfalls ist das Rechenzentrum offline.", "Wegen", ["Mit", "Seit", "Bei"], "wegen + Genitiv = because of (written German).", "B1"],
  ["___ der Wartung ist das System nicht erreichbar.", "Während", ["Um", "Für", "Ohne"], "während + Genitiv = during.", "B1"],
  ["___ der Probleme haben wir das Projekt pünktlich abgeschlossen.", "Trotz", ["Ohne", "Mit", "Seit"], "trotz + Genitiv = despite.", "B1"],

  // Verbs and adjectives with a fixed preposition
  ["Wir müssen ___ das Firewall-Problem sprechen.", "über", ["von", "um", "mit"], "sprechen über + Akkusativ = talk about.", "B1"],
  ["Ich warte noch ___ eine Antwort vom Hersteller.", "auf", ["für", "um", "an"], "warten auf + Akkusativ (never: warten für).", "A2"],
  ["Der Kunde hat sich ___ die lange Wartezeit beschwert.", "über", ["für", "auf", "von"], "sich beschweren über + Akkusativ.", "B1"],
  ["Ich interessiere mich ___ Netzwerktechnik.", "für", ["an", "über", "auf"], "sich interessieren für + Akkusativ.", "A2"],
  ["Der Benutzer hat ___ einen Phishing-Link geklickt.", "auf", ["an", "in", "über"], "klicken auf + Akkusativ: auf einen Link, auf den Button.", "A2"],
  ["Das Antivirenprogramm schützt ___ Schadsoftware.", "vor", ["für", "von", "bei"], "schützen vor + Dativ = protect from.", "B1"],
  ["Ich habe ein bisschen Angst ___ der Präsentation.", "vor", ["für", "über", "von"], "Angst haben vor + Dativ.", "B1"],
  ["Ich freue mich schon ___ das Vorstellungsgespräch nächste Woche.", "auf", ["für", "an", "von"], "sich freuen auf = looking forward (future).", "B1"],
  ["Ich freue mich sehr ___ Ihre schnelle Hilfe.", "über", ["für", "an", "mit"], "sich freuen über = happy about something that happened.", "B1"],
  ["Ich bewerbe mich ___ die Stelle als IT-Supporter.", "um", ["an", "über", "mit"], "sich bewerben um + Akkusativ (eine Stelle).", "B1"],
  ["Bitte denken Sie ___ das Backup!", "an", ["auf", "für", "um"], "denken an + Akkusativ = remember, keep in mind.", "A2"],
  ["Ich kümmere mich ___ Ihr Ticket.", "um", ["für", "an", "über"], "sich kümmern um + Akkusativ = take care of.", "B1"],
  ["Bitte rufen Sie ___ der Nummer 0800 123 456 an.", "unter", ["mit", "zu", "in"], "unter einer Nummer anrufen / erreichbar sein.", "B1"],
  ["Ich entschuldige mich ___ die Verspätung.", "für", ["über", "um", "von"], "sich entschuldigen für + Akkusativ.", "A2"],
  ["Ich bedanke mich ___ das Gespräch.", "für", ["über", "um", "an"], "sich bedanken für + Akkusativ.", "A2"]
];
