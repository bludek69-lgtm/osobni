# -*- coding: utf-8 -*-
"""Generuje stránku Moje videa a dokumenty: videa/index.html, en/videa/index.html, it/videa/index.html.

Šablona (hlavička, navigace, patička, skripty) se bere z cestovani/italie/videa.html dané jazykové
verze, obsah <main> se skládá z dat v _editorial/moje_videa_data.py. Skript je idempotentní:
nová videa nebo díly série stačí doplnit do dat a spustit znovu.

Použití: python _build_moje_videa.py
"""
import html
import os
import re
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(ROOT, "_editorial"))
import moje_videa_data as D  # noqa: E402

CHANNEL = "https://www.youtube.com/@cestovatel69"
TRAILER = "https://www.youtube.com/watch?v=-mbzxPhjKzA"
CSS_VER = "20261129-moje-videa"

T = {
    "cs": dict(
        prefix="", template="cestovani/italie/videa.html",
        title="Moje videa a dokumenty — Luděk Budinský",
        desc="Všechna celá videa z mého kanálu cestovatel69: dokumentární série Corleone, dokument o Berlíně, cesty po Itálii, Česku a Evropě a prohlídky mých aplikací.",
        crumbs=[("/", "Domů"), ("/o-mne.html", "O mně")], crumbs_label="Drobečková navigace",
        eyebrow="YouTube kanál @cestovatel69", h1="Moje videa a dokumenty",
        lead="Na jednom místě všechna celá videa, která jsem natočil a sestříhal. Komentář je česky, většina videí má titulky. Krátká videa (Shorts) najdeš přímo na kanálu.",
        subscribe="Odebírat kanál ↗", trailer="Upoutávka kanálu (1:15) ↗",
        toc=["Dokumenty", "Itálie", "Česko", "Evropa a svět", "Aplikace a chytrý dům"], toc_label="Obsah stránky",
        doc_eyebrow="Dokumenty",
        corleone_h="Corleone — Krvavá cesta k moci",
        corleone_p="Moje dokumentární série o vzestupu corleonské mafie v devíti dílech. Nové díly přidávám postupně.",
        berlin_h="Berlín: 28 let na hranici svobody",
        berlin_p="Tanky u Checkpoint Charlie a noc, kdy padla zeď. Rozdělený Berlín od roku 1945 do 9. listopadu 1989.",
        italy_h="Itálie", italy_p="Města, krajina, kuchyně a tradice.", italy_link=("/cestovani/italie/videa.html", "Videa z Itálie podle regionů →"),
        cz_h="Česko", cz_p="Mlýny, hory, rozhledny a místa z mého okolí, často z dronu.",
        eu_h="Evropa a svět", eu_p="Cesty, na které jsem jezdil jako řidič autobusu, a místa mimo hlavní trasy.",
        app_h="Aplikace a chytrý dům", app_p="Prohlídky aplikací, které jsem si napsal pro sebe, a mé chytré domácnosti.",
        meta="Český komentář", meta_berlin="Český komentář · anglická zvuková stopa, titulky CZ/EN",
        soon="Připravuje se", play="▶ Přehrát", play_aria="Přehrát",
        story="Přečíst příběh →", sources="Zdroje a licence →", maps="Místa na mapě →", more="Více na webu →", in_cs="",
    ),
    "en": dict(
        prefix="/en", template="en/cestovani/italie/videa.html",
        title="My videos and documentaries — Luděk Budinský",
        desc="All full-length videos from my cestovatel69 channel: the Corleone documentary series, a documentary about Berlin, travels in Italy, Czechia and Europe, and tours of my apps.",
        crumbs=[("/en/", "Home"), ("/en/o-mne.html", "About me")], crumbs_label="Breadcrumbs",
        eyebrow="YouTube channel @cestovatel69", h1="My videos and documentaries",
        lead="All the full-length videos I have filmed and edited, in one place. The commentary is in Czech and most videos have subtitles. Short videos (Shorts) are on the channel itself.",
        subscribe="Subscribe to the channel ↗", trailer="Channel trailer (1:15) ↗",
        toc=["Documentaries", "Italy", "Czechia", "Europe and beyond", "Apps and smart home"], toc_label="On this page",
        doc_eyebrow="Documentaries",
        corleone_h="Corleone — The bloody road to power",
        corleone_p="My nine-part documentary series about the rise of the Corleone Mafia. New episodes are added one by one.",
        berlin_h="Berlin: 28 years on the border of freedom",
        berlin_p="Tanks at Checkpoint Charlie and the night the Wall fell. Divided Berlin from 1945 to 9 November 1989.",
        italy_h="Italy", italy_p="Cities, landscapes, food and traditions.", italy_link=("/en/cestovani/italie/videa.html", "Italy videos by region →"),
        cz_h="Czechia", cz_p="Mills, mountains, lookout towers and places near my home, often filmed from a drone.",
        eu_h="Europe and beyond", eu_p="Trips I made as a bus driver and places off the main routes.",
        app_h="Apps and smart home", app_p="Tours of the apps I wrote for myself and of my smart home.",
        meta="Czech commentary", meta_berlin="Czech commentary · English audio track, CZ/EN subtitles",
        soon="Coming soon", play="▶ Play", play_aria="Play",
        story="Read the story →", sources="Sources and licences →", maps="Places on the map →", more="More on the site →", in_cs=" (in Czech)",
    ),
    "it": dict(
        prefix="/it", template="it/cestovani/italie/videa.html",
        title="I miei video e documentari — Luděk Budinský",
        desc="Tutti i video completi del mio canale cestovatel69: la serie documentaria su Corleone, un documentario su Berlino, viaggi in Italia, Cechia ed Europa e i tour delle mie app.",
        crumbs=[("/it/", "Home"), ("/it/o-mne.html", "Chi sono")], crumbs_label="Percorso",
        eyebrow="Canale YouTube @cestovatel69", h1="I miei video e documentari",
        lead="Tutti i video completi che ho girato e montato, in un unico posto. Il commento è in ceco e la maggior parte dei video ha i sottotitoli. I video brevi (Shorts) sono direttamente sul canale.",
        subscribe="Iscriviti al canale ↗", trailer="Trailer del canale (1:15) ↗",
        toc=["Documentari", "Italia", "Cechia", "Europa e mondo", "App e casa intelligente"], toc_label="In questa pagina",
        doc_eyebrow="Documentari",
        corleone_h="Corleone — La strada di sangue verso il potere",
        corleone_p="La mia serie documentaria in nove episodi sull’ascesa della mafia di Corleone. I nuovi episodi arrivano uno alla volta.",
        berlin_h="Berlino: 28 anni sul confine della libertà",
        berlin_p="I carri armati al Checkpoint Charlie e la notte in cui cadde il Muro. Berlino divisa dal 1945 al 9 novembre 1989.",
        italy_h="Italia", italy_p="Città, paesaggi, cucina e tradizioni.", italy_link=("/it/cestovani/italie/videa.html", "Video dall’Italia per regione →"),
        cz_h="Cechia", cz_p="Mulini, montagne, torri panoramiche e luoghi vicino a casa, spesso ripresi dal drone.",
        eu_h="Europa e mondo", eu_p="Viaggi fatti come autista di autobus e luoghi fuori dai percorsi principali.",
        app_h="App e casa intelligente", app_p="Tour delle app che ho scritto per me e della mia casa intelligente.",
        meta="Commento in ceco", meta_berlin="Commento in ceco · traccia audio inglese, sottotitoli CZ/EN",
        soon="In preparazione", play="▶ Riproduci", play_aria="Riproduci",
        story="Leggi la storia →", sources="Fonti e licenze →", maps="Luoghi sulla mappa →", more="Di più sul sito →", in_cs=" (in ceco)",
    ),
}
IDX = {"cs": 3, "en": 4, "it": 5}
SECTIONS = ["dokumenty", "italie", "cesko", "evropa", "aplikace"]
E = html.escape


