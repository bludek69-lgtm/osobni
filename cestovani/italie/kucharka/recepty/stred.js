(() => {
  'use strict';

  function recept(id, cs, it, type, [prep, cook = 0, rest = 0, portions = 4], {
    intro, origin, ingredients, steps, tip, substitute, allergens, sources, difficulty = 'Snadná'
  }) {
    return { id, cs, it, type, difficulty, prep, cook, rest, portions, intro, origin, ingredients, steps, tip, substitute, allergens, sources };
  }

  window.addRegionalRecipes('emilia-romagna', {
    ragù: ['Bologna Welcome – boloňské ragù', 'https://www.bolognawelcome.com/it/altro/ricette-e-prodotti-tipici/ragu-alla-bolognese'],
    lasagne: ['Bologna Welcome – zelené lasagne', 'https://www.bolognawelcome.com/en/other/recipes-and-typical-products/lasagne-verdi-alla-bolognese-2'],
    primi: ['Emilia Romagna Turismo – tradiční první chody', 'https://emiliaromagnaturismo.it/index.php/it/food-valley/emilia-romagna-nel-piatto/primi-piatti'],
    chleby: ['Emilia Romagna Turismo – tradiční pečivo', 'https://emiliaromagnaturismo.it/it/food-valley/emilia-romagna-nel-piatto/pane'],
    piadina: ['GialloZafferano – piadina romagnola', 'https://ricette.giallozafferano.it/Piadina-Romagnola.html'],
    erbazzone: ['Emilia Romagna Turismo – erbazzone z Reggia', 'https://emiliaromagnaturismo.it/index.php/it/food-valley/prodotti-dop-igp/erbazzone-reggiano-igp'],
    sladke: ['Bologna Welcome – tradiční recepty', 'https://www.bolognawelcome.com/it/informazioni-turistiche/ambiente-5-enogastronomia/famiglia-03-ricette-della-tradizione/sottofamiglia-00-ricette'],
    zuppa: ['GialloZafferano – zuppa inglese', 'https://ricette.giallozafferano.it/Zuppa-inglese.html']
  }, [
    recept('ragu-alla-bolognese', 'Boloňské ragù s tagliatelle', 'Tagliatelle al ragù alla bolognese', 'Těstoviny', [20, 140], {
      intro: 'Vaječné nudle se zvolna dušeným masovým ragù.', origin: 'Boloňská tradice spojuje husté ragù s širokými vaječnými tagliatelle.',
      ingredients: [['vaječné tagliatelle', 360, 'g'], ['mleté hovězí', 400, 'g'], ['čerstvá pancetta', 150, 'g'], ['cibule', 60, 'g'], ['mrkev', 60, 'g'], ['řapíkatý celer', 60, 'g'], ['suché červené víno', 150, 'ml'], ['passata', 200, 'g'], ['dvojitý rajčatový protlak', 1, 'lžíce'], ['zeleninový vývar', 200, 'ml'], ['extra panenský olivový olej', 45, 'ml'], ['sůl a pepř', null, '']],
      steps: [['Opeč základ', 'Nadrobno nakrájenou pancettu rozškvař v oleji. Přidej jemně nasekanou cibuli, mrkev a celer a pomalu je nech změknout. Zesil oheň, přidej mleté hovězí a zhruba deset minut ho opékej a rozděluj vařečkou.'], ['Dlouze povař', 'Přilij víno a nech ho odvařit. Přidej protlak, passatu a horký vývar. Přiklop a na mírném ohni nech asi dvě hodiny probublávat. Občas promíchej, v polovině vaření osol a opepři. Pokud omáčka příliš zhoustne, přilij trochu horkého vývaru.', 120], ['Promíchej', 'Tagliatelle uvař na skus, sceď je a promíchej s hotovým ragù.']],
      tip: 'Hotové ragù má držet na nudlích. Když je řídké, posledních pár minut ho vař odkryté.', substitute: 'Použij čerstvý nesolený vepřový bok, pokud neseženeš čerstvou pancettu.', allergens: 'Pšenice (lepek), vejce, celer a možné siřičitany ve víně. U vývaru a pancetty zkontroluj složení.', sources: ['ragù']
    }),
    recept('lasagne-verdi-bolognesi', 'Zelené boloňské lasagne', 'Lasagne verdi alla bolognese', 'Těstoviny', [25, 50, 12], {
      intro: 'Špenátové těstoviny zapékané po vrstvách s ragù a bešamelem.', origin: 'Zelené lasagne s ragù a parmazánem patří k boloňské sváteční kuchyni.',
      ingredients: [['čerstvé špenátové lasagne', 360, 'g'], ['hotové boloňské ragù', 750, 'g'], ['mléko', 650, 'ml'], ['máslo', 55, 'g'], ['pšeničná mouka', 55, 'g'], ['Parmigiano Reggiano', 110, 'g'], ['muškátový oříšek a sůl', null, '']],
      steps: [['Uvař bešamel', 'Mouku krátce osmahni v másle. Po částech zašlehej mléko, asi 8 minut provař a ochuť solí a muškátem.', 8], ['Navrstvi', 'Pláty připrav podle obalu. Do formy asi 20 × 28 cm dej trochu bešamelu a střídavě pláty, ragù, bešamel a sýr. Navrch patří bešamel a sýr.'], ['Zapeč', 'Při 185 °C peč 35–40 minut do zlatavých okrajů. Před krájením nech 12 minut stát.', 38]],
      tip: 'Připrav řidší bešamel a těstoviny zcela zakryj omáčkou.', substitute: 'Obyčejné čerstvé vaječné pláty fungují v domácí verzi stejně.', allergens: 'Pšenice (lepek), vejce a mléko. V ragù zkontroluj celer a případné siřičitany.', sources: ['lasagne'], difficulty: 'Střední'
    }),
    recept('tortellini-in-brodo', 'Masové tortellini ve vývaru', 'Tortellini in brodo', 'Polévka', [75, 25, 30], {
      intro: 'Malé plněné taštičky podávané v čistém vývaru.', origin: 'Tortellini má silnou tradici v Boloni i Modeně. Zde jsou plněné masem, šunkou a mortadellou.',
      ingredients: [['pšeničná mouka', 280, 'g'], ['vejce', 4, 'ks'], ['vepřová panenka', 100, 'g'], ['mortadella', 80, 'g'], ['prosciutto crudo', 70, 'g'], ['Parmigiano Reggiano', 70, 'g'], ['máslo', 12, 'g'], ['čirý masový vývar', 1400, 'ml'], ['muškátový oříšek', null, '']],
      steps: [['Zadělej těsto', 'Mouku prohněť se třemi vejci dohladka, zakryj a nech půl hodiny stát.', 30], ['Udělej náplň', 'Kousky vepřového orestuj na másle a propeč. Zchladlé maso rozmixuj s uzeninami, parmazánem, čtvrtým vejcem a muškátem.'], ['Zabal a uvař', 'Těsto rozválej po částech na tenkou placku a nakrájej čtverečky o straně asi 3 cm. Doprostřed každého dej malou dávku náplně. Přehni do trojúhelníku, přitiskni okraje a oba krajní cípy oviň kolem prstu a spoj je. Vývar přiveď k varu, přidej tortellini a vař je mírným varem přibližně 4–5 minut. Podávej přímo ve vývaru.']],
      tip: 'Těsto zpracovávej po částech a zbytek měj zakrytý, jinak okraje nepůjdou stisknout.', substitute: 'Přípravu zkrátíš hotovými čerstvými tortellini. Vyber masovou náplň a dobu vaření přizpůsob obalu.', allergens: 'Pšenice (lepek), vejce a mléko. U vývaru a uzenin zkontroluj další alergeny včetně celeru a pistácií.', sources: ['primi'], difficulty: 'Náročná'
    }),
    recept('piadina-romagnola', 'Romagnolské placky z pánve', 'Piadina romagnola', 'Pečivo', [25, 17, 25, 6], {
      intro: 'Měkké moučné placky ideální k plnění sýrem a rukolou.', origin: 'Piadina je typická pro Romagnu. Podoba těsta a tloušťka se v regionu mění.',
      ingredients: [['pšeničná hladká mouka', 400, 'g'], ['vepřové sádlo', 60, 'g'], ['voda', 185, 'ml'], ['jemná sůl', 7, 'g'], ['jedlá soda', 2, 'g']],
      steps: [['Vypracuj těsto', 'Mouku smíchej se sodou a solí. Zapracuj sádlo a po částech vodu. Těsto prohněť dohladka.'], ['Vyválcuj', 'Rozděl na šest bochánků. Zakryj je a nech 25 minut odpočinout. Každý vyválej na placku asi 2–3 mm.', 25], ['Opékej nasucho', 'Na dobře rozehřáté pánvi peč z každé strany asi 1–2 minuty, až se objeví hnědé skvrnky. Hotové placky přikryj utěrkou.']],
      tip: 'Černé skvrny a tvrdý okraj znamenají příliš velký žár nebo dlouhé pečení.', substitute: 'V domácí variantě použij místo sádla 50 ml olivového oleje.', allergens: 'Pšenice (lepek).', sources: ['chleby', 'piadina']
    }),
    recept('crescentine-modenesi', 'Modenské chlebíčky z pánve', 'Crescentine modenesi (tigelle)', 'Pečivo', [25, 22, 105, 8], {
      intro: 'Malé kynuté bochánky, které se po upečení rozkrojí a naplní.', origin: 'Crescentine z Modenska jsou známé také podle tradičního způsobu pečení jako tigelle.',
      ingredients: [['hladká pšeničná mouka', 400, 'g'], ['mléko', 155, 'ml'], ['voda', 85, 'ml'], ['sušené droždí', 4, 'g'], ['sádlo', 35, 'g'], ['jemná sůl', 7, 'g']],
      steps: [['Zadělej', 'Mouku promíchej s droždím, přidej vlažné mléko s vodou, sádlo a nakonec sůl. Vypracuj pružné těsto.'], ['Nech vykynout', 'Přikryj na 90 minut. Vyválej na tloušťku kolem centimetru, vykrájej kolečka o průměru 7 cm a nech je ještě 15 minut odpočívat.', 90], ['Upeč', 'Peč nasucho na středně rozpálené těžké pánvi přibližně 3–4 minuty z každé strany. Podávej teplé.']],
      tip: 'Při vysoké teplotě povrch ztmavne dřív, než se propeče střed.', substitute: 'Bez speciální formy použij těžkou pánev. Do těsta lze doma zapracovat trochu oleje místo sádla.', allergens: 'Pšenice (lepek) a mléko.', sources: ['chleby'], difficulty: 'Střední'
    }),
    recept('gnocco-fritto-emiliano', 'Smažené chlebové polštářky', 'Gnocco fritto', 'Pečivo', [25, 18, 90, 6], {
      intro: 'Nafouknuté kousky smaženého těsta vhodné k uzeninám nebo sýru.', origin: 'Pod různými názvy se smažené těsto podává v několika městech Emilie, zejména kolem Modeny a Reggia.',
      ingredients: [['pšeničná mouka', 420, 'g'], ['voda', 225, 'ml'], ['sušené droždí', 4, 'g'], ['sádlo', 35, 'g'], ['jemná sůl', 8, 'g'], ['olej na smažení', null, '', 'na vrstvu alespoň 3 cm']],
      steps: [['Zadělej', 'Z mouky, vody a droždí zadělej těsto. Zapracuj sádlo a sůl a hněť asi osm minut.'], ['Naporcuj', 'Přikryj a nech kynout přibližně 90 minut. Vyválej na 3 mm a nakrájej na kosočtverce.', 90], ['Usmaž', 'V oleji kolem 175 °C smaž po malých dávkách, dokud se těsto nenafoukne a obě strany nezlátnou. Nech okapat a podávej teplé.']],
      tip: 'Olej před každou várkou vrať na teplotu. Příliš chladný olej těsto nasákne.', substitute: 'Tradičně se používá také sádlo na smažení. Neutrální olej je vhodná domácí volba.', allergens: 'Pšenice (lepek).', sources: ['chleby'], difficulty: 'Střední'
    }),
    recept('erbazzone-reggiano', 'Reggijský koláč s mangoldem', 'Erbazzone reggiano', 'Předkrm', [40, 45, 25, 6], {
      intro: 'Tenké těsto ukrývá náplň z listové zeleniny, pancetty a sýra.', origin: 'Erbazzone je specialita z Reggia Emilia. Tato domácí verze používá mangold i se stonky.',
      ingredients: [['pšeničná mouka', 300, 'g'], ['voda', 145, 'ml'], ['olivový olej', 30, 'ml'], ['mangold', 850, 'g'], ['pancetta', 70, 'g'], ['jarní cibulka', 90, 'g'], ['Parmigiano Reggiano', 100, 'g'], ['sůl a pepř', null, '']],
      steps: [['Připrav těsto', 'Mouku spoj s vodou, většinou oleje a špetkou soli. Pod mísou nech 25 minut odpočinout.', 25], ['Udělej náplň', 'Opeč kostičky pancetty a cibulku. Přidej nakrájené stonky mangoldu, nech je trochu změknout a pak přisyp pokrájené listy. Nech odpařit tekutinu, podle potřeby směs nech okapat na sítu a vychlaď ji. Potom vmíchej sýr a podle chuti osol a opepři.'], ['Naplň a upeč', 'Vyválej dvě tenké placky. Spodní polož do formy, naplň a přikryj druhou. Spoj okraje, vršek propíchej a potři zbytkem oleje. Peč asi 32 minut při 190 °C.', 32]],
      tip: 'Před naplněním na sítu zkontroluj, že ze zeleniny už neteče voda.', substitute: 'V domácí verzi může část mangoldu nahradit špenát.', allergens: 'Pšenice (lepek) a mléko. U pancetty zkontroluj etiketu.', sources: ['erbazzone'], difficulty: 'Střední'
    }),
    recept('passatelli-in-brodo', 'Sýrové nudle ze strouhanky ve vývaru', 'Passatelli in brodo', 'Polévka', [20, 5, 30], {
      intro: 'Krátké hrubé nudle s vůní parmazánu a muškátu.', origin: 'Passatelli jsou rozšířené zejména v Romagni a sousedním Marche. Tady jsou v romagnolském vývaru.',
      ingredients: [['jemná pšeničná strouhanka', 120, 'g'], ['Parmigiano Reggiano', 120, 'g'], ['vejce', 3, 'ks'], ['masový vývar', 1000, 'ml'], ['citronová kůra', null, ''], ['muškátový oříšek', null, ''], ['jemná sůl', null, '']],
      steps: [['Vymíchej', 'Spoj strouhanku, nastrouhaný parmazán, citronovou kůru a muškát. Vmíchej rozšlehaná vejce, lehce osol a vypracuj pevné tvárné těsto.'], ['Nech spojit', 'Zakryté těsto dej na 15–30 minut do lednice. Mezitím přiveď vývar k mírnému varu.', 30], ['Protlač do vývaru', 'Těsto po částech protlač přes lis s otvory širokými alespoň 5 mm. Nudle odkrajuj po 5–6 cm přímo do vývaru. Jakmile vyplavou, rozděl je do misek s vývarem.']],
      tip: 'Vývar prudce nevař a po vložení nudle nemíchej.', substitute: 'Speciální lis lze nahradit pevným lisem na brambory s velkými otvory.', allergens: 'Pšenice (lepek), mléko a vejce. U vývaru zkontroluj celer a případné další alergeny.', sources: ['primi']
    }),
    recept('zuppa-inglese-emiliana', 'Vrstvený vanilkovo-kakaový pohár', 'Zuppa inglese', 'Dezert', [25, 12, 180, 6], {
      intro: 'Piškoty s červeným alkermes mezi vrstvami světlého a tmavého krému.', origin: 'Zuppa inglese se připravuje v několika italských regionech. V Boloni se podává s vanilkovým a kakaovým krémem.',
      ingredients: [['mléko', 650, 'ml'], ['žloutky', 5, 'ks'], ['cukr', 95, 'g'], ['kukuřičný škrob', 45, 'g'], ['vanilka', null, '', 'podle chuti'], ['kakao', 20, 'g'], ['piškoty savoiardi', 190, 'g'], ['alkermes', 80, 'ml'], ['voda', 55, 'ml']],
      steps: [['Uvař krém', 'Žloutky rozmíchej s cukrem a škrobem. Mléko zahřej s vanilkou a po částech ho zašlehej do žloutků. Směs vrať do kastrůlku a za stálého míchání zahřívej do zhoustnutí. Od prvních bublinek ji ještě asi minutu mírně provař.'], ['Rozděl', 'Ještě teplý krém rozděl a do jedné poloviny zašlehej prosáté kakao. Krémy přikryj fólií přímo na povrchu a nech zchladnout. Alkermes smíchej s vodou a piškoty v něm těsně před vrstvením krátce namáčej.'], ['Navrstvi a vychlaď', 'Do pohárů naskládej piškoty a oba krémy v samostatných vrstvách. Ulož nejméně na tři hodiny do lednice.', 180]],
      tip: 'Piškoty jen krátce otoč v nálevu, aby držely tvar.', substitute: 'Pro nealkoholickou domácí verzi namáčej piškoty v malinové šťávě zředěné vodou.', allergens: 'Pšenice (lepek), vejce a mléko. U likéru zkontroluj etiketu.', sources: ['sladke', 'zuppa']
    }),
    recept('torta-degli-addobbi', 'Boloňský rýžový moučník', 'Torta degli addobbi', 'Dezert', [20, 70, 90, 8], {
      intro: 'Pečený rýžový moučník s mandlemi, citronem a kandovanou kůrou.', origin: 'Boloňská torta degli addobbi patří k místním slavnostním moučníkům. Podává se často v malých řezech.',
      ingredients: [['kulatozrnná rýže', 140, 'g'], ['mléko', 900, 'ml'], ['cukr', 160, 'g'], ['vejce', 4, 'ks'], ['mandle', 85, 'g'], ['kandovaná citronová kůra', 65, 'g'], ['citronová kůra', 3, 'g'], ['máslo na formu', 10, 'g']],
      steps: [['Změkči rýži', 'Rýži s citronovou kůrou zvolna vař v mléce, občas promíchej. Asi po 28 minutách má být rýže měkká a většina mléka se má vstřebat. Vmíchej cukr a nech směs vychladnout.', 28], ['Spoj', 'Rozšlehej vejce a vmíchej je do vychladlé rýže spolu s nasekanými mandlemi a kandovanou citronovou kůrou. Formu vymaž máslem a směs do ní rozlož do vrstvy vysoké asi 3–4 cm.'], ['Upeč', 'Při 170 °C peč přibližně 40 minut do pevného středu. Před krájením úplně zchlaď.', 40]],
      tip: 'Krátké dochlazení v lednici pomůže nakrájet malé rovné řezy.', substitute: 'Za kandovaný citron lze doma použít kandovaný pomeranč.', allergens: 'Mléko, vejce a mandle.', sources: ['sladke'], difficulty: 'Střední'
    })
  ]);

  window.addRegionalRecipes('marche', {
    olivy: ['Italia.it – speciality Marche včetně oliv z Ascoli', 'https://www.italia.it/en/marche/things-to-do/marche-food-products-and-dishes-the-guide'],
    vincisgrassi: ['MacerataTurismo – vincisgrassi', 'https://www.macerataturismo.it/curiosita-cms/prova/'],
    brodetto: ['Město San Benedetto del Tronto – místní brodetto', 'https://www.comune.sanbenedettodeltronto.ap.it/it/page/il-brodetto-alla-sambenedettese'],
    crescia: ['Město Urbino – místní označení a specifikace crescie', 'https://www.comune.urbino.pu.it/fileadmin/grpmnt/ComuneUrbino/docs/gazzettamministrativa/001/a2/Statuto_e_Regolamenti/04/Regolamento_per_la_tutela_e_la_valorizzazione_della_crescia_sfogliata_di_Urbino_e_per_istituzione_della_Denominazione_comunale_di_origine.pdf'],
    kralik: ['MacerataTurismo – coniglio in porchetta', 'https://www.macerataturismo.it/curiosita-cms/sapori-della-nostra-terra-coniglio-in-porchetta/'],
    campofilone: ['Regione Marche – konsorcium nudlí z Campofilone', 'https://www.regione.marche.it/News-ed-Eventi/Post/99272/Presentato-in-Regione-il-Consorzio-di-tutela-dei-Maccheroncini-di-Campofilone'],
    frustingo: ['Cronache Maceratesi – rodinná podoba frustinga', 'https://www.cronachemaceratesi.it/2021/12/12/il-frustingo-lantichissimo-dolce-di-natale-la-foodblogger-silvia-ardito-ecco-come-lo-preparava-la-mia-bisnonna-gina/1592263/'],
    pasqua: ['MacerataTurismo – velikonoční sýrová crescia', 'https://www.macerataturismo.it/curiosita-cms/crescia-di-pasqua-al-formaggio/'],
    ciambellone: ['Il ricettario delle vergare – ciambellone na GialloZafferano', 'https://blog.giallozafferano.it/ilricettariodellevergare/ciambellone-filone-marchigiano/'],
    cremini: ['Cris e Max in cucina – cremini z Ascoli na GialloZafferano', 'https://blog.giallozafferano.it/crisemaxincucina/ricetta-cremini-fritti-ascolani/']
  }, [
    recept('olive-allascolana', 'Smažené plněné olivy z Ascoli', 'Olive all’ascolana', 'Předkrm', [45, 30, 20], {
      intro: 'Velké zelené olivy plněné masem pod křupavým trojobalem.', origin: 'Specialita z Ascoli Piceno tradičně využívá místní velké jemné olivy.',
      ingredients: [['velké vypeckované zelené olivy', 320, 'g'], ['mleté hovězí', 100, 'g'], ['mleté vepřové', 100, 'g'], ['kuřecí maso', 60, 'g'], ['cibule', 45, 'g'], ['mrkev', 30, 'g'], ['řapíkatý celer', 30, 'g'], ['bílé víno', 55, 'ml'], ['parmazán', 35, 'g'], ['vejce', 2, 'ks'], ['mouka', 45, 'g'], ['strouhanka', 100, 'g'], ['olej na smažení', null, '', 'podle pánve']],
      steps: [['Opeč maso', 'Na troše oleje opeč jemně krájenou zeleninu a maso. Podlij vínem, propeč a nech vychladnout. Náplň nasekej a spoj s jedním vejcem a sýrem.'], ['Naplň olivy', 'Olivy osuš a podélně otevři. Do každé vmáčkni masovou náplň a okraje přitiskni. Pak obal v mouce, druhém vejci a strouhance.'], ['Usmaž', 'Až obal v lednici 20 minut zpevní, smaž při 170–175 °C po malých dávkách dozlatova, obvykle 3–4 minuty. Nech okapat.']],
      tip: 'Dobře osuš olivy, aby při smažení obal nepopraskal.', substitute: 'Při nedostupnosti ascolanských oliv použij velké masité zelené olivy.', allergens: 'Pšenice (lepek), vejce, mléko, celer a možné siřičitany ve víně.', sources: ['olivy'], difficulty: 'Střední'
    }),
    recept('vincisgrassi-marchigiani', 'Vrstvené těstoviny s kuřecími játry', 'Vincisgrassi', 'Těstoviny', [35, 95, 15, 6], {
      intro: 'Těstovinové pláty s masovou omáčkou, játrovými kousky a bešamelem.', origin: 'Vincisgrassi jsou zvlášť spojené s Maceratou. Tento domácí recept používá kupované vaječné pláty a omáčku s mletým masem a kuřecími játry.',
      ingredients: [['čerstvé vaječné lasagne', 400, 'g'], ['mleté vepřové', 280, 'g'], ['mleté hovězí', 220, 'g'], ['kuřecí játra', 180, 'g'], ['cibule', 80, 'g'], ['mrkev', 65, 'g'], ['řapíkatý celer', 40, 'g'], ['rajčatová passata', 450, 'g'], ['suché bílé víno', 70, 'ml'], ['hotový bešamel', 450, 'g'], ['parmazán', 110, 'g'], ['olivový olej', 20, 'ml'], ['sůl a pepř', null, '']],
      steps: [['Utáhni omáčku', 'V oleji změkči jemnou zeleninu, opeč mleté maso a přilij víno. Po vyvaření přidej passatu a vař na slabém ohni 45 minut.', 45], ['Přidej játra', 'Játra očisti, nakrájej na malé kousky a krátce opeč zvlášť. Vmíchej je do ragù a dovař. Játra mají uvnitř dosáhnout alespoň 74 °C. Ragù osol a opepři.'], ['Navrstvi a peč', 'Čerstvé pláty připrav podle obalu. Pokud vyžadují předvaření, krátce je povař v osolené vodě, zchlaď a nech okapat. Do zapékací formy rozetři část bešamelu a vrstvi pláty, ragù, bešamel a sýr. Poslední plát zakryj až k okrajům. Peč při 185 °C asi 38 minut a nech 15 minut dojít.', 38]],
      tip: 'Vrchní plát pečlivě pokryj bešamelem až do rohů.', substitute: 'Běžné lasagne lze použít místo domácího těsta. Vynecháním jater vznikne domácí obměna.', allergens: 'Pšenice (lepek), vejce, mléko, celer a možné siřičitany ve víně. Ověř složení bešamelu.', sources: ['vincisgrassi'], difficulty: 'Náročná'
    }),
    recept('brodetto-alla-sambenedettese', 'Jadranský rybí kotlík ze San Benedetta', 'Brodetto alla sambenedettese', 'Polévka', [25, 35], {
      intro: 'Rybí směs v lehce nakyslém základu se zelenou paprikou a rajčaty.', origin: 'Jadranské brodetto má mnoho místních obměn. Pro San Benedetto del Tronto je typická zelená paprika, zelená rajčata a bílý vinný ocet.',
      ingredients: [['filety z pevné bílé ryby', 550, 'g'], ['očištěné olihně', 220, 'g'], ['syrové loupané krevety', 180, 'g'], ['zelená paprika', 180, 'g'], ['pevná rajčata', 320, 'g'], ['pevná zelená rajčata', 90, 'g'], ['cibule', 1, 'ks'], ['bílý vinný ocet', 35, 'ml'], ['voda', 230, 'ml'], ['olivový olej', 35, 'ml'], ['sůl', null, '']],
      steps: [['Připrav základ', 'Na oleji změkči nakrájenou cibuli. Přilij bílý vinný ocet a asi minutu ho nech odpařovat. Přidej proužky papriky, rajčata nakrájená na klínky, vodu a sůl. Základ nech asi 5 minut mírně probublávat.'], ['Podus oliheň', 'Do základu přidej kroužky olihně a 15–20 minut zvolna vař.'], ['Dovař ryby a krevety', 'Vlož větší kusy ryby a po pár minutách krevety. Mírně vař, až je ryba neprůsvitná a krevety pevné. Hrnec spíše lehce protřes, než aby se ryba rozpadla.']],
      tip: 'Kyselost dolaď postupně, aby ocet doplnil sladkost ryb.', substitute: 'Bez zelených rajčat použij směs zelených a pevných dozrávajících. Rybu vyber podle dostupnosti. Pevné filety bez kostí jsou domácí zjednodušení.', allergens: 'Ryby, měkkýši, korýši a možné siřičitany v octu.', sources: ['brodetto'], difficulty: 'Střední'
    }),
    recept('crescia-sfogliata-urbinate', 'Listované placky z Urbina', 'Crescia sfogliata di Urbino', 'Pečivo', [35, 20, 45, 6], {
      intro: 'Pepřové placky s jemnými vrstvami tvořenými sádlem.', origin: 'Sfogliata je urbinská varianta placky z oblasti Montefeltro. Vrstvení je důležitou součástí jejího charakteru.',
      ingredients: [['pšeničná mouka', 420, 'g'], ['vejce', 1, 'ks'], ['mléko', 125, 'ml'], ['voda', 75, 'ml'], ['sádlo', 75, 'g'], ['mletý pepř', 3, 'g'], ['jemná sůl', 7, 'g']],
      steps: [['Zadělej', 'Mouku spoj s vejcem, mlékem, vodou, pepřem, solí a třetinou sádla. Prohněť dohladka a nech 20 minut stát.'], ['Zatoč vrstvy', 'Rozděl těsto na šest kusů, každý tence vyválej a namaž sádlem. Sroluj do válečku a ten zatoč do šneku. Zakryj na 25 minut.', 25], ['Upeč na pánvi', 'Šneky rozválej na placky a peč na suché pánvi asi dvě minuty z každé strany.']],
      tip: 'Při rozvalování šneků používej mírný tlak, vrstvy pak na pánvi lépe vystoupí.', substitute: 'V domácí verzi lze na promazání zkusit změklé máslo. Změní tím chuť a křehkost.', allergens: 'Pšenice (lepek), vejce a mléko.', sources: ['crescia'], difficulty: 'Střední'
    }),
    {
      id: "brodetto-di-porto-recanati", cs: "Rybí brodetto ze zálivu u Porto Recanati", it: "Brodetto di Porto Recanati", type: "Hlavní jídlo",
      prep: 35, cook: 40, rest: 0, portions: 4, difficulty: "Střední",
      intro: "Jadranská rybí polévka se sépií, šafránovým kořením a opečeným chlebem.",
      origin: "V Porto Recanati je tradiční brodetto žluté a jeho základ se vaří se sépií. Místní recept používá zafferanellu, tedy světlici.",
      ingredients: [["očištěná sépie", 350, "g"], ["ryby s pevným masem v porcích", 800, "g"], ["rybí vývar", 650, "ml"], ["cibule", 100, "g"], ["suché bílé víno", 130, "ml"], ["extra panenský olivový olej", 45, "ml"], ["světlice barvířská", 2, "špetky"], ["hladká pšeničná mouka", 25, "g"], ["pšeničný chléb", 180, "g"], ["sůl", null]],
      steps: [
        ["Připrav základ", "Nasekanou cibuli nech na oleji změknout. Přidej proužky sépie a krátce je opeč. Přilij bílé víno a nech ho částečně odpařit. Zalij vývarem ochuceným světlicí a asi 20 minut zvolna vař.", 20],
        ["Přidej ryby", "Obalené kousky ryb vlož do vývaru od nejpevnějších po nejjemnější. Udržuj jen mírný var a hrncem případně lehce zakruž místo míchání vařečkou. Za 10–15 minut podle tloušťky zkontroluj, že je ryba uvnitř na 63 °C."],
        ["Podávej s chlebem", "Opeč krajíce, dej je do hlubokých talířů, rozlož na ně ryby se sépií a zalij vývarem."]
      ],
      tip: "S rybami při vaření nehýbej naběračkou. Lehce pohni celým hrncem.",
      substitute: "Za světlici lze v domácí verzi použít špetku šafránu.",
      allergens: "Ryby, měkkýši, pšenice (lepek). Víno může obsahovat siřičitany.", sources: []
    },
    recept('maccheroncini-campofilone-al-ragu', 'Jemné nudle z Campofilone s ragù', 'Maccheroncini di Campofilone al ragù', 'Těstoviny', [20, 95], {
      intro: 'Tenké vaječné nudle s domácí rajčatovo-masovou omáčkou.', origin: 'Campofilone v provincii Fermo je známé velmi jemnými vaječnými nudlemi. Tady je doplňuje domácí směs hovězího a vepřového.',
      ingredients: [['maccheroncini di Campofilone', 300, 'g'], ['mleté hovězí', 220, 'g'], ['mleté vepřové', 160, 'g'], ['rajčatová passata', 550, 'g'], ['cibule', 85, 'g'], ['mrkev', 55, 'g'], ['řapíkatý celer', 45, 'g'], ['olivový olej', 25, 'ml'], ['voda', 130, 'ml'], ['parmazán', 60, 'g'], ['sůl a pepř', null, '']],
      steps: [['Opeč', 'Na oleji orestuj jemně krájenou zeleninu. Na větším žáru opeč a rozdrob obě mletá masa.'], ['Připrav ragù', 'Přidej passatu, vodu, sůl a pepř. Pod pootevřenou poklicí nech aspoň 80 minut mírně probublávat.', 80], ['Dovař jemné těstoviny', 'Nudle uvař dle obalu, často potřebují jen krátkou dobu. Sceď, hned promíchej s teplou omáčkou a posyp parmazánem.']],
      tip: 'Tenké nudle zkoušej ještě před uplynutím času na obalu, rychle změknou.', substitute: 'Jako domácí náhrada se hodí jemné vaječné tagliolini.', allergens: 'Pšenice (lepek), vejce, celer a mléko.', sources: ['campofilone', 'olivy']
    }),
    recept('frustingo-marchigiano', 'Vánoční fíkový moučník', 'Frustingo', 'Dezert', [30, 50, 90, 10], {
      intro: 'Tmavý hutný moučník ze sušených fíků, ořechů, kakaa a koření.', origin: 'Frustingo, též fristingo, patří k vánočním moučníkům v jižním Marche. Složení se liší podle rodiny.',
      ingredients: [['sušené fíky', 330, 'g'], ['voda', 210, 'ml'], ['vlašské ořechy', 100, 'g'], ['rozinky', 75, 'g'], ['pšeničná strouhanka', 75, 'g'], ['kakao', 20, 'g'], ['olivový olej', 35, 'ml'], ['med', 35, 'g'], ['pomerančová kůra', 4, 'g'], ['skořice', 2, 'g']],
      steps: [['Změkči fíky', 'Fíky pokrájej a ve vodě 10 minut povař. Část rozmačkej, aby vznikla pojivá hmota.', 10], ['Promíchej', 'Přidej nasekané ořechy, rozinky, strouhanku, kakao, olej, med, kůru a skořici. Směs upěchuj do malé formy.'], ['Upeč a nech vychladnout', 'Při 165 °C peč 35–40 minut, až povrch zpevní. Před krájením nech vychladnout.', 38]],
      tip: 'Krájej na tenké řezy. Když směs před pečením nedrží, přidej lžíci vody.', substitute: 'V domácí verzi mohou část vlašských ořechů doplnit mandle.', allergens: 'Pšenice (lepek), vlašské ořechy a možné siřičitany v sušeném ovoci.', sources: ['frustingo']
    }),
    recept('pizza-di-formaggio-marchigiana', 'Velikonoční sýrový bochník', 'Crescia di Pasqua al formaggio', 'Pečivo', [25, 45, 135, 8], {
      intro: 'Vysoký kynutý chléb se sýrem a pepřem.', origin: 'Sýrová velikonoční crescia je domácí tradicí Marche. Podobný chléb se peče také v Umbrii.',
      ingredients: [['hladká pšeničná mouka', 410, 'g'], ['vejce', 4, 'ks'], ['mléko', 95, 'ml'], ['sušené droždí', 6, 'g'], ['olivový olej', 65, 'ml'], ['pecorino', 105, 'g'], ['parmazán', 85, 'g'], ['jemná sůl', 5, 'g'], ['černý pepř', 3, 'g']],
      steps: [['Zadělej těsto', 'Smíchej mouku s droždím, mlékem a vejci, zapracuj olej, oba strouhané sýry, sůl a pepř. Hněť do pružnosti.'], ['Nech nakynout', 'Těsto nech pod poklicí asi 75 minut, pak přesuň do vymazané vyšší formy. Nech znovu kynout asi hodinu.', 75], ['Upeč', 'Peč při 175 °C asi 42–45 minut. Špejlí ověř propečení středu. Před vyklopením nech chvíli zpevnit.', 44]],
      tip: 'Je-li vršek moc tmavý a střed ještě vláčný, přikryj ho při dopečení fólií.', substitute: 'Ve zjednodušené domácí verzi lze použít jeden druh výrazného strouhaného sýra.', allergens: 'Pšenice (lepek), vejce a mléko.', sources: ['pasqua'], difficulty: 'Střední'
    }),
    {
      id: "cavallucci-marchigiani", cs: "Taštičky z Marche se sápou a ořechy", it: "Cavallucci marchigiani", type: "Dezert",
      prep: 45, cook: 25, rest: 30, portions: 8, difficulty: "Střední",
      intro: "Pečené taštičky plněné ořechy, sušeným ovocem a hustým hroznovým moštem.",
      origin: "Cavallucci se pečou v provinciích Ancona a Macerata. Některé domácnosti je po upečení potírají červeným likérem alchermes.",
      ingredients: [["hladká pšeničná mouka", 350, "g"], ["suché bílé víno", 120, "ml"], ["extra panenský olivový olej", 70, "ml"], ["cukr", 55, "g"], ["sapa (svařený hroznový mošt)", 120, "ml"], ["vlašské ořechy", 95, "g"], ["sušené fíky", 100, "g"], ["rozinky", 70, "g"], ["pšeničná strouhanka", 45, "g"], ["kakao", 15, "g"], ["alchermes", 30, "ml"]],
      steps: [
        ["Smíchej náplň", "Nasekej fíky, rozinky a ořechy. Smíchej s moštem, kakaem a strouhankou. Nech chvíli nasáknout."],
        ["Vytvoř taštičky", "Z mouky, vína, cukru a oleje vypracuj tvárné těsto. Po odležení ho rozválej, nakrájej na ovály, naplň a těsně uzavři."],
        ["Upeč a potři", "Peč při 180 °C 22–25 minut. Vlažné taštičky můžeš potřít malým množstvím alchermesu.", 25]
      ],
      tip: "Náplň má připomínat lepivou pastu. Řídká by vytékala.",
      substitute: "Sápu lze nahradit šetrně svařeným červeným hroznovým moštem.",
      allergens: "Pšenice (lepek), vlašské ořechy. Víno může obsahovat siřičitany.", sources: []
    },
    recept('cremini-fritti-marchigiani', 'Smažené kostky s citronovým krémem', 'Cremini fritti', 'Dezert', [25, 20, 150, 6], {
      intro: 'Křupavý obal skrývá vláčný vanilkový krém.', origin: 'Smažený krém se v Marche podává i vedle slaných fritovaných specialit, například oliv z Ascoli.',
      ingredients: [['mléko', 500, 'ml'], ['žloutky', 3, 'ks'], ['cukr', 75, 'g'], ['pšeničná mouka', 50, 'g'], ['kukuřičný škrob', 30, 'g'], ['citronová kůra', 3, 'g'], ['vejce na obalení', 2, 'ks'], ['pšeničná strouhanka', 100, 'g'], ['olej na smažení', null, '', 'podle pánve']],
      steps: [['Uvař hustý krém', 'Žloutky utři s cukrem, moukou a škrobem. Ohřej mléko s citronovou kůrou. Šleháním ho po částech zapracuj do žloutků, vrať do hrnce a za stálého míchání zahřej do zhoustnutí. Od prvních bublinek ještě asi minutu mírně provař.'], ['Nech ztuhnout', 'Krém rozetři na plech s pečicím papírem do vrstvy asi 2 cm. Po krátkém zchladnutí ulož do lednice nejméně na 2½ hodiny, až bude opravdu tuhý. Nakrájej na kostky a obal v rozšlehaných vejcích a strouhance.', 150], ['Dokřupava osmaž', 'V oleji kolem 175 °C zprudka smaž po malých dávkách, asi 2–3 minuty do zezlátnutí. Nech okapat.']],
      tip: 'Kostky před smažením pořádně vychlaď. Teplé se v oleji mohou rozpadnout.', substitute: 'V domácí variantě lze místo citronové kůry použít vanilku.', allergens: 'Mléko, vejce a pšenice (lepek).', sources: ['cremini'], difficulty: 'Střední'
    })
  ]);
  window.addRegionalRecipes('molise', {
    region: ['Italia.it – kuchyně Molise od Campobassa po Capracottu', 'https://www.italia.it/it/molise/cosa-fare/prodotti-piatti-tipici-molise'],
    fusilli: ['Italia.it – průvodce Molise a fusilli alla molisana', 'https://www.italia.it/en/molise/guide-history-facts'],
    tradice: ['Molise città ideale – místní sbírka receptů', 'https://molisecittaideale.org/ricette-molisane'],
    paprika: ['Pampanella del Molise – tradice ze San Martina in Pensilis', 'https://www.pampanelladelmolise.it/'],
    pat: ['ARSARP Molise – přehled tradičních potravin regionu', 'https://arsarp.it/files/Tabella_riepilogativa.pdf']
  }, [
    {
      id: "gnocchi-molisani-al-pomodoro", cs: "Molisanské bramborové noky s rajčaty", it: "Gnocchi molisani al pomodoro", type: "Těstoviny",
      prep: 35, cook: 40, rest: 0, portions: 4, difficulty: "Střední",
      intro: "Bramborové noky s rustikální omáčkou z rajčat a bazalky.",
      origin: "Bramborové gnocchi patří mezi tradiční potraviny Molise. Tato podoba s rajčaty nechává vyniknout měkké domácí noky.",
      ingredients: [["moučnaté brambory", 800, "g"], ["hladká pšeničná mouka", 200, "g"], ["vejce", 1, "ks"], ["loupaná rajčata v konzervě", 550, "g"], ["česnek", 2, "stroužky"], ["extra panenský olivový olej", 30, "ml"], ["bazalka", 8, "listů"], ["pecorino", 35, "g"], ["sůl", null]],
      steps: [
        ["Uvař brambory", "Brambory uvař ve slupce. Oloupej je ještě teplé, prolisuj a nech z nich krátce uniknout páru. Mezitím na oleji zahřej česnek a v něm zvolna podus pokrájená rajčata, dokud omáčka nezhoustne."],
        ["Vytvaruj noky", "K bramborám dej vejce, špetku soli a většinu mouky. Krátce spoj, rozděl na válečky a nakrájej malé noky. Zbytek mouky použij jen podle potřeby."],
        ["Přidej omáčku", "Noky vař v osolené vodě po menších dávkách. Vylov je děrovanou naběračkou, krátce je promíchej s rajčatovou omáčkou a na talíři přidej bazalku a nastrouhané pecorino."]
      ],
      tip: "Na prvním nočku ověř konzistenci před vařením celé dávky.",
      substitute: "Polovinu rajčat můžeš nahradit zralými čerstvými rajčaty.",
      allergens: "Pšenice (lepek), vejce, mléko.", sources: []
    },
    recept('cavatelli-carne-maiale-molise', 'Cavatelli s vepřovým ragù', 'Cavatelli e carne di maiale', 'Těstoviny', [25, 75], {
      intro: 'Žlábkovité těstoviny s jemně pálivou rajčatovou omáčkou a vepřovým.', origin: 'Cavatelli s vepřovým jsou tradičním chodem v okolí Campobassa.',
      ingredients: [['cavatelli z tvrdé pšenice', 360, 'g'], ['vepřová plec', 500, 'g'], ['rajčatová passata', 550, 'g'], ['cibule', 90, 'g'], ['česnek', 2, 'stroužky'], ['extra panenský olivový olej', 25, 'ml'], ['voda', 150, 'ml'], ['pecorino', 45, 'g'], ['chilli a sůl', null, '']],
      steps: [['Zatáhni vepřové', 'Kostky vepřové plece osuš a na rozpáleném oleji je opeč po dávkách, aby zhnědly. Maso přesuň stranou a ve výpeku nech změknout cibuli s česnekem. Vrať maso a přidej špetku chilli.'], ['Přidej rajčata', 'Vmíchej passatu a vodu. Zvolna vař asi hodinu, až maso bezpečně změkne. Podle potřeby osol.', 60], ['Uvař cavatelli', 'Cavatelli sceď na skus. Vmíchej je do husté rajčatové omáčky a nech krátce prohřát. Pecorino nastrouhej navrch až při podávání.']],
      tip: 'Použij plec, která při delším dušení nevyschne tak snadno jako libové kotlety.', substitute: 'Na domácí vaření lze cavatelli nahradit menšími žlábkovitými těstovinami.', allergens: 'Pšenice (lepek) a mléko. Některé cavatelli obsahují vejce, ověř obal.', sources: ['region', 'tradice']
    }),
    recept('scattone-molisano', 'Teplé těstoviny s červeným vínem', 'Scattone', 'Předkrm', [5, 12], {
      intro: 'Malé porce čerstvých těstovin s horkou vodou z vaření a trochou vína.', origin: 'Scattone se podává v horním Molise, mimo jiné v okolí Pietrabbondante. Jde o chuťovku před hlavním jídlem.',
      ingredients: [['čerstvé vaječné těstoviny', 160, 'g'], ['suché červené víno', 95, 'ml'], ['voda na vaření těstovin', 1200, 'ml'], ['jemná sůl', null, '']],
      steps: [['Uvař těstoviny', 'V mírně osolené vodě uvař čerstvé těstoviny na skus.'], ['Zachyť vodu', 'Ještě před scezením naber horkou škrobovou vodu do nahřátého hrnku. Přidej malou naběračku čerstvě uvařených těstovin a stejně rozděl ostatní porce.'], ['Přidej víno', 'Do každého hrnku přilij trochu suchého červeného vína, lehce zamíchej a podávej horké. Poměr vody a vína si každá domácnost upravuje podle chuti.']],
      tip: 'Je to malá zahřívací porce. Víno se přidává čerstvé a pokrm obsahuje alkohol.', substitute: 'Doma zvol místní suché červené víno, pokud nemáš moliskou Tintilii.', allergens: 'Pšenice (lepek), vejce a možné siřičitany ve víně.', sources: ['region', 'pat']
    }),
    {
      id: "panonta-di-miranda", cs: "Vrstvený bochník se salámem, vejci a paprikou", it: "Panonta di Miranda", type: "Hlavní jídlo",
      prep: 30, cook: 25, rest: 240, portions: 6, difficulty: "Střední",
      intro: "Vydatný bochník plněný pecorinovou omeletou, opečenou paprikou, pancettou a salsicciou.",
      origin: "Panonta je jídlo na cestu z Mirandy v provincii Isernia. Šťáva z náplní má čas vsáknout do jednotlivých vrstev chleba.",
      ingredients: [["kulatý pšeničný bochník", 750, "g"], ["čerstvá klobása salsiccia", 300, "g"], ["červená paprika", 400, "g"], ["pancetta", 100, "g"], ["vejce", 5, "ks"], ["pecorino", 65, "g"], ["bílé víno", 60, "ml"], ["extra panenský olivový olej", 30, "ml"], ["listová petržel", 10, "g"]],
      steps: [
        ["Opeč náplně", "Klobásu rozmělněnou na větší kousky opeč na pánvi, zastříkni vínem a nech ho odpařit. Maso musí dosáhnout alespoň 71 °C. Papriky a pancettu opékej zvlášť. Šťávu z pánví si nech na nakapání na střídku."],
        ["Udělej omeletu", "Vejce prošlehej s pecorinem a petrželí. Na oleji opeč z obou stran, aby byla pevná i uprostřed."],
        ["Naskládej vrstvy", "Bochník rozřízni vodorovně na čtyři díly. Střídku zakápni malým množstvím šťávy z pánve a do jednotlivých vrstev rozlož papriky, omeletu a maso. Složený bochník zabal, zatiž a dej alespoň na čtyři hodiny do lednice. Krájej napříč vrstvami."]
      ],
      tip: "Užší plátky se lépe krájejí dlouhým zubatým nožem.",
      substitute: "Použij kulatý chléb s hutnější střídou.",
      allergens: "Pšenice (lepek), vejce, mléko. Víno může obsahovat siřičitany.", sources: []
    },
    {
      id: "frittata-collese", cs: "Velikonoční vaječný bochánek z Colli a Volturno", it: "Frittata collese", type: "Hlavní jídlo",
      prep: 25, cook: 40, rest: 15, portions: 8, difficulty: "Střední",
      intro: "Vysoká velikonoční frittata se zrajícím sýrem, uzeninou a bylinkami.",
      origin: "V Colli a Volturno se o Velikonocích slavnostní frittata připravuje z desítek i stovek vajec. Domácí rozpis používá menší formu a dnešní variantu s uzeninou.",
      ingredients: [["vejce", 12, "ks"], ["prosciutto crudo vcelku", 120, "g"], ["italský zrající salám", 90, "g"], ["zrající kozí sýr", 110, "g"], ["máta", 10, "listů"], ["listová petržel", 12, "g"], ["extra panenský olivový olej", 15, "ml"], ["pepř", null]],
      steps: [
        ["Připrav náplň", "Prosciutto, salám a kozí sýr nakrájej na podobně velké kostičky. Vejce jen zlehka spoj vidličkou a vmíchej uzeniny, sýr a jemně nasekanou mátu s petrželí. S uzeninami a sýrem směs ochutí i jejich vlastní sůl."],
        ["Upeč vysokou frittatu", "Směs nalij do vymazané hlubší formy o průměru 18–20 cm. V domácí troubě při 160 °C počítej s 35–45 minutami. Když okraje zpevní, zkontroluj střed. Hotová frittata se ve středu už nevlní a má alespoň 71 °C."],
        ["Nech odpočinout", "Po 15 minutách vyklop a krájej na klíny. Podávej ještě vlažné nebo vychladlé."]
      ],
      tip: "Menší forma dodá velikonoční frittatě typickou výšku.",
      substitute: "Zrající kozí sýr můžeš vyměnit za pecorino.",
      allergens: "Vejce, mléko. U uzenin zkontroluj složení.", sources: []
    },
    {
      id: "pasta-e-fagioli-molise", cs: "Fazolová polévka s drobnými těstovinami", it: "Pasta e fagioli molisana", type: "Polévka",
      prep: 20, cook: 40, rest: 0, portions: 4, difficulty: "Snadná",
      intro: "Hustá fazolová polévka se zeleninou, drobnými těstovinami a olivovým olejem.",
      origin: "Těstoviny s fazolemi se vaří v celém středním a jižním Podapeniní. V Molise se připravují například s místními sagne nebo pantacce. Tady vaříme domácí verzi s fazolemi borlotti a krátkými těstovinami.",
      ingredients: [["uvařené fazole borlotti", 480, "g"], ["krátké polévkové těstoviny", 160, "g"], ["cibule", 80, "g"], ["mrkev", 90, "g"], ["řapíkatý celer", 65, "g"], ["česnek", 2, "stroužky"], ["pasírovaná rajčata", 100, "g"], ["voda", 900, "ml"], ["extra panenský olivový olej", 35, "ml"], ["pepř", null], ["sůl", null]],
      steps: [
        ["Připrav zeleninový základ", "Cibuli, mrkev a celer nakrájej nadrobno a na mírném ohni je nech změknout na oleji. Přidej česnek a pak pasírovaná rajčata. Nech několik minut probublat."],
        ["Povař fazole", "Přidej uvařené borlotti, zalij vodou a nech 20 minut mírně vařit. Naběračku fazolí rozmáčkni s trochou vývaru a vrať do hrnce, aby polévka zhoustla."],
        ["Dovař těstoviny v polévce", "Do mírně vroucí polévky vsyp těstoviny. Občas zamíchej ode dna a podle potřeby přilij trochu horké vody. Jakmile jsou těstoviny na skus, dochuť solí a pepřem a při podávání zakápni olejem."]
      ],
      tip: "Na druhý den část těstovin uvař zvlášť, aby polévka příliš nezhoustla.",
      substitute: "Borlotti lze vyměnit za cannellini.",
      allergens: "Pšenice (lepek), celer.", sources: []
    },
    recept('fiadoni-molisani', 'Pečené taštičky se dvěma sýry', 'Fiadoni molisani', 'Předkrm', [40, 25, 20, 8], {
      intro: 'Křehké pečené taštičky plněné sýrem a vejcem.', origin: 'Slané fiadoni se pečou v Molise i sousedním Abruzzu. Tato dávka kombinuje mladý a vyzrálý sýr.',
      ingredients: [['pšeničná mouka', 320, 'g'], ['vejce', 4, 'ks'], ['olivový olej', 40, 'ml'], ['suché bílé víno', 55, 'ml'], ['pecorino', 150, 'g'], ['caciocavallo', 140, 'g'], ['jemná sůl', 2, 'g']],
      steps: [['Zadělej těsto', 'Z mouky, dvou vajec, olivového oleje, vína a soli vypracuj pružné těsto. Zakryj ho, aby neoschlo, a nech alespoň dvacet minut odpočinout.', 20], ['Naplň taštičky', 'Jemně nastrouhej pecorino a caciocavallo a rozmíchej je se zbývajícími vejci. Z tence vyváleného těsta vykroj kolečka o průměru kolem osmi centimetrů. Polož na ně náplň, přehni a okraje přitiskni vidličkou.'], ['Upeč', 'Na horní straně každé taštičky udělej drobnou štěrbinu, kudy unikne pára. Přenes je na plech a při 180 °C peč 22–25 minut do světle zlaté barvy.', 23]],
      tip: 'Množství náplně přizpůsob velikosti koleček. Přeplněné taštičky se otevřou ve švu.', substitute: 'V domácí variantě lze caciocavallo vyměnit za provolone.', allergens: 'Pšenice (lepek), vejce, mléko a možné siřičitany ve víně.', sources: ['tradice', 'pat'], difficulty: 'Střední'
    }),
    {
      id: "baccala-e-patane-molise", cs: "Treska dušená s bramborami a rajčátky", it: "Baccalà e patàne con pomodorini", type: "Hlavní jídlo",
      prep: 20, cook: 40, rest: 0, portions: 4, difficulty: "Střední",
      intro: "Odsolená treska dušená s bramborami, bylinkami a malými rajčaty.",
      origin: "Baccalà e patàne jsou v Molise známé jídlo ze skladovatelné nasolené tresky. Tuto dušenou domácí verzi doplňují rajčátka jako na fotografii.",
      ingredients: [["odsolená treska baccalà", 650, "g"], ["brambory", 700, "g"], ["cherry rajčata", 240, "g"], ["cibule", 110, "g"], ["česnek", 2, "stroužky"], ["extra panenský olivový olej", 40, "ml"], ["voda", 260, "ml"], ["listová petržel", 15, "g"], ["pepř", null]],
      steps: [
        ["Předvař brambory v omáčce", "Na oleji nech změknout cibuli s česnekem. Přidej rozpůlená rajčátka a zvolna vař, až začnou pouštět šťávu. Přidej brambory nakrájené na tenčí klínky, podlij vodou a pod pokličkou dus, až brambory začnou měknout.", 20],
        ["Přidej tresku", "Odsolenou tresku zkontroluj, zda v ní nezůstaly kosti, a rozděl ji na porce. Polož je na brambory a přikryj. Podle tloušťky nech 12–16 minut zvolna dusit, aby ryba uvnitř dosáhla 63 °C. Hrncem případně lehce zakruž."],
        ["Dochuť omáčku", "Přidej petržel a pepř. Sůl přidávej až podle chuti omáčky a ryby."]
      ],
      tip: "Baccalà kup už odsolené nebo je odsol předem v lednici podle balení.",
      substitute: "S čerstvou treskou se doba přípravy zkrátí o odsolování. Omáčku osol podle chuti.",
      allergens: "Ryby.", sources: []
    },
    {
      id: "peperoni-ripieni-molisani", cs: "Pečené papriky s chlebovou náplní", it: "Peperoni imbottiti", type: "Hlavní jídlo",
      prep: 25, cook: 40, rest: 0, portions: 4, difficulty: "Snadná",
      intro: "Malé papriky zapečené s chlebovou náplní, pecorinem a bylinkami.",
      origin: "Plněné papriky se připravují i v Molise, kde se do chlebové náplně mohou dávat například ančovičky a bylinky. V této domácí verzi náplň drží pohromadě díky vejci a chuť jí dává pecorino s petrželí.",
      ingredients: [["malé barevné papriky", 8, "ks"], ["starší pšeničný chléb", 220, "g"], ["pecorino", 65, "g"], ["vejce", 2, "ks"], ["česnek", 1, "stroužky"], ["listová petržel", 18, "g"], ["extra panenský olivový olej", 45, "ml"], ["voda", 130, "ml"], ["sůl", null], ["pepř", null]],
      steps: [
        ["Připrav papriky a chléb", "Paprikám odřízni vršky, vyber semínka a vyřízni bílá žebra. Chléb nech v části vody změknout a vymačkej ho, aby náplň nebyla řídká."],
        ["Připrav náplň", "Chléb rozdrob a promíchej s vejci, nastrouhaným pecorinem, petrželí, česnekem a trochou oleje. Opepři, podle slanosti sýra lehce osol a směs rozděl do paprik."],
        ["Zapeč", "Papriky vyskládej do pekáče, podlij zbylou vodou a pokapej olejem. Při 185 °C peč zhruba 25 minut přikryté a dalších 10–15 minut odkryté, až papriky změknou a náplň uprostřed zpevní.", 40]
      ],
      tip: "Použij papriky podobné velikosti, aby se upekly současně.",
      substitute: "Pecorino lze částečně nahradit parmazánem.",
      allergens: "Pšenice (lepek), mléko, vejce.", sources: []
    },
    {
      id: "cicerchiata-molisana", cs: "Medový věnec ze smažených kuliček", it: "Cicerchiata", type: "Dezert",
      prep: 35, cook: 20, rest: 40, portions: 8, difficulty: "Střední",
      intro: "Drobné kuličky z vaječného těsta spojené medem do karnevalového věnce.",
      origin: "Cicerchiata se připravuje v Molise i dalších krajích střední Itálie. Fotografie zachycuje stejnou medovou podobu z Abruzza.",
      ingredients: [["hladká pšeničná mouka", 330, "g"], ["vejce", 3, "ks"], ["máslo", 25, "g"], ["krupicový cukr", 40, "g"], ["suché bílé víno", 30, "ml"], ["med", 220, "g"], ["citron", 1, "ks"], ["olej na smažení", 750, "ml"]],
      steps: [
        ["Vyváľej kuličky", "Z mouky, vajec, másla, cukru, vína a kůry zadělej lehce pružné těsto. Nech 20 minut odpočinout. Vyválej tenké válečky a krájej malé kuličky velikosti cizrny."],
        ["Osmaž kuličky", "Smaž po malých dávkách v oleji při 170 °C 2–3 minuty dozlatova. Přebytečný olej nech okapat."],
        ["Spoj medem", "Med zahřej ve velké pánvi, vsyp kuličky a promíchej. Přesuň na naolejovaný talíř, vytvaruj věnec a nech zatuhnout."]
      ],
      tip: "Drobné kousky drží po obalení medem lépe než velké.",
      substitute: "Víno lze nahradit stejným množstvím vody.",
      allergens: "Pšenice (lepek), vejce, mléko. Víno může obsahovat siřičitany.", sources: []
    }
  ]);
  window.addRegionalRecipes('sardinie', {
    kuchyne: ['SardegnaTurismo – sardinská kuchyně', 'https://www.sardegnaturismo.it/it/cucina-sarda-identita-e-gusto'],
    pasta: ['SardegnaTurismo – ručně dělané sardinské těstoviny', 'https://www.sardegnaturismo.it/it/fatte-mano-come-una-volta'],
    malloreddus: ['GialloZafferano – malloreddus alla campidanese', 'https://ricette.giallozafferano.it/Malloreddus-alla-campidanese.html'],
    fregula: ['Flumini di Quartu – fregula s mušlemi', 'https://www.fluminidiquartu.it/it/articles/60/fregula-cun-cocciula-la-ricetta-della-tradizione.html'],
    panada: ['SardegnaTurismo – místa spojená se sa panada', 'https://www.sardegnaturismo.it/it/itinerari/la-de-sa-panada'],
    pat: ['Regione Sardegna – přehled tradičního pečiva a moučníků', 'https://files.regione.sardegna.it/squidex/api/assets/redazionaleras/5f524d05-d9fa-4ab4-814b-8b160bf91bca/7.-paste-fresche-e-prodotti-della-panetteria-della-pasticceria-della-biscotteria-e-della-confetteria.pdf'],
    bottarga: ['Oro di Cabras – recepty s bottargou', 'https://www.orodicabras.it/ricette/']
  }, [
    recept('culurgiones-ogliastrini', 'Sardinské taštičky s bramborami a mátou', 'Culurgiones ogliastrini', 'Těstoviny', [70, 35, 30], {
      intro: 'Semolinové taštičky s uzávěrem připomínajícím klas, plněné bramborami, mátou a sýrem.', origin: 'Známé culurgiones s bramborovou náplní jsou spojené s oblastí Ogliastra.',
      ingredients: [['jemná semolina', 350, 'g'], ['voda', 175, 'ml'], ['moučnaté brambory', 600, 'g'], ['pecorino', 140, 'g'], ['čerstvá máta', 10, 'g'], ['česnek', 1, 'stroužky'], ['extra panenský olivový olej', 30, 'ml'], ['sůl', null, '']],
      steps: [['Zadělej těsto', 'Semolinu spoj s vodou a špetkou soli. Hněť dohladka, zakryj a nech půl hodiny odpočívat.', 30], ['Připrav náplň', 'Brambory uvař doměkka, sceď a rozmačkej. Smíchej s nastrouhaným sýrem, trochou oleje, jemně krájenou mátou a česnekem. Vychlaď.'], ['Vytvaruj a uvař', 'Z tenkého těsta vykroj kolečka a naplň je. Přes náplň postupně přehýbej střídavě oba okraje, aby vznikl uzávěr ve tvaru klasu. Vař v mírně osolené vodě asi 4–6 minut.']],
      tip: 'Pracuj s malou dávkou těsta najednou, aby okraje neosychaly.', substitute: 'Místo klasového uzávěru můžeš v domácí verzi okraje pevně spojit do půlměsíce.', allergens: 'Pšenice (lepek) a mléko.', sources: ['pasta'], difficulty: 'Náročná'
    }),
    recept('malloreddus-alla-campidanese', 'Sardinské mušličky s klobásovým ragù', 'Malloreddus alla campidanese', 'Těstoviny', [15, 48], {
      intro: 'Drobná vroubkovaná pasta se šťavnatou omáčkou z klobásy.', origin: 'V Campidanu se malloreddus podávají s omáčkou z klobásy a pecorinem.',
      ingredients: [['malloreddus z tvrdé pšenice', 360, 'g'], ['čerstvá vepřová klobása', 330, 'g'], ['cibule', 85, 'g'], ['rajčatová passata', 520, 'g'], ['pecorino sardo', 80, 'g'], ['extra panenský olivový olej', 25, 'ml'], ['čerstvá bazalka', 6, 'g'], ['sůl', null, '']],
      steps: [['Opeč klobásu', 'Na oleji změkči cibuli. Klobásu zbav střívka, rozdrob na pánev a opeč.'], ['Zredukuj omáčku', 'Přidej passatu a omáčku nech na mírném ohni asi 35 minut probublávat, až klobása bude zcela propečená a omáčka zhoustne. Uvařenou omáčku ochutnej, podle potřeby osol a vmíchej bazalku.'], ['Dokonči těstoviny', 'Malloreddus uvař na skus. Promíchej je s omáčkou a pecorinem.']],
      tip: 'Těstoviny po scezení hned promíchej s omáčkou, aby nezůstaly slepené.', substitute: 'Jiné malé vroubkované semolinové těstoviny fungují jako domácí náhrada.', allergens: 'Pšenice (lepek) a mléko. U klobásy zkontroluj složení.', sources: ['pasta', 'malloreddus']
    }),
    recept('fregula-con-arselle', 'Opékaná fregula se škeblemi', 'Fregula con arselle', 'Těstoviny', [25, 30], {
      intro: 'Sardinské kuličky z krupice vařené v rajčatovém základu s mušlovou šťávou.', origin: 'Fregula s mušlemi neboli cocciula je součástí kuchyně jižní Sardinie.',
      ingredients: [['sardinská fregula', 300, 'g'], ['čerstvé očištěné mušle vongole', 950, 'g'], ['loupaná rajčata', 300, 'g'], ['česnek', 2, 'stroužky'], ['suché bílé víno', 70, 'ml'], ['horká voda', 550, 'ml'], ['extra panenský olivový olej', 30, 'ml'], ['petržel', 12, 'g']],
      steps: [['Otevři mušle', 'Mušle propláchni a vyřaď prasklé i ty otevřené, které se po poklepu nezavřou. Dej je s vínem do rozpáleného kastrolu, přikryj a vař, dokud se neotevřou. Ty, které zůstanou zavřené, vyhoď. Šťávu přeceď přes husté sítko.'], ['Uvař fregulu', 'Na oleji zahřej česnek, přidej rajčata a chvíli vař. Vsyp fregulu, přidej šťávu z mušlí a postupně přilévej horkou vodu. Míchej a vař podle obalu na skus.'], ['Vrať mušle', 'Vmíchej mušle, krátce je prohřej a dochuť nasekanou petrželí.']],
      tip: 'Šťávu z mušlí přeceď přes velmi husté sítko. Drobné zbytky písku jinak zůstanou v těstovinách.', substitute: 'V domácí obměně poslouží jiný druh bezpečně prodávaných jedlých škeblí.', allergens: 'Pšenice (lepek), měkkýši a možné siřičitany ve víně.', sources: ['kuchyne', 'fregula'], difficulty: 'Střední'
    }),
    recept('pane-frattau-sardo', 'Listy carasau s rajčaty a vejcem', 'Pane frattau', 'Hlavní jídlo', [15, 25], {
      intro: 'Namočené vrstvy křupavého sardinského chleba s rajčaty, sýrem a vejcem.', origin: 'Pane frattau je sardinské jídlo z tenkého chleba carasau, spojené mimo jiné s vnitrozemskou Barbagii.',
      ingredients: [['pane carasau', 220, 'g'], ['rajčatová passata', 550, 'g'], ['vejce', 4, 'ks'], ['pecorino sardo', 95, 'g'], ['vývar', 750, 'ml'], ['česnek', 1, 'stroužky'], ['extra panenský olivový olej', 25, 'ml'], ['sůl', null, '']],
      steps: [['Připrav omáčku', 'Česnek krátce zahřej na oleji, přilij passatu a nech asi 15 minut mírně houstnout. Sůl přidej až po ochutnání, pecorino i vývar bývají slané.', 15], ['Navrstvi chléb', 'Nalámané listy jen krátce ponoř do horkého vývaru. Na talířích vrstvi listy, rajčatovou omáčku a strouhaný sýr.'], ['Dokonči vejci', 'Každé vejce rozklepni zvlášť do hrnku a z něj je opatrně spusť do mírně vroucí vody. Vař, dokud nezpevní bílek i žloutek. Na tekutý žloutek použij pasterovaná vejce a sleduj, aby byl bílek pevný. Vejce vyndej děrovanou naběračkou a polož na každou porci.']],
      tip: 'Listy ve vývaru nenechávej ležet. Mají změknout tak, aby šly přenést na talíř.', substitute: 'V domácí obměně zkus velmi tenkou, do křupava opečenou placku.', allergens: 'Pšenice (lepek), vejce a mléko. Ve vývaru ověř celer a další alergeny.', sources: ['kuchyne'], difficulty: 'Střední'
    }),
    recept('zuppa-gallurese', 'Zapékaný chléb s vývarem a sýrem', 'Zuppa gallurese', 'Hlavní jídlo', [20, 45, 12], {
      intro: 'Vrstvy staršího chleba, sýra a vývaru. V troubě vznikne zlatavá krusta.', origin: 'Gallurské jídlo zvané také suppa cuata se ze staršího chleba a sýra připravuje na severu ostrova.',
      ingredients: [['starší pšeničný chléb', 400, 'g'], ['masový vývar', 760, 'ml'], ['sýr typu casizolu', 230, 'g'], ['pecorino sardo', 80, 'g'], ['petržel', 10, 'g'], ['máslo na formu', 15, 'g']],
      steps: [['Připrav vrstvy', 'Chléb nakrájej na tenké plátky. Do máslem vymazané formy střídej chléb, plátky sýra, strouhané pecorino a petržel.'], ['Navlhči', 'Horký vývar přilévej po naběračkách a po každé nech chléb krátce nasáknout. Celá vrstva má být provlhčená, ale na povrchu nemá zůstat hluboká louže. Podle savosti chleba může část vývaru zbýt.'], ['Upeč', 'Zakryté peč při 180 °C kolem 25 minut, poté odkryj a asi 15–20 minut dopeč do zlaté krusty. Před podáváním nech 12 minut ustát.', 43]],
      tip: 'Tvrdý suchý chléb vypije více vývaru než čerstvé pečivo. Přilévej podle jeho savosti.', substitute: 'Casizolu může doma nahradit pevnější scamorza nebo caciocavallo.', allergens: 'Pšenice (lepek) a mléko. U vývaru ověř celer a další složky.', sources: ['kuchyne']
    }),
    recept('seadas-sarde', 'Smažené sýrové placky s medem', 'Seadas', 'Dezert', [40, 18, 30, 6], {
      intro: 'Křupavé smažené taštičky se svěžím ovčím sýrem a teplým medem.', origin: 'Sardinské seadas neboli sebadas spojují ovčí sýr, semolinové těsto a med.',
      ingredients: [['jemná semolina', 320, 'g'], ['voda', 145, 'ml'], ['sádlo', 35, 'g'], ['čerstvý jemný ovčí sýr', 260, 'g'], ['citronová kůra', 3, 'g'], ['med', 95, 'g'], ['jemná sůl', 2, 'g'], ['olej na smažení', null, '', 'podle pánve']],
      steps: [['Zpracuj těsto', 'Semolinu zpracuj s vodou a solí, přidej sádlo a prohněť. Zakryté nech půl hodiny odpočinout.', 30], ['Připrav taštičky', 'Odkapaný sýr nastrouhej nebo rozmačkej a ochuť citronovou kůrou. Těsto vyválej tence a vykroj dvojice koleček o průměru přibližně 9–10 cm. Náplň dej doprostřed jednoho kolečka, přikryj druhým, kolem sýra vytlač vzduch a okraje pevně stiskni.'], ['Osmaž', 'Smaž v oleji kolem 170 °C přibližně 2–3 minuty z každé strany, až se vytvoří bubliny a těsto zezlátne. Nech krátce okapat a pokapej medem.']],
      tip: 'Náplň musí být pevná a dobře odkapaná, jinak může utéct ze spoje.', substitute: 'V domácí verzi použij mladý málo solený ovčí sýr, který při zahřátí změkne.', allergens: 'Pšenice (lepek) a mléko.', sources: ['kuchyne', 'pat'], difficulty: 'Střední'
    }),
    recept('pardulas-con-ricotta', 'Sardinské košíčky s ricottou a šafránem', 'Pardulas di ricotta', 'Dezert', [45, 25, 30, 8], {
      intro: 'Malé košíčky s voňavou ricottovou náplní a štípnutými okraji.', origin: 'Sardinské pardulas se tradičně pečou kolem Velikonoc. Podoby náplně se liší podle místa.',
      ingredients: [['jemná semolina', 280, 'g'], ['voda', 120, 'ml'], ['sádlo', 30, 'g'], ['dobře odkapaná ovčí ricotta', 400, 'g'], ['žloutky', 2, 'ks'], ['cukr', 90, 'g'], ['pšeničná mouka', 35, 'g'], ['šafrán', 0.12, 'g'], ['pomerančová kůra', 4, 'g']],
      steps: [['Zadělej korpus', 'Ze semoliny, vody a sádla vypracuj pevné těsto. Nech zakryté půl hodiny stát.', 30], ['Promíchej náplň', 'Ricottu rozetři se žloutky, cukrem, moukou, šafránem a pomerančovou kůrou. Těsto vyválej na plát silný asi 1 mm a vykroj kolečka o průměru přibližně 8 cm.'], ['Upeč košíčky', 'Na střed každého kolečka dej dávku náplně a nech volné okraje. Zvedni je a po obvodu několikrát seštípni do špiček, aby vznikl otevřený košíček. Přenes na plech s papírem a peč 22–25 minut při 175 °C, až náplň zpevní a těsto začne zlátnout.', 24]],
      tip: 'Ricotta má být dobře odkapaná už před mícháním. Tekutá náplň rozmočí dno.', substitute: 'Kravská ricotta je snadno dostupná domácí náhrada s jemnější chutí.', allergens: 'Pšenice (lepek), mléko a vejce.', sources: ['kuchyne', 'pat'], difficulty: 'Střední'
    }),
    {
      id: "pizzetta-sfoglia-cagliaritana", cs: "Listové pizzetky z Cagliari", it: "Pizzetta sfoglia cagliaritana", type: "Předkrm",
      prep: 20, cook: 20, rest: 0, portions: 6, difficulty: "Snadná",
      intro: "Křupavá kolečka z listového těsta s rajčaty a kaparou uprostřed.",
      origin: "V Cagliari se pizzetta sfoglia prodává v pekárnách jako slaná svačina k snídani i během dne.",
      ingredients: [["máslové listové těsto", 460, "g"], ["pasírovaná rajčata", 110, "g"], ["kapary", 12, "ks"], ["vejce", 1, "ks"], ["extra panenský olivový olej", 10, "ml"], ["sůl", null]],
      steps: [
        ["Vykroj kolečka", "Ze studeného těsta vykrájej 12 stejných kol o průměru asi 9 cm. Rajčata rozmíchej s trochou oleje a soli."],
        ["Naplň pizzetky", "Na polovinu kruhů dej lžičku rajčat a pár kapar. Okraje nech čisté, potři je vejcem a přiklop zbývajícími kruhy."],
        ["Peč dozlatova", "Kolečka potři rozšlehaným vejcem. Peč při 200 °C 18–20 minut a nech chvíli zpevnit na mřížce.", 20]
      ],
      tip: "Omáčky stačí málo. Přeplněné kapsy se v troubě otevřou.",
      substitute: "Nesolené kapary krátce propláchni, pokud jsou naložené v soli.",
      allergens: "Pšenice (lepek), mléko, vejce.", sources: []
    },
    recept('papassini-sardi', 'Sardinské sušenky s rozinkami a ořechy', 'Papassini', 'Dezert', [35, 20, 60, 10], {
      intro: 'Sušenky s rozinkami a ořechy zakončené citronovou cukrovou polevou.', origin: 'Sušenky zvané papassini či pabassinas mají na Sardinii různé místní podoby a často obsahují rozinky.',
      ingredients: [['hladká pšeničná mouka', 325, 'g'], ['máslo', 100, 'g'], ['vejce', 2, 'ks'], ['cukr', 100, 'g'], ['rozinky', 120, 'g'], ['mandle', 75, 'g'], ['vlašské ořechy', 60, 'g'], ['prášek do pečiva', 7, 'g'], ['moučkový cukr', 115, 'g'], ['citronová šťáva', 22, 'ml']],
      steps: [['Zadělej těsto', 'Mouku s kypřidlem zpracuj s máslem, vejci a krupicovým cukrem. Přidej rozinky a nahrubo nasekané ořechy.'], ['Tvaruj a upeč', 'Těsto rozválej asi na centimetr. Vykrájej kosočtverce a peč při 170 °C asi 16–19 minut do zezlátnutí okrajů.'], ['Polij', 'Vychladlé sušenky potři polevou z moučkového cukru a postupně přidané citronové šťávy. Nech zaschnout.']],
      tip: 'Polevu nanášej jen na úplně vychladlé sušenky.', substitute: 'Máslo je domácí volba. V některých tradičních verzích se používá sádlo.', allergens: 'Pšenice (lepek), vejce, mléko, mandle, vlašské ořechy a možné siřičitany v rozinkách.', sources: ['pat'], difficulty: 'Střední'
    }),
    recept('spaghetti-bottarga-cabras', 'Špagety s bottargou z parmice', 'Spaghetti alla bottarga di muggine', 'Těstoviny', [10, 12], {
      intro: 'Jednoduché špagety se strouhanou sušenou jikrou a olivovým olejem.', origin: 'Bottarga z parmice je úzce spojená s oblastí Cabras na západním pobřeží Sardinie.',
      ingredients: [['špagety z tvrdé pšenice', 360, 'g'], ['bottarga z parmice', 55, 'g'], ['extra panenský olivový olej', 45, 'ml'], ['česnek', 2, 'stroužky'], ['citronová kůra', 2, 'g'], ['sůl', null, '']],
      steps: [['Připrav těstoviny', 'Špagety uvař v jen mírně osolené vodě na skus. Odlož část vody.'], ['Rozvoň olej', 'Na nízkém ohni krátce prohřej olej s česnekem, aby neztmavl. Přidej scezené těstoviny a pár lžic odložené vody.'], ['Dokonči bez žáru', 'Mimo sporák vmíchej větší část nastrouhané bottargy a trochu citronové kůry. Zbylou bottargou posyp porce.']],
      tip: 'Bottargu nepřidávej na prudký oheň a jídlo dosol až po ochutnání.', substitute: 'Bottarga z tuňáka je domácí alternativa s výrazně odlišnou chutí.', allergens: 'Pšenice (lepek) a ryby.', sources: ['bottarga', 'kuchyne']
    })
  ]);
  window.addRegionalRecipes('sicilie', {
    arancine: ['Visit Sicily – arancine', 'https://www.visitsicily.info/ricetta/arancine/'],
    caponata: ['Visit Sicily – caponata', 'https://www.visitsicily.info/ricetta/la-caponata/'],
    pasta: ['Visit Sicily – pasta con le sarde', 'https://www.visitsicily.info/ricetta/pasta-con-le-sarde/'],
    sarde: ['Fondazione Barilla – sardinky alla beccafico', 'https://fondazionebarilla.com/ricette-archivio/sarde-siciliane-alla-beccafico/'],
    panelle: ['Visit Sicily – panelle a crocché', 'https://www.visitsicily.info/ricetta/panelle/'],
    sfincione: ['Visit Sicily – palermské sfinciuni', 'https://www.visitsicily.info/ricetta/sfinciuni/'],
    cannoli: ['Visit Sicily – cannoli siciliani', 'https://www.visitsicily.info/ricetta/cannoli-siciliani/'],
    gzCannoli: ['GialloZafferano – cannoli siciliani', 'https://ricette.giallozafferano.it/Cannoli-siciliani.html'],
    granita: ['Consorzio Mandorla di Avola – mandlová granita', 'https://www.mandorladiavola.org/granita-alle-mandorle-la-ricetta-perfetta/'],
    busiate: ['Visit Sicily – busiate a pesto z Trapani', 'https://www.visitsicily.info/itinerario/tour-nella-cucina-vegetariana-della-sicilia/'],
    pesto: ['GialloZafferano – pesto alla trapanese', 'https://ricette.giallozafferano.it/Pesto-alla-trapanese.html']
  }, [
    recept('arancine-palermitane-al-ragu', 'Palermské rýžové koule s ragù', 'Arancine palermitane al ragù', 'Předkrm', [55, 45, 60, 6], {
      intro: 'Šafránová rýže uzavírá masovou náplň s hráškem pod křupavou strouhankou.', origin: 'V Palermu se často používá označení arancine a kulatý tvar. V jiných částech Sicílie se tvary i názvy liší.',
      ingredients: [['kulatozrnná rýže', 380, 'g'], ['voda', 950, 'ml'], ['šafrán', 0.13, 'g'], ['máslo', 30, 'g'], ['mleté hovězí', 210, 'g'], ['hrášek', 75, 'g'], ['rajčatová passata', 180, 'g'], ['cibule', 55, 'g'], ['olivový olej', 20, 'ml'], ['pšeničná mouka', 100, 'g'], ['voda na obalení', 165, 'ml'], ['pšeničná strouhanka', 145, 'g'], ['olej na smažení', null, ''], ['sůl', null, '']],
      steps: [['Uvař rýži a ragù', 'Rýži uvař ve vodě se šafránem a solí, až změkne a téměř všechnu vodu vstřebá. Vmíchej máslo a hned ji v tenké vrstvě rozprostři na čistém mělkém plechu. Na olivovém oleji opeč cibuli a mleté hovězí, přidej passatu s hráškem a vař do opravdu hustého ragù. Rýži i ragù zchlaď v mělkých nádobách a ulož do lednice. Rýži zchlaď co nejrychleji, nejlépe do hodiny, a zpracuj do 24 hodin.'], ['Naplň a obal', 'Vlhkýma rukama vytvaruj z chladné rýže placky, doprostřed dej trochu hustého ragù a rýži pevně uzavři. Tvaruj spíš menší koule, aby se při smažení prohřály. Rozmíchej mouku s vodou na obalování, obal koule v těstíčku a nakonec ve strouhance.'], ['Usmaž', 'Smaž po malých dávkách při 175 °C, přibližně 4–5 minut podle velikosti. Obal má zezlátnout. Před podáváním ověř ve středu největší koule alespoň 74 °C. Pokud je střed ještě chladný a obal už zlatý, arancine dohřej v troubě.']],
      tip: 'Pro pevnější tvar použij studenou rýži a náplň zredukuj tak, aby z ní nevytékala omáčka.', substitute: 'Do domácí náplně lze použít zbylé husté masové ragù.', allergens: 'Pšenice (lepek) a mléko. U hotového ragù zkontroluj také celer a další alergeny.', sources: ['arancine'], difficulty: 'Náročná'
    }),
    recept('caponata-siciliana', 'Sladkokyselý lilek s kapary a olivami', 'Caponata siciliana', 'Předkrm', [25, 40, 60], {
      intro: 'Lilek v zeleninové omáčce s octem, trochou cukru, olivami a kapary.', origin: 'Caponata má na Sicílii mnoho místních verzí. Tato domácí úprava používá lilek a řapíkatý celer.',
      ingredients: [['lilek', 750, 'g'], ['řapíkatý celer', 160, 'g'], ['cibule', 110, 'g'], ['loupaná rajčata', 330, 'g'], ['zelené olivy', 90, 'g'], ['propláchnuté kapary', 30, 'g'], ['vinný ocet', 45, 'ml'], ['cukr', 22, 'g'], ['extra panenský olivový olej', 80, 'ml'], ['čerstvá bazalka', 6, 'g'], ['sůl', null, '']],
      steps: [['Opeč lilek', 'Lilek nakrájej na kostky a opeč po dávkách na části rozpáleného oleje do zlatavých hran. Dej stranou.'], ['Připrav omáčku', 'Na zbytku oleje zvolna změkči cibuli a celer. Přidej rajčata, olivy a kapary a vař asi 15 minut.', 15], ['Přidej sladkokyselou zálivku', 'Ocet rozmíchej s cukrem, vlij k zelenině a krátce provař. Vmíchej propečený lilek a bazalku. Ochutnej a podle slanosti oliv a kaparů dosol. Nech vychladnout a alespoň hodinu odlež v lednici.']],
      tip: 'Pokud lilek přeplní pánev, začne se spíš dusit. Opékej jej v jedné vrstvě.', substitute: 'Lilek se dá v domácí verzi opéct na plechu při 220 °C asi 25 minut.', allergens: 'Celer a možné siřičitany v octu.', sources: ['caponata']
    }),
    recept('pasta-con-le-sarde', 'Sicilské těstoviny se sardinkami', 'Pasta con le sarde', 'Těstoviny', [30, 30], {
      intro: 'Těstoviny s čerstvými sardinkami, fenyklem, rozinkami a piniovými oříšky.', origin: 'Sicilská pasta con le sarde je úzce spojená s Palermem. Charakter jí dává divoký fenykl.',
      ingredients: [['bucatini', 360, 'g'], ['čerstvé očištěné filety ze sardinek', 400, 'g'], ['fenyklová nať', 120, 'g'], ['cibule', 95, 'g'], ['ančovičky v oleji', 20, 'g'], ['rozinky', 40, 'g'], ['piniové oříšky', 35, 'g'], ['šafrán', 0.12, 'g'], ['extra panenský olivový olej', 42, 'ml'], ['sůl', null, '']],
      steps: [['Spař fenykl', 'Z fenyklové natě odřízni tvrdé konce. Jemné části vař v osolené vodě do změknutí, podle tuhosti asi 10–20 minut. Vyber je děrovanou naběračkou, nakrájej najemno a vodu nech na vaření těstovin. Rozinky namoč do trochy teplé vody a následně sceď.'], ['Připrav rybí omáčku', 'Na oleji nech změknout cibuli a rozpustit ančovičky. Přidej sardinky, rozinky, pinie, fenykl a šafrán s lžící vody. Sardinky nechej zcela projít varem a zpevnit.'], ['Spoj chody', 'Bucatini uvař ve fenyklové vodě, sceď a šetrně promíchej s omáčkou.']],
      tip: 'Zkontroluj sardinkové filety prsty a vyndej zbylé kosti před vařením.', substitute: 'Když není divoký fenykl, použij doma jemnou nať z bulvového fenyklu.', allergens: 'Pšenice (lepek), ryby a možné siřičitany v rozinkách. Pokrm obsahuje piniové oříšky.', sources: ['pasta'], difficulty: 'Střední'
    }),
    recept('sarde-a-beccafico', 'Zapečené sardinkové závitky s rozinkami', 'Sarde a beccafico', 'Hlavní jídlo', [38, 22], {
      intro: 'Sardinky stočené kolem strouhanky s rozinkami a piniemi, pečené mezi bobkovými listy.', origin: 'Sarde a beccafico mají na ostrově různé obměny. Tato pečená a rolovaná podoba vychází z palermského stylu.',
      ingredients: [['čerstvé očištěné filety ze sardinek', 650, 'g'], ['pšeničná strouhanka', 105, 'g'], ['rozinky', 40, 'g'], ['piniové oříšky', 30, 'g'], ['čerstvá petržel', 10, 'g'], ['pomerančová šťáva', 55, 'ml'], ['bobkový list', 10, 'ks'], ['extra panenský olivový olej', 35, 'ml'], ['sůl a pepř', null, '']],
      steps: [['Připrav drobenku', 'Rozinky krátce namoč, sceď a vymačkej. Strouhanku na části oleje za stálého míchání lehce opraž dozlatova a nech vychladnout. Smíchej ji s rozinkami, nasekanou petrželí a piniemi, osol a opepři.'], ['Zaroluj filety', 'Otevřené filety osuš a prsty zkontroluj, že v nich nezůstaly větší kosti. Na každý dej trochu náplně, sroluj ho a polož spojem dolů do pekáčku. Mezi závitky založ bobkové listy.'], ['Upeč', 'Zakápni olejem a pomerančovou šťávou. Peč při 185 °C asi 16–20 minut, dokud ryba úplně nezpevní. Bobkové listy nejez.', 18]],
      tip: 'Filety před plněním osuš, aby sypká náplň držela uvnitř závitků.', substitute: 'V domácí verzi může pomerančovou šťávu nahradit citron zředěný vodou.', allergens: 'Pšenice (lepek), ryby a možné siřičitany v rozinkách. Pokrm obsahuje piniové oříšky.', sources: ['sarde'], difficulty: 'Střední'
    }),
    recept('panelle-palermitane', 'Palermské cizrnové plátky', 'Panelle palermitane', 'Předkrm', [20, 25, 60], {
      intro: 'Tenké smažené plátky z cizrnové mouky a petržele.', origin: 'Panelle patří k palermskému pouličnímu jídlu a často se jedí v housce.',
      ingredients: [['cizrnová mouka', 225, 'g'], ['voda', 650, 'ml'], ['jemná sůl', 5, 'g'], ['čerstvá petržel', 10, 'g'], ['olej na smažení', null, '', 'podle pánve'], ['citron', 1, 'ks']],
      steps: [['Vymíchej kaši', 'Cizrnovou mouku metlou rozmíchej ve studené vodě se solí. Na mírném ohni zahřívej za stálého míchání, až kaše zhoustne. Provař ji ještě několik minut, dokud je hustá a při míchání se začíná odlepovat od stěn hrnce. Nakonec vmíchej petržel.'], ['Nech zpevnit', 'Horkou kaši rychle rozetři do vrstvy asi 4 mm na hladký olejem potřený plech. Po vychladnutí ji nakrájej na čtverce.'], ['Osmaž', 'V oleji rozpáleném kolem 175 °C smaž po malých dávkách do zlatých hran. Nech okapat a zakápni citronem.']],
      tip: 'Kaši rozetři hned po uvaření, tuhne rychle.', substitute: 'Pro podávání v housce použij světlou domácí housku. Sezam záleží na zvoleném pečivu.', allergens: 'V uvedeném složení bez záměrně přidaných běžných alergenů. U případného pečiva ověř lepek a sezam.', sources: ['panelle'], difficulty: 'Střední'
    }),
    recept('sfincione-palermitano', 'Nadýchaný palermský rajčatový koláč', 'Sfincione palermitano', 'Pečivo', [30, 50, 140, 6], {
      intro: 'Vysoké kynuté těsto s cibulí, rajčaty, ančovičkami a strouhankou.', origin: 'Palermský sfincione patří k sicilskému pouličnímu pečivu. Bagheria zná také odlišnou světlou podobu.',
      ingredients: [['pšeničná mouka na pizzu', 420, 'g'], ['voda', 300, 'ml'], ['sušené droždí', 4, 'g'], ['jemná sůl', 8, 'g'], ['extra panenský olivový olej', 42, 'ml'], ['cibule', 340, 'g'], ['loupaná rajčata', 460, 'g'], ['ančovičky v oleji', 35, 'g'], ['caciocavallo', 85, 'g'], ['pšeničná strouhanka', 45, 'g'], ['sušené oregano', 2, 'g']],
      steps: [['Nech kynout', 'Mouku zpracuj s vodou a droždím, pak zapracuj sůl a polovinu oleje. Přikryj a nech zhruba 100 minut kynout.', 100], ['Připrav oblohu', 'Na části zbývajícího oleje pomalu změkči cibuli. Přidej rajčata, asi 20 minut je redukuj a nech omáčku vychladnout na pokojovou teplotu. Další částí oleje potři plech, těsto na něm naolejovanými prsty rozprostři přibližně do 1–1,5 cm silné vrstvy a nech asi 40 minut dokynout.'], ['Oblož a upeč', 'Kousky ančoviček do těsta lehce zatlač. Rozděl na ně sýr, rovnoměrně rozetři cibulovo-rajčatovou omáčku a přidej oregano. Posyp strouhankou promíchanou se zbytkem oleje. Peč při 205 °C asi 25–30 minut, až jsou okraje zlaté a spodek propečený.', 28]],
      tip: 'Rajčatovou oblohu zredukuj do hustší omáčky, aby se kynutý střed nerozmočil.', substitute: 'Místo caciocavalla lze v domácí verzi použít vyzrálé provolone.', allergens: 'Pšenice (lepek), ryby a mléko.', sources: ['sfincione'], difficulty: 'Střední'
    }),
    recept('cannoli-siciliani', 'Sicilské trubičky s ricottou', 'Cannoli siciliani', 'Dezert', [60, 20, 120, 8], {
      intro: 'Křupavé smažené trubičky se sladkou ovčí ricottou a pistáciemi.', origin: 'Cannoli jsou široce rozšířeným sicilským dezertem. Ricotta i zdobení se v různých částech ostrova liší.',
      ingredients: [['hladká pšeničná mouka', 240, 'g'], ['vepřové sádlo', 28, 'g'], ['cukr do těsta', 22, 'g'], ['marsala', 65, 'ml'], ['vinný ocet', 8, 'ml'], ['vejce', 1, 'ks'], ['scezená pasterovaná ovčí ricotta', 560, 'g'], ['moučkový cukr', 125, 'g'], ['nesolené pistácie', 55, 'g'], ['olej na smažení', null, '', 'podle nádoby']],
      steps: [['Vypracuj těsto', 'Mouku a cukr zpracuj se sádlem, žloutkem, marsalou a octem. Hněť dohladka a nech v lednici nejméně hodinu odpočívat.', 60], ['Usmaž trubičky', 'Těsto vyválej na tloušťku zhruba 1,5 mm, vykroj ovály kolem 10 cm a oviň jimi kovové formy. Trochou bílku potři jen překrývající se okraj těsta, spoj přitiskni. Po dávkách smaž při 175 °C asi 2–3 minuty dozlatova. Vyjmi kleštěmi, nech na mřížce vychladnout a opatrně vysuň kovové formy.'], ['Naplň krémem', 'Odkapanou ricottu utři s cukrem a ulož do lednice. Těsně před podáváním trubičky naplň a konce namoč do nasekaných pistácií.']],
      tip: 'Olej nalij do stabilní hlubší nádoby a při manipulaci použij kleště. Náplň dej dovnitř až těsně před podáním.', substitute: 'Pasterovaná kravská ricotta je domácí alternativa s jemnější chutí.', allergens: 'Pšenice (lepek), vejce, mléko, pistácie a možné siřičitany v marsale a octu.', sources: ['cannoli', 'gzCannoli'], difficulty: 'Náročná'
    }),
    recept('granita-alle-mandorle', 'Sicilská mandlová granita', 'Granita alle mandorle', 'Dezert', [25, 0, 150, 6], {
      intro: 'Ledový dezert z rozmixovaných sladkých mandlí, vody a cukru.', origin: 'Mandlová granita se připravuje zejména na východě Sicílie. Zde se používají celé mandle, které lze před mixováním nasucho opražit.',
      ingredients: [['sladké blanšírované mandle', 200, 'g'], ['voda', 600, 'ml'], ['cukr', 50, 'g']],
      steps: [['Rozmixuj mandle', 'Do mrazáku dej vychladit širokou kovovou nádobu. Mandle s cukrem mixuj po dávkách, až vznikne jemná pasta.'],
        ['Rozřeď mandlovou pastu', 'Přidej asi třetinu vody, nech pastu 15 minut povolit a rozmixuj ji dohladka. Vmíchej zbývající vodu.'],
        ['Zmrazuj s promícháním', 'Směs nalij do vychlazené nádoby. Přibližně každých 15 minut seškrábni led z okrajů a promíchej ho se středem. Pokračuj, dokud nevzniknou drobné krystalky.']],
      tip: 'Mělká kovová forma zkrátí dobu mrznutí. Před podáváním led znovu rozhrň vidličkou.', substitute: 'Při nedostupnosti mandlí z Avoly použij jiné kvalitní sladké mandle.', allergens: 'Mandle.', sources: ['granita']
    }),
    recept('busiate-pesto-trapanese', 'Kroucené těstoviny s rajčatovo-mandlovým pestem', 'Busiate al pesto trapanese', 'Těstoviny', [25, 12], {
      intro: 'Busiate se svěží omáčkou z čerstvých rajčat, mandlí, česneku a bazalky.', origin: 'Kroucené busiate s místním pestem jsou specialitou oblasti Trapani na západě Sicílie.',
      ingredients: [['busiate z tvrdé pšenice', 360, 'g'], ['zralá rajčata', 520, 'g'], ['blanšírované mandle', 95, 'g'], ['česnek', 2, 'stroužky'], ['čerstvá bazalka', 20, 'g'], ['extra panenský olivový olej', 55, 'ml'], ['pecorino', 45, 'g'], ['sůl', null, '']],
      steps: [['Připrav rajčata', 'Rajčata nařízni, krátce spař a oloupej. Nakrájej je a slij část nadbytečné šťávy.'], ['Rozdrť pesto', 'V hmoždíři zpracuj česnek, trochu soli a mandle, potom přidej bazalku a rajčata. Vmíchej olej a jemně strouhaný sýr.'], ['Podávej čerstvé', 'Busiate uvař na skus. Sceď a mimo plotnu promíchej s pestem. Příliš hustou směs lze povolit lžící vody z těstovin.']],
      tip: 'Pesto jen rozdrcené na hrubší strukturu se v záhybech busiate dobře zachytí.', substitute: 'Krátké spirálové těstoviny jsou v domácí verzi dostupnou alternativou busiate.', allergens: 'Pšenice (lepek), mandle a mléko.', sources: ['busiate', 'pesto']
    })
  ]);
})();
