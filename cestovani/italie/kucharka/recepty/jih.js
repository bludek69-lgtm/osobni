/* Jižní regiony pevninské Itálie. Vlastní české domácí postupy. */
window.addRegionalRecipes('abruzzo', {
  kuchyne: ['Italia.it – abruzzská jídla a suroviny', 'https://www.italia.it/it/abruzzo/cosa-fare/prodotti-e-piatti-tipici-abruzzesi-la-guida'],
  pobrezi: ['Italia.it – pobřeží a regionální tradice', 'https://www.italia.it/it/abruzzo/cosa-fare/pizza-di-donato-de-santis-storia-maccheroni-alla-chitarra'],
  hory: ['Italia.it – horská kuchyně, luštěniny a timballo', 'https://www.italia.it/en/abruzzo/things-to-do/typical-food-and-dishes-in-abruzzo-italy'],
  sladke: ['Italia.it – abruzzská gastronomie, s. 134', 'https://www.italia.it/content/dam/tdh/it/site/cosa-fare/interessi/turismo-delle-radici/GUIDA_ALLE_RADICI_ITALIANE_IT_EN.pdf'],
  calcionetti: ['Regione Abruzzo – vánoční tradice a různé náplně calcionetti', 'https://cram.regione.abruzzo.it/index.php/it/news/13-notizie/184-i-calcionetti-il-dolce-della-tradizione-natalizia-abruzzese']
}, [
  {
    id: 'arrosticini', cs: 'Abruzzské špízky z ovčího masa', it: 'Arrosticini', type: 'Hlavní jídlo', prep: 25, cook: 12,
    intro: 'Drobné ovčí špízky mají křupavé hrany a uvnitř zůstávají šťavnaté.',
    origin: 'Špízy vycházejí z pastevecké kuchyně Abruzza. V regionu se pečou na dlouhém úzkém grilu.',
    ingredients: [['vykostěné ovčí maso s trochou tuku', 650, 'g'], ['jemná sůl', null, '', 'podle chuti']],
    steps: [['Nakrájej', 'Maso i tuk nakrájej na stejnoměrné kousky asi 1,5 cm.'], ['Napíchej', 'Maso rozlož na 12 až 16 kovových špízků. Tučnější kousky střídej s libovými a kousky přisuň k sobě.'], ['Ogriluj', 'Na rozpáleném roštu opékej 8 až 12 minut za častého obracení, až jsou malé kousky propečené. Nakonec osol a hned podávej.', 8]],
    tip: 'Žár soustřeď na maso. Rukojeti špízků nech mimo nejteplejší část grilu.',
    substitute: 'Místo ovčího použij jehněčí plec. Je jemnější a představuje domácí variantu.',
    allergens: 'V uvedených surovinách není zjevný regulovaný alergen.', sources: ['kuchyne']
  },
  {
    id: 'chitarra-con-pallottine', cs: 'Hranaté špagety s masovými kuličkami', it: 'Spaghetti alla chitarra con pallottine', type: 'Těstoviny', difficulty: 'Střední', prep: 30, cook: 30,
    intro: 'Hranaté vaječné špagety v hustém rajčatovém sugu s drobnými hovězími kuličkami.',
    origin: 'V Teramu se místní těstoviny krájené strunami často podávají s kuličkami pallottine.',
    ingredients: [['sušené vaječné spaghetti alla chitarra', 320, 'g'], ['mleté hovězí', 280, 'g'], ['rajčatová passata', 650, 'g'], ['strouhané pecorino', 35, 'g'], ['cibule', 1, 'ks'], ['vejce', 1, 'ks'], ['extra panenský olivový olej', 25, 'ml'], ['jemná sůl', null, '', 'podle chuti']],
    steps: [['Připrav sugo', 'V široké pánvi nech zesklovatět nasekanou cibuli na většině oleje. Přilij passatu a nech ji mírně vařit. Lžíci oleje si nech na opečení kuliček.'], ['Uválej kuličky', 'Maso smíchej s vejcem, pecorinem a špetkou soli. Vytvaruj malé kuličky o průměru 1–1,5 cm. Na odloženém oleji je krátce opeč ze všech stran a přesuň do mírně vroucí omáčky. Vař asi 15–20 minut do propečení. U větších kuliček ověř uprostřed 71 °C.', 15], ['Přidej těstoviny', 'Těstoviny uvař v osolené vodě podle obalu. Scezené těstoviny krátce promíchej se sugem a rozděl kuličky mezi porce.']],
    tip: 'Kuličky v omáčce po vložení chvíli neotáčej. Zpevní teprve v teple.',
    substitute: 'Použij čerstvé vaječné tagliolini. Hranatý průřez nahradíš jen podobným formátem.',
    allergens: 'Pšenice, vejce a mléko.', sources: ['kuchyne', 'pobrezi']
  },
  {
    id: 'scrippelle-mbusse', cs: 'Vaječné palačinky v kuřecím vývaru', it: 'Scrippelle ’mbusse', type: 'Polévka', difficulty: 'Střední', prep: 15, cook: 25, rest: 20,
    intro: 'Tenké slané palačinky se sýrem změknou v horkém kuřecím vývaru.',
    origin: 'Teramské scrippelle se servírují zalité vývarem. Podobné placky se používají také v místním timballu.',
    ingredients: [['vejce', 3, 'ks'], ['hladká pšeničná mouka', 95, 'g'], ['voda', 180, 'ml'], ['kuřecí vývar', 1100, 'ml'], ['strouhaný parmazán', 65, 'g'], ['extra panenský olivový olej', 10, 'ml'], ['jemná sůl', null, '', 'podle chuti']],
    steps: [['Rozmíchej těstíčko', 'Vejce prošlehej s moukou a špetkou soli. Postupně přidávej vodu. Hladké řídké těsto nech 20 minut stát.', 20], ['Upeč placky', 'Rozpal nepřilnavou pánev a z odměřeného oleje ji lehce potři. Nalij malou naběračku těsta a pánví hned zakruž, aby pokrylo dno v tenké vrstvě. Jakmile se okraj odlepí, otoč a krátce dopeč. Připrav osm placek.'], ['Sroluj a zalij', 'Na každou placku nasyp parmazán a zaroluj. Do misky dej dvě, zalij horkým vývarem a hned podávej.']],
    tip: 'Těstíčko má okamžitě stékat po nakloněné pánvi. Je-li husté, přidej lžíci vody.',
    substitute: 'Parmazán lze v domácí verzi vyměnit za zralé pecorino.',
    allergens: 'Pšenice, vejce a mléko. Vývar může obsahovat celer.', sources: ['pobrezi']
  },
  {
    id: 'pallotte-cace-e-ove', cs: 'Sýrové kuličky v rajčatové omáčce', it: 'Pallotte cace e ove', type: 'Hlavní jídlo', prep: 25, cook: 35,
    intro: 'Kuličky ze staršího chleba, vajec a ovčího sýra dostanou chuť v rajčatovém sugu.',
    origin: 'Abruzzská domácí kuchyně využívá chléb i sýr v jídle, které nepotřebuje maso.',
    ingredients: [['starší pšeničný chléb bez kůrky', 160, 'g'], ['strouhané pecorino', 150, 'g'], ['vejce', 3, 'ks'], ['rajčatová passata', 550, 'g'], ['česnek', 1, 'stroužky'], ['extra panenský olivový olej', 25, 'ml'], ['olej na smažení', null, '', 'na dno pánve'], ['voda', 85, 'ml']],
    steps: [['Zamíchej hmotu', 'Chléb rozdrob, navlhči odměřenou vodou a důkladně vymačkej. Smíchej ho s pecorinem a vejci. Po krátkém odpočinku tvaruj 14–16 kuliček, které drží pohromadě.'], ['Osmaž a založ sugo', 'Rozehřej olej na smažení a kuličky po dávkách opeč ze všech stran dozlatova. Nech je okapat na papíru. V druhé pánvi nech rozvonět česnek v olivovém oleji a přidej passatu.'], ['Spoj chutě', 'Sugo 12 minut zredukuj. Vlož kuličky, ztlum oheň a nech je dalších asi 10 minut prohřát a nasáknout omáčkou.', 10]],
    tip: 'Když se mokrá hmota nedá tvarovat, přidej po lžících drobky a chvíli počkej.',
    substitute: 'Část pecorina nahraď parmazánem, pokud chceš mírnější domácí verzi.',
    allergens: 'Pšenice, vejce a mléko.', sources: ['kuchyne', 'pobrezi']
  },
  {
    id: 'brodetto-alla-vastese', cs: 'Ryby a mušle v rajčatech po vastském způsobu', it: 'Brodetto alla vastese', type: 'Polévka', difficulty: 'Střední', prep: 30, cook: 30,
    intro: 'Rajčatový rybí hrnec s kousky bělomasých ryb, krevetami a slávkami.',
    origin: 'Vasto má vlastní podobu jadranského brodetta. Výběr ryb odráží úlovek a liší se mezi přístavy.',
    ingredients: [['vykostěné bělomasé mořské ryby', 550, 'g'], ['syrové krevety', 150, 'g'], ['živé slávky', 350, 'g'], ['zralá rajčata', 550, 'g'], ['sladká zelená paprika', 1, 'ks'], ['česnek', 2, 'stroužky'], ['extra panenský olivový olej', 40, 'ml'], ['pšeničný chléb k podávání', 180, 'g'], ['jemná sůl', null, '', 'podle chuti']],
    steps: [['Připrav rybu, krevety a slávky', 'Rybu nakrájej na silnější kusy a zkontroluj kosti. Syrové krevety podle potřeby oloupej a vyjmi střívko. Slávky pod tekoucí vodou vydrhni, odtrhni vousky a vyhoď poškozené kusy i otevřené, které se po poklepání nezavřou.'], ['Založ rajčatový základ', 'V širokém hrnci zahřej olej s česnekem a nakrájenou paprikou. Přidej nasekaná rajčata a zlehka je vař 15 minut.', 15], ['Přidej úlovek', 'Kusy ryby rozlož do omáčky a vař asi 5 minut. Přidej krevety a slávky, přikryj a dovař, až se slávky otevřou a ryba i krevety jsou neprůsvitné. Hrncem můžeš zakroužit, obsah nemíchej. Zavřené slávky vyhoď, omáčku ochutnej a případně přisol. Podávej s opečeným chlebem.']],
    tip: 'Hrncem jen lehce zatřes. Při míchání se jemné rybí maso rozpadne.',
    substitute: 'Použij mořského ďasa, tresku nebo jejich směs podle trhu.',
    allergens: 'Ryby, korýši, měkkýši a pšenice v chlebu.', sources: ['pobrezi', 'kuchyne']
  },
  {
    id: "bocconotti-di-castel-frentano", cs: "Abruzzské košíčky s čokoládou a mandlemi", it: "Bocconotti di Castel Frentano", type: "Dezert",
    prep: 45, cook: 30, rest: 45, portions: 10, difficulty: "Střední",
    intro: "Malé zakryté košíčky z křehkého těsta s tmavou mandlovo-čokoládovou náplní.",
    origin: "Bocconotto z Castel Frentano má náplň s čokoládou, mandlemi a skořicí. Jednotlivé košíčky se tradičně sypou moučkovým cukrem.",
    ingredients: [["hladká pšeničná mouka", 350, "g"], ["máslo", 160, "g"], ["cukr", 190, "g"], ["vejce", 2, "ks"], ["žloutek", 2, "ks"], ["hořká čokoláda", 125, "g"], ["mleté mandle", 120, "g"], ["voda", 120, "ml"], ["skořice", 1, "špetky"], ["moučkový cukr", 20, "g"]],
    steps: [
      ["Zadělej těsto", "Mouku, máslo a zhruba dvě třetiny cukru promni na drobenku. Přidej celé vejce a žloutky použij do náplně. Těsto zabal a dej asi na 45 minut do lednice."],
      ["Uvař náplň", "Zbývající cukr rozpusť ve vodě a přiveď k varu. Odstav, přidej nasekanou čokoládu a rozmíchej ji. Do vlažné směsi vmíchej mandle, žloutky a zbývající vejce. Na mírném ohni míchej do zhoustnutí, pak přidej skořici a nech vychladnout."],
      ["Naplň a upeč", "Rozváleným těstem vylož vymazané formičky. Dej do nich vychladlou náplň, přikryj tenkými kolečky těsta a okraje přitiskni. Peč v troubě při 180 °C do zezlátnutí, přibližně 25–30 minut. Po vychladnutí popraš moučkovým cukrem.", 25]
    ],
    tip: "Náplň dávej do těsta vychladlou, aby se tuk z těsta nezačal rozpouštět.",
    substitute: "Část másla lze vyměnit za sádlo.",
    allergens: "Pšenice (lepek), vejce, mléko, mandle.", sources: []
  },
  {
    id: 'ferratelle', cs: 'Tenké citronové oplatky', it: 'Ferratelle abruzzesi', type: 'Dezert', prep: 12, cook: 25, rest: 10, portions: 6,
    intro: 'Křehké citronové oplatky přitisknuté do reliéfu rozpálených kleští.',
    origin: 'V různých částech Abruzza nesou podobné oplatky jména ferratelle, neole nebo pizzelle.',
    ingredients: [['hladká pšeničná mouka', 220, 'g'], ['vejce', 3, 'ks'], ['krupicový cukr', 90, 'g'], ['jemný olivový olej', 65, 'ml'], ['citron', 1, 'ks']],
    steps: [['Zamíchej těsto', 'Z odměřeného oleje si nech asi lžičku na vymazání formy. Vejce napěň s cukrem, přidej zbytek oleje, jemně strouhanou citronovou kůru a mouku. Nech 10 minut stát.', 10], ['Rozehřej formu', 'Formu na tenké oplatky předehřej a první dávku lehce potřísni olejem z odměřeného množství. Vlož malou lžíci těsta a zavři.'], ['Opeč a zchlaď', 'Podle formy peč asi 1 až 2 minuty, až okraj zezlátne. Každou oplatku nech samostatně vychladnout na mřížce.']],
    tip: 'První oplatkou najdi dávku, která nepřetéká přes okraj formy.',
    substitute: 'Tenké vaflovací zařízení poslouží doma, povrch ale bude mít jiný reliéf.',
    allergens: 'Pšenice a vejce.', sources: ['sladke', 'kuchyne']
  },
  {
    id: 'parrozzo', cs: 'Mandlová polokoule s čokoládou', it: 'Parrozzo', type: 'Dezert', difficulty: 'Střední', prep: 25, cook: 45, rest: 90, portions: 8,
    intro: 'Nadýchaný mandlový moučník z krupice má hladkou tmavou polevu.',
    origin: 'Parrozzo pochází z Pescary a připomíná tvar venkovského bochníku.',
    ingredients: [['vejce', 5, 'ks'], ['krupicový cukr', 140, 'g'], ['jemná pšeničná krupice', 105, 'g'], ['mleté mandle', 130, 'g'], ['citron', 1, 'ks'], ['hořká čokoláda', 150, 'g'], ['máslo na formu', 12, 'g']],
    steps: [['Připrav těsto', 'Žloutky vyšlehej s cukrem a citronovou kůrou. Přidej mandle a krupici. Vyšlehej bílky a jemně je zapracuj.'], ['Upeč', 'Polokulovou formu o průměru asi 18 cm vymaž odměřeným máslem. Přesuň do ní těsto a urovnej povrch. Peč v předehřáté troubě při 165 °C asi 40–45 minut, až špejle vyjde suchá.', 40], ['Polij čokoládou', 'Korpus nech úplně vychladnout a vyklop na mřížku. Rozpuštěnou čokoládou rovnoměrně přetři povrch a nech ztuhnout.']],
    tip: 'Čokoládu rozpouštěj pozvolna a korpus polévej až po vychladnutí.',
    substitute: 'Peč v malé hlubší dortové formě. Moučník bude mít jiný tvar a může být hotový dříve.',
    allergens: 'Pšenice, vejce, mandle a mléko v másle. Čokoláda může obsahovat mléko, sóju nebo ořechy podle složení.', sources: ['sladke']
  },
  {
    id: 'calcionetti-con-ceci',
    cs: 'Smažené vánoční taštičky se sladkou cizrnou',
    it: 'Calcionetti con ripieno di ceci',
    type: 'Dezert', difficulty: 'Střední', prep: 55, cook: 15, rest: 1470, portions: 6,
    intro: 'Tenké křupavé taštičky s cizrnovou náplní, čokoládou, medem a skořicí.',
    origin: 'V Abruzzu se tyto smažené taštičky připravují o Vánocích. Říká se jim také caggionetti nebo caggiunitt. Náplně se liší podle obce i rodiny. Vedle cizrny se používají třeba kaštany nebo hustá hroznová zavařenina.',
    ingredients: [
      ['hladká pšeničná mouka', 250, 'g', 'a trochu na podsypání'],
      ['extra panenský olivový olej', 62, 'g'],
      ['perlivá voda', 62, 'ml'],
      ['suché šumivé bílé víno', 62, 'ml'],
      ['uvařená cizrna', 150, 'g', 'scezená'],
      ['vlašské ořechy', 25, 'g'],
      ['hořká čokoláda', 50, 'g'],
      ['akátový med', 50, 'g'],
      ['pomerančový likér', 15, 'ml'],
      ['svařený hroznový mošt (mosto cotto)', 15, 'ml'],
      ['mletá skořice', 2, 'lžičky'],
      ['slunečnicový olej na smažení', null, '', 'podle velikosti hrnce'],
      ['moučkový cukr', null, '', 'na dokončení']
    ],
    steps: [
      ['Připrav náplň den předem', 'Scezenou cizrnu rozmixuj dohladka. Vmíchej jemně nasekané ořechy a čokoládu, skořici, med, likér a svařený mošt. Hustou náplň zakryj a nech 24 hodin v lednici.'],
      ['Zadělej těsto', 'K mouce přidej olivový olej, perlivou vodu a šumivé víno. Vypracuj hladké pružné těsto, zakryj ho a nech 30 minut odpočinout.', 30],
      ['Rozválej a naplň', 'Těsto rozděl na menší díly a postupně je rozválej na tenké pláty. Na plát dávej malé hromádky náplně s rozestupy. Přelož přes ně těsto, vytlač kolem náplně vzduch a okraje přitiskni. Taštičky odděl rádýlkem a odlož na lehce pomoučený tác.'],
      ['Osmaž a nech okapat', 'V hlubším hrnci rozehřej slunečnicový olej. Zkus nejprve kousek těsta. Má se hned obalit bublinkami a pomalu zlátnout. Taštičky smaž po několika kusech zhruba minutu na dávku, jen do světle zlaté barvy. Děrovanou naběračkou je přenes na papírovou utěrku.'],
      ['Nech vychladnout', 'Před podáváním taštičky podle chuti lehce popraš moučkovým cukrem.']
    ],
    tip: 'Naplněné taštičky drž odděleně a přebytečnou mouku z nich před smažením oklep.',
    substitute: 'Místo doma vařené cizrny se hodí dobře scezená konzervovaná cizrna bez výrazného dochucení.',
    allergens: 'Pšenice (lepek), vlašské ořechy a siřičitany podle použitého vína. U čokolády zkontroluj na obalu mléko a sóju.',
    sources: ['calcionetti']
  },
  {
    id: 'timballo-teramano', cs: 'Teramské zapečené palačinky s masovými kuličkami', it: 'Timballo alla teramana', type: 'Hlavní jídlo', difficulty: 'Náročná', prep: 45, cook: 75, rest: 15, portions: 6,
    intro: 'Teramská podoba nákypu se slanými plackami, malými kuličkami, sugem a dvěma sýry.',
    origin: 'Na slavnostní stůl v Teramu se timballo vrství ze scrippelle, které v nákypu nahradí pláty těstovin.',
    ingredients: [['vejce', 4, 'ks'], ['hladká pšeničná mouka', 130, 'g'], ['voda', 240, 'ml'], ['mleté hovězí', 350, 'g'], ['rajčatová passata', 700, 'g'], ['mozzarella', 220, 'g'], ['strouhaný parmazán', 65, 'g'], ['extra panenský olivový olej', 35, 'ml'], ['jemná sůl', null, '', 'podle chuti']],
    steps: [['Upeč tenké placky', 'Z vajec, mouky, vody a špetky soli rozmíchej řídké těstíčko. Trochou odměřeného oleje lehce potři pánev a upeč 10 až 12 tenkých placek. Lžičku oleje nech na formu a zbytek použij na kuličky.'], ['Připrav náplň', 'Osol maso a zformuj drobné kuličky. Na oleji je opeč a dus v passatě asi 20 minut, až jsou propečené. Mozzarellu nech dobře okapat.', 20], ['Navrstvi', 'Do vymazané formy asi 22 × 28 cm střídej placky, sugo s kuličkami a sýry. Poslední placku potřísni trochou suga a posyp parmazánem.'], ['Zapeč', 'V předehřáté troubě peč při 185 °C asi 30–35 minut, až okraje bublají a střed dosáhne 74 °C. Nech 15 minut ustát, aby vrstvy držely při krájení.', 30]],
    tip: 'Poměr omáčky a placek drž spíš úsporný, jinak se porce po nakrojení rozjedou.',
    substitute: 'V domácí verzi můžeš část mozzarelly nahradit scamorzou.',
    allergens: 'Pšenice, vejce a mléko.', sources: ['hory', 'pobrezi']
  }
]);

