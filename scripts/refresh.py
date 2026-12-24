from history import document,table,save,read,CONFIG,previous,OUT
import re,datetime,json
def parse(raw):
    soup=document(raw)
    if 'Real-Time Rail (RTR) system participants' not in soup.get_text(' ',strip=True) or soup.select_one('.pager__item--next'): raise ValueError('Check directory scope or pagination')
    tables=[table(t) for t in soup.select('table')]
    matched=[rows for rows in tables if rows and rows[0][:4]==['Institution number','Institution name','Class','Settlement participation']]
    if len(matched)!=1: raise ValueError('Directory format changed')
    items={}
    for row in matched[0][1:]:
        if len(row)!=len(matched[0][0]) or not all(row[:4]) or not re.fullmatch('[0-9]{3}',row[0]) or row[0] in items or 'Settlement' not in row[3]: raise ValueError('Bad participant record')
        items[row[0]]=dict(id=row[0],name=row[1],kind=row[2],role=row[3])
    if not items:raise ValueError('Empty directory')
    return sorted(items.values(),key=lambda x:x['id'])
def collect():
    old=previous()
    rows=parse(read(CONFIG['directory']))
    if len(rows)<len(old.get('rows',[]))*0.75:raise ValueError('Review substantial removals before publishing')
    for note in CONFIG['productNotes']:
        datetime.date.fromisoformat(note['date'])
        if not note['url'].startswith('https://') or not note['scope']:raise ValueError('Check evidence')
    body=dict(rows=rows,**CONFIG)
    observed=datetime.datetime.now(datetime.timezone.utc).date().isoformat()
    save(body,len(rows),observed if body!=old else json.loads((OUT/'index.json').read_text())['latest'])
if __name__=='__main__':collect()
