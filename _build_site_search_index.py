"""Build the public, offline-searchable snapshot from sitemap entries.

This deliberately indexes public main content only, never worktrees, drafts,
the chatbot, or demo data. Rebuild after editing content and commit the result.
"""
from pathlib import Path
from bs4 import BeautifulSoup
from urllib.parse import urlsplit, unquote
import json, re, subprocess, sys, xml.etree.ElementTree as ET
from _build_blog import SERIES, SERIES_PATH

ROOT=Path(__file__).resolve().parent
TRANSLATION_FILE=ROOT/'_editorial/translations.json'
if not TRANSLATION_FILE.exists():TRANSLATION_FILE=ROOT.parent/'reports/editorial-migration-20261117/translations.json'
translations=json.loads(TRANSLATION_FILE.read_text(encoding='utf8')) if TRANSLATION_FILE.exists() else {}
def translated(text,lang):
 return translations.get(lang,{}).get(re.sub(r'\s+',' ',text).strip(),text)
records=[]
for node in ET.parse(ROOT/'sitemap.xml').iter():
 if not node.tag.endswith('loc') or not node.text: continue
 url=urlsplit(node.text); path=unquote(url.path).lstrip('/'); file=ROOT/path
 if file.is_dir():file=file/'index.html'
 if not file.is_file() or file.suffix.lower()!='.html' or '/demo/' in url.path:continue
 soup=BeautifulSoup(file.read_text(encoding='utf8',errors='replace'),'html.parser')
 if soup.select_one('meta[name=robots][content*=noindex]') or not soup.main:continue
 lang=(soup.html.get('lang','cs') if soup.html else 'cs').split('-')[0]
 if lang not in ('cs','en','it'):continue
 main=soup.main
 # Recommendation cards are navigation, not the article's own searchable content.
 for tag in main.select('script,style,nav,footer,iframe,svg,template,[aria-hidden=true],.blog-card,.blog-related,.blog-videos,.blog-home,.gems-projects,.gems-hub'):tag.decompose()
 title=(main.find('h1') or soup.title)
 title=title.get_text(' ',strip=True) if title else path
 current={'title':title,'section':'','url':url.path,'lang':lang,'text':''}
 def save():
  text=re.sub(r'\s+',' ',current['text']).strip()
  # A photo album can consist of a place heading and photographs. Its name is
  # searchable even when there is no long paragraph beneath that heading.
  if len(text)<24 and len(current['section'])>=3:text=current['section']+(' — '+text if text else '')
  if len(text)>=3:
   for offset in range(0,len(text),1000):
    chunk=text[offset:offset+1200].strip()
    if len(chunk)>=3:records.append({**current,'text':chunk})
 for tag in main.find_all(['h1','h2','h3','h4','p','li','figcaption','img']):
  if tag.find_parent(['p','li','figcaption']):continue
  if tag.name=='h4' and not tag.find_parent('article',id=re.compile(r'^film-')):continue
  if tag.name in ('h1','h2','h3','h4'):
   save(); section=tag.get_text(' ',strip=True)
   anchor=tag.get('id') or next((x.get('id') for x in tag.parents if x is not main and x.name in ('section','article') and x.get('id')),None)
   current={'title':title,'section':section,'url':url.path+('#'+anchor if anchor else ''),'lang':lang,'text':''}
  elif tag.name=='img':
   alt=tag.get('alt','').strip()
   if alt and not re.match(r'^(?:IMG_|DSC_|\d{8}_)',alt):current['text']+=' '+alt
  else:current['text']+=' '+tag.get_text(' ',strip=True)
 save()

# Enrich article records from the same catalogue that builds the blog and series.
posts=json.loads((ROOT/'_data/blog/posts.json').read_text(encoding='utf8'))
by_url={'/blog/'+p['slug']+'/':p for p in posts}
series_aliases={'Skryté klenoty':'Hidden Gems Tesori nascosti', 'Místa jako z pohádky':'Places Like a Fairytale Luoghi da fiaba', 'Cesty s příběhem':'Journeys with a Story Viaggi con una storia'}
for record in records:
 post=by_url.get(re.sub(r'^/(?:en|it)/','/',record['url'].split('#')[0]))
 if post:
  record['kind']='article'
  record['keywords']='Blog z cest Příběhy z cest travel blog blog di viaggio '+post['series']+' '+series_aliases.get(post['series'],'')+' '+post['video_title']
