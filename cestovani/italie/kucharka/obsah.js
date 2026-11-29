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
      recipe: 'Na panzanellu vezmi chléb, který už trochu ztvrdl. Namoč ho krátce a vymačkej, dokud z něj voda přestane kapat. Pak zálivku natáhne chléb a salát nezůstane vodnatý.'
    },
    marco: {
      name: 'Marco', role: 'Průvodce regiony',
      look: 'Krátké tmavé prošedivělé kudrny, upravený vous a olivová zástěra.',
      media: { cs: introVideo('marco', [
        [0, 1.25, 'Jsem Marco.'],
        [1.36, 4.55, 'Každý region má jídla,\nkterá stojí za cestu.'],
        [4.61, 8.42, 'Vezmu tě od ligurské bazalky\naž ke katánskému lilku.'],
        [8.53, 10, 'Začneme v Toskánsku.']
      ]), en: null, it: null },
      intro: 'Jsem Marco. Každý region má jídla, která stojí za cestu. Vezmu tě od ligurské bazalky až ke katánskému lilku. Začneme v Toskánsku.',
      region: 'Když po cestě ze Sieny zastavíš na oběd, hledej na jídelním lístku jídla z chleba. V létě zkus panzanellu. Na chladnější den se hodí ribollita s fazolemi a černou kapustou. V obou jídlech poznáš, jak se tu umělo využít i včerejší pečivo.'
    }
  };

  const ingredient = (name, amount, unit = '', options = {}) => ({ name, amount, unit, ...options });
  const step = (title, text, minutes = 0, picture) => ({ title, text, minutes, picture });
  const bread = 'V chlebu je pšenice (lepek). Podle výrobku může obsahovat další alergeny.';
  const recipes = [
    {
      id: 'panzanella', cs: 'Toskánský chlebový salát', it: 'Panzanella', regions: ['toskansko'],
      type: 'Salát', difficulty: 'Snadná', prep: 20, cook: 0, rest: 20, portions: 4, image: 'panzanella.webp', guide: 'sofia',
      intro: 'Toskánský letní salát ze staršího chleba, zralých rajčat a bazalky. Tahle domácí verze přidává okurku a červenou cibuli.',
      origin: 'V Toskánsku se složení mění od rodiny k rodině. Chléb zachytí šťávu z rajčat a unese výraznější zálivku než listový salát.',
      ingredients: [
        ingredient('starší pšeničný chléb', 240, 'g'), ingredient('zralá rajčata', 450, 'g'), ingredient('okurka', 200, 'g'),
        ingredient('červená cibule', 70, 'g'), ingredient('čerstvá bazalka', 8, 'g'), ingredient('extra panenský olivový olej', 45, 'ml'),
        ingredient('červený vinný ocet', 20, 'ml'), ingredient('jemná sůl', null), ingredient('černý pepř', null),
        ingredient('studená voda', null, '', { note: 'na namočení chleba', shop: false })
      ],
      steps: [
        step('Připrav zeleninu', 'Rajčata nakrájej na nepravidelné kousky do mísy, abys zachytil i jejich šťávu. Okurku nakrájej na tenká půlkolečka a cibuli na tenké proužky.', 0, 'panzanella-zelenina.webp'),
        step('Změkči chléb', 'Chléb natrhej, krátce ponoř do studené vody a po změknutí vymačkej v dlaních. Pokud je stále trochu měkký, stačí ho lehce navlhčit.', 0, 'panzanella-chleb.webp'),
        step('Zamíchej salát', 'Chléb rozdrob mezi rajčata a přidej okurku, cibuli a natrhanou bazalku. Přilij olej a část octa. Osol, opepři, promíchej a zbytkem octa dolaď chuť.', 0, 'panzanella-michani.webp'),
        step('Nech propojit chutě', 'Mísu dej na dvacet minut do lednice. Těsně před podáváním salát promíchej ode dna a ochutnej.', 20, 'panzanella-hotovo.webp')
      ],
      tip: 'Rajčata krájej přímo do mísy. Příliš dlouho máčený nebo špatně vymačkaný chléb salát naředí.',
      substitute: 'Místo nesoleného toskánského chleba použij pevný světlý kváskový chléb a sůl přidávej až po ochutnání.',
      allergens: bread + ' U vinného octa se podívej na údaj o siřičitanech.',
      sources: [source('Visit Tuscany – tradice a rodinné varianty', 'https://www.visittuscany.com/en/recipes/panzanella-recipe-juls-kitchen/'), source('GialloZafferano – inspirace', 'https://ricette.giallozafferano.it/Panzanella.html')]
    },
    {
      id: 'pappa-al-pomodoro', cs: 'Chlebová polévka s rajčaty', it: 'Pappa al pomodoro', regions: ['toskansko'],
      type: 'Polévka', difficulty: 'Snadná', prep: 10, cook: 30, rest: 15, portions: 4, tone: 'tomato',
      intro: 'Hustá toskánská polévka, ve které starší chléb nasákne rajčaty a zčásti se rozvaří.',
      origin: 'V Toskánsku existují verze s bazalkou i šalvějí, s vodou i vývarem. Tady chuť staví na bazalce, česneku a olivovém oleji.',
      ingredients: [
        ingredient('starší pšeničný chléb', 220, 'g'), ingredient('loupaná rajčata v konzervě', 800, 'g'),
        ingredient('česnek', 2, 'stroužky'), ingredient('extra panenský olivový olej', 35, 'ml'),
        ingredient('čerstvá bazalka', 8, 'g'), ingredient('voda', 350, 'ml', { shop: false }),
        ingredient('jemná sůl', null), ingredient('sušené chilli', null)
      ],
      steps: [
        step('Rozvoň česnek', 'Chléb nakrájej na tenké kousky. V širším hrnci na části oleje krátce zahřej nasekaný česnek a špetku chilli. Jakmile se česnek rozvoní, přidej rajčata.'),
        step('Zpracuj rajčatový základ', 'Celá rajčata rozmáčkni vařečkou, přidej vodu a nech mírně probublávat. Poklici nech pootevřenou.', 15),
        step('Přidej chléb', 'Vsyp chléb po hrstech. Vař na slabém ohni a míchej ode dna, až se větší kusy začnou rozpadat. Pokud je směs příliš tuhá, přilij trochu vody.', 12),
        step('Dokonči čerstvou bazalkou', 'Odstav, vmíchej natrhanou bazalku a osol. Nech chvíli stát. Na talíři zakápni zbytkem oleje.', 15)
      ],
      tip: 'Hustá směs se snadno chytá dna. Přidávej tekutinu po troškách a dno pravidelně projeď vařečkou.',
      substitute: 'Konzervovaná loupaná rajčata lze v sezoně nahradit velmi zralými oloupanými rajčaty. Vodu pak přilévej podle jejich šťavnatosti.',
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
        step('Uvař trofie se zeleninou', 'Brambory nakrájej na centimetrové kostky a začni je vařit v osolené vodě. Přidej trofie podle času na balení tak, aby brambory měly asi 12 minut. Fazolky přidej na posledních 6 minut.', 6),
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
        step('Dej vařit omáčku', 'V kastrolu zahřej olivový olej s česnekem. Jakmile se rozvoní, přilij passatu a zvolna vař. Osol lehce, ricotta je slaná.', 18),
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
        step('Vmíchej máslo a sýr', 'Odstav hrnec a rozmíchej v rýži zbylé studené máslo a strouhaný sýr. Podle potřeby přidej ještě trochu horkého vývaru. Rizoto se má při naklonění talíře pomalu rozlévat.')
      ],
      tip: 'Rizoto podávej hned na teplých talířích. Nečekej, až se poslední dávka vývaru vstřebá do sucha.',
      substitute: 'Místo Carnaroli lze použít Arborio. Zeleninový vývar je možná domácí obměna a změní chuť.',
      allergens: 'Mléko v másle a parmazánu. Hovězí vývar může podle složení obsahovat například celer.',
      sources: [source('ERSAF Lombardia – milánské rizoto a jeho varianty', 'https://www.ersaf.lombardia.it/wp-content/uploads/2023/07/Nuovo-Codice-Cucina-Lombarda_13383_769.pdf'), source('GialloZafferano – inspirace', 'https://www.giallozafferano.com/recipes/Risotto-alla-milanese-con-zafferano.html')]
    }
  ];

  window.cookbook = { language: 'cs', regions, recipes, journeys, guides, cucina };
})();
