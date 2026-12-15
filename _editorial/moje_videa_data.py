# -*- coding: utf-8 -*-
"""Data pro stránku Moje videa a dokumenty (/videa/, /en/videa/, /it/videa/).

Jen celá videa z kanálu @cestovatel69 (Shorts na webu nejsou).
Každá položka: (youtube_id, délka v s, odkaz na stránku webu (CS cesta), název CS, EN, IT).
Odkaz None = bez odkazu na článek. Zástupné díly série mají youtube_id None.
"""

CORLEONE = [
    ("DxnrHMS6vlI", 1065, "/zdroje/corleone-dil-01-fotografie.html",
     "Díl 1: Bomba v Corleone (1943–1958)", "Episode 1: The bomb in Corleone (1943–1958)", "Episodio 1: La bomba a Corleone (1943–1958)"),
    ('3tHfhBnZxoY', 1082, '/zdroje/corleone-dil-02-fotografie.html', 'Díl 2: Luciano Liggio a mladí vlci (1958–1974)', 'Episode 2: Luciano Liggio and the young wolves (1958–1974)', 'Episodio 2: Luciano Liggio e i giovani lupi (1958–1974)'),
    ('LOYYuODleDk', 1047, '/zdroje/corleone-dil-03-fotografie.html', 'Díl 3: Králové heroinu (1974–1981)', 'Episode 3: The heroin kings (1974–1981)', 'Episodio 3: I re dell’eroina (1974–1981)'),
] + [(None, 0, None, "Díl %d" % n, "Episode %d" % n, "Episodio %d" % n) for n in range(4, 10)]

BERLIN = ("EK9T4Ua1kYc", 2266, None,
          "Berlín: 28 let na hranici svobody", "Berlin: 28 years on the border of freedom", "Berlino: 28 anni sul confine della libertà")