window.addRegionalRecipes('apulie', {
  chut: ['Italia.it – jídla Bari a Salenta', 'https://www.italia.it/it/puglia/cosa-fare/la-puglia-dei-sapori-made-in-italy'],
  venkov: ['Italia.it – apulská zelenina a těstoviny', 'https://www.italia.it/it/puglia/cosa-fare/prodotti-piatti-tipici-pugliesi'],
  pecivo: ['Italia.it – pečivo a speciality Apulie', 'https://www.italia.it/it/puglia/guida-storia-curiosita'],
  focaccia: ['GialloZafferano – focaccia barese', 'https://ricette.giallozafferano.it/Focaccia-barese.html'],
  assassina: ['GialloZafferano – spaghetti all’assassina', 'https://ricette.giallozafferano.it/Spaghetti-all-assassina.html'],
  cartellate: ['PAT Puglia – sváteční cartellate', 'https://www.patpuglia.it/it/12/Cartellate/6_321_C']
}, [
  {
    id: 'orecchiette-cime-di-rapa', cs: 'Těstovinová ouška s listy brukve', it: 'Orecchiette alle cime di rapa', type: 'Těstoviny', prep: 15, cook: 20,
    intro: 'Ouška zachytí lehce hořkou zimní zeleninu a olej ochucený ančovičkami.',
    origin: 'Orecchiette s cime di rapa tvoří v Apulii klasickou dvojici. Síla ančoviček a chilli se mění podle kuchaře.',
    ingredients: [['sušené orecchiette', 320, 'g'], ['cime di rapa', 650, 'g'], ['ančovičkové filety v oleji', 4, 'ks'], ['česnek', 2, 'stroužky'], ['extra panenský olivový olej', 45, 'ml'], ['sušené chilli', null, '', 'podle chuti'], ['jemná sůl', null, '', 'podle chuti']],
    steps: [['Přeber nať', 'Vyber květenství, křehké listy a jemné části stonků. Omyj je a překrájej.'], ['Uvař ouška a zeleninu', 'Orecchiette dej do vroucí mírně osolené vody. Nať přidej 5–6 minut před koncem vaření podle obalu. Pokud použiješ čerstvé těstoviny s kratší dobou varu, začni natí a orecchiette přidej až později. Před scezením si odlož naběračku vody.'], ['Ochuť olej', 'Na mírném plameni v oleji rozpusť ančovičky s česnekem a špetkou chilli. Vmíchej scezené těstoviny s natí a několika lžícemi vody z vaření.']],
    tip: 'Ančovičky nejdřív ochutnej. Vodu na těstoviny sol méně než obvykle.',
    substitute: 'Místo cime di rapa použij brokolici s listovou čekankou. Chuť bude v domácí verzi mírnější.',
    allergens: 'Pšenice a ryby.', sources: ['chut', 'venkov']
  },
  {
    id: 'fave-e-cicorie', cs: 'Bobové pyré s listovou čekankou', it: 'Fave e cicorie', type: 'Hlavní jídlo', prep: 15, cook: 55, rest: 480,
    intro: 'Hladké pyré ze sušeného bobu sousedí na talíři s hořkou čekankou.',
    origin: 'Kombinace bobu a čekanky patří k venkovské kuchyni Apulie, zvlášť Salenta.',
    ingredients: [['sušený půlený loupaný bob', 280, 'g'], ['listová čekanka', 650, 'g'], ['extra panenský olivový olej', 48, 'ml'], ['voda', 650, 'ml'], ['jemná sůl', null, '', 'podle chuti']],
    steps: [['Namoč bob', 'Bob přelij dostatkem studené vody a nech v lednici alespoň 8 hodin. Namočený bob slij a opláchni.'], ['Rozvař bob', 'Zalij ho čistou odměřenou vodou a zvolna vař 40 až 50 minut, až lze bob lehce rozmáčknout lžící. Pokud se voda vsákne dřív, přilévej po troškách horkou vodu. Rozšťouchej s polovinou oleje a osol.', 40], ['Připrav čekanku', 'Očištěnou čekanku vař v osolené vodě 7 až 10 minut, slij a vymačkej přebytečnou vodu. Podávej vedle pyré s druhou polovinou oleje.']],
    tip: 'Pyré při chladnutí houstne. Když je příliš tuhé, přidej trochu horké vody.',
    substitute: 'V domácí verzi použij čekankové listy se špenátem, pokud je samotná čekanka příliš výrazná.',
    allergens: 'V uvedených surovinách není zjevný regulovaný alergen. Recept obsahuje bob.', sources: ['venkov']
  },
  {
    id: 'tiella-barese', cs: 'Zapečená rýže, brambory a slávky', it: 'Tiella barese di riso, patate e cozze', type: 'Hlavní jídlo', difficulty: 'Náročná', prep: 35, cook: 55, rest: 10,
    intro: 'Brambory kryjí rýži, která v troubě nasákne šťávu z mušlí a rajčat.',
    origin: 'V Bari tento pokrm pojmenovali podle nádoby, v níž se vrstvy brambor, rýže a mušlí pečou.',
    ingredients: [['živé slávky', 850, 'g'], ['brambory', 600, 'g'], ['krátkozrnná rýže', 200, 'g'], ['zralá rajčata', 280, 'g'], ['cibule', 1, 'ks'], ['strouhané pecorino', 45, 'g'], ['čerstvá petržel', 15, 'g'], ['extra panenský olivový olej', 45, 'ml'], ['voda', 450, 'ml']],
    steps: [['Otevři mušle párou', 'Slávky vyčisti a odtrhni vousky. Vyhoď poškozené kusy i otevřené, které se po poklepání nezavřou. V široké pánvi je zakryté rychle napař asi se čtvrtinou vody z celkové dávky. Otevřené ihned vyjmi a ponech v jedné půlce lastury. Zavřené vyhoď a šťávu přeceď přes jemné sítko.'], ['Slož tiellu', 'Do formy o průměru asi 25 cm dej část oleje, cibuli na tenké plátky a polovinu brambor nakrájených na plátky silné asi 3 mm. Přidej část pokrájených rajčat a půlky slávek masem nahoru. Rozsyp syrovou propláchnutou rýži i do lastur, přidej nasekanou petržel a pecorino. Zakryj zbylými bramborami a rajčaty a pokapej zbylým olejem.'], ['Upeč do měkka', 'Po okraji nalij přecezenou šťávu a tolik vody, aby byla rýže ponořená a tekutina sahala těsně pod vrchní brambory. Peč při 190 °C 25 minut přikryté a dalších zhruba 25 minut odkryté, až změknou rýže i brambory. Pokud rýže zůstává tvrdá a tekutina se vsákla, přilij trochu horké vody. Před podáváním nech 10 minut stát.', 25]],
    tip: 'Díky stejné tloušťce asi 3 mm změknou bramborové plátky rovnoměrně.',
    substitute: 'Otevření mušlí na páře je domácí zjednodušení. Tradiční postup může začínat otevřením syrových lastur.',
    allergens: 'Měkkýši a mléko.', sources: ['chut']
  },
  {
    id: 'focaccia-barese', cs: 'Bareská focaccia s rajčaty a olivami', it: 'Focaccia barese', type: 'Pečivo', difficulty: 'Střední', prep: 25, cook: 28, rest: 145, portions: 6,
    intro: 'Nadýchané kynuté pečivo drží šťavnatá rajčata, olivy a oregáno.',
    origin: 'Focaccia z Bari má několik tlouštěk a receptů. Rozmačkaná brambora v této verzi změkčuje střídku.',
    ingredients: [['hladká pšeničná mouka', 260, 'g'], ['jemně mletá semolina', 150, 'g'], ['uvařené oloupané brambory', 125, 'g'], ['voda', 250, 'ml'], ['sušené pekařské droždí', 4, 'g'], ['jemná sůl', 9, 'g'], ['extra panenský olivový olej', 60, 'ml'], ['cherry rajčata', 280, 'g'], ['černé olivy', 75, 'g'], ['sušené oregano', 2, 'g']],
    steps: [['Zadělej těsto', 'Mouky promíchej s rozmačkanou bramborou, vodou a droždím. Po spojení přidej sůl a asi třetinu oleje. Hněť do pružného těsta.'], ['Nech vykynout', 'Zakryj mísu a nech těsto asi 90 minut kynout, dokud viditelně nezvětší objem. Z odměřeného oleje použij další třetinu na formu o průměru asi 28 cm a na ruce. Těsto prsty šetrně roztáhni, přikryj a nech znovu 40–50 minut vykynout.', 90], ['Oblož a upeč', 'Prsty vtlač půlky rajčat a olivy. Posyp oreganem, přilij zbytek oleje a peč při 225 °C asi 24 až 28 minut, až se okraje zbarví dozlatova.', 25]],
    tip: 'Formu promaž až k okrajům. Křupavého spodku dosáhneš v dobře vyhřáté troubě.',
    substitute: 'Místo místních oliv použij jiné masité černé olivy.',
    allergens: 'Pšenice.', sources: ['chut', 'focaccia']
  },
  {
    id: 'panzerotti-baresi', cs: 'Smažené kapsy s rajčaty a mozzarellou', it: 'Panzerotti baresi', type: 'Předkrm', difficulty: 'Střední', prep: 35, cook: 25, rest: 120, portions: 6,
    intro: 'Kynuté půlměsíce skrývají malou dávku rajčat a vláčné mozzarelly.',
    origin: 'Kapsy panzerotti jsou spojeny s pouličním jídlem v Bari. Náplně i příbuzné smažené pečivo se mění napříč jihem.',
    ingredients: [['hladká pšeničná mouka', 440, 'g'], ['voda', 260, 'ml'], ['sušené pekařské droždí', 4, 'g'], ['jemná sůl', 8, 'g'], ['extra panenský olivový olej', 15, 'ml'], ['mozzarella', 230, 'g'], ['rajčatová passata', 150, 'g'], ['sušené oregano', 2, 'g'], ['olej na smažení', null, '', 'podle nádoby']],
    steps: [['Uhněť těsto', 'Z mouky, vody, droždí, soli a olivového oleje vypracuj hladké těsto. Nech vykynout přibližně 90 minut, rozděl na 12 dílů a nech znovu 25 minut odpočinout.', 90], ['Naplň půlměsíce', 'Mozzarellu nakrájej a nech důkladně odkapat. Passatu krátce povař, až zhoustne, a nech ji vychladnout. Z bochánků vyválej kolečka, doprostřed dej trochu omáčky, sýra a oregana a okraj nech čistý. Přelož, vytlač vzduch kolem náplně a okraj důkladně stiskni.'], ['Smaž po dávkách', 'Při 170 až 175 °C smaž po dvou či třech do zlatohněda, přibližně 2 minuty z každé strany. Nech okapat a podávej teplé.']],
    tip: 'Mokrá náplň a neuzavřené okraje v horkém oleji prskají. Kapsy plň střídmě.',
    substitute: 'Méně vlhká krájená mozzarella usnadní zavírání. Pečená domácí varianta bude mít jinou kůrku.',
    allergens: 'Pšenice a mléko.', sources: ['chut']
  },
  {
    id: 'spaghetti-assassina', cs: 'Pikantní špagety opečené v rajčatech', it: 'Spaghetti all’assassina', type: 'Těstoviny', difficulty: 'Střední', prep: 7, cook: 22,
    intro: 'Špagety se opékají přímo na pánvi. Rajčatový vývar do nich vsakuje a místy získají tmavší křupavé hrany.',
    origin: 'Tato technika, při níž se špagety nepředvařují v hrnci, je spojená s Bari.',
    ingredients: [['sušené špagety', 320, 'g'], ['rajčatová passata', 330, 'g'], ['rajčatový protlak', 45, 'g'], ['voda', 850, 'ml'], ['česnek', 2, 'stroužky'], ['extra panenský olivový olej', 45, 'ml'], ['sušené chilli', null, '', 'podle chuti'], ['jemná sůl', null, '', 'podle chuti']],
    steps: [['Připrav rajčatovou tekutinu', 'Vodu s protlakem a špetkou soli přiveď k varu a nech na mírném ohni.'], ['Opeč syrové špagety', 'V široké těžké pánvi rozvoň česnek s chilli na oleji, přilij passatu a vlož špagety pokud možno v jedné vrstvě. Nech dno omáčky zachytit barvu a opatrně špagety otoč.'], ['Dolévej postupně', 'Přilévej po menších naběračkách horkou rajčatovou vodu a vždy nech téměř odpařit. Pokračuj, až jsou špagety na skus. Nakonec pár míst znovu nech krátce opéct.']],
    tip: 'Tmavší křupavé hrany jsou cílem, spálený česnek ne. Odeber ho, jakmile chytne barvu.',
    substitute: 'Silnostěnná litina funguje doma místo ocelové pánve na této technice.',
    allergens: 'Pšenice.', sources: ['chut', 'assassina']
  },
  {
    id: 'friselle-al-pomodoro', cs: 'Křupavé friselle s rajčaty', it: 'Friselle al pomodoro', type: 'Předkrm', prep: 15, cook: 0, rest: 5,
    intro: 'Dvakrát pečené pečivo nasákne šťávu ze zralých rajčat a olivový olej.',
    origin: 'Friselle jsou běžné v apulských pekárnách a známé i jinde na jihu. Rajče a oregano patří k jednoduchému domácímu podávání.',
    ingredients: [['pšeničné friselle', 4, 'ks'], ['zralá rajčata', 450, 'g'], ['extra panenský olivový olej', 40, 'ml'], ['sušené oregano', 2, 'g'], ['česnek', 1, 'stroužky'], ['voda', 300, 'ml'], ['jemná sůl', null, '', 'podle chuti']],
    steps: [['Nachystej oblohu', 'Rajčata nakrájej nad miskou, aby v ní zůstala šťáva. Promíchej je se solí, oreganem a olejem.'], ['Navlhči pečivo', 'Každou frisellu rychle ponoř do vody nebo ji vodou pokrop. Přes výrazně tvrdý povrch stačí několik sekund.'], ['Nalož rajčata', 'Povrch lehce potřísni řezem česneku. Rozlož rajčata se šťávou, nech asi 5 minut nasáknout a podávej.', 5]],
    tip: 'Tvrdá frisella není klasická topinka. Postupné navlhčení zachová pevnější okraje.',
    substitute: 'Použij velmi suchý krajíc opečeného pšeničného chleba a jen ho pokrop. Jde o domácí náhradu.',
    allergens: 'Pšenice.', sources: ['chut', 'pecivo']
  },
  {
    id: 'taralli-pugliesi', cs: 'Apulské slané kroužky s fenyklem', it: 'Taralli pugliesi al finocchietto', type: 'Pečivo', prep: 30, cook: 45, rest: 25, portions: 8,
    intro: 'Křehké pšeničné kroužky s vínem a olivovým olejem se před pečením krátce povaří.',
    origin: 'Slané taralli jsou apulské pekařské zboží. Fenykl je jedna z obvyklých příchutí.',
    ingredients: [['hladká pšeničná mouka', 330, 'g'], ['suché bílé víno', 125, 'ml'], ['extra panenský olivový olej', 85, 'ml'], ['jemná sůl', 7, 'g'], ['fenyklová semínka', 6, 'g']],
    steps: [['Zadělej pevné těsto', 'Smíchej mouku, víno, olej, sůl a fenyklová semínka. Vypracuj vláčné těsto, zakryj ho a nech 25 minut odpočinout.', 25], ['Spař kroužky', 'Z těsta vyválej provázky dlouhé asi 9 cm. Spoj jejich konce, silně je smáčkni a kroužky po dávkách házej do vroucí vody. Vyber je, jakmile vyplavou.'], ['Suš a upeč', 'Na utěrce je nech povrchově oschnout. Přenes je na plech a peč při 185 °C přibližně 34 až 38 minut, do rovnoměrně zlaté barvy. Chlaď na mřížce.', 35]],
    tip: 'Provázky tvaruj stejně silné, aby byly kroužky dostatečně vysušené současně.',
    substitute: 'Fenykl vynech nebo jej nahraď trochou pepře.',
    allergens: 'Pšenice. Víno může obsahovat siřičitany.', sources: ['pecivo', 'chut']
  },
  {
    id: 'pasticciotto-leccese', cs: 'Křehké košíčky s citronovým krémem', it: 'Pasticciotto leccese', type: 'Dezert', difficulty: 'Střední', prep: 40, cook: 35, rest: 55, portions: 8,
    intro: 'Uzavřené křehké košíčky ukrývají krém ze žloutků, mléka a citronové kůry.',
    origin: 'Pasticciotto je spojený se Salentem. Podává se v oválných formičkách, zvlášť k ranní kávě.',
    ingredients: [['hladká pšeničná mouka', 300, 'g'], ['vepřové sádlo', 125, 'g'], ['krupicový cukr do těsta', 115, 'g'], ['vejce do těsta a na potření', 2, 'ks'], ['plnotučné mléko', 430, 'ml'], ['žloutky', 4, 'ks'], ['krupicový cukr do krému', 80, 'g'], ['kukuřičný škrob', 32, 'g'], ['citron', 1, 'ks']],
    steps: [['Zadělej korpusy', 'Mouku a cukr určený do těsta promni se sádlem. Odměřená vejce určená do těsta a na potření rozšlehej. Polovinu zapracuj do těsta, zbytek ulož do lednice na potření. Z těsta utvoř placku, zabal a chlaď alespoň 45 minut.', 45], ['Uvař krém', 'Mléko ohřej s proužkem citronové kůry a kůru vyndej. Žloutky prošlehej s cukrem na krém a škrobem. Za stálého míchání k nim po částech přilévej horké mléko. Vrať směs do hrnce a krátce provař do zhoustnutí. Krém přendej do mělké nádoby, zakryj přímo na povrchu a nech vychladnout.'], ['Naplň a upeč', 'Tenkým těstem vylož formičky, naplň vychlazeným krémem a dobře uzavři menšími pláty těsta. Potři odloženým vejcem a peč v předehřáté troubě při 190 °C 22–26 minut do zezlátnutí.', 24]],
    tip: 'Na studeném krému se těsto nerozmočí tak rychle. Nech košíčky před vyklopením zpevnit.',
    substitute: 'Místo sádla použij 140 g másla a započítej změnu konzistence domácího těsta.',
    allergens: 'Pšenice, vejce a mléko.', sources: ['chut']
  },
  {
    id: 'cartellate-al-vincotto', cs: 'Vánoční křupavé růžičky s vincottem', it: 'Cartellate al vincotto', type: 'Dezert', difficulty: 'Náročná', prep: 45, cook: 25, rest: 25, portions: 8,
    intro: 'Tenké fritované spirály po krátkém ponoření do hustého vincotta zůstanou křupavé.',
    origin: 'V Apulii jsou cartellate svátečním pečivem. Různé rodiny používají svařený hroznový či fíkový koncentrát nebo med.',
    ingredients: [['hladká pšeničná mouka', 300, 'g'], ['suché bílé víno', 115, 'ml'], ['extra panenský olivový olej', 45, 'ml'], ['jemná sůl', 2, 'g'], ['vincotto z hroznů nebo fíků', 160, 'ml'], ['olej na smažení', null, '', 'podle nádoby']],
    steps: [['Vypracuj těsto', 'Z mouky, vína, oleje a soli uhněť pevné pružné těsto. Přikryté nech asi 25 minut odpočívat.', 25], ['Vytoč růžičky', 'Těsto vyválej na tenký plát. Rádýlkem nakrájej pásky široké asi 3 cm. Každý pás podélně stiskni po několika centimetrech tak, aby mezi spoji vznikly kapsičky. Pás stoč do růžičky a v několika místech přitiskni sousední závity k sobě, aby při smažení držely.'], ['Osmaž a dochuť', 'Růžičky smaž při 170 °C po dávkách do zlaté barvy. Po okapání je krátce ponoř z jedné strany do zlehka zahřátého vincotta.']],
    tip: 'Přítlaky spojuj pevně. Při smažení se volně položené okraje snadno rozvinou.',
    substitute: 'Jiná apulská domácí varianta používá místo vincotta tekutý med.',
    allergens: 'Pšenice. Víno a některá vincotta mohou obsahovat siřičitany.', sources: ['cartellate']
  }
]);

