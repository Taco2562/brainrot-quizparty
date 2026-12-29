// Course registration, the mini game on the light blue fields: everybody sees the same list, the first one to pick the wanted course gets the last place.
// One line per course. {a|b|c} are the variants of its name, at least three, because the wrong rows in the list are the other variants.
const COURSES = [
  "Bauchtanzen für {Physiker|Chemiker|Philosophen|Informatiker}",
  "Töpfern für {Maschinenbauer|Elektrotechniker|Bauingenieure}",
  "Häkeln für {Juristen|Mediziner|Zahnmediziner}",
  "Aquagymnastik für {Wüstenforscher|Vulkanforscher|Höhlenforscher}",
  "Smalltalk für {Informatiker|Mathematiker|Türsteher}",
  "Gefühle zeigen für {Betriebswirte|Volkswirte|Landwirte}",
  "Kopfrechnen für {Mathematiker|Statistiker|Kassierer} ohne Handy",
  "Excel als {Lebensgefühl|Liebessprache|Kampfkunst}",
  "Angewandte {Skibidi-Forschung|Sigma-Forschung|Rizz-Forschung}",
  "Rizz {I: Grundlagen|II: Vertiefung|III: Nachholtermin}",
  "Sigma-Mindset {vor 5 Uhr|vor 6 Uhr|vor 7 Uhr} morgens",
  "Aura farmen in {der Mensa|der Bib|der Tram}",
  "Aura-Verlust {verstehen|vermeiden|verarbeiten}",
  "Six Seven: {Zahlentheorie|Mengenlehre|Trauerarbeit}",
  "Nur in Ohio: {Landeskunde|Wetterkunde|Überlebenskunde}",
  "Tralalero Tralala im {Original|Konjunktiv|Kirchenchor}",
  "Bombardiro Crocodilo: {Flugphysik|Flugrecht|Flugangst}",
  "Tung Tung Tung Sahur für {Schlagzeug|Blockflöte|Triangel}",
  "Ballerina Cappuccina: {Spitzentanz|Milchschaum|Standfestigkeit}",
  "Das Krokodil im {Straßenrap|Schlager|Jazz}",
  "NPC-Verhalten im {Seminar|Supermarkt|Stau}",
  "Delulu als {Strategie|Diagnose|Karriereweg}",
  "Looksmaxxing für {Erstsemester|Langzeitstudenten|Professoren}",
  "Brainrot im {Mittelalter|Barock|Kaiserreich}",
  "Roman Empire: {täglich|stündlich|minütlich} daran denken",
  "Low Taper Fade in der {Antike|Romantik|Renaissance}",
  "Bruder muss {los|leider los|jetzt echt los}: Abschiedskunde",
  "Digga als {Satzzeichen|Anrede|Weltanschauung}",
  "Es ist {Mittwoch|Montag|Donnerstag}, meine Kerle",
  "Pudding mit {Gabel|Stäbchen|Strohhalm}: Praxisseminar",
  "Wäre, wäre, {Fahrradkette|Lichterkette|Halskette}: Konjunktiv II",
  "Bielefeld: {Fakt|Fiktion|Fanfiction}?",
  "Döner-Ökonomie: {Früher 3 Euro|Früher 4 Euro|Früher 5 Euro}",
  "Mit {alles|ohne alles|extra alles} und scharf: Logikkurs",
  "Pfandflaschen als {Altersvorsorge|Kapitalanlage|Dekoration}",
  "Stoßlüften {I: Fenster auf|II: Fenster zu|III: Fenster kippen}",
  "Mülltrennung mit {Gefühl|Gewalt|Gruppenzwang}",
  "Handtuch auf der Liege: {Völkerrecht|Strafrecht|Mietrecht}",
  "Brückentage {berechnen|verteidigen|vererben}",
  "Rasenmähen am {Sonntag|Feiertag|Ruhetag}: Extremsport",
  "Passiv-aggressive Zettel {schreiben|laminieren|aufhängen}",
  "Tatort gucken für {Kriminologen|Krimimuffel|Kriminelle}",
  "Discofox auf {Beton|Glatteis|Teppich}",
  "Reiten ohne {Pferd|Sattel|Grund}",
  "Tauchen ohne {Wasser|Sauerstoff|Ehrgeiz}",
  "Schwimmen für {Nichtschwimmer|Nichtraucher|Nichtstuer}",
  "Yoga mit {Ziegen|Gänsen|Steuerberatern}",
  "Ententanz: {Theorie|Praxis|Prüfungsvorbereitung}",
  "Goldfische {dressieren|coachen|beraten}",
  "Tauben {füttern|verstehen|verklagen}",
  "Bartagamen lesen: {Mimik|Gestik|Horoskope}",
  "Einhornkunde {mit|ohne|statt} Exkursion",
  "Klatschen, wenn das Flugzeug {landet|startet|parkt}",
  "Rückwärts einparken {vor Publikum|im Traum|per Post}",
  "Schlagloch-Kunde: {Sommer|Winter|Dauer}exkursion",
  "Schienenersatzverkehr als {Metapher|Hobby|Trauma}",
  "Warten auf die {S-Bahn|Rückmeldung|Vernunft}: Blockseminar",
  "Prokrastination {(verschoben)|(schon wieder verschoben)|(fällt aus)}",
  "Ausschlafen {für Fortgeschrittene|für Anfänger|mit Zertifikat}",
  "Mensa-Archäologie: {Schnitzel|Eintopf|Auflauf} datieren",
  "WG-Küche {überleben|betreten|erforschen}",
  "Nudeln mit {Pesto|Ketchup|Nichts}: Finanzplanung",
  "Bachelorarbeit in {einer Nacht|zwei Nächten|einer Mittagspause}",
  "Gruppenarbeit {allein|heimlich|vor Gericht}",
  "Formulare {ausfüllen|umfüllen|anstarren} mit dem BAföG-Amt",
  "Faxen {machen|senden|dicke}: Behördenkommunikation",
  "Quantenphysik in {5 Minuten|Latzhosen|Reimform}",
  "Statistik mit {Bauchgefühl|Kaffeesatz|Würfeln}",
  "Matcha Latte: {Anbau|Aufbau|Abbau} von Persönlichkeit",
  "Shisha-Kohle und {Thermodynamik|Aerodynamik|Gruppendynamik}",
  "Einkaufswagen {driften|parken|zähmen}",
  "Luftgitarre {im Orchester|mit Noten|ohne Luft}",
  "Minecraft-{Architektur|Statik|Immobilienrecht}",
  "Kommentarspalten {lesen|heilen|meiden}",
  "Tiefenentspannung unter {Zeitdruck|Hochdruck|Gruppendruck}",
  "Wikinger-Schach für {Pazifisten|Pessimisten|Perfektionisten}",
].map(t => { const [, start, names, end] = t.match(/^(.*?)\{(.+)\}(.*)$/); return names.split("|").map(n => start + n + end); });
const COURSE_ROWS = 8;
// The list for one round: rows of [number, course, variant], row 0 is the wanted one. The wrong rows share its number, its name or almost both, the last two are other courses.
// used = courses that have already been wanted. rnd(n) = random whole number below n
const courseList = (used, rnd) => {
  const pick = l => l.splice(rnd(l.length), 1)[0], all = COURSES.map((_, i) => i), free = all.filter(i => !used.includes(i));
  const wanted = pick(free.length ? free : [...all]), names = COURSES[wanted].map((_, i) => i), [a, b, c] = [pick(names), pick(names), pick(names)], rest = all.filter(i => i !== wanted);
  const digits = Array.from({ length: 6 }, () => rnd(10)); while (digits[3] === digits[2]) digits[3] = rnd(10);
  const text = d => `${d.slice(0, 2).join("")}-${d.slice(2).join("")}`, taken = [text(digits)];
  const similar = () => {   // two neighbouring digits swapped or one digit changed
    for (;;) { const d = [...digits], i = 2 + rnd(3); if (rnd(2)) [d[i], d[i + 1]] = [d[i + 1], d[i]]; else d[i] = (d[i] + 1 + rnd(9)) % 10; if (!taken.includes(text(d))) { taken.push(text(d)); return text(d); } }
  };
  const other = () => { const k = pick(rest); return [similar(), k, rnd(COURSES[k].length)]; };
  return [[taken[0], wanted, a], [similar(), wanted, a], [similar(), wanted, a], [taken[0], wanted, b], [similar(), wanted, b], [similar(), wanted, c], other(), other()];
};