ITALIE = [
    ('b-nDGTyGdbY', 2134, '/blog/toskansko-vsemi-smysly/', 'Toskánsko: 36 míst od Val d’Orcia po Elbu', 'Tuscany: 36 places from the Val d’Orcia to Elba', 'Toscana: 36 luoghi dalla Val d’Orcia all’Elba'),
    ('aUEEq2cfaYo', 721, '/zdroje/italska-kava-fotografie.html', 'Jak se opravdu pije káva v Itálii? Espresso, cappuccino a české omyly', 'How Italians really drink coffee: espresso, cappuccino and Czech misconceptions', 'Come si beve davvero il caffè in Italia: espresso, cappuccino ed equivoci cechi'),
    ("iMRAilHSb6M", 399, "/blog/amalfi/", "Amalfi z moře i z uliček: přístav, katedrála a příběh kompasu", "Amalfi from the sea and its alleys: harbour, cathedral and the story of the compass", "Amalfi dal mare e dai vicoli: il porto, il duomo e la storia della bussola"),
    ("1yQyAeOyAcc", 745, "/blog/benatky/", "Benátky od vody: lodí přes lagunu až na náměstí svatého Marka", "Venice from the water: by boat across the lagoon to St Mark’s Square", "Venezia dall’acqua: in barca attraverso la laguna fino a piazza San Marco"),
    ("yaCG9vW9E8s", 512, "/blog/siena/", "Siena pěšky: od úzkých uliček ke katedrále a Piazza del Campo", "Siena on foot: from narrow lanes to the cathedral and Piazza del Campo", "Siena a piedi: dai vicoli al duomo e a Piazza del Campo"),
    ("n_8BtNz0RiQ", 213, "/blog/val-d-orcia-crete-senesi/", "Val d’Orcia a Crete Senesi: toskánské kopce a cypřišové cesty", "Val d’Orcia and Crete Senesi: Tuscan hills and cypress roads", "Val d’Orcia e Crete Senesi: colline toscane e strade di cipressi"),
    ("9l7TWwhdBkE", 295, "/blog/montepulciano/", "Montepulciano: vinné sklepy a neobvyklý strážce hodin", "Montepulciano: wine cellars and an unusual clock keeper", "Montepulciano: cantine e un insolito guardiano dell’orologio"),
    ("xhMvP3rZP6g", 481, "/blog/saturnia-bagni-san-filippo/", "Saturnia a San Filippo: přírodní termály a Bílá velryba", "Saturnia and San Filippo: natural hot springs and the White Whale", "Saturnia e San Filippo: terme naturali e la Balena Bianca"),
    ("kc1Wv4uChWU", 264, "/blog/spiagge-bianche/", "Proč jsou Spiagge Bianche bílé? Toskánské pobřeží a jeho příběh", "Why are the Spiagge Bianche white? A Tuscan coast and its story", "Perché le Spiagge Bianche sono bianche? La costa toscana e la sua storia"),
    ("ONu6mGwWB9M", 225, "/blog/pisa/", "Pisa není jen šikmá věž: katedrála a baptisterium", "Pisa is more than the Leaning Tower: cathedral and baptistery", "Pisa non è solo la Torre pendente: duomo e battistero"),
    ("MQquyHaOKqg", 368, "/zdroje/civita-mapy.html", "Civita di Bagnoregio: proč se městu na skále říká umírající", "Civita di Bagnoregio: why the town on the rock is called dying", "Civita di Bagnoregio: perché la chiamano “la città che muore”"),
    ("ZPBAu8_OK2c", 1214, "/blog/ferrari-muzea/", "Muzea Ferrari v Modeně a Maranellu: legendární auta a Kaplického hala", "Ferrari museums in Modena and Maranello: legendary cars and Kaplický’s hall", "I musei Ferrari a Modena e Maranello: auto leggendarie e il padiglione di Kaplický"),
    ("OUvDBXV72G4", 312, "/blog/turin/", "Turín pěšky: podloubí, náměstí San Carlo a Královský palác", "Turin on foot: arcades, Piazza San Carlo and the Royal Palace", "Torino a piedi: portici, piazza San Carlo e Palazzo Reale"),
    ("hv1H7qL-JJ0", 988, "/blog/sopky-neapolskeho-zalivu/", "Za sopkami Neapolského zálivu: Vesuv, Flegrejská pole a ostrovy", "Volcanoes of the Bay of Naples: Vesuvius, the Phlegraean Fields and the islands", "I vulcani del Golfo di Napoli: Vesuvio, Campi Flegrei e isole"),
    ("GzZ4oiIPhBI", 207, "/blog/vesuv/", "Na okraji Vesuvu: cesta ke kráteru nad Neapolským zálivem", "On the rim of Vesuvius: the path to the crater above the Bay of Naples", "Sull’orlo del Vesuvio: il sentiero verso il cratere sopra il Golfo di Napoli"),
    ("GFPBv5M4aZI", 455, "/blog/pompeje/", "Pompeje pod Vesuvem: ulice, lázně a příběhy antického města", "Pompeii beneath Vesuvius: streets, baths and stories of an ancient city", "Pompei sotto il Vesuvio: strade, terme e storie di una città antica"),
    ("LBh2QtdlQGg", 783, "/blog/neapol/", "Neapol pěšky: od Španělské čtvrti po metro Toledo", "Naples on foot: from the Spanish Quarter to Toledo metro station", "Napoli a piedi: dai Quartieri Spagnoli alla metro Toledo"),
    ("BVlaMY7bclo", 322, "/blog/positano/", "Do Positana lodí: přes Sorrento do barevných uliček", "To Positano by boat: via Sorrento to its colourful lanes", "A Positano in barca: da Sorrento ai vicoli colorati"),
    ("CLzoSLbxuSQ", 389, "/blog/italie-skryte-klenoty/", "Itálie mimo hlavní proud: od vodní Rasiglie po Sardinii", "Italy off the beaten track: from watery Rasiglia to Sardinia", "L’Italia fuori dai percorsi battuti: da Rasiglia, il borgo dell’acqua, alla Sardegna"),
    ("TmCn6990kEI", 1777, "/zdroje/italske-vanoce-fotografie.html", "Italské Vánoce: Babbo Natale, betlémy a 20 regionálních stolů", "Christmas in Italy: Babbo Natale, nativity scenes and 20 regional tables", "Il Natale in Italia: Babbo Natale, presepi e 20 tavole regionali"),
    ("rkNmYoHXGgQ", 551, "/cestovani/italie/kuchyne.html", "Carbonara se smetanou? Česká úprava a římská tradice", "Carbonara with cream? The Czech version and the Roman tradition", "Carbonara con la panna? La versione ceca e la tradizione romana"),
    ("IlP_gxJYz_E", 551, "/cestovani/italie/kuchyne.html", "Boloňské ragù po česku: v čem se mění suroviny a postup", "Bolognese ragù the Czech way: how the ingredients and method change", "Il ragù alla bolognese alla ceca: cosa cambia negli ingredienti e nel metodo"),
    ("Nuw6haBUDnc", 551, "/cestovani/italie/kuchyne.html", "Proč je risotto krémové? České rizoto a italský postup", "Why is risotto creamy? Czech rizoto and the Italian method", "Perché il risotto è cremoso? Il rizoto ceco e il metodo italiano"),
    ("Vy4qh0jMrno", 284, "/cestovani/italie/italstina/", "Italština na cesty: jak si procvičit dialogy a užitečné fráze", "Italian for travelling: practising dialogues and useful phrases", "Italiano per viaggiare: come esercitare dialoghi e frasi utili"),
]

