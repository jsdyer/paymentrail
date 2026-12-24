export function role(s){
 if(s.includes('Settlement-Only'))return ['Settlement only','This participant settles obligations as an agent. The listing alone does not confirm a retail transfer service.'];
 if(s.includes('Indirect'))return ['Indirect','A settlement agent handles settlement for this participant.'];
 if(s.includes('Settlement Agent'))return ['Direct + agent','This participant settles its own payments and can settle for other participants.'];
 if(s==='Direct Settlement Participant')return ['Direct','This participant clears and settles its own payments directly.'];
 return [s,'Refer to the directory for this role.']
}
export function filter(data,q,kind){return data.rows.filter(r=>(!kind||kind===role(r.role)[0])&&[r.id,r.name,r.kind,...(data.aliases[r.id]||[])].join(' ').toLowerCase().includes(q.trim().toLowerCase()))}
export function changes(a,b){
 const events=[];
 for(const r of a){const x=b.find(o=>o.id===r.id);if(!x)events.push('First seen · '+r.name);else if(x.role!==r.role||x.name!==r.name||x.kind!==r.kind)events.push([r.id,x.name+' ('+x.role+') → '+r.name+' ('+r.role+')'].join(' · '))}
 for(const x of b)if(!a.some(o=>o.id===x.id))events.push('No longer listed · '+x.name);
 return events
}