window.addRegionalRecipes('basilicata', {
  plodiny: ['Italia.it – lukánská jídla, Acquasale a strascinati', 'https://www.italia.it/en/basilicata/things-to-do/typical-food-and-dishes-in-basilicata-italy'],
  pruvodce: ['Basilicata Turistica – místní speciality', 'https://www.basilicataturistica.it/wp-content/uploads/2021/02/basilicata-guidebook_eng_web.pdf'],
  academy: ['Accademia Italiana della Cucina – recepty z Basilicaty', 'https://www.accademiaitalianadellacucina.it/it/regionistati/basilicata'],
  zelenina: ['Basilicata Turistica – gastronomie Calanchi', 'https://www.basilicataturistica.it/wp-content/uploads/2017/06/calanchi-lucani-e-dintorni_web.pdf'],
  rafanata: ['Regione Basilicata – Sapori migranti, s. 23', 'https://europa.regione.basilicata.it/fse/wp-content/uploads/2017/03/Sapori_Migranti.pdf'],
  vanoce: ['Basilicata Turistica – kaštanové calzoncelli', 'https://www.basilicataturistica.it/scopri-la-basilicata/vini-e-sapori-della-basilicata/ricette/basilicata-dalla-storia-sapore-delle-tradizioni-calzoncello-castagne/']
}, [
  {
    id: 'ferretti-peperoni-cruschi', cs: 'Těstoviny s křupavými paprikami a drobky', it: 'Maccheroni al ferretto con peperoni cruschi', type: 'Těstoviny', prep: 12, cook: 17,
    intro: 'Závitky těstovin obalí česnekový olej a navrch se rozdrobí papriky a opečený chléb.',
    origin: 'Sladké tenkostěnné papriky z okolí Senise se suší a po krátkém osmažení křupou.',
    ingredients: [['sušené těstoviny al ferretto', 330, 'g'], ['sladké sušené papriky cruschi', 28, 'g'], ['hrubá pšeničná strouhanka', 45, 'g'], ['extra panenský olivový olej', 55, 'ml'], ['česnek', 2, 'stroužky'], ['jemná sůl', null, '', 'podle chuti']],
    steps: [['Připrav papriky', 'Suché lusky podélně roztrhni a odstraň semena. Na části oleje velmi krátce opeč obě strany, jen několik sekund, a hned přendej na papír. Nech vychladnout, při chladnutí papriky zkřupnou.'], ['Opeč drobky', 'Zahřej zbytek oleje s plátky česneku. Přidej hrubé drobky a míchej do zlatohnědé barvy. Část odlož na dokončení.'], ['Spoj s těstovinami', 'Těstoviny uvař v osolené vodě na skus. Přendej je do oleje s drobky na pánvi, přidej trochu vody z hrnce a promíchej. Na talíři přidej křupavé papriky a odložené opečené drobky.']],
    tip: 'Papriky křupnou až po zchladnutí. Nečekej na křupavost přímo v horkém oleji.',
    substitute: 'Místo ferretti použij suché fusilli. Papriky cruschi se chutí ani strukturou úplně nahradit nedají.',
    allergens: 'Pšenice v těstovinách a strouhance.', sources: ['pruvodce', 'plodiny']
  },
  {
    id: "crapiata-materana", cs: "Luštěninová polévka s pšenicí z Matery", it: "Crapiata materana", type: "Polévka",
    prep: 20, cook: 100, rest: 720, portions: 6, difficulty: "Střední",
    intro: "Husté zrní a luštěniny s bramborem, olivovým olejem a vlastní šťávou.",
    origin: "Crapiata se v Mateře vaří při oslavě sklizně. Sousedé do společného hrnce přinášeli různé luštěniny a obilí.",
    ingredients: [["suchá cizrna", 100, "g"], ["suché fazole cannellini", 90, "g"], ["suché fazole borlotti", 90, "g"], ["celá pšenice", 100, "g"], ["čočka", 100, "g"], ["brambory", 220, "g"], ["voda", 2200, "ml"], ["extra panenský olivový olej", 45, "ml"], ["sůl", null]],
    steps: [
      ["Namoč zrní", "Cizrnu, fazole a pšenici namoč přes noc. Čočku propláchni těsně před vařením."],
      ["Vař luštěniny", "Namočené suroviny propláchni a zalij čerstvou vodou. Přiveď k varu, vař prudce prvních 10 minut a dál zvolna do téměř úplného změknutí. Trvá to podle surovin 60–80 minut."],
      ["Přidej čočku a brambory", "Vmíchej čočku a nakrájené brambory, vař dalších asi 25 minut a podle potřeby dolij vodu. Osol a při podávání přidej olej.", 25]
    ],
    tip: "Starší suché fazole mohou potřebovat delší vaření. Zkoušej je před přidáním brambor.",
    substitute: "Pšenici můžeš nahradit špaldou.",
    allergens: "Pšenice nebo špalda (lepek).", sources: []
  },
  {
    id: 'acquasale-lucana', cs: 'Chlebová polévka s vejci a cibulí', it: 'Acquasale lucana', type: 'Polévka', prep: 12, cook: 22,
    intro: 'Starší krajíce se v misce zalijí cibulovým základem s vejci.',
    origin: 'Název acquasale označuje více jihoitalských chlebových jídel. V okolí Metaponta se vaří i teplá verze s cibulí a vejci.',
    ingredients: [['starší pšeničný chléb', 240, 'g'], ['cibule', 2, 'ks'], ['vejce', 4, 'ks'], ['drcená rajčata', 200, 'g'], ['voda', 750, 'ml'], ['extra panenský olivový olej', 35, 'ml'], ['jemná sůl', null, '', 'podle chuti'], ['sušené chilli', null, '', 'podle chuti']],
    steps: [
      ['Nech změknout cibuli', 'Cibuli pokrájej na tenké půlměsíce. Asi 10 minut ji míchej na mírném ohni v oleji, až zesklovatí a změkne.'],
      ['Povař rajčatový základ', 'Vmíchej rajčata a podle chuti chilli. Jakmile rajčata pustí šťávu, přilij vodu, osol a asi 8 minut zvolna vař. Mezitím nasucho opeč krajíce a rozlož je do misek.'],
      ['Uvař vejce a zalij chléb', 'Vejce po jednom vyklepni do mírně vroucího základu a už nemíchej. Vař zvolna, až bílky ztuhnou. Na každý krajíc dej jedno vejce, přelij horkým základem a hned podávej.']
    ],
    tip: 'Tuhý starší chléb přilévanou tekutinu snese lépe než čerstvě nakrájený měkký.',
    substitute: 'Na pikantnější domácí variantu přidej špetku sušených pálivých paprik.',
    allergens: 'Pšenice a vejce.', sources: ['plodiny']
  },
  {
    id: "tumact-me-tulez", cs: "Těstoviny z Barile s vlašskými ořechy", it: "Tumact me tulez", type: "Těstoviny",
    prep: 20, cook: 35, rest: 0, portions: 4, difficulty: "Snadná",
    intro: "Těstoviny s rajčaty, ančovičkami a opečenou strouhankou s ořechy.",
    origin: "Recept z Barile se dochoval v místní arbërešské tradici. Jméno odkazuje na těstoviny s drobky.",
    ingredients: [["široké těstoviny z tvrdé pšenice", 360, "g"], ["loupaná rajčata v konzervě", 450, "g"], ["ančovičkové filety v oleji", 50, "g"], ["vlašské ořechy", 80, "g"], ["pšeničná strouhanka", 75, "g"], ["česnek", 2, "stroužky"], ["extra panenský olivový olej", 50, "ml"], ["chilli", null], ["sůl", null]],
    steps: [
      ["Uvař omáčku", "Česnek a špetku chilli zahřej v oleji. Přidej ančovičky a míchej, až se rozpadnou. Přilij rajčata, přisyp část nahrubo nasekaných ořechů a zvolna vař přibližně 25 minut.", 25],
      ["Opeč drobky", "Do druhé pánve dej olej, hrubé drobky chleba a zbývající nasekané ořechy. Za míchání je opeč dozlatova a odstav, aby dál netmavly."],
      ["Dokonči těstoviny", "Těstoviny uvař na skus a promíchej s rajčatovou omáčkou. Opečenou směs chleba a ořechů rozděl navrch těsně před podáváním."]
    ],
    tip: "Opražené drobky přidej až na talíři.",
    substitute: "Široké nudle lze udělat doma ze semoliny a vody.",
    allergens: "Pšenice (lepek), vlašské ořechy, ryby.", sources: []
  },
  {
    id: "baccala-alla-lucana", cs: "Treska s křupavými sušenými paprikami", it: "Baccalà con peperoni cruschi", type: "Hlavní jídlo",
    prep: 15, cook: 25, rest: 0, portions: 4, difficulty: "Snadná",
    intro: "Vařená treska s křehkými paprikami cruschi a voňavým olejem.",
    origin: "Tato kombinace patří k tradicím Avigliana a dalších částí Basilicaty. Sušená paprika se krátce osmaží, aby po zchladnutí křupla.",
    ingredients: [["odsolená treska baccalà", 750, "g"], ["sušené papriky Peperoni di Senise", 12, "ks"], ["extra panenský olivový olej", 110, "ml"], ["listová petržel", 10, "g"], ["sůl", null]],
    steps: [
      ["Povař tresku", "Zkontroluj, zda je ryba odsolená. Rozděl ji na porce a šetrně vař v mírně vroucí vodě 10–15 minut do 63 °C."],
      ["Osmaž papriky", "Papriky zbav stopek a semínek. Dokonale suché je po dávkách ponoř na několik sekund do rozpáleného oleje a pak odlož na papír."],
      ["Podávej", "Rozděl tresku na talíře, přidej křupavé papriky, trochu přecezeného paprikového oleje a petržel."]
    ],
    tip: "Papriky se spálí během pár sekund, vyjmi je hned, jak se napnou.",
    substitute: "Při použití už smažených cruschi je přidej až při servírování.",
    allergens: "Ryby.", sources: []
  },
  {
    id: 'rafanata-lucana', cs: 'Zapečená omeleta s křenem a sýrem', it: 'Rafanata lucana', type: 'Hlavní jídlo', prep: 16, cook: 30, rest: 7,
    intro: 'Tlustá omeleta s ostrým čerstvým křenem a zralým sýrem.',
    origin: 'Lukánská rafanata se spojuje s karnevalem. Kolísá množství křenu i volba sýra a někteří přidávají klobásu.',
    ingredients: [['vejce', 7, 'ks'], ['čerstvý oloupaný křen', 65, 'g'], ['strouhané pecorino', 135, 'g'], ['extra panenský olivový olej', 16, 'ml'], ['černý pepř', null, '', 'podle chuti']],
    steps: [['Připrav křen', 'Troubu předehřej na 180 °C a vymaž formu širokou asi 20 cm. Křen oloupej a nastrouhej najemno, až budeš mít všechno připravené.'], ['Spoj s vejci', 'Vejce rozšlehej s pepřem, vmíchej nastrouhané pecorino a nakonec čerstvý křen. Směs hned nalij do formy.'], ['Zapeč', 'Peč 24–30 minut, až okraje zezlátnou a střed ztuhne. Před krájením nech rafanatu chvíli odpočinout ve formě.', 25]],
    tip: 'Křen přidávej až na konci. Čerstvě strouhaný rychle ztrácí ostrost.',
    substitute: 'Zkus půl na půl pecorino a parmazán. Je to jiná domácí rovnováha slanosti.',
    allergens: 'Vejce a mléko.', sources: ['rafanata', 'zelenina']
  },
  {
    id: 'ciambotta-lucana', cs: 'Letní zelenina s rajčaty a vejci', it: 'Ciambotta lucana', type: 'Hlavní jídlo', prep: 20, cook: 36,
    intro: 'Papriky a lilek se udusí s rajčaty. Vejce na povrchu z ní dělají hlavní jídlo.',
    origin: 'Jména ciambotta a cianfotta se objevují v několika regionech jihu. Ve zdejší lukánské podobě se do zeleniny přidávají také vejce.',
    ingredients: [['lilek', 350, 'g'], ['sladká paprika', 300, 'g'], ['zralá rajčata', 500, 'g'], ['cibule', 1, 'ks'], ['vejce', 4, 'ks'], ['extra panenský olivový olej', 40, 'ml'], ['čerstvá bazalka', 8, 'g'], ['jemná sůl', null, '', 'podle chuti']],
    steps: [['Opeč lilek', 'Lilek nakrájej na stejně velké kostky a po dávkách ho osmahni na části oleje. Hotové kostky odlož, aby si udržely tvar.'], ['Podus zeleninu', 'V široké pánvi nech na zbylém oleji změknout cibuli. Přidej papriku na proužky a až pak pokrájená rajčata. Přikryj a zvolna dus do změknutí. Vrať lilek a nech společně několik minut probublat.', 15], ['Udělej důlky', 'V zelenině udělej pro každé vejce důlek. Vyklepni do nich vejce, přiklop a na mírném ohni nech bílky i žloutky zpevnit podle podávané domácí verze. Nakonec přidej natrhanou bazalku.']],
    tip: 'Lilek opeč zvlášť, aby později držel tvar.',
    substitute: 'Bez vajec bude ciambotta zeleninová příloha v jedné z jiných domácích podob.',
    allergens: 'Vejce.', sources: ['zelenina']
  },
  {
    id: "pastizz-di-rotondella", cs: "Pečené masové tašky z Rotondelly", it: "U’ pastizz r’tunnar", type: "Hlavní jídlo",
    prep: 45, cook: 30, rest: 30, portions: 6, difficulty: "Střední",
    intro: "Půlměsíce z pevného těsta plněné vepřovým masem, sýrem a petrželí.",
    origin: "Pastizz se peče v Rotondelle na jihu Basilicaty. Tradiční uzavřený tvar pomáhá udržet náplň šťavnatou.",
    ingredients: [["hladká pšeničná mouka", 400, "g"], ["sádlo", 65, "g"], ["voda", 165, "ml"], ["mleté vepřové maso", 410, "g"], ["vejce", 2, "ks"], ["pecorino", 65, "g"], ["listová petržel", 20, "g"], ["sůl", null], ["pepř", null]],
    steps: [
      ["Uhněť obal", "Z mouky, sádla, vlažné vody a špetky soli vypracuj hladké pevné těsto. Nech 30 minut přikryté odpočinout."],
      ["Naplň půlměsíce", "Náplň spoj z vepřového, jednoho vejce, nastrouhaného pecorina a nasekané petržele. Těsto rozválej a rozděl na kola. Náplň polož na jednu polovinu každého kola a po přehnutí pevně stiskni okraje, aby šťáva nevytekla."],
      ["Upeč", "Taštičky potři zbývajícím rozšlehaným vejcem a nahoře je mělce nařízni. Při 195 °C peč přibližně 27–32 minut dozlatova. Ve středu masové náplně zkontroluj alespoň 71 °C.", 30]
    ],
    tip: "Při plnění nech po obvodu volný centimetr.",
    substitute: "Sádlo lze v domácí verzi nahradit olivovým olejem.",
    allergens: "Pšenice (lepek), mléko, vejce.", sources: []
  },
  {
    id: 'calzoncelli-castagne', cs: 'Smažené kapsičky s kaštany a čokoládou', it: 'Calzoncelli di castagne', type: 'Dezert', difficulty: 'Náročná', prep: 45, cook: 25, rest: 35, portions: 8,
    intro: 'Malé vánoční kapsy z vinného těsta obsahují hladkou kaštanovo-čokoládovou náplň.',
    origin: 'Lukánské calzoncelli bývají vánoční. Místní podoby se liší mezi kaštany a cizrnou, některé se místo smažení pečou.',
    ingredients: [['hladká pšeničná mouka', 300, 'g'], ['suché bílé víno', 95, 'ml'], ['extra panenský olivový olej', 45, 'ml'], ['uvařené jedlé kaštany', 290, 'g'], ['hořká čokoláda', 85, 'g'], ['krupicový cukr', 60, 'g'], ['neslazené kakao', 10, 'g'], ['voda', 45, 'ml'], ['olej na smažení', null, '', 'podle nádoby']],
    steps: [['Vypracuj těsto', 'Mouku spoj s vínem a olivovým olejem. Zpracuj pevné těsto, zakryj ho a nech půl hodiny odležet.', 30], ['Připrav náplň', 'Kaštany rozmačkej s cukrem, kakaem a částí vody. Na slabém ohni přidej čokoládu a míchej do husté pasty. Podle tuhosti přidej zbytek vody. Zchlaď.'], ['Naplň a osmaž', 'Z tence vyváleného těsta vykroj kruhy. Naplň je malou lžičkou pasty, důkladně spoj okraje a smaž po dávkách při 170 °C dozlatova.']],
    tip: 'Suché okraje kapsy obepínají náplň pevněji. Rozmáčknutá náplň v okraji brání slepení.',
    substitute: 'Použij neslazené hotové kaštanové pyré a dávku vody uprav podle hustoty.',
    allergens: 'Pšenice. Víno může obsahovat siřičitany a čokoláda může obsahovat mléko, sóju nebo skořápkové plody.', sources: ['vanoce']
  },
  {
    id: "pettole-lucane-uvetta", cs: "Lukánské koblížky s rozinkami a skořicí", it: "Pettole lucane con uvetta e cannella", type: "Dezert",
    prep: 20, cook: 20, rest: 120, portions: 8, difficulty: "Střední",
    intro: "Smažené kousky měkkého kynutého těsta s rozinkami a skořicovým cukrem.",
    origin: "Pettole se v Basilicatě připravují i nasladko. Rozinky a skořice z nich dělají drobnou sváteční svačinu.",
    ingredients: [["hladká pšeničná mouka", 400, "g"], ["voda", 310, "ml"], ["sušené droždí", 6, "g"], ["rozinky", 80, "g"], ["krupicový cukr", 70, "g"], ["mletá skořice", 4, "g"], ["sůl", 4, "g"], ["olej na smažení", 800, "ml"]],
    steps: [
      ["Zadělej a nech těsto vykynout", "Rozinky namoč na 15 minut, slij je a osuš. Droždí rozmíchej ve vlažné vodě se špetkou odměřeného cukru. Přidej mouku a sůl, vymíchej lepivé těsto a zapracuj rozinky. Přikryj a nech asi 2 hodiny kynout, až těsto přibližně zdvojnásobí objem."],
      ["Usmaž kousky", "Dvěma lžičkami nabírej malé porce těsta a pouštěj je do oleje při 170–175 °C. Smaž v několika dávkách, každou asi 3–4 minuty dozlatova. Podle potřeby kousky otáčej."],
      ["Obal ve skořici", "Nech krátce okapat a ještě teplé kousky obal v cukru promíchaném se skořicí."]
    ],
    tip: "Dvě lehce naolejované lžičky uvolňují těsto snáz.",
    substitute: "Rozinky můžeš namočit v teplé vodě s trochou pomerančové šťávy.",
    allergens: "Pšenice (lepek).", sources: []
  }
]);