CESKO = [
    ('PYeCCU9zO0c', 648, '/zdroje/jizni-morava-fotografie.html', 'Jižní Morava: šest zastavení mezi vinicemi a vinnými sklepy', 'South Moravia: six stops among vineyards and wine cellars', 'Moravia meridionale: sei tappe tra vigneti e cantine'),
    ('UZ1MUATWPfc', 720, '/zdroje/krkonosska-sklarska-remesla-fotografie.html', 'Sklo z Krkonoš: nejstarší sklárna, sklářský král a perličky z Poniklé', 'Glass from the Krkonoše: the oldest glassworks, a glassmaking king and Poniklá beads', 'Il vetro dei Monti dei Giganti: la vetreria più antica, un re del vetro e le perline di Poniklá'),
    ('0Tmcj-r4Yd8', 516, '/zdroje/vira-prace-a-odvaha.html', 'Od bílých postav v Lukové až na Ještěd', 'From the white figures of Luková to Ještěd', 'Dalle figure bianche di Luková a Ještěd'),
    ('MfdcNesl33U', 487, '/zdroje/vanoce-na-ceske-vesnici-fotografie.html', 'Vánoce na české vesnici: zvyky, které už skoro nikdo nezná', 'Christmas in Czech villages: customs that are almost forgotten', 'Il Natale nei villaggi cechi: usanze quasi dimenticate'),
    ('awAkfoJgz7A', 466, '/zdroje/kde-se-natacely-pohadky-fotografie.html', 'Kde se natáčely české pohádky?', 'Where were Czech fairy-tale films shot?', 'Dove sono state girate le fiabe del cinema ceco?'),
    ('0uh8kscsrsk', 564, None, 'Ze skalní poustevny do podzemí Koněprus', 'From a rock hermitage to the Koněprusy caves', 'Da un eremo nella roccia alle grotte di Koněprusy'),
    ("KIXA5yxV6-U", 487, "/blog/cesky-raj/", "Český ráj: mezi skalami, Troskami a místy českých pohádek", "Bohemian Paradise: among rocks, Trosky castle and Czech fairy-tale locations", "Paradiso boemo: tra rocce, il castello di Trosky e i luoghi delle fiabe ceche"),
    ("R14zv70M-uE", 727, "/blog/krkonosske-boudy/", "Krkonošské boudy: život v horách, zaniklé domovy a lidské osudy", "Mountain huts of the Krkonoše: life in the mountains, lost homes and human stories", "Le baite dei Monti dei Giganti: vita in montagna, case scomparse e destini umani"),
    ("ojMSQ78NK8A", 523, "/blog/kozakov/", "Kozákov z dronu: rozhledna nad krajinou Českého ráje", "Kozákov from a drone: a lookout tower above the Bohemian Paradise", "Kozákov dal drone: una torre panoramica sul Paradiso boemo"),
    ("BbLW3leadd8", 95, "/blog/rozhledna-u-borovice/", "Rozhledna U Borovice: Roprachtice a Podkrkonoší z dronu", "U Borovice lookout tower: Roprachtice and the Krkonoše foothills from a drone", "La torre U Borovice: Roprachtice e le colline dei Monti dei Giganti dal drone"),
    ("dv-Ez3CWaKg", 324, "/blog/semily-na-kruhach/", "Tenisové kurty Na Kruhách z dronu: pohled na areál a okolí", "Na Kruhách tennis courts from a drone: the grounds and surroundings", "I campi da tennis Na Kruhách dal drone: l’impianto e i dintorni"),
    ("hqDFJFh8dak", 426, "/blog/hoslovicky-mlyn/", "Hoslovický mlýn: život bez elektřiny a práce u mlýnského kola", "Hoslovice mill: life without electricity and work by the mill wheel", "Il mulino di Hoslovice: vita senza elettricità e lavoro alla ruota del mulino"),
    ("CkCXHlf3XI4", 360, "/blog/vodni-mlyny/", "Šest vodních mlýnů v Česku: příběhy života u mlýnského kola", "Six water mills in Czechia: stories of life by the mill wheel", "Sei mulini ad acqua in Cechia: storie di vita alla ruota del mulino"),
    ("ZoYeyDNLXVI", 373, "/blog/rucni-papirna-velke-losiny/", "Velké Losiny: jak se ze starých hadrů vyrábí ruční papír", "Velké Losiny: how handmade paper is made from old rags", "Velké Losiny: come si fa la carta a mano dagli stracci"),
]

