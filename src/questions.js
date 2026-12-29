// Question catalogue. One question per line: question | correct answer | wrong | wrong | wrong
// Just add new questions as a line; the game shuffles the answers itself.
const CATEGORIES = [
{ id: "italian_brainrot", name: "Italian Brainrot", color: "#a21caf", questions: `
Was trägt Tralalero Tralala an seinen Flossen?|Blaue Sneaker|Weiße Tennissocken mit Adiletten|Schwarze Haifischnikez|Rosa Crocs
Auf wie vielen Beinen sprintet der Hai Tralalero Tralala durchs Internet?|Drei|Zwei|Vier|Acht
Aus welchen zwei Dingen besteht Bombardiro Crocodilo?|Krokodil und Bombenflugzeug|Alligator und Kampfpanzer|Kaiman und U-Boot|Eidechse und Fiat Multipla
Was hält Tung Tung Tung Sahur ständig in der Hand?|Einen Baseballschläger|Eine Bratpfanne|Ein Nudelholz|Einen Döner-Spieß
Aus welchem Material besteht der Körper von Tung Tung Tung Sahur?|Aus Holz|Aus Pizzateig|Aus Beton|Aus Leberkäse
Was bedeutet „Sahur“ im Namen Tung Tung Tung Sahur eigentlich?|Mahlzeit vor Tagesanbruch im Ramadan|Italienisch für Baseballschläger|Ein antiker römischer Fluch|Eine Kaffeesorte aus Neapel
Was passiert laut Lore, wenn man Tung Tung Tung Sahur dreimal nicht antwortet?|Er kommt zu dir nach Hause|Er verliert seinen Schläger|Er verwandelt sich in einen Baum|Er meldet dich beim Ordnungsamt
Was hat Ballerina Cappuccina statt eines normalen Kopfes?|Eine Cappuccinotasse|Eine Espressokanne|Ein Croissant|Eine Milchtüte
Mit wem ist Ballerina Cappuccina laut Brainrot-Lore verheiratet?|Cappuccino Assassino|Tralalero Tralala|Bombardiro Crocodilo|Brr Brr Patapim
Wie heißt die Schwester von Ballerina Cappuccina?|Espressona Signora|Latta Macchiata|Mokka Maria|Senseo Padina
Was ist Cappuccino Assassino hauptberuflich?|Ein Ninja-Attentäter|Ein Barista bei Starbucks|Ein Pizzabäcker|Ein Finanzberater
Welches Tier bildet die Basis für Bombombini Gusini?|Eine Gans|Ein Schwan|Eine Taube|Ein Truthahn
In welchem Verwandtschaftsverhältnis steht Bombombini Gusini zu Bombardiro Crocodilo?|Sie sind Brüder|Er ist sein Steuerberater|Sie sind Erzfeinde ohne Verwandtschaft|Er ist sein Opa
Woraus besteht der Körper von Chimpanzini Bananini?|Aus einer Banane|Aus einer Ananas|Aus einer Gurke|Aus einer Wassermelone
Aus welchen zwei Elementen besteht Lirili Larila?|Elefant und Kaktus|Nashorn und Palme|Nilpferd und Agave|Kamelskelett und Aloe Vera
Welche Superkraft besitzt der Kaktus-Elefant Lirili Larila?|Er kann die Zeit anhalten|Er spuckt flüssigen Espresso|Er macht Gegner unsichtbar|Er ruft Bombardiro per Pfeifton
Aus welchen zwei Tieren besteht Trippi Troppi klassischerweise?|Katze und Garnele|Hund und Hummer|Fuchs und Forelle|Maus und Muschel
Was bildet den Rumpf des Frosches Boneca Ambalabu?|Ein Autoreifen|Ein Bierfass|Eine Waschmaschine|Ein Kühlschrank
Welches Haushaltsgerät steckt im Körper von Frigo Camelo?|Ein Kühlschrank|Eine Mikrowelle|Ein Backofen|Ein Staubsauger
Welcher Planet bildet den Bauch der Kuh La Vaca Saturno Saturnita?|Saturn|Jupiter|Uranus|Neptun
Aus welchem Tier und welchem Objekt besteht Brr Brr Patapim?|Nasenaffe und Baum|Gorilla und Laterne|Pavian und Mülltonne|Faultier und Kühlschrank
Welches Tier ist Bobrito Bandito?|Ein Biber als Gangster|Ein Waschbär im Anzug|Ein Dachs mit Messer|Ein Hamster im Mercedes
Welches Obst steckt in Orangutini Ananasini?|Eine Ananas|Eine Orange|Eine Mango|Eine Kokosnuss
Welches Tier hockt bei Burbaloni Luliloli in einer Kokosnuss?|Ein Capybara|Ein Otter|Ein Faultier|Ein Mops
Welches Obst bildet den Körper des Krokodils Glorbo Fruttodrillo?|Eine Wassermelone|Eine Honigmelone|Eine Banane|Eine Ananas
Was ist U Din Din Din Din Dun Ma Din Din Din Dun für eine Kreatur?|Eine muskulöse Bodybuilder-Orange|Ein wütender Apfel mit Messer|Ein tanzender Kürbis|Eine Zitrone mit Kampfjet
Was für ein Wesen ist Trulimero Trulicina?|Fisch mit Katzenkopf und Menschenbeinen|Katze mit Haiflossen und Flügeln|Vogel mit Hundekopf und Rädern|Frosch mit Pferdekopf
Welches Roblox-Spiel ließ Italian Brainrot 2025 komplett eskalieren?|Steal a Brainrot|Adopt a Cappuccino|Bombardiro Tycoon|Brookhaven Italia
Welche dieser Figuren haben wir uns gerade komplett ausgedacht?|Dönerino Kebabini|Blueberrinni Octopussini|Girafa Celestre|Svinino Bombondino
Tralalero Tralala kauft im Sneaker-Laden neue Schuhe für alle seine Beine. Wie viele einzelne Sneaker braucht er?|Drei|Zwei|Vier|Sechs
Aus welchem Meerestier und welcher Beere besteht Blueberrinni Octopussini?|Krake und Blaubeere|Qualle und Brombeere|Hai und Himbeere|Hummer und Erdbeere
Welche beiden Elemente stecken in der Figur Girafa Celestre?|Giraffe und Wassermelone|Zebra und Honigmelone|Flamingo und Kiwi|Antilope und Ananas
Welches Geräusch ahmt das „Tung Tung Tung“ bei Tung Tung Tung Sahur eigentlich nach?|Trommelschläge, die zum Essen wecken|Einen Presslufthammer|Einen Specht an der Tür|Eine kaputte Waschmaschine
Welches Tier ist die Mafia-Figur Svinino Bombondino?|Ein Schwein mit Bombe|Ein Hund mit Dynamit|Eine Ratte mit Rakete|Ein Esel mit Granate
Welche beiden Dinge bilden die fliegende Brainrot-Figur Frulli Frulla?|Ein Vogel mit Fliegerbrille und eine Tasse Kaffee|Ein Pinguin und ein Milchschäumer|Eine Eule und ein Croissant|Ein Papagei und eine Espressokanne
Welches unterirdische Tier wurde bei Talpa Di Ferro mit einem Kampfroboter verschmolzen?|Ein Maulwurf|Ein Dachs|Ein Regenwurm|Ein Kaninchen
Welches Tier und welche Frucht ergeben zusammen Graipussi Medussi?|Qualle und Weintraube|Seestern und Grapefruit|Krake und Pflaume|Delfin und Kirsche
Aus welchem Raubtier und welchem Obst besteht Tigrrullini Watermellini?|Tiger und Wassermelone|Löwe und Mango|Gepard und Erdbeere|Panther und Papaya
Aus welchem Meerestier und welcher Frucht besteht Bananita Dolfinita?|Delfin und Banane|Wal und Zitrone|Robbe und Birne|Schildkröte und Ananas
Welches kleine Tier steckt bei Cocofanto Elefanto in einer Kokosnuss?|Ein Babyelefant|Ein Affe|Ein Faultier|Ein kleiner Hund
Welche beiden Dinge stecken im Namen und Körper von Il Cacto Hipopotamo?|Nilpferd und Kaktus|Nashorn und Palme|Krokodil und Agave|Bär und Tannenbaum
Welches Tier steckt in der Spionage-Figur Spijuniro Golubiro mit Trenchcoat und Kamera?|Eine Taube|Eine Krähe|Ein Adler|Eine Möwe
Was hat der Brainrot-Charakter Ta Ta Ta Ta Sahur als Körper?|Einen dampfenden Teekessel|Eine Kaffeemaschine|Einen Kochtopf|Einen Toaster
Welches Küchen-Duo bildet die Grundlage für die Figur Garamararambraramanmararaman dan Madudungdung?|Ein Salzstreuer und ein Honigglas|Pfeffermühle und Ketchupflasche|Gabel und Suppenlöffel|Senftube und Butterdose
Was verlangt das Brainrot-Skelett „Pot Hotspot“ ständig von jedem, dem es begegnet?|Einen WLAN-Hotspot|Einen Döner|Einen Kaffee|Einen Sitzplatz
Welches Tier verkleidet sich bei Bri Bri Bicus Dicus Bombicus als römischer Legionär?|Ein kleiner Vogel|Ein Kater|Ein Dackel|Ein Frosch
Welches Tier schwingt bei Chef Crabracadabra den Kochlöffel?|Eine Krabbe|Ein Hummer|Ein Oktopus|Ein Kugelfisch
Welches Musikinstrument verschmilzt bei Ecco Cavallo Virtuoso mit einem Pferd?|Ein Klavier|Eine Geige|Eine Trompete|Ein Schlagzeug
Welches japanische Gericht wird bei Pussini Sushini mit einer Katze gekreuzt?|Sushi|Ramen|Tempura|Mochi
Welche Frucht steckt im Körper des Waschbären Raccooni Watermeloni?|Eine Wassermelone|Eine Banane|Eine Orange|Eine Erdbeere
Welches Küchengerät trägt das Nashorn Rhino Toasterino auf dem Rücken?|Einen Toaster|Eine Mikrowelle|Einen Mixer|Eine Kaffeemaschine
Welche knusprige Backware bildet den Körper des Rehs Bambini Crostini?|Ein Croissant|Ein Baguette|Eine Brezel|Ein Brötchen
Aus welchem Nachtvogel und welcher grünen Frucht besteht Avocadini Guffo?|Eule und Avocado|Fledermaus und Kiwi|Rabe und Limette|Falke und Birne
Welche Wurstsorte steckt im Namen des Pinguins Salamino Penguino?|Salami|Mortadella|Leberwurst|Chorizo
Welches niedliche Trio ist die Mini-Ausgabe von Tralalero Tralala?|Los Tralaleritos|Mini Bombardiros|Die Sahur-Bande|Die Cappuccini-Kids
Welche weibliche Figur trägt im Gegensatz zu Tralalero Tralala meist pinke Sneaker und eine Schleife?|Tralalita Tralala|Ballerina Tralala|Signora Hai|Pizzalina Tralala
Womit fährt die Figur Chicleteira Bicicleteira durchs Bild?|Auf einem Fahrrad|Auf einem E-Scooter|Auf einem Einrad|In einem Fiat 500
Welche italienische Nudel ist echt und KEINE Italian-Brainrot-Figur?|Orecchiette|Bambini Crostini|Chimpanzini Bananini|Bombombini Gusini
Bei welcher Italian-Brainrot-Figur bleibt das Bier im Sommerurlaub garantiert am längsten eiskalt?|Frigo Camelo|Lirili Larila|Tung Tung Tung Sahur|Brr Brr Patapim
Welche Italian-Brainrot-Figur braucht nach einem Platten auf der Autobahn sofort den ADAC?|Boneca Ambalabu|Ballerina Cappuccina|Trippi Troppi|Orangutini Ananasini` },

{ id: "quantenphysik", name: "Quantenphysik (Devious)", color: "#0f766e", questions: `
Welche beiden Größen lassen sich laut Heisenbergs Unschärferelation nicht gleichzeitig beliebig genau bestimmen?|Ort und Impuls|Masse und Ladung|Temperatur und Volumen|Spin und elektrische Ladung
Was wollte Erwin Schrödinger mit seiner toten und lebendigen Katze ursprünglich zeigen?|Dass die Kopenhagener Deutung im Makroskopischen absurd wirkt|Dass Katzen quantenmechanisch neun Leben besitzen|Wie man radioaktiven Abfall entsorgt|Dass Beobachtung Materie erschafft
Wofür steht die Konstante h in der Formel E = h · f?|Plancksches Wirkungsquantum|Heisenbergsche Konstante|Hubble-Konstante|Harmonische Feldkonstante
Was passiert beim Doppelspaltexperiment mit Elektronen, sobald man misst, durch welchen Spalt sie fliegen?|Das Interferenzmuster verschwindet|Die Elektronen bleiben stehen|Die Elektronen werden zu Photonen|Das Interferenzmuster wird doppelt so hell
Für welche Teilchenklasse gilt das Pauli-Ausschlussprinzip?|Fermionen|Bosonen|Photonen|Gluonen
Wie verspottete Albert Einstein die Quantenverschränkung in einem Brief?|Spukhafte Fernwirkung|Kosmischer Kurzschluss|Quanten-Hokuspokus|Geisterhafte Kopplung
Welche Annahme wird durch die experimentelle Verletzung der Bellschen Ungleichung widerlegt?|Lokale verborgene Variablen|Die Konstanz der Lichtgeschwindigkeit|Der Energieerhaltungssatz|Die Existenz von Antiteilchen
Welcher Quanteneffekt ermöglicht überhaupt erst die Kernfusion im Inneren der Sonne?|Tunneleffekt|Photoelektrischer Effekt|Zeeman-Effekt|Compton-Effekt
Wofür erhielt Albert Einstein 1921 tatsächlich den Nobelpreis für Physik?|Erklärung des photoelektrischen Effekts|Allgemeine Relativitätstheorie|Die Formel E = mc²|Entdeckung der Quantenverschränkung
Was beschreibt das Betragsquadrat der Wellenfunktion ψ(x) laut Bornscher Regel?|Die Aufenthaltswahrscheinlichkeitsdichte|Die exakte Flugbahn des Teilchens|Die kinetische Energie im Vakuum|Die Ruhemasse des Elektrons
Welchen Spin besitzt ein Elektron?|1/2|0|1|2
Welchen Spin besitzt ein Photon?|1|1/2|0|3/2
Welchen Spin besitzt das Higgs-Boson als einziges bekanntes elementares Skalarteilchen?|0|1/2|1|2
Was wiesen Otto Stern und Walther Gerlach 1922 mit einem Strahl aus Silberatomen nach?|Die Richtungsquantelung des Spins|Die Existenz des Neutrons|Den radioaktiven Betazerfall|Die Beugung von Röntgenstrahlung
Was zieht beim Casimir-Effekt zwei extrem nahe, ungeladene Metallplatten im Vakuum zueinander?|Vakuumfluktuationen|Restmagnetismus|Statische Aufladung|Dunkle Energie
Wovon hängt die De-Broglie-Wellenlänge eines Teilchens direkt ab?|Von seinem Impuls|Von seiner elektrischen Ladung|Von der Umgebungstemperatur|Von seinem Kernspin
Was machen Bosonen in einem Bose-Einstein-Kondensat extrem nahe am absoluten Nullpunkt?|Sie besetzen denselben quantenmechanischen Grundzustand|Sie zerfallen vollständig in Licht|Sie stoßen sich maximal voneinander ab|Sie verlieren ihre Masse
Was besagt der Quanten-Zeno-Effekt?|Ständiges Messen unterdrückt den Übergang oder Zerfall eines Systems|Teilchen bewegen sich schneller als Licht|Zwei verschränkte Teilchen tauschen ihre Masse|Quanten altern im Schwerefeld langsamer
Aus welchen drei Physikern bestand das Trio hinter dem berühmten EPR-Paradoxon von 1935?|Einstein, Podolsky und Rosen|Einstein, Planck und Rutherford|Euler, Pauli und Röntgen|Einstein, Poincaré und Riemann
Aus welchen drei Valenzquarks besteht ein einzelnes Proton?|Zwei Up-Quarks und ein Down-Quark|Zwei Down-Quarks und ein Up-Quark|Drei Charm-Quarks|Ein Top-, ein Bottom- und ein Strange-Quark
Welches Austauschteilchen vermittelt die starke Kernkraft zwischen Quarks?|Gluon|Photon|W-Boson|Graviton
Was unterscheidet ein Qubit grundsätzlich von einem klassischen Bit?|Es kann in einer Superposition aus 0 und 1 vorliegen|Es kennt nur die Zustände 1 und 2|Es benötigt keinerlei Kühlung|Es speichert Daten dauerhaft ohne Strom
Welches weit verbreitete Verschlüsselungsverfahren könnte Peter Shors Quantenalgorithmus brechen?|RSA-Verschlüsselung|Morsecode|Caesar-Verschlüsselung|Enigma-Code
Was verbietet das No-Cloning-Theorem der Quantenmechanik?|Einen unbekannten Quantenzustand exakt zu kopieren|Zwei Photonen am selben Ort|Die Messung der Energie eines Atoms|Die Erzeugung von Antimaterie
Wer formulierte 1957 die Viele-Welten-Interpretation der Quantenmechanik?|Hugh Everett|Niels Bohr|Werner Heisenberg|Max Born
Wie entsteht laut Stephen Hawking die nach ihm benannte Strahlung an Schwarzen Löchern?|Durch Quantenfluktuationen am Ereignishorizont|Durch Reibung von einfallendem Sternenstaub|Durch Kernfusion im Zentrum des Lochs|Durch reflektierten Sonnenwind
Wie heißt das Antiteilchen des Elektrons?|Positron|Negatron|Neutrino|Antiproton
Was stellen Feynman-Diagramme in der Quantenfeldtheorie bildlich dar?|Wechselwirkungen und Streuprozesse von Elementarteilchen|Die Umlaufbahnen von Planeten|Die Elektronenschalen im Periodensystem|Die Struktur von Kristallgittern
Was beschreibt der Begriff Dekohärenz in der Quantenphysik?|Den Verlust von Quantenkohärenz durch Wechselwirkung mit der Umwelt|Das Auseinanderbrechen eines Atomkerns|Die Abkühlung auf null Kelvin|Die Verschmelzung zweier Elektronen
Was verblüfft am Delayed-Choice-Quantenradierer-Experiment?|Ob Interferenz sichtbar wird, hängt vom nachträglichen Löschen der Weg-Information ab|Der Laser löscht echte Materie aus der Vergangenheit|Die Photonen bewegen sich rückwärts durch feste Wände|Das Experiment scheitert bei Tageslicht
Warum löst rotes Licht bei vielen Metallen keine Elektronen aus, selbst wenn man die Lampe extrem hell dreht?|Die Energie einzelner Photonen ist kleiner als die Austrittsarbeit|Rotes Licht hat keine Masse|Elektronen sehen die Farbe Rot nicht|Das Metall reflektiert nur nachts
Was passiert beim Compton-Effekt mit der Wellenlänge eines Röntgenphotons, nachdem es an einem Elektron gestreut wurde?|Sie wird größer|Sie wird kleiner|Sie bleibt exakt gleich|Sie wird zu null
Wie viele Quantenzahlen braucht man, um den Zustand eines Elektrons in einem Atom vollständig zu beschreiben?|Vier|Zwei|Sechs|Acht
Wie viele Elektronen passen maximal in die dritte Elektronenschale (M-Schale, n = 3) eines Atoms?|18|8|32|10
Was bewirkt ein äußeres Magnetfeld beim Zeeman-Effekt mit den Spektrallinien eines Atoms?|Sie spalten sich in mehrere Linien auf|Sie verschwinden komplett|Sie verschieben sich alle ins Ultraviolette|Sie verschmelzen zu einer einzigen Linie
Welches physikalische Feld sorgt beim Stark-Effekt für die Aufspaltung von Spektrallinien?|Ein elektrisches Feld|Ein Gravitationsfeld|Ein Magnetfeld|Ein Schallfeld
Warum hat ein quantenmechanischer harmonischer Oszillator selbst im tiefsten Zustand noch eine Energie größer null?|Wegen der Nullpunktsenergie aus der Unschärferelation|Wegen Restwärme im Labor|Wegen der Erdanziehung|Wegen Luftreibung im Vakuum
Wie nennt man die gebundenen Elektronenpaare, die in einem klassischen Supraleiter widerstandslos fließen?|Cooper-Paare|Einstein-Paare|Fermi-Zwillinge|Planck-Duos
Was macht ein Supraleiter beim Meißner-Ochsenfeld-Effekt mit einem äußeren Magnetfeld?|Er verdrängt es aus seinem Inneren|Er verstärkt es um das Tausendfache|Er wandelt es in Wärme um|Er zieht alle Magnete der Erde an
Was wird bei der sogenannten Quantenteleportation tatsächlich von A nach B übertragen?|Der Quantenzustand eines Teilchens|Das physische Atom selbst|Elektrische Energie ohne Kabel|Ein Lichtstrahl schneller als c
Kann man mithilfe quantenverschränkter Teilchen Informationen schneller als das Licht übertragen?|Nein, das verhindert das No-Communication-Theorem|Ja, aber nur über kurze Distanzen|Ja, wenn man beide Teilchen gleichzeitig kühlt|Nur in Schwarzen Löchern
Welche beiden Teilchen entstehen bei der Paarbildung aus einem extrem energiereichen Photon nahe einem Atomkern?|Ein Elektron und ein Positron|Ein Proton und ein Neutron|Zwei Photonen und ein Gluon|Ein Quark und ein Myon
Was passiert bei der Annihilation, wenn ein Elektron direkt auf sein Antiteilchen Positron trifft?|Sie zerstrahlen vollständig zu Photonen|Sie verschmelzen zu einem Neutron|Sie bilden ein Wasserstoffatom|Sie prallen elastisch ab wie Billardkugeln
Aus welchen drei Valenzquarks besteht ein einzelnes Neutron?|Ein Up-Quark und zwei Down-Quarks|Zwei Up-Quarks und ein Down-Quark|Drei Down-Quarks|Ein Strange- und zwei Charm-Quarks
Wie nennt man zusammengesetzte Teilchen, die genau aus drei Quarks bestehen (wie Protonen und Neutronen)?|Baryonen|Mesonen|Leptonen|Bosonen
Welcher dänische Physiker stritt sich auf den Solvay-Konferenzen legendär mit Albert Einstein über die Deutung der Quantenmechanik?|Niels Bohr|Max Planck|Erwin Schrödinger|Paul Dirac
Mit welchem berühmten Satz lehnte Albert Einstein den fundamentalen Zufall in der Quantenmechanik ab?|Gott würfelt nicht|Natur macht keine Sprünge|Alles ist relativ|Messen heißt Wissen
Was soll Niels Bohr der Legende nach genervt auf Einsteins „Gott würfelt nicht“ geantwortet haben?|Hör auf, Gott vorzuschreiben, was er zu tun hat|Dann spielen wir eben Schach|Die Würfel sind gezinkt|Frag doch Schrödinger
Welches hochauflösende Mikroskop nutzt den quantenmechanischen Tunneleffekt, um einzelne Atome abzubilden?|Rastertunnelmikroskop|Lichtmikroskop|Phasenkontrastmikroskop|Sonarmikroskop
Welcher quantenphysikalische Prozess sorgt in einem Laser für gebündeltes, kohärentes Licht?|Stimulierte Emission|Kernspaltung|Betazerfall|Spontane Fusion
Welcher französische Physiker sagte 1924 voraus, dass nicht nur Licht, sondern auch Materieteilchen Welleneigenschaften haben?|Louis de Broglie|Henri Becquerel|Pierre Curie|Blaise Pascal
Welches geisterhafte Elementarteilchen wechselwirkt so extrem schwach mit Materie, dass Milliarden pro Sekunde unbemerkt durch deinen Körper sausen?|Neutrino|Myon|Tauon|Gluon
Wie nennt man das Phänomen der starken Wechselwirkung, das verhindert, dass man jemals ein einzelnes freies Quark isolieren kann?|Confinement|Dekohärenz|Superposition|Tunneleffekt
Wie viele verschiedene Quark-Sorten („Flavors“) kennt das Standardmodell der Teilchenphysik insgesamt?|Sechs|Vier|Acht|Zwölf
Welches ist das schwerste bekannte Elementarteilchen im gesamten Standardmodell?|Top-Quark|Higgs-Boson|Bottom-Quark|Z-Boson
Was beschreibt die zeitabhängige Schrödinger-Gleichung in der Quantenmechanik?|Die zeitliche Entwicklung der Wellenfunktion eines Quantensystems|Die Krümmung der Raumzeit durch Masse|Die Ausbreitung von Schall in Kristallen|Die Kraft zwischen zwei ruhenden Ladungen
Welche berühmte Idee von Richard Feynman besagt, dass ein Quantenteilchen von A nach B gewissermaßen alle möglichen Pfade gleichzeitig nutzt?|Pfadintegral-Formulierung|Kopenhagener Pfadregel|Heisenberg-Route|Dirac-Abkürzung
Wie bezeichnet man Teilchen mit halbzahligem Spin wie Elektronen, Quarks und Neutrinos?|Fermionen|Bosonen|Mesonen|Photonen
Was passiert bei der sogenannten Bose-Einstein-Statistik mit identischen Bosonen im Gegensatz zu Fermionen?|Beliebig viele dürfen denselben Quantenzustand besetzen|Sie dürfen niemals am selben Ort sein|Sie stoßen sich immer elektrisch ab|Sie existieren nur in Gasform
Welches Phänomen erklärt, warum Elektronen in einem kalten Metallblock selbst nahe null Kelvin noch enorme Bewegungsenergie besitzen?|Das Pauli-Ausschlussprinzip (Fermi-Energie)|Die thermische Brownsche Bewegung|Der photoelektrische Effekt|Die Kernbindungsenergie` },

{ id: "deutsche_klassiker", name: "Deutsche Klassiker (Post-2020)", color: "#92400e", questions: `
Welches Auto kaufte sich der Drachenlord kurz vor dem Abriss der Schanze und machte es zum Kult-Meme?|Einen blauen Ford Ranger (Ford Blu)|Einen roten Hilti-Passat|Einen silbernen Mercedes CL 500|Einen grünen Opel Corsa
In welchem Jahr wurde die legendäre Drachenschanze am Altschauerberg 8 abgerissen?|2022|2019|2024|2020
Mit welcher legendären Begrüßung startete Rainer Winkler fast jedes Video?|Meddl Leude|Servus Haider|Tachchen zusammen|Moin Meister
Was bedeutet „Etzala“ im fränkischen Drachenlord-Wortschatz?|Jetzt gerade|Egal jetzt|Auf Wiedersehen|Essen ist fertig
Welche legendäre Frage stellte der Drachenlord, während vor dem Tor Chaos herrschte?|Spielt eigentlich jemand Killing Floor?|Hat wer noch Klopapier?|Wo ist mein Ford Blu?|Ist heute Mittwoch?
Aus welcher Stadt in Sachsen-Anhalt stammt die berüchtigte Familie Ritter?|Köthen|Bitterfeld|Halle|Magdeburg
Welches Kult-Zitat brüllte Karin Ritter bei Stern TV gegen ungebetene Besucher und Nachbarn?|Raus mit die Viecher!|Ruhe im Karton!|Ab ins Heim!|Halt Stopp!
Welcher Ritter-Sohn sorgte über Jahre bei Stern TV mit seinen Ausrastern und Alkohol-Eskapaden für endloses Meme-Material?|Norman Ritter|Kevin Ritter|Pascal Ritter|Ronny Ritter
Welches Tier ist „Hope“, das im Londoner Natural History Museum berühmt von der Decke hängt?|Ein Blauwal|Ein Buckelwal|Ein Pottwal|Ein Orca
Wo wurde der berühmte Blauwal „Hope“ ursprünglich im Jahr 1891 angespült?|In Wexford (Irland)|In Hamburg|Auf Sylt|In Brighton (England)
Welches Tier verirrte sich 2026 als deutscher Medien-Wal „Timmy“ in die Ostsee?|Ein Buckelwal|Ein Blauwal|Ein Beluga|Ein Weißer Hai
Welcher Eurodance-Hit von Gigi D'Agostino wurde 2024 nach einem Skandal-Video auf Sylt zum riesigen Aufreger?|L'Amour Toujours|Bla Bla Bla|The Riddle|Another Way
In welchem Nobel-Club auf Sylt entstand das berüchtigte Gigi-D'Agostino-Skandalvideo 2024?|Pony|Sansibar|Berghain Nord|Kupferkanne
Welchen Modus rief YouTuber ApoRed laut Meme aus, um sich vor Gläubigern und dem Finanzamt zu drücken?|Den Insi-Modus|Den Ghost-Modus|Den Dubai-Modus|Den Hasen-Modus
Welches Tier nutzt ApoRed in seinen Erklärungen angeblich als taktisches Vorbild fürs Weglaufen?|Den Hasen|Den Fuchs|Das Känguru|Den Gepard
Welcher Schlagersänger behauptete 2021 auf Telegram allen Ernstes, im September seien fast alle Geimpften tot?|Michael Wendler|Jürgen Drews|Roland Kaiser|Mickie Krause
Welcher ehemalige Vegan-Koch driftete während Corona komplett in Verschwörungstheorien ab und setzte sich in die Türkei ab?|Attila Hildmann|Tim Mälzer|Frank Rosin|Steffen Henssler
Welcher deutsche Sänger heulte 2020 in einem viralen Video über angebliches „Adrenochrom“, bevor er sich Jahre später entschuldigte?|Xavier Naidoo|Herbert Grönemeyer|Mark Forster|Tim Bendzko
Welcher Tech-Milliardär steckte laut der beliebtesten Corona-Schwurbler-Theorie heimlich Mikrochips in Impfstoffe?|Bill Gates|Elon Musk|Jeff Bezos|Mark Zuckerberg
Was hamsterte ganz Deutschland im Frühjahr 2020, als ob Corona vor allem aus Durchfall bestünde?|Klopapier|Dosenravioli|Desinfektions-Gin|Fischstäbchen
Welcher ehemalige Formel-1-Fahrer nervt seit 2024 ganz Deutschland mit der Frage nach dem Autowert?|Ralf Schumacher|Michael Schumacher|Sebastian Vettel|Nico Rosberg
Welche Frage stellt Ralf Schumacher in der wohl meistgememeten deutschen Werbung der letzten Jahre?|Willst du wissen, wie viel dein Auto wert ist?|Brauchst du neue Bremsen?|Fährst du noch oder tankst du schon?|Ist dein TÜV abgelaufen?
Welche Insel wurde im Sommer 2022 dank des 9-Euro-Tickets von Punks und Touris regelrecht überrannt?|Sylt|Norderney|Rügen|Helgoland
Als was entpuppte sich die vermeintliche „Löwin von Kleinmachnow“ im Sommer 2023 sehr wahrscheinlich?|Als Wildschwein|Als ausgebüxter Golden Retriever|Als Puma aus einem Zirkus|Als verkleideter Jogger
Welches Firmenfahrzeug gilt im deutschen Internet als unangefochtener Endgegner auf der linken Autobahnspur?|Der rote Hilti-Passat|Der weiße Amazon-Sprinter|Der gelbe ADAC-Abschlepper|Der schwarze Telekom-Golf
Bei welcher deutschen Survival-Show stritten sich 2024 Stefan Hinkelmann und Joe Vogel legendär ums Feuerbohren?|7 vs. Wild|Dschungelcamp|Schlag den Star|Das Sommerhaus der Stars
Womit aßen Tausende Deutsche 2025 in Parks völlig ernsthaft ihren Pudding als viralen Trend?|Mit einer Gabel|Mit einem Zollstock|Mit Essstäbchen|Mit dem Deckel
Welches Party-Lied wurde 2022 auf Volksfesten verboten und schoss genau deshalb direkt auf Platz 1 der Charts?|Layla|Dicht im Flieger|Cordula Grün|Malle ist nur einmal im Jahr
Welches Wort des ehemaligen Bundeskanzlers Olaf Scholz wurde 2022 zum Inbegriff für 200 Milliarden Euro?|Doppel-Wumms|Mega-Bazooka|Turbo-Knete|Spar-Hammer
Womit rammte man sich laut Corona-Leugner-Mythen angeblich die Hirnschranke kaputt, obwohl es nur Watte war?|Mit dem Corona-Nasenstäbchen|Mit einer FFP2-Maske|Mit einem Impfpflaster|Mit einem 5G-Router
Wie hieß der kleine Ortsteil von Emskirchen in Mittelfranken, in dem die Drachenschanze stand?|Altschauerberg|Oberschauerberg|Drachenberg|Unteremskirchen
Welche Musikrichtung feierte der Drachenlord leidenschaftlich, woraus auch sein legendäres „Meddl“ entstand?|Heavy Metal|Techno|Schlager|Volksmusik
Wie geht das legendäre Drachenlord-Brüllzitat am Gartenzaun weiter? „Traut euch, …!“|Kommt zu mir!|Ruft die Polizei!|Bringt Bier mit!|Geht arbeiten!
Welche langjährige RTL-Sendung machte Familie Ritter aus Köthen über drei Jahrzehnte hinweg berühmt?|Stern TV|Explosiv|Spiegel TV|Punkt 12
Welcher Arzt und Politiker wurde ab 2020 durch gefühlt 900 Talkshow-Auftritte und Warnungen zum wandelnden Corona-Meme?|Karl Lauterbach|Jens Spahn|Christian Lindner|Markus Söder
Welches alltägliche Gewürz versuchte Karl Lauterbach laut einer oft gememeten Aussage komplett aus seiner Ernährung zu streichen?|Salz|Pfeffer|Zimt|Oregano
Welcher Berliner Virologe begleitete Deutschland ab 2020 im NDR-Podcast „Coronavirus-Update“ durch die Lockdowns?|Christian Drosten|Karl Lauterbach|Eckart von Hirschhausen|Hendrik Streeck
Welche Lokale sollte Angela Merkel laut einem viralen Kult-Sprachmemo von 2020 endlich wieder aufmachen?|Die Shisha-Bars|Die Baumärkte|Die Spielotheken|Die Freibäder
Unter welchem selbstverliehenen Titel macht sich das deutsche Internet seit Jahren über YouTuber ApoRed lustig?|Der Aller Echte|Der König von Dubai|Der Insi-Kaiser|Der Hasen-Boss
Welcher YouTuber zerlegte ApoRed über Jahre hinweg mit einer epischen Enthüllungs- und Entschuldigungsvideo-Reihe?|MiiMii|Rezo|Unge|Gronkh
Welcher deutsche Streamer schrie in Casino-Streams so laut „Alge!“, dass er sich selbst zum „König des Internets“ krönte?|Knossi|MontanaBlack|Trymacs|Papaplatte
Aus welcher norddeutschen Stadt stammt Twitch-Streamer MontanaBlack, wie er gefühlt in jedem zweiten Stream erwähnt?|Buxtehude|Lübeck|Bremen|Flensburg
In welcher baden-württembergischen Stadt startete 2025 der absurde Trend „Pudding mit Gabel essen“?|Karlsruhe|Freiburg|Stuttgart|Heidelberg
In welchem berühmten Londoner Museum hängt das 25 Meter lange Blauwal-Skelett „Hope“ von der Decke?|Natural History Museum|British Museum|Tate Modern|Science Museum
Welches berühmte Dinosaurier-Skelett namens „Dippy“ musste 2017 in London Platz für den Blauwal „Hope“ machen?|Ein Diplodocus|Ein T-Rex|Ein Triceratops|Ein Velociraptor
Auf welchem riesigen Münchner Volksfest wurde Gigi D'Agostinos „L'Amour Toujours“ 2024 nach dem Sylt-Skandal vorsorglich verboten?|Auf dem Oktoberfest|Auf dem Tollwood|Auf dem Starkbierfest|Auf dem Christkindlmarkt
Welcher 80er-Jahre-Kultsong wurde 2024 nach einer Online-Petition zur gefeierten Torhymne der deutschen Nationalmannschaft?|Major Tom (Völlig losgelöst)|99 Luftballons|Skandal im Sperrbezirk|Verdammt, ich lieb' dich
Welches subventionierte Bahn-Ticket von 2022 sorgte für komplett überfüllte Regionalzüge und Chaostage auf Sylt?|Das 9-Euro-Ticket|Das Deutschlandticket|Die BahnCard 50|Das Quer-durchs-Land-Ticket
Womit verwechselte Annalena Baerbock in einem berühmten Interview das Metall Kobalt?|Mit Kobolden|Mit Koalas|Mit Kohlrabi|Mit Kometen
Um wie viel Grad sollte Putin laut Annalena Baerbocks legendärem Versprecher 2023 seine Politik ändern?|Um 360 Grad|Um 180 Grad|Um 90 Grad|Um 720 Grad
Wie heißt der junge Falschparker-Jäger, der 2024 als selbsternannter „Anzeigenhauptmeister“ ganz Deutschland spaltete?|Niclas Matthei|Kevin Matthei|Lukas Matthei|Jonas Matthei
Mit welchem auffälligen Gefährt ging der „Anzeigenhauptmeister“ auf Falschparker-Jagd quer durch die Republik?|Mit einem gelben Fahrrad und Warnweste|Mit einem roten Hilti-Passat|Mit einem E-Scooter|Mit einem alten Traktor
Welcher Ministerpräsident nutzt Instagram so intensiv für Bratwurst- und Leberkäse-Fotos, dass „#Söderisst“ zum Meme wurde?|Markus Söder|Hendrik Wüst|Winfried Kretschmann|Daniel Günther
Welches grüne Gemüse wurde 2020 durch die damalige Drogenbeauftragte Daniela Ludwig zum Kult-Meme der Cannabis-Debatte?|Brokkoli|Spinat|Rosenkohl|Spargel
Welche Substanz wurde im April 2024 nach jahrelangem „Wann Bubatz legal?“-Spam in Deutschland endlich teilweise legalisiert?|Cannabis|Lachgas|Kratom|Absinth
Welche sündhaft teure Süßigkeit mit Pistaziencreme und Engelshaar sorgte Ende 2024 für absurde Schlangen vor Lindt-Läden?|Dubai-Schokolade|Tokio-Pralinen|Mailand-Truffles|Kairo-Karamell
Welcher billige Lidl-Energy-Drink mit einem Gorilla auf der Dose hat im deutschen Internet echten Kultstatus erreicht?|Kong Strong|Booster Black|Effect Classic|Flying Power
Welche berühmten „Patente“ besitzt der legendäre Kapitän zur See aus der Reeperbahn-Penny-Markt-Doku laut eigener Aussage?|Die Patente A, B, C und die 6|Den Führerschein Klasse B und C|Das Seepferdchen und Gold|Nur das Patent 187
Welcher Berliner YouTube- und Twitch-Kultspruch aus einer alten Party-Doku feierte nach 2020 ein riesiges Comeback? „Haben wir noch …?“|Pepps|Bier|Döner|WLAN
Welche TV-Sendung lieferte mit „Die Jungs von der Straße sind mir heilig“ den legendären Reeperbahn-Penny-Markt-Kult?|Spiegel TV|Galileo|ZDF Magazin Royale|WISO` },

{ id: "tiktok_brainrot", name: "TikTok Brainrot (18+)", color: "#dc2626", questions: `
Mit welcher absurd hohen Zahl an Männern in 12 Stunden sprengte Bonnie Blue Anfang 2025 das Internet?|1057|100|365|690
Wie heißt Bonnie Blue mit bürgerlichem Namen?|Tia Billinger|Bonnie Taylor|Mia Bluemchen|Chloe Summers
Was machte Bonnie Blue beruflich, bevor sie mit dem Bang-Bus- und Rekord-Content viral ging?|Sie war Recruiterin im Gesundheitswesen|Sie war Grundschullehrerin|Sie war Flugbegleiterin|Sie war Fitness-Influencerin
Von welcher Urlaubsinsel wurde Bonnie Blue Ende 2025 medienwirksam abgeschoben?|Bali|Ibiza|Mallorca|Mykonos
Auf welcher Plattform wurde Bonnie Blue 2025 trotz Riesen-Umsatz gesperrt?|OnlyFans|TikTok|Instagram|Twitch
Welche andere britische OnlyFans-Creatorin heulte nach ihrer 100-Männer-an-einem-Tag-Challenge in einer Doku viral vor der Kamera?|Lily Phillips|Lana Rhoades|Mia Khalifa|Belle Delphine
Welcher echte Regierungschef wird auf TikTok in völlig unhinged Edits ironisch „Big Yahuu“ genannt?|Benjamin Netanyahu|Joe Biden|Wladimir Putin|Recep Tayyip Erdoğan
Wie lautet der bekannte Spitzname von „Big Yahuu“ in den normalen Nachrichten?|Bibi|Bobo|Benny|Yahu
Welche völlig absurde Behauptung über Haustiere in Springfield, Ohio, machte Donald Trump 2024 im TV-Duell zum Mega-Meme?|They're eating the dogs, they're eating the cats|They're stealing the Wi-Fi|They're banning McDonald's|They're cloning the cows
Bei welcher Fast-Food-Kette schmiss „Big Daddy Trump“ im Wahlkampf 2024 in Schürze selbst Pommes in die Fritteuse?|McDonald's|Burger King|KFC|Wendy's
In welches besondere Nutzfahrzeug stieg Donald Trump im Wahlkampf 2024 in Warnweste für ein Foto-Shooting?|In einen Müllwagen|In einen Mähdrescher|In einen Schulbus|In einen Gabelstapler
Wie hieß Jeffrey Epsteins berüchtigte Privatinsel in der Karibik?|Little Saint James|Big Saint Thomas|Paradise Cay|Skull Island
Welchen zynischen Spitznamen trug Jeffrey Epsteins privates Flugzeug in der Presse?|Lolita Express|Air Force Epstein|Island Hopper|Sky Lounge One
Welcher Vier-Wörter-Spruch über Jeffrey Epsteins Tod 2019 wurde zu einem der langlebigsten Internet-Memes überhaupt?|Epstein didn't kill himself|Epstein took the secret|Epstein is on Bali|Epstein lost the logs
Welcher weltberühmte Physiker tauchte in völlig absurden TikTok-Memes über Epsteins Insel an einer kleinen Mathe-Tafel auf?|Stephen Hawking|Albert Einstein|Neil deGrasse Tyson|Nikola Tesla
Was tun Deepfake-KI-Versionen von Trump, Obama und Biden in den legendären TikTok-Videos am liebsten gemeinsam?|Minecraft oder Call of Duty zocken und Tier-Lists streiten|Zusammen im Bundestag debattieren|Kochen bei Gordon Ramsay|Sich beim Schach anschreien
Was macht der KI-Deepfake-Joe-Biden in den Gaming-Videos fast immer, während Trump und Obama streiten?|Er vergisst, wo er ist, oder redet über Eiscreme|Er baut einen perfekten Redstone-Computer|Er rappt auf Französisch|Er gewinnt immer sofort
Was klaut KI-Trump dem KI-Obama in den Minecraft-Deepfakes ständig aus der Truhe?|Seine Diamanten|Sein Brot|Seine Fackeln|Seine Schuhe
Welcher Artikel wurde 2024 bei Razzien gegen Rap-Mogul P. Diddy zu Hunderten beschlagnahmt und sofort zum Dark-Humor-Meme?|Babyöl|Gummibärchen|Klopapier|Red Bull
Wie hießen die berüchtigten, tagelangen Partys aus der Anklageschrift gegen P. Diddy?|Freak-Offs|Oil-Fests|Diddy-Nights|White-Saturdays
Welchen legendären Spruch rief Haliey Welch 2024 besoffen in ein Straßen-Mikrofon und wurde über Nacht weltberühmt?|Hawk Tuah|Skibidi Bop|Rawdog it|Send it bro
Wie verzockte das Hawk-Tuah-Girl kurz nach ihrem Hype das Vertrauen ihrer Fans?|Mit einem abgestürzten Meme-Coin ($HAWK)|Mit einem gefälschten Energy-Drink|Mit einem geplatzten Boxkampf|Mit einer Steuerflucht nach Ohio
Welche Zeile aus Kendrick Lamars Disstrack „Not Like Us“ gegen Drake brüllten 2024 ganze Stadien mit?|Tryna strike a chord and it's probably A-Minor|You're certified mid, boy|Back to Toronto, bro|Check the flight logs now
Wer erschuf laut völlig durchgedrehter TikTok-Brainrot-Lore mit einem riesigen Schädel auf der Insel Patmos alle weißen Menschen?|Yakub|Agartha|Hyperborea|Skibidi
Welches sagenhafte unterirdische Reich taucht 2025/2026 ständig in absurden „White Monster“-TikTok-Edits auf?|Agartha|Atlantis|Bielefeld|Narnia
Was tut man beim „Rawdogging“ auf einem Langstreckenflug?|Stundenlang ohne Film, Musik oder Buch einfach geradeaus starren|Ohne Ticket an Bord schleichen|Nur rohes Fleisch essen|Im Gang Liegestütze machen
Welcher Haarschnitt von Streamer Ninja gilt laut unsterblichem TikTok-Meme noch immer als „massive“?|Der Low Taper Fade|Der Edgar Cut|Der Vokuhila|Der Buzzcut
Aus welchem Song von Rapper Skrilla stammt der virale „6-7“-Brainrot?|Doot Doot|Six Seven Gang|Philly Bounce|Skrrt Six
Welche absurde „Looksmaxxing“-Technik behauptet, man bekäme eine schärfere Kieferlinie, wenn man sich leicht mit dem Hammer ins Gesicht klopft?|Bonesmashing|Jaw-Boxing|Face-Tuning|Chin-Grinding
In welcher Fast-Food-Filiale wurde der mutmaßliche CEO-Schütze Luigi Mangione Ende 2024 erkannt und festgenommen?|Bei McDonald's|Bei Subway|Bei Taco Bell|Bei Wendy's
Welches auffällig beklebte Fahrzeug nutzte Bonnie Blue 2025 für ihre berüchtigte Tour durch Großbritannien?|Den „Bang Bus“|Einen rosa Hummer|Einen alten Doppeldecker|Einen Eiswagen
Welche Zielgruppe lud Bonnie Blue vor ihrem großen Rekord-Hype vor allem für ihre kontroversen Videos ein?|Gerade 18 gewordene College-Studenten|Rentner auf Kreuzfahrt|Profifußballer|Steuerberater
Welcher ironische Spitzname für Donald Trump geisterte 2024 und 2025 durch zahllose TikTok-Edits?|Big Daddy Trump|Uncle Donny|Orange Boss 45|Grandpa Deal
Welcher Disco-Klassiker der Village People läuft fast immer bei Donald Trumps ikonischem „Doppel-Faust“-Wahlkampftanz?|Y.M.C.A.|Stayin' Alive|Dancing Queen|Rasputin
Welches historische Foto von Donald Trump aus dem August 2023 in Georgia landete blitzschnell auf Millionen T-Shirts und Memes?|Sein grimmiger Polizei-Mugshot|Sein Foto beim Golfen|Sein Bild im weißen Anzug|Sein Selfie am Flughafen
Welches englische Wort zieht Donald Trump in unzähligen TikTok-Soundbites extrem lang, wenn etwas angeblich gigantisch ist?|Huge (Yuge)|Massive|Crazy|Super
Welcher Ex-Präsident übernimmt in den AI-Presidents-Minecraft-Videos meistens die Rolle des genervten Schlichters?|Barack Obama|George W. Bush|Bill Clinton|Jimmy Carter
Welcher US-Präsident wird in den AI-Presidents-Gaming-Videos ständig dafür gegrillt, dass er einschläft oder die Steuerung vergisst?|Joe Biden|Barack Obama|Donald Trump|Bill Clinton
Worüber streiten die KI-Deepfakes von Trump, Obama und Biden auf TikTok neben Minecraft noch besonders oft?|Über Tier-Lists zu Fast Food, Spielen oder Filmen|Über deutsche Autobahnregeln|Über Strickmuster|Über Gartenarbeit
Welches auffällige Gebäude mit blau-weißen Streifen stand auf Jeffrey Epsteins Privatinsel und landete in unzähligen TikTok-Clips?|Der mysteriöse kleine Tempel|Ein goldener Leuchtturm|Ein Riesenrad|Ein gläserner Hangar
Welches Dokument rund um Jeffrey Epstein sorgt bei jeder neuen Veröffentlichung für Memes über komplett geschwärzte Seiten?|Die Gerichtsakten und Fluglisten|Seine Einkaufsliste|Sein Mietvertrag|Sein Führerschein
Welche Musikrichtung mit extrem verzerrtem Bass läuft in unhinged „Big Yahuu“- und Sigma-TikTok-Edits fast immer im Hintergrund?|Phonk|Schlager|Klassischer Walzer|Bossa Nova
Welcher Energy-Drink in weißer Dose gilt auf TikTok als Pflichtgetränk für absurde „Agartha“- und Gym-Brainrot-Edits?|Monster Energy Zero Ultra (White Monster)|Red Bull Apricot|Rockstar Original|Kong Strong Zero
Welcher 80er-Hit von Men at Work läuft in zahllosen absurden „Agartha“-TikTok-Edits im Hintergrund?|Down Under|Take On Me|Africa|Sweet Dreams
Welcher Tech-Milliardär sprang 2024 auf einer Trump-Wahlkampfbühne so ungeschickt hoch, dass er zum „X-Jump“-Meme wurde?|Elon Musk|Mark Zuckerberg|Jeff Bezos|Tim Cook
Welche Handbewegung gehört absolut zwingend zum viralen „6-7“-TikTok-Trend?|Beide Handflächen nach oben und abwechselnd auf und ab wippen|Daumen runter und pfeifen|Mit den Fingern ein Herz formen|Dreimal in die Hände klatschen
Wie heißt das gruselig-niedliche Plüsch-Monster mit neun spitzen Zähnen, das 2025 an jeder zweiten Tasche auf TikTok baumelte?|Labubu|Furby|Monchhichi|Gremlin
Wie nennt TikTok eine offensichtlich billige Fälschung der beliebten Labubu-Figuren?|Lafufu|Fakebubu|Lululu|Temububu
Wie nennt man auf TikTok das absichtliche Posten von dummen Behauptungen, nur damit Leute wütend kommentieren?|Ragebait|Clickbait|Shadowban|Gaslighting
Was versucht jemand beim sogenannten „Aura Farming“ auf TikTok zu sammeln?|Maximale Coolness ohne sichtbare Mühe|Virtuelle Kartoffeln|Kryptowährung|Kostenlose Gutscheine
Was bedeutet der kurze TikTok-Satz „I'm cooked“?|Ich bin komplett geliefert|Ich habe gerade gekocht|Ich bin total entspannt|Ich habe Sonnenbrand
Was passiert, wenn jemand auf TikTok einen „Crashout“ hat?|Die Person rastet komplett aus|Das WLAN fällt aus|Man schläft vor dem Handy ein|Der Account wird verifiziert
Welcher gezeichnete Hund in Pulli, Jeans und mit Händen in den Taschen ging Ende 2024 als entspanntester Typ überhaupt viral?|Chill Guy|Sad Doge|Sigma Pug|Cool Beagle
Welcher Streamer aus dem Umfeld von Kai Cenat machte die „Fanum Tax“ fürs Essen-Klauen bei Freunden weltberühmt?|Fanum|IShowSpeed|MrBeast|xQc
Welcher völlig überdrehte US-Streamer bellt vor der Kamera herum, macht überall Backflips und vergöttert Cristiano Ronaldo?|IShowSpeed|Kai Cenat|Adin Ross|CaseOh
Welches glitschige kleine Zwergflusspferd aus Thailand übernahm Ende 2024 die gesamte TikTok-For-You-Page?|Moo Deng|Pesto|Capy|Harambe
Welches bunte Handy-Spiel läuft bei langen TikTok-Stories fast immer in der unteren Bildschirmhälfte, damit niemand wegwischt?|Subway Surfers|Candy Crush|Chess.com|Solitär
Wofür steht die ultrakurze TikTok-Abkürzung „pmo“ in Kommentaren wie „ts pmo“?|Pisses me off|Please message once|Put me on|Party mode on
Welches absurde „Mewing“-Verhalten zeigen Schüler im Meme, sobald der Lehrer sie im Unterricht etwas fragt?|Finger auf die Lippen legen und die Kieferlinie nachzeichnen|Laut wie eine Katze miauen|Die Augen schließen und summen|Sofort auf den Tisch springen
Welcher schwergewichtige Twitch-Streamer ist berühmt dafür, dass sein Chat ihn pausenlos mit absurden „1x1-Lego-Stein“-Witzen aufzieht?|CaseOh|xQc|Ninja|Tfue` },

{ id: "deutschrap", name: "Deutschrap & CL500", color: "#4d5b1f", questions: `
Welche Automarke und welches Modell besingt Gzuz in einem seiner bekanntesten Solo-Hits von 2015?|Mercedes-Benz CL 500|BMW M5|Audi RS6|Porsche Panamera
Wofür steht der Künstlername „Gzuz“ laut dem Rapper selbst?|Ghetto-Zeug unzensiert|Ganz zart und zahm|Gangster ziehen um, zack|Geld zählt und zündet
Welches unschuldige Tier ohrfeigte Gzuz 2018 vor laufender Kamera und kassierte dafür eine saftige Strafe?|Einen Schwan|Eine Möwe|Einen Dackel|Eine Ente
Aus welcher deutschen Stadt stammt die 187 Strassenbande?|Hamburg|Berlin|Frankfurt|Köln
Mit welchem österreichischen Rapper nahm Bonez MC die legendäre „Palmen aus Plastik“-Reihe auf?|RAF Camora|Money Boy|Yung Hurn|Camo & Krooked
Wie viel PS besingen Bonez MC und RAF Camora in ihrem wohl größten Hit?|500 PS|388 PS|600 PS|1000 PS
Welches japanische Auto besang Bonez MC 2018 auf dem „Palmen aus Plastik 2“-Album?|Honda Civic|Toyota Supra|Nissan Skyline|Mazda MX-5
Welcher Rapper fragte 2012 die gesamte Republik, ob Chabos wissen, wer der Babo ist?|Haftbefehl|Gzuz|Bushido|Xatar
Aus welcher hessischen Stadt direkt neben Frankfurt kommt Haftbefehl?|Offenbach am Main|Wiesbaden|Darmstadt|Hanau
In welchem italienischen Supersportwagen prahlt Hafti Abi in seinen ikonischen Lines und Videos gern herum?|Lamborghini|Ferrari|Maserati|Alfa Romeo
Wie heißt Haftbefehls eigenes Plattenlabel?|Azzlackz|Alles oder Nix|Ersguterjunge|Banger Musik
Welche zweistellige Vorwahl trägt einer von Haftbefehls härtesten Klassikern als Titel?|069|030|040|089
Welcher Rapper löste im Ritz-Carlton eine Krise aus, weil alles voll mit „einfach Orangensaft“ war?|Money Boy|Sido|Fler|Capital Bra
In welcher Talkshow lieferte Money Boy das legendäre „Frag nicht, was für Saft“-Interview ab?|Joiz TV|TV total|ZDF Fernsehgarten|Markus Lanz
Aus welchem Land stammt der „Boy“, also Money Boy?|Österreich|Schweiz|Deutschland|Liechtenstein
Welcher Berliner Rapper ist das laufende Meme dafür, angeblich absolut alles im Deutschrap „erfunden“ zu haben?|Fler|Bushido|Sido|Kool Savas
Welches Gemüse taucht in Deutschrap-Beefs rund um Fler seit Jahren als fieser Insider-Witz auf?|Eine Karotte|Eine Gurke|Ein Lauch|Ein Rettich
Welcher Bonner Rapper ist berühmt für seinen Adlib „Nuttööö“ und extrem ironische Boom-Bap-Texte?|SSIO|Xatar|Eko Fresh|Kool Savas
Wie heißt das legendäre 2016er-Album von SSIO, das auf eine knappe Gras-Abwiegung anspielt?|0,9|0,5|1,87|4,20
Welches tiefgekühlte Fertiggericht brachte Capital Bra unter dem Namen „Gangstarella“ in die Supermärkte?|Pizza|Lasagne|Pommes|Dönerbox
Welchen Modern-Talking-Hit verwandelte Capital Bra 2019 in einen Nummer-1-Rap-Song?|Cherry Lady|Brother Louie|Cheri Cheri Lady 2|You're My Heart
Welches skandalträchtige Kollabo-Album von Kollegah und Farid Bang sorgte 2018 für die Abschaffung des Musikpreises Echo?|Jung, Brutal, Gutaussehend 3|King & Banger|Alpha & Omega|Boss-Modus
In welches Land wanderte Bushido nach dem großen Prozess gegen Arafat Abou-Chaker mit seiner Familie aus?|Dubai (VAE)|Schweiz|USA|Mallorca
Wie heißt Bushidos legendäres Debütalbum aus dem Jahr 2003?|Vom Bordstein bis zur Skyline|Sonny Black|Electro Ghetto|Carlo Cokxxx Nutten
Welches zweirädrige Fahrzeug machte Apache 207 im Jahr 2019 über Nacht zum Superstar?|Einen Roller|Ein Mofa|Eine Vespa|Einen E-Scooter
Welches Kaugummi steht im Titel eines der größten Hits von Pashanim?|Airwaves|Hubba Bubba|Wrigley's Spearmint|Center Shock
Welche beiden 187-Mitglieder brachten gemeinsam die „Obststand“-Alben raus?|LX und Maxwell|Gzuz und Bonez MC|Sa4 und Maxwell|LX und RAF Camora
Mit welchem norddeutschen Komiker landete Ski Aggu 2023 den Riesenhit „Friesenjung“?|Otto Waalkes|Helge Schneider|Dieter Hallervorden|Mario Barth
Wie hieß der 2025 verstorbene „Alles oder Nix“-Gründer und legendäre Goldraub-Rapper aus Bonn?|Xatar|SSIO|Celo|Abdi
Was trug Sido in den Anfangsjahren seiner Karriere als Markenzeichen im Gesicht?|Eine silberne Totenkopf-Maske|Eine Panda-Maske|Eine Skibrille|Eine rote Sturmhaube
Auf welchem Solo-Album von Gzuz aus dem Jahr 2015 erschien der Kult-Hit „CL500“?|Ebbe & Flut|Wolke 7|Große Freiheit|High & hungrig
Welcher berühmte Hamburger Stadtteil rund um die Reeperbahn ist das Wohnzimmer der 187 Strassenbande?|St. Pauli|Blankenese|Eppendorf|Wandsbek
Wofür steht die Zahl „187“ im Namen der 187 Strassenbande ursprünglich?|Kalifornischer Polizeicode für Mord|Die Postleitzahl von Hamburg|Die Hausnummer ihres ersten Studios|Die PS-Zahl ihres ersten Mercedes
Wie viele Rapper bildeten in der erfolgreichsten Hochzeit den harten Kern der 187 Strassenbande?|Fünf (Bonez, Gzuz, Maxwell, LX, Sa4)|Zwei|Acht|Zwölf
Welches rauchbare Produkt der 187 Strassenbande steht gefühlt an jeder zweiten deutschen Tankstelle?|Shisha-Tabak und Einweg-Vapes|Kubanische Zigarren|Pfeifentabak|Kräuterzigaretten
Welcher Song von Bonez MC, RAF Camora und Maxwell holte 2016 als erster Deutschrap-Track Diamant für über eine Million Verkäufe?|Ohne mein Team|500 PS|Palmen aus Plastik|Mörder
Welche bekannte Großstadt teilt sich mit Offenbach die Vorwahl aus Haftbefehls Klassiker „069“?|Frankfurt am Main|München|Köln|Stuttgart
Wie heißt Haftbefehls jüngerer Bruder, der ebenfalls als erfolgreicher Deutschrapper unterwegs ist?|Capo|Celo|Abdi|Soufian
Welches Wort aus Haftbefehls wohl größtem Hit wurde 2013 zum offiziellen deutschen Jugendwort des Jahres gewählt?|Babo|Chabo|Azzlack|Brudi
Wie hieß das gefeierte 2016er-Kollabo-Album von Haftbefehl und Xatar unter dem Namen „Coup“?|Der Holland Job|Der Offenbach Job|Der Gold Job|Der Frankfurt Job
Mit welchem Cover eines Soulja-Boy-Songs startete Money Boy 2010 seine unvergleichliche Internet-Karriere?|Dreh den Swag auf|Einfach Orangensaft|Choices|Monte Carlo
Welche legendäre Rap-Crew mit Mitgliedern wie Hustensaft Jüngling gründete Money Boy?|Glo Up Dinero Gang|187 Strassenbande|KMN Gang|BHZ
Welchen echten Uni-Abschluss hat Money Boy (Sebastian Meisinger) in Wien tatsächlich in der Tasche?|Magister in Publizistik- und Kommunikationswissenschaft|Doktor in Kernphysik|Bachelor in Maschinenbau|Staatsexamen in Jura
Welcher genervte Kult-Satz von Fler wurde zum Dauer-Meme, wenn jemand seine Musik oder seine Logik nicht versteht?|„Du peilst den Film nicht!“|„Frag nicht, was für Saft!“|„Ich bin der Babo!“|„Alles nur Spaß!“
Welche skurrile Subgenre-Bezeichnung prägte Kollegah über Jahre mit seinen „Zuhältertapes“?|Zuhälterrap|Schlager-Rap|Gartenrap|Techno-Rap
Welcher Düsseldorfer Rapper und Banger-Musik-Chef ist berühmt für seine brachiale Lache und jahrelange Disses gegen halb Deutschrap?|Farid Bang|Summer Cem|KC Rebell|Eko Fresh
Welches Berliner Rap-Trio ist für rabenschwarze Satire und den Hit „Hurra die Welt geht unter“ legendär?|K.I.Z|Die Atzen|Fettes Brot|257ers
Welches völlig ironische Frankfurter Rap-Duo besingt konsequent Wicküler-Bier und „3 Uhr nachts“?|Mehnersmoos|Celo & Abdi|SXTN|Genetikk
Welcher Rapper versteckte sein Gesicht jahrelang hinter einer Panda-Maske und erfand den Begriff „Raop“?|Cro|Sido|Alligatoah|Marteria
Welches kultige weibliche Rap-Duo (Juju und Nura) sorgte mit „Von Party zu Party“ für Festival-Abriss, bevor sie sich trennten?|SXTN|Tic Tac Toe|BHZ|257ers
Welches Meer besingt Pashanim in seinem riesigen Nummer-1-Sommerhit aus dem Jahr 2024?|Das Mittelmeer|Die Nordsee|Die Ostsee|Das Schwarze Meer
Mit welcher deutschen Rock-Ikone landete Apache 207 im Jahr 2023 den historischen Rekord-Hit „Komet“?|Udo Lindenberg|Herbert Grönemeyer|Peter Maffay|Grönemeyer und Westernhagen
Welcher Berliner Rapper trägt selbst im Hochsommer eine Skibrille und rappt am liebsten auf schnelle Techno-Beats?|Ski Aggu|Luciano|Ufo361|Pashanim
Welches süße Kult-Getränk brachte Capital Bra neben seiner Tiefkühlpizza unter eigenem Namen in die Supermärkte?|BraTee (Eistee)|BraCola|BraEnergy|BraLimo
Welcher Berliner Rapper prägte mit tiefen Adlibs wie „Loco“ den deutschen UK-Drill-Sound?|Luciano|Trettmann|Bausa|Kontra K
Welches legendäre Berliner Plattenlabel von Sido, Bushido, Fler und B-Tight veränderte in den 2000ern den Deutschrap für immer?|Aggro Berlin|Four Music|Chimperator|Selfmade Records
Welche Dresdner Rap-Crew trägt schlicht ihre eigene Postleitzahl als Bandnamen?|01099|187|069|102 Boyz
Welche Rap-Gruppe aus Essen landete 2016 mit den völlig absurden Party-Songs „Holz“ und „Holland“ riesige Hits?|257ers|Deichkind|Antilopen Gang|Beginner
Welcher Bonner Rapper machte 2013 mit dem Album „BB.U.M.SS.N.“ auf sich aufmerksam, bevor „0,9“ einschlug?|SSIO|Xatar|Eko Fresh|Kool Savas
Welcher Hamburger Rapper besang schon 2008 mit „Haus am See“ und „Alles neu“ das Berliner Stadtleben, bevor er 2023 mit „Zukunft Pink“ zurückkam?|Peter Fox|Marteria|Sido|Jan Delay` },

{ id: "talahoon", name: "Talahoon-Lore", color: "#b45309", questions: `
Welches Gefährt fungiert in der Talahoon-Lore als offizieller Truppentransporter für mindestens drei Personen gleichzeitig?|Ein Leih-E-Scooter|Ein Lastenfahrrad|Ein Opel Corsa B|Ein Bobbycar
Welche Kampf-Animation führt ein Talahoon in der Fußgängerzone aus, auch wenn weit und breit kein Gegner da ist?|Schattenboxen mit High-Kick|Capoeira-Handstand|Sumo-Stampfen|Fecht-Ausfallschritt
Wo liegt laut Meme-Statistik die absolut höchste Talahoon-Spawn-Rate in jeder deutschen Stadt?|Am Hauptbahnhof und im Einkaufszentrum|In der Stadtbibliothek|Im Naturkundemuseum|Auf dem Wochenmarkt um 7 Uhr
Welches Accessoire darf über der Brust niemals fehlen, egal wie leer es ist?|Eine (Fake) Gucci- oder LV-Umhängetasche|Ein Eastpak-Rucksack|Eine Aktentasche aus Leder|Ein Jutebeutel vom Bio-Markt
Welcher Nike-Schuh ist das unangefochtene Standard-Schuhwerk der Talahoon-Klasse?|Nike Air Max Plus (TN / Haifischnikez)|Birkenstock Arizona|New Balance 530|Vans Old Skool
Welche Winterjacke wird aus Gründen der Ehre auch noch bei 24 Grad im Schatten getragen?|Wellensteyn oder glänzende Daunenjacke|Eine gelbe Regenjacke|Ein Trenchcoat|Eine Strickjacke von Oma
Was bedeutet die Friseur-Anweisung „Seiten auf Kontostand“?|Seiten auf 0 Millimeter rasiert|Seiten auf 50 Millimeter|Nur Spitzen schneiden|Irokesenschnitt
Welche Aktivität gilt in der winterlichen Talahoon-Meme-Lore als saisonales Top-Hobby?|Platzverweis auf dem Weihnachtsmarkt kassieren|Plätzchen backen mit Oma|Schlittschuhlaufen im Paarlauf|Glühwein-Sommelier werden
Welcher Beschwörungszauber wird gewirkt, sobald ein 1-gegen-1 droht, schiefzugehen?|„Warte, ich ruf meine Kusengs an!“|„Lass mal drüber reden!“|„Ich hol meinen Anwalt!“|„Ruf die Polizei!“
Aus welcher Sprache stammt der Begriff „Talahon“ ursprünglich und was heißt er wörtlich?|Arabisch für „Komm her“|Türkisch für „Lauf weg“|Griechisch für „Schattenboxer“|Italienisch für „Bauchtasche“
Welcher Rapper lieferte 2024 mit dem Song „Ta3al Lahon“ ungewollt die Hymne für den Trend?|Hassan|Gzuz|Apache 207|Capital Bra
Welcher organische „Loot“ markiert zuverlässig jede Sitzbank, auf der gerade Talahoons gespawnt sind?|Hunderte Sonnenblumenkern-Schalen|Apfelkerne|Kürbiskerne|Pistazienschalen
Wie wird im öffentlichen Nahverkehr standesgemäß Musik gehört?|Über Handy-Lautsprecher oder JBL-Box auf 100 Prozent|Mit Noise-Cancelling-Kopfhörern|Gar nicht, man liest Zeitung|Über ein Kofferradio
Welcher Duft kündigt eine Talahoon-Gruppe bereits 50 Meter gegen den Wind an?|Süße Einweg-Vape gemischt mit viel zu viel Dior Sauvage|Frisch gemähter Rasen|Lavendelöl|Motoröl und Pfeifentabak
Welcher Spruch folgt reflexartig, wenn der Blickkontakt länger als 0,4 Sekunden dauert?|„Was guckst du, hast du Problem?“|„Schönen guten Abend!“|„Kennen wir uns aus der Schule?“|„Entschuldigung, wie spät ist es?“
Was ist laut Lore der gesamte Inhalt einer durchschnittlichen Talahoon-Bauchtasche?|Eine Vape, ein Handy und 2,30 Euro Kleingeld|Ein Erste-Hilfe-Set|Ein Taschenbuch von Kant|Ersatzsocken und Regenschirm
Welches Tier gab dem legendären Sneaker „Haifischnikez“ seinen deutschen Spitznamen?|Der Hai|Der Delfin|Der Schwertwal|Der Karpfen
Wie sitzt man in der Fußgängerzone korrekt auf einer öffentlichen Parkbank?|Füße auf der Sitzfläche, Arsch auf der Rückenlehne|Gerade mit überkreuzten Beinen|Im Schneidersitz auf dem Boden|Gar nicht, man steht im Kreis
Welches Auto löst den E-Scooter ab, sobald einer aus der Gruppe 18 wird und sechs Cousins zusammenlegen?|Ein geleaster Mercedes AMG|Ein gebrauchter Skoda Octavia|Ein elektrischer Renault Zoe|Ein VW Caddy
Welches Getränk dient als Standard-Heiltrank am Bahnhofskiosk?|Red Bull, Kong Strong oder Pfirsich-Eistee|Stilles Mineralwasser|Kamillentee|Tomatensaft
Was bedeutet „Wallah, auf alles“ in einem durchschnittlichen Gespräch auf dem Schulhof?|„Ich schwöre (es ist zu 90 % gelogen)“|„Ich zahle die nächste Runde“|„Ich stimme dir rechtlich zu“|„Das steht so im Grundgesetz“
Was passiert im Fitnessstudio, wenn eine Talahoon-Gruppe die Brustpresse erreicht?|Fünf Leute blockieren das Gerät 45 Minuten für jeweils drei Wiederholungen|Alle machen schweigend Dehnübungen|Sie putzen sofort alle Hanteln|Sie fragen nach einem Trainingsplan
Welches Kleidungsstück wird im Sommer oft mit Bauchtasche und kurzer Jogginghose kombiniert?|Ein viel zu enges Fake-Designer-T-Shirt|Ein Leinenhemd|Ein Polohemd im Kragen-hoch-Look|Eine Anglerweste
Welcher Satz beendet fast jeden eskalierenden Streit am Bahnhof ohne echtes Ergebnis?|„Komm gleich hinter McDonald's!“|„Wir klären das vor Gericht!“|„Lass uns Schach spielen!“|„Ich schreib dir eine Mail!“
Was ist laut Meme die größte natürliche Schwäche eines Schattenboxers?|Ein Gegner, der tatsächlich zurückschlägt|Ein leerer E-Scooter-Akku|Regen auf der Wellensteyn-Jacke|Eine gesperrte Bahnlinie
Welches Wort füllt zwischen jedem zweiten Satz automatisch die Denkpausen?|„Bruder“ oder „Vallah“|„Gewissermaßen“|„Infolgedessen“|„Freilich“
Wie heißt der charakteristische Locken-Haarschnitt oben auf den rasierten Seiten im Netz oft spöttisch?|Broccoli-Cut|Blumenkohl-Fade|Salatkopf-Cut|Pilzkopf
Wie schnell ist ein Talahoon-Truppentransporter bergab mit drei Personen beladen, wenn der Akku noch voll ist?|Maximal 20 km/h wegen Drosselung|65 km/h im Windschatten|45 km/h wie ein Roller|Unbegrenzt auf dem Radweg
Welcher Gegenstand in der Hand sorgt alle 15 Sekunden für eine fruchtige Nebelwand?|Eine bunte Einweg-Vape (Elfbar)|Eine Nebelmaschine|Ein Asthma-Spray|Eine Pfeife
Welcher Beruf ist der natürliche Erzfeind der Talahoon-Gruppe im Einkaufszentrum?|Der Center-Sicherheitsdienst|Der Florist|Der Buchhändler|Der Optiker
Wie viele Personen passen laut Talahoon-Physik mindestens gleichzeitig auf einen einzigen Leih-E-Scooter?|Drei (vier im Notfall)|Genau eine|Maximal zwei|Zehn
Welche blitzschnelle Aktion wird vor jedem Schaufenster in der Fußgängerzone ausgeführt, sobald man sein Spiegelbild sieht?|Zwei Luft-Jabs und Bauchtasche zurechtrücken|Die Schuhe zubinden|Höflich grüßen|Eine Pirouette drehen
Welche Hose gehört ins Talahoon-Starterpack, egal ob für Schule, Date oder Vorstellungsgespräch?|Graue oder schwarze Nike-Tech-Jogginghose|Beige Cordhose|Bügelfaltenhose|Latzhose aus Jeans
Welche beiden Farben dominieren beim typischen Nike-Tech-Fleece-Set, das die ganze Gruppe im Partnerlook trägt?|Hellgrau und Schwarz|Neongelb und Pink|Braun und Beige|Tannengrün und Lila
Welches Parfum wird morgens vor der Schule in einer großzügigen Wolke aus mindestens 14 Sprühstößen aufgetragen?|Dior Sauvage (oder Lattafa)|4711 Echt Kölnisch Wasser|Lavendelwasser|Fichtennadel-Duft
Was passiert laut Lore im McDonald's am Hauptbahnhof um 16:30 Uhr, wenn acht Talahoons eintreffen?|Sie kaufen zwei Cheeseburger und besetzen vier Tische für drei Stunden|Sie bestellen acht Menüs und wischen den Tisch ab|Sie fragen nach der Weinkarte|Sie gehen nach fünf Minuten wieder
Wie wird eine fette Daunen- oder Wellensteyn-Jacke aus Prinzip getragen?|Offen, damit man die Bauchtasche sieht|Bis ganz oben zur Nase zugezogen|Fein säuberlich über dem Arm|Um die Hüfte gebunden
Wann ist laut Meme-Statistik die absolute Prime-Time für maximale Talahoon-Spawn-Rate in der Innenstadt?|Freitag- und Samstagnachmittag ab 15 Uhr|Sonntagmorgen um 6:30 Uhr|Dienstag um 8 Uhr früh|Mittwoch um 3 Uhr nachts
Welche Standard-Ausrede hört der Busfahrer, wenn das digitale Ticket angeblich „gerade noch da war“?|„Bruder, schwöre mein Akku ist gerade ausgegangen!“|„Ich zahle gerne das erhöhte Beförderungsentgelt.“|„Entschuldigung, ich steige sofort aus.“|„Hier ist meine Jahreskarte.“
Wie oft muss ein echter Talahoon zum Barber, damit der Übergang an den Seiten noch als legal gilt?|Ungefähr alle fünf Tage|Einmal vor Weihnachten|Alle drei Monate|Gar nicht, Mama schneidet
Welches Marken-Logo prangt extrem häufig auf dem Gürtel, obwohl er garantiert nicht aus der Luxus-Boutique stammt?|Gucci oder Louis Vuitton|Aldi Süd|Lufthansa|ADAC
Wie fährt man als Mitglied der Talahoon-Klasse standesgemäß eine Rolltreppe im Einkaufszentrum hoch?|Rückwärts ans Geländer gelehnt mit ernstem Blick|Rechts stehend und ein Buch lesend|Links im sportlichen Laufschritt|Im Ausfallschritt
Welche TikTok-Überschrift steht gefühlt unter jedem zweiten Clip von Schattenboxern am Hauptbahnhof?|„Neues Update: Spawn-Rate am Hbf wurde erhöht“|„Olympia-Kader 2028 beim Training“|„Deutsche Bahn lobt ruhige Fahrgäste“|„Neuer Weltrekord im Joggen“
Welche Geschmacksrichtung dominiert bei den Einweg-Vapes in der Bauchtasche am deutlichsten?|Wassermelone Eis oder Blaubeere|Grünkohl mit Zwiebel|Schwarzer Kaffee pur|Kräuterbutter
Welches Auto gilt als das ultimative Endboss-Upgrade, sobald der Führerschein bestanden ist und die Familie zusammenlegt?|Ein weißer Mercedes CLA oder C63|Ein grüner VW Lupo|Ein elektrischer Smart|Ein gebrauchter Opel Zafira
Wie wird eine WhatsApp-Sprachnachricht in der Fußgängerzone fachgerecht abgehört?|Handy waagerecht wie ein Knäckebrot direkt vors Ohr halten|Mit kabelgebundenen Studiokopfhörern|Gar nicht, man schreibt lange E-Mails|Im Flüstermodus auf einer Bank
Welcher Stand auf dem Weihnachtsmarkt wird laut Talahoon-Meme-Lore am allerwenigsten besucht?|Der Stand mit handgeschnitzten Holz-Engeln|Der Stand mit Nutella-Crêpes|Der Döner-Imbiss nebenan|Der Bahnhofskiosk
Welches Adjektiv ersetzt im Talahoon-Wortschatz alles zwischen „ganz nett“ und „völlig verrückt“?|Wild oder Geisteskrank|Vorzüglich|Bemerkenswert|Recht ordentlich
Wie lange hält eine nagelneue Einweg-Vape in einer Fünfergruppe, wenn jeder „schwöre, nur einmal ziehen“ will?|Ungefähr zwei Stunden|Drei volle Monate|Zwei Wochen|Ein ganzes Schuljahr
Welche Pose gehört auf absolut jedes Gruppenfoto vorm großen Spiegel im Einkaufszentrum?|Ein Fuß leicht vor, Bauchtasche mittig, ernster Blick ohne Lächeln|Alle grinsen breit mit Daumen hoch|Alle sitzen im Schneidersitz|Alle machen einen Hampelmann
Welches Tier prangt neben dem Nike-Swoosh besonders oft auf verdächtig günstigen Jogginganzügen?|Ein Krokodil oder ein Adler (Lacoste / Emporio Armani)|Ein Dackel|Eine Taube|Ein Goldhamster
Welche Ausrede kommt im Matheunterricht, wenn der Lehrer nach den Hausaufgaben fragt?|„Schwöre auf alles, ich hab die gemacht, aber mein Heft liegt zu Hause“|„Ich habe zusätzlich noch die Sternchen-Aufgabe gelöst“|„Darf ich das an der Tafel erklären?“|„Hier ist meine laminierte Lösung“
Welcher Supermarkt-Backwaren-Snack bildet zusammen mit Kong Strong das inoffizielle Mittagsmenü?|Käse-Laugenstange oder Nougat-Croissant|Ein Kopf Eisbergsalat|Zwei Scheiben Knäckebrot|Magerquark pur mit Löffel
Welches europäische Top-Fußballtrikot gehört im Sommer neben Galatasaray zu den absoluten Lieblings-Shirts?|PSG oder Real Madrid|SpVgg Unterhaching|SC Paderborn|SV Sandhausen
Warum wird der E-Scooter-Truppentransporter grundsätzlich auf dem engen Bürgersteig statt auf dem Radweg gesteuert?|Weil auf dem Bürgersteig mehr Publikum ist|Weil Radwege aus Lava bestehen|Weil E-Scooter nur auf Pflastersteinen fahren|Weil das in der StVO so steht
Wie hoch ist laut Meme die durchschnittliche Gesprächslautstärke in einem ansonsten komplett stillen Regionalexpress?|Ungefähr so laut wie ein startender Airbus|Flüsterleise wie in einer Bibliothek|Komplett stumm|Normale Zimmerlautstärke
Welche Zimmer-Deko darf im Zimmer eines echten Talahoons neben der PlayStation fast nie fehlen?|Eine bunte LED-Lichterkette an der Decke|Eine antike Standuhr|Ein Bücherregal voller Lexika|Ein Schachbrett aus Marmor
Welches Videospiel sorgt am Wochenende in der Gruppe garantiert dafür, dass Controller durchs Zimmer fliegen?|EA FC (FIFA)|Animal Crossing|Stardew Valley|Landwirtschafts-Simulator
Wie schnell taucht ein Talahoon im Hintergrund auf, sobald irgendwo eine Kamera für ein Straßeninterview steht?|Unter einer Sekunde|Nach etwa fünf Minuten|Er wechselt schüchtern die Straßenseite|Er bemerkt die Kamera gar nicht
Welcher Ehrenkodex-Spruch kommt sofort vom Kumpel, wenn gerade eine komplett erfundene Geschichte erzählt wird?|„Wallah, ich war dabei!“|„Das stimmt statistisch nicht!“|„Hast du eine Quelle dafür?“|„Da muss ich widersprechen!“` },

{ id: "vine", name: "Alte Vine-Klassiker", color: "#15803d", questions: `
Was antwortet der kleine Junge im wohl berühmtesten Mathe-Vine auf „What's 9 + 10?“|21|19|910|69
Wie reagiert der Typ am Steuer auf das gelbe Schild „Road work ahead“?|Uh, yeah, I sure hope it does|Better turn around then|I hate construction|Not again, man
Welches Tier nennt das kleine Mädchen, als es auf eine riesige Herde Gänse zeigt?|Look at all those chickens!|Look at all those ducks!|Look at all those pigeons!|Look at all those turkeys!
Warum sitzen die „Two bros, chilling in a hot tub“ genau fünf Fuß voneinander entfernt?|'Cause they're not gay|'Cause the water is too hot|'Cause of social distancing|'Cause there is a shark
Mit welchem entsetzten Ausruf kommentiert der Typ im Vorbeigehen das Gespräch „And they were roommates“?|Oh my God, they were roommates|Wait, who pays the rent?|That's illegal!|No way, bro!
Wie verwandelt der Junge die Frage „Hurricane Katrina?“ in einen Kult-Wortwitz?|More like Hurricane Tortilla|More like Hurricane Gorilla|More like Hurricane Tequila|More like Hurricane Vanilla
Wie liest die Frau das kaputte Del-Taco-Schild für „Fresh Avocado“ vor?|Fre Sh A Voca Do|Fresh A Vaca Do|Free Sha Voca Doo|Fre Sha Ca Vo
Was hätte der Junge fast fallen lassen, als sein Kumpel ihn erschreckt? „Stop! I could've dropped my …“|Croissant|Baguette|Donut|Burrito
Welches Geräusch macht das britische Mädchen im Vine „I'm in me mum's car“?|Broom broom|Vroom skrrt|Beep beep|Honk honk
Welche legendäre Frage brüllt der Typ, während er auf die hässlichen Schuhe eines Polizisten zoomt?|What are those?!|Where did you buy those?!|Are those real?!|Who made those?!
In welcher Donut-Kette macht der Typ im Vine „Back at it again“ einen Rückwärtssalto ins Schild?|Krispy Kreme|Dunkin' Donuts|Starbucks|Taco Bell
Was fragt der Typ im Hemd singend vor der Tür im Vine „Why the fuck you …“?|Lying|Crying|Dying|Trying
Welches Superhelden-Kostüm trägt der Typ mit Schwimmbrille beim Schrei „It is Wednesday, my dudes“?|Spider-Man|Batman|Superman|Deadpool
Welchen herrlich britischen Satz sagt der Typ mit Kopfhörern, direkt nachdem ihm jemand ins Gesicht schlägt?|I can't believe you've done this|Oi, watch it mate!|Why would you hit me?!|Bloody hell, stop!
Was braucht der reglose Typ laut der schreienden Frau im Vine „He need some …“?|Milk|Water|Jesus|Sleep
Wie beendet der Lehrer im Klassenzimmer den wütenden Satz „Whoever threw that paper …“?|Your mom's a hoe|You're getting detention|Get out right now|Pick it up immediately
Welches Obst packt der kleine Junge an Weihnachten aus und sagt völlig unbeeindruckt „Thanks“?|Eine Avocado|Eine Banane|Eine Kartoffel|Eine Zwiebel
In welchem Restaurant begrüßt dich der Typ mit dem legendären, verführerischen Blick? „Hi, welcome to …“|Chili's|Applebee's|Denny's|McDonald's
Welches Wort ersetzt im Nickelback-Parodie-Vine den Text „Look at this photograph“?|Look at this graph|Look at this giraffe|Look at this math|Look at this laugh
Welche Schuhe trug Daniel im endlos zitierten „Damn Daniel“-Vine?|Weiße Vans|Schwarze Air Force 1|Blaue Chucks|Graue Crocs
Wonach riecht das kleine Mädchen im Autositz laut eigener, sehr ernster Aussage?|I smell like beef|I smell like cheese|I smell like feet|I smell like soup
Was ruft das Mädchen im Auto raus, bevor es dramatisch die Zunge rausstreckt? „Country boy, I …“|Love you|Hate you|Need you|See you
Welchen Beruf möchte das kleine Kind mit ernstem Blick ergreifen? „I wanna be a …“|Cowboy, baby|Pirate, baby|Astronaut, baby|Rapper, baby
Welches Essen beleidigt der Junge im Auto mit Stinkefinger? „Fuck ya …“|Chicken strips|French fries|Onion rings|Cheese sticks
Womit vergleicht der Typ seinen Schmerz im Vine „Mother trucker dude, that hurt like a …“?|Buttcheek on a stick|Lego on the floor|Punch in the face|Sunburn on the neck
Wie heißt der Typ, der im „Step the fuck up“-Parkplatz-Vine angeschrien wird?|Kyle|Chad|Kevin|Brad
Wofür hat der verzweifelte Typ im Auto im Kult-Vine nicht genug Geld?|Chicken nuggets|Cheeseburger|Gasoline|Tacos
Wie verhaspelt sich das Mädchen im legendären Weihnachts-Vine statt „Merry Christmas“?|Merry Chrysler|Merry Crustacean|Merry Crispy|Merry Crystal
Welchen NBA-Superstar ruft das kleine Kind im Vine plötzlich mit überraschend tiefer Stimme?|LeBron James|Michael Jordan|Kobe Bryant|Shaquille O'Neal
Was bläst der Freund im „Adam!“-Vine seiner genervten Freundin direkt ins Gesicht?|Eine riesige Vape-Wolke|Seifenblasen|Mehl aus einer Tüte|Zigarettenasche
Welchen gigantischen Gegenstand zückt Vine-Star King Bach im legendären „Only a spoonful!“-Clip fürs Eis?|Einen riesigen, überdimensionalen Löffel|Eine Schneeschaufel|Einen Suppenkelle-Kran|Einen ganzen Kühlschrank
Welches nervige kleine Kinder-Instrument hält der blonde Junge im Meme „Wait a minute, who ARE you?“?|Ein Kazoo|Eine Blockflöte|Eine Triangel|Eine Mundharmonika
Welches kultige Wort brüllt das Mädchen, bevor sie eine leere Getränkedose durch den Raum schleudert? „This bitch empty, …!“|YEET!|BOOM!|YOINK!|SKRRT!
Welches unvergessliche Geräusch entsteht im „Duck Army“-Vine, als jemand in eine riesige Kiste voller Quietscheenten drückt?|Ein ohrenbetäubender Chor aus hunderten schreienden Gummienten|Ein leises Quaken|Die Titelmelodie von Mario|Absolute Stille
Worauf tippt der Kumpel im Kult-Vine „Chris, is that a weed?!“ in voller Panik die Notrufnummer 911 ein?|Auf einer Mikrowelle|Auf einem Taschenrechner|Auf einer TV-Fernbedienung|Auf einer Waschmaschine
Welchen völlig harmlosen Gegenstand hält Chris im Vine „Chris, is that a weed?!“ in Wirklichkeit in der Hand?|Einen Buntstift (Crayon)|Einen Kugelschreiber|Einen Radiergummi|Einen Textmarker
Welcher berühmte grüne Frosch führt im „Me to me“-Meme-Format ein Gespräch mit seinem eigenen bösen Kapuzen-Ich?|Kermit der Frosch|Pepe der Frosch|Der Mittwochsfrosch|Crazy Frog
Welches Körperteil ist dem genervten Typen im Schul-Computerraum laut Kult-Vine völlig egal? „I don't care that you broke your …“|Elbow|Leg|Phone|Heart
Wie beendet der Junge mit dem Stock seinen legendären Kampf-Schrei? „I have the power of God and … on my side!“|Anime|Minecraft|Kung Fu|Pizza
Welchen Gegenstand schwingt der Junge dramatisch als Waffe beim Schrei „I have the power of God and anime on my side!“?|Einen Holzstock|Ein Lichtschwert|Einen Besen|Eine Bratpfanne
Welche absurde Antwort ruft der Typ im „Is that a police?!“-Vine, als er die 911 auf der Mikrowelle wählt? „I'm calling the …!“|Weed!|Firefighters!|Mom!|Pizza!
Was hält das rennende Kleinkind im legendären Vine „Let me see what you have!“ in der Hand, worauf die Mutter „NO!“ schreit?|Ein Messer („A knife!“)|Eine Schere|Einen Frosch|Den Autoschlüssel
Mit welchem Instrument singt der Typ das unerwartet zärtliche Ständchen „I love you, bitch“?|Mit einer Akustikgitarre|Mit einem Klavier|Mit einer Geige|Mit einem Saxofon
Welche panische Frage brüllt der Mann der schreienden Frau im tausendfach zitierten Meme hinterher? „Why are you …?!“|Running|Crying|Hiding|Laughing
Womit scheppert die wütende Frau im berühmten „I didn't get no sleep 'cause of y'all“-Vine durchs Haus?|Mit zwei Bratpfannen|Mit zwei Topfdeckeln|Mit einer Trompete|Mit einem Megafon
Aus welcher Komödie stammt der auf Vine tausendfach geremixte Satz „My name is Jeff“?|22 Jump Street|Hangover|Superbad|Step Brothers
Welchen NBA-Namen ruft der Typ im legendären Basketball-Vine selbstbewusst, kurz bevor sein Wurf komplett daneben geht?|Kobe!|Jordan!|Shaq!|Curry!
Welchen Modus bescheinigt der Junge auf dem Spielplatz seinem Kumpel bei einem waghalsigen Stunt? „Oh my God, he on … mode!“|X-Games|God|Beast|Turbo
Welche zwei triumphierenden Wörter ruft der Typ direkt nach dem legendären „Deez Nuts“-Witz in die Kamera?|Got eem!|Boom roasted!|Pranked bro!|Haha nice!
Was wäscht der Typ im Kult-Vine in voller Kleidung unter der laufenden Dusche?|Sich selbst und seine Klamotten gleichzeitig|Seinen Hund|Sein Fahrrad|Seine Schuhe
Was hat Trey in seiner berühmten, leicht unbeholfenen Vine-Vorstellung morgen vor?|Ein Basketballspiel|Eine Mathearbeit|Ein Date bei Chili's|Seine Fahrprüfung
Was ist laut Bo Burnhams legendärem 6-Sekunden-Vine am Klavier angeblich noch besser als Sex?|Ein richtig gutes Buch|Eine kalte Pizza|Acht Stunden Schlaf|Ein neues Handy
Welches Tier behauptet der Mann im Skianzug zu sein, während er einfach grinsend die Piste runterfährt?|Eine Giraffe|Ein Pinguin|Ein Känguru|Ein Elefant
Wie viel Wodka kippt die TV-Köchin im Meme-Vine „Two shots of vodka“ in Wirklichkeit in den Cocktail?|Gefühlt die halbe Flasche|Genau zwei Teelöffel|Keinen einzigen Tropfen|Nur einen winzigen Spritzer
Welcher WWE-Superstar sprengte mit lauter Trompeten-Fanfare und „AND HIS NAME IS …“ tausende harmlose Vines?|John Cena|The Rock|Undertaker|Hulk Hogan
Welche große grüne Frucht spielte in gefühlt jedem zweiten Kult-Vine von Marlon Webb („Water Malone“) die Hauptrolle?|Eine Wassermelone|Eine Honigmelone|Eine Zucchini|Eine Avocado
Was hat Jared (19 Jahre alt) in dem kurzen, legendären Vine-Clip leider niemals gelernt?|Lesen|Schwimmen|Fahrradfahren|Kochen
Was antwortet der verwirrte kleine Junge im Kult-Vine, als das Mädchen ihm sagt „I'm lesbian“?|I thought you were American|Wait, where is that?|Cool, me too!|Are you from Ohio?
Welches Gemüse flog laut dem herrlich schief gesungenen Vine-Klassiker durchs Zimmer, „before you came“?|Eine Kartoffel|Eine Tomate|Eine Karotte|Eine Gurke
Welche vier Worte dienten zwischen 2013 und 2016 weltweit als Ausrede für jede noch so dumme Aktion?|Do it for the Vine|YOLO my bro|Send it for views|Hold my drink` }

].map(k => ({ ...k, questions: k.questions.trim().split("\n").map(z => { const [f, ...a] = z.split("|"); return { f, a }; }) }));

