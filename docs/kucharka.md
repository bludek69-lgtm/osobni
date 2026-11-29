# Itálie na talíři – cesta 20 regiony

## Otevření zkušební verze

Otevři v běžném prohlížeči soubor `cestovani/italie/kucharka/index.html`. Pro ověření ukládání oblíbených a nákupního seznamu spusť z kořene projektu místní server:

```powershell
python -m http.server 8924 --bind 127.0.0.1
```

V prohlížeči otevři [místní kuchařku](http://127.0.0.1:8924/cestovani/italie/kucharka/). Oblíbené recepty, nákupní seznam a nastavení zobrazení průvodců se ukládají v daném prohlížeči. Přímé otevření souboru může mít v různých prohlížečích odlišná pravidla ukládání.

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

Sofia a Marco mají fiktivní portréty, přivítání a text k receptu nebo regionu. Pro každého lze později zvolit jeden stálý český hlas. Přístup do katalogu českých hlasů ElevenLabs byl ověřen. Textové ukázky jsou v `guides`. Do `guides.sofia.media.cs` nebo `guides.marco.media.cs` lze vložit objekt s klíči `intro`, `recipe` nebo `region` a s hodnotou `{audio: './media/…'}` nebo `{video: './media/…', captions: './media/….vtt'}`. Video potřebuje titulky ve formátu WebVTT. Přehrávač se vloží až po doplnění souborů a spouští se ručně.

## Zdroje a obrazový materiál

- Recepty mají nové české formulace, vlastní domácí poměry a odkazy k jednotlivým pokrmům. Podklady zahrnují [Visit Tuscany](https://www.visittuscany.com/en/ideas/florence-food-guide/), [Konsorcium janovského pesta](https://www.mangiareinliguria.it/pesto-genovese/pesto-genovese-recipe), [Visit Sicily](https://www.visitsicily.info/ricetta/pasta-alla-norma/), [ERSAF Lombardia](https://www.ersaf.lombardia.it/wp-content/uploads/2023/07/Nuovo-Codice-Cucina-Lombarda_13383_769.pdf) a [GialloZafferano](https://www.giallozafferano.it/).
- Mapa vychází z hranic ISTAT zprostředkovaných projektem geojson-italy. Vrcholy byly zjednodušeny a souřadnice převedeny do SVG pro web. [Podklady geojson-italy](https://github.com/guglielmo/geojson-italy/blob/main/geojson/limits_IT_regions.geojson), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.cs).
- `media/risotto-milanese.webp` je zmenšený snímek vlastního domácího vaření Luďka Budinského. Originál je `cestovani/italie/photos/jidlo/20200321_114511.jpg`. Kredit i odkaz jsou u receptu. [Italská kuchyně](https://cestovatel69.cz/cestovani/italie/kuchyne.html#fotky-recepty).
- `media/panzanella.webp`, `media/sofia.webp` a `media/marco.webp` jsou nové výstupy vestavěného ImageGen, zmenšené pro web. Panzanella je označena jako ilustrační snímek. Portréty zobrazují fiktivní osoby a mají označení AI. Pro další práci s postavami používej jejich schválené portréty jako vizuální referenci.

### Zadání pro ImageGen

Panzanella: *Photorealistic travel-food editorial website photograph. Landscape 3:2. A rustic handmade bowl of Tuscan panzanella, with clearly visible torn rustic bread, ripe red tomatoes, cucumber slices, thin purple onion and basil, on rumpled natural linen over a warm olive-brown table. A small dish of olive oil, tomatoes still attached to the vine, herbs and a piece of rustic bread at the edges. Composition from a slight overhead angle, large bowl centered, cozy warm directional window light and subtle shadows, authentic Italian kitchen, magazine food photography, natural colors, no people, no text, no logos.*

Sofia a Marco: *Photorealistic editorial 3:2 landscape equal-width two-pane diptych for an online Italian cookbook, deliberately produced as exactly two professional waist-up portraits with a hard clean vertical split at the exact center and no frame or border, intended to be cropped in half digitally. Left panel: fictional Sofia centered at 25% of the complete image, 39-year-old friendly Italian woman chef, dark wavy hair tied loosely back, muted burgundy apron on cream linen shirt, warm naturally lit Italian kitchen with earthenware. Right panel: fictional Marco centered at 75%, 49-year-old engaging Italian male cook and regional guide, dark graying curls, neatly trimmed salt and pepper beard, olive canvas apron on pale linen shirt, different but cohesive Italian kitchen. Soft warm afternoon light, look toward the camera, natural textures and authentic expressions, keep both faces centered in their respective columns with space above heads. These people have no resemblance to any celebrity or known person. No text, no logos.*
