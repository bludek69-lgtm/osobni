# Itálie na talíři – cesta 20 regiony

## Otevření zkušební verze

Otevři v běžném prohlížeči soubor `cestovani/italie/kucharka/index.html`. Pro ověření ukládání oblíbených a nákupního seznamu spusť z kořene projektu místní server:

```powershell
python -m http.server 8924 --bind 127.0.0.1
```

V prohlížeči otevři [místní kuchařku](http://127.0.0.1:8924/cestovani/italie/kucharka/). Oblíbené recepty, nákupní seznam a nastavení zobrazení průvodců se ukládají v daném prohlížeči. Přímé otevření souboru může mít v různých prohlížečích odlišná pravidla ukládání.

Na úvodu zvol **Vařit se Sofií**. Počet porcí se promítá do ukázky i do detailu receptu. Při přechodu mezi kroky se mění scéna, stav dokončení i navržená délka minutky. Na mapě se kliknutím na region otevře přehled jídel a dostupných receptů přímo vedle mapy. Seznam regionů vede přímo na jejich detaily.

## Začlenění do webu

Cestovatel69.cz používá uložené HTML, CSS a JavaScript. GitHub Pages zpracovává kořen větve `main` repozitáře `bludek69-lgtm/osobni`. Kuchařka má vlastní adresář `cestovani/italie/kucharka/` a odkazy z českého rozcestníku Itálie a z článku Italská kuchyně. Zkušební verze má nastavené `noindex`.

Větev začíná na revizi `956151e567b02b25b3c6ef8402ca469eeba0ac0a`. Tato revize obsahuje původní verze obou upravených stránek a umožňuje změny vrátit přes Git. Při zveřejnění uprav pravidla indexace a přidej vstupní stránku do mapy webu. Po úpravě mapy webu spusť v hlavním repozitáři `python _build_site_search_index.py`.

Kuchařka používá běžné statické soubory. Pro interaktivní funkce nepotřebuje databázi, účet, placené API ani další serverovou službu.

## Úprava receptu

Obsah je v `cestovani/italie/kucharka/obsah.js`. Pro nový recept zkopíruj jeden objekt v poli `recipes` a uprav:

1. `id` na krátké a jedinečné označení bez diakritiky. Stávající ID zachovej, protože tvoří trvalé adresy a klíče uložených oblíbených.
2. `cs`, `it`, `regions`, `type`, `difficulty`, časy v minutách a výchozí `portions`. ID regionů najdeš v seznamu `regions`.
3. `ingredients` a `steps`. Množství definuj číslem nebo hodnotou `null`. U nečíselného množství lze přidat `note`. Volba `shop: false` surovinu vynechá z nákupu, například vodu na máčení. Ke kroku lze přidat výchozí dobu minutky.
4. Původ, tipy, možné náhrady, alergeny podle surovin a odkazy v `sources`. U výrobků s proměnlivým složením popiš, co zkontrolovat na obalu. Pro přehled regulovaných alergenů je k dispozici [příloha II nařízení EU 1169/2011](https://eur-lex.europa.eu/eli/reg/2011/1169/oj/ces).
5. Volitelně ulož soubor do `media/` a nastav `image` a `imageCredit` s popisem, zdrojem a textem k obrázku. Ke každému externímu obrázku zaznamenej autora, licenci a podmínky užití. Pokud obrázek chybí, karta zobrazí označený zástupný prvek.

Po úpravě receptu otevři jeho detail, změň počet porcí a zkus přidat suroviny do nákupního seznamu. Položky se slučují podle shodného názvu, jednotky a způsobu množství. Pro potraviny se stejným názvem a různými významy použij přesnější názvy.

## Regiony, jazyky a průvodci

Texty regionů uprav v poli `regions`, odkazy na vlastní články a videa v objektu `journeys`. Obrysy v `mapa.js` používají číselné kódy ISTAT. V regionálních detailech fungují i jako vlastní ilustrační vizuály.

Jazyková verze je označena hodnotou `language` a atributem `lang` v HTML. Pro další jazyk připrav překlad textů v šablonách a v obsahu. ID receptů a regionů mohou zůstat stejná. Odkazy na další jazyk přidej při dokončení jeho překladu.

Sofia a Marco mají fiktivní portréty, české uvítací klipy a text k receptu nebo regionu. Video se spouští ručně a obsahuje české titulky. Textové ukázky jsou v `guides`. Do `guides.sofia.media.cs` nebo `guides.marco.media.cs` lze doplnit klíč `recipe` nebo `region` s hodnotou `{audio: './media/…'}` nebo `{video: './media/…', captions: './media/….vtt'}`. K videu můžeš vložit také `cues`, což zobrazuje titulky i při přímém otevření souboru bez místního serveru. Používej stejný hlas a portrét postavy.

## Zdroje a obrazový materiál

- Recepty mají nové české formulace, vlastní domácí poměry a odkazy k jednotlivým pokrmům. Podklady zahrnují [Visit Tuscany](https://www.visittuscany.com/en/ideas/florence-food-guide/), [Konsorcium janovského pesta](https://www.mangiareinliguria.it/pesto-genovese/pesto-genovese-recipe), [Visit Sicily](https://www.visitsicily.info/ricetta/pasta-alla-norma/), [ERSAF Lombardia](https://www.ersaf.lombardia.it/wp-content/uploads/2023/07/Nuovo-Codice-Cucina-Lombarda_13383_769.pdf) a [GialloZafferano](https://www.giallozafferano.it/).
- Mapa vychází z hranic ISTAT zprostředkovaných projektem geojson-italy. Vrcholy byly zjednodušeny a souřadnice převedeny do SVG pro web. [Podklady geojson-italy](https://github.com/guglielmo/geojson-italy/blob/main/geojson/limits_IT_regions.geojson), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.cs).
- `media/risotto-milanese.webp` je zmenšený snímek vlastního domácího vaření Luďka Budinského. Originál je `cestovani/italie/photos/jidlo/20200321_114511.jpg`. Kredit i odkaz jsou u receptu. [Italská kuchyně](https://cestovatel69.cz/cestovani/italie/kuchyne.html#fotky-recepty).
- `media/panzanella.webp`, `media/sofia.webp` a `media/marco.webp` jsou nové výstupy vestavěného ImageGen, zmenšené pro web. Panzanella je označena jako ilustrační snímek. Portréty zobrazují fiktivní osoby a mají označení AI. Pro další práci s postavami používej jejich schválené portréty jako vizuální referenci.
- `media/panzanella-zelenina.webp`, `media/panzanella-chleb.webp`, `media/panzanella-michani.webp` a `media/panzanella-hotovo.webp` jsou ilustrační scény vytvořené vestavěným ImageGen pro ukázku vaření. Snímky jsou označené přímo v ukázce.
- Úvodní klipy `media/sofia-uvod.mp4` a `media/marco-uvod.mp4` vznikly v Sync Labs se zachovaným vodoznakem a vestavěnými hlasy ElevenLabs Bella pro Sofii a George pro Marca. Evidenci najdeš na stránkách [Vznik videa Sofie](../zdroje/kucharka-sofia-fotografie.html) a [Vznik videa Marca](../zdroje/kucharka-marco-fotografie.html). [Podmínky bezplatného exportu Sync Labs](https://support.sync.so/articles/8864788712-can-i-remove-the-watermark-from-free-plan-videos-by-masking-or-cropping-it).

### Zadání pro ImageGen

Panzanella: *Photorealistic travel-food editorial website photograph. Landscape 3:2. A rustic handmade bowl of Tuscan panzanella, with clearly visible torn rustic bread, ripe red tomatoes, cucumber slices, thin purple onion and basil, on rumpled natural linen over a warm olive-brown table. A small dish of olive oil, tomatoes still attached to the vine, herbs and a piece of rustic bread at the edges. Composition from a slight overhead angle, large bowl centered, cozy warm directional window light and subtle shadows, authentic Italian kitchen, magazine food photography, natural colors, no people, no text, no logos.*

Sofia a Marco: *Photorealistic editorial 3:2 landscape equal-width two-pane diptych for an online Italian cookbook, deliberately produced as exactly two professional waist-up portraits with a hard clean vertical split at the exact center and no frame or border, intended to be cropped in half digitally. Left panel: fictional Sofia centered at 25% of the complete image, 39-year-old friendly Italian woman chef, dark wavy hair tied loosely back, muted burgundy apron on cream linen shirt, warm naturally lit Italian kitchen with earthenware. Right panel: fictional Marco centered at 75%, 49-year-old engaging Italian male cook and regional guide, dark graying curls, neatly trimmed salt and pepper beard, olive canvas apron on pale linen shirt, different but cohesive Italian kitchen. Soft warm afternoon light, look toward the camera, natural textures and authentic expressions, keep both faces centered in their respective columns with space above heads. These people have no resemblance to any celebrity or known person. No text, no logos.*

Scény panzanelly: *Photorealistic editorial cooking tutorial contact sheet in a 3:2 landscape image, separated into exactly FOUR equally sized rectangular photos in a clean 2x2 grid with cuts exactly at the horizontal and vertical center, no gutters, no text. Each quadrant is a separate image for an interactive Tuscan panzanella recipe. Same authentic rustic Italian kitchen, ivory window light, natural colors, earthy muted surfaces, warm editorial styling across all four. Top left: close-up overhead view of chef's hands slicing ripe red tomatoes on a wooden cutting board with some cucumber half moons and red onion slices. Top right: close-up of hands gently squeezing pieces of soaked rustic country bread over a ceramic bowl; show bread in both hands, no vegetables yet. Bottom left: partial overhead close-up of hands using wooden serving spoons to fold red tomato chunks, cucumber, thin red onion and bread together, with several basil leaves in a large earthenware mixing bowl. Bottom right: final panzanella in a beautiful handmade plate, bright ripe tomatoes, visible pieces of moistened bread, thin onion, cucumber and fresh basil. Coherent lighting and vessels. Keep subject centered in each quadrant after cropping. No logos, typography, borders, extra panels, labels or arrows.*