window.addRegionalRecipes('kalabrie', {
  pat: ['ARSAC Calabria – regionální katalog tradičních specialit', 'https://www.arsacweb.it/prodotti-agroalimentari-tradizionali-regione-calabria/'],
  fileja: ['ARSAC Calabria – Fileja, ’nduja a další speciality', 'https://www.arsacweb.it/wp-content/uploads/2023/09/Opuscolo-DOP-IGP-PAT_web.pdf'],
  academy: ['Accademia Italiana della Cucina – kalábrijská kuchyně', 'https://www.accademiaitalianadellacucina.it/it/regionistati/calabria'],
  morzello: ['Antica Congrega Tre Colli – Morzello z Catanzara a pitta', 'https://www.anticacongregatrecolli.it/l-illustrissimo-morzello/'],
  spada: ['Italia.it – tradice mečouna na Costa Viola', 'https://www.italia.it/it/calabria/cosa-fare/bagnara-calabra-e-scilla-i-borghi-del-pesce-spada'],
  stocco: ['Regione Calabria – Stocco alla mammolese', 'https://www.regione.calabria.it/wp-content/uploads/2023/06/237-257-Preparazioni-di-pesci-molluschi-e-crostacei-e-tecniche-particolari-di-allevamento-degli-stessi.pdf'],
  tauro: ['Italia.it – těstoviny struncatura a Gioia Tauro', 'https://www.italia.it/it/calabria/cosa-fare/cosa-vedere-gioia-tauro-dove-assaggiare-stroncatura']
}, [
  {
    id: 'fileja-nduja', cs: 'Kalábrijské závitky s ’ndujou', it: 'Fileja alla ’nduja', type: 'Těstoviny', prep: 8, cook: 25,
    intro: 'Spirálky obalí hladká rajčatová omáčka s pikantní roztíratelnou uzeninou.',
    origin: 'Těstoviny fileja i ostrá ’nduja ze Spilingy jsou spojené s oblastí Vibo Valentia. Síla uzeniny se výrobek od výrobku liší.',
    ingredients: [['sušené fileja', 340, 'g'], ['kalábrijská ’nduja', 85, 'g'], ['drcená rajčata', 420, 'g'], ['česnek', 1, 'stroužky'], ['extra panenský olivový olej', 24, 'ml'], ['strouhané pecorino', 40, 'g'], ['čerstvá bazalka', 6, 'g'], ['jemná sůl', null, '', 'podle chuti']],
    steps: [['Rozpusť uzeninu', 'Na mírném ohni zahřej olej s nasekaným česnekem. Přidej ’nduju a rozděl ji vařečkou, aby se tuk zvolna uvolnil.'], ['Přidej rajčata', 'Přilij rajčata, mírně vař 14 až 17 minut a nakonec přidej bazalku. Teprve potom případně přisol.', 15], ['Obal těstoviny', 'Fileja uvař podle obalu a promíchej s omáčkou. Je-li hustá, přidej několik lžic vody z hrnce. Posyp pecorinem.']],
    tip: 'Pokud ’nduju neznáš, dej do hrnce nejdřív dvě třetiny odměřené dávky a zbytek přidej podle ostrosti.',
    substitute: 'Tvar nahradíš fusilli. Samotné ’nduji se běžná klobása chutí nevyrovná.',
    allergens: 'Pšenice a mléko. U uzeniny zkontroluj složení.', sources: ['fileja', 'pat']
  },
  {
    id: 'morzello-catanzarese', cs: 'Pikantní catanzarské dršťky v pittě', it: 'Morzello catanzarese', type: 'Hlavní jídlo', difficulty: 'Náročná', prep: 20, cook: 125,
    intro: 'Dršťky a srdce se dlouho dusí s rajčaty. Hustá omáčka nasákne do měkkého chleba.',
    origin: 'Morzello je specialita Catanzara. Tradičně se podává v místním chlebu pitta a vnitřností může být několik druhů.',
    ingredients: [['očištěné předvařené hovězí dršťky', 500, 'g'], ['očištěné hovězí srdce', 260, 'g'], ['rajčatová passata', 600, 'g'], ['rajčatový protlak', 45, 'g'], ['voda', 350, 'ml'], ['extra panenský olivový olej', 35, 'ml'], ['bobkový list', 2, 'ks'], ['sušené oregano', 4, 'g'], ['sušené chilli', null, '', 'podle chuti'], ['pšeničná pitta', 4, 'porce'], ['jemná sůl', null, '', 'podle chuti']],
    steps: [['Připrav maso', 'Z drštěk nakrájej proužky. Ze srdce odřízni tuhou blánu a viditelný tuk, pak nakrájej na malé kousky.'], ['Nech táhnout', 'Na oleji zlehka opeč srdce. Přidej dršťky, protlak, bylinky, chilli, passatu a vodu. Zvolna vař pod poklicí 90 až 110 minut, až jsou dršťky i srdce měkké.', 90], ['Naplň chléb', 'Poklici odklop, vyndej bobkový list a na mírném ohni šťávu zredukuj. Ochutnej a podle potřeby dosol. Pittu krátce prohřej, rozkroj a naplň masem i hustou šťávou.']],
    tip: 'Vycházej z drštěk určených k tepelné úpravě od řezníka. Nezpracované syrové dršťky potřebují jiné očištění a delší vaření.',
    substitute: 'Samotné dršťky jsou zjednodušená domácí verze, protože původní jídlo kombinuje více druhů vnitřností.',
    allergens: 'Pšenice v pittě.', sources: ['morzello']
  },
  {
    id: 'pitta-catanzarese', cs: 'Catanzarský chlebový prstenec', it: 'Pitta catanzarese', type: 'Pečivo', difficulty: 'Střední', prep: 25, cook: 23, rest: 125, portions: 6,
    intro: 'Nižší měkký chléb tvarovaný dokola se po upečení rozkrojí a plní.',
    origin: 'V Catanzaru doprovází prstencovitá pitta pikantní morzello. Tento chléb je odlišný od sladké pitty ’mpigliata.',
    ingredients: [['hladká pšeničná chlebová mouka', 450, 'g'], ['voda', 290, 'ml'], ['sušené pekařské droždí', 4, 'g'], ['jemná sůl', 10, 'g'], ['extra panenský olivový olej', 16, 'ml']],
    steps: [['Zpracuj těsto', 'Mouku spoj s vodou a droždím, potom zapracuj sůl a většinu oleje. Hněť, až je těsto pružné, a nech asi 85 minut vykynout.', 85], ['Vytvaruj prstenec', 'Udělej bochánek a protáhni v něm prsty otvor o průměru 8 až 10 cm. Vnější prstenec pomalu roztáhni a přenes na plech. Potři olejem a nech ještě 35 až 40 minut vykynout.', 35], ['Upeč a rozkroj', 'Peč při 215 °C asi 20 až 23 minut, do lehce zlatého povrchu. Po krátkém vychladnutí nakrájej na porce a vodorovně rozřízni.', 20]],
    tip: 'Středový otvor udělej větší, než má být ve výsledku. Kynutím se zmenší.',
    substitute: 'Pro samotné podávání morzella použij kus měkkého bílého chleba, když pittu nemáš.',
    allergens: 'Pšenice.', sources: ['morzello']
  },
  {
    id: "pipi-malangiani-e-patati", cs: "Kalábrijské papriky, lilek a brambory", it: "Pipi, malangiani e patati", type: "Příloha",
    prep: 20, cook: 30, rest: 0, portions: 4, difficulty: "Snadná",
    intro: "Brambory, lilek a sladké papriky opečené na pánvi a spojené rajčaty.",
    origin: "Fotografie zachycuje tradiční trojici z kalábrijského údolí Stilaro. Lilek dává zelenině šťavnatější výsledek než samotné papriky s bramborami.",
    ingredients: [["brambory", 500, "g"], ["sladké papriky", 400, "g"], ["lilek", 360, "g"], ["zralá rajčata", 190, "g"], ["česnek", 2, "stroužky"], ["extra panenský olivový olej", 85, "ml"], ["sůl", null]],
    steps: [
      ["Opeč brambory", "Brambory nakrájej na menší měsíčky a na části oleje opeč dozlatova. Jakmile jsou uvnitř měkké, vyndej je děrovanou obracečkou a nech okapat."],
      ["Opeč lilek a papriky", "Lilek a papriky nakrájej na proužky. Opeč je postupně na stejné pánvi, podle potřeby přilij olej. Hotovou zeleninu nech okapat vedle brambor."],
      ["Dokonči s rajčaty", "Na zbytku oleje krátce rozvoň česnek a přidej nakrájená rajčata. Vrať do pánve všechnu opečenou zeleninu, osol a ještě asi 5 minut zvolna prohřívej. Jemně promíchej, aby se brambory nerozpadly."]
    ],
    tip: "Samostatné opékání pomáhá udržet každou složku propečenou.",
    substitute: "Použij směs červených a zelených paprik.",
    allergens: "Bez běžných deklarovaných alergenů.", sources: []
  },
  {
    id: 'melanzane-ripiene-calabresi', cs: 'Kalábrijské lilky plněné sýrem a chlebem', it: 'Melanzane ripiene alla calabrese', type: 'Hlavní jídlo', difficulty: 'Střední', prep: 27, cook: 46,
    intro: 'Lodičky z lilku nesou měkkou chlebovo-sýrovou náplň pod zlatými drobky.',
    origin: 'Mulingiani chini jsou vedené mezi kalábrijskými tradičními přípravky. Náplně se liší a některé obsahují maso.',
    ingredients: [['lilek', 4, 'ks'], ['starší pšeničný chléb', 120, 'g'], ['strouhané pecorino', 70, 'g'], ['vejce', 1, 'ks'], ['česnek', 1, 'stroužky'], ['čerstvá petržel', 12, 'g'], ['pšeničná strouhanka', 35, 'g'], ['extra panenský olivový olej', 45, 'ml'], ['voda', 90, 'ml'], ['jemná sůl', null, '', 'podle chuti']],
    steps: [['Předpeč lilek', 'Malé lilky podélně rozkroj, nařízni dužinu a potřísni trochou oleje. Peč řezem vzhůru při 200 °C asi 22 minut, až půjde dužina vydlabat.', 22], ['Připrav náplň', 'Chléb navlhči odměřenou vodou a vymačkej. Z lilků vydlabej dužinu, u slupky nech tenkou vrstvu. Dužinu nasekej, promíchej s chlebem, vejcem, sýrem, česnekem a petrželí. Mírně osol podle slanosti pecorina.'], ['Naplň a zapeč', 'Náplň rozděl do slupek, posyp strouhankou a pokapej olejem. Peč dalších 20 až 24 minut, až náplň ztuhne a drobky zezlátnou.', 22]],
    tip: 'Při dlabání u slupky nech trochu dužiny, aby se lodičky neprotrhly.',
    substitute: 'Část pecorina lze doma nahradit parmazánem. Pokrm pak bude méně ostrý.',
    allergens: 'Pšenice, vejce a mléko.', sources: ['pat']
  },
  {
    id: "polpette-alla-mammolese", cs: "Smažené masové kuličky z Mammoly", it: "Polpette alla mammolese", type: "Hlavní jídlo",
    prep: 25, cook: 20, rest: 15, portions: 4, difficulty: "Snadná",
    intro: "Masové kuličky se starším chlebem, ovčím sýrem a česnekem.",
    origin: "Tato kalábrijská úprava z Mammoly se podává čerstvě osmažená. Namočená střídka drží náplň měkkou.",
    ingredients: [["mleté vepřové maso", 500, "g"], ["starší pšeničný chléb", 130, "g"], ["pecorino", 65, "g"], ["vejce", 2, "ks"], ["česnek", 2, "stroužky"], ["listová petržel", 18, "g"], ["voda", 130, "ml"], ["olej na smažení", 550, "ml"], ["sůl", null], ["pepř", null]],
    steps: [
      ["Zadělej směs", "Z chleba použij střídku. Nech ji změknout ve vodě, dobře ji vymačkej a rozdrob do mletého masa. Přidej vejce, nastrouhané pecorino, česnek, petržel, sůl a pepř. Směs spoj jen tak dlouho, aby držela."],
      ["Vytvaruj kuličky", "Po krátkém odležení v lednici tvaruj navlhčenýma rukama stejně velké kuličky o průměru asi čtyři centimetry."],
      ["Osmaž je", "Smaž po dávkách při 170 °C, aby kuličky rovnoměrně zhnědly a uvnitř dosáhly alespoň 71 °C. Nech okapat a podávej teplé."]
    ],
    tip: "Zkušební kulička pomůže ověřit sůl a konzistenci.",
    substitute: "Část masa můžeš vyměnit za mleté telecí.",
    allergens: "Pšenice (lepek), vejce, mléko.", sources: []
  },
  {
    id: 'pitta-mpigliata', cs: 'Sváteční šneky s ořechy, rozinkami a medem', it: 'Pitta ’mpigliata', type: 'Dezert', difficulty: 'Náročná', prep: 55, cook: 40, rest: 25, portions: 8,
    intro: 'V kulaté formě se pečou těsně u sebe spirály z tenkého těsta s medovými ořechy.',
    origin: 'Sladká pitta ’mpigliata se spojuje se Silou a se svátky. Kolem Crotone se obdobě říká také pitta ’nchiusa.',
    ingredients: [['hladká pšeničná mouka', 350, 'g'], ['suché bílé víno', 145, 'ml'], ['extra panenský olivový olej', 65, 'ml'], ['vlašské ořechy', 190, 'g'], ['rozinky', 110, 'g'], ['med', 115, 'g'], ['pomeranč', 1, 'ks'], ['mletá skořice', 4, 'g'], ['jemná sůl', 2, 'g']],
    steps: [['Vypracuj těsto', 'Mouku se solí spoj s vínem a olejem. Uhněť hladké těsto a nech je přikryté 25 minut stát.', 25], ['Naplň spirály', 'Rozinky krátce namoč do teplé vody a osušené spoj s nasekanými ořechy, kůrou, skořicí a částí medu. Tenké pásy těsta posyp směsí, podélně přehni a stoč do šneků.'], ['Upeč pohromadě', 'Šneky seřaď do máslem nepotřené formy vyložené pečicím papírem. Peč při 175 °C asi 35 až 40 minut. Ještě teplé potřísni zbytkem medu.', 35]],
    tip: 'Šneky dávej blízko k sobě, aby se při pečení o sebe opíraly. Pásky příliš nenatáčej napevno.',
    substitute: 'Místo části vlašských ořechů lze přidat mandle v jiné domácí podobě náplně.',
    allergens: 'Pšenice a vlašské ořechy. Víno i rozinky mohou obsahovat siřičitany.', sources: ['fileja', 'pat']
  },
  {
    id: 'susumelle', cs: 'Medové kakaové pečivo s čokoládou', it: 'Susumelle calabresi', type: 'Dezert', prep: 25, cook: 18, rest: 30, portions: 8,
    intro: 'Měkké oválné sušenky z medového těsta se po vychladnutí shora namáčejí do čokolády.',
    origin: 'Kalábrijské susumelle eviduje regionální soupis. K domovu a svátkům se vážou různé verze s kořením a polevou.',
    ingredients: [['hladká pšeničná mouka', 300, 'g'], ['med', 165, 'g'], ['neslazené kakao', 18, 'g'], ['krupicový cukr', 45, 'g'], ['prášek do pečiva', 7, 'g'], ['mletá skořice', 4, 'g'], ['voda', 70, 'ml'], ['hořká čokoláda', 150, 'g']],
    steps: [['Připrav těsto', 'Rozmíchej mouku s kakaem, cukrem, skořicí a práškem do pečiva. Přidej vlažný med s vodou a vypracuj měkké těsto.'], ['Vykroj ovály', 'Plát rozválej na asi 8 mm, vykroj ovály a polož na plech s rozestupy. Peč 13 až 16 minut při 175 °C. Ovály nech vychladnout.', 14], ['Potáhni čokoládou', 'Rozpusť čokoládu a horní strany sušenek do ní krátce ponoř. Nech ztuhnout na mřížce.']],
    tip: 'Kusy vyndej, jakmile okraje drží tvar. Příliš dlouhé pečení medové těsto vysuší.',
    substitute: 'Nech pečivo bez polevy jako jednodušší domácí obměnu.',
    allergens: 'Pšenice. U čokolády ověř mléko, sóju a možné stopy skořápkových plodů.', sources: ['pat']
  },
  {
    id: 'stocco-mammolese', cs: 'Sušená treska na rajčatech s bramborami', it: 'Stocco alla mammolese', type: 'Hlavní jídlo', difficulty: 'Střední', prep: 23, cook: 46,
    intro: 'Podušené brambory, olivy a treska dovařená v rajčatové šťávě s chilli.',
    origin: 'Mammola je známá zpracováním sušené tresky stocco. Recept počítá s rybou namočenou a připravenou k vaření.',
    ingredients: [['namočený stoccafisso bez kostí', 650, 'g'], ['brambory', 650, 'g'], ['loupaná rajčata', 600, 'g'], ['červená cibule', 1, 'ks'], ['černé olivy', 85, 'g'], ['extra panenský olivový olej', 40, 'ml'], ['voda', 220, 'ml'], ['sušené chilli', null, '', 'podle chuti'], ['jemná sůl', null, '', 'podle chuti']],
    steps: [['Uvař rajčatový základ', 'Cibuli nakrájej na tenké plátky a změkči na oleji. Přidej rajčata, chilli a vodu a deset minut lehce vař.'], ['Přidej brambory', 'Brambory nakrájej na měsíčky, ponoř je do omáčky a vař asi 15 minut, až jsou téměř měkké.', 15], ['Přidej rybu a olivy', 'Na brambory polož větší kusy namočené ryby, přidej olivy a zakryj. Zvolna vař asi 15–20 minut. Obsah nemíchej, občas zakrouži celým hrncem. Jakmile jsou brambory měkké a ryba se snadno rozdělí na lupínky, ochutnej, případně dosol a nech několik minut ustát.', 15]],
    tip: 'Po přidání ryby pohybuj hrncem namísto míchání, ať se kusy nerozpadnou.',
    substitute: 'Odsolená nasolená treska je chuťově odlišná domácí náhrada za namočenou sušenou tresku.',
    allergens: 'Ryby.', sources: ['stocco']
  },
  {
    id: 'struncatura-acciughe', cs: 'Tmavé těstoviny s ančovičkami a strouhankou', it: 'Struncatura con acciughe e mollica', type: 'Těstoviny', prep: 12, cook: 18,
    intro: 'Hrubý povrch těstovin zachytí ančovičkový olej a křupavé opečené drobky.',
    origin: 'Struncatura je tmavší těstovina spojená s Gioia Tauro. Domácí podání s drobky staví na jednoduché úpravě z místních zásob.',
    ingredients: [['sušená struncatura', 330, 'g'], ['ančovičkové filety v oleji', 6, 'ks'], ['hrubá pšeničná strouhanka', 58, 'g'], ['česnek', 2, 'stroužky'], ['extra panenský olivový olej', 45, 'ml'], ['sušené chilli', null, '', 'podle chuti'], ['jemná sůl', null, '', 'podle chuti']],
    steps: [['Opeč drobky', 'Střídku rozdrob nahrubo a na malé pánvi ji opékej za stálého míchání, až zezlátne. Přesyp ji na talíř, kde zůstane křupavá.'], ['Rozpusť ančovičky', 'Na mírném ohni rozvoň v olivovém oleji česnek a chilli. Přidej scezené ančovičky a vařečkou je v oleji rozetři.'], ['Spoj s těstovinami', 'Struncaturu uvař na skus a přenes ji rovnou do pánve. Přidej pár lžic vody z vaření a prohoď, až se olej spojí s vodou v lehkou omáčku. Opečenou střídku nasyp až na talíři.']],
    tip: 'Vodu osol jen mírně, aby se slaná chuť ančoviček dala vyvážit.',
    substitute: 'Použij celozrnné linguine. Zachováš pevnější strukturu, ale změníš druh těstoviny.',
    allergens: 'Pšenice a ryby.', sources: ['tauro', 'fileja']
  }
]);

