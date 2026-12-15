/* Obsah české verze. ID receptů a regionů tvoří jejich stálé adresy. */
(() => {
  const italia = 'https://www.italia.it/en/italy/things-to-do/italian-cuisine-unesco-heritage';
  const pasta = 'https://www.italia.it/en/italy/things-to-do/pasta-types-italian-formats-and-recipes';
  const cucina = 'https://cestovatel69.cz/cestovani/italie/kuchyne.html';
  const travel = 'https://cestovatel69.cz/cestovani/italie/';
  const source = (title, url) => ({ title, url });

  const regions = [
    ['abruzzo', 13, 'Abruzzo', 'Abruzzo', 'Mezi Apeninami a Jadranem se potkává pastevecká kuchyně s rybářskou. V horách stojí za ochutnání úzké špízy arrosticini z ovčího masa.', 'ovčí maso · šafrán · čočka', 'arrosticini, spaghetti alla chitarra', 'https://www.italia.it/en/abruzzo/things-to-do/abruzzo-food-products-and-dishes-the-guide'],
    ['apulie', 16, 'Apulie', 'Puglia', 'Orecchiette svým prohnutím zachytí kousky natě cime di rapa i kapky oleje. Olivový olej, zelenina a pšenice patří k základům místní kuchyně.', 'olivový olej · tvrdá pšenice · cime di rapa', 'orecchiette alle cime di rapa', italia],
    ['basilicata', 17, 'Basilicata', 'Basilicata', 'Usušené papriky cruschi ze Senise se krátce osmaží, aby křupaly. Podávají se samostatně nebo jako výrazný doplněk těstovin a dalších jídel.', 'papriky ze Senise · fazole ze Sarconi · chléb', 'těstoviny s peperoni cruschi', 'https://www.italia.it/en/basilicata/things-to-do/typical-food-and-dishes-in-basilicata-italy'],
    ['emilia-romagna', 8, 'Emilia-Romagna', 'Emilia-Romagna', 'V Boloni se ragù podává mimo jiné s čerstvými vaječnými tagliatelle. Tortellini v horkém vývaru jsou dalším příkladem toho, kolik podob tu má jedna těstovinová placka.', 'vejce · Parmigiano Reggiano · maso', 'tagliatelle al ragù, tortellini in brodo', 'https://www.italia.it/en/emilia-romagna/things-to-do/typical-food-and-dishes-in-emilia-italy'],
    ['furlansko-julske-benatsko', 6, 'Furlansko-Julské Benátsko', 'Friuli-Venezia Giulia', 'Pod Alpami se suší šunka v San Daniele. V Terstu a okolí se peče presnitz, svinuté pečivo s náplní z ořechů a sušeného ovoce.', 'sušená šunka · ořechy · sušené ovoce', 'presnitz, těstoviny s uzeným pstruhem', 'https://www.italia.it/it/friuli-venezia-giulia/cosa-fare/prodotti-piatti-tipici-friuli-venezia-giulia'],
    ['kalabrie', 18, 'Kalábrie', 'Calabria', 'Pálivá roztíratelná ’nduja dodá těstovinám chuť i barvu. V přímořském Pizzu se zase proslavila kulatá plněná zmrzlina tartufo.', 'chilli · vepřové maso · kakao', 'těstoviny s ’ndujou, tartufo di Pizzo', 'https://www.italia.it/it/calabria/cosa-fare/prodotti-piatti-tipici-calabresi'],
    ['kampanie', 15, 'Kampánie', 'Campania', 'Neapol je spojená s pizzou. Na Sorrentském poloostrově se gnocchi zapékají s rajčaty, bazalkou a mozzarellou.', 'rajčata · mozzarella · bazalka', 'pizza napoletana, gnocchi alla sorrentina', pasta],
    ['lazio', 12, 'Lazio', 'Lazio', 'K římským těstovinám patří pecorino, pepř a guanciale. Amatriciana je spojená s městem Amatrice a v Římě zdomácněla.', 'guanciale · pecorino · vejce', 'carbonara, amatriciana, cacio e pepe', pasta],
    ['ligurie', 7, 'Ligurie', 'Liguria', 'Janovské pesto spojuje bazalku, olivový olej, piniové oříšky a dva tvrdé sýry. Do pokrmu s trofie se v domácnostech přidávají také brambory a zelené fazolky.', 'bazalka · olivový olej · piniové oříšky', 'trofie al pesto', 'https://www.mangiareinliguria.it/pesto-genovese/pesto-genovese-recipe'],
    ['lombardie', 3, 'Lombardie', 'Lombardia', 'V milánském rizotu dává šafrán rýži její vůni a zlatou barvu. V kuchyni nížin severu má větší roli máslo než v mnoha částech jihu.', 'rýže · šafrán · máslo', 'risotto alla milanese', italia],
    ['marche', 11, 'Marche', 'Marche', 'Kraj mezi Apeninami a mořem má kuchyni vnitrozemskou i přímořskou. V Ascoli Piceno se podávají velké olivy plněné masem, obalené a smažené.', 'olivy · maso · ryby', 'olive all’ascolana', 'https://www.italia.it/en/marche/things-to-do/marche-food-products-and-dishes-the-guide'],
    ['molise', 14, 'Molise', 'Molise', 'Pasteveckou tradici připomínají staré stezky tratturi a jídla ze skopového. Fusilli alla molisana se podávají s masovou omáčkou.', 'jehněčí · klobása · mouka', 'fusilli alla molisana', 'https://www.italia.it/en/molise/guide-history-facts'],
    ['piemont', 1, 'Piemont', 'Piemonte', 'V oblasti Langhe patří k místní kuchyni lískové ořechy a lanýže. Bagna càuda je teplá česneková omáčka s ančovičkami, do které se namáčí zelenina.', 'lískové ořechy · ančovičky · česnek', 'bagna càuda', 'https://www.italia.it/en/piedmont/things-to-do/products-typical-dishes-piemonte'],
    ['sardinie', 20, 'Sardinie', 'Sardegna', 'Ovčí sýry a brambory tvoří náplň jedné z podob culurgiones z oblasti Ogliastra. Na taštičkách je nápadný spoj, který připomíná klas.', 'brambory · ovčí sýr · máta', 'culurgiones', italia],
    ['sicilie', 19, 'Sicílie', 'Sicilia', 'V Katánii se k těstovinám alla Norma přidává smažený lilek a slaná vyzrálá ricotta. O tom, jak jídlo dostalo jméno, se vypráví několik příběhů.', 'lilek · rajčata · ricotta salata', 'pasta alla Norma, arancini', 'https://www.visitsicily.info/ricetta/pasta-alla-norma/'],
    ['toskansko', 9, 'Toskánsko', 'Toscana', 'I včerejší chléb může být základem hlavního jídla. S rajčaty, bazalkou a olejem z něj v Toskánsku připravují studenou panzanellu nebo hustou pappa al pomodoro.', 'chléb · rajčata · olivový olej', 'panzanella, pappa al pomodoro, ribollita', 'https://www.visittuscany.com/en/ideas/florence-food-guide/'],
    ['tridentsko-horni-adize', 4, 'Tridentsko-Horní Adiže', 'Trentino-Alto Adige/Südtirol', 'Chlebové knedlíky canederli, v Jižním Tyrolsku Knödel, odrážejí společnou alpskou kuchyni. Mohou přijít na stůl ve vývaru nebo s máslem podle druhu.', 'chléb · mléko · vejce', 'canederli', pasta],
    ['umbrie', 10, 'Umbrie', 'Umbria', 'Ve vnitrozemí se vaří z luštěnin, zeleniny a domácích těstovin. Okolí Norcie je spojeno s černými lanýži a uzenářským řemeslem.', 'luštěniny · olivový olej · černé lanýže', 'těstoviny s černým lanýžem', 'https://www.italia.it/it/umbria/cosa-fare/prodotti-piatti-tipici-umbri'],
    ['udoli-aosty', 2, 'Údolí Aosty', 'Valle d’Aosta/Vallée d’Aoste', 'V alpských údolích má důležité místo mléko a sýr Fontina. Z něj se připravuje hustá valdostanská fonduta.', 'sýr Fontina · mléko · vejce', 'fonduta valdostana', 'https://www.italia.it/it/valle-aosta/cosa-fare/prodotti-piatti-tipici-valle-aosta'],
    ['benatsko', 5, 'Benátsko', 'Veneto', 'Benátský baccalà mantecato vzniká z usušené tresky zpracované s olejem do jemné hmoty. Na stole se objevuje třeba s opečenou polentou.', 'sušená treska · kukuřičná krupice · olivový olej', 'baccalà mantecato', italia]
  ].map(([id, code, cs, it, intro, ingredients, dishes, url]) => ({ id, code, cs, it, intro, ingredients, dishes, url }));
  const originalRegionSlugs = {
    'udoli-aosty': 'valle-aosta',
    'tridentsko-horni-adize': 'trentino-alto-adige',
    'furlansko-julske-benatsko': 'furlansko'
  };
  const video = (title, id) => source(title + ' · Luďkovo video', 'https://www.youtube.com/watch?v=' + id);
  const journeys = {
    'toskansko': [source('Luďkovo Toskánsko a fotogalerie', travel + 'toskansko/'), video('Pěší prohlídka Sieny', 'yaCG9vW9E8s')],
    'ligurie': [source('Lerici a Golfo dei Poeti', travel + 'liguria/'), source('Pesto v Luďkově kuchyni', cucina)],
    'lazio': [source('Řím na fotografiích', travel + 'roma/'), source('Luďkova italská kuchyně', cucina)],
    'benatsko': [source('Benátky na Luďkových fotografiích', travel + 'benatky/'), video('Benátky', '1yQyAeOyAcc')],
    'kampanie': [source('Neapol a jih v Luďkově galerii', travel + 'jih/'), video('Pompeje – stopy života pod Vesuvem', 'GFPBv5M4aZI')],
    'lombardie': [source('Milán a severní jezera na fotografiích', travel + 'sever/')],
    'emilia-romagna': [video('Muzea Ferrari v Modeně a Maranellu', 'ZPBAu8_OK2c')]
  };
  for (const region of regions) {
    const slug = originalRegionSlugs[region.id] || region.id;
    journeys[region.id] = [source(region.cs + ' v Luďkově průvodci', travel + 'regiony/' + slug + '/'), ...(journeys[region.id] || [])];
  }

  const introVideo = (id, cues) => ({ intro: {
    video: './media/' + id + '-uvod.mp4',
    captions: './media/' + id + '-uvod.vtt',
    source: '../../../zdroje/kucharka-' + id + '-fotografie.html',
    cues
  } });
  const guides = {
    sofia: {
      name: 'Sofia', role: 'Kuchařka',
      look: 'Volně svázané tmavé vlnité vlasy, krémová lněná košile a vínová zástěra.',
      media: { cs: introVideo('sofia', [
        [0, 1.25, 'Jsem Sofia.'],
        [1.38, 4.3, 'U receptů ti ukážu,\nco si připravit předem'],
        [4.3, 7.95, 'a podle čeho poznáš, že je čas\npřejít k dalšímu kroku.'],
        [8.18, 11.04, 'Začneme toskánským\nsalátem panzanella.']
      ]), en: null, it: null },
      intro: 'Jsem Sofia. U receptů ti ukážu, co si připravit předem a podle čeho poznáš, že je čas přejít k dalšímu kroku. Začneme toskánským salátem panzanella.',
      recipe: 'Na panzanellu vezmi chléb, který už trochu ztvrdl. Namoč ho krátce a vymačkej, dokud z něj voda přestane kapat. Pak zálivku natáhne chléb a salát nezůstane vodnatý.',
      region: 'Když po cestě ze Sieny zastavíš na oběd, hledej na jídelním lístku jídla z chleba. V létě zkus panzanellu. Na chladnější den se hodí ribollita s fazolemi a černou kapustou. V obou jídlech poznáš, jak se tu umělo využít i včerejší pečivo.'
    }
  };

  const ingredient = (name, amount, unit = '', options = {}) => ({ name, amount, unit, ...options });
  const step = (title, text, minutes = 0, picture) => ({ title, text, minutes, picture });
  const bread = 'V chlebu je pšenice (lepek). Podle výrobku může obsahovat další alergeny.';
  const recipes = [
    {
      id: 'panzanella', cs: 'Toskánský chlebový salát', it: 'Panzanella', regions: ['toskansko'],
      type: 'Salát', difficulty: 'Snadná', prep: 30, cook: 0, rest: 0, portions: 4, image: 'panzanella.webp', guide: 'sofia',
      intro: 'Toskánský letní salát ze staršího chleba, zralých rajčat a bazalky. Tahle domácí verze přidává okurku a červenou cibuli.',
      origin: 'V Toskánsku se složení mění od rodiny k rodině. Chléb zachytí šťávu z rajčat a unese výraznější zálivku než listový salát.',
      ingredients: [
        ingredient('starší pšeničný chléb', 350, 'g'), ingredient('zralá rajčata', 220, 'g'), ingredient('okurka', 200, 'g'),
        ingredient('červená cibule', 90, 'g'), ingredient('čerstvá bazalka', null), ingredient('extra panenský olivový olej', null),
        ingredient('bílý vinný ocet', 60, 'g'), ingredient('jemná sůl', null), ingredient('černý pepř', null),
        ingredient('studená voda', 250, 'ml', { shop: false })
      ],
      steps: [
        step('Připrav zeleninu', 'Rajčata nakrájej na kousky. Oloupanou okurku podélně rozkroj a nakrájej na tenké půlměsíčky, oloupanou cibuli na jemné plátky.'),
        step('Změkči chléb', 'Chléb nakrájej na větší kostky a v míse ho promíchej s octem a částí vody. Zbytek vody přilévej podle toho, jak rychle ji chléb vsakuje. Nech ho změknout.'),
        step('Zamíchej salát', 'K chlebu přidej cibuli, okurku a rajčata. Opatrně promíchej, natrhej navrch bazalku a dochuť solí, pepřem a olivovým olejem.'),
        step('Nech propojit chutě', 'Salát zakryj a dej do lednice do podávání. Na stole ho ještě jednou lehce promíchej.')
      ],
      tip: 'Vodu přidávej postupně. Kostky chleba mají změknout a udržet tvar.',
      substitute: 'Místo nesoleného toskánského chleba použij pevný světlý kváskový chléb a sůl přidávej až po ochutnání.',
      allergens: bread + ' U vinného octa se podívej na údaj o siřičitanech.',
      sources: [source('Visit Tuscany – tradice a rodinné varianty', 'https://www.visittuscany.com/en/recipes/panzanella-recipe-juls-kitchen/'), source('GialloZafferano – inspirace', 'https://ricette.giallozafferano.it/Panzanella.html')]
    },
    {
      id: 'pappa-al-pomodoro', cs: 'Chlebová polévka s rajčaty', it: 'Pappa al pomodoro', regions: ['toskansko'],
      type: 'Polévka', difficulty: 'Snadná', prep: 20, cook: 40, rest: 15, portions: 4, tone: 'tomato',
      intro: 'Hustá toskánská polévka, ve které starší chléb nasákne rajčaty a zčásti se rozvaří.',
      origin: 'V Toskánsku existují verze s bazalkou i šalvějí, s vodou i vývarem. Tady chuť staví na bazalce, česneku a olivovém oleji.',
      ingredients: [
        ingredient('starší pšeničný chléb', 300, 'g'), ingredient('drcená rajčata v konzervě', 800, 'g'),
        ingredient('česnek', 1, 'stroužky'), ingredient('extra panenský olivový olej', null),
        ingredient('čerstvá bazalka', null), ingredient('voda', null, '', { note: 'podle hustoty', shop: false }),
        ingredient('jemná sůl', null)
      ],
      steps: [
        step('Rozvoň česnek', 'Česnek nakrájej na tenké plátky a krátce ho zahřej v olivovém oleji. Jakmile zavoní, přidej drcená rajčata a špetku soli.'),
        step('Zpracuj rajčatový základ', 'Rajčata nech mírně probublávat přes půl hodiny. Mezitím chléb nakrájej na plátky a rozpul je. Podle hustoty přilij k rajčatům trochu vody.', 35),
        step('Přidej chléb', 'Chléb ponoř do omáčky a vařečkou ho lehce přitlač. Hrnec přiklop, stáhni z plotny a nech chléb nasáknout.', 15),
        step('Dokonči čerstvou bazalkou', 'Vrať hrnec na mírný oheň a pět minut míchej, až se chléb rozpadne. Podle potřeby přilij vodu. Odstav, osol a vmíchej bazalku a olivový olej.', 5)
      ],
      tip: 'Hustá směs se snadno chytá dna. Přidávej tekutinu po troškách a dno pravidelně projeď vařečkou.',
      substitute: 'Drcená rajčata lze v sezoně nahradit velmi zralými oloupanými rajčaty. Vodu pak přilévej podle jejich šťavnatosti.',
      allergens: bread,
      sources: [source('Visit Tuscany – toskánské varianty a inspirace', 'https://www.visittuscany.com/en/recipes/pappa-pomodoro-recipe/')]
    },
    {
      id: 'trofie-al-pesto', cs: 'Trofie s janovským pestem', it: 'Trofie al pesto', regions: ['ligurie'],
      type: 'Těstoviny', difficulty: 'Snadná', prep: 15, cook: 12, rest: 0, portions: 4, tone: 'basil',
      intro: 'Ligurské krátké těstoviny s čerstvým bazalkovým pestem. V této domácí verzi se vaří také s bramborami a fazolkami.',
      origin: 'Janovské konsorcium uvádí sedm základních surovin pro pesto. Brambory a fazolky se vaří s těstovinami a do samotné omáčky se nedrtí.',
      ingredients: [
        ingredient('trofie', 360, 'g'), ingredient('čerstvá bazalka', 40, 'g'), ingredient('piniové oříšky', 25, 'g'),
        ingredient('česnek', 1, 'stroužky'), ingredient('Parmigiano Reggiano', 45, 'g'), ingredient('pecorino Fiore Sardo', 20, 'g'),
        ingredient('extra panenský olivový olej', 65, 'ml'), ingredient('brambory', 180, 'g'),
        ingredient('zelené fazolky', 160, 'g'), ingredient('jemná sůl', null)
      ],
      steps: [
        step('Rozetři základ pesta', 'Bazalku opláchni a důkladně osuš. V hmoždíři rozmělněním česneku, pinií a špetky soli připrav jemnou pastu.'),
        step('Zapracuj bazalku a sýr', 'Přidávej menší hrsti listů a třením je spoj se základem. Vmíchej oba nastrouhané sýry a olej přilévej, až vznikne hustá omáčka.'),
        step('Uvař trofie se zeleninou', 'Brambory nakrájej na centimetrové kostky a fazolky zkrať na sousta. V osolené vodě načasuj trofie podle obalu tak, aby brambory měly asi 12 minut a fazolky 6 minut. Začni surovinou, jejíž vaření má trvat nejdéle.', 6),
        step('Promíchej mimo sporák', 'Odlož si naběračku vody z těstovin. Scezené trofie se zeleninou promíchej v míse s pestem. Je-li omáčka příliš hustá, postupně přidávej odloženou vodu.')
      ],
      tip: 'Pesto míchej mimo rozpálenou pánev. Vodu z těstovin přidávej nejdřív po lžících.',
      substitute: 'Pokud nemáš trofie, použij například linguine. Při použití mixéru pracuj krátkými pulzy v chladné nádobě.',
      allergens: 'Pšenice (lepek) v těstovinách a mléko v sýrech. Recept obsahuje také piniové oříšky.',
      sources: [source('Konsorcium janovského pesta – složení a podávání', 'https://www.mangiareinliguria.it/pesto-genovese/pesto-genovese-recipe'), source('GialloZafferano – inspirace', 'https://ricette.giallozafferano.it/Pesto-alla-Genovese.html')]
    },
    {
      id: 'pasta-alla-norma', cs: 'Těstoviny s lilkem a slanou ricottou', it: 'Pasta alla Norma', regions: ['sicilie'],
      type: 'Těstoviny', difficulty: 'Střední', prep: 15, cook: 25, rest: 0, portions: 4, tone: 'aubergine',
      intro: 'Katánské těstoviny s rajčatovou omáčkou, dozlatova usmaženým lilkem a strouhanou ricottou salata.',
      origin: 'Název se dává do souvislosti s Belliniho operou Norma. Sicilský turistický portál uvádí několik různých verzí, jak jméno vzniklo.',
      ingredients: [
        ingredient('rigatoni', 360, 'g'), ingredient('lilek', 500, 'g'), ingredient('rajčatová passata', 500, 'g'),
        ingredient('česnek', 2, 'stroužky'), ingredient('ricotta salata', 90, 'g'), ingredient('čerstvá bazalka', 8, 'g'),
        ingredient('extra panenský olivový olej', 25, 'ml'), ingredient('olej na smažení', null, '', { note: 'podle velikosti pánve' }),
        ingredient('jemná sůl', null)
      ],
      steps: [
        step('Dej vařit omáčku', 'V kastrolu zahřej olivový olej s česnekem. Jakmile se rozvoní, přilij passatu a nech ji 15–18 minut mírně probublávat, až lehce zhoustne. Soli přidej málo, ricotta je slaná.', 18),
        step('Osmaž lilek', 'Lilek nakrájej na menší plátky a osuš. Na pánvi smaž v oleji po dávkách, až budou plátky měkké uvnitř a zlaté po okrajích. Přenes je na papírovou utěrku.'),
        step('Uvař těstoviny', 'Rigatoni uvař v osolené vodě podle obalu. Před scezením si nech trochu vody a podle hustoty jí nařeď omáčku.'),
        step('Nandávej na talíře', 'Promíchej těstoviny s omáčkou a částí lilku. Zbylý lilek rozděl na porce a přidej nastrouhanou ricottu salata a bazalku.')
      ],
      tip: 'Plátky smaž v jedné vrstvě. V přeplněné pánvi se olej ochladí a lilek hůř zlátne.',
      substitute: 'Lilek lze připravit i v troubě jako domácí úpravu. Pokud neseženeš ricottu salata, můžeš použít trochu vyzrálého ovčího sýra, který bude chuťově jiný.',
      allergens: 'Pšenice (lepek) v těstovinách a mléko v ricottě.',
      sources: [source('Visit Sicily – Katánie, název a tradiční složení', 'https://www.visitsicily.info/ricetta/pasta-alla-norma/'), source('GialloZafferano – inspirace', 'https://www.giallozafferano.com/recipes/Pasta-alla-Norma.html')]
    },
    {
      id: 'risotto-alla-milanese', cs: 'Milánské šafránové rizoto', it: 'Risotto alla milanese', regions: ['lombardie'],
      type: 'Rizoto', difficulty: 'Střední', prep: 10, cook: 25, rest: 0, portions: 4, image: 'risotto-milanese.webp',
      imageCredit: { label: 'Foto · Luděk Budinský', url: cucina, alt: 'Luďkovo doma připravené šafránové rizoto' },
      intro: 'Domácí podoba milánského rizota se šafránem a parmazánem. Vývar přilévej po dávkách a před podáváním vmíchej studené máslo.',
      origin: 'Milánské rizoto se podává vláčné, s pevnými zrny. Lombardský soupis receptů uvádí i historické varianty s morkem. Tato domácí verze ho vynechává.',
      ingredients: [
        ingredient('rýže Carnaroli', 320, 'g'), ingredient('hovězí vývar', 1100, 'ml'),
        ingredient('žlutá cibule', 60, 'g'), ingredient('šafrán v nitkách', 0.15, 'g'),
        ingredient('máslo', 55, 'g'), ingredient('Parmigiano Reggiano', 60, 'g'), ingredient('jemná sůl', null)
      ],
      steps: [
        step('Zahřej vývar a šafrán', 'Vývar udržuj těsně pod bodem varu. Trochu ho odeber do hrnku, přidej šafrán a nech louhovat, než připravíš rýži.'),
        step('Orestuj cibuli a rýži', 'V kastrolu nech na části másla zesklovatět jemně krájenou cibuli. Vsyp rýži a za míchání ji asi dvě minuty zahřívej.'),
        step('Přilévej vývar po naběračkách', 'Přidej první dávku vývaru a udržuj mírný var. Další přilévej, když po přejetí vařečkou na okamžik zahlédneš dno. Po asi dvanácti minutách přidej výluh se šafránem a pokračuj, až budou zrna na skus.', 12),
        step('Vmíchej máslo a sýr', 'Odstav hrnec a rozmíchej v rýži zbylé studené máslo a strouhaný sýr. Ochutnej a podle potřeby dosol. Pokud je rizoto husté, přidej trochu horkého vývaru. Na teplém talíři se má při naklonění pomalu rozlévat.')
      ],
      tip: 'Rizoto podávej hned na teplých talířích. Nečekej, až se poslední dávka vývaru vstřebá do sucha.',
      substitute: 'Místo Carnaroli lze použít Arborio. Zeleninový vývar je možná domácí obměna a změní chuť.',
      allergens: 'Mléko v másle a parmazánu. Hovězí vývar může podle složení obsahovat například celer.',
      sources: [source('ERSAF Lombardia – milánské rizoto a jeho varianty', 'https://www.ersaf.lombardia.it/wp-content/uploads/2023/07/Nuovo-Codice-Cucina-Lombarda_13383_769.pdf'), source('GialloZafferano – inspirace', 'https://www.giallozafferano.com/recipes/Risotto-alla-milanese-con-zafferano.html')]
    }
  ];

  const pagesVideos = new Set(["spaghetti-alla-carbonara", "panzanella", "pappa-al-pomodoro", "trofie-al-pesto", "risotto-alla-milanese", "ragu-alla-bolognese", "bucatini-all-amatriciana", "pizza-margherita-domaci", "insalata-caprese", "tiramisu-treviso", "focaccia-barese", "caponata-siciliana"]);
  const videoRelease = "https://github.com/bludek69-lgtm/osobni/releases/download/kucharka-videa-2026-12-15/";
  const recipeVideos = Object.fromEntries([
    ['spaghetti-alla-carbonara', 'CARBONARA', 'carbonara-se-sofii'],
    ['panzanella', 'PANZANELLA', 'panzanella-se-sofii'],
    ['pappa-al-pomodoro', 'PAPPA-POMODORO', 'pappa-al-pomodoro-se-sofii'],
    ['trofie-al-pesto', 'TROFIE-PESTO', 'trofie-al-pesto-se-sofii'],
    ['risotto-alla-milanese', 'RISOTTO', 'risotto-se-sofii-085'],
    ['ragu-alla-bolognese', 'RAGU', 'tagliatelle-se-sofii'],
    ['bucatini-all-amatriciana', 'AMATRICIANA', 'amatriciana-se-sofii'],
    ['pizza-margherita-domaci', 'PIZZA-MARGHERITA', 'pizza-margherita-se-sofii'],
    ['insalata-caprese', 'CAPRESE', 'insalata-caprese-se-sofii'],
    ['tiramisu-treviso', 'TIRAMISU', 'tiramisu-se-sofii-085'],
    ['focaccia-barese', 'FOCACCIA-BARESE', 'focaccia-barese-se-sofii'],
    ['caponata-siciliana', 'CAPONATA', 'caponata-siciliana-se-sofii'],
    ['rigatoni-alla-gricia', 'RIGATONI-ALLA-GRICIA', 'rigatoni-alla-gricia-se-sofii'],
    ['friselle-al-pomodoro', 'FRISELLE-AL-POMODORO', 'friselle-al-pomodoro-se-sofii'],
    ['piadina-romagnola', 'PIADINA-ROMAGNOLA', 'piadina-romagnola-se-sofii'],
    ['focaccia-genovese', 'FOCACCIA-GENOVESE', 'focaccia-genovese-se-sofii'],
    ['pasta-alla-norma', 'PASTA-ALLA-NORMA', 'pasta-alla-norma-se-sofii'],
    ['cannoli-siciliani', 'CANNOLI-SICILIANI', 'cannoli-siciliani-se-sofii'],
    ['torta-al-testo', 'TORTA-AL-TESTO', 'torta-al-testo-se-sofii'],
    ['grissini-stirati-torinesi', 'GRISSINI-STIRATI-TORINESI', 'grissini-stirati-torinesi-se-sofii'],
    ['bagnet-verd', 'BAGNET-VERD', 'bagnet-verd-se-sofii'],
    ['pici-all-aglione', 'PICI-ALL-AGLIONE', 'pici-all-aglione-se-sofii'],
    ['castagnaccio', 'CASTAGNACCIO', 'castagnaccio-se-sofii'],
    ['farinata-di-ceci', 'FARINATA-DI-CECI', 'farinata-di-ceci-se-sofii'],
    ['gnocchi-molisani-al-pomodoro', 'GNOCCHI-MOLISANI-AL-POMODORO', 'gnocchi-molisani-al-pomodoro-se-sofii'],
    ['gnocchi-sorrentina', 'GNOCCHI-SORRENTINA', 'gnocchi-sorrentina-se-sofii'],
    ['tortellini-in-brodo', 'TORTELLINI-IN-BRODO', 'tortellini-in-brodo-se-sofii'],
    ['cremini-fritti-marchigiani', 'CREMINI-FRITTI-MARCHIGIANI', 'cremini-fritti-marchigiani-se-sofii'],
    ['bagna-caoda', 'BAGNA-CAODA', 'bagna-caoda-se-sofii'],
    ['fagioli-all-uccelletto', 'FAGIOLI-ALL-UCCELLETTO', 'fagioli-all-uccelletto-se-sofii'],
    ['acquasale-lucana', 'ACQUASALE-LUCANA', 'acquasale-lucana-se-sofii'],
    ['cavatelli-carne-maiale-molise', 'CAVATELLI-CARNE-MAIALE-MOLISE', 'cavatelli-carne-maiale-molise-se-sofii'],
    ['gnocco-fritto-emiliano', 'GNOCCO-FRITTO-EMILIANO', 'gnocco-fritto-emiliano-se-sofii'],
    ['focaccia-di-recco', 'FOCACCIA-DI-RECCO', 'focaccia-di-recco-se-sofii'],
    ['ossobuco-alla-milanese', 'OSSOBUCO-ALLA-MILANESE', 'ossobuco-alla-milanese-se-sofii'],
    ['tortelli-di-zucca-mantovani', 'TORTELLI-DI-ZUCCA-MANTOVANI', 'tortelli-di-zucca-mantovani-se-sofii'],
    ['agnolotti-del-plin', 'AGNOLOTTI-DEL-PLIN', 'agnolotti-del-plin-se-sofii'],
    ['gubana-valli-natisone', 'GUBANA-VALLI-NATISONE', 'gubana-valli-natisone-se-sofii'],
    ['fritulis-friulane', 'FRITULIS-FRIULANE', 'fritulis-friulane-se-sofii'],
    ['pasta-e-fagioli-molise', 'PASTA-E-FAGIOLI-MOLISE', 'pasta-e-fagioli-molise-se-sofii'],
    ['culurgiones-ogliastrini', 'CULURGIONES-OGLIASTRINI', 'culurgiones-ogliastrini-se-sofii'],
    ['seadas-sarde', 'SEADAS-SARDE', 'seadas-sarde-se-sofii'],
    ['scrippelle-mbusse', 'SCRIPPELLE-MBUSSE', 'scrippelle-mbusse-se-sofii'],
    ['cartellate-al-vincotto', 'CARTELLATE-AL-VINCOTTO', 'cartellate-al-vincotto-se-sofii'],
    ['ragu-napoletano', 'RAGU-NAPOLETANO', 'ragu-napoletano-se-sofii'],
    ['ribollita', 'RIBOLLITA', 'ribollita-se-sofii'],
    ['acquacotta-maremmana', 'ACQUACOTTA-MAREMMANA', 'acquacotta-maremmana-se-sofii'],
    ['carciofi-alla-romana', 'CARCIOFI-ALLA-ROMANA', 'carciofi-alla-romana-se-sofii'],
    ['suppli-al-telefono', 'SUPPLI-AL-TELEFONO', 'suppli-al-telefono-se-sofii'],
    ['ciambelline-al-vino', 'CIAMBELLINE-AL-VINO', 'ciambelline-al-vino-se-sofii'],
    ['panzerotti-baresi', 'PANZEROTTI-BARESI', 'panzerotti-baresi-se-sofii'],
    ['flantze-valdostana', 'FLANTZE-VALDOSTANA', 'flantze-valdostana-se-sofii'],
    ['tartiflette-valdigne', 'TARTIFLETTE-VALDIGNE', 'tartiflette-valdigne-se-sofii'],
    ['baci-di-dama', 'BACI-DI-DAMA', 'baci-di-dama-se-sofii'],
    ['tortel-de-patate', 'TORTEL-DE-PATATE', 'tortel-de-patate-se-sofii'],
    ['frico-carnico', 'FRICO-CARNICO', 'frico-carnico-se-sofii'],
    ['frittata-erbe-friulana', 'FRITTATA-ERBE-FRIULANA', 'frittata-erbe-friulana-se-sofii'],
    ['zuppa-inglese-emiliana', 'ZUPPA-INGLESE-EMILIANA', 'zuppa-inglese-emiliana-se-sofii'],
    ['pizzetta-sfoglia-cagliaritana', 'PIZZETTA-SFOGLIA-CAGLIARITANA', 'pizzetta-sfoglia-cagliaritana-se-sofii'],
    ['pasta-con-le-sarde', 'PASTA-CON-LE-SARDE', 'pasta-con-le-sarde-se-sofii'],
    ['pasticciotto-leccese', 'PASTICCIOTTO-LECCESE', 'pasticciotto-leccese-se-sofii'],
    ['ciambotta-lucana', 'CIAMBOTTA-LUCANA', 'ciambotta-lucana-se-sofii'],
    ['pitta-catanzarese', 'PITTA-CATANZARESE', 'pitta-catanzarese-se-sofii'],
    ['pipi-malangiani-e-patati', 'PIPI-MALANGIANI-E-PATATI', 'pipi-malangiani-e-patati-se-sofii'],
    ['melanzane-ripiene-calabresi', 'MELANZANE-RIPIENE-CALABRESI', 'melanzane-ripiene-calabresi-se-sofii'],
    ['stocco-mammolese', 'STOCCO-MAMMOLESE', 'stocco-mammolese-se-sofii'],
    ['torta-caprese', 'TORTA-CAPRESE', 'torta-caprese-se-sofii'],
    ['schiacciata-con-l-uva', 'SCHIACCIATA-CON-L-UVA', 'schiacciata-con-l-uva-se-sofii'],
    ['cotoletta-alla-milanese', 'COTOLETTA-ALLA-MILANESE', 'cotoletta-alla-milanese-se-sofii'],
    ['sciatt-valtellinesi', 'SCIATT-VALTELLINESI', 'sciatt-valtellinesi-se-sofii'],
    ['torta-paradiso-pavia', 'TORTA-PARADISO-PAVIA', 'torta-paradiso-pavia-se-sofii'],
    ['pane-segale-noci-donnas', 'PANE-SEGALE-NOCI-DONNAS', 'pane-segale-noci-donnas-se-sofii'],
    ['lo-pan-ner', 'LO-PAN-NER', 'lo-pan-ner-se-sofii'],
    ['brasato-al-barolo', 'BRASATO-AL-BAROLO', 'brasato-al-barolo-se-sofii'],
    ['tajarin-al-ragu', 'TAJARIN-AL-RAGU', 'tajarin-al-ragu-se-sofii'],
    ['smacafam-trentino', 'SMACAFAM-TRENTINO', 'smacafam-trentino-se-sofii'],
    ['strucchi-friulani', 'STRUCCHI-FRIULANI', 'strucchi-friulani-se-sofii'],
    ['pinza-triestina', 'PINZA-TRIESTINA', 'pinza-triestina-se-sofii'],
    ['gnocchi-di-susine-friulani', 'GNOCCHI-DI-SUSINE-FRIULANI', 'gnocchi-di-susine-friulani-se-sofii'],
    ['lasagne-verdi-bolognesi', 'LASAGNE-VERDI-BOLOGNESI', 'lasagne-verdi-bolognesi-se-sofii'],
    ['crescentine-modenesi', 'CRESCENTINE-MODENESI', 'crescentine-modenesi-se-sofii'],
    ['erbazzone-reggiano', 'ERBAZZONE-REGGIANO', 'erbazzone-reggiano-se-sofii'],
    ['pizza-di-formaggio-marchigiana', 'PIZZA-DI-FORMAGGIO-MARCHIGIANA', 'pizza-di-formaggio-marchigiana-se-sofii'],
    ['peperoni-ripieni-molisani', 'PEPERONI-RIPIENI-MOLISANI', 'peperoni-ripieni-molisani-se-sofii'],
    ['cicerchiata-molisana', 'CICERCHIATA-MOLISANA', 'cicerchiata-molisana-se-sofii'],
    ['sfincione-palermitano', 'SFINCIONE-PALERMITANO', 'sfincione-palermitano-se-sofii'],
    ['taralli-pugliesi', 'TARALLI-PUGLIESI', 'taralli-pugliesi-se-sofii'],
    ['pizza-di-scarola', 'PIZZA-DI-SCAROLA', 'pizza-di-scarola-se-sofii'],
    ['gatto-di-patate', 'GATTO-DI-PATATE', 'gatto-di-patate-se-sofii'],
    ['cantucci-toscani', 'CANTUCCI-TOSCANI', 'cantucci-toscani-se-sofii'],
    ['torta-pasqualina', 'TORTA-PASQUALINA', 'torta-pasqualina-se-sofii'],
    ['tonnarelli-cacio-e-pepe', 'TONNARELLI-CACIO-E-PEPE', 'tonnarelli-cacio-e-pepe-se-sofii'],
    ['frittelle-alla-veneziana', 'FRITTELLE-ALLA-VENEZIANA', 'frittelle-alla-veneziana-se-sofii'],
    ['mondeghili-milanesi', 'MONDEGHILI-MILANESI', 'mondeghili-milanesi-se-sofii'],
    ['polpette-alla-mammolese', 'POLPETTE-ALLA-MAMMOLESE', 'polpette-alla-mammolese-se-sofii'],
    ['maccheroncini-campofilone-al-ragu', 'MACCHERONCINI-CAMPOFILONE-AL-RAGU', 'maccheroncini-campofilone-al-ragu-se-sofii'],
    ['pizzoccheri-valtellinesi', 'PIZZOCCHERI-VALTELLINESI', 'pizzoccheri-valtellinesi-se-sofii'],
    ['cassoeula-lombarda', 'CASSOEULA-LOMBARDA', 'cassoeula-lombarda-se-sofii'],
    ['canederli-allo-speck', 'CANEDERLI-ALLO-SPECK', 'canederli-allo-speck-se-sofii'],
    ['kaiserschmarren-alto-adige', 'KAISERSCHMARREN-ALTO-ADIGE', 'kaiserschmarren-alto-adige-se-sofii'],
    ['minestra-orzo-alto-adige', 'MINESTRA-ORZO-ALTO-ADIGE', 'minestra-orzo-alto-adige-se-sofii'],
    ['scattone-molisano', 'SCATTONE-MOLISANO', 'scattone-molisano-se-sofii'],
    ['frittata-collese', 'FRITTATA-COLLESE', 'frittata-collese-se-sofii'],
    ['spaghetti-assassina', 'SPAGHETTI-ASSASSINA', 'spaghetti-assassina-se-sofii'],
    ['pitta-mpigliata', 'PITTA-MPIGLIATA', 'pitta-mpigliata-se-sofii'],
    ['spaghetti-vongole-campania', 'SPAGHETTI-VONGOLE-CAMPANIA', 'spaghetti-vongole-campania-se-sofii'],
    ['pandolce-genovese-basso', 'PANDOLCE-GENOVESE-BASSO', 'pandolce-genovese-basso-se-sofii'],
    ['pappardelle-ternane-cinghiale', 'PAPPARDELLE-TERNANE-CINGHIALE', 'pappardelle-ternane-cinghiale-se-sofii'],
    ['arvoltolo-perugino', 'ARVOLTOLO-PERUGINO', 'arvoltolo-perugino-se-sofii'],
    ['ciaramicola-perugina', 'CIARAMICOLA-PERUGINA', 'ciaramicola-perugina-se-sofii'],
    ['panpepato-ternano', 'PANPEPATO-TERNANO', 'panpepato-ternano-se-sofii'],
    ['risi-e-bisi', 'RISI-E-BISI', 'risi-e-bisi-se-sofii'],
    ['sarde-in-saor', 'SARDE-IN-SAOR', 'sarde-in-saor-se-sofii'],
    ['zaletti-veneti', 'ZALETTI-VENETI', 'zaletti-veneti-se-sofii'],
    ['fegato-alla-veneziana', 'FEGATO-ALLA-VENEZIANA', 'fegato-alla-veneziana-se-sofii'],
    ['bigoli-con-l-anatra', 'BIGOLI-CON-L-ANATRA', 'bigoli-con-l-anatra-se-sofii'],
    ['strangolapreti-alla-trentina', 'STRANGOLAPRETI-ALLA-TRENTINA', 'strangolapreti-alla-trentina-se-sofii'],
    ['vignarola-romana', 'VIGNAROLA-ROMANA', 'vignarola-romana-se-sofii'],
    ['mecoulin-di-cogne', 'MECOULIN-DI-COGNE', 'mecoulin-di-cogne-se-sofii'],
    ['bonet-piemontese', 'BONET-PIEMONTESE', 'bonet-piemontese-se-sofii'],
    ['schlutzkrapfen-spinaci', 'SCHLUTZKRAPFEN-SPINACI', 'schlutzkrapfen-spinaci-se-sofii'],
    ['strudel-di-mele-alto-adige', 'STRUDEL-DI-MELE-ALTO-ADIGE', 'strudel-di-mele-alto-adige-se-sofii'],
    ['presnitz-triestino', 'PRESNITZ-TRIESTINO', 'presnitz-triestino-se-sofii'],
    ['crema-carsolina', 'CREMA-CARSOLINA', 'crema-carsolina-se-sofii'],
    ['passatelli-in-brodo', 'PASSATELLI-IN-BRODO', 'passatelli-in-brodo-se-sofii'],
    ['torta-degli-addobbi', 'TORTA-DEGLI-ADDOBBI', 'torta-degli-addobbi-se-sofii'],
    ['vincisgrassi-marchigiani', 'VINCISGRASSI-MARCHIGIANI', 'vincisgrassi-marchigiani-se-sofii'],
    ['cavallucci-marchigiani', 'CAVALLUCCI-MARCHIGIANI', 'cavallucci-marchigiani-se-sofii'],
    ['panonta-di-miranda', 'PANONTA-DI-MIRANDA', 'panonta-di-miranda-se-sofii'],
    ['fiadoni-molisani', 'FIADONI-MOLISANI', 'fiadoni-molisani-se-sofii'],
    ['pane-frattau-sardo', 'PANE-FRATTAU-SARDO', 'pane-frattau-sardo-se-sofii'],
    ['pardulas-con-ricotta', 'PARDULAS-CON-RICOTTA', 'pardulas-con-ricotta-se-sofii'],
    ['spaghetti-bottarga-cabras', 'SPAGHETTI-BOTTARGA-CABRAS', 'spaghetti-bottarga-cabras-se-sofii'],
    ['arancine-palermitane-al-ragu', 'ARANCINE-PALERMITANE-AL-RAGU', 'arancine-palermitane-al-ragu-se-sofii'],
    ['panelle-palermitane', 'PANELLE-PALERMITANE', 'panelle-palermitane-se-sofii'],
    ['busiate-pesto-trapanese', 'BUSIATE-PESTO-TRAPANESE', 'busiate-pesto-trapanese-se-sofii'],
    ['chitarra-con-pallottine', 'CHITARRA-CON-PALLOTTINE', 'chitarra-con-pallottine-se-sofii'],
    ['pallotte-cace-e-ove', 'PALLOTTE-CACE-E-OVE', 'pallotte-cace-e-ove-se-sofii'],
    ['bocconotti-di-castel-frentano', 'BOCCONOTTI-DI-CASTEL-FRENTANO', 'bocconotti-di-castel-frentano-se-sofii'],
    ['parrozzo', 'PARROZZO', 'parrozzo-se-sofii'],
    ['pastizz-di-rotondella', 'PASTIZZ-DI-ROTONDELLA', 'pastizz-di-rotondella-se-sofii'],
    ['calzoncelli-castagne', 'CALZONCELLI-CASTAGNE', 'calzoncelli-castagne-se-sofii'],
    ['pettole-lucane-uvetta', 'PETTOLE-LUCANE-UVETTA', 'pettole-lucane-uvetta-se-sofii'],
    ['susumelle', 'SUSUMELLE', 'susumelle-se-sofii'],
    ['struncatura-acciughe', 'STRUNCATURA-ACCIUGHE', 'struncatura-acciughe-se-sofii'],
    ['pastiera-napoletana', 'PASTIERA-NAPOLETANA', 'pastiera-napoletana-se-sofii'],
    ['pansoti-salsa-di-noci', 'PANSOTI-SALSA-DI-NOCI', 'pansoti-salsa-di-noci-se-sofii'],
    ['rocciata-umbra', 'ROCCIATA-UMBRA', 'rocciata-umbra-se-sofii'],
    ['torcolo-di-san-costanzo', 'TORCOLO-DI-SAN-COSTANZO', 'torcolo-di-san-costanzo-se-sofii'],
    ['baicoli-veneziani', 'BAICOLI-VENEZIANI', 'baicoli-veneziani-se-sofii'],
    ['arrosticini', 'ARROSTICINI', 'arrosticini-se-sofii'],
    ['brodetto-alla-vastese', 'BRODETTO-ALLA-VASTESE', 'brodetto-alla-vastese-se-sofii'],
    ['ferratelle', 'FERRATELLE', 'ferratelle-se-sofii'],
    ['fave-e-cicorie', 'FAVE-E-CICORIE', 'fave-e-cicorie-se-sofii'],
    ['tiella-barese', 'TIELLA-BARESE', 'tiella-barese-se-sofii'],
    ['crapiata-materana', 'CRAPIATA-MATERANA', 'crapiata-materana-se-sofii'],
    ['saltimbocca-alla-romana', 'SALTIMBOCCA-ALLA-ROMANA', 'saltimbocca-alla-romana-se-sofii'],
    ['torta-sbrisolona', 'TORTA-SBRISOLONA', 'torta-sbrisolona-se-sofii'],
    ['crescia-sfogliata-urbinate', 'CRESCIA-SFOGLIATA-URBINATE', 'crescia-sfogliata-urbinate-se-sofii'],
    ['frustingo-marchigiano', 'FRUSTINGO-MARCHIGIANO', 'frustingo-marchigiano-se-sofii'],
    ['vitello-tonnato-piemontese', 'VITELLO-TONNATO-PIEMONTESE', 'vitello-tonnato-piemontese-se-sofii'],
    ['fregula-con-arselle', 'FREGULA-CON-ARSELLE', 'fregula-con-arselle-se-sofii'],
    ['granita-alle-mandorle', 'GRANITA-ALLE-MANDORLE', 'granita-alle-mandorle-se-sofii'],
    ['zelten-trentino', 'ZELTEN-TRENTINO', 'zelten-trentino-se-sofii'],
    ['pinocchiate-perugine', 'PINOCCHIATE-PERUGINE', 'pinocchiate-perugine-se-sofii'],
    ['fonduta-valdostana', 'FONDUTA-VALDOSTANA', 'fonduta-valdostana-se-sofii'],
    ['tegole-valdostane', 'TEGOLE-VALDOSTANE', 'tegole-valdostane-se-sofii'],
    ['baccala-mantecato', 'BACCALA-MANTECATO', 'baccala-mantecato-se-sofii'],
    ['calcionetti-con-ceci', 'CALCIONETTI-CON-CECI', 'calcionetti-con-ceci-se-sofii'],
    ['timballo-teramano', 'TIMBALLO-TERAMANO', 'timballo-teramano-se-sofii'],
    ['orecchiette-cime-di-rapa', 'ORECCHIETTE-CIME-DI-RAPA', 'orecchiette-cime-di-rapa-se-sofii'],
    ['baccala-alla-lucana', 'BACCALA-ALLA-LUCANA', 'baccala-alla-lucana-se-sofii'],
    ['ferretti-peperoni-cruschi', 'FERRETTI-PEPERONI-CRUSCHI', 'ferretti-peperoni-cruschi-se-sofii'],
    ['rafanata-lucana', 'RAFANATA-LUCANA', 'rafanata-lucana-se-sofii'],
    ['tumact-me-tulez', 'TUMACT-ME-TULEZ', 'tumact-me-tulez-se-sofii'],
    ['jota-triestina', 'JOTA-TRIESTINA', 'jota-triestina-se-sofii'],
    ['fileja-nduja', 'FILEJA-NDUJA', 'fileja-nduja-se-sofii'],
    ['morzello-catanzarese', 'MORZELLO-CATANZARESE', 'morzello-catanzarese-se-sofii'],
    ['coniglio-ischitana', 'CONIGLIO-ISCHITANA', 'coniglio-ischitana-se-sofii'],
    ['puntarelle-alla-romana', 'PUNTARELLE-ALLA-ROMANA', 'puntarelle-alla-romana-se-sofii'],
    ['canestrelli-liguri', 'CANESTRELLI-LIGURI', 'canestrelli-liguri-se-sofii'],
    ['mesciua', 'MESCIUA', 'mesciua-se-sofii'],
    ['minestrone-genovese', 'MINESTRONE-GENOVESE', 'minestrone-genovese-se-sofii'],
    ['brodetto-alla-sambenedettese', 'BRODETTO-ALLA-SAMBENEDETTESE', 'brodetto-alla-sambenedettese-se-sofii'],
    ['brodetto-di-porto-recanati', 'BRODETTO-DI-PORTO-RECANATI', 'brodetto-di-porto-recanati-se-sofii'],
    ['olive-allascolana', 'OLIVE-ALLASCOLANA', 'olive-allascolana-se-sofii'],
    ['baccala-e-patane-molise', 'BACCALA-E-PATANE-MOLISE', 'baccala-e-patane-molise-se-sofii'],
    ['panissa-vercellese', 'PANISSA-VERCELLESE', 'panissa-vercellese-se-sofii'],
    ['malloreddus-alla-campidanese', 'MALLOREDDUS-ALLA-CAMPIDANESE', 'malloreddus-alla-campidanese-se-sofii'],
    ['papassini-sardi', 'PAPASSINI-SARDI', 'papassini-sardi-se-sofii'],
    ['zuppa-gallurese', 'ZUPPA-GALLURESE', 'zuppa-gallurese-se-sofii'],
    ['sarde-a-beccafico', 'SARDE-A-BECCAFICO', 'sarde-a-beccafico-se-sofii'],
    ['peposo-alla-fornacina', 'PEPOSO-ALLA-FORNACINA', 'peposo-alla-fornacina-se-sofii'],
    ['strauben-alto-adige', 'STRAUBEN-ALTO-ADIGE', 'strauben-alto-adige-se-sofii'],
    ['faraona-alla-leccarda', 'FARAONA-ALLA-LECCARDA', 'faraona-alla-leccarda-se-sofii'],
    ['torciglione-umbro', 'TORCIGLIONE-UMBRO', 'torciglione-umbro-se-sofii'],
    ['carbonada-valdostana', 'CARBONADA-VALDOSTANA', 'carbonada-valdostana-se-sofii'],
    ['favo-di-ozein', 'FAVO-DI-OZEIN', 'favo-di-ozein-se-sofii'],
    ['polenta-concia-valdostana', 'POLENTA-CONCIA-VALDOSTANA', 'polenta-concia-valdostana-se-sofii'],
    ['baccala-alla-vicentina', 'BACCALA-ALLA-VICENTINA', 'baccala-alla-vicentina-se-sofii'],
  ].map(([id, directory, filename]) => {
    const path = '../../../AVATAR_STUDIO/VIDEO/' + directory;
    return [id, { file: (pagesVideos.has(id) ? path + '/' : videoRelease) + filename + '.mp4', captions: path + '/' + filename + '.cs.vtt', page: path + '/index.html' }];
  }));

  const italyShopAffiliate = 'https://ehub.cz/system/scripts/click.php?a_aid=a6a61d2a&a_bid=12368485';
  const italyShopLink = (title, path = '') => ({
    title,
    url: path ? italyShopAffiliate + '&desturl=' + encodeURIComponent('https://www.italyshop.cz/' + path) : italyShopAffiliate
  });

  const ingredientTips = {
    'spaghetti-alla-carbonara': {
      text: 'Na carbonaru hledej vyzrálé neuzené guanciale, tedy vepřový lalok. Při opékání pustí tuk, který dodá špagetám chuť, a proužky krásně zkřupnou. Pecorino Romano DOP, třeba ovčí sýr Quattro Colli z ItalyShop.cz, nastrouhej najemno, aby se dobře spojilo se žloutky.',
      links: [
        { ...italyShopLink('Pecorino Romano DOP na ItalyShop.cz', 'pecorino-romano-200g/'), category: 'cheese' }
      ]
    },
    'tiramisu-treviso': {
      text: 'Na tiramisù vybírej dlouhé italské piškoty savoiardi, třeba Di Leo z ItalyShop.cz. Pro šest porcí stačí jedno 400g balení. Piškoty jen krátce protáhni vychladlou silnou kávou, aby nasákly a pořád držely tvar. Do krému vezmi neochucené mascarpone.',
      links: [
        { ...italyShopLink('Piškoty Savoiardi Di Leo na ItalyShop.cz', 'di-leo-dlouhe-piskoty-savoiardi-400g/'), category: 'biscuits' }
      ]
    },
    'panelle-palermitane': {
      links: [
        { ...italyShopLink('Cizrnová mouka Bartolini na ItalyShop.cz', 'la-farina-integrale-di-ceci-500g-celozrnna-mouka-cizrnova/'), category: 'flour' }
      ]
    },
    'bonet-piemontese': {
      links: [italyShopLink('Sušenky Amaretti Vicenzi na ItalyShop.cz', 'vicenzi-amaretti-175g/')]
    },
    'brasato-al-barolo': {
      links: [italyShopLink('Barolo DOCG na ItalyShop.cz', 'duchessa-lia-barolo-docg-14--0-75l/')]
    }
  };
  const shoppingLinks = [italyShopLink('Nakoupit italské suroviny na ItalyShop.cz')];
  const shoppingCategories = [
    ['pasta', 'Italské těstoviny', 'testoviny/', /\b(testoviny|spagety|spaghetti|bucatini|trofie|rigatoni|linguine|tagliatelle|pappardelle|penne|fregola|malloreddus|orecchiette|paccheri|ziti|trenette|fusilli|bigoli|ditalini|stelline)\b/],
    ['rice', 'Italská rýže', 'ryze/', /\b(ryze|arborio|carnaroli|vialone nano)\b/],
    ['cheese', 'Sýry', 'syry/', /\b(pecorino|parmigiano|parmazan|grana padano|ricotta|mozzarella|provolone|caciocavallo|fontina|gorgonzola|taleggio|asiago|scamorza|caciotta|burrata|robiola|stracchino|raschera|valtellina casera)\b/],
    ['deli', 'Italské uzeniny', 'uzeniny/', /\b(guanciale|pancetta|mortadella|prosciutto|sopressa|salame|speck|nduja|bresaola|lardo|capocollo|coppa|salsiccia|cotechino)\b/],
    ['tomatoes', 'Passata a konzervovaná rajčata', 'rajcata/', /\b(passata|rajcatovy protlak|(?:loupana|drcena|pasirovana) rajcata|rajcata v konzerve|pelati)\b/],
    ['olives', 'Olivy a kapary', 'olivy-a-kapary/', /\b(olivy|oliv|kapary|kapar)\b/],
    ['fish', 'Ančovičky a rybí konzervy', 'ryby-a-plody-more/', /\b(ancovicky|ancovickove filety|sardelky|sardelove filety|tunak v oleji|tunak v konzerve|konzervovany tunak)\b/],
    ['legumes', 'Fazole, cizrna a čočka', 'lusteniny/', /\b(fazole|cizrna|cocka|borlotti|cannellini)\b/],
    ['biscuits', 'Piškoty savoiardi', 'piskoty/', /\b(savoiardi|cukrarske piskoty|dlouhe italske piskoty)\b/],
    ['coffee', 'Italská káva', 'kava/', /\b(kava|espresso)\b/],
    ['polenta', 'Polenta a přílohy', 'prilohy/', /\bpolent[auy]?\b/],
    ['flour', 'Mouky a semolina', 'mouky/', /\b(semolina|semola|(?:psenicna|hladka|polohruba|chlebova|cizrnova) mouka|mouka (?:typu )?00)\b/],
    ['chocolate', 'Čokolády', 'cokolady/', /\bcokolad[ay]\b/],
    ['oil', 'Olivové oleje a octy', 'oleje-a-octy/', /\bolivovy olej\b|\b(?:vinny|balzamikovy|balsamikovy) ocet\b/],
    ['nuts', 'Sušené ovoce a ořechy', 'susene-ovoce/', /\b(rozinky|susene fiky|mandle|piniove orisky|piniova jadra|liskove orisky|vlasske orechy)\b/],
    ['spices', 'Koření', 'koreni/', /\b(susene oregano|susene chilli|mleta skorice|muskatovy orisek|safran|cerny pepr|bily pepr)\b/]
  ].map(([id, title, path, matches]) => ({ id, matches, ...italyShopLink(title, path) }));

  const recipeAliases = {
    'acquasale-lucana': ['Acquasala cott'],
    'baccala-e-patane-molise': ['Baccalà e patane', 'Baccalà con patate'],
    'calcionetti-con-ceci': ['Cagionetti', 'Caggionetti', 'Li caggiunitt'],
    'crema-carsolina': ['Zavata'],
    'frittata-erbe-friulana': ['Frite carnica'],
    'flantze-valdostana': ['Flandze'],
    'lo-pan-ner': ['Pane nero di segale valdostano'],
    'pane-segale-noci-donnas': ['Pan ner con noci'],
    'pasta-e-fagioli-molise': ['Pantacce e fagiusciole'],
    'pinocchiate-perugine': ['Pinoccate'],
    'pipi-malangiani-e-patati': ['Patati, pipi e melangiani'],
    'scattone-molisano': ['Squattone'],
    'strucchi-friulani': ['Struki'],
    'struncatura-acciughe': ['Stroncatura ammollicata', 'Struncatura ammollicata']
  };
  window.cookbook = { language: 'cs', regions, recipes, journeys, guides, cucina, recipeVideos, recipeAliases,
    ingredientTips, italyShopLink, shoppingLinks, shoppingCategories };
  window.addRegionalRecipes = (region, sources, entries) => {
    for (const entry of entries) {
      recipes.push({
        difficulty: 'Snadná', cook: 0, rest: 0, portions: 4,
        ...entry,
        regions: [region],
        ingredients: entry.ingredients.map(([name, amount, unit, note]) =>
          ingredient(name, amount, unit, {
            ...(note && { note }),
            ...(/^(studená |horká |vlažná )?voda( na .+)?$/iu.test(name) && { shop: false })
          })),
        steps: entry.steps.map(values => step(...values)),
        sources: entry.sources.map(key => source(...sources[key]))
      });
    }
  };
})();