def dur(sec):
    return "%d:%02d" % divmod(sec, 60) if sec < 3600 else "%d:%02d:%02d" % (sec // 3600, sec % 3600 // 60, sec % 60)


def local_exists(path):
    p = os.path.join(ROOT, path.lstrip("/"))
    return os.path.isfile(os.path.join(p, "index.html")) if path.endswith("/") else os.path.isfile(p)


def link_for(lang, path):
    """Odkaz na jazykovou verzi stránky, pokud existuje, jinak na českou s poznámkou."""
    t = T[lang]
    if path.startswith("/blog/"):
        label = t["story"]
    elif "-mapy" in path:
        label = t["maps"]
    elif path.startswith("/zdroje/"):
        label = t["sources"]
    else:
        label = t["more"]
    if lang != "cs" and local_exists(t["prefix"] + path):
        return t["prefix"] + path, label
    return path, (label.replace(" →", t["in_cs"] + " →") if lang != "cs" else label)


def card(lang, item, meta=None):
    t = T[lang]
    vid, sec, path, title = item[0], item[1], item[2], item[IDX[lang]]
    if vid is None:  # díl série, který ještě nevyšel
        return ('<article class="video-card is-soon" aria-disabled="true">\n'
                '<div aria-hidden="true" class="thumb">%s</div>\n'
                '<div class="body"><h4>%s</h4><p>%s</p></div>\n</article>\n') % (E(title.split(":")[0]), E(title), E(t["soon"]))
    actions = ('<button aria-label="%s: %s" class="btn-mini btn-play" type="button">%s</button>'
               '<a class="btn-mini secondary" href="https://www.youtube.com/watch?v=%s" rel="noopener" target="_blank">YouTube ↗</a>') % (
        t["play_aria"], E(title), t["play"], vid)
    if path:
        href, label = link_for(lang, path)
        actions += ' <a class="btn-mini secondary" href="%s">%s</a>' % (href, E(label))
    return ('<article class="video-card" data-description="" data-title="%s" data-video-id="%s" id="film-%s">\n'
            '<div aria-hidden="true" class="thumb" style="background-image:url(\'https://img.youtube.com/vi/%s/hqdefault.jpg\')"></div>\n'
            '<div class="body"><h4>%s</h4><p>%s · %s</p>\n'
            '<div class="actions">%s</div>\n</div>\n</article>\n') % (
        E(title), vid, vid, vid, E(title), E(meta or t["meta"]), dur(sec), actions)


def grid(lang, items, meta=None):
    return '<div class="video-grid">\n' + "".join(card(lang, i, meta) for i in items) + "</div>\n"


def region(sid, eyebrow, heading, text, body, extra=""):
    return ('<div class="video-region" id="%s">%s<h2>%s</h2><p>%s%s</p>\n%s</div>\n') % (
        sid, ('<p class="eyebrow">%s</p>' % E(eyebrow)) if eyebrow else "", E(heading), E(text), extra, body)


def build_main(lang):
    t = T[lang]
    first = D.CORLEONE[0]
    crumbs = "".join('<a href="%s">%s</a>' % (h, E(l)) for h, l in t["crumbs"])
    toc = "".join('<a class="btn-mini secondary" href="#%s">%s ↓</a>' % (s, E(l)) for s, l in zip(SECTIONS, t["toc"]))
    ilink = ' <a href="%s">%s</a>' % (t["italy_link"][0], E(t["italy_link"][1]))
    parts = [
        '<main id="main"><nav aria-label="%s" class="interests-breadcrumbs videos-breadcrumbs">%s</nav>\n' % (E(t["crumbs_label"]), crumbs),
        '<section class="youtube-section" data-channel-id="@cestovatel69" id="youtube">\n',
        '<div class="section-header"><p class="eyebrow">%s</p><h1>%s</h1><p>%s</p></div>\n' % (E(t["eyebrow"]), E(t["h1"]), E(t["lead"])),
        '<p class="videos-actions"><a class="btn-mini" href="%s?sub_confirmation=1" rel="noopener" target="_blank">%s</a> '
        '<a class="btn-mini secondary" href="%s" rel="noopener" target="_blank">%s</a></p>\n' % (CHANNEL, E(t["subscribe"]), TRAILER, E(t["trailer"])),
        '<nav aria-label="%s" class="videos-toc">%s</nav>\n' % (E(t["toc_label"]), toc),
        '<div class="featured-video" data-description="" data-title="%s" data-video-id="%s">\n'
        '<button aria-label="%s: %s" class="thumb-cover" style="background-image:url(\'https://img.youtube.com/vi/%s/maxresdefault.jpg\')" type="button"></button>\n</div>\n' % (
            E(first[IDX[lang]]), first[0], t["play_aria"], E(first[IDX[lang]]), first[0]),
        region("dokumenty", t["doc_eyebrow"], t["corleone_h"], t["corleone_p"], grid(lang, D.CORLEONE)),
        region("berlin", t["doc_eyebrow"], t["berlin_h"], t["berlin_p"], grid(lang, [D.BERLIN], t["meta_berlin"])),
        region("italie", "", t["italy_h"], t["italy_p"], grid(lang, D.ITALIE), ilink),
        region("cesko", "", t["cz_h"], t["cz_p"], grid(lang, D.CESKO)),
        region("evropa", "", t["eu_h"], t["eu_p"], grid(lang, D.EVROPA)),
        region("aplikace", "", t["app_h"], t["app_p"], grid(lang, D.APLIKACE)),
        "</section>\n</main>",
    ]
    return "".join(parts)


def build(lang):
    t = T[lang]
    src = open(os.path.join(ROOT, t["template"]), encoding="utf-8", newline="").read()
    nl = "\r\n" if "\r\n" in src else "\n"
    s = src.replace("\r\n", "\n")
    page = t["prefix"] + "/videa/"
    url = "https://cestovatel69.cz" + page
    s = re.sub(r"<title>.*?</title>", lambda m: "<title>%s</title>" % E(t["title"], quote=False), s, count=1, flags=re.S)
    s = re.sub(r'<meta content="[^"]*" name="description"/>', lambda m: '<meta content="%s" name="description"/>' % E(t["desc"]), s, count=1)
    s = re.sub(r'<meta content="[^"]*" property="og:title"/>', lambda m: '<meta content="%s" property="og:title"/>' % E(t["title"]), s, count=1)
    s = re.sub(r'<meta content="[^"]*" property="og:description"/>', lambda m: '<meta content="%s" property="og:description"/>' % E(t["desc"]), s, count=1)
    s = re.sub(r'<meta content="[^"]*" property="og:url"/>', lambda m: '<meta content="%s" property="og:url"/>' % url, s, count=1)
    alt = ('<link href="%s" rel="canonical"/><link href="https://cestovatel69.cz/videa/" hreflang="cs" rel="alternate"/>'
           '<link href="https://cestovatel69.cz/en/videa/" hreflang="en" rel="alternate"/>'
           '<link href="https://cestovatel69.cz/it/videa/" hreflang="it" rel="alternate"/>'
           '<link href="https://cestovatel69.cz/videa/" hreflang="x-default" rel="alternate"/>') % url
    s = re.sub(r'<link href="[^"]*" rel="canonical"/>(?:<link href="[^"]*" hreflang="[^"]*" rel="alternate"/>)+', lambda m: alt, s, count=1)
    s = re.sub(r'<link href="/assets/css/pocasi\.css[^"]*" rel="stylesheet"/>\n?', "", s)
    s = re.sub(r'(/assets/css/travel-gallery\.css)\?v=[^"]*', r"\1?v=" + CSS_VER, s)
    s = re.sub(r'<script src="/assets/js/italia-pocasi\.js[^"]*"></script>\n?', "", s)
    s = re.sub(r"<!-- Lightbox:.*?-->\n?", "", s)
    s = s.replace('class="theme-italy journey-page travel-album video-archive', 'class="theme-home journey-page travel-album video-archive my-videos')
    # přepínač jazyků
    for lg, pre in (("cs", ""), ("en", "/en"), ("it", "/it")):
        s = s.replace('href="%s/cestovani/italie/videa.html" hreflang="%s"' % (pre, lg), 'href="%s/videa/" hreflang="%s"' % (pre, lg))
    s = re.sub(r'<main id="main">.*?</main>', lambda m: build_main(lang), s, count=1, flags=re.S)
    assert "cestovani/italie/videa.html\" hreflang" not in s, "přepínač jazyků nepřepsán"
    out = os.path.join(ROOT, page.lstrip("/"), "index.html")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, "w", encoding="utf-8", newline="").write(s.replace("\n", nl))
    print("ok", out)


if __name__ == "__main__":
    for lang in T:
        build(lang)
