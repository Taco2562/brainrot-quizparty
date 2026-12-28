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
Tralalero Tralala kauft im Sneaker-Laden neue Schuhe für alle seine Beine. Wie viele einzelne Sneaker braucht er?|Drei|Zwei|Vier|Sechs` },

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
Was verblüfft am Delayed-Choice-Quantenradierer-Experiment?|Ob Interferenz sichtbar wird, hängt vom nachträglichen Löschen der Weg-Information ab|Der Laser löscht echte Materie aus der Vergangenheit|Die Photonen bewegen sich rückwärts durch feste Wände|Das Experiment scheitert bei Tageslicht` },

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
Womit rammte man sich laut Corona-Leugner-Mythen angeblich die Hirnschranke kaputt, obwohl es nur Watte war?|Mit dem Corona-Nasenstäbchen|Mit einer FFP2-Maske|Mit einem Impfpflaster|Mit einem 5G-Router` },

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
In welcher Fast-Food-Filiale wurde der mutmaßliche CEO-Schütze Luigi Mangione Ende 2024 erkannt und festgenommen?|Bei McDonald's|Bei Subway|Bei Taco Bell|Bei Wendy's` },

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
Was trug Sido in den Anfangsjahren seiner Karriere als Markenzeichen im Gesicht?|Eine silberne Totenkopf-Maske|Eine Panda-Maske|Eine Skibrille|Eine rote Sturmhaube` },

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
Welcher Beruf ist der natürliche Erzfeind der Talahoon-Gruppe im Einkaufszentrum?|Der Center-Sicherheitsdienst|Der Florist|Der Buchhändler|Der Optiker` },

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
Was bläst der Freund im „Adam!“-Vine seiner genervten Freundin direkt ins Gesicht?|Eine riesige Vape-Wolke|Seifenblasen|Mehl aus einer Tüte|Zigarettenasche` }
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
`.trim().split("\n").map(z => { const [f, ...a] = z.split("|"); return { f, a }; }) };