EVROPA = [
    ('6oFU7KnNXl8', 1025, '/zdroje/vanocni-cukrovi-fotografie.html', 'Odkud se vzalo naše vánoční cukroví: cesta po Evropě', 'Where our Christmas cookies came from: a journey across Europe', 'Da dove vengono i nostri biscotti di Natale: un viaggio in Europa'),
    ('ZxToo_ahyIE', 262, '/zdroje/monsanto-pohadka-fotografie.html', 'Monsanto: portugalská vesnice, kde jsou balvany součástí domů', 'Monsanto: the Portuguese village where boulders are part of the houses', 'Monsanto: il borgo portoghese dove i massi fanno parte delle case'),
    ('_cTRHSd8zfc', 498, '/zdroje/nejstarsi-vanocni-trhy-fotografie.html', 'Nejstarší vánoční trhy: Drážďany, Norimberk, Vídeň a Praha', 'The oldest Christmas markets: Dresden, Nuremberg, Vienna and Prague', 'I mercatini di Natale più antichi: Dresda, Norimberga, Vienna e Praga'),
    ('rP16Gis79uA', 2886, '/zdroje/recko-skalnate-ostrovy-fotografie.html', 'Řecko bez davů: 9 skalnatých ostrovů Kyklad a Dodekanésu', 'Greece away from the crowds: nine rocky islands in the Cyclades and Dodecanese', 'Grecia lontano dalla folla: nove isole rocciose delle Cicladi e del Dodecaneso'),
    ('JxCUc4Ztz6E', 2691, '/zdroje/recko-zelene-ostrovy-fotografie.html', 'Zelené Řecko bez davů: 6 ostrovů s borovicemi, prameny a stínem', 'Green Greece away from the crowds: six islands with pines, springs and shade', 'Grecia verde lontano dalla folla: sei isole tra pini, sorgenti e ombra'),
    ('8tzRJ9Pltms', 790, '/zdroje/titicaca-film-1-fotografie.html', 'Titicaca 1: Ostrovy z rákosu a chrámy Slunce', 'Titicaca 1: Reed islands and temples of the Sun', 'Titicaca 1: Isole di canne e templi del Sole'),
    ('wbdoqDWC_sI', 836, '/zdroje/titicaca-film-2-fotografie.html', 'Titicaca 2: Kamenná města a mizející jezero', 'Titicaca 2: Stone cities and a disappearing lake', 'Titicaca 2: Città di pietra e un lago che scompare'),
    ("LyomY8K6vxw", 2133, "/blog/evropa-fotograficka-cesta/", "Moje cesty Evropou: města, hory a pobřeží očima řidiče autobusu", "My travels across Europe: cities, mountains and coasts through a bus driver’s eyes", "I miei viaggi in Europa: città, montagne e coste con gli occhi di un autista di autobus"),
    ("6FcCOzXDEZ8", 491, "/blog/s-kapelou-do-nemecka/", "S kapelou do Německa – vzpomínky řidiče autobusu (1998)", "On tour in Germany with a band – a bus driver’s memories (1998)", "In Germania con una band – ricordi di un autista di autobus (1998)"),
    ("dNqBzx2iZoA", 311, "/blog/petrohrad/", "Petrohrad z mých cest: památky, Něva a jízda městem", "St Petersburg from my travels: landmarks, the Neva and a drive through the city", "San Pietroburgo dai miei viaggi: monumenti, la Neva e un giro in città"),
    ("F6gf5psaeN0", 375, "/blog/chorvatsko-skryte-klenoty/", "Chorvatsko jinak: 7 míst od istrijských vesnic po hradby Stonu", "Croatia differently: 7 places from Istrian villages to the walls of Ston", "La Croazia diversa: 7 luoghi dai borghi istriani alle mura di Ston"),
    ("F5LfyoJ--Sw", 413, "/blog/slovinsko-skryte-klenoty/", "Slovinsko mimo hlavní trasy: Soča, horská údolí a kamenný Štanjel", "Slovenia off the main routes: the Soča, mountain valleys and stone-built Štanjel", "La Slovenia fuori dai percorsi principali: l’Isonzo, le valli alpine e Štanjel di pietra"),
    ("x_nxi5Y2FI8", 369, "/blog/francie-skalni-vesnice/", "Francie pod skálou: domy a podzemní farmy v Trôo a Rochemenier", "France beneath the rock: cave houses and underground farms in Trôo and Rochemenier", "La Francia sotto la roccia: case e fattorie sotterranee a Trôo e Rochemenier"),
    ("sbYmp3SHiPA", 365, "/blog/portugalsko-skryte-klenoty/", "Portugalsko jinak: 7 zastavení od kamenných vesnic po Atlantik", "Portugal differently: 7 stops from stone villages to the Atlantic", "Il Portogallo diverso: 7 tappe dai villaggi di pietra all’Atlantico"),
    ("hn1DCEvz7vA", 380, "/blog/spanelsko-skryte-klenoty/", "Španělsko jinak: domy pod skálou, zlaté doly a středověké mosty", "Spain differently: houses under the rock, gold mines and medieval bridges", "La Spagna diversa: case sotto la roccia, miniere d’oro e ponti medievali"),
    ("bSP5eAgbMAQ", 367, "/blog/recko-skryte-klenoty/", "Řecko jinak: kamenné mosty, horské vesnice a zdobené Pyrgi", "Greece differently: stone bridges, mountain villages and decorated Pyrgi", "La Grecia diversa: ponti di pietra, villaggi di montagna e la decorata Pyrgi"),
    ("V2bEV3Rg43Q", 541, "/blog/mista-jako-z-pohadky/", "Místa, která vypadají jako z pohádky — 1. část", "Places that look like a fairy tale — part 1", "Luoghi che sembrano usciti da una fiaba — parte 1"),
    ("DNhGhq8ORxc", 669, "/blog/mista-jako-z-pohadky/", "Místa, která vypadají jako z pohádky — 2. část", "Places that look like a fairy tale — part 2", "Luoghi che sembrano usciti da una fiaba — parte 2"),
]