// Estimates. One per line: question | number | unit. With the unit Jahr the number is written without a dot.
const ESTIMATES = `
In welchem Jahr veröffentlichte Gzuz den legendären Song „CL500“?|2015|Jahr
Wie viel PS hat der Mercedes-Benz CL 500 (C216, 5,5-Liter V8) aus Gzuz' Musikvideo?|388|PS
In welchem Jahr droppte Haftbefehl seinen Kult-Hit „Chabos wissen wer der Babo ist“?|2012|Jahr
Wie viel PS hat ein Lamborghini Aventador LP 700-4 (Hafti Abi im Lamborghini)?|700|PS
In welchem Jahr erschien das Album „Palmen aus Plastik“ von Bonez MC und RAF Camora?|2016|Jahr
In welchem Jahr wurde der Hit „500 PS“ von Bonez MC und RAF Camora veröffentlicht?|2018|Jahr
In welchem Jahr brachte Money Boy „Dreh den Swag auf“ raus?|2010|Jahr
In welchem Jahr erschien Apache 207s Durchbruch-Hit „Roller“?|2019|Jahr
In welchem Jahr veröffentlichte SSIO sein Kult-Album „0,9“?|2016|Jahr
In welchem Jahr schoss „Layla“ trotz Volksfest-Verboten auf Platz 1?|2022|Jahr
In welchem Jahr erschien Bushidos Klassiker „Vom Bordstein bis zur Skyline“?|2003|Jahr
In welchem Jahr kam der Song „Ta3al Lahon“ raus, der den Talahon-Trend startete?|2024|Jahr
In welchem Jahr trat „Big Yahuu“ (Benjamin Netanyahu) erstmals das Amt als Premierminister an?|1996|Jahr
Wie viele Jahre war „Big Yahuu“ (Benjamin Netanyahu) bis Ende 2026 insgesamt ungefähr im Amt?|19|Jahre
Wie lang ist das berühmte Blauwal-Skelett „Hope“ im Londoner Natural History Museum (gerundet)?|25|Meter
Wie viele Kilogramm wiegt das Blauwal-Skelett „Hope“ im Museum ungefähr?|4500|Kilogramm
Wie viele Tonnen wog der Blauwal „Hope“ zu Lebzeiten schätzungsweise?|160|Tonnen
Wie viele Männer behauptete Bonnie Blue Anfang 2025 in 12 Stunden „geschafft“ zu haben?|1057|Männer
Wie viele Flaschen Babyöl fanden Ermittler laut Anklage ungefähr bei P. Diddy?|1000|Flaschen
In welchem Jahr wurde die legendäre Drachenschanze am Altschauerberg abgerissen?|2022|Jahr
Welche Hausnummer hatte die Drachenschanze am Altschauerberg?|8|Hausnummer
In welchem Jahr lief der allererste Stern-TV-Beitrag über Familie Ritter aus Köthen?|1994|Jahr
In welchem Jahr starb Jeffrey Epstein in seiner New Yorker Gefängniszelle?|2019|Jahr
In welchem Jahr entstand Donald Trumps legendärer Gefängnis-Mugshot in Georgia?|2023|Jahr
In welchem Jahr wurde die Video-App Vine offiziell eingestellt?|2017|Jahr
Wie viele Sekunden durfte ein klassisches Vine-Video maximal lang sein?|6|Sekunden
Wie schnell darf ein Talahoon-Truppentransporter (E-Scooter) in Deutschland legal fahren?|20|km/h
In welchem Jahr stürmten Punks dank des 9-Euro-Tickets massenhaft die Insel Sylt?|2022|Jahr
In welchem Jahr sorgte die angebliche „Löwin von Kleinmachnow“ bundesweit für Alarm?|2023|Jahr
In welchem Jahr erhielt Albert Einstein den Nobelpreis für Physik?|1921|Jahr
Wie schnell bewegt sich Licht im Vakuum in Kilometern pro Sekunde (gerundet)?|300000|km/s
Wie viele Grad unter Null liegt der absolute Nullpunkt in Celsius (gerundet)?|273|Grad
Wie viele Minuten braucht Licht ungefähr von der Sonne bis zur Erde?|8|Minuten
Wie viele Elemente stehen aktuell im Periodensystem der Elemente?|118|Elemente
Wie viele Millionen Leute zockten beim Rekord 2025 gleichzeitig „Steal a Brainrot“ in Roblox?|25|Millionen
Wie viele einzelne Sneaker brauchen 42 Tralalero Tralalas für alle ihre Beine zusammen?|126|Sneaker
Auf einen E-Scooter quetschen sich 3 Talahoons. Wie viele passen auf 23 E-Scooter?|69|Talahoons
Wie viele Buchstaben hat „Bombardiro Crocodilo“ (ohne Leerzeichen)?|19|Buchstaben
Wie viele Sekunden hat eine komplette Woche?|604800|Sekunden
In welchem Jahr erschien Kendrick Lamars Drake-Disstrack „Not Like Us“?|2024|Jahr
In welchem Jahr veröffentlichten Bonez MC und Gzuz das Kult-Album „High & hungrig 2“?|2016|Jahr
Wie viel PS hat ein Mercedes-AMG G 63 (W463A), das wohl beliebteste Deutschrap-Video-Auto?|585|PS
Wie viel PS hat ein Lamborghini Huracán LP 610-4?|610|PS
In welchem Jahr erschien Haftbefehls gefeiertes Album „Russisch Roulette“?|2014|Jahr
In welchem Jahr landeten Apache 207 und Udo Lindenberg den Mega-Hit „Komet“?|2023|Jahr
In welchem Jahr erschien Ski Aggus und Otto Waalkes' Nummer-1-Hit „Friesenjung“?|2023|Jahr
In welchem Jahr erschien Pashanims Durchbruch-Hit „Airwaves“?|2020|Jahr
In welchem Jahr landete Capital Bra mit dem Modern-Talking-Cover „Cherry Lady“ auf Platz 1?|2019|Jahr
In welchem Jahr erschien Gigi D'Agostinos Eurodance-Klassiker „L'Amour Toujours“ ursprünglich?|1999|Jahr
In welchem Jahr ging das berüchtigte „Pony“-Sylt-Video zu „L'Amour Toujours“ viral?|2024|Jahr
In welchem Jahr wurde Cannabis (Bubatz) in Deutschland teilweise legalisiert?|2024|Jahr
In welchem Jahr ging der „Anzeigenhauptmeister“ durch eine Spiegel-TV-Doku komplett viral?|2024|Jahr
In welchem Jahr wurde der Blauwal „Hope“ im Londoner Natural History Museum an die Decke gehängt?|2017|Jahr
In welchem Jahr strandete der echte Blauwal „Hope“ ursprünglich in Irland?|1891|Jahr
In welchem Jahr wurde Benjamin Netanyahu („Big Yahuu“) geboren?|1949|Jahr
In welchem Jahr gewann Donald Trump zum allerersten Mal die US-Präsidentschaftswahl?|2016|Jahr
In welchem Jahr wurde die App TikTok (ursprünglich als Douyin in China) gestartet?|2016|Jahr
In welchem Jahr ging die legendäre Video-App Vine offiziell an den Start?|2013|Jahr
In welchem Jahr erschien das allererste „Italian Brainrot“-Video mit Tralalero Tralala auf TikTok?|2025|Jahr
In welchem Jahr formulierte Werner Heisenberg seine berühmte Unschärferelation?|1927|Jahr
In welchem Jahr stellte Erwin Schrödinger sein Gedankenexperiment mit der Katze vor?|1935|Jahr
Wie viele Elektronen passen maximal in die dritte Elektronenschale (n = 3) eines Atoms?|18|Elektronen
Wie viele verschiedene Quark-Sorten („Flavors“) gibt es im Standardmodell der Teilchenphysik?|6|Quarks
Wie viele Zähne hat eine klassische Labubu-Figur im Grinsen?|9|Zähne
Wie viele Milliliter stecken in einer klassischen kleinen Dose Kong Strong oder Red Bull?|250|Milliliter
Ein Talahoon sprüht morgens 14-mal Dior Sauvage. Wie viele Sprühstöße sind das in einem Schaltjahr (366 Tage)?|5124|Sprühstöße
Wie viele Männer waren es bei Lily Phillips' viraler 24-Stunden-Challenge Ende 2024?|101|Männer
Wie viele Buchstaben hat „Tralalero Tralala“ (ohne Leerzeichen)?|16|Buchstaben
Wie viele PS hat ein serienmäßiger VW Passat B8 2.0 TDI (typischer roter Hilti-Passat)?|150|PS
Wie viele Sekunden hat ein ganz normaler Tag (24 Stunden)?|86400|Sekunden
`.trim().split("\n").map(z => { const [f, number, unit] = z.split("|"); return { f, number: +number, unit }; });

