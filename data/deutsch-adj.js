/* Adjective endings for the Adjektivendungen-Duell game (Deutsch Arcade), written for this app.
   Each item: [sentence with ___, base adjective, right form, [three wrong forms], short rule in English, level].
   The wrong forms are chosen so that only one answer is correct in standard German.
   Three patterns: after der/die/das (and dieser, welcher), after ein/kein/mein/Ihr/unser, and with no article.
   After sein the adjective has no ending. */
window.ADJ_DUEL = [
  // After der, die, das (weak endings: -e or -en)
  ["Der ___ Drucker steht im Flur.", "neu", "neue", ["neuer", "neuen", "neues"], "der + Nominativ: -e. The article already shows the gender.", "A2"],
  ["Ich installiere den ___ Treiber.", "aktuell", "aktuellen", ["aktuelle", "aktueller", "aktuelles"], "den (Akkusativ, masculine): -en.", "A2"],
  ["Die ___ Tastatur funktioniert nicht.", "kabellos", "kabellose", ["kabellosen", "kabelloser", "kabelloses"], "die + Nominativ singular: -e.", "A2"],
  ["Das ___ Passwort ist zu kurz.", "alt", "alte", ["alten", "altes", "alter"], "das + Nominativ: -e.", "A2"],
  ["Ich lösche das ___ Benutzerkonto.", "alt", "alte", ["alten", "altes", "alter"], "das + Akkusativ: -e. Neuter Akkusativ looks like Nominativ.", "A2"],
  ["Wir sprechen mit dem ___ Kollegen.", "neu", "neuen", ["neue", "neuem", "neuer"], "Dativ after an article: always -en.", "A2"],
  ["Die ___ Laptops sind schon da.", "bestellt", "bestellten", ["bestellte", "bestellter", "bestelltes"], "Plural after die: -en.", "A2"],
  ["Ich arbeite mit der ___ Version.", "neu", "neuen", ["neue", "neuer", "neues"], "mit der = Dativ feminine. After an article: -en.", "A2"],
  ["Bitte öffnen Sie die ___ Datei.", "angehängt", "angehängte", ["angehängten", "angehängter", "angehängtes"], "die + Akkusativ singular: -e.", "A2"],
  ["Im ___ Monat bekommen alle Teams neue Laptops.", "nächst", "nächsten", ["nächste", "nächstem", "nächster"], "im = in dem, Dativ: -en.", "A2"],
  ["Der Fehler liegt am ___ Kabel.", "defekt", "defekten", ["defekte", "defektem", "defektes"], "am = an dem, Dativ: -en.", "A2"],
  ["Ich teste die ___ Einstellungen.", "geändert", "geänderten", ["geänderte", "geänderter", "geändertes"], "Plural after die: -en, in every case.", "A2"],
  ["Den ___ Bildschirm bringe ich ins Lager.", "kaputt", "kaputten", ["kaputte", "kaputter", "kaputtes"], "den (Akkusativ, masculine): -en.", "A2"],
  ["Dieser ___ Router ist sehr schnell.", "klein", "kleine", ["kleiner", "kleinen", "kleines"], "dieser works like der: Nominativ -e.", "B1"],
  ["Welche ___ Software brauchen Sie?", "zusätzlich", "zusätzliche", ["zusätzlichen", "zusätzlicher", "zusätzliches"], "welche (feminine) works like die: -e.", "B1"],
  ["Der Techniker kommt am ___ Montag.", "nächst", "nächsten", ["nächste", "nächster", "nächstem"], "am = an dem, Dativ: -en.", "A2"],
  ["Haben Sie die ___ Version schon installiert?", "neu", "neue", ["neuen", "neuer", "neues"], "die + Akkusativ singular: -e.", "A2"],
  ["Wegen des ___ Updates startet der PC neu.", "wichtig", "wichtigen", ["wichtige", "wichtiges", "wichtiger"], "Genitiv after an article: -en.", "B1"],
  ["Während der ___ Wartung ist das VPN offline.", "geplant", "geplanten", ["geplante", "geplanter", "geplantes"], "während + Genitiv. der here is Genitiv feminine: -en.", "B1"],

  // After ein, kein, mein, Ihr, unser (mixed endings: the adjective shows the gender when the article cannot)
  ["Ich brauche einen ___ Laptop.", "neu", "neuen", ["neuer", "neue", "neues"], "einen (Akkusativ, masculine): -en.", "A2"],
  ["Das ist ein ___ Fehler.", "bekannt", "bekannter", ["bekannte", "bekannten", "bekanntes"], "ein + masculine Nominativ: -er. ein does not show der, so the adjective does.", "A2"],
  ["Ich habe ein ___ Problem mit Outlook.", "klein", "kleines", ["kleine", "kleinen", "kleiner"], "ein + neuter: -es. The adjective shows das.", "A2"],
  ["Sie bekommen eine ___ E-Mail mit dem Link.", "automatisch", "automatische", ["automatischen", "automatischer", "automatisches"], "eine + Nominativ or Akkusativ: -e.", "A2"],
  ["Mein ___ Kollege hilft Ihnen gleich.", "neu", "neuer", ["neue", "neuen", "neues"], "mein works like ein: masculine Nominativ -er.", "A2"],
  ["Haben Sie Ihr ___ Passwort schon?", "neu", "neues", ["neue", "neuen", "neuer"], "Ihr + neuter Akkusativ: -es.", "A2"],
  ["Wir haben keine ___ Lizenzen mehr.", "frei", "freien", ["freie", "freier", "freies"], "kein- in the plural: -en.", "A2"],
  ["Ich schreibe Ihnen von einem ___ Laptop.", "privat", "privaten", ["private", "privatem", "privater"], "Dativ after ein-: -en. einem already shows the Dativ.", "A2"],
  ["Das Ticket kommt von einer ___ Kundin.", "wichtig", "wichtigen", ["wichtige", "wichtiger", "wichtigem"], "Dativ after ein-: -en.", "A2"],
  ["Ich habe keinen ___ Zugang zum Server.", "direkt", "direkten", ["direkter", "direkte", "direktes"], "keinen (Akkusativ, masculine): -en.", "A2"],
  ["Unser ___ Netzwerk ist sehr langsam.", "alt", "altes", ["alte", "alten", "alter"], "unser + neuter Nominativ: -es.", "A2"],
  ["Ihre ___ Anfrage ist angekommen.", "letzt", "letzte", ["letzten", "letzter", "letztes"], "Ihre + feminine Nominativ: -e.", "A2"],
  ["Ich suche eine ___ Stelle im IT-Support.", "fest", "feste", ["festen", "fester", "festes"], "eine + Akkusativ: -e.", "A2"],
  ["Nächste Woche bekommen wir einen ___ Server.", "zweit", "zweiten", ["zweiter", "zweite", "zweites"], "einen (Akkusativ, masculine): -en.", "A2"],
  ["Er arbeitet in einem ___ Team.", "klein", "kleinen", ["kleines", "kleinem", "kleine"], "in einem = Wo?, Dativ: -en.", "A2"],
  ["Das ist kein ___ Problem.", "groß", "großes", ["große", "großen", "großer"], "kein + neuter Nominativ: -es.", "A2"],
  ["Ich habe eine ___ Frage.", "kurz", "kurze", ["kurzen", "kurzer", "kurzes"], "eine + Akkusativ: -e.", "A1"],
  ["Ein ___ Akku hält nur noch zwei Stunden.", "alt", "alter", ["alte", "alten", "altes"], "Ein + masculine Nominativ (der Akku): -er.", "B1"],
  ["Bitte schicken Sie mir Ihren ___ Lebenslauf.", "aktuell", "aktuellen", ["aktueller", "aktuelle", "aktuelles"], "Ihren (Akkusativ, masculine): -en.", "B1"],
  ["Das ist unsere ___ Kollegin aus dem Service Desk.", "neu", "neue", ["neuen", "neuer", "neues"], "unsere + feminine Nominativ: -e.", "A2"],

  // No article (strong endings: the adjective does the article's job)
  ["Wir suchen ___ Mitarbeiterinnen und Mitarbeiter.", "erfahren", "erfahrene", ["erfahrenen", "erfahrener", "erfahrenes"], "No article, plural Akkusativ: -e.", "B1"],
  ["___ Kaffee steht in der Küche.", "frisch", "Frischer", ["Frische", "Frischen", "Frisches"], "No article, masculine Nominativ: -er (like der).", "A2"],
  ["Im Serverraum gibt es nur ___ Wasser.", "kalt", "kaltes", ["kalte", "kalten", "kalter"], "No article, neuter: -es (like das).", "A2"],
  ["Ich brauche ___ Hilfe, bitte!", "schnell", "schnelle", ["schnellen", "schneller", "schnelles"], "No article, feminine Akkusativ: -e (like die).", "A2"],
  ["Mit ___ Grüßen", "freundlich", "freundlichen", ["freundliche", "freundlicher", "freundlichem"], "No article, Dativ plural: -en. The standard end of a formal email.", "A2"],
  ["Der Kunde ist mit ___ Service zufrieden.", "gut", "gutem", ["guten", "gute", "guter"], "No article, masculine Dativ: -em (like dem).", "B1"],
  ["Die Firma arbeitet noch mit ___ Software.", "alt", "alter", ["alten", "alte", "altem"], "No article, feminine Dativ: -er (like der).", "B1"],
  ["Bei ___ Problemen rufen Sie die Hotline an.", "technisch", "technischen", ["technische", "technischer", "technischem"], "No article, Dativ plural: -en (like den).", "B1"],
  ["Ich habe ___ Erfahrung mit Windows Server.", "gut", "gute", ["guten", "guter", "gutes"], "No article, feminine Akkusativ: -e.", "A2"],
  ["Wir bieten ___ Arbeitszeiten.", "flexibel", "flexible", ["flexiblen", "flexibler", "flexibles"], "No article, plural Akkusativ: -e. flexibel drops its e: flexible.", "B1"],
  ["Ich habe ___ Kenntnisse in Linux.", "solide", "solide", ["soliden", "solider", "solides"], "No article, plural Akkusativ: -e. solide already ends in e.", "B1"],
  ["Sie spricht ___ Deutsch.", "gut", "gutes", ["gute", "guten", "guter"], "No article, neuter Akkusativ: -es (das Deutsch).", "B1"],
  ["Wir suchen eine IT-Fachkraft mit ___ Englisch.", "fließend", "fließendem", ["fließenden", "fließende", "fließender"], "No article, neuter Dativ after mit: -em.", "B1"],

  // After sein: no ending
  ["Das Passwort ist jetzt ___.", "sicher", "sicher", ["sichere", "sicheres", "sicheren"], "After sein the adjective has no ending.", "A1"],
  ["Die Verbindung ist wieder ___.", "stabil", "stabil", ["stabile", "stabilen", "stabiles"], "After sein the adjective has no ending.", "A1"],
  ["Der Drucker ist leider ___.", "kaputt", "kaputt", ["kaputte", "kaputten", "kaputtes"], "After sein the adjective has no ending.", "A1"]
];