records.append({'title':'Blog z cest — Příběhy z cest','section':'','url':'/blog/','lang':'cs','kind':'collection','keywords':'travel blog blog di viaggio','text':'Články s videi, mapami a tipy na cestu. '+', '.join(s['title'] for s in SERIES)})
series_titles = {}
for language, prefix in (('cs', ''), ('en', 'en/'), ('it', 'it/')):
    hub_file = ROOT / prefix / SERIES_PATH.strip('/') / 'index.html'
    hub = BeautifulSoup(hub_file.read_text(encoding='utf8'), 'html.parser')
    series_titles[language] = {
        s['id']: [heading.get_text(' ', strip=True)
                  for heading in hub.select(f'section#{s["id"]} article.blog-card h3')]
        for s in SERIES
    }

for series in SERIES:
 episodes=series_titles['cs'][series['id']]
 n=len(episodes)
 unit='díl' if n==1 else 'díly' if 2<=n<=4 else 'dílů'
 records.append({'title':series['title'],'section':'Cestovatelské série','url':SERIES_PATH+'#'+series['id'],'lang':'cs','kind':'collection','keywords':series_aliases[series['title']],'text':series['description']+f' {n} {unit}: '+'; '.join(episodes)})
for language in ('en','it'):
 for record in list(records):
  if record.get('lang')!='cs' or record.get('kind')!='collection':continue
  if record['url']=='/blog/':
   title={'en':'Travel blog — Stories from the road','it':'Blog di viaggio — Racconti di viaggio'}[language]
   body={'en':'Travel articles with videos, maps and practical notes. ','it':'Articoli di viaggio con video, mappe e consigli pratici. '}[language]+', '.join(translated(s['title'],language) for s in SERIES)
  else:
   series=next(s for s in SERIES if record['url'].endswith('#'+s['id']))
   episodes=series_titles[language][series['id']]
   title=translated(series['title'],language)
   unit=('episode' if len(episodes)==1 else 'episodes') if language=='en' else ('episodio' if len(episodes)==1 else 'episodi')
   body=translated(series['description'],language)+f' {len(episodes)} {unit}: '+'; '.join(episodes)
  records.append({**record,'title':title,'section':'Travel series' if language=='en' else 'Serie di viaggio','url':'/'+language+record['url'],'lang':language,'text':body})

# Dynamic food content is explicitly public, reviewed structured data.
for filename,fields,label in [('italian-recipes.json',('title','region','city','ingredients','regionalNote'),'Recept'),('pasta-types.json',('name','type','region','bestWith','exampleDish'),'Druh těstovin'),('italian-food-rules.json',('title','category','text'),'Italská kuchyně')]:
 path=ROOT/'cestovani/italie/assets/data'/filename
 if not path.exists():continue
 for item in json.loads(path.read_text(encoding='utf-8-sig')):
  if item.get('status') not in (None,'OVĚŘENO'):continue
  vals=[]
  for key in fields:
   v=item.get(key)
   if isinstance(v,list):v=', '.join(str(x) for x in v if isinstance(x,str))
   if isinstance(v,str) and v.strip():vals.append(v.strip())
  if vals:
   records.append({'title':label+' – '+vals[0],'section':'','url':'/cestovani/italie/kuchyne.html','lang':'cs','text':'; '.join(vals)})
   for language in ('en','it'):
    local=[]
    for key in fields:
     value=item.get(key)
     if isinstance(value,list):value=', '.join(translated(x,language) for x in value if isinstance(x,str))
     elif isinstance(value,str):value=translated(value,language)
     if isinstance(value,str) and value.strip():local.append(value.strip())
    labels={'en':{'Recept':'Recipe','Druh těstovin':'Pasta shape','Italská kuchyně':'Italian food'},'it':{'Recept':'Ricetta','Druh těstovin':'Formato di pasta','Italská kuchyně':'Cucina italiana'}}
    records.append({'title':labels[language][label]+' – '+local[0],'section':'','url':'/'+language+'/cestovani/italie/kuchyne.html','lang':language,'text':'; '.join(local)})

# Webcams and language lessons are rendered by JavaScript on public pages.
cameras=(ROOT/'assets/js/italia-pocasi.js').read_text(encoding='utf8')
for block in ('CAMS','MORE'):
 section=re.search(r'var '+block+r' = \[(.*?)\];',cameras,re.S)
 if not section:continue
 for line in section.group(1).splitlines():
  if '{' not in line:continue
  names=re.findall(r"(?:n:\s*(?:L\()?|d:\s*(?:L\()?|t:\s*L\()'([^']+)'",line)
  city=re.search(r"c:\s*'([^']+)'",line)
  if city:names.insert(0,{'roma':'Řím Vatikán','milano':'Milán','napoli':'Neapol','firenze':'Florencie','venezia':'Benátky','cinque':'Cinque Terre'}.get(city.group(1),city.group(1)))
  if names:records.append({'title':'Itálie – počasí a webkamery','section':'','url':'/cestovani/italie/pocasi-webkamery.html#webkamery','lang':'cs','text':'Webkamera '+ ' — '.join(names)})