// Hard questions at the gate before the goal, same format as above
const BARRIER = { id: "barrier", name: "Barriere", color: "#8c1a24", questions: `
Welche drei Physiker erhielten 2022 den Physik-Nobelpreis für ihre Experimente zu verschränkten Photonen und Bellschen Ungleichungen?|Alain Aspect, John Clauser und Anton Zeilinger|Roger Penrose, Kip Thorne und Rainer Weiss|Peter Higgs, François Englert und Niels Bohr|Richard Feynman, Julian Schwinger und Sin-Itiro Tomonaga
Welcher Effekt beschreibt, dass Elektronen selbst in feldfreien Bereichen durch ein magnetisches Vektorpotential beeinflusst werden?|Aharonov-Bohm-Effekt|Hall-Effekt|Stark-Effekt|Meißner-Ochsenfeld-Effekt
Was berechnet „Fermis Goldene Regel“ in der Quantenmechanik?|Die Übergangsrate zwischen zwei Quantenzuständen|Die exakte Masse eines Protons|Die Lichtgeschwindigkeit im Wasser|Den Radius eines Schwarzen Lochs
Welcher Effekt bezeichnet die winzige Energiedifferenz zwischen dem 2S1/2- und 2P1/2-Niveau im Wasserstoffatom?|Lamb-Shift|Doppler-Shift|Zeeman-Split|Paschen-Back-Effekt
Welches Teilchen vermittelt die schwache Kernkraft neben dem Z-Boson?|Das W-Boson|Das Gluon|Das Graviton|Das Pion
Wie lautet die ungefähre Größenordnung der Planck-Länge in Metern?|10 hoch minus 35 Meter|10 hoch minus 15 Meter|10 hoch minus 9 Meter|10 hoch minus 99 Meter
Wie heißt die mathematische Gleichung, die relativistische Spin-1/2-Teilchen beschreibt und Antimaterie vorhersagte?|Dirac-Gleichung|Maxwell-Gleichung|Navier-Stokes-Gleichung|Poisson-Gleichung
Welcher Physiker prägte 1935 in einem Brief an Einstein überhaupt erst das deutsche Wort „Verschränkung“?|Erwin Schrödinger|Werner Heisenberg|Max Planck|Wolfgang Pauli
Wie heißt Haftbefehl mit bürgerlichem Namen?|Aykut Anhan|Kaan Yılmaz|Murat Demir|Tarik Kaya
Wie heißt Gzuz mit bürgerlichem Namen?|Kristoffer Jonas Klauß|Kevin Jan Klauß|Christian Johannes Klein|Karsten Jörg Krause
Wie heißt Bonez MC mit bürgerlichem Namen?|John Lorenz Moser|Jonas Lukas Meyer|Jan Luca Müller|Julian Lars Möller
Wie heißt Money Boy mit bürgerlichem Namen?|Sebastian Meisinger|Stefan Moser|Sascha Meissner|Simon Mayer
Welche interne Mercedes-Baureihenbezeichnung hat der CL 500 aus Gzuz' Musikvideo von 2015?|C216|W124|C215|W222
In welchem mittelfränkischen Landkreis liegt Emskirchen, die Heimat des Altschauerbergs?|Neustadt an der Aisch-Bad Windsheim|Ansbach|Erlangen-Höchstadt|Fürth
Wie hieß der YouTube-Comedian, der das legendäre „Road work ahead“-Vine filmte?|Drew Gooden|Danny Gonzalez|Cody Ko|Logan Paul
Unter welchem Namen ist der Mann im Spider-Man-Kostüm aus „It is Wednesday, my dudes“ bekannt?|JimmyHere|Gus Johnson|King Bach|David Dobrik
Welcher US-Konzern kaufte die Video-App Vine bereits im Oktober 2012 noch vor dem offiziellen Start?|Twitter|Facebook|Google|Snapchat
Wie heißt der Sänger hinter dem legendären Vine-Song „Why the fuck you lying“?|Nicholas Fraser|Jason Derulo|King Bach|Terio
In welcher deutschen Stadt sitzt RTL, der Sender hinter den legendären Stern-TV-Reportagen über Familie Ritter?|Köln|Hamburg|Berlin|München
Welcher italienische Ausdruck für ein Schwein steckt im Italian-Brainrot-Namen „Svinino Bombondino“?|Svinino (von suino)|Bambino|Gattino|Canino
Auf welcher griechischen Insel erschuf der Kopf-Wissenschaftler Yakub laut TikTok-Brainrot-Lore die weißen Menschen?|Patmos|Mykonos|Kreta|Rhodos
Welchen offiziellen Tickernamen trug der im Januar 2025 gestartete offizielle Meme-Coin von Donald Trump?|TRUMP|MAGA|BIGDADDY|POTUS
In welchem Jahr erschien der allererste „187 Strassenbande“-Sampler?|2009|2012|2015|2006
Wie heißt das gefeierte 2014er-Album von Haftbefehl, das Kritiker zum Deutschrap-Meilenstein erklärten?|Russisch Roulette|Azzlack Stereotyp|Blockplatin|Das weiße Album
In welchem Jahr wurde der YouTube-Kanal „Drachenlord“ ursprünglich erstellt?|2011|2014|2016|2008
Aus wie vielen Quarks besteht ein klassisches Meson?|Zwei (ein Quark und ein Antiquark)|Drei Quarks|Vier Quarks|Ein einzelnes Quark
Was passiert beim Quanten-Hall-Effekt mit dem elektrischen Hall-Widerstand?|Er ist in exakten Stufen quantisiert|Er fällt exakt auf null|Er wird unendlich groß|Er schwingt im Sekundentakt
Zu welcher echten Inselgruppe gehört Jeffrey Epsteins Privatinsel Little Saint James?|Amerikanische Jungferninseln|Bahamas|Kaimaninseln|Turks- und Caicosinseln
Aus welchem Land stammt die Ramadan-Trommel-Tradition, auf der das Meme „Tung Tung Tung Sahur“ basiert?|Indonesien|Italien|Marokko|Brasilien
Wie heißt das eigene Plattenlabel, das der Berliner Rapper Fler 2011 gründete?|Maskulin|Aggro Berlin|Ersguterjunge|Banger Musik
Welcher Quantenalgorithmus beschleunigt die Suche in einer unsortierten Datenbank mit N Einträgen quadratisch?|Grover-Algorithmus|Shor-Algorithmus|Dijkstra-Algorithmus|Bubble-Sort
Wie lautet die gängige vierbuchstabige Abkürzung der experimentell meistgetesteten Form der Bellschen Ungleichung?|CHSH-Ungleichung|EPRB-Ungleichung|CERN-Ungleichung|QEDP-Ungleichung
Welcher Physiker bewies 1940 das Spin-Statistik-Theorem für Fermionen und Bosonen?|Wolfgang Pauli|Enrico Fermi|Satyendra Nath Bose|Max Born
Wie nennt man ein hypothetisches Fermion, das sein eigenes Antiteilchen ist?|Majorana-Fermion|Dirac-Boson|Weyl-Photon|Goldstone-Quark
Welche ungefähre Temperatur in Kelvin hat die kosmische Hintergrundstrahlung heute?|2,7 Kelvin|0,1 Kelvin|15 Kelvin|77 Kelvin
Welcher Physiker führte im Jahr 1900 Energiequanten ein, um die Schwarzkörperstrahlung zu erklären?|Max Planck|Albert Einstein|Niels Bohr|Ludwig Boltzmann
Wie nennt man es in der Quantenmechanik, wenn verschiedene Quantenzustände exakt dieselbe Energie besitzen?|Entartung|Superfluidität|Verschränkung|Annihilation
Welches lang gesuchte Elementarteilchen wurde 2012 am CERN in Genf experimentell nachgewiesen?|Das Higgs-Boson|Das Graviton|Das Tachyon|Das sterile Neutrino
Wie heißt RAF Camora mit bürgerlichem Namen?|Raphael Ragucci|Rafael Romano|Ramon Rossi|Riccardo Rinaldi
Wie heißt Apache 207 mit bürgerlichem Namen?|Volkan Yaman|Kerem Kaya|Emre Demir|Hakan Aydin
Wie heißt SSIO mit bürgerlichem Namen?|Ssiawosch Sadat|Sami Sadeghi|Sina Safari|Saeed Soltani
Wie heißt Capital Bra mit bürgerlichem Namen?|Wladislaw Balowazki|Wladimir Petrow|Viktor Nowak|Dimitri Kovalenko
Wie heißt Kollegah mit bürgerlichem Namen?|Felix Martin Andreas Matthias Blume|Fabian Markus Blume|Florian Michael Braun|Frank Martin Becker
Wie heißt Farid Bang mit bürgerlichem Namen?|Farid Hamed El Abdellaoui|Farid Ben Ali|Farid Al-Mansour|Farid Haddad
Wie heißt Fler mit bürgerlichem Namen?|Patrick Losensky|Pascal Lorenz|Philipp Lehmann|Peter Lindner
Wie heißt Ski Aggu mit bürgerlichem Namen?|August Jean Diederich|Alexander Jan Dietrich|Anton Julius Drescher|Aron Josef Degen
Wie heißt Pashanim mit bürgerlichem Namen?|Can David Bayram|Cem Deniz Kaya|Kaan Emre Yılmaz|Mert Lukas Aydın
Wie heißt der 2025 verstorbene Rapper Xatar mit bürgerlichem Namen?|Giwar Hajabi|Goran Hasani|Jiyar Haidari|Kawa Hamidi
In welchem Jahr wurde die legendäre Spiegel-TV-Reportage über den „Penny Markt auf der Reeperbahn“ erstmals ausgestrahlt?|2007|2012|2003|2015
Wie hieß der berühmte „Kapitän zur See“ aus der Reeperbahn-Penny-Markt-Doku mit vollem Namen?|Harald Krull|Heinrich Kruse|Helmut Kroll|Hermann Knoll
Wie heißt YouTuber „ApoRed“ mit bürgerlichem Namen?|Ahmad Nadim Abuu-El-Qomsan|Ali Nabil Al-Mansour|Amir Nadir Karimi|Adam Nasir Haddad
Wie heißt der „Drachenlord“ mit vollem bürgerlichem Namen?|Rainer Winkler|Reinhard Wimmer|Ralf Winter|Roland Wagner
Wie heißt der italienische DJ Gigi D'Agostino mit bürgerlichem Namen?|Luigino Celestino Di Agostino|Giovanni Carlo D'Agostino|Lorenzo Matteo Agostini|Gianluigi De Angelis
Wie hieß der Kumpel, der das berühmte „Damn Daniel“-Vine filmte und ständig „Damn Daniel!“ rief?|Josh Holz|Daniel Lara|Drew Gooden|Cody Ko
Wie hieß „Daniel“ aus dem legendären „Damn Daniel“-Vine mit vollem Namen?|Daniel Lara|Daniel Lopez|Daniel Miller|Daniel Davis
Welcher bekannte Comedy-Musiker steckt hinter dem 6-Sekunden-Vine „Is there anything better than pussy? Yes, a really good book!“?|Bo Burnham|Weird Al Yankovic|Jack Black|Lil Dicky
In welchem kleinen Nachbarland Deutschlands liegt der Hauptsitz von Hilti, dem Konzern hinter dem roten Hilti-Passat?|Liechtenstein|Luxemburg|Andorra|San Marino
Wie lautet die englische Übersetzung des arabischen Ausdrucks „Ta'al lahon“, aus dem „Talahon“ entstand?|Come here|Look there|Run fast|Stay back
In welchem New Yorker Gefängnis saß Jeffrey Epstein im August 2019 ein?|Metropolitan Correctional Center (MCC)|Rikers Island|Sing Sing|Alcatraz
Welcher berühmte deutsche Filmregisseur drehte die Antarktis-Doku, aus der das „Nihilist Penguin“-Meme stammt?|Werner Herzog|Wim Wenders|Fatih Akin|Tom Tykwer
`.trim().split("\n").map(z => { const [f, ...a] = z.split("|"); return { f, a }; }) };
