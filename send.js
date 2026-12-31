// Talks to our own server: sends what a visitor chose to send, fetches skills the team has added, and switches test mode on.
self.SEND=(()=>{
  const base=(self.AI_SERVER||'').replace(/\/+$/,''),store=(k,v)=>{try{return v===undefined?localStorage.getItem(k):v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{return null}};
  const post=(p,b)=>base?fetch(base+p,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b),keepalive:true}).then(r=>r.ok).catch(()=>false):Promise.resolve(false);
  // a random number for this device, so "Delete my account" can also delete what this device sent us
  const device=()=>{let d=store('peripatos.device');if(!d){d=[...crypto.getRandomValues(new Uint8Array(18))].map(x=>x.toString(36)).join('');store('peripatos.device',d)}return d};
  const S={on:!!base,person:p=>post('/api/person',{country:self.__c?.home?.name||'',...p,device:device()}),skill:(name,place,asked)=>post('/api/skill',{name,place:place||'',asked:!!asked}),count:(skill,place,ai)=>post('/api/count',{skill,place,ai:!!ai}),// is this one of the team's emails? Then the login goes to the desk, and its password, instead
    door:e=>base?fetch(base+'/api/door',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:e}),signal:AbortSignal.timeout?.(4000)}).then(r=>r.ok?r.json():{}).then(r=>r.team===true).catch(()=>false):Promise.resolve(false),desk:base+'/admin',
    gate:()=>base?fetch(base+'/api/google').then(r=>r.ok?r.json():{}).catch(()=>({})):Promise.resolve({}),key:v=>v===undefined?store('peripatos.key')||'':store('peripatos.key',v||null),
    google:(credential,title)=>fetch(base+'/api/google',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({credential,title,country:self.__c?.home?.name||'',device:device()})}).then(r=>r.json()).then(g=>{if(g.key)store('peripatos.key',g.key);return g.error&&g.error!=='closed'?null:g}).catch(()=>null),forget:()=>store('peripatos.device')?post('/api/forget',{device:device()}).then(ok=>{if(ok)store('peripatos.device',null);return ok}):Promise.resolve(true),reach:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)||/^[+\d][\d ()-]*$/.test(v)&&v.replace(/\D/g,'').length>=7};
  // test mode: only on the server's own address, and only while the team is logged in at /admin
  if(base&&store('peripatos.test')==='1'&&location.origin===new URL(base).origin){self.TESTING=true;
    const p=document.createElement('a');p.id='testing';p.href='/admin';p.textContent='Test mode. Back to the desk';document.body.append(p);
    fetch('/api/admin/me').then(r=>r.json()).then(m=>{if(!m.team){self.TESTING=false;store('peripatos.test',null);p.remove()}}).catch(()=>{})}
  if(base)addEventListener('load',()=>setTimeout(()=>fetch(base+'/api/skills').then(r=>r.ok?r.json():null).then(l=>{if(!Array.isArray(l))return;store('peripatos.extra',JSON.stringify(l));self.ADDSKILLS?.(l)}).catch(()=>{}),1200));
  return S})();