APLIKACE = [
    ("XOI-wEXWe7o", 413, "/o-mne.html", "Řidič autobusu a vývojář: moje cesty, aplikace a chytrý dům", "Bus driver and developer: my travels, apps and smart home", "Autista di autobus e sviluppatore: i miei viaggi, le app e la casa intelligente"),
    ("UoxSFcJQq3M", 561, "/smart-home/", "Moje chytrá domácnost: jak spolu fungují Homey, kiosek a Config Center", "My smart home: how Homey, the kiosk and Config Center work together", "La mia casa intelligente: come funzionano insieme Homey, il chiosco e Config Center"),
    ("XAASanqGbjU", 601, "/aplikace/budline.html", "Aplikace pro řidiče autobusu: co obsahuje můj BudLine Panel", "An app for bus drivers: what’s inside my BudLine Panel", "Un’app per autisti di autobus: cosa contiene il mio BudLine Panel"),
    ("WMa86-VWYjA", 833, "/finance/", "Od Excelu k vlastní aplikaci: příběh mojí Účetní knihy", "From Excel to my own app: the story of my Ledger", "Da Excel a un’app tutta mia: la storia del mio Libro contabile"),
    ("Tdi3HKUyo_0", 959, "/aplikace/ucetni-kniha.html", "Vlastní aplikace na finance: co obsahuje moje Účetní kniha", "My own finance app: what’s inside my Ledger", "La mia app per le finanze: cosa contiene il mio Libro contabile"),
    ("b6xPpSYp3Wc", 526, "/aplikace/portfolio-tracker.html", "Jak si eviduji investice: moje aplikace Portfolio Tracker", "How I track my investments: my Portfolio Tracker app", "Come tengo traccia degli investimenti: la mia app Portfolio Tracker"),
    ("YKYiV06uLXA", 603, "/aplikace/italia-travel.html", "Jak si plánuji Itálii: moje aplikace na trasu, rozpočet a rezervace", "How I plan Italy: my app for routes, budget and bookings", "Come pianifico l’Italia: la mia app per itinerari, budget e prenotazioni"),
    ("LRdEcUqsGA8", 538, "/aplikace/krabickova-dieta.html", "Od jídelníčku k nákupu: prohlídka mého Meal Planneru", "From meal plan to shopping: a tour of my Meal Planner", "Dal menu alla spesa: un giro nel mio Meal Planner"),
    ("OPo5rNEVqGU", 527, "/aplikace/auto-vyber.html", "Jak si porovnávám ojetiny: prohlídka mé aplikace AUTO VÝBĚR", "How I compare used cars: a tour of my AUTO VÝBĚR app", "Come confronto le auto usate: un giro nella mia app AUTO VÝBĚR"),
    ("fHyILzTIdh8", 563, "/aplikace/sbirka.html", "Sbírky v jedné aplikaci: katalog a přehled v mém Collection", "Collections in one app: catalogue and overview in my Collection", "Le collezioni in un’unica app: catalogo e panoramica nel mio Collection"),
    ("fGLFL5o2yro", 474, "/aplikace/tenispark.html", "TenisPark: moje aplikace na kurty, rezervace a sklad", "TenisPark: my app for courts, bookings and stock", "TenisPark: la mia app per campi, prenotazioni e magazzino"),
    ("-40NlRmH9BU", 425, "/aplikace/config-center.html", "Jak si nastavuji chytrý dům: prohlídka mého Config Centeru", "How I configure my smart home: a tour of my Config Center", "Come configuro la mia casa intelligente: un giro nel mio Config Center"),
    ("9kF7CKShHTk", 465, "/aplikace/energy-dashboard.html", "Spotřeba domu na jednom místě: můj Energy Dashboard v testovací ukázce", "Home energy use in one place: my Energy Dashboard in a test demo", "I consumi di casa in un unico posto: il mio Energy Dashboard in una demo di prova"),
    ("FfN7uIPu0Zw", 596, "/aplikace/rpi-kiosk.html", "Chytrý dům na jednom displeji: můj kiosek na Raspberry Pi", "A smart home on one screen: my Raspberry Pi kiosk", "La casa intelligente su un solo schermo: il mio chiosco su Raspberry Pi"),
    ("L_fLogo7EJI", 132, "/ai-davinci-resolve.html", "Stříhám video s Claude v DaVinci Resolve – nastavení MCP krok za krokem", "Editing video with Claude in DaVinci Resolve – MCP setup step by step", "Monto video con Claude in DaVinci Resolve – configurazione MCP passo dopo passo"),
]