window.addRegionalRecipes('kampanie', {
  jidla: ['Italia.it – tradiční kampánská jídla', 'https://www.italia.it/it/campania/cosa-fare/prodotti-piatti-tipici-campani'],
  pizza: ['AVPN – zásady neapolské pizzy', 'https://www.pizzanapoletana.org/it/ricetta_pizza_napoletana'],
  gnocchi: ['GialloZafferano – gnocchi alla sorrentina', 'https://ricette.giallozafferano.it/Gnocchi-alla-sorrentina.html'],
  scarola: ['GialloZafferano – pizza di scarola', 'https://ricette.giallozafferano.it/Pizza-di-scarola.html'],
  pasta: ['Italia.it – kampánské těstoviny s mušlemi', 'https://www.italia.it/it/italia/cosa-fare/tipi-di-pasta-italiana-formati-e-ricette'],
  pastiera: ['GialloZafferano – pastiera napoletana', 'https://ricette.giallozafferano.it/Pastiera-napoletana.html'],
  torta: ['GialloZafferano – torta caprese', 'https://ricette.giallozafferano.it/Torta-caprese.html'],
  ischia: ['Visit Ischia – králík na ostrově Ischia', 'https://www.visitischia.info/en/rabbit-allischitana-original-recipe-and-where-to-enjoy-it/'],
  gatto: ['GialloZafferano – bramborový gattò', 'https://ricette.giallozafferano.it/Gateau-di-patate.html']
}, [
  {
    id: 'pizza-margherita-domaci', cs: 'Domácí neapolská margherita', it: 'Pizza Margherita', type: 'Pečivo', difficulty: 'Náročná', prep: 40, cook: 35, rest: 360,
    intro: 'Ručně vytažené těsto s nadýchaným okrajem nese rajčata, mozzarellu a bazalku.',
    origin: 'Margherita patří mezi neapolské klasiky. Tato příprava upravuje kynutí a pečení pro domácí troubu.',
    ingredients: [['hladká pšeničná mouka na pizzu', 600, 'g'], ['voda', 380, 'ml'], ['jemná sůl do těsta', 16, 'g'], ['sušené pekařské droždí', 1.5, 'g'], ['celá loupaná rajčata', 420, 'g'], ['mozzarella fior di latte', 320, 'g'], ['čerstvá bazalka', 12, 'g'], ['extra panenský olivový olej', 30, 'ml'], ['jemná sůl na rajčata', null, '', 'podle chuti']],
    steps: [['Vymíchej těsto', 'Droždí dobře vmíchej do mouky, přidej vodu a potom sůl. Hněť do pružna a nech zakryté asi 2 hodiny kynout.'], ['Naporcuj a nech dokynout', 'Rozděl těsto na čtyři stejně velké bochánky. V zakryté nádobě je nech 3 až 4 hodiny při pokojové teplotě.'], ['Roztáhni a oblož', 'Mozzarellu nakrájej a nech vykapat. Rajčata hrubě rozmačkej a osol. Každý bochánek roztahuj od středu a nech okraj silnější. Střídmě přidej rajčata, sýr a olej.'], ['Peč po jedné', 'Kámen nebo ocel rozehřívej s troubou na maximum alespoň 40 minut, obrácený plech nech dobře nahřát. Pizzy peč po jedné. Při 250–275 °C počítej přibližně s 6–9 minutami. V méně výkonné troubě peč déle, až se okraj vybarví i dno zpevní. Bazalku přidej po vyjmutí.', 7]],
    tip: 'Kámen, ocel nebo plech nahřívej nejméně 40 minut. Zahlcení mokrou oblohou se projeví na středu.',
    substitute: 'Méně vodnatá mozzarella poslouží v domácí troubě, když čerstvou nezvládneš včas nechat vykapat.',
    allergens: 'Pšenice a mléko.', sources: ['pizza', 'jidla']
  },
  {
    id: 'gnocchi-sorrentina', cs: 'Noky zapečené v rajčatech s mozzarellou', it: 'Gnocchi alla sorrentina', type: 'Těstoviny', prep: 15, cook: 37,
    intro: 'Bramborové noky se po krátkém zapečení spojují s rajčaty, bazalkou a vláčným sýrem.',
    origin: 'Sorrentská podoba využívá kampánská rajčata a fior di latte. V tomto domácím postupu se vychází z hotových bramborových noků.',
    ingredients: [['bramborové gnocchi s pšeničnou moukou', 700, 'g'], ['rajčatová passata', 600, 'g'], ['mozzarella', 210, 'g'], ['strouhaný parmazán', 45, 'g'], ['česnek', 1, 'stroužky'], ['čerstvá bazalka', 10, 'g'], ['extra panenský olivový olej', 25, 'ml'], ['jemná sůl', null, '', 'podle chuti']],
    steps: [['Připrav sugo', 'Olivový olej zvolna zahřej s rozdrceným česnekem, přidej passatu a nech ji asi 18 minut zhoustnout. Vyjmi česnek, přidej bazalku a podle potřeby sůl.', 18], ['Krátce uvař noky', 'Noky vlož do osolené vroucí vody a po vyplavání je přendej do rajčat. Vmíchej polovinu dobře okapané mozzarelly.'], ['Zapeč', 'Rozlož do formy, posyp zbytkem sýra a parmazánem. Peč při 220 °C asi 10 až 13 minut, až okraje bublají a sýr zlátne.', 11]],
    tip: 'Mokrá mozzarella omáčku zředí. Před pečením ji nech důkladně vykapat.',
    substitute: 'Domácí bramborové noky mohou hotové nahradit ve stejné hmotnosti.',
    allergens: 'Pšenice a mléko. Kupované noky mohou obsahovat vejce.', sources: ['jidla', 'gnocchi']
  },
  {
    id: 'spaghetti-vongole-campania', cs: 'Špagety s mušlemi vongole', it: 'Spaghetti alle vongole', type: 'Těstoviny', difficulty: 'Střední', prep: 20, cook: 22, rest: 0,
    intro: 'Šťáva z mušlí se s česnekem, petrželí a těstovinovou vodou promění v lehkou omáčku.',
    origin: 'Těstoviny s vongole patří na pobřeží Kampánie i do jiných míst s přístupem k moři.',
    ingredients: [['sušené špagety', 320, 'g'], ['živé mušle vongole', 900, 'g'], ['česnek', 2, 'stroužky'], ['čerstvá petržel', 18, 'g'], ['extra panenský olivový olej', 50, 'ml'], ['sušené chilli', null, '', 'podle chuti'], ['jemná sůl', null, '', 'podle chuti']],
    steps: [['Zkontroluj mušle', 'Vyhoď mušle s prasklou lasturou a otevřené, které se po poklepání nezavřou. Podle údajů na obalu je opláchni. Pokud nejsou zbavené písku, nech je v lednici v chladné osolené vodě podle pokynů prodejce, zpravidla až 2–3 hodiny. Pak je znovu opláchni.'], ['Otevři mušle párou', 'Na oleji zlehka rozvoň česnek a chilli. Přidej mušle, přikryj a na vyšším ohni zahřívej několik minut. Otevřené průběžně vyjímej a ty, které zůstaly zavřené, vyhoď. Šťávu přeceď přes jemné sítko a vrať do pánve.'], ['Dokonči v pánvi', 'Špagety začni vařit v mírně osolené vodě. Asi dvě minuty před časem na obalu je sceď, naběračku vody si nech stranou. Těstoviny dovař v přecezené šťávě a podle potřeby přilévej odloženou vodu. Otevřené mušle a nasekanou petržel přidej až na krátké závěrečné prohřátí.']],
    tip: 'Čas navíc na zbavení písku je potřeba jen u nevyčištěných mušlí. Těstovinovou vodu sol mírně, šťáva z mušlí sama bývá slaná.',
    substitute: 'Se slávkami vznikne jiný pobřežní pokrm. Použij obdobný postup kontroly a otevření.',
    allergens: 'Pšenice a měkkýši.', sources: ['pasta']
  },
  {
    id: 'pizza-di-scarola', cs: 'Neapolský koláč s listovou čekankou', it: 'Pizza di scarola', type: 'Pečivo', difficulty: 'Střední', prep: 35, cook: 50, rest: 135, portions: 6,
    intro: 'Kynuté těsto uzavírá sytou náplň z čekanky, oliv a slaných ančoviček.',
    origin: 'Pizza di scarola se v Neapoli pojí se zimními svátky. Rozinky, piniové oříšky a kapary patří k obměnám.',
    ingredients: [['hladká pšeničná mouka', 440, 'g'], ['voda', 270, 'ml'], ['sušené pekařské droždí', 4, 'g'], ['jemná sůl', 8, 'g'], ['extra panenský olivový olej', 50, 'ml'], ['širokolistá čekanka escarole', 750, 'g'], ['ančovičkové filety v oleji', 5, 'ks'], ['černé olivy', 80, 'g'], ['kapary', 25, 'g'], ['česnek', 1, 'stroužky']],
    steps: [['Zadělej těsto', 'Mouku smíchej s vodou, droždím a solí a zapracuj polovinu oleje. Hněť dohladka a nechej zhruba 100 minut kynout.', 100], ['Podus náplň', 'Čekanku omyj, nech okapat a překrájej. Na zbytku oleje rozpusť ančovičky s česnekem. Přidej čekanku, opláchnuté kapary a olivy. Dus bez poklice, až náplň změkne a v pánvi nezůstane volná tekutina. Nech vychladnout.'], ['Naplň a upeč', 'Ze dvou třetin těsta vyválej větší plát a vylož jím dno i boky formy o průměru asi 26 cm. Rozlož vychladlou náplň, přiklop menším plátem a okraje pevně spoj. Nech dalších 30 minut kynout. Povrch propíchni a peč při 195 °C asi 32–37 minut.', 32]],
    tip: 'Náplň před uzavřením zchlaď a nech ji zbavit volné tekutiny. Dno pak nebude mokré.',
    substitute: 'Listovou čekanku lze zčásti doplnit mangoldem, který zjemní chuť domácí verze.',
    allergens: 'Pšenice a ryby.', sources: ['jidla', 'scarola']
  },
  {
    id: 'ragu-napoletano', cs: 'Neapolské ragú z pomalu dušeného masa', it: 'Ragù napoletano', type: 'Těstoviny', difficulty: 'Náročná', prep: 30, cook: 260,
    intro: 'V rajčatech se dlouze připravují celé kusy masa. Na ziti přijde zredukovaná omáčka a maso se může podávat zvlášť.',
    origin: 'Neapolské ragú se pojí s nedělním obědem. Domácnosti do něj dávají různé řezy hovězího i vepřového.',
    ingredients: [['sušené ziti nebo dlouhé maccheroni', 360, 'g'], ['hovězí kližka bez kosti', 400, 'g'], ['vepřová žebra', 420, 'g'], ['rajčatová passata', 1050, 'g'], ['rajčatový protlak', 40, 'g'], ['cibule', 1, 'ks'], ['suché červené víno', 140, 'ml'], ['extra panenský olivový olej', 40, 'ml'], ['voda', 220, 'ml'], ['jemná sůl', null, '', 'podle chuti']],
    steps: [['Opeč maso', 'Osuš větší kusy masa a opeč je po dávkách na části oleje. Přendej na talíř, ve zbytku oleje změkči najemno nakrájenou cibuli.'], ['Založ ragú', 'Vmíchej protlak, zalij vínem a seškrábni přípečky. Nech víno krátce odvařit. Vrať maso, přilij passatu s vodou a nech pod pootevřenou poklicí sotva probublávat nejméně 3 hodiny. Občas promíchej. Podle tuhosti masa pokračuj až ke 4 hodinám, dokud nebude měkké.', 180], ['Dolaď a podávej', 'Když je maso měkké, vyndej je a udrž v teple. Seber přebytečný tuk, dosol a podle potřeby omáčku zredukuj. Ziti uvař na skus v osolené vodě a promíchej s částí omáčky. Maso podávej zvlášť s trochou ragú.']],
    tip: 'Ragú se má sotva pohybovat, jinak se rajčata na dně chytí dřív, než maso změkne.',
    substitute: 'Místo žeber použij vepřovou plec. Méně kostí šťávu trochu odlehčí.',
    allergens: 'Pšenice. Víno může obsahovat siřičitany.', sources: ['jidla']
  },
  {
    id: 'insalata-caprese', cs: 'Salát z rajčat, mozzarelly a bazalky', it: 'Insalata caprese', type: 'Salát', prep: 15,
    intro: 'Tento salát stojí na opravdu vyzrálých rajčatech, čerstvé mozzarelle a dobrém olivovém oleji.',
    origin: 'Salát se názvem i tradičním podáváním spojuje s ostrovem Capri. Podobné kombinace rajčat a sýra najdeš i jinde v Kampánii.',
    ingredients: [['zralá masitá rajčata', 400, 'g'], ['čerstvá mozzarella', 250, 'g'], ['čerstvá bazalka', null, ''], ['extra panenský olivový olej', null, ''], ['sušené oregano', null, ''], ['jemná sůl', null, '', 'podle chuti']],
    steps: [['Nech sýr okapat', 'Mozzarellu vyndej z nálevu, nakrájej na silnější plátky a odsaj z nich přebytečnou vodu čistou papírovou utěrkou.'], ['Rozlož plátky', 'Omytá rajčata nakrájej na stejnoměrné plátky. Na talíři je střídej s mozzarellou a přidej lístky čerstvé bazalky.'], ['Osol a podávej', 'Salát zakápni olivovým olejem, dochuť solí a špetkou sušeného oregana. Podávej hned.']],
    tip: 'Řiď se hlavně chutí rajčat. Na pevné, ale nezralé kusy nemá cenu spěchat.',
    substitute: 'Zkus kravský fior di latte místo buvolí mozzarelly nebo naopak podle toho, co máš čerstvé.',
    allergens: 'Mléko.', sources: ['jidla']
  },
  {
    id: 'pastiera-napoletana', cs: 'Velikonoční koláč s ricottou a pšenicí', it: 'Pastiera napoletana', type: 'Dezert', difficulty: 'Náročná', prep: 55, cook: 78, rest: 210, portions: 12,
    intro: 'Mřížkový koláč plní ricotta, vařená pšenice, kandované citrusy a jemná vůně pomerančového květu.',
    origin: 'Pastiera patří k neapolským velikonočním moučníkům a často se nechává po upečení rozležet.',
    ingredients: [['hladká pšeničná mouka', 320, 'g'], ['máslo', 155, 'g'], ['krupicový cukr do těsta', 110, 'g'], ['vejce do těsta', 2, 'ks'], ['uvařená pšenice na pastieru', 325, 'g'], ['plnotučné mléko', 145, 'ml'], ['ricotta', 400, 'g'], ['krupicový cukr do náplně', 200, 'g'], ['vejce do náplně', 3, 'ks'], ['kandovaná citrusová kůra', 80, 'g'], ['potravinářská voda z pomerančových květů', 10, 'ml'], ['citron', 1, 'ks']],
    steps: [['Připrav křehké těsto', 'Promni mouku s máslem a cukrem do drobků. Spoj oběma vejci, zplošti a nech v lednici hodinu.', 60], ['Připrav náplň', 'Předvařenou pšenici s mlékem a proužkem citronové kůry za míchání zvolna provař do krémova, asi 12 minut. Kůru vyndej, směs rozprostři do mělké nádoby a nech vychladnout. Pak ji spoj s dobře okapanou ricottou, cukrem na náplň, vejci, kandovanou kůrou a vodou z květů.'], ['Sestav a upeč', 'Dvěma třetinami těsta vyváleného zhruba na 3 mm vylož dno i stěny formy o průměru 25 cm. Nalij náplň a ze zbytku těsta vytvoř mřížku. Peč při 170 °C asi 60–66 minut, až je kraj zlatý a náplň zpevní. Koláč nech úplně vychladnout ve formě a teprve pak ho krájej.', 60]],
    tip: 'Řidší ricottu nech předem vykapat. Hotový koláč nech úplně zchladnout, pak ho ulož do lednice.',
    substitute: 'Pokud neseženeš vodu z pomerančových květů, přidej pomerančovou kůru. Vůně domácí verze bude jiná.',
    allergens: 'Pšenice, vejce a mléko. U kandované kůry ověř případné siřičitany.', sources: ['jidla', 'pastiera']
  },
  {
    id: 'torta-caprese', cs: 'Čokoládovo-mandlový dort z Capri', it: 'Torta caprese', type: 'Dezert', difficulty: 'Střední', prep: 25, cook: 40, rest: 65, portions: 8,
    intro: 'Tmavý čokoládový korpus s mandlemi se při pečení lehce zvedne, ale střed zůstane vláčný.',
    origin: 'Moučník se spojuje s ostrovem Capri. Existují různé podoby tmavé čokoládové i světlé citronové caprese.',
    ingredients: [['hořká čokoláda', 180, 'g'], ['mleté mandle', 195, 'g'], ['máslo', 150, 'g'], ['vejce', 4, 'ks'], ['krupicový cukr', 145, 'g'], ['moučkový cukr', 12, 'g']],
    steps: [['Rozpusť základ', 'Máslo s čokoládou spolu rozpusť a nech zchladnout na vlažno. Odděl žloutky od bílků.'], ['Zamíchej těsto', 'Žloutky vyšlehej se dvěma třetinami cukru, vmíchej čokoládu i mandle. Bílky vyšlehej se zbylým cukrem a jemně je zapracuj.'], ['Upeč a zchlaď', 'Těsto nalij do formy s pečicím papírem o průměru asi 22 cm. Peč při 170 °C 35 až 40 minut, až na špejli zůstanou vlhké drobky. Po úplném vychladnutí posyp cukrem.', 36]],
    tip: 'Krájej až vychlazený korpus. Jeho vláčný střed se po upečení postupně zpevní.',
    substitute: 'Hruběji mleté mandle vytvoří rustikálnější domácí strukturu.',
    allergens: 'Mandle, vejce a mléko. U čokolády ověř sóju a další skořápkové plody.', sources: ['jidla', 'torta']
  },
  {
    id: 'coniglio-ischitana', cs: 'Králík na víně a rajčatech po ischijsku', it: 'Coniglio all’ischitana', type: 'Hlavní jídlo', difficulty: 'Střední', prep: 23, cook: 85,
    intro: 'Maso zprudka opečené s česnekem se pak pomalu dusí s rajčaty, bílým vínem a bylinkami.',
    origin: 'Nedělní králík je součástí kuchyně ostrova Ischia. Ochucení bylinkami se mezi rodinami mění.',
    ingredients: [['naporcovaný králík s kostí', 1200, 'g'], ['cherry rajčata', 400, 'g'], ['suché bílé víno', 170, 'ml'], ['česnek', 4, 'stroužky'], ['extra panenský olivový olej', 55, 'ml'], ['čerstvý tymián', 5, 'g'], ['čerstvá petržel', 10, 'g'], ['voda', 150, 'ml'], ['jemná sůl', null, '', 'podle chuti'], ['černý pepř', null, '', 'podle chuti']],
    steps: [['Opeč králíka', 'Jednotlivé porce osuš a ze všech stran po dávkách opeč na rozpáleném oleji. Přendej na talíř a v hrnci rozvoň česnek.'], ['Podus s vínem', 'Králíka vrať do hrnce a přilij víno. Nech je krátce zredukovat, pak přidej rajčata, tymián a vodu. Zakryj a mírně dus přibližně 55–70 minut, až je maso měkké a v nejsilnější části bez dotyku s kostí dosáhne alespoň 71 °C.', 55], ['Dokonči šťávu', 'Odkryj a na vyšším ohni ji nech chvíli zhoustnout. Osol, opepři a posyp sekanou petrželí.']],
    tip: 'Na silnějším ohni pouze opékej. U pomalého dušení přidej trochu vody, pokud dno vyschne.',
    substitute: 'Kuřecí stehna mají odlišnou chuť, ale v domácí obměně mohou posloužit. Dus je podle velikosti do propečení.',
    allergens: 'Víno může obsahovat siřičitany.', sources: ['ischia', 'jidla']
  },
  {
    id: 'gatto-di-patate', cs: 'Bramborový nákyp se sýrem a šunkou', it: 'Gattò di patate', type: 'Hlavní jídlo', prep: 25, cook: 65, rest: 12, portions: 6,
    intro: 'Vrstvený bramborový nákyp má krémový střed se sýrem a křupavou strouhankovou kůrku.',
    origin: 'Kampánské gattò vychází názvem z francouzského gâteau. Podobný bramborový nákyp se připravuje také na Sicílii.',
    ingredients: [['moučnaté brambory', 1000, 'g'], ['vejce', 2, 'ks'], ['máslo', 50, 'g'], ['strouhaný parmazán', 65, 'g'], ['mozzarella', 180, 'g'], ['vařená vepřová šunka', 150, 'g'], ['pšeničná strouhanka', 65, 'g'], ['jemná sůl', null, '', 'podle chuti'], ['černý pepř', null, '', 'podle chuti']],
    steps: [['Připrav bramborovou hmotu', 'Brambory uvař doměkka, oloupej a za tepla jemně rozšťouchej. Vmíchej většinu másla, část si nech na formu i povrch. Až budou brambory vlažné, přidej vejce, parmazán, pepř a přiměřeně sůl.'], ['Navrstvi sýr a šunku', 'Formu asi 23 cm vymaž máslem a vysyp strouhankou. Přitlač polovinu brambor, rozlož pokrájenou šunku a okapanou mozzarellu a přikryj druhou půlkou brambor.'], ['Zapeč a nech ustát', 'Povrch přetři trochou másla, posyp zbytkem strouhanky a peč při 195 °C asi 30 až 35 minut do zlaté barvy. Po vytažení nech 12 minut ustát.', 32]],
    tip: 'Brambory rozmělněné ručně drží lépe než rozmixované, které mohou lepit.',
    substitute: 'Místo šunky zkus v domácí verzi pár tenkých plátků jemného salámu a sýr podle něj dosol.',
    allergens: 'Pšenice, vejce a mléko. U šunky ověř složení.', sources: ['jidla', 'gatto']
  }
]);