try:
 raw=subprocess.run(['node','-e',"process.stdout.write(JSON.stringify(require('./assets/js/italian-data.js').lessons))"],cwd=ROOT,capture_output=True,check=True,timeout=15).stdout
 for lesson in json.loads(raw.decode('utf8')):
  for language in ('cs','en','it'):
   title=lesson.get('title',{}).get(language) or lesson.get('title',{}).get('cs','Italština')
   words=[]
   for word in lesson.get('words',[]):
    italian=word.get('italian','');meaning=word.get('meaning',{}).get(language,'')
    if italian and meaning:words.append(italian+' – '+meaning)
   if words:records.append({'title':title,'section':'','url':('/' if language=='cs' else '/'+language+'/')+'cestovani/italie/italstina/','lang':language,'text':' · '.join(words)})
except (OSError,subprocess.SubprocessError,ValueError,TypeError):
 print('Warning: language lesson data could not be indexed.')

COOKBOOK = '/cestovani/italie/kucharka/'
cookbook_root = ROOT / COOKBOOK.lstrip('/')
cookbook_html = BeautifulSoup((cookbook_root / 'index.html').read_text(encoding='utf8'), 'html.parser')
recipe_scripts = [
    tag['src'].split('?')[0] for tag in cookbook_html.select('script[src^="./recepty/"]')
]
cookbook_loader = """
global.window = global;
require('./obsah.js');
for (const script of process.argv.slice(1)) require(script);
const {recipes, recipeAliases, regions} = cookbook;
const regionNames = Object.fromEntries(regions.map(region => [region.id, region.it]));
process.stdout.write(JSON.stringify(recipes.map(({id, cs, it, intro, regions}) => ({
  id, cs, it, intro, aliases: recipeAliases[id] || [], regions: regions.map(key => regionNames[key] || key)
}))));
"""
raw = subprocess.run(
    ['node', '-e', cookbook_loader, *recipe_scripts], cwd=cookbook_root,
    capture_output=True, check=True, timeout=30
).stdout
recipes = json.loads(raw)
if not recipes or len({recipe['id'] for recipe in recipes}) != len(recipes):
    raise SystemExit('Cookbook search requires unique recipe IDs.')

for recipe in recipes:
    for language, section, description in (
        ('cs', 'Interaktivní kuchařka', ' — '.join(
            part for part in (recipe['cs'] if recipe['cs'] != recipe['it'] else '', recipe['intro']) if part
        )),
        ('en', 'Interactive cookbook', 'Ingredients and step-by-step instructions are in Czech.'),
        ('it', 'Ricettario interattivo', 'Ingredienti e preparazione passo per passo in ceco.'),
    ):
        records.append({
            'title': recipe['it'],
            'section': section,
            'url': COOKBOOK + '#recept/' + recipe['id'],
            'lang': language,
            'targetLang': 'cs',
            'kind': 'recipe',
            'keywords': ' '.join([recipe['it'], recipe['cs'], *recipe['aliases'], *recipe['regions']]),
            'text': description,
        })

out = ROOT / 'assets/data/site-search-index.json'
out.parent.mkdir(parents=True, exist_ok=True)

def write_index(path, data):
    serialized = json.dumps(data, ensure_ascii=False, separators=(',', ':'))
    if '--check' in sys.argv:
        if not path.exists() or path.read_text(encoding='utf8') != serialized:
            raise SystemExit(f'Search index is stale: {path.name}. Run python _build_site_search_index.py')
    else:
        path.write_text(serialized, encoding='utf8')

write_index(out, {'documents': records})
fields = ('url', 'title', 'section', 'text', 'kind', 'keywords', 'targetLang')
for language in ('cs', 'en', 'it'):
    # Keep one full-text file per language. Rows omit repeated JSON keys and language tags.
    rows = [[record.get(field, '') for field in fields] for record in records if record['lang'] == language]
    write_index(out.with_name(f'site-search-{language}.json'), rows)
assert any('pienza' in x['text'].lower() for x in records)
print(f'{len(records)} search sections; {out.stat().st_size:,} bytes')
