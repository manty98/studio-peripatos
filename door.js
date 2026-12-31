// While the site is for testers only, a visitor meets this door first. The server decides who is let in.
// The switch is at the desk: Settings, Who can use it. Each entry starts a fresh page, so the site never lays itself out while hidden.
(async()=>{
  const h=document.documentElement,$=i=>document.getElementById(i),box=$('gate'),ls=(k,v)=>{try{return v===undefined?localStorage.getItem(k):v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{return null}},shut=()=>h.classList.contains('shut');
  const open=v=>{ls('peripatos.in',v);if(!shut())return;if(ls('peripatos.in')===v)location.reload();else{h.classList.remove('shut');dispatchEvent(new Event('resize'))}};
  if(!SEND.on)return open('open');
  let g=await SEND.gate();
  // no answer from the server: whoever is outside stays outside, and we keep trying
  if(g.closed===undefined){if(!shut())return;const w=$('gwait');for(let n=0;g.closed===undefined;n++){w.textContent=n?'We cannot reach our server right now. Leave this open and it will try again by itself.':'One moment.';await new Promise(r=>setTimeout(r,n?8000:1500));g=await SEND.gate()}}
  if(!g.door)return open('open'); // the team has opened the site
  if(self.TESTING&&await fetch('/api/admin/me').then(r=>r.json()).then(m=>m.team,()=>false))return open('pass');
  const ok=await SEND.enter();if(ok)return open('pass');
  if(!shut()){if(ok===null)return;ls('peripatos.in',null);SEND.key('');location.reload();return}
  // the door itself
  const say=t=>$('ge').textContent=t,done=to=>{$('gask').hidden=true;$('gh').textContent='You have asked.';$('gp').textContent=`We will write to ${to} when you can come in. Then come back here and log in with Google.`;$('gh').focus()};
  $('gask').hidden=false;$('gwait').hidden=true;
  $('gf').onsubmit=async e=>{e.preventDefault();const n=$('gn').value.trim(),m=$('gm').value.trim(),b=$('gs');say('');if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)){say('That email looks incomplete. Check it once more.');$('gm').focus();return}b.disabled=true;b.textContent='Asking';if(await SEND.door(m)){location.href=SEND.desk+'#'+encodeURIComponent(m);return}const sent=await SEND.person({kind:'tester',name:n,contact:m,title:''});b.disabled=false;b.textContent='Ask for access';sent?done(m):say('That did not go through. Try again in a minute.')};
  $('gm').oninput=()=>say('');
  if(!g.id)return;
  try{if(!self.google?.accounts)await new Promise((y,n)=>{const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=y;s.onerror=n;document.head.append(s)});
    google.accounts.id.initialize({client_id:g.id,callback:async r=>{say('');const a=await SEND.google(r.credential,'');if(!a){say('Google login did not work. Try again.');return}
      if(a.error==='closed'){if(await SEND.person({kind:'tester',name:a.name,contact:a.email,title:''}))done(a.email);else say('That did not go through. Try again in a minute.');return}
      if(a.team){ls('peripatos.in','pass');location.href=SEND.desk;return}
      if(!a.key){say('Please use a Gmail address, or a work email run by Google.');return}
      ls('peripatos.new',JSON.stringify({name:a.name,email:a.email}));open('pass')}});
    $('gg').hidden=$('gnote').hidden=false;google.accounts.id.renderButton($('gg'),{theme:'outline',size:'large',shape:'pill',text:'signin_with',width:Math.min(400,$('gg').clientWidth||320)})}catch{}
})();
