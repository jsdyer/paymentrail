import {el,make,select,start,failed,exportCSV} from './common.mjs';
import {role,filter,changes} from './model.mjs';
start((d,previous,link,params,edition)=>{
 let current=params.get('id')||'706';
 const roles=[...new Set(d.rows.map(x=>role(x.role)[0]))];
 select('filter',[['','All roles'],...roles.map(x=>[x,x])],'');el('query').value='';
 const diff=previous?changes(d.rows,previous.rows):[];
 el('delta').textContent=previous?diff.length+' directory changes':'First saved directory';
 el('differences').replaceChildren(...(diff.length?diff:['Saved '+edition.captured.slice(0,10)+' · '+d.rows.length+' participants. Future captures retain changes to names, roles and participation.']).map(s=>make('p',s)));
 el('official').href=d.directory;
 function show(r){
  current=r.id;link({id:r.id});
  for(const b of el('roster').children)b.setAttribute('aria-pressed',String(b.dataset.id===current));
  el('category').textContent=r.kind;el('institution').textContent=r.name;el('number').textContent=r.id;
  [el('role').textContent,el('meaning').textContent]=role(r.role);
  const target=el('products');target.replaceChildren();
  const notes=d.productNotes.filter(x=>x.id===r.id);
  if(!notes.length)target.append(make('p','No product-specific confirmation in this edition. Sending and receiving remain unverified for personal and business accounts.','muted'));
  for(const x of notes){
   const panels=make('div',null,'doors');
   for(const [title,v] of [['Send',x.send],['Receive',x.receive]]){const cell=make('div',null,v==='Unavailable'?'block':'');cell.append(make('small',title),make('b',v));panels.append(cell)}
   const a=make('a',x.scope+' · provider note, '+x.date);a.href=x.url;target.append(panels,a)
  }
 }
 function draw(){
  const result=filter(d,el('query').value,el('filter').value);
  el('count').textContent=result.length+' of '+d.rows.length+' participants';
  el('roster').replaceChildren();el('panel').hidden=!result.length;
  if(!result.length){el('roster').append(make('p','No match in this edition. Try the institution’s legal name or clear the filter. Absence here does not establish customer access.'));link({});return}
  for(const r of result){const b=make('button');b.append(make('span',r.id),document.createTextNode(r.name));b.dataset.id=r.id;b.onclick=()=>show(r);el('roster').append(b)}
  show(result.find(r=>r.id===current)||result[0]);const list=el('roster');list.scrollTop+=list.querySelector('[aria-pressed=true]').getBoundingClientRect().top-list.getBoundingClientRect().top-list.clientHeight/2
 }
 el('query').oninput=draw;el('filter').onchange=draw;el('clear').onclick=()=>{el('query').value='';el('filter').value='';draw()};
 el('csv').onclick=()=>exportCSV('payment-rail-'+edition.edition,[['Capture UTC','Institution number','Institution','Class','Settlement','Evidence','Source'],...filter(d,el('query').value,el('filter').value).map(r=>[edition.captured,r.id,r.name,r.kind,r.role,d.productNotes.filter(n=>n.id===r.id).map(n=>[n.scope,n.date,'Send '+n.send,'Receive '+n.receive,n.url].join(' / ')).join(' | '),d.directory])]);
 draw()
}).catch(failed);
