{
  const $=i=>document.getElementById(i),all=s=>[...document.querySelectorAll(s)];
  // Photos: add file names here. hero replaces the drawn scene, shots fill the gallery on that page.
  const PHOTOS={/* 'muay-thai':{hero:'ring.jpg',shots:[['pads.jpg','Pad work at the gym']]} */};
  for(const [k,v] of Object.entries(PHOTOS)){const p=document.querySelector(`[data-page="${k}"]`),h=p.querySelector('[data-hero]'),s=p.querySelector('[data-shots]');if(v.hero&&h)h.src=v.hero;if(v.shots?.length&&s){s.hidden=false;v.shots.forEach(([f,t])=>{const i=new Image;i.src=f;i.alt=t;i.loading='lazy';s.append(i)})}}
  const menu=o=>{document.body.classList.toggle('open',o);$('mb').setAttribute('aria-expanded',o);$('mb').textContent=o?'Close':'Menu'};
  $('mb').addEventListener('click',()=>menu(!document.body.classList.contains('open')));
  addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});all('.bar a').forEach(a=>a.addEventListener('click',()=>menu(false)));
  const pages=all('[data-page]'),skill={'muay-thai':'Muay Thai',cooking:'Cooking',wine:'Wine making'};
  let last='';
  const show=first=>{if(!first&&document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches){document.startViewTransition(()=>go(false))}else go(first)};
  const go=first=>{
    const [h,sub]=location.hash.slice(1).split('/'),ch=sub&&CH[h]?.[sub],kc=!sub&&CATS[h],fk=!sub&&self.FEAT[h],p=ch?pages.find(x=>x.dataset.page==='chapter'):kc?pages.find(x=>x.dataset.page==='cat'):fk?pages.find(x=>x.dataset.page==='feat'):pages.find(x=>x.dataset.page===h&&!/^(chapter|cat|feat)$/.test(h))||pages[0],n=ch||kc||fk?h:p.dataset.page;if(ch)openChapter(h,sub);if(kc)openCat(h);if(fk&&self.TELL)openFeat(h);META(n,ch);
    pages.forEach(x=>x.hidden=x!==p);document.body.dataset.at=n==='plan'&&self.planAt||n==='home'&&self.homeAt?.()||n;menu(false);
    const top=skill[n]||CATS[n]||self.FEAT[n]?'trips':n;
    all('.bar li a').forEach(a=>a.getAttribute('href')==='#'+top?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
    last=n;
    if(!first){scrollTo(0,0);p.querySelector('h1').focus({preventScroll:true})}
  };
  addEventListener('hashchange',()=>show(false));show(true);
}
{ // Walking backpacker on the home page. Speeds: pause, walk, run (scroll or point ahead of him), jump (click or button).
  const cv=document.getElementById('walk'),c=cv.getContext('2d'),fallback=document.getElementById('walkstill'),ctl=document.getElementById('ctl');
  const still=matchMedia('(prefers-reduced-motion:reduce)');
  const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),css=(a,o=1)=>`rgba(${a.map(Math.round)},${o})`;
  const PAL=[['#021f57','#0770E3','#7cc3ff','#ffe6cb','#9ccdfb','#0a4ea6'],['#2a0620','#a3152a','#ff6a4a','#ffd2a0','#f08a76','#5a1030'],['#2b0d3a','#b83a30','#ff9a3d','#ffe3a0','#f7a66a','#6a1f3a'],['#1d0b45','#6d2371','#e2506f','#ffb46f','#d07a9c','#43185a']].map(p=>p.map(hex));
  const G=hex('#021a42'),INK='#021a42',LAP=4800,GAP=LAP/4,X0=1110,K=1.68;
  const stars=[...Array(80)].map((_,i)=>[(i*617.3)%1600,(i*211.7)%330,.6+(i*7%10)/8,.25+(i*3%10)/16]);
  const ground=x=>806+22*Math.sin(x/310)+11*Math.sin(x/131+1);
  const ridge=(x,i)=>Math.sin(x/(260-i*18)+i*2)*(54-i*5)+Math.sin(x/(97-i*6)+i)*(20-i*2)+Math.sin(x/31+i*3)*5+Math.sin(x/13.7)*2;
  let W=0,H=0,s=1,ox=0,oy=0,d=-1290,v=0,ph=0,t=0,jy=0,vy=0,bag=0,bagv=0,ptr=null,push=0,paused=false,run=0,last=0,raf=0,seen=true;
  const fit=()=>{const q=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;if(!W)return;cv.width=W*q;cv.height=H*q;s=Math.max(W/1600,H/1000);ox=(W-1600*s)*.71;oy=(H-1000*s)/2;c.setTransform(q*s,0,0,q*s,q*ox,q*oy)};
  const line=(w,...p)=>{c.lineWidth=w;c.beginPath();p.forEach((a,i)=>i?c.lineTo(...a):c.moveTo(...a));c.stroke()};
  const land=(f,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(0,1000);for(let x=0;x<=1600;x+=8)c.lineTo(x,f(x));c.lineTo(1600,1000);c.fill()};
  const knee=(hx,hy,fx,fy,L)=>{const dx=fx-hx,dy=fy-hy,D=Math.min(Math.hypot(dx,dy),2*L-.01),a=Math.atan2(dy,dx),b=Math.acos(D/2/L);return[[hx+Math.cos(a-b)*L,hy+Math.sin(a-b)*L],[hx+Math.cos(a)*D,hy+Math.sin(a)*D]]};
  const things=[null,
    (x,y)=>{c.strokeStyle=INK;line(13,[x-120,y+20],[x-70,y-290],[x+70,y-290],[x+120,y+20]);line(5,[x,y-290],[x,y-245]);c.save();c.translate(x,y-290);c.rotate(Math.sin(t*1.9)*.07);c.fillStyle='#ff5a45';c.beginPath();c.roundRect(-30,45,60,170,18);c.fill();c.fillStyle='#ffe9df';c.fillRect(-30,68,60,11);c.restore()},
    (x,y)=>{[['#ff3d2e',1],['#ff9a2e',.7],['#ffe08a',.42]].forEach(([f,k],n)=>{c.fillStyle=f;for(let j=-2;j<3;j++){const h=(104-Math.abs(j)*20+Math.sin(t*9+j*2+n)*12)*k,w=26*k,X=x+j*30*k+8*k;c.beginPath();c.moveTo(X-w,y+12);c.quadraticCurveTo(X-w,y-h*.5,X+Math.sin(t*7+j)*6,y-h);c.quadraticCurveTo(X+w,y-h*.45,X+w,y+12);c.fill()}});c.fillStyle=c.strokeStyle=INK;line(9,[x-104,y+18],[x-78,y-96]);line(9,[x+104,y+18],[x+78,y-96]);c.beginPath();c.moveTo(x-100,y-100);c.quadraticCurveTo(x-84,y-34,x,y-34);c.quadraticCurveTo(x+84,y-34,x+100,y-100);c.fill();line(12,[x+94,y-92],[x+170,y-124]);c.strokeStyle='#ffe9c8';const o=c.globalAlpha;c.globalAlpha=.55*o;for(let j=-1;j<2;j++){c.lineWidth=7;c.beginPath();for(let q=0;q<14;q++)c.lineTo(x+j*42+Math.sin(q*.55-t*3+j)*10,y-116-q*8);c.stroke()}c.globalAlpha=o},
    (x,y,g)=>{c.strokeStyle=c.fillStyle=INK;for(let j=-3;j<4;j++){const X=x+j*96,Y=g(X);line(8,[X,Y+16],[X,Y-120]);if(j<3){const Z=X+96,Q=g(Z);line(4,[X,Y-104],[Z,Q-104]);line(4,[X,Y-62],[Z,Q-62]);for(let n=0;n<5;n++){const u=X+10+n*19,w=Y+(Q-Y)*(n+.5)/5;c.beginPath();c.ellipse(u,w-106-(n%2)*10,17,13,n,0,7);c.fill()}c.fillStyle='#ff7f9f';[[0,0],[13,0],[6,11],[-6,11],[19,11],[0,22],[13,22],[6,33]].forEach(([a,b])=>{c.beginPath();c.arc(X+42+a,(Y+Q)/2-88+b,7.5,0,7);c.fill()});c.fillStyle=INK}}}];
  const walker=gy=>{
    const S=31,L=28.6,fast=run,g=x=>(ground(d+X0+(x-31)*K)-gy)/K;
    const foot=o=>{const f=(ph+o)%1;let x,y;if(f<.5){x=S-4*S*f;y=0}else{const u=(f-.5)*2,e=u*u*(3-2*u);x=-S+2*S*e;y=-Math.sin(Math.PI*u)*(13+17*fast)}return[x,y]};
    const bob=Math.abs(Math.sin(ph*2*Math.PI))*(9+2*fast),air=jy/K,hy=-45-bob-air,lean=fast*7,hx=31;
    c.save();c.translate(X0-31*K,gy);c.scale(K,K);c.strokeStyle=c.fillStyle=INK;c.lineCap=c.lineJoin='round';
    [.5,0].forEach(o=>{let[x,y]=foot(o);const tuck=Math.min(1,air/16);y=(g(hx+x)+y)*(1-tuck)+(hy+(o?34:40))*tuck;const[k,f]=knee(hx,hy,hx+x,y,L);c.lineWidth=20.4;c.beginPath();c.moveTo(hx,hy);c.quadraticCurveTo(k[0]*2-(hx+f[0])/2,k[1]*2-(hy+f[1])/2,f[0],f[1]);c.stroke()});
    line(20.4,[hx,hy],[38+lean,hy-35]);line(23,[8+lean*.7,hy-30+bag],[4+lean*.4,hy-12+bag]);
    c.beginPath();c.arc(45.5+lean*1.6,hy-68.5+bag*.25,16,0,7);c.fill();c.restore()};
  const draw=()=>{
    const p=((d+X0)/GAP%4+4)%4,i=p|0,f=p-i,e=Math.max(0,Math.min(1,(f-.2)/.6)),P=PAL[i].map((a,n)=>mix(a,PAL[(i+1)%4][n],e*e*(3-2*e)));
    let g=c.createLinearGradient(0,0,0,1000);[0,.4,.62,.8].forEach((o,n)=>g.addColorStop(o,css(P[n])));c.fillStyle=g;c.fillRect(0,0,1600,1000);
    c.fillStyle='#fff';stars.forEach(([x,y,r,o],n)=>{c.globalAlpha=o*(.7+.3*Math.sin(t*1.4+n));c.beginPath();c.arc(x,y,r,0,7);c.fill()});c.globalAlpha=1;
    g=c.createRadialGradient(X0,560,0,X0,560,760);g.addColorStop(0,'rgba(255,240,210,.95)');g.addColorStop(.3,'rgba(255,227,184,.42)');g.addColorStop(1,'rgba(255,227,184,0)');c.fillStyle=g;c.fillRect(0,0,1600,1000);
    c.fillStyle='#fff8e8';c.beginPath();c.arc(X0+12,560,195,0,7);c.fill();
    for(let n=0;n<4;n++){land(x=>620+n*46+ridge(x+d*(.04+n*.07)+n*900,n),css(mix(P[4],P[5],n/3)));g=c.createLinearGradient(0,600+n*46,0,800+n*46);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,`rgba(255,255,255,${.3-n*.08})`);c.fillStyle=g;c.fillRect(0,600+n*46,1600,400)}
    const gr=x=>ground(x+d);c.lineCap=c.lineJoin='round';
    for(let k=Math.floor((d-400)/GAP);k<=Math.ceil((d+2000)/GAP);k++){const T=things[(k%4+4)%4],x=k*GAP-d;if(T&&x>-420&&x<2020){const o=W>820?Math.max(0,Math.min(1,(x-690)/200)):1;if(o){c.save();c.globalAlpha=o;T(x,gr(x),gr);c.restore()}}}
    land(gr,css(G));walker(ground(d+X0))};
  const step=n=>{raf=0;const dt=Math.min(.04,(n-last)/1000||0);last=n;t+=dt;push*=Math.exp(-dt*2.2);
    const want=paused?0:Math.min(1,push+(ptr===null?0:Math.max(0,ptr)));run+=(want-run)*Math.min(1,dt*4);
    const V=paused?0:150+330*run;v+=(V-v)*Math.min(1,dt*6);d+=v*dt;ph=(ph+v*dt/(124*K))%1;
    if(jy>0||vy>0){jy+=vy*dt;vy-=1500*dt;if(jy<=0){jy=vy=0;bagv+=60}}
    bagv+=(-bag*190-bagv*9+Math.sin(ph*4*Math.PI)*v*1.5)*dt;bag=Math.max(-7,Math.min(9,bag+bagv*dt));
    draw();go()};
  const live=()=>seen&&!document.hidden&&!still.matches&&cv.clientWidth&&!(paused&&v<1&&!jy);
  const go=()=>{if(!raf&&live())raf=requestAnimationFrame(step)};
  const jump=()=>{if(!jy&&!paused){vy=560;jy=.1;bagv-=70;go()}};
  const mode=()=>{const m=!still.matches;cv.hidden=ctl.hidden=!m;fallback.hidden=m;if(m){fit();if(W)draw();last=performance.now();go()}};
  const hero=cv.parentElement;
  hero.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')ptr=((e.clientX-ox)/s-X0)/420});hero.addEventListener('pointerleave',()=>ptr=null);
  hero.addEventListener('click',e=>{if(!e.target.closest('a,button'))jump()});
  document.getElementById('jump').addEventListener('click',jump);
  document.getElementById('pause').addEventListener('click',e=>{paused=!paused;e.currentTarget.textContent=paused?'Play':'Pause';last=performance.now();go()});
  addEventListener('scroll',()=>{push=Math.min(1,push+.16)},{passive:true});
  new ResizeObserver(()=>{fit();if(W){draw();last=performance.now();go()}}).observe(cv);
  new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;last=performance.now();go()}).observe(cv);
  document.addEventListener('visibilitychange',()=>{last=performance.now();go()});still.addEventListener('change',mode);mode();
}
{ // The phone version. It rearranges the same site into a deck, a bottom bar and sheets. On a wide screen it does nothing.
  const mq=matchMedia('(max-width:820px)'),calm=matchMedia('(prefers-reduced-motion:reduce)'),$=i=>document.getElementById(i),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e},keys=Object.keys(CATS);
  const buzz=n=>{try{navigator.vibrate?.(n)}catch{}},nm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
  const DEEP={'Muay Thai':'#muay-thai','Wine making':'#wine','Cooking from the start':'#cooking',Surfing:'#surfing',Bread:'#bread',Tango:'#tango',Pottery:'#pottery',Flamenco:'#flamenco'};
  // ---- sheets: open, drag down to close, tap outside to close, Back closes ----
  const D=['omni','mores','lists','chg','auth','pdfd'].map($),open=d=>{D.forEach(x=>x!==d&&x.open&&x.close());d.style.translate='';if(!d.open)d.showModal()};
  D.forEach(d=>{let s=null;d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.close();else if(e.target.closest('a[href^="#"]'))setTimeout(()=>d.close(),0)});
    const end=e=>{if(!s)return;const y=Math.max(0,e.clientY-s.y),v=y/Math.max(1,e.timeStamp-s.t);s=null;d.style.transition='';if(y>120||(y>30&&v>.55)){d.style.translate='';d.close()}else d.style.translate=''};
    d.querySelectorAll('.grab,.shh').forEach(h=>{h.style.touchAction='none';h.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;s={y:e.clientY,t:e.timeStamp};h.setPointerCapture(e.pointerId)});h.addEventListener('pointermove',e=>{if(!s)return;d.style.transition='none';d.style.translate=`0 ${Math.max(0,e.clientY-s.y)}px`});h.addEventListener('pointerup',end);h.addEventListener('pointercancel',end)})});
  addEventListener('hashchange',()=>D.forEach(d=>d.open&&Date.now()-(d._t||0)>700&&d.close()));self.SHEETS=()=>D.forEach(d=>d.open&&d.id!=='auth'&&d.close());
  const wish=w=>{const a=el('a');a.href='#plan';a.dataset.wish=w;a.hidden=true;document.body.append(a);a.click();a.remove()};
  const link=(t,sub,w)=>{const l=el('li'),a=el('a','',t);if(w[0]==='#')a.href=w;else{a.href='#plan';a.dataset.wish=w}if(sub)a.append(el('span','',sub));l.append(a);return l};
  const rows=l=>{const u=el('ul','rows');u.append(...l);return u};

  // ---- ask anything: the walker's own button ----
  const POP=['Surfing','Pottery','Thai cooking','Muay Thai','Coffee','Scuba diving','Tango','Calligraphy','Yoga','Photography','Perfume','Skiing'],SAY=[...document.querySelectorAll('[data-try]')].map(b=>b.textContent);
  const find=t=>{const sc=x=>x.s===t?9:x.s.startsWith(t)?7:x.s.includes(' '+t)?6:x.q.startsWith(t)?5:x.q.includes(' '+t)?4:t.length>2&&x.s.includes(t)?3:0;return SEEKL.map(x=>[sc(x),x]).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]||b[1].v-a[1].v||a[1].n.localeCompare(b[1].n))};
  const it=x=>link(x.n,x.p,DEEP[x.n]||x.w),fill=()=>{const v=$('omi').value.trim(),o=$('omr'),t=nm(v);
    if(t.length<2){const c=el('ul','cl');POP.forEach(n=>{const x=SEEKL.find(y=>y.n===n);if(x){const l=el('li'),a=el('a','',n);if(DEEP[n])a.href=DEEP[n];else{a.href='#plan';a.dataset.wish=x.w}l.append(a);c.append(l)}});
      const s=rows(SAY.map(q=>{const l=el('li'),b=el('button','',q);b.type='button';b.onclick=()=>{$('omni').close();wish(q)};l.append(b);return l}));s.classList.add('say2');o.replaceChildren(el('h3','omh','People love'),c,el('h3','omh','Or say it like this'),s);return}
    const m=find(t),b=rows([]),bl=el('li'),bb=el('button','bld','Build a trip');bb.type='button';bb.append(el('span','','“'+v+'”'));bb.onclick=send;bl.append(bb);b.append(bl,...m.slice(0,14).map(x=>it(x[1])));o.replaceChildren(b);if(m.length>14)o.append(el('p','omh',`${m.length-14} more. Keep typing.`));o.scrollTop=0};
  const send=()=>{const v=$('omi').value.trim();if(!v){$('omi').focus();return}const x=SEEKL.find(y=>y.s===nm(v));$('omni').close();buzz(12);if(x&&DEEP[x.n])location.hash=DEEP[x.n];else wish(x?x.w:v.split(/\s+/).length<3?'I want to learn '+v:v)};
  const ask=()=>{$('omi').value='';fill();open($('omni'));{const i=$('omi'),s=getComputedStyle(i),x=document.createElement('canvas').getContext('2d'),w=i.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight)-4;x.font=s.font;i.placeholder=['A skill, a place or a dream','A skill or a place','Skill or place','Search'].find(t=>x.measureText(t).width<=w)||''}$('omi').focus()};
  $('omi').oninput=fill;$('omf').onsubmit=e=>{e.preventDefault();send()};

  // ---- any long list, as a sheet you can search ----
  const list=(title,g)=>{$('lsh').textContent=title;$('lsf').value='';const draw=()=>{const t=nm($('lsf').value.trim()),o=[];g.forEach(([h,l])=>{const m=t?l.filter(x=>nm(x[0]+' '+(x[1]||'')).includes(t)):l;if(m.length)o.push(...(h?[el('h3','sh2',h)]:[]),rows(m.map(([n,s,w])=>{if(typeof w==='string')return link(n,s,w);const i=el('li'),b=el('button','',n);b.type='button';if(s)b.append(el('span','',s));b.onclick=()=>{$('lists').close();w()};i.append(b);return i})))});$('lsb').replaceChildren(...(o.length?o:[el('p','omh','Nothing by that name here.')]));$('lsb').scrollTop=0};$('lsf').oninput=draw;draw();open($('lists'))};
  self.SHEET=(h,all)=>{if(!mq.matches)return false;const m=new Map();[...all].sort((a,b)=>a[0].localeCompare(b[0])).forEach(x=>{const k=x[3]||'';m.has(k)||m.set(k,[]);m.get(k).push([x[0],x[4]||'',DEEP[x[0]]||x[1]])});list(h,[...m].sort((a,b)=>!a[0]-!b[0]||b[1].length-a[1].length).map(([k,l])=>[m.size>1?k||'And more':'',l]));return true};

  // ---- home: a deck of full screens ----
  const deck=el('div');deck.id='deck';deck.setAttribute('role','region');deck.setAttribute('aria-label','Ways to travel and learn');const rail=el('nav');rail.id='rail';rail.setAttribute('aria-label','What you can learn');
  const pill=el('button');pill.id='pill';pill.type='button';pill.setAttribute('aria-label','Tell us what you want to learn');const pt=el('span','','');pill.append(pt);pill.insertAdjacentHTML('afterbegin','<b><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 20 20"/></svg></b>');pill.onclick=ask;
  const home=document.querySelector('[data-page=home]'),hero=home.querySelector('.hero'),cv=$('walk'),still=$('walkstill'),S=[];
  const slide=(k,h,p,ex)=>{const s=el('section','sl'+(k?'':' s0'));if(k)s.dataset.at=k;const pc=el('div','pic'),t=el('div','tx'),H=el(k?'h2':'h1','',h);if(!k)H.tabIndex=-1;t.append(H,el('p','',p),ex);s.append(pc,t);deck.append(s);S.push({k,s,pc,t});return pc};
  const p0=slide('','Travel to learn something.','Pick a picture, or say it in your own words. We plan the trip.',el('i'));
  const SH={make:'Make',taste:'Eat and drink',move:'Move',wild:'Water and wild',perform:'Perform',style:'Style',nature:'Nature',mind:'Mind',certified:'Get certified',inspire:'Be inspired',meet:'Conferences'};
  const TL={make:'Come home with something your own hands made.',taste:'Cook it, bake it or pour it where it comes from.',move:'Fight, climb, run, stretch. See what your body can do.',wild:'Boats, waves, mountains and open sky.',perform:'Dance it, play it or sing it, in front of people.',style:'Make-up, hair, clothes, and the nerve to wear them.',nature:'Learn the names of things, and how to look after them.',mind:'Languages, ideas, and a little quiet.',certified:'Travel, train, and come home qualified.',inspire:'Go and see how other people live, build and dream.',meet:'Go where your people are. We plan the trip around it.'};
  keys.forEach(k=>{const c=CATS[k],u=el('ul','cs'),a=el('a','all',`See all ${c.count}`),l=el('li');a.href='#'+k;l.append(a);u.append(l);const pool=c.g.map(([,f])=>[...inFam(f)].sort((a,b)=>(b[2]||0)-(a[2]||0))),top=[];for(let i=0;top.length<5&&i<5;i++)pool.forEach(p=>p[i]&&top.length<5&&top.push(p[i]));top.forEach(x=>{const q=link(x[0],'',DEEP[x[0]]||x[1]);u.append(q)});
    const pc=slide(k,SH[k]||c.n,TL[k],u),i=new Image;i.alt=ALT[c.img]||'';i.loading='lazy';i.decoding='async';i.src=c.img+'.svg';i.style.setProperty('--x',c.x);pc.append(i)});
  // the featured question for a category sits on its screen
  Object.entries({make:'pottery',taste:'bread',move:'muay-thai',wild:'surfing',perform:'flamenco'}).forEach(([k,f])=>{const x=S.find(q=>q.k===k),a=el('a','fqb',QOF(f));a.href=FQ[f][1];x?.t.querySelector('p').replaceWith(a)});
  const RN={make:'Make',taste:'Eat',move:'Move',wild:'Water',perform:'Perform',style:'Style',nature:'Nature',mind:'Mind',certified:'Certified',inspire:'Inspire',meet:'Events'},RB=[null];
  keys.forEach((k,n)=>{const b=el('button'),i=new Image;b.type='button';i.src='t-'+CATS[k].img+'.webp';i.alt='';b.append(i,el('span','',RN[k]));b.onclick=()=>{buzz(6);if(at===n+1)S[at].s.querySelector('.all').click();else to(n+1)};rail.append(b);RB.push(b)});
  home.prepend(deck);home.append(pill,rail);
  let at=-1,dr=0;const to=n=>deck.scrollTo({top:n*deck.clientHeight,behavior:calm.matches?'auto':'smooth'});
  const paint=()=>{dr=0;const h=deck.clientHeight;if(!h)return;const p=deck.scrollTop/h;if(!calm.matches)S.forEach(({pc,t},i)=>{const o=Math.max(-1,Math.min(1,i-p));pc.style.transform=`translateY(${-o*16}%)`;t.style.transform=`translateY(${o*34}px)`;t.style.opacity=Math.max(0,1-Math.abs(o)*1.7)});
    const n=Math.round(p);if(n!==at){at=n;want(n);if(!home.hidden)document.body.dataset.at=S[n].k||'home';S.forEach(({s},i)=>s.inert=i!==n);self.PILL?.(S[n].k);RB.forEach((b,i)=>b&&(i===n?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')));if(RB[n])rail.scrollTo({left:RB[n].offsetLeft-rail.clientWidth/2+RB[n].offsetWidth/2,behavior:calm.matches?'auto':'smooth'});else rail.scrollTo({left:0})}};
  // chips that do not fit are left out, so nothing on a scene is hidden off the side
  const fit=({s,t,k})=>{const h=t.firstElementChild;let f=Math.max(46,Math.min(68,innerWidth*.146));h.style.fontSize='';for(let n=0;n<16&&t.clientWidth;n++){const R=document.createRange();R.selectNodeContents(h);const L=new Set([...R.getClientRects()].map(q=>Math.round(q.top/8))).size;if(L<=(k?1:2)&&h.scrollWidth<=t.clientWidth)break;f*=.95;h.style.fontSize=f+'px'}s.querySelectorAll('.cs li').forEach(l=>l.hidden=false);const u=s.querySelector('.cs');if(u&&u.clientWidth)[...u.children].forEach(l=>{if(l.offsetTop>u.children[0].offsetTop+4||l.offsetLeft+l.offsetWidth>u.offsetLeft+u.clientWidth+1)l.dataset.x=1;else delete l.dataset.x});s.querySelectorAll('.cs li').forEach(l=>l.hidden=!!l.dataset.x);if(t.offsetTop)s.style.setProperty('--ph',t.offsetTop+(k?22:4)+'px')};
  let todo=[];const some=()=>{const x=todo.shift();if(x)fit(x);if(todo.length)idle(some)},idle=self.requestIdleCallback?f=>requestIdleCallback(f,{timeout:900}):f=>setTimeout(f,60),want=i=>{for(const x of [S[i],S[i+1],S[i-1]])if(x&&todo.includes(x)){todo=todo.filter(y=>y!==x);fit(x)}},size=()=>{const run=todo.length;todo=[...S];want(Math.max(0,at));if(!run)idle(some)};
  deck.addEventListener('scroll',()=>{dr=dr||requestAnimationFrame(paint)},{passive:true});new ResizeObserver(()=>{size();if(at>0)deck.scrollTop=at*deck.clientHeight;paint()}).observe(deck);document.fonts?.ready.then(size);
  addEventListener('keydown',e=>{if(!mq.matches||home.hidden||D.some(d=>d.open)||!/Arrow(Up|Down)/.test(e.key))return;e.preventDefault();stop();to(at+(e.key==='ArrowDown'?1:-1))});
  // it shows itself, one scene after another, until you touch it
  let show=!calm.matches,tm=0;const stop=()=>{show=false;clearInterval(tm);home.classList.remove('auto')};
  if(show){home.classList.add('auto');tm=setInterval(()=>{if(!mq.matches||home.hidden||document.hidden||D.some(d=>d.open))return;if(at>=keys.length){to(0);stop()}else to(at+1)},3400)}
  ['pointerdown','wheel','focusin'].forEach(v=>home.addEventListener(v,e=>{if(v!=='focusin'||e.target.matches('a,button'))stop()},{passive:true}));
  // sideways works too, and so does tapping the picture
  {let x=0,y=0,n=0;deck.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY;n=at},{passive:true});deck.addEventListener('touchend',e=>{const a=e.changedTouches[0].clientX-x,b=e.changedTouches[0].clientY-y,v=Math.abs(b)>=Math.abs(a),d=v?b:a;if(Math.abs(d)>36){const m=Math.max(0,Math.min(S.length-1,n+(d<0?1:-1)));requestAnimationFrame(()=>to(m))}},{passive:true})}
  S.forEach(({k,s,pc,t})=>{if(k){s.style.cursor='pointer';s.addEventListener('click',e=>{if(!e.target.closest('a,button'))s.querySelector('.all').click()})}});
  // an example is only shown if all of it fits, at whatever text size the phone uses
  const XS={'':['What do you want to learn?','Bake real bread','Surf without fear','Make one perfect bowl','Dance the tango'],make:['Make one perfect bowl','Weave a scarf','Mix my own perfume'],taste:['Bake real bread','Cook Thai food','Make fresh pasta'],move:['Try Muay Thai','Learn to climb','Do capoeira'],wild:['Surf without fear','Dive in Thailand','Learn to sail'],perform:['Dance the tango','Play the fado guitar','Sing on a stage'],style:['Do my own make-up','Cut hair well','Sew my own clothes'],nature:['Know the birds','Read the stars','Keep bees'],mind:['Speak Spanish','Write every day','Learn to be still'],certified:['Become a yoga teacher','Get my diving licence'],inspire:['See the northern lights','Lord of the Rings places'],meet:['Go to Web Summit','Speak at a conference','Cannes, this May']};
  let EX=XS[''],ei=0;const say=()=>{const w=pt.clientWidth;for(let n=0;n<EX.length;n++){pt.textContent=EX[ei%EX.length];if(!w||pt.scrollWidth<=w)return;ei++}pt.textContent='Search'},roll=()=>{say();pt.classList.remove('sw');void pt.offsetWidth;pt.classList.add('sw')};new ResizeObserver(say).observe(pill);document.fonts?.ready.then(say);if(!calm.matches)setInterval(()=>{if(home.hidden||document.hidden||!mq.matches)return;ei++;roll()},3000);self.PILL=k=>{const x=XS[k]||XS[''];if(x===EX)return;EX=x;ei=0;roll()};
  p0.parentElement.addEventListener('click',()=>$('jump').click());
  $('mpause').onclick=()=>{stop();$('pause').click();$('mpause').textContent=$('pause').textContent==='Play'?'Start the moving picture':'Stop the moving picture'};

  // ---- bottom bar ----
  const gw=STEPPER.make($('go'));let gr=0;const strut=()=>{if(calm.matches)return;cancelAnimationFrame(gr);let t0=0;const f=n=>{t0=t0||n;const u=(n-t0)/1100;gw.pose(u<1?u*2:0);if(u<1)gr=requestAnimationFrame(f)};gr=requestAnimationFrame(f)};
  $('go').onclick=()=>{buzz(10);strut();ask()};$('mo').onclick=()=>open($('mores'));
  $('tabs').addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;buzz(6);if(a.getAttribute('href')===(location.hash||'#home')){e.preventDefault();if(a.dataset.t==='home')(stop(),to(0));else scrollTo({top:0,behavior:calm.matches?'auto':'smooth'})}});
  const mark=()=>{const h=location.hash.slice(1).split('/')[0]||'home',t=h==='map'?'map':h==='home'?'home':CATS[h]||h==='trips'||['muay-thai','cooking','wine'].includes(h)||self.FEAT[h]?'trips':h==='plan'?'':'more';$('tabs').querySelectorAll('[data-t]').forEach(a=>a.dataset.t===t?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));$('mo').toggleAttribute('data-on',t==='more');strut();
    if(mq.matches)requestAnimationFrame(()=>{if(h==='home'&&at>0)document.body.dataset.at=S[at].k||'home';const c=$('kn').querySelector('[aria-current]');if(c&&CATS[h])$('kn').scrollLeft=c.offsetLeft-20})};
  addEventListener('hashchange',mark);mark();
  // the picture you tapped grows into the page
  document.addEventListener('click',e=>{if(!mq.matches)return;const a=e.target.closest('.mosaic a,.sl .all,#kx');if(!a||a.id==='kx')return;const i=a.classList.contains('all')?a.closest('.sl').querySelector('.pic>*'):a.querySelector('img');if(i){i.style.viewTransitionName='scene';setTimeout(()=>i.style.viewTransitionName='',500)}},true);
  document.addEventListener('click',e=>{if(e.target.closest('.gopt button,.wall a,.cs a'))buzz(8)});
  const TX=e=>e.target.matches?.('input:not([type=checkbox]):not([type=radio]),textarea');addEventListener('focusin',e=>document.body.classList.toggle('kb',!!TX(e)));addEventListener('focusout',()=>document.body.classList.remove('kb'));

  // ---- skills page search button ----
  const sq=el('button','sq','Search a skill or a place');sq.type='button';sq.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500 20 20"/></svg>');sq.onclick=ask;document.querySelector('[data-page=trips] .intro').append(sq);

  // ---- map card you pull up ----
  const mc=document.querySelector('.mcard'),g=el('div','grab'),gl=el('span','');g.append(gl);mc.prepend(g);const gt=()=>{const n=$('mlist').querySelectorAll('.sk').length;gl.textContent=mc.classList.contains('up')?'Back to the map':n>1?`See all ${n} things to learn here`:'See more'};new MutationObserver(gt).observe($('mlist'),{childList:true});const up=o=>{mc.classList.toggle('up',o);if(!o)$('mlist').scrollTop=0;g.setAttribute('aria-expanded',o);gt()};gt();g.setAttribute('role','button');g.tabIndex=0;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();up(!mc.classList.contains('up'))}};
  {let s=null;const H=()=>mc.offsetHeight-(mc.classList.contains('picked')?Math.min(426,innerHeight-270):326);[g,$('mname'),$('mland')].forEach(h=>{h.addEventListener('pointerdown',e=>{if(!mq.matches)return;s={y:e.clientY,t:e.timeStamp,u:mc.classList.contains('up'),d:0};h.setPointerCapture(e.pointerId)});h.addEventListener('pointermove',e=>{if(!s)return;s.d=e.clientY-s.y;if(Math.abs(s.d)>4){mc.classList.add('drag');mc.style.transform=`translateY(${Math.max(0,Math.min(H(),(s.u?0:H())+s.d))}px)`}});
    const end=e=>{if(!s)return;const v=s.d/Math.max(1,e.timeStamp-s.t),u=Math.abs(s.d)<6?!s.u:Math.abs(v)>.35?v<0:s.u?s.d<H()*.3:s.d<-H()*.3;s=null;mc.classList.remove('drag');mc.style.transform='';up(u);buzz(5)};h.addEventListener('pointerup',end);h.addEventListener('pointercancel',end)});
    $('mlist').addEventListener('click',e=>{if(e.target.closest('.nb'))up(false)});$('msvg').addEventListener('pointerdown',()=>{if(mq.matches)up(false)});
    // while the card is low, a swipe up on the list opens it
    let ty=0;$('mlist').addEventListener('touchstart',e=>ty=e.touches[0].clientY,{passive:true});$('mlist').addEventListener('touchmove',e=>{const y=e.touches[0].clientY-ty;if(!mc.classList.contains('up')&&y<-14)up(true);else if(mc.classList.contains('up')&&$('mlist').scrollTop<=0&&y>46)up(false)},{passive:true})}
  const lb=el('button','','All places');lb.id='mlb';lb.type='button';lb.hidden=true;lb.onclick=()=>{if(!self.MAP)return;const m=new Map();[...MAP.pts].sort((a,b)=>a.a.localeCompare(b.a)).forEach(p=>{const k=TRAVEL.land(p.n)||p.b;m.has(k)||m.set(k,[]);m.get(k).push([p.a,p.s.slice(0,2).map(s=>s[0]).join(', '),()=>{up(false);MAP.go(p)}])});list('All places',[...m].sort((a,b)=>a[0].localeCompare(b[0])))};document.querySelector('.mctl').prepend(lb);

  // ---- the trip: every day on one path, and he walks down it as you read ----
  const wrap=el('div','dwrap'),dl=el('div','dl'),bar=el('i');dl.setAttribute('aria-hidden','true');dl.append(bar);const dw=STEPPER.make(dl),days=$('cdays');days.before(wrap);wrap.append(dl,days);
  let dq=0,dy=0;const along=()=>{dq=0;if(!mq.matches||!wrap.clientHeight)return;const b=wrap.getBoundingClientRect(),H=b.height-56,y=Math.max(0,Math.min(H,innerHeight*.46-b.top-28));dw.svg.style.transform=`translateY(${y}px)`;bar.style.height=y+50+'px';dw.pose(calm.matches||y<=0||y>=H?0:y/70);[...days.children].forEach(l=>l.classList.toggle('on',l.offsetTop<y+40))};
  addEventListener('scroll',()=>{dq=dq||requestAnimationFrame(along)},{passive:true});new ResizeObserver(along).observe(days);self.DAYS=()=>requestAnimationFrame(along);
  $('tch').onclick=()=>open($('chg'));$('tsh').onclick=()=>{$('cshare').click();setTimeout(()=>{const t=$('cshare').textContent;if(/Cop/.test(t)&&t!=='Copy it'){$('tsh').lastChild.textContent=t;setTimeout(()=>$('tsh').lastChild.textContent='Share',2000)}},120)};
  $('moref').addEventListener('submit',()=>$('chg').close());$('qopts').addEventListener('click',()=>$('chg').close());
  $('cdays').closest('section').prepend($('tbar'));

  // ---- questions: the skill's own scene behind the walker ----
  const GA=el('div');GA.id='gart';GA.setAttribute('aria-hidden','true');const gi=new Image;gi.alt='';GA.append(gi);document.querySelector('.gl').prepend(GA);const WH={};keys.forEach(k=>CATS[k].g.forEach(([,f])=>inFam(f).forEach(x=>WH[nm(x[0])]??=k)));{const FM={};keys.forEach(k=>CATS[k].g.forEach(([,f])=>FM[f]??=k));DICT.items.forEach(x=>{const k=FM[x.f2||x.f];if(k)WH[nm(x.n)]??=k})}
  const FC={};keys.forEach(k=>CATS[k].g.forEach(([,f])=>FC[f]??=k));self.CATOF=(n,k)=>WH[nm(n)]||(typeof k==='string'&&(k[0]==='c'?'taste':k[0]==='l'?'mind':k[0]==='g'?WH[nm(DICT.groups[+k.slice(2)]?.o[0]||'')]||'move':k[0]==='p'?WH[nm(k.slice(2).split('|')[0])]||'move':k[0]==='m'?FC[self.MADEF]||(/food|cook/i.test(n)?'taste':'move'):'move'))||'inspire';
  self.GART=(c,n)=>{if(!mq.matches)return;const t=typeof c.k==='string'?c.k[0]+c.k[1]:'',k=c.k==null?'':WH[nm(n)]||(t==='c:'?'taste':t==='l:'?'mind':''),s=k?CATS[k]:{img:'how',x:'75%'};if(gi.dataset.s!==s.img){gi.dataset.s=s.img;gi.src=s.img+'.svg';gi.style.setProperty('--x',s.x)}self.planAt=k;if(location.hash==='#plan')document.body.dataset.at=k||'plan'};
  self.homeAt=()=>mq.matches&&at>0&&S[at].k;self.VIEW=v=>{if(v!=='glide'&&v!=='busy')self.planAt='';if(mq.matches&&v!=='glide'&&v!=='busy'&&location.hash==='#plan')document.body.dataset.at='plan'};
  {let h=0;new ResizeObserver(()=>{const n=GA.offsetHeight,d=n-h;if(h&&n&&!calm.matches&&Math.abs(d)>2)[gi,$('gline')].forEach(e=>e.animate({transform:[`translateY(${-d}px)`,'none']},{duration:420,easing:'cubic-bezier(.16,1,.3,1)'}));h=n}).observe(GA)}
  // ---- prices: all four in view, tap one to open it ----
  document.querySelectorAll('.fee>li').forEach((l,i)=>{const h=l.querySelector('h2'),b=el('button','fb',h.textContent);b.type='button';h.replaceChildren(b);const set=o=>{l.classList.toggle('op',o);b.setAttribute('aria-expanded',o)};set(i===1);l.addEventListener('click',e=>{if(!mq.matches||e.target.closest('a,button:not(.fb)'))return;set(!l.classList.contains('op'))})});

  // ---- swap between the phone and the wide layout ----
  const chs=$('moref').closest('section'),mark2=document.createComment('change form');chs.before(mark2);
  const lay=()=>{const m=mq.matches;document.documentElement.classList.toggle('mob',m);if(m){p0.append(cv,still);$('chb').append(chs)}else{hero.prepend(cv,still);mark2.after(chs);D.forEach(d=>d.open&&d.close());document.body.dataset.at=document.body.dataset.at in CATS&&!home.hidden?'home':document.body.dataset.at}lb.hidden=!m;if(self.REDRAW&&!$('conv').hidden)REDRAW();paint();along()};mq.addEventListener('change',lay);lay();
}
{ // Accounts, kept in a small database in the visitor's own browser. Nothing leaves the device and nothing is checked by a code.
  // login-server.js has the version with Google and codes, for when there is a server.
  const KEY='peripatos.db',blank=()=>({v:1,me:null,made:0,last:null,users:{},nums:{}});
  let db=blank();try{const x=JSON.parse(localStorage.getItem(KEY));if(x?.v===1&&x.users)db={...blank(),...x}}catch{}
  const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch{}},copy=x=>JSON.parse(JSON.stringify(x));
  const $=i=>document.getElementById(i),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e},calm=matchMedia('(prefers-reduced-motion:reduce)'),phone=matchMedia('(max-width:820px)');
  let user=null,trips=[],why='',by='phone',to='',next=null,after=null;
  const d=$('auth'),door=$('adoor'),man=STEPPER.make(door);door.prepend(door.querySelector('.sc'));
  // the walker gets closer to the door with every step
  let px=0,wr=0;const walk=(p,ms=650)=>{cancelAnimationFrame(wr);const W=door.clientWidth||400,fw=man.svg.clientWidth||48,s=Math.max(W/460,(door.clientHeight||196)/196),dx=W-(460-316)*s-fw*.55,a=px,z=p;const set=v=>{px=v;man.svg.style.transform=`translateX(${W*.06+(dx-W*.06)*v}px)`};if(calm.matches||a===z){set(z);man.pose(0);return}const n=Math.max(1,Math.round(Math.abs(z-a)*5));let t0=0;const f=t=>{t0=t0||t;const u=Math.min(1,(t-t0)/ms),e=u<.5?2*u*u:1-(2-2*u)**2/2;set(a+(z-a)*e);man.pose(u<1?n*u:0);if(u<1)wr=requestAnimationFrame(f)};wr=requestAnimationFrame(f)};
  new ResizeObserver(()=>walk(px)).observe(door);
  const V=['v1','v3','v4'],see=v=>{V.forEach(x=>{$(x).hidden=x!==v;$(x).classList.toggle('in2',x===v)});d.setAttribute('aria-labelledby','a'+v[1]);if($('a'+v[1]))$('a'+v[1]).focus({preventScroll:true});};
  const T={'':['Log in, or join','We keep every trip you build, so you can come back to it.'],save:['Keep this trip','Make your account once, and we keep every trip you build.'],more:['Your first trip was free','Make your account to build more, or to change this one. It takes ten seconds.'],get:['Your itinerary, as a PDF','Tell us who it is for. It takes ten seconds, and then it is yours to keep.']};
  const words=()=>{$('a1').textContent=T[why][0];$('as1').textContent=T[why][1]};
  const openAuth=(w='',then=null,later=null)=>{why=w;next=then;after=later;words();$('ago').textContent='Next';$('ae1').textContent='';door.classList.remove('open','no');man.svg.style.opacity='';$('aid').value='';px=0;self.SHEETS?.();d._t=Date.now();if(!d.open)d.showModal();see('v1');gbtn();walk(.0);requestAnimationFrame(()=>walk(.12,500))};
  d.addEventListener('close',()=>{const f=after;after=null;if(f&&user)setTimeout(f,60)});
  if(!phone.matches)d.addEventListener('click',e=>{if(e.target===d)d.close()});
  // phone or email
  const DC='IN 91,US 1,GB 44,AE 971,AR 54,AT 43,AU 61,BD 880,BE 32,BH 973,BR 55,BT 975,CA 1,CH 41,CL 56,CN 86,CO 57,CZ 420,DE 49,DK 45,EG 20,ES 34,FI 358,FR 33,GH 233,GR 30,HK 852,HU 36,ID 62,IE 353,IL 972,IT 39,JP 81,KE 254,KH 855,KR 82,KW 965,LA 856,LK 94,MA 212,MM 95,MU 230,MV 960,MX 52,MY 60,NG 234,NL 31,NO 47,NP 977,NZ 64,OM 968,PE 51,PH 63,PK 92,PL 48,PT 351,QA 974,RO 40,SA 966,SE 46,SG 65,TH 66,TR 90,TW 886,TZ 255,UA 380,VN 84,ZA 27'.split(',').map(x=>x.split(' '));
  {const nm=c=>{try{return new Intl.DisplayNames(['en'],{type:'region'}).of(c)}catch{return c}};DC.map(([c,n])=>[nm(c),c,n]).sort((a,b)=>a[0].localeCompare(b[0])).forEach(([t,c,n])=>$('ads').append(new Option(`${t} +${n}`,c)));const h=self.__c?.home?.code;$('ads').value=DC.some(x=>x[0]===h)?h:'US'}
  const dial=()=>DC.find(x=>x[0]===$('ads').value)[1];$('ads').onchange=()=>{$('adt').textContent='+'+dial();$('aid').focus()};$('adt').textContent='+'+dial();
  addEventListener('home',()=>{const h=__c.home.code;if(DC.some(x=>x[0]===h)){$('ads').value=h;$('adt').textContent='+'+dial()}});
  const mode=b=>{by=b;const m=b==='email',i=$('aid');$('adc').hidden=m;$('afl').classList.toggle('solo',m);i.type=m?'email':'tel';i.inputMode=m?'email':'tel';i.autocomplete=m?'email':'tel-national';i.placeholder=m?'you@example.com':'Phone number';i.setAttribute('aria-label',m?'Email':'Phone number');i.value='';$('ae1').textContent='';$('asw').textContent=m?'Use phone instead':'Use email instead'};
  // Google's own button. It shows only when the team has switched it on at the desk
  let gok=0,shut=false;const small=on=>{shut=on;if(on&&d.open&&!$('v1').hidden){$('a1').textContent='We are testing';$('as1').textContent=$('agb').hidden?'Only a small group can log in for now. Leave your email or number, and we will tell you when it opens.':'Only a small group can log in for now, with Google. Not in it yet? Leave your email or number, and we will tell you when it opens.';$('ago').textContent='Tell me when it opens'}};
  const asked=async(name,contact)=>{const ok=await SEND.person({kind:'tester',name,contact,title:db.last?.now.title||''});if(!ok){$('ae1').textContent='That did not go through. Try again in a minute.';return}why='';$('a4').textContent='You are on the list.';$('as4').textContent='We will write to '+contact+' when it is your turn. Until then, every idea on the site is free to look at.';see('v4');$('aok').textContent='Carry on';$('aok').focus({preventScroll:true})};
  const gbtn=async()=>{if(gok){draw();small(shut);return}if(gok===null)return;gok=null;const{id,closed}=await SEND.gate();small(!!closed);if(!id){gok=0;return}
    try{if(!self.google?.accounts)await new Promise((y,n)=>{const s=el('script');s.src='https://accounts.google.com/gsi/client';s.onload=y;s.onerror=n;document.head.append(s)});google.accounts.id.initialize({client_id:id,callback:async r=>{$('ae1').textContent='';const g=await SEND.google(r.credential,db.last?.now.title||'');if(!g){$('ae1').textContent='Google login did not work. Try again, or use your phone or email.';return}if(g.team){location.href=SEND.desk;return}if(g.error==='closed'){asked(g.name,g.email);return}self.AION?.();
      to=g.email;const back=!!db.users[to];if(!back)db.users[to]={name:g.name,how:'Email',at:Date.now(),trips:db.last?[db.last]:[]};enter(to,back)}});gok=1;draw();small(shut)}catch{gok=0}};
  const draw=()=>{if(!d.open)return;const b=$('agb');b.hidden=$('aor').hidden=false;b.replaceChildren();google.accounts.id.renderButton(b,{theme:'outline',size:'large',shape:'pill',text:'continue_with',width:Math.min(400,b.clientWidth||320)})};
  $('asw').onclick=()=>{mode(by==='email'?'phone':'email');$('aid').focus()};
  const read=()=>{const v=$('aid').value.trim();if(by==='email')return/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)?v:'';let n=v.replace(/\D/g,'');if($('ads').value==='IN'){n=n.replace(/^(91)(?=\d{10}$)/,'').replace(/^0/,'');return/^[6-9]\d{9}$/.test(n)?`+91 ${n.slice(0,5)} ${n.slice(5)}`:''}n=n.replace(/^0/,'');return n.length>=6&&n.length<=12?`+${dial()} ${n}`:''};
  $('aid').oninput=()=>{$('ae1').textContent='';walk(Math.min(.26,.12+$('aid').value.length*.014),240)};
  $('af1').onsubmit=async e=>{e.preventDefault();if($('ago').disabled)return;const v=read();if(!v){$('ae1').textContent=by==='email'?'That email looks incomplete. Check it once more.':$('ads').value==='IN'?'Indian mobile numbers have ten digits. Check it once more.':'That number looks incomplete. Check it once more.';$('aid').focus();return}
    to=v.toLowerCase();if(to.includes('@')){const b=$('ago');b.disabled=true;b.textContent='One moment';const team=await SEND.door(to);b.disabled=false;b.textContent=shut?'Tell me when it opens':'Next';if(team){location.href=SEND.desk+'#'+encodeURIComponent(to);return}if(!d.open)return}if(shut){$('ago').disabled=true;await asked('',v);$('ago').disabled=false;return}const u=db.users[to];if(u){enter(to,true);return}see('v3');walk(.6);$('anm').value='';$('anm').focus()};
  $('af3').onsubmit=e=>{e.preventDefault();const n=$('anm').value.trim().replace(/\s+/g,' ');if(!n){$('ae3').textContent='Type a name, any name you like.';$('anm').focus();return}$('ae3').textContent='';db.users[to]={name:n,how:to.includes('@')?'Email':'Phone',at:Date.now(),trips:[]};if(db.last)db.users[to].trips=[db.last];SEND.person({kind:'joined',name:n,contact:to,title:db.last?.now.title||''});enter(to)};
  const load=id=>{const u=db.users[id];if(!u)return false;db.me=id;user={id,name:u.name,how:u.how};trips=u.trips;return true},store=()=>{if(user){const u=db.users[user.id];u.name=user.name;u.trips=trips}keep()};
  const enter=(id,back)=>{load(id);keep();setTimeout(()=>self.SYNC?.(),0);const f=next;next=null;if(f)f();paint();$('a4').textContent=(back?'Welcome back, ':"You're in, ")+user.name.split(' ')[0]+'.';$('as4').textContent=why==='save'?'Your trip is saved. You will find it under your name, at the top.':why==='get'?'Your itinerary is ready.':why==='more'?'Build as many trips as you like.'+(back?' The ones you saved are under your name, at the top.':' Your first one is saved under your name, at the top.'):trips.length?'Your trips are under your name, at the top.':'Every trip you build will be waiting under your name, at the top.';see('v4');door.classList.add('open');walk(1,900);setTimeout(()=>man.svg.style.opacity=0,calm.matches?0:950);$('aok').textContent=why==='get'?'Show me the PDF':'Carry on';$('aok').focus({preventScroll:true})};
  $('aok').onclick=()=>d.close();
  // saving
  const toast=(t,b,f)=>{const o=$('toast');o.replaceChildren(el('span','',t));if(b){const x=el('button','',b);x.type='button';x.onclick=()=>{o.hidden=true;f()};o.append(x)}o.hidden=true;void o.offsetWidth;o.hidden=false;clearTimeout(o._t);o._t=setTimeout(()=>o.hidden=true,5200)};
  const key=t=>t.now.title+'|'+t.now.place+'|'+t.now.line,put=()=>{const t0=TRIP.get(),t=t0&&{...t0,id:self.TRIPID||(self.TRIPID=[...crypto.getRandomValues(new Uint8Array(12))].map(x=>x.toString(16).padStart(2,'0')).join(''))};if(!t)return false;self.TALLY?.('saved');self.NOTE?.('saved');SEND.trip(t.id,t,true,TRIP.text(true));if(trips.some(x=>key(x)===key(t)))return true;trips.unshift(copy(t));store();paint();return true};
  const saveIt=()=>{if(user){put();toast('Saved to your trips','See them',()=>location.hash='me')}else openAuth('save',put)};
  {const b=el('button','btn tsv','Save it');b.type='button';b.onclick=saveIt;$('cshare').before(b);$('cshare').classList.add('alt');const c=el('button','tsv','Save it');c.type='button';c.onclick=saveIt;$('tbar').prepend(c)}
  // header button and the page of saved trips
  const acc=el('button');acc.id='acc';acc.type='button';acc.onclick=()=>user?location.hash='me':openAuth('');document.querySelector('.bar nav').append(acc);
  const li=el('li'),lb=el('button');lb.type='button';li.append(lb);lb.onclick=()=>{$('mores').close();user?location.hash='me':openAuth('')};document.querySelector('#mores .rows').prepend(li);
  const paint=()=>{self.GIFT?.back?.(trips.length);const f=user?.name.split(' ')[0]||'';acc.textContent=user?f[0].toUpperCase():'Log in';acc.classList.toggle('me',!!user);user?acc.setAttribute('aria-label','Your trips, '+f):acc.removeAttribute('aria-label');lb.textContent=user?'Your trips':'Log in';
    $('meh').textContent=user?`Your trips, ${f}`:'Your trips';$('men').hidden=!!trips.length;$('meg').replaceChildren(...trips.map(t=>{const l=el('li','tc'),i=new Image,a=el('button'),r=el('button','rm'),k=t.cat||'inspire';i.src=CATS[k].img+'.svg';i.alt='';i.style.setProperty('--x',CATS[k].x);a.type=r.type='button';a.append(el('strong','',t.now.title),el('span','',t.now.place+'. '+t.now.line));a.onclick=()=>{self.TRIPID=t.id||'';TRIP.open(t)};r.setAttribute('aria-label','Remove '+t.now.title);r.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';r.onclick=()=>{const n=trips.indexOf(t);trips.splice(n,1);store();paint();const gone=setTimeout(()=>SEND.untrip(t.id),6000);toast('Trip removed','Undo',()=>{clearTimeout(gone);trips.splice(n,0,t);store();paint()})};l.append(i,a,r);return l}));
    if(user){$('mnm').textContent=user.name;const g=user.how==='Gift';$('mil').textContent=g?'Here with':user.how;$('mid').textContent=g?'A gift'+(self.GIFT?' from '+GIFT.from:''):user.id}$('mdq').textContent=''};
  $('mnc').onclick=()=>{const b=$('mnm'),i=el('input');i.value=user.name;i.maxLength=40;i.setAttribute('aria-label','Your name');i.autocomplete='given-name';b.replaceChildren(i);i.focus();const ok=()=>{if(!i.isConnected)return;user.name=i.value.trim()||user.name;store();paint()};i.onblur=ok;i.onkeydown=e=>{if(e.key==='Enter')ok()}};
  const leave=()=>{const pass=SEND.key();SEND.key('');if(pass)try{if(localStorage.getItem('peripatos.in')==='pass'){localStorage.removeItem('peripatos.in');setTimeout(()=>location.reload(),900)}}catch{}$('ln').value=$('lt').value='';db.me=null;user=null;trips=[];keep();paint();if(self.GIFT){try{localStorage.removeItem('peripatos.gift')}catch{}setTimeout(()=>location.replace('/for/'+GIFT.slug),900);return}location.hash='home'};
  self.MYTRIPS=()=>trips.length;
  $('mout').onclick=()=>{leave();toast('You are logged out')};
  $('mdel').onclick=()=>{const q=$('mdq'),b=el('button','txt','Yes, delete it');b.type='button';b.onclick=async()=>{b.disabled=true;const ok=!SEND.on||await SEND.forget();b.disabled=false;if(!ok){q.replaceChildren('We could not reach our server, so nothing was deleted. Try again in a minute, or write to studioperipatos@gmail.com. ',b);return}delete db.users[user.id];db.last=null;leave();toast('Your account is deleted')};q.replaceChildren('This removes your account and every saved trip from this device, and what this device sent us. It cannot be undone. ',b)};
  // one trip is free on each device. Building or changing anything after that needs an account
  self.GATE=go=>{if(self.TESTING||user||!db.made)return false;openAuth('more',null,go);return true};
  const uid=()=>[...crypto.getRandomValues(new Uint8Array(12))].map(x=>x.toString(16).padStart(2,'0')).join(''),hold=()=>{const t=TRIP.get();return t?{...t,id:self.TRIPID=self.TRIPID||uid()}:null};
  self.MADE=()=>{db.made++;if(TRIP.get()?.said.length===1)self.TRIPID=uid();const t=hold();if(t&&!user)db.last=copy(t);keep();if(t)setTimeout(()=>SEND.trip(t.id,t,user?.how==='Gift',TRIP.text(true)),50);
    // a trip built by somebody who is logged in is kept without asking, and a change replaces the older version
    if(t&&user){const n=trips.findIndex(x=>x.id===t.id);if(n<0)trips.unshift(copy(t));else trips[n]=copy(t);store();paint();if(n<0)setTimeout(()=>toast('Kept in your trips','See them',()=>location.hash='me'),1600)}
    // count the skill and the place, with no name, and put a skill we do not know in the team's queue
    if(t){self.TALLY?.('trips');if(t.said.length>1)self.TALLY?.('changes')}if(t&&t.said.length===1){const x=t.state.k==null?t.state.x:'';self.NOTE?.('built',t);if(x)SEND.skill(x,t.state.place)}};
  self.LEAD=()=>{if(!user)return;if(!$('ln').value)$('ln').value=user.name;if(!$('lt').value&&user.how!=='Gift')$('lt').value=user.id};
  // each trip has a number, and we note on this device whether it was downloaded or emailed
  const rec=()=>{const t=TRIP.get();if(!t)return null;const k=key(t);if(!db.nums[k]){const a='23456789ABCDEFGHJKMNPQRSTUVWXYZ',d=new Date,z=x=>String(x).padStart(2,'0');let r='';const u=crypto.getRandomValues(new Uint8Array(4));u.forEach(v=>r+=a[v%a.length]);db.nums[k]={no:`SP-${z(d.getDate())}${z(d.getMonth()+1)}${z(d.getFullYear()%100)}-${r}`,got:0};keep()}return db.nums[k]};
  self.REC=rec;self.KEEP=keep;self.NUM=()=>rec()?.no||'';self.GOT=()=>{const x=rec();if(x){x.got++;keep();self.TALLY?.('got');self.NOTE?.('got')}};self.TRACK=()=>{const x=rec();return x?[`Trip number: ${x.no}`,x.got?`Itinerary taken: ${x.got===1?'once':x.got+' times'}`:'',x.done?.length?'Arranged so far: '+x.done.join(', '):'',x.stuck?.length?'Stuck on: '+x.stuck.join(', '):'']:[]};self.WHO=()=>user;self.NEEDUSER=(w,f)=>user||self.TESTING?f():openAuth(w,null,f);self.TOAST=toast;
  // someone who just came in through the tester's door already has an account
  try{const n=JSON.parse(localStorage.getItem('peripatos.new'));if(n?.email){localStorage.removeItem('peripatos.new');if(!db.users[n.email])db.users[n.email]={name:n.name,how:n.how||'Email',at:Date.now(),trips:[]};db.me=n.email;keep()}}catch{}
  // somebody with a gift is always logged in as themselves, and never asked for an email
  if(self.GIFT&&!(db.me&&db.users[db.me])){const id='gift:'+GIFT.slug;db.users[id]||={name:GIFT.first,how:'Gift',at:Date.now(),trips:[]};db.me=id;keep()}
  if(db.me)load(db.me);
  paint();
  // saved trips follow the person to another phone, once they are logged in with Google
  self.SYNC=()=>{if(!user||!SEND.key())return;const id=user.id;SEND.mine().then(l=>{if(!user||user.id!==id)return;const have=new Set(trips.map(t=>t.id)),k=new Set(trips.map(key));let n=0;for(const{id,trip}of l)if(!have.has(id)&&trip?.now?.days&&!k.has(key(trip))){trips.push({...trip,id});n++}
    const up=new Set(l.map(x=>x.id));trips.forEach(t=>{if(!t.id)t.id=uid();if(!up.has(t.id))SEND.trip(t.id,t,true,'')});store();if(n)paint()})};SYNC();
  // the gift page sends somebody straight to one of their trips
  try{const o=localStorage.getItem('peripatos.open');if(o){localStorage.removeItem('peripatos.open');const t=trips.find(x=>x.id===o);if(t)setTimeout(()=>{self.TRIPID=t.id;TRIP.open(t)},0);else if(user)location.hash='me'}}catch{}
  const guard=()=>{if(location.hash==='#me'&&!user){location.hash='home';setTimeout(()=>openAuth(''),350)}};addEventListener('hashchange',guard);guard();
}
{ // The hook, the real to-do list and "I'm stuck". Add a skill here to switch it on for that trip.
  // q: the question at the top. sub: the line under it. do: [short name, the job, what to try first]. IN: replaces the entry job for people in India.
  const VISA=['Visa and entry','Check what your passport needs','Look at the embassy page of the country you are going to. Some visas take weeks, so do this before you pay for flights. Read your own government\'s travel advice for the country too.'],THAI=['Visa and entry','Check what your passport needs','Look at the Thai embassy page for your country. Everyone also fills in the free Thailand Digital Arrival Card online, within three days before landing.'],THIN=['Visa and entry','Check the entry rules','On an Indian passport, tourists get up to 30 days without a visa. Everyone also fills in the free Thailand Digital Arrival Card online, within three days before landing. We checked on 31 December 2026, and rules change, so look at the Thai embassy page before you book.'];
  const BODY=['Old injuries and health','Check your body is ready','If you have an old injury, a heart condition or anything you take medicine for, ask your doctor first. Then tell your teacher on day one.'];
  // jobs that are different for one skill: [short name, the job, what to try first]
  const OWN={'Muay Thai':[['Choosing a town','Choose your town','Bangkok, Phuket and Chiang Mai all have gyms that take visitors. Pick the one you would enjoy when you are not training: a big city, a beach or the hills.'],['Finding a gym','Find a gym that takes beginners','Write to three, not one. Ask each: do you train complete beginners, how many people share a trainer, and do I have to spar?'],['Getting a reply from a gym','Get their answer in writing','Ask for the price, the class times, the rest day and which gear they lend. If email goes quiet, try the number on their social page.']]};
  const cover={'Muay Thai':['Insurance','Get insurance that covers Muay Thai','Many travel policies leave out combat sports. Ask the insurer in writing: is Muay Thai training covered?']};
  const build=t=>{const s=self.SKILLOF(t.state.k),pl=t.now.place,near=$('tv').hidden,cat=self.CATOF(s,t.state.k),conf=cat==='meet'||!!self.CONF?.of?.(t.state.k),mix=self.TRIP?.mix?.(),plain=!mix&&!t.state.trail&&!t.state.self&&!conf,hol=plain&&!!REAL.H[s],see1=plain&&!hol&&cat==='inspire',hard=hol?/^(Whale sharks|Antarctica|See Everest|Gorillas|Desert nights|An island holiday)$/.test(s):mix?t.state.mix.some(m=>/^(move|wild)$/.test(self.CATOF(self.SKILLOF(m.k),m.k))):/^(move|wild)$/.test(cat),thai=/Thailand|Koh Tao/.test(pl),IN=self.__c?.home?.code==='IN',land=TRAVEL.land(pl.split(',')[0].trim())||'',here=self.SEE&&!t.state.trail&&!REAL.H[s]?.own?!SEE.away:!!land&&land===self.__c?.home?.name,own=t.state.trail?self.TRAILS[t.state.trail].jobs:OWN[s],J=REAL.risk(pl)==='care'&&!here?[['Is it safe now',"Read your government's travel advice first",'This place was under travel warnings when we last looked, in January 2027. Check again before you pay for anything, and ask your insurer if you would still be covered.']]:[],cv=mix&&t.state.mix.some(m=>self.SKILLOF(m.k)==='Muay Thai')?cover['Muay Thai']:cover[s];
    if(conf)J.push(['Getting a ticket','Get your ticket',"Look on the organiser's own page for early prices and student prices. They usually end weeks before."],['Speaking or presenting',"If you want to speak, check the closing date","It is often months ahead of the event. Read last year's programme to see what they pick."],['An invitation letter','Ask for an invitation letter','Many visas and most reimbursements need one. Ask the organiser as soon as you have a ticket.']);
    else if(t.state.self===2){if(!near)J.push(['Somewhere to stay','Book a small, family-run place','Tell them why you are coming. Hosts often know the right person to ask.']);J.push(['Who to ask','Find three people or shops to visit','Look for recent reviews and photos. Ring before you go, and ask if visitors are welcome.'],...(t.state.roots2?[['What you already know','Collect names, dates and one old photo','Ask at home before you leave. Even a street or a school name helps.']]:[['What it needs','List what you need to buy or borrow','Buy the simplest version there. You can always get a better one later.']]))}
    else if(t.state.self){const d=self.__c.dishOf({...t.state,place:pl}),tn=pl.split(',')[0];if(!near)J.push(['A home with a kitchen','Book a stay with a real kitchen',"Ask the host for a photo of the stove and pans. Ask if guests may cook, and if meat or fish is fine, because some homes are vegetarian."]);J.push(['Choosing the dish','Pick the one dish you will master',`We suggest ${d.n}. One dish done well beats five done once.`],['Places to eat it','Save two places that serve it','Pick busy ones with recent reviews from people who live there. Ask which day they make it. Tell them about any allergy.'],['The market',`Find out when the ${tn} market is best`,'Ask your host which market they use, how early to go and which day it shuts.'])}
    else if(mix){for(const n of mix){const N=n[0].toUpperCase()+n.slice(1);J.push([`Finding a teacher for ${n}`,`Find who teaches ${n} in ${pl.split(',')[0]}`,'Write to three, not one. Ask each: do you teach complete beginners, in which language, and how many learn at once?'])}J.push(['Fitting the classes together','Get the class times to fit together',`Tell each teacher you have another class that day. Ask who can do mornings and who can do afternoons, and get it in writing before you pay anyone.`])}
    else if(own)J.push(...own);else{if(!near)J.push(['Choosing the place','Make sure the place suits you',`${pl.split(',')[0]} is our suggestion. Check that it suits your month and your money before you fix it.`]);
      if(hol)J.push(['The one thing you came for','Book the one thing you would be sorry to miss','Leave the rest open. Ask what happens if the weather is bad, and get the answer in writing.'],['Somewhere to stay','Find a place you like the look of','Read the newest reviews first. Ask what is noisy, what is closed in your month and how far it is on foot.']);
      else if(see1)J.push(['Finding a guide','Find a guide who knows it well','Write to three. Ask what you will really see in your month, how many people go at once and what happens in bad weather.'],['Getting a reply','Get their answer in writing','Ask for the price, the days, what is included, and what happens if they cancel.']);
      else J.push(['Finding a teacher','Find a teacher who takes beginners','Write to three, not one. Ask each: do you teach complete beginners, in which language, and how many learn at once?'],['Getting a reply','Get their answer in writing','Ask for the price, the days, what is included, and what happens if they cancel. If email goes quiet, try the number on their social page.'])}
    if(!near){if(see1)J.push(['Somewhere to sleep','Find a bed close to what you came to see','Ask the guide where people usually stay, and why.']);if(!t.state.self&&!hol&&!see1)J.push(['Travel and class days',`Match your travel to the ${conf?'event':'class'} days`,conf?'Arrive the day before. Late flights and first sessions do not mix.':'Many teachers rest one day a week. Ask which day before you book, so your first full day is not a closed door.'],['Somewhere to sleep','Find a bed you can walk from',conf?'Search the map around the venue. Ask the organiser if they have a hotel rate.':'Search the map around the class, not around the sights. Some teachers have rooms, so ask.']);if(!here)J.push(thai?IN?THIN:THAI:VISA);J.push(cv||['Insurance','Get travel insurance that covers it',hard?'Many policies leave out sports, height and water. Tell the insurer exactly what you will be doing, and ask for a yes in writing.':t.state.self||hol||see1?'Tell the insurer where you are going. Check what it pays if you fall ill or have to cancel the stay.':'Tell the insurer where you are going and what you will be doing there. Check it covers a class being cancelled.'])}
    J.push(...(self.SEE?.job()||[]));if(hard||/dance|tango|flamenco|ballet|salsa|samba/i.test(mix?mix.join():s))J.push(BODY);return J};
  const MAIL='studioperipatos@gmail.com',$=i=>document.getElementById(i),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
  const now=()=>{const t=self.TRIP?.get();if(!t||!t.state)return null;const s=t.state.k==null?'':self.SKILLOF(t.state.k),k=t.state.mix||t.state.trail?'':STORY.KEY[s],d=k&&!(k==='muay-thai'||k==='cooking')?STORY.D[k]:k&&/Thailand/.test(t.now.place)?STORY.D[k]:null;return{t,s,d,J:build(t.state.k==null?{...t,state:{...t.state,k:'x'}}:t)}};
  const n=()=>{const r=self.REC();r.done=r.done||[];r.stuck=r.stuck||[];return r},count=J=>{const d=n().done.filter(x=>J.some(j=>j[0]===x)).length;$('tdn').textContent=d===0?`${J.length} things, all yours to do for free. Tick them off as you go.`:d===J.length?'All done. Go.':`${d} of ${J.length} done`};
  const letter=(j,x)=>{const u=self.WHO?.(),r=n(),L=[`I'm stuck on: ${j[0]}`,'','What I have tried so far: ','',`Trip: ${x.t.now.title}, ${x.t.now.place}. ${x.t.now.line}`,`Starting from: ${$('tfrom').value||'not said'}`,`Trip number: ${r.no}`,r.done.length?'Done so far: '+r.done.join(', '):'',r.stuck.length>1?'Also stuck on: '+r.stuck.filter(k=>k!==j[0]).join(', '):'',u?`From: ${u.name}, ${u.id}`:''].filter((v,i)=>v||i<4);return{s:`Stuck: ${j[0]} (${r.no})`,b:L.join('\n')}};
  const paint=()=>{const x=now(),s=$('tdo');const own=x?.t.now.ai;$('conv').classList.toggle('hook',!!x?.d&&!own);s.hidden=!x;if(!x)return;if(x.d&&!own){$('c1').textContent=x.d.q;$('c3').textContent=`${x.s}, ${x.t.now.place}`;$('c4').textContent=x.d.sub}
    // what the plan has settled already, said out loud, so the list below does not look like all of it
    const S0=x.t.state,pl0=x.t.now.place.split(',')[0],ev=S0.k!=null&&self.CATOF?.(x.s,S0.k)==='meet',N0=(self.TRIP.laid?.()||x.t.now.days).length;
    $('tdd').replaceChildren(...[`Where to go: ${pl0}`,S0.m!=null?'Whether your month is a good one':'The best months to go',N0>1?`How to fit it into ${N0} days, travel included`:'',ev?'What to do each day around the event':S0.trail?'The route, and what to look for at each stop':S0.self?'What to do each day, with no teacher needed':REAL.H[S0.k==null?'':self.SKILLOF(S0.k)]?'An idea for each day':'What to learn each day, in the right order',self.SEE?.list?.length?'What to see while you are there':''].filter(Boolean).map(v=>el('li','',v)));$('hplan').hidden=!!S0.self;
    const J=x.J;count(J);$('tds').replaceChildren(...J.map((j,i)=>{const l=el('li',n().done.includes(j[0])?'ok':''),r=el('div','tdr'),lb=el('label'),c=el('input'),b=el('button','stk1',"I'm stuck"),p=el('div','tdx');c.type='checkbox';c.checked=n().done.includes(j[0]);lb.append(c,el('span','',j[1]));b.type='button';p.id='tdx'+i;p.hidden=true;b.setAttribute('aria-controls',p.id);b.setAttribute('aria-expanded',false);b.setAttribute('aria-label',"I'm stuck: "+j[1]);
      c.onchange=()=>{const q=n();q.done=q.done.filter(k=>k!==j[0]);if(c.checked){q.done.push(j[0]);q.stuck=q.stuck.filter(k=>k!==j[0])}self.KEEP();l.classList.toggle('ok',c.checked);count(J)};
      const tip=el('p');tip.append(el('b','','Try this first'),document.createTextNode(j[2]));const go=el('a','btn','Still stuck? Ask us'),cp=el('button','txt','Copy the message instead'),d=el('div','do');cp.type='button';d.append(go,cp);p.append(tip,d);
      const fill=()=>{const m=letter(j,x);go.href=`mailto:${MAIL}?subject=${encodeURIComponent(m.s)}&body=${encodeURIComponent(m.b)}`;return m};go.href='mailto:'+MAIL;
      const mark=()=>{const q=n();if(!q.stuck.includes(j[0])){q.stuck.push(j[0]);self.KEEP()}};go.addEventListener('click',async e=>{mark();if(self.GIFT?.ask){e.preventDefault();GIFT.ask(j[1]);return}const m=fill(),u=WHO();if(!u||!SEND.on||go.dataset.mail)return;e.preventDefault();if(go.dataset.sent)return;go.dataset.sent=1;go.textContent='Sending';if(await SEND.person({kind:'stuck',name:u.name,contact:u.id,title:j[1],body:m.b,no:self.NUM(),trip:TRIP.text(true)}))go.textContent='Sent. We will write to you';else{delete go.dataset.sent;go.dataset.mail=1;go.textContent='That did not go. Send it by email'}});
      cp.onclick=async()=>{mark();const m=fill();try{await navigator.clipboard.writeText(`To: ${MAIL}\n${m.s}\n\n${m.b}`);cp.textContent=`Copied. Send it to ${MAIL}`}catch{cp.textContent=`Write to ${MAIL}`}setTimeout(()=>cp.textContent='Copy the message instead',6000)};
      b.onclick=()=>{const o=p.hidden;$('tds').querySelectorAll('.tdx').forEach(e=>e.hidden=true);$('tds').querySelectorAll('.stk1').forEach(e=>e.setAttribute('aria-expanded',false));p.hidden=!o;b.setAttribute('aria-expanded',o);if(o)fill()};
      r.append(lb,b);l.append(r,p);return l}))};
  self.HOOK=paint;self.HOOKPDF=()=>{const x=now();return x?{q:x.d?.q,sub:x.d?.sub,todo:x.J.map(j=>[j[1],j[2]]),lead:"Try it yourself first. Stuck on one? Write to us and name it."}:{}};
  addEventListener('home',()=>{if(!$('conv').hidden)paint()});
  // the buttons at the top get a solid back once the page slides under them
  const b=$('tbar');let q=0;addEventListener('scroll',()=>{q=q||requestAnimationFrame(()=>{q=0;const r=b.getBoundingClientRect(),s=b.parentElement?.getBoundingClientRect();b.classList.toggle('stuck',!!r.height&&r.top<40&&s.top<r.top-2)})},{passive:true});
}
{ // Scroll animation. Everything moves with transform and opacity only, from one scroll handler.
  const $=i=>document.getElementById(i),conv=$('conv'),phone=matchMedia('(max-width:820px)'),clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),all=[];
  const words=()=>document.querySelectorAll('[data-still]').forEach(b=>{b.textContent=STILL.on?'Let the page move':'Keep the page still';(b.closest('li')||b).hidden=STILL.own});
  // put a story on the page, or change the one that is there
  self.TELL=(host,k)=>{const i=all.findIndex(s=>s.host===host);if(i>=0)all.splice(i,1);host.hidden=!k;if(k){const s=STORY.mount(host,k);host.classList.toggle('flat',!!flat);all.push(s)}else host.replaceChildren();words();ask()};
  const prog=document.createElement('div');prog.id='prog';prog.setAttribute('aria-hidden','true');prog.hidden=true;document.body.append(prog);
  const LONG=()=>conv.offsetHeight?conv:[...document.querySelectorAll('[data-page=feat],[data-page=muay-thai],[data-page=cooking],[data-page=wine],[data-page=about]')].find(e=>!e.hidden)||null;
  let q=0,flat=null;
  const mode=()=>{const f=STILL.on||innerHeight<470;if(f===flat)return;flat=f;all.forEach(s=>s.host.classList.toggle('flat',f));if(f){document.querySelectorAll('.rv').forEach(open3);$('artb').style.transform='';document.querySelectorAll('.hero .scene').forEach(i=>i.style.translate='')}};
  const run=()=>{q=0;const P=LONG();prog.hidden=!P;if(!P)return;const H=innerHeight,c=P.getBoundingClientRect(),R=flat?[]:all.map(s=>[s,s.host.offsetHeight?s.host.getBoundingClientRect():null]);let more=0;
    prog.style.transform=`scaleX(${clamp(-c.top/Math.max(1,c.height-H)).toFixed(4)})`;
    if(!flat&&-c.top<H){const y=(Math.max(0,-c.top)*(phone.matches?.16:.22)).toFixed(1);if(P===conv)$('artb').style.transform=`translate3d(0,${y}px,0)`;else{const i=P.querySelector('.hero .scene');if(i)i.style.translate=`0 ${y}px`}}
    R.forEach(([s,r])=>{if(!r)return;if(r.top<H&&r.bottom>0){const t=clamp(-r.top/(r.height-H));s.cur+=(t-s.cur)*.24;if(Math.abs(t-s.cur)<.002)s.cur=t;s.tell(s.cur);if(s.cur!==t)more=1}else s.cur=r.top>0?0:1});if(more)ask()};
  const ask=()=>{q=q||requestAnimationFrame(run)};addEventListener('scroll',ask,{passive:true});addEventListener('resize',()=>{mode();ask()});phone.addEventListener('change',()=>all.forEach(s=>s.fit()));new ResizeObserver(ask).observe(document.body);
  // entrances: only what starts below the screen, once
  const open3=e=>{if(!e.classList.contains('rv')||e.classList.contains('in3'))return;io.unobserve(e);e.classList.add('in3');setTimeout(()=>{e.classList.remove('rv','in3');e.style.removeProperty('--dl')},1000)};
  const io=new IntersectionObserver(E=>E.forEach(x=>{if(x.isIntersecting||x.boundingClientRect.top<0)open3(x.target)}),{rootMargin:'0px 0px -7% 0px'});
  const arm=P=>{mode();document.querySelectorAll('.rv').forEach(open3);if(flat||!P)return;const H=innerHeight;[['.band>.head,.tdo>.head,.faq>*,.shout>*,.stk,#moref>h2,.toy>*,.pair>*',0],['#cdays>li',1],['.words>li',1],['.tvc',0],['#tds>li',1],['.fq',1]].forEach(([k,st])=>{let i=0;P.querySelectorAll(k).forEach(e=>{if(e.closest('dialog')||!e.offsetHeight||e.getBoundingClientRect().top<H*.95||e.closest('.rv'))return;e.classList.add('rv');if(st)e.style.setProperty('--dl',(i++%4)*60+'ms');io.observe(e)})})};
  document.addEventListener('focusin',e=>{const r=e.target.closest?.('.rv');if(r)open3(r)});
  const soon=f=>requestAnimationFrame(()=>requestAnimationFrame(f)),old=self.HOOK;self.HOOK=()=>{old?.();const t=TRIP.get();TELL($('ritual'),t&&$('conv').classList.contains('hook')?STORY.KEY[SKILLOF(t.state.k)]:'');soon(()=>{arm(conv);ask()})};
  // keep the page still
  document.addEventListener('click',e=>{const b=e.target.closest('[data-still]');if(!b)return;const v=!STILL.on,here=b.closest('.ritual'),pic=$('pause');STILL.set(v);if(pic&&(pic.textContent.trim()==='Play')!==v)$('mpause').click();if(here)here.scrollIntoView({block:'start'})});
  matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',()=>{mode();words();ask()});mode();
  document.querySelectorAll('[data-story]').forEach(h=>TELL(h,h.dataset.story));words();
  const go=()=>setTimeout(()=>{const P=LONG();if(P!==conv)arm(P);ask()},90);addEventListener('hashchange',go);go();if(self.FEAT[location.hash.slice(1)])openFeat(location.hash.slice(1));
}
// What you'll see. Every trip gets one sight tied to the skill, and the famous places nearby: an afternoon on a short trip, whole days on a longer one.
self.SEE=(()=>{
  // town = the big one, worth a day ; the one for an afternoon. Suggestions only, nothing is booked.
  const T={};`Addis Ababa=the National Museum, home of Lucy;the Merkato market
Ahmedabad=Gandhi's Sabarmati Ashram;the Adalaj stepwell
Alappuzha=a day on the backwaters;Marari beach
Almaty=Big Almaty Lake;the wooden Zenkov Cathedral
Ambalapuzha=the Sree Krishna temple;a day on the Alappuzha backwaters
Amman=the Citadel and the Roman theatre;the ruins of Jerash
Amritsar=the Golden Temple, early and again at night;the flag ceremony at Wagah
Bali=Uluwatu temple at sunset;the rice terraces of Tegallalang
Bavaria=Neuschwanstein Castle;the old centre of Munich
Beirut=the ruins of Byblos;the Jeita Grotto
Bengaluru=Bangalore Palace;Lalbagh garden
Bhubaneswar=the Sun Temple at Konark;the Lingaraj temple from outside
Bologna=the two leaning towers and the porticoes;the mosaics of Ravenna
Buenos Aires=San Telmo and La Boca on foot;Recoleta Cemetery
Busan=Haedong Yonggungsa, the temple by the sea;Gamcheon Culture Village
Cairo=the Pyramids of Giza and the Sphinx;Khan el-Khalili market
Cali=the Cristo Rey viewpoint;the old quarter of San Antonio
Chengdu=the panda research base;the Leshan Giant Buddha
Chennai=the shore temples of Mahabalipuram;Kapaleeshwarar temple in Mylapore
Cheruthuruthy=the Bharathapuzha river at sunset;the Vadakkunnathan temple in Thrissur
Chiang Mai=Wat Phra That Doi Suthep, the temple above the city;the old city temples on foot
Coimbra=the old university and its Joanina Library;the Roman ruins of Conimbriga
Connemara=Kylemore Abbey;Connemara National Park
Cornwall=St Michael's Mount;the cliffs at Land's End
Cremona=the cathedral and its tall tower;the Violin Museum
Crete=the palace of Knossos;the old harbour of Chania
Da Nang=the lanterns of Hoi An;the Marble Mountains
Dahab=Mount Sinai and Saint Catherine's Monastery;the Blue Hole, from the shore
Dakar=Goree Island;the African Renaissance Monument
Delhi=the Taj Mahal in Agra;Humayun's Tomb
Dubai=the Burj Khalifa;the old Al Fahidi quarter and a boat across the Creek
Dublin=the Book of Kells at Trinity College;the cliffs at Howth
Edinburgh=Edinburgh Castle and the Royal Mile;Arthur's Seat
Empuriabrava=the Dali museum in Figueres;the white town of Cadaques
Fez=the old medina and its tanneries;the Bou Inania Madrasa
Florence=the Uffizi Gallery and the cathedral dome;Piazzale Michelangelo at sunset
Freiburg=the Black Forest;Freiburg Minster
Fukuoka=Dazaifu Tenmangu shrine;the evening food stalls by the river
Galle=Galle Fort and its walls at sunset;Unawatuna beach
Galway=the Cliffs of Moher;the old Latin Quarter
Gaziantep=the Zeugma Mosaic Museum;the castle and the copper bazaar
Goa=the old churches of Old Goa;the Fontainhas quarter in Panaji
Haifa=the Bahai Gardens;the old city of Acre
Havana=Old Havana on foot;the Malecon at sunset
Hawaii=Volcanoes National Park;a beach at sunrise
Hoi An=the old town and its lanterns;the My Son temple ruins
Hong Kong=Victoria Peak;the Star Ferry across the harbour
Hyderabad=Golconda Fort;the Charminar and its bazaar
Iga=Iga Ueno Castle;the ancient temples of Nara
Imphal=Loktak Lake and its floating islands;Kangla Fort
Isfahan=Naqsh-e Jahan Square;the Khaju Bridge in the evening
Iwama=Mount Tsukuba;the Aiki Shrine
Izmir=the ruins of Ephesus;the Kemeralti bazaar
Jeonju=the Hanok Village;the Gyeonggijeon shrine
Jodhpur=Mehrangarh Fort;the blue lanes of the old city
Kanchipuram=the Kailasanathar temple;the shore temples of Mahabalipuram
Kannur=St Angelo Fort;Muzhappilangad beach
Kathmandu=Boudhanath stupa;the old squares of Bhaktapur
Kerala=the backwaters of Alappuzha;the old streets of Fort Kochi
Kochi=the backwaters of Alappuzha;Fort Kochi and Mattancherry on foot
Kohima=the Kohima War Cemetery;Khonoma village
Kolhapur=Panhala Fort;the Mahalakshmi temple
Kolkata=the Victoria Memorial;the flower market under Howrah Bridge
Kottakkal=the old streets of Kozhikode;Kozhikode beach at sunset
Krakow=Wawel Castle and the main square;the Wieliczka Salt Mine
Kuchipudi=the Undavalli caves;the Amaravati stupa and museum
Kyoto=the thousand gates of Fushimi Inari, early;the Golden Pavilion
La Chaux-de-Fonds=the International Museum of Watchmaking;the lake town of Neuchatel
Lagos=the Nike Art Gallery;the Lekki Conservation Centre walkway
Lima=the old centre and the San Francisco monastery;the Huaca Pucllana pyramid
Lisbon=the palaces of Sintra;Belem Tower and the Jeronimos Monastery
Lucknow=the Bara Imambara and its maze;the Rumi Darwaza at dusk
Lyon=the old town and its hidden passages;the Fourviere basilica
Madhubani=the painted village of Jitwarpur;the old palaces of Rajnagar
Madurai=the Meenakshi temple, morning and night;Thirumalai Nayakkar palace
Majuli=the old monasteries called satras;a ferry on the Brahmaputra
Montpellier=the Pont du Gard;the old town on foot
Muju=Deogyusan National Park;the Hanok Village in Jeonju
Mumbai=the Elephanta Caves;the Gateway of India and the old stations
Mysuru=Mysore Palace;Chamundi Hill
Naples=the ruins of Pompeii;the Archaeological Museum
New Orleans=the French Quarter;the oak lined Garden District by streetcar
Niigata=Sado Island;the Hakusan shrine
Oaxaca=the ruins of Monte Alban;the Santo Domingo church
Okinawa=Shuri Castle;the Churaumi Aquarium
Osaka=Osaka Castle;the ancient temples of Nara
Palghar=the Vasai Fort;the Elephanta Caves near Mumbai
Penang=the old streets of George Town;Kek Lok Si temple
Pokhara=sunrise over the Annapurnas from Sarangkot;Phewa Lake by boat
Porto=the Ribeira riverside and the Dom Luis bridge;the Douro valley
Pune=Shaniwar Wada;Sinhagad Fort
Puri=the Sun Temple at Konark;the Jagannath temple and the sea
Purulia=the Ajodhya hills;the old temples of Bishnupur
Raghurajpur=the Sun Temple at Konark;the beach at Puri
Ravenna=the mosaics of San Vitale;Dante's tomb
Rio de Janeiro=Christ the Redeemer;Sugarloaf Mountain at sunset
Rishikesh=the evening lamps on the Ganga;the old Beatles Ashram
Rohtak=the Red Fort and old Delhi;Humayun's Tomb in Delhi
Salvador=the old Pelourinho quarter;the Bonfim church
San Sebastian=the bay of La Concha;the Guggenheim Museum in Bilbao
Santiniketan=Tagore's house and museum;the old temples of Bishnupur
Santo Domingo=the old Zona Colonial;the Three Eyes caves
Seoul=Gyeongbokgung Palace;the old lanes of Bukchon
Seville=the Alcazar and the cathedral;Plaza de Espana
Shaolin=the Shaolin Temple and its Pagoda Forest;the Longmen Grottoes
Siena=the Piazza del Campo and the cathedral;the towers of San Gimignano
Singapore=Gardens by the Bay;Chinatown and Little India on foot
Solent=the old warships at Portsmouth;the Isle of Wight
Srikalahasti=the Srikalahasti temple;the hill temple at Tirumala
Srinagar=Dal Lake by shikara;the Mughal gardens
Sringeri=the Sharada temple;the carved temples of Belur and Halebidu
Taipei=the National Palace Museum;Jiufen, the old town in the hills
Tampere=the Pyynikki observation tower;Suomenlinna fortress in Helsinki
Tbilisi=Narikala Fortress and the old town;the old capital, Mtskheta
Thanjavur=the great Brihadeeswara temple;the Maratha palace and its bronzes
Thessaloniki=the White Tower and the waterfront;the monasteries of Meteora
Thrissur=the Vadakkunnathan temple;the Athirappilly falls
Tokyo=Senso-ji temple in Asakusa;Meiji Shrine and its forest
Tromso=the fjords and the northern lights, in season;the Arctic Cathedral
Ubud=the rice terraces of Tegallalang;the Tirta Empul water temple
Udaipur=the City Palace;Lake Pichola by boat
Udupi=the Krishna temple;St Mary's Island
Ujjain=the Mahakaleshwar temple;the ghats of the Shipra in the evening
Uppsala=the cathedral;the Viking mounds of Gamla Uppsala
Utrecht=the canals and the Dom Tower;the Rijksmuseum in Amsterdam
Uttarkashi=the Gangotri temple, in season;the Vishwanath temple
Vadodara=the Laxmi Vilas Palace;the ruins of Champaner
Valencia=the City of Arts and Sciences;the old Silk Exchange
Varanasi=the river at sunrise, by boat;Sarnath, where the Buddha first taught
Venice=St Mark's Square and the Doge's Palace;the Grand Canal by water bus
Vijayawada=the Undavalli caves;the Amaravati stupa and museum
Warangal=the Ramappa temple;the ruined gates of Warangal Fort
Wudang Mountains=the Golden Summit;the Purple Cloud Temple
Yangon=the Shwedagon Pagoda at sunset;the old streets downtown
Yogyakarta=Borobudur, early in the morning;the Prambanan temples
Zanzibar=Stone Town on foot;the beach at Nungwi
Koh Tao=the Koh Nang Yuan viewpoint;John-Suwan viewpoint at sunset
Bizen=Himeji Castle;the Korakuen garden in Okayama
Faenza=the International Museum of Ceramics;the mosaics of Ravenna
Delft=the old canals and the New Church;the Mauritshuis in The Hague
Puebla=the great pyramid of Cholula;the cathedral and the tiled streets
Iznik=the lake and the Roman walls;the Green Mosque in Bursa
Icheon=Gyeongbokgung Palace in Seoul;the Hwaseong Fortress in Suwon
Jingdezhen=the old imperial kiln site;the villages of Wuyuan
Jaipur=Amber Fort;the Hawa Mahal and the City Palace
Ukhrul=the Shirui hills;Loktak Lake
Bishnupur=the terracotta temples;the Rasmancha
Sur=the turtle beach at Ras al Jinz;Wadi Shab
Beypore=Kappad beach;the old streets of Kozhikode
Roskilde=the Viking Ship Museum;the royal tombs in the cathedral
Triberg=the Triberg waterfalls;the Black Forest
Arnhem Land=Kakadu National Park;the rock art at Injalak Hill, with a guide
Haida Gwaii=the old poles at SGang Gwaay, with a guide;the Haida Heritage Centre
Rotorua=the geysers of Te Puia;the redwood forest
Sankheda=the ruins of Champaner;the Laxmi Vilas Palace in Vadodara
Etikoppaka=the Borra Caves;the beach road in Visakhapatnam
Kondapalli=Kondapalli Fort;the Undavalli caves
Seki=Gifu Castle;the thatched village of Shirakawa-go
Solingen=Cologne Cathedral;Burg Castle
Bhojpur=the old squares of Bhaktapur;Boudhanath stupa in Kathmandu
Gallup=the old pueblo of Chaco Canyon;the red rocks outside town
Lightning Ridge=the hot artesian baths;the Chambers of the Black Hand
Cuttack=the Sun Temple at Konark;Barabati Fort
Bidar=Bidar Fort;the madrasa of Mahmud Gawan
Bastar=the Chitrakote falls;a weekly village market
Aranmula=the Parthasarathy temple;the backwaters of Alappuzha
Nagercoil=sunrise at Kanyakumari;Padmanabhapuram Palace
Mannar=the backwaters of Alappuzha;the Krishnapuram Palace
Swamimalai=the great temple at Thanjavur;the Airavatesvara temple at Darasuram
Patan, Nepal=Patan Durbar Square;Boudhanath stupa
Durban=the beachfront at sunrise;the Drakensberg mountains
Narok=the Maasai Mara;the Great Rift Valley viewpoint
Bonwire=the Manhyia Palace Museum in Kumasi;Kejetia market
Pochampally=Golconda Fort;the Charminar in Hyderabad
Patan, Gujarat=the Rani ki Vav stepwell;the Sun Temple at Modhera
Dhaka=Lalbagh Fort;the old river port at Sadarghat
Kanihama=Dal Lake by shikara;the Mughal gardens of Srinagar
Isle of Harris=Luskentyre beach;the standing stones at Callanish
Chinle=Canyon de Chelly;Monument Valley
Cusco=Machu Picchu;the Inca walls of Sacsayhuaman
Teotitlan del Valle=the ruins of Monte Alban;the carved ruins of Mitla
Cappadocia=the painted caves of Goreme;the valleys at sunrise
Bhuj=the white salt desert, the Rann;the Aina Mahal palace
Patiala=Qila Mubarak;the Golden Temple in Amritsar
Ooty=the Nilgiri mountain train;Doddabetta peak
Bukhara=the Ark and the Kalon minaret;the old trading domes
Arimatsu=Nagoya Castle;the old Tokaido street
Tokushima=the Naruto whirlpools;the vine bridge in the Iya valley
Jamnagar=Lakhota Palace on the lake;the Dwarkadhish temple at Dwarka
Bagru=Amber Fort;the Hawa Mahal in Jaipur
Akola=Chittorgarh Fort;the City Palace in Udaipur
Bagh=the painted Bagh Caves;the ruined palaces of Mandu
Abeokuta=Olumo Rock;the Nike Art Gallery in Lagos
Kuala Terengganu=the Crystal Mosque;the Redang islands, in season
Honolulu=the climb up Diamond Head;Pearl Harbor
Shetland=the ancient houses at Jarlshof;the puffins of Sumburgh Head, in season
Reykjavik=the Golden Circle, with its geysers and falls;Hallgrimskirkja church
Montecristi=the beach at Puerto Lopez;the old streets of Quito
Wardha=Gandhi's Sevagram Ashram;the Ajanta Caves
Echizen=Eiheiji temple;Echizen Ono Castle
Istanbul=Hagia Sophia and the Blue Mosque;the Bosphorus by ferry
Xi'an=the Terracotta Army;the old city wall by bicycle
Kannauj=the Taj Mahal in Agra;the Bara Imambara in Lucknow
Marseille=the Calanques;the old port and Notre-Dame de la Garde
Marrakech=the square of Jemaa el-Fnaa at night;the Bahia Palace
Lapland=the northern lights, in season;the Arctic Circle at Rovaniemi
Hangzhou=West Lake;the Lingyin Temple
Dharamshala=the Dalai Lama's temple;Kangra Fort
Nathdwara=Kumbhalgarh Fort;the City Palace in Udaipur
Bhilwara=Chittorgarh Fort;the City Palace in Udaipur
Guruvayur=the elephant camp at Punnathur Kotta, from a distance;Chavakkad beach
Alice Springs=Uluru;Simpsons Gap
Dar es Salaam=Stone Town in Zanzibar;the Village Museum
Puerto Vallarta=the seafront Malecon;the Marietas Islands
Apia=the To Sua ocean trench;Robert Louis Stevenson's house
Nakhon Pathom=the giant Phra Pathom Chedi;the Grand Palace in Bangkok
Mahabalipuram=the Shore Temple;Arjuna's Penance
Palermo=the golden mosaics of Monreale;the Ballaro street market
Rome=the Colosseum and the Forum;the Pantheon and the Trevi Fountain
Aix-en-Provence=the Calanques;Cezanne's studio
Barcelona=the Sagrada Familia;Park Guell
Chania=the old Venetian harbour;the Samaria Gorge, in season
Evora=the Roman temple and the Chapel of Bones;the standing stones at Almendres
Merida=the ruins of Uxmal;the cathedral square and the old mansions
Austin=the State Capitol;Barton Springs
Atlanta=Martin Luther King Jr.'s home and church;the BeltLine path
Kingston=the Bob Marley Museum;the Blue Mountains
Cartagena=the walled old city;the San Felipe fort
Quito=the old centre and its golden church;the middle of the world line
Santiago=San Cristobal Hill;the painted hills of Valparaiso
La Paz=the ruins of Tiwanaku;the city by cable car
Accra=Cape Coast Castle;Makola market
Cape Town=Table Mountain;the Cape of Good Hope
Tunis=the ruins of Carthage;the blue village of Sidi Bou Said
Yerevan=the Temple of Garni and Geghard Monastery;the Cascade at sunset
Baku=the walled old city;the rock carvings of Gobustan
Samarkand=the Registan;the blue tombs of Shah-i-Zinda
Paro=the Tiger's Nest monastery;Paro Dzong
Khon Kaen=Phra Mahathat Kaen Nakhon;the Phu Wiang dinosaur park
Luang Prabang=the Kuang Si falls;Wat Xieng Thong
Siem Reap=Angkor Wat at sunrise;the stone faces of the Bayon
Hue=the Imperial City;the royal tombs along the Perfume River
Malacca=the old Dutch square and Jonker Street;St Paul's Hill
Padang=the Minangkabau houses of Bukittinggi;the old town by the river
Pampanga=the old walled city of Intramuros in Manila;Mount Pinatubo, with a guide
Guangzhou=the Chen Clan Ancestral Hall;Shamian Island
Dali=the Three Pagodas;Erhai Lake
Shanghai=the Bund at night;the Yu Garden
Koyasan=the Okunoin cemetery by lantern;the Danjo Garan temples
Copenhagen=Tivoli Gardens and Nyhavn;Rosenborg Castle
Stockholm=the Vasa warship;the old town, Gamla Stan
Budapest=the Parliament and the Danube at night;the Szechenyi baths
Ballymaloe=the coloured port of Cobh;Blarney Castle
Cardiff=Cardiff Castle;the St Fagans museum
Vienna=Schonbrunn Palace;the State Opera
Gruyeres=Gruyeres Castle;the castle of Chillon
Sarajevo=the old bazaar of Bascarsija;the bridge at Mostar
Split=Diocletian's Palace;the island of Hvar
Karaikudi=the great Chettiar mansions;the Meenakshi temple in Madurai
Kozhikode=Kozhikode beach at sunset;the wooden Mishkal mosque
Mangaluru=the painted St Aloysius Chapel;Panambur beach
Coorg=the Golden Temple at Bylakuppe;Abbey Falls
Guwahati=the rhinos of Kaziranga, in season;the Kamakhya temple
Patna=the ruins of Nalanda;the Bihar Museum
Kottayam=the backwaters at Kumarakom;the old Syrian churches
Shillong=the living root bridges;the Elephant Falls
Bangkok=the Grand Palace and Wat Phra Kaew;Wat Pho and its reclining Buddha
Hanoi=Ha Long Bay;the Old Quarter and Hoan Kiem Lake
Nagano=Zenko-ji temple;Matsumoto Castle
Takamatsu=Ritsurin Garden;the art island of Naoshima
Lanzhou=the Yellow River Iron Bridge;the Bingling Temple caves
Beijing=the Great Wall;the Forbidden City
Chongqing=the carved cliffs of Dazu;Hongya Cave at night
Batumi=the seafront boulevard;the Gonio fortress
Adana=the Roman stone bridge;the Sabanci mosque
Paris=the Eiffel Tower and the Seine;the Louvre
Rennes=Mont Saint-Michel;the old timber houses
Toulouse=the walled city of Carcassonne;the Saint-Sernin basilica
Milan=the Duomo and its roof;Lake Como
Genoa=the Cinque Terre;the old port and its palaces
Treviso=St Mark's Square in Venice;the canals of the old town
Catania=Mount Etna;the Greek theatre at Taormina
Madrid=the Prado Museum;the Royal Palace
Athens=the Acropolis;the old streets of Plaka
Munich=Neuschwanstein Castle;Marienplatz and the old centre
Nuremberg=the Imperial Castle;the old walled city
Fribourg=the old bridges and the cathedral;the old city of Bern
Liege=the steps of Montagne de Bueren;the Grand-Place in Brussels
Salta=the painted hills at Purmamarca;the old centre and its cable car
Bogota=the Gold Museum;Monserrate, above the city
Port Antonio=the Blue Lagoon;the Rio Grande by bamboo raft
Guntur=the Undavalli caves;the Amaravati stupa and museum
Bikaner=Junagarh Fort;the old merchant houses
Villa Tunari=the cloud forest of Carrasco;the Cristo in Cochabamba
Parma=the painted dome of the cathedral;the wooden Farnese Theatre
Paestum=the three Greek temples;the Amalfi Coast
Larnaca=the ruins of Kourion;the church of Saint Lazarus
Ioannina=the monasteries of Meteora;the island in the lake
Ilam=the tea hills of Kanyam;sunrise at Antu Danda
Shodoshima=the Angel Road at low tide;the Kankakei Gorge
Malang=sunrise at Mount Bromo;the Singosari temple
Mito=Kairakuen garden;Hitachi Seaside Park
Phu Quoc=Sao Beach;the sunset market by the sea
Modena=the cathedral and its leaning tower;the porticoes of Bologna
Jabugo=the Aracena caves;the Alcazar in Seville
Alba=the wine villages of Barolo;the Mole in Turin
Pampore=Dal Lake by shikara;the ruined temples of Awantipora
Sambava=the forest of Marojejy, with a guide;the beach at sunset
Kampot=the old hill station at Bokor;the crab market at Kep
Idukki=the arch dam;the tea hills of Munnar
Kollam=Ashtamudi Lake by boat;Thangassery lighthouse
Kuttanad=a day on the backwaters;the old church at Champakulam
Quebec City=the walled old town;Montmorency Falls
Essaouira=the sea walls and the old medina;the square of Jemaa el-Fnaa in Marrakech
Epernay=Reims Cathedral;the Avenue de Champagne
Jerez=the Alcazar in Seville;the old port of Cadiz
Kakheti=the hill town of Sighnaghi;the Alaverdi cathedral
Mendoza=the view of Aconcagua;San Martin Park
London=the Tower of London;Westminster and the South Bank
Tequila=the Tequila volcano;the cathedral in Guadalajara
Bridgetown=Harrison's Cave;Carlisle Bay
Cognac=the old riverside quarter;the old port of La Rochelle
Ica=the oasis of Huacachina;the Nazca Lines viewpoint
Louisville=Churchill Downs;the Muhammad Ali Center
Colombo=the Gangaramaya temple;Galle Fort
Brussels=the Grand-Place;the canals of Bruges
Oviedo=the old hilltop churches of Mount Naranco;the Covadonga lakes
Wayanad=the Edakkal Caves;Chembra Peak
Chaozhou=the Guangji Bridge;Kaiyuan Temple
Uji=the Byodo-in temple;the thousand gates of Fushimi Inari in Kyoto
Darjeeling=sunrise on Kanchenjunga from Tiger Hill;the little mountain train
Nuwara Eliya=World's End on the Horton Plains;the train through the tea hills
Suva=the Fiji Museum;the Colo-i-Suva forest
Cebu=Magellan's Cross and the old fort;the Chocolate Hills of Bohol
Manila=the old walled city of Intramuros;Rizal Park
Ho Chi Minh City=the Cu Chi tunnels;the War Remnants Museum
Chungju=Chungju Lake;Beopjusa temple
Foshan=the Ancestral Temple;the watchtowers of Kaiping
Dijon=the palace of the Dukes;the Hospices in Beaune
Interlaken=the train to Jungfraujoch;the waterfalls of Lauterbrunnen
Edirne=the Selimiye Mosque;the old bridges over the Tunca
Ulaanbaatar=the giant Genghis Khan statue;Gandan Monastery
Mexico City=the pyramids of Teotihuacan;Frida Kahlo's Blue House
Bandung=the Tangkuban Perahu volcano;the old Asia Afrika street
Rizal=the old walled city of Intramuros in Manila;the Angono rock carvings
Cholpon-Ata=the ancient rock carvings;Issyk-Kul lake
Bilbao=the Guggenheim Museum;the old quarter, Casco Viejo
Kilkenny=Kilkenny Castle;the Rock of Cashel
Inverness=Loch Ness and Urquhart Castle;the Culloden battlefield
Stirling=Stirling Castle;the Wallace Monument
Braemar=Balmoral, when it is open;the Cairngorms
Dallas=Dealey Plaza;the Stockyards in Fort Worth
Melbourne=the Great Ocean Road;the lanes and the Queen Victoria Market
Cody=Yellowstone National Park;the Buffalo Bill Center
Calgary=Banff and Lake Louise;the Calgary Tower
Yosemite=Yosemite Falls and the valley floor;Glacier Point, in season
Toba=the Ise Grand Shrine;Mikimoto Pearl Island
Jeju=Seongsan Ilchulbong at sunrise;the Manjanggul lava tube, when it is open
Manama=the old fort, Qal'at al-Bahrain;the Bahrain National Museum
Cambridge=King's College Chapel;the Fitzwilliam Museum
Bremerhaven=the German Emigration Center;the old square in Bremen
Hilo=Volcanoes National Park;Rainbow Falls
Lake Balaton=the Tihany abbey;the old town of Keszthely
Lahti=the ski jump tower;Suomenlinna fortress in Helsinki
Revelstoke=the Meadows in the Sky road, in summer;the railway museum
Morgedal=the Heddal stave church;the Telemark canal
St Moritz=the Bernina railway;the frozen or blue lakes of the Engadin
Longyearbyen=a glacier front by boat, in season;the Svalbard Museum
Kautokeino=the Sami silver gallery at Juhls;the rock carvings at Alta
Leon=the great white cathedral and its roof;the ruins of old Leon
Skaftafell=the Jokulsarlon ice lagoon;the Svartifoss waterfall
Taman Negara=the canopy walkway;the night walk
Wadi Rum=the desert at sunset;Petra
Kharkhorin=the Erdene Zuu monastery;the Orkhon waterfall
Olgii=the Altai mountains;a night with a herding family
Alta=the ancient rock carvings;the Northern Lights Cathedral
Hoedspruit=the Blyde River Canyon;the Kruger park
Yokohama=the Great Buddha of Kamakura;Sankeien Garden
Lisse=the Keukenhof gardens, in spring;the canals of Amsterdam
Bala=the mountain railway up Snowdon;Portmeirion village
Puerto Viejo=Cahuita National Park;the beach at Punta Uva
Tortuguero=the canals by boat;the beach at dusk
Kumai=Camp Leakey in Tanjung Puting;the river at dawn
Husavik=the Godafoss waterfall;the Myvatn lake
Gansbaai=the southern tip of Africa at Cape Agulhas;the cliffs of Hermanus
Ranthambore=Ranthambore Fort;Amber Fort in Jaipur
Leh=Pangong Lake;Thiksey monastery
Musanze=the twin lakes of Burera and Ruhondo;Volcanoes National Park
Drumheller=the Royal Tyrrell Museum;the hoodoos
Atacama Desert=the Valley of the Moon;the El Tatio geysers
Dawson City=the Dome above the river;the old wooden streets
Hanle=Hanle monastery;Pangong Lake
Recife=the hills of Olinda;the old Recife Antigo
Barranquilla=the walled city of Cartagena;the Caribbean Museum
San Juan=the old fort of El Morro;the El Yunque rainforest
Port of Spain=Maracas Beach;the scarlet ibis at Caroni
Herrang=the Vasa warship in Stockholm;the old iron works
New York=the Statue of Liberty and Ellis Island;the Metropolitan Museum
Nashville=the Ryman Auditorium;the Country Music Hall of Fame
Asheville=the Blue Ridge Parkway;the Biltmore house
Oxford=the old colleges and the Bodleian Library;Blenheim Palace
Prague=Prague Castle and Charles Bridge;the Old Town clock
Plovdiv=the Roman theatre;the painted old town
Konya=the tomb of Rumi;the Neolithic town of Catalhoyuk
Tashkent=the Chorsu bazaar;the decorated metro stations
Zaragoza=the Basilica del Pilar;the Aljaferia palace
Lecce=the baroque old town;the white town of Ostuni
Johannesburg=the Apartheid Museum;Vilakazi Street in Soweto
Phnom Penh=the Royal Palace;the Tuol Sleng museum
Kandy=the Temple of the Tooth;Sigiriya rock
Papeete=the island of Moorea;the market on Sunday morning
Leyte=the San Juanico Bridge;the MacArthur landing beach
Palani=the hill temple;the lake at Kodaikanal
Malappuram=the Kottakkunnu hill;Kozhikode beach at sunset
Ernakulam=Fort Kochi and Mattancherry on foot;the Hill Palace
Pathanamthitta=the Aranmula temple;the backwaters of Alappuzha
Mehsana=the Sun Temple at Modhera;the Rani ki Vav stepwell
Shivamogga=Jog Falls;the temple town of Keladi
Granada=the Alhambra;the old Albaicin quarter at sunset
Clarksdale=the Delta Blues Museum;the crossroads
Palakkad=the Palakkad Fort;the Silent Valley forest
Sado=the old gold mine;the tub boats of Ogi
Banjul=Kunta Kinteh Island;the Bijilo forest
Harare=the balancing rocks of Epworth;the ruins of Great Zimbabwe
Oyo=the Osun sacred grove;the Old Oyo National Park
Guadalajara=the Cabanas murals;the town of Tequila
Darwin=Litchfield National Park;Kakadu National Park
Bergen=the Bryggen wharf;the Naeroyfjord
Appenzell=the Aescher cliff and Ebenalp;the abbey library of St Gallen
Leipzig=Bach's church, St Thomas;the old town of Dresden
Ajmer=the shrine of Moinuddin Chishti;the lake at Pushkar
Vrindavan=the Banke Bihari temple;the Taj Mahal in Agra
Jaisalmer=the living fort;the Sam dunes at sunset
Solesmes=the walled old town of Le Mans;the castles of the Loire
Sofia=the Rila Monastery;the Alexander Nevsky Cathedral
Svaneti=the stone towers of Mestia;the village of Ushguli
Calvi=the citadel above the sea;the Scandola coast by boat
Nimmalakunta=the hanging pillar at Lepakshi;the ruined palaces of Penukonda
Kanpur=the Bara Imambara in Lucknow;the brick temple at Bhitargaon
Stratford-upon-Avon=Shakespeare's birthplace;Warwick Castle
Caernarfon=Caernarfon Castle;the mountain railway up Snowdon
Isle of Skye=the Old Man of Storr;Dunvegan Castle
Santiago de Compostela=the cathedral at the end of the Camino;the cape at Finisterre
Oslo=the Vigeland sculpture park;the Opera House roof
Bratislava=the castle and the old town;the ruins of Devin
Bucharest=the Palace of the Parliament;Bran Castle
Belgrade=the Kalemegdan fortress;the old bohemian street, Skadarlija
Zagreb=the Plitvice lakes;the upper old town
Ljubljana=Lake Bled;the castle and the Dragon Bridge
Tirana=the old town of Berat;Skanderbeg Square
Tallinn=the walled old town;Kadriorg Palace
Riga=the Art Nouveau streets;the old town and its market halls
Vilnius=the island castle of Trakai;the old town
Kuala Lumpur=the Petronas Towers;the Batu Caves
Ibadan=Mapo Hall;the Osun sacred grove
Kumasi=the Manhyia Palace Museum;Kejetia market
Asuncion=the Jesuit ruins at Trinidad;the old centre by the bay
Bialystok=the Branicki Palace;the Bialowieza forest
Luxor=the Valley of the Kings;the temple of Karnak
Igatpuri=the Trimbakeshwar temple;the hill forts nearby
Ubon Ratchathani=the cliff paintings at Pha Taem;Wat Thung Si Mueang
Neyyar Dam=the Padmanabhaswamy temple in Thiruvananthapuram;Padmanabhapuram Palace
Coimbatore=the Nilgiri mountain train to Ooty;the Perur temple
Kauai=Waimea Canyon;the Na Pali Coast
Kovalam=the lighthouse at sunset;the Padmanabhaswamy temple
Beppu=the steaming Hells of Beppu;the old town of Yufuin
Tulum=the ruins above the sea;Chichen Itza
Yakushima=the ancient cedars of Shiratani;the Ohko waterfall
Toyota=Nagoya Castle;the Toyota museum in Nagoya
Perugia=the basilica of St Francis in Assisi;the underground fortress
Reggio Emilia=the Castle of Canossa;the painted dome in Parma
Stuttgart=the Mercedes-Benz Museum;Ludwigsburg Palace
Helsinki=Suomenlinna fortress;the white cathedral and the market square
Snowdonia=the top of Snowdon, by train or on foot;Caernarfon Castle
Serengeti=the Ngorongoro Crater;the Olduvai Gorge museum
Mathura=the Taj Mahal in Agra;the river ghats at evening
Bunol=the City of Arts and Sciences in Valencia;Bunol Castle
Black Rock City=Pyramid Lake;the old streets of Virginia City
Glastonbury=Glastonbury Tor and the abbey;Wells Cathedral
Wadi Musa=Wadi Rum;Little Petra
Kanazawa=Kenrokuen garden;the thatched village of Shirakawa-go
Giverny=the Louvre in Paris;Rouen Cathedral
Dessau=the garden kingdom of Worlitz;the Brandenburg Gate in Berlin
Thiruvananthapuram=Padmanabhapuram Palace;the Padmanabhaswamy temple
Montgomery=the Rosa Parks Museum;the bridge at Selma
Bodh Gaya=the ruins of Nalanda;the hill at Rajgir
Geneva=the Jet d'Eau and the old town;the castle of Chillon
Olympia=the temple of Apollo at Bassae;the old town of Nafplio
Matamata=the geysers of Rotorua;the Waitomo glowworm caves
Ambalangoda=Galle Fort;the turtle beaches of the south coast
Las Vegas=the Grand Canyon;Red Rock Canyon
Doha=the Museum of Islamic Art;Souq Waqif in the evening
Vancouver=Stanley Park;the mountains at Whistler
Berlin=the Brandenburg Gate and the Reichstag;the East Side Gallery
Cannes=the old town of Antibes;the lavender or lemon hills behind Nice
Annecy=the lake and the old canals;Mont Blanc from Chamonix
Cologne=Cologne Cathedral;the castles of the Rhine
Eindhoven=the Van Abbemuseum;the canals of Utrecht
Linz=the Mauthausen Memorial;the old lake town of Hallstatt
Basel=the Kunstmuseum;the old town and the Rhine
Frankfurt=the Romerberg square;Heidelberg Castle
Hay-on-Wye=the bookshops and the castle;the Brecon Beacons
Boston=the Freedom Trail;Harvard Yard
St. Gallen=the abbey library;the Aescher cliff and Ebenalp
Thattekad=the Athirappilly falls;Fort Kochi and Mattancherry on foot
The Alps=the Matterhorn from Zermatt;the train to Jungfraujoch
Murano=St Mark's Square and the Doge's Palace;the coloured houses of Burano
Satpura=the Bhimbetka rock shelters;the hill temples of Pachmarhi
Varkala=the cliff at sunset;the Padmanabhaswamy temple in Thiruvananthapuram
Spiti=Key Monastery;the ancient Tabo Monastery
Kutch=the white salt desert, the Rann;the ruined city of Dholavira
Bir=the Baijnath temple;the Dalai Lama's temple in Dharamshala
Gulmarg=the gondola up Apharwat;Dal Lake by shikara
Hampi=the Virupaksha and Vittala temples;sunset from Matanga Hill
Mashiko=the shrines of Nikko;the old pottery street
Himachal=the old Mall Road in Shimla;the Hidimba temple in Manali
Pondicherry=Auroville and its golden dome;the French Quarter by bicycle
Slovenia=Lake Bled;the Postojna Cave
Andaman Islands=the Cellular Jail;Radhanagar beach at sunset
Thekkady=Periyar Lake by boat;the tea hills of Munnar
Chikkamagaluru=the carved temples of Belur and Halebidu;Mullayanagiri peak
Mongolia=the giant Genghis Khan statue;Gandan Monastery
Thailand=the Grand Palace and Wat Phra Kaew;Wat Pho and its reclining Buddha
Nashik=the Trimbakeshwar temple;the Pandavleni caves
Phuket=the Big Buddha;the islands of Phang Nga Bay
Weligama=Galle Fort;the palm beaches of Mirissa
Khurja=the Taj Mahal in Agra;the old potters' lanes
Huila=the stone statues of San Agustin;the Tatacoa desert
Lofoten=the fishing village of Reine;the Viking museum at Borg
Kodaikanal=the hill temple at Palani;the lake and Coaker's Walk
Kalymnos=the island of Telendos by boat;the old town of Chora
Saharanpur=the evening lamps on the Ganga at Haridwar;the Shakumbhari temple
Grasse=the old town of Nice;the hill village of Gourdon
Firozabad=the Taj Mahal in Agra;the glass market
Sanganer=Amber Fort in Jaipur;the old Jain temple
Carrara=the leaning tower of Pisa;the marble quarries at Colonnata
Himachal Pradesh=the old Mall Road in Shimla;the Hidimba temple in Manali
Niseko=the canal at Otaru;the slopes of Mount Yotei
Ha Giang=the Ma Pi Leng pass;the old palace of the Hmong king
Krabi=the islands of Phang Nga Bay;Railay beach
Sinharaja=Galle Fort;a forest waterfall with your guide
Tuscany=the Uffizi Gallery and the cathedral dome in Florence;the towers of San Gimignano
South Luangwa=Victoria Falls;the river at sunset
St Petersburg=the Hermitage;Peterhof
Memphis=the National Civil Rights Museum;Graceland
Bern=the train to Jungfraujoch;the old town and its clock tower
Bhiwani=the Red Fort and old Delhi;the Star Monument
Amsterdam=the Rijksmuseum and the Van Gogh Museum;the canals by boat
Tel Aviv=the old city of Jerusalem;old Jaffa
Gili Air=the crater lake of Mount Rinjani, from the viewpoint;the island on foot at sunset
Lakshadweep=the lighthouse on Minicoy;the lagoon by boat
Gili Islands=the crater lake of Mount Rinjani, from the viewpoint;the island on foot at sunset
Rameswaram=the great temple corridors;the ghost town of Dhanushkodi
Kalpitiya=the ruins of Anuradhapura;the old Dutch fort
Munnar=the top of Eravikulam National Park;the tea hills
Girona=the Sagrada Familia in Barcelona;the old walls and the cathedral
Iten=the flamingos of Lake Bogoria;the edge of the Kerio Valley
St Andrews=Edinburgh Castle and the Royal Mile;the ruined cathedral
Ludhiana=the Golden Temple in Amritsar;the old fort
Kaunas=the island castle of Trakai;the old town and its castle
Rourkela=the Khandadhar falls;the Vedvyas temple
New Zealand=the geysers of Rotorua;the harbour in Auckland by ferry
Shimla=the toy train from Kalka;the old Mall Road
Los Angeles=the Getty Center;the Griffith Observatory
Agartala=the rock faces of Unakoti;Ujjayanta Palace
Lisses=the Eiffel Tower and the Seine;the palace at Fontainebleau
Lanzarote=the volcanoes of Timanfaya;the caves of Jameos del Agua
Montreal=the old town of Quebec City;Old Montreal and the basilica
Koh Phangan=the islands of Ang Thong;the Phaeng waterfall
Aamby Valley=the Karla caves;Lohagad Fort
Queenstown=Milford Sound;the old gold town of Arrowtown
Baramati=Shaniwar Wada in Pune;the Morgaon Ganesha temple
Arizona=the Grand Canyon;the red rocks of Sedona
Pushkar=the City Palace in Jaipur;the Brahma temple and the lake
Meghalaya=the living root bridges;the clear river at Dawki
Nurburg=Eltz Castle;the Rhine at Koblenz
Oregon=the Columbia River Gorge;Crater Lake, in season
Auroville=the shore temples of Mahabalipuram;the French Quarter in Pondicherry
Kodanad=the Athirappilly falls;the Kalady ashram
Wales=Caernarfon Castle;Cardiff Castle
Lyme Regis=the Jurassic Coast at Durdle Door;the old harbour wall, the Cobb
Dholavira=the white salt desert, the Rann;the fossil park nearby
Zakopane=the Morskie Oko lake;the wooden houses of the old street
Sri Lanka=Sigiriya rock;the Temple of the Tooth in Kandy
Provence=the Pont du Gard;the Popes' palace in Avignon
Baroda=the ruins of Champaner;the Laxmi Vilas Palace
Samoa=the To Sua ocean trench;Robert Louis Stevenson's house
Tiruppur=the Nilgiri mountain train to Ooty;the Avinashi temple
Madeira=the peaks from Pico do Arieiro;the old town of Funchal
Sakai=the ancient temples of Nara;the giant Daisen tomb
Channapatna=Mysore Palace;the rocks of Ramanagara
Brittany=Mont Saint-Michel;the standing stones at Carnac
Weifang=Mount Tai;the old town of Qingzhou
Ladakh=Pangong Lake;Thiksey monastery
Finland=Suomenlinna fortress in Helsinki;the white cathedral and the market square
Iceland=the Golden Circle, with its geysers and falls;Hallgrimskirkja church
Islay=the standing stones on Jura or Islay;the ruined chapel at Finlaggan
Galicia=the cathedral of Santiago de Compostela;the Tower of Hercules
Nagaland=Khonoma village;the Kohima War Cemetery
Nepal=the old squares of Bhaktapur;Boudhanath stupa
Indore=the ruined palaces of Mandu;the Rajwada palace
Essen=Cologne Cathedral;the Zollverein coal mine
Irinjalakuda=the Athirappilly falls;the Koodalmanikyam temple
Silverstone=the old colleges of Oxford;Stowe gardens
Sheffield=Chatsworth House;the Peak District
Milwaukee=the skyline of Chicago;the winged art museum by the lake
Dartmoor=Tintagel Castle;the stone bridge at Postbridge
Dehradun=the evening lamps on the Ganga at Rishikesh;the Forest Research Institute
Switzerland=the train to Jungfraujoch;the lake and old bridge of Lucerne
Mawlynnong=the clear river at Dawki;the living root bridge at Riwai
Ikaria=the monastery at Theoktisti;the beach at Seychelles, by boat
Sikkim=Rumtek Monastery;Tsomgo Lake
Costa Rica=the Arenal volcano;Manuel Antonio National Park
Kudumbashree villages=the backwaters of Alappuzha;the old streets of Fort Kochi
Chandigarh=the toy train from Kalka to Shimla;the Rock Garden
Araku=the Borra Caves;the coffee museum
Salamanca=the walls of Avila;the Plaza Mayor and the old university
Byron Bay=the lighthouse at sunrise;the rainforest at Minyon Falls
Sydney=the Blue Mountains;the Opera House and the Harbour Bridge
Antwerp=the canals of Bruges;the cathedral and its Rubens paintings
Stoke-on-Trent=Chatsworth House;the bottle kilns at Middleport
Shigaraki=the thousand gates of Fushimi Inari in Kyoto;the Miho Museum
Chartres=the palace of Versailles;the blue windows of the cathedral
Seattle=Mount Rainier;Pike Place Market
Limoges=the caves of Lascaux;the old butchers' street
Athangudi=the Meenakshi temple in Madurai;the great Chettiar mansions
Ledbury=the cathedral and map at Hereford;the black and white old town
Vermont=the Green Mountains;the lake at Burlington
Devon=the cliffs of the Jurassic Coast;Exeter Cathedral
High Wycombe=Windsor Castle;Hughenden house
Sorrento=the ruins of Pompeii;the marina at sunset
Seiffen=the old town of Dresden;the toy museum
Maine=Acadia National Park;the lighthouse at Portland Head
San Francisco=the redwoods of Muir Woods;the Golden Gate Bridge on foot
Mittenwald=Neuschwanstein Castle;the painted houses and the violin museum
Detroit=the Henry Ford Museum;the Diego Rivera murals
Taxco=the pyramids of Teotihuacan;the pink church of Santa Prisca
Idar-Oberstein=the Porta Nigra in Trier;the church in the rock
Aligarh=the Taj Mahal in Agra;the old fort
Hereford=the book town of Hay-on-Wye;the cathedral and its old map
Leeds=York and its great Minster;Kirkstall Abbey
Nairobi=the Great Rift Valley viewpoint;Nairobi National Park
Bruges=the old city of Ghent;the Belfry and the canals
Idrija=Lake Bled;the old mercury mine
Aubusson=the caves of Lascaux;the tapestry museum
Lancaster=the Liberty Bell in Philadelphia;the covered bridges
Bishkek=Issyk-Kul lake;the Ala Archa gorge
Cork=the Rock of Cashel;the English Market
Cuenca=the Inca ruins at Ingapirca;the blue domed cathedral
Ramanagara=Mysore Palace;the granite hills
Hakata=Dazaifu Tenmangu shrine;the evening food stalls by the river
Mainz=Heidelberg Castle;the cathedral and Gutenberg's Bible
Chateau-d'Oex=the castle of Chillon;Gruyeres Castle
Hamburg=the old town of Lubeck;the red warehouse district
Bo Sang=Wat Phra That Doi Suthep, the temple above the city;the old city temples of Chiang Mai
Dharmavaram=the hanging pillar at Lepakshi;the silk weavers' lanes
Omiya=Senso-ji temple in Tokyo;the Hikawa shrine
Kanyakumari=Padmanabhapuram Palace;the meeting of three seas at sunset
Harbin=the Siberian Tiger Park;the Saint Sophia church
Transylvania=Bran Castle;the walled old town of Sighisoara
Salt Lake City=the arches at Moab;the Great Salt Lake
Portland=the Columbia River Gorge;the Japanese garden
Falmouth=St Michael's Mount;Pendennis Castle
Shenzhen=Victoria Peak in Hong Kong;the old town of Dapeng
Yorkshire=York and its great Minster;the ruins of Bolton Abbey
Kyzyl-Tuu=Issyk-Kul lake;the Fairy Tale canyon
Mount Athos=the White Tower and the waterfront in Thessaloniki;the monasteries from the water, by boat
Angouleme=the caves of Lascaux;the painted walls of the town
Seeboden=the Grossglockner road, in season;the lake at sunset
Lodz=the old town of Warsaw;Piotrkowska Street
Bristol=the Roman Baths in Bath;the Clifton bridge
The Hague=the windmills at Kinderdijk;the Mauritshuis
Mont Saint-Michel=the walled port of Saint-Malo;the abbey at night
Guayaquil=the beach at Puerto Lopez;the painted hill of Las Penas
Loire Valley=the castle of Chambord;the castle of Chenonceau
Anand=the ruins of Champaner;the Amul museum
Guerande=the standing stones at Carnac;the walled old town
Kalamata=the ruins of Ancient Messene;the old castle at sunset
Kansas City=the National WWI Museum;the jazz district at 18th and Vine
Drakensberg=the rock paintings at Giant's Castle;the Royal Natal valley
Bordeaux=the great dune of Pilat;the old riverside and its mirror of water
Texas=the Alamo in San Antonio;the State Capitol in Austin
Toronto=Niagara Falls;the CN Tower
Marbella=the Alhambra in Granada;the white old town
Miami=the Everglades;the Art Deco houses of South Beach
Sao Paulo=the painted alley of Beco do Batman;the art museum on Avenida Paulista
Baltimore=the museums and monuments of Washington;the old harbour
Medellin=the rock at Guatape;the escalators and murals of Comuna 13
San Diego=the cliffs of La Jolla;Balboa Park
Eton=the Tower of London;Windsor Castle
Zurich=the lake and old bridge of Lucerne;the old town
Jyvaskyla=Suomenlinna fortress in Helsinki;the Alvar Aalto museum
Moab=Arches National Park;Dead Horse Point at sunset
Baja California=the old missions;the wine valley of Guadalupe
Whistler=Stanley Park in Vancouver;the gondola between the peaks
Mallorca=the cathedral at Palma;the lighthouse at Formentor
Manchester=the walled city of Chester;the John Rylands Library
Heerenveen=the canals of Amsterdam;the old town of Sneek
Aachen=Cologne Cathedral;Charlemagne's cathedral
Cabo San Lucas=the desert town of Todos Santos;the Arch by boat
Fontainebleau=the Eiffel Tower and the Seine;the palace
Ouray=the cliff houses of Mesa Verde;the old mining town of Silverton
Chamonix=the cable car to the Aiguille du Midi;the Mer de Glace
Namche Bazaar=the Tengboche monastery;the first view of Everest
Cortina d'Ampezzo=the three peaks of Lavaredo;the Lake of Misurina
Pembrokeshire=the puffins of Skomer, in season;St Davids Cathedral
Monteverde=the Arenal volcano;the cloud forest on foot
Aberdeen=Balmoral, when it is open;Dunnottar Castle
Patagonia=the Perito Moreno glacier;the lakes below Fitz Roy
Venice Beach=the Getty Center;the pier at Santa Monica
Gran Canaria=the dunes of Maspalomas;the old quarter of Vegueta
Tarifa=the Rock of Gibraltar;the Roman town of Baelo Claudia
Orlando=the Kennedy Space Center;the springs at Wekiwa
Laguna Beach=the mission at San Juan Capistrano;the coast path at sunset
Dover=Canterbury Cathedral;the white cliffs and the castle
Coron=Kayangan Lake;Mount Tapyas at sunset
Halong Bay=the old streets of Hanoi;Sung Sot Cave
Ontario=Niagara Falls;Algonquin Park
Anchorage=the glaciers of Kenai Fjords, in season;the Alaska Native Heritage Center
Auckland=the geysers of Rotorua;the harbour by ferry
Southampton=Stonehenge;the walled old town
Como=the Duomo and its roof in Milan;the village of Bellagio
Omarama=Mount Cook;the Clay Cliffs
Albuquerque=the old pueblo of Taos;the old town and its church
Lillehammer=the open air museum at Maihaugen;the Olympic ski jump
Innsbruck=Schonbrunn Palace in Vienna;the Golden Roof and the old town
Davos=the Bernina railway;the lake
Huacachina=the Nazca Lines viewpoint;the dunes at sunset
Highlands=Loch Ness and Urquhart Castle;the valley of Glencoe
Kruger=the Blyde River Canyon;a drive at first light
Dornach=the old town of Basel;the Goetheanum
San Jose=the Arenal volcano;the National Theatre
Eugene=Crater Lake, in season;the coast at Heceta Head
Sussex=the cliffs of the Seven Sisters;the Royal Pavilion in Brighton
Levens=the lakes at Windermere;Sizergh Castle
Christchurch=Mount Cook;the punts on the Avon
Lambourn=Stonehenge;the white horse at Uffington
Broome=the Horizontal Falls;Cable Beach at sunset
Arcachon=the old riverside in Bordeaux;the great dune of Pilat
Mauna Kea=Volcanoes National Park;the black sand of Punaluu
Panama City=the Panama Canal at Miraflores;the old Casco Viejo
Ratnapura=Sigiriya rock;the gem street in the morning
Reading=Windsor Castle;the Thames at Sonning
Kamikatsu=the Naruto whirlpools;the terraced rice fields
Chicago=the river and its towers by boat;the Art Institute
Wuppertal=Cologne Cathedral;the hanging railway
Blackpool=the lakes at Windermere;the Tower and its ballroom
Verona=the Grand Canal in Venice;the Roman arena
Bletchley=the old colleges of Oxford;the codebreakers' huts
Plum Village=the caves of Lascaux;the wine town of Saint-Emilion
Matsuyama=the art island of Naoshima;the old Dogo bathhouse
Santa Fe=the old pueblo of Taos;the Georgia O'Keeffe Museum
Zug=the lake and old bridge of Lucerne;the old town at sunset
Stanford=the Golden Gate Bridge;the Rodin sculptures on campus
Lausanne=the castle of Chillon;the Olympic Museum
Princeton=the Statue of Liberty and Ellis Island;the old campus on foot
Lake Geneva=the skyline of Chicago;the lake shore path
Montreux=the train to Jungfraujoch;the castle of Chillon
Antibes=the old town of Nice;the Picasso museum
Zermatt=the Gornergrat railway;the Matterhorn from the village at sunrise
Carlsbad=Balboa Park in San Diego;the flower fields, in spring
Phoenix=the Grand Canyon;the Desert Botanical Garden
Normandy=Mont Saint-Michel;the landing beaches
Cape Canaveral=the Kennedy Space Center;the wild shore of Canaveral
Nicoya=the turtle beach at Ostional, in season;the old white church
Samso=the old Viking town of Aarhus;the lighthouse at the north end
Findhorn=Loch Ness and Urquhart Castle;the Culloden battlefield`.split('\n').forEach(l=>{const[a,b]=l.split('=');T[a]=b.split(';')});
  // towns where the big one is in town, so it also fits a short trip
  const IN=new Set('Bangkok,Thailand,Paris,London,New York,Tokyo,Kyoto,Seoul,Rome,Istanbul,Chiang Mai,Barcelona,Madrid,Athens,Singapore,Hong Kong,Dubai,Amritsar,Varanasi,Jaipur,Udaipur,Jodhpur,Hyderabad,Mysuru,Madurai,Thanjavur,Kolkata,Edinburgh,Prague,Budapest,Vienna,Florence,Siena,Seville,Granada,Fez,Marrakech,Rio de Janeiro,Buenos Aires,Havana,Lima,Kathmandu,Luang Prabang,Siem Reap,Luxor,Isfahan,Cologne,Taipei,Kuala Lumpur,Copenhagen,Stockholm,Krakow,Tbilisi,Samarkand,Yangon,Osaka,Berlin,Milan,Venice,Galle,Penang,Malacca,Lucknow,Kanazawa,Bukhara,Jaisalmer,Bikaner,Mexico City,Puri,Goa,Varkala,Hampi,Amman,Bologna,Coimbra,Dublin,Haifa,Iga,Kanchipuram,Kandy,Porto,Purulia,San Sebastian,Santiniketan,Shaolin,Santiago,Sringeri,Srikalahasti,Tampere,Thessaloniki,Thrissur,Utrecht,Okinawa,Iznik,Faenza,Delft,Patiala,Abeokuta,Wardha,Bhilwara,Nakhon Pathom,Quito,Khon Kaen,Karaikudi,Fribourg,Liege,Modena,Alba,Essaouira,Ica,Colombo,Brussels,Cebu,Dijon,Dallas,Bremerhaven,Lahti,Kautokeino,Wadi Rum,Ranthambore,Oxford,Lecce,Harare,Leipzig,Vrindavan,Nimmalakunta,Stratford-upon-Avon,Bucharest,Tulum,Stuttgart,Glastonbury,Montgomery,Geneva,Annecy,Frankfurt,St. Gallen,Jamnagar,Rameswaram,Baltimore,Manchester'.split(',').filter(x=>x!=='Mexico City'&&x!=='Puri'));
  // the city most people fly home through, so a longer trip can end with a day there
  const GATE={Thailand:'Bangkok',Japan:'Tokyo',Italy:'Rome',France:'Paris',Spain:'Madrid','the UK':'London',Greece:'Athens',Egypt:'Cairo',Turkey:'Istanbul',Mexico:'Mexico City',Vietnam:'Hanoi',Portugal:'Lisbon',Ireland:'Dublin','South Korea':'Seoul',Malaysia:'Kuala Lumpur',Nepal:'Kathmandu',Argentina:'Buenos Aires',Morocco:'Marrakech',Georgia:'Tbilisi',Austria:'Vienna',Germany:'Berlin',Belgium:'Brussels',Hungary:'Budapest',Czechia:'Prague',India:'Delhi',Taiwan:'Taipei',Philippines:'Manila',Sweden:'Stockholm',Denmark:'Copenhagen',Colombia:'Bogota',Peru:'Lima',Cambodia:'Siem Reap',Finland:'Helsinki',Norway:'Oslo',England:'London',Wales:'London',Scotland:'London'};
  // things to know before one of these: shown with the to-do list
  const TIP={'the Grand Palace':'The Grand Palace asks for covered shoulders and knees, sells its last tickets in the middle of the afternoon, and can close for royal events.','Machu Picchu':'Machu Picchu tickets are timed and can sell out weeks ahead.','the Alhambra':'Alhambra tickets are timed and often sell out.','the Sagrada Familia':'Sagrada Familia tickets are timed and often sell out.','the Taj Mahal':'The Taj Mahal is closed on Fridays.','the Uffizi':'The Uffizi is closed on Mondays.','the Louvre':'The Louvre is closed on Tuesdays.','the Rijksmuseum':'Amsterdam museum tickets are timed, so book them before you go.'};
  // skill = when | what. {c} is the town.
  const K={};`Kickboxing=eve|A night of real fights, sitting close enough to hear the kicks
Boxing=eve|A local fight night
Thai cooking=am|The morning market with your teacher, then class
Thai massage=pm|Wat Pho or a temple school, where the old teaching charts are kept
Thai classical dance=eve|A full Khon masked dance or classical show
Surfing=pm|The best local surfers, from the rocks or the cliff
Pottery=pm|The oldest kiln you can visit, and the shelves of someone who has done this for forty years
Kalaripayattu=eve|A full kalari demonstration, with swords and shields
Bread=am|A bakery at dawn, when the first loaves come out
Tango=eve|A milonga, sitting out the first hour just to watch
Milonga=eve|A second milonga, across town
Flamenco=eve|A small flamenco room, with no microphones
Sevillanas=eve|A small flamenco room, with no microphones
Flamenco guitar=eve|A small flamenco room, sitting on the guitarist's side
Fado=eve|A fado house, where nobody talks while they sing
Fado and guitar=eve|A fado house, where nobody talks while they sing
Portuguese guitar=eve|A fado house, sitting near the guitars
Samba=eve|A samba school rehearsal, if one is on
Samba drumming=eve|A samba school rehearsal, standing near the drums
Capoeira=eve|An open roda in the street or at the school
Salsa=eve|A club where people come to dance, not to be seen
Colombian salsa=eve|A salsa club where the regulars are twice your age
Cuban salsa=eve|A live band and a full floor
Kathakali=eve|A Kathakali performance, coming early to watch the make-up
Theatre and Kathakali make-up=eve|A Kathakali performance, coming early to watch the make-up
Mohiniyattam=eve|A Mohiniyattam or Kathakali performance
Theyyam=eve|A real Theyyam at a village shrine, if it is the season, which runs through the dry months
Koodiyattam=eve|A Koodiyattam performance by lamplight, if one is on
Bharatanatyam=eve|A full Bharatanatyam recital, start to finish
Classical dance=eve|A full recital, start to finish
Odissi=eve|A full Odissi recital
Kathak=eve|A Kathak evening with live tabla
Balinese dance=eve|A temple courtyard dance at dusk
Indian music=eve|A long evening concert, sitting on the floor
Karnatic singing=eve|A full Carnatic concert, called a kutcheri
Sumo=am|Morning practice at a stable that takes visitors, or a tournament day if one is on
Judo=am|A practice at the Kodokan, from the visitors' seats
Karate=eve|A demonstration or a grading at an old dojo
Kung fu=eve|A school demonstration
Taekwondo=eve|A demonstration team, if they are performing
Lucha libre=eve|A night at the wrestling, masks and all
Mongolian wrestling=pm|A wrestling day, if one is on
Oil wrestling=pm|A wrestling field, or the tournament if it is the season
Wrestling=eve|A bout in the wrestling pit, if one is on
Kushti=eve|A bout in the wrestling pit, if one is on
Football=eve|A real match, in the home end
Cricket=pm|A real match, or a morning of park cricket if there is none
Sushi=am|The fish market early, then a counter where you can watch the hands
Ramen and noodles=eve|Three small bowls in three small shops
Pizza=eve|The old pizza ovens at the busiest hour
Pasta=am|A shop where pasta is still rolled by hand in the window
Gelato=eve|Two old gelato counters, one scoop at each
Olive oil=pm|A working mill and groves older than any building nearby
Cheese=pm|A cellar where the wheels are turned by hand
Parmesan making=am|A dairy at the hour the curd is lifted
Wine making=pm|A second cellar, one that does it differently from your teacher
Champagne making=pm|The chalk cellars under the town
Port wine=pm|The old port lodges across the river
Whisky=pm|A working distillery and its warehouse
Sake=pm|An old brewery, tasted room by room
Coffee=pm|A plantation walk under the shade trees
Tea=am|The pickers at work, early
Matcha making=pm|A tea house where someone makes it for you
Chocolate=pm|A cacao farm or an old grinding stone still in use
Spices=pm|A spice garden, and the old warehouses
Kerala sadya=pm|A feast being cooked for hundreds, if a temple or a wedding will let you watch
Biryani=eve|Two rival biryani houses, one plate at each
Weaving=pm|A weaver's home, with the loom running
Block printing and dyeing=pm|The river or the yard where the cloth is washed and dried
Glassblowing=pm|A furnace at full heat, and the glass museum
Murano glass=pm|A furnace at full heat, and the glass museum
Jewellery=pm|A palace or museum collection of old jewels
Violin making=eve|A concert played on old local instruments
Instrument making=eve|A concert played on old local instruments
Calligraphy=pm|A mosque, temple or museum where the great lettering still hangs
Woodwork=pm|An old wooden temple, looking only at the joints
Japanese joinery=pm|An old wooden temple, looking only at the joints
Katana forging=pm|A museum room of old blades
Origami=pm|A paper shop with a thousand papers
Ikebana=pm|A tea house or temple alcove, to see one arrangement in its place
Japanese tea ceremony=pm|An old tea house, as a guest
Boat building=pm|A half built hull, from underneath
Uru boat building=pm|A half built hull, from underneath
Mural painting=pm|A palace or temple with the old murals still on the wall
Kerala mural painting=pm|A palace or temple with the old murals still on the wall
Mosaic=pm|The old mosaics, twice: once in daylight and once with the lamps on
Stone carving=pm|The old carvings, with your teacher pointing
Bronze casting=pm|A museum room of old bronzes
Photography=am|First light at the market, camera ready
Scuba diving=pm|The reef from above, by mask and snorkel, with your instructor's yes
Diving=pm|The reef from above, by mask and snorkel, with your instructor's yes
Sailing=pm|The harbour at the hour the boats come in
Climbing=pm|The hard climbers on the famous wall, from the ground
Trekking=am|One sunrise from high up
Horse riding=pm|A local race, show or working ranch
Yoga=eve|An evening of chanting by the river or at an ashram
Meditation=am|Morning prayers at a monastery that welcomes visitors
Stargazing=eve|An observatory, if it opens to visitors
K-pop dance=eve|A dance practice in the street, where the crews gather
Belly dance=eve|A live band and a dancer, in a room and not on a screen
Hula=eve|A hula evening with chanting
Bagpipes=eve|A pub session, or a pipe band if one is playing
Irish dance=eve|A pub session where someone gets up to dance
Irish fiddle=eve|A pub session, sitting near the fiddles
Blues guitar=eve|A juke joint or small bar, sitting near the amp
Jazz=eve|A small jazz club, second set
Opera singing=eve|An opera, from the cheap seats
Church organ=eve|An organ concert in an old church
Gamelan=eve|A shadow puppet night with a full gamelan
Wayang kulit shadow puppets=eve|A shadow puppet night, from behind the screen for a while
Water puppetry=eve|A water puppet show
Peking opera=eve|A Peking opera evening
Bunraku puppets=eve|A Bunraku performance, if the season is on
Mariachi=eve|The square where the bands wait to be hired
Whirling dervish=eve|A sema, watched in silence
Ballet=eve|A ballet at the main theatre
Viennese waltz=eve|A public dance evening, or a ball in the season
Falconry=am|A falconer flying birds at first light
Birdwatching=am|A hide at first light
Perfume=pm|An old distillery and its copper stills
Attar making=pm|An old distillery and its copper stills`.split('\n').forEach(l=>{const i=l.indexOf('='),[w,t]=l.slice(i+1).split('|');K[l.slice(0,i)]=[w,t]});
  const F={dance:['eve','A real performance or dance night, sitting close'],music:['eve','A live evening, sitting near the player whose instrument is yours'],martial:['eve','A match or a demonstration, if one is on'],water:['pm','The people who are best at this, from the shore'],sport:['eve','A real local match or meet'],stage:['eve','A night at the theatre'],adventure:['pm','The famous spot people come here for, from the safe side'],tech:['pm','A studio, lab or maker space that opens its doors'],nature:['am','Out at first light, when everything is awake'],craft:['pm','The finest old work in town, in a museum or a workshop'],mind:['pm','The place this subject is known for here'],wellness:['am','A quiet early hour where local people go for theirs'],art:['pm','The best collection in town, looking at three things only'],style:['pm','A street or market where people here dress for each other'],drink:['pm','A cellar, garden or bar that has done this for generations'],food:['am','The morning market, then class'],language:['eve','A local film, play or match, with no English'],cert:['pm','A place where people do this for a living']};
  const CF={make:'craft',taste:'food',move:'sport',wild:'adventure',perform:'music',style:'style',nature:'nature',mind:'mind',certified:'cert'};
  const cap=s=>s[0].toUpperCase()+s.slice(1),low=s=>/^(Wat|Khan|Boudh|Kapal|Kalamb|Golden|Lalbagh|Humayun|Mullay)/.test(s)?s:s,city=p=>(p||'').split(',')[0].trim();
  const icons=(p,own)=>T[p]||T[city(p)]||(own?.length?[own[0],own[1]||''].filter(Boolean):[]);
  const muay=p=>/Bangkok|^Thailand/.test(p)?'Fight night at Rajadamnern or Lumpinee, the two great stadiums in Bangkok':/Chiang Mai/.test(p)?'Fight night at a Chiang Mai stadium, such as Thapae':/Phuket/.test(p)?'Fight night at a Phuket stadium, such as Patong':/Thailand|Koh/.test(p)?'Fight night at the nearest Muay Thai stadium':'A night of real fights, sitting close enough to hear the kicks';
  const skill=(n,k,cat,p)=>{if(n==='Muay Thai')return['eve',muay(p)];const x=DICT.items.find(i=>i.n===n),f=x?.f||x?.f2;if(f==='inspire'||cat==='inspire'||cat==='meet')return null;return K[n]||K[n.replace(/^The /,'')]||F[/^c:/.test(k)||/^m:Family cooking/.test(k)?'food':/^l:/.test(k)?'language':f]||F[CF[cat]]||null};
  const WH={am:'Morning',pm:'Afternoon',eve:'Evening',day:'All day'},slot=t=>/sunrise|early/i.test(t)?'am':/at night|at dusk|in the evening|at sunset$/i.test(t)?(/at sunset$/i.test(t)?'pm':'eve'):'pm';
  let list=[],away=false,end='';
  // L: the days with travel already in them. x: {place, skill, key, cat, home, own, conf}
  const put=(L,x)=>{list=[];away=!!x.home;end='';L=L.map(d=>({...d}));const N=L.length,p=x.place,whole=!T[p]&&!/,/.test(p)&&GATE[p],I=whole?T[whole].map(t=>t+' in '+whole):icons(p,x.own),far=!!x.home,S=x.conf||x.mix?null:skill(x.skill||'',String(x.key),x.cat,p),mark=[],insp=x.cat==='inspire';
    const add=(d,w,t,k)=>{if(w==='day'){Object.assign(d,{see:1,rest:0})}else{if(!d.am&&w!=='am')d.am=insp?'Start with what you came for.':'Class, while you are fresh.';if(w==='am'&&d.am&&/then class$/i.test(t)===false&&!/class/i.test(d.am))t=t+(insp?'':', then class');d[w]=cap(t)+'.'}d.see1=1;mark.push([d,w,t,k])};
    const full=(t,b=x.mix&&t===I[0]?I[1]:'')=>({t:`${insp||x.conf?'A slower day':'No class today'}. ${cap(t)}.`,am:'Go early, before the groups.',pm:b?cap(b)+'.':'Stay as long as you like. Nothing else is planned.',eve:'Eat well and sleep early.'});
    if(x.conf){const E=L.filter(d=>/^(Try |A free day in|Nothing planned|A day trip,|Go back to the one)/.test(d.t)),near=IN.has(city(p))?I[0]:I[1]||I[0];if(I[0]&&E.length===1&&near){E[0].rest=0;add(E[0],'pm',near,'icon')}else if(I[0]&&E[1]){Object.assign(E[1],full(I[0]),{can:''});add(E[1],'day',I[0],'icon');if(I[1]){E[0].rest=0;add(E[0],'pm',I[1],'icon')}}return fin(L,mark)}
    const learn=()=>L.filter(d=>!d.go&&!d.rest&&!d.see&&!/^(Arrive|Get in|Land)\b/.test(d.t)&&!/journey home/.test(d.eve||'')),W0=learn(),last=W0[W0.length-1]; // the last one is "show what you can do" on most trips
    const cut=()=>{const w=learn().slice(0,-1).filter(d=>!d.see1),d=w[w.length-1];if(!d||learn().length<4)return false;L.splice(L.indexOf(d),1);return true};
    // a day in the city you fly home from, on longer trips abroad
    let gate='';if(far&&N>=9&&!whole){const c=x.cn||TRAVEL.land?.(city(p))||'',g=GATE[c]||GATE[p.split(',').pop().trim()];if(g&&g!==city(p)&&p!=='Thailand'&&T[g]){const r=TRAVEL.trip(city(p),g+', '+c)||TRAVEL.trip(city(p),g);if(r&&r.T<=6.5&&cut()){const z=L.filter(d=>!d.go).pop(),i=L.indexOf(z),leave=/journey home/.test(z.eve||'')?z.eve:'';z.eve=`Travel to ${g} this evening, or first thing tomorrow.`;const d=full(T[g][0],T[g][1]);d.t=`A day in ${g} before you fly. ${cap(T[g][0])}.`;d.eve=leave||'Pack. You fly home from here.';L.splice(i+1,0,d);add(d,'day',T[g][0]+(T[g][1]?', then '+T[g][1]:''),'icon');mark[mark.length-1][4]=g;gate=end=g}}}
    // one full day for the big one
    if(I[0]&&N>=7){const r=L.find(d=>d.rest);if(r){Object.assign(r,full(I[0]));add(r,'day',I[0],'icon')}else{const w=learn();if(w.length>=4&&cut()){const v=learn(),d=full(I[0]);L.splice(L.indexOf(v[Math.floor(v.length/2)]),0,d);add(d,'day',I[0],'icon')}}}
    if(I[1]&&!gate&&N>=11&&mark.some(m=>m[2]===I[0])){const r=L.filter(d=>d.rest);if(r.length>1){Object.assign(r[0],full(I[1]));add(r[0],'day',I[1],'icon')}}
    const got=mark.some(m=>m[2]===I[0]),V=()=>learn().filter(d=>!d.see1),A=mark.some(m=>m[2]===I[1])?'':got?I[1]:IN.has(city(p))?I[0]:I[1]||I[0];
    if(S){const v=V(),d=v[Math.min(v.length-1,Math.max(0,Math.floor(v.length/2)))]||L.find(q=>!q.go&&!q.rest&&!q.see);if(d)add(d,S[0],S[1],'skill')}
    if(A&&!(x.mix&&got)){const w=slot(A),v=V().filter(d=>w==='eve'||!/^Meet your/.test(d.t)),d=v[0]&&v.length>1||!mark.length?v[0]:mark.find(m=>m[1]!==w&&!m[0].see&&m[3]==='skill'&&!(w==='pm'&&/^Meet your/.test(m[0].t)))?.[0];if(d&&!(w==='eve'&&d.eve&&/home/.test(d.eve)))add(d,w,A,'icon')}
    return fin(L,mark)};
  const fin=(L,m)=>{list=m.map(([d,w,t,k,g])=>({d:L.indexOf(d)+1,w,t:cap(t.replace(/, then class$/,'')),k,g})).filter(q=>q.d).sort((a,b)=>a.d-b.d);return L};
  const $=i=>document.getElementById(i),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
  const draw=()=>{const s=$('seen');s.hidden=!list.length;if(!list.length)return;s.querySelector('.sees').replaceChildren(...[['skill','Part of the lesson'],['icon','Because you came all this way']].map(([k,h])=>{const o=list.filter(q=>q.k===k);if(!o.length)return'';const d=el('div'),u=el('ul');d.append(el('h3','',h),u);u.append(...o.map(q=>{const l=el('li');l.append(el('b','',q.t),el('span','',`Day ${q.d}, ${q.w==='day'?'all day':WH[q.w].toLowerCase()}${q.g?', in '+q.g:''}`));return l}));return d}).filter(Boolean))};
  // the food trips you cook yourself: where to eat, what to buy, where to stay
  self.COOK=(d,c,o)=>{const b=$('cookb');b.hidden=!d&&!o;$('seenl').textContent=o?'Time off, because you came all this way.':d?'Time away from the stove, because you came all this way.':self.TRIP?.get()?.state?.mix?'For the day with no lessons, because you came all this way.':REAL.H[self.SKILLOF?.(self.TRIP?.get()?.state?.k)]?'For the days in between, because you came all this way.':'Mornings you learn. The rest of the day, you go and see why it matters here.';self.COOKT=null;b.querySelector('h2').textContent=o?o.h:'Eat it. Buy it. Cook it.';b.querySelector('.lead').textContent=o?'No teacher needed. Start by looking, then try it yourself.':'No teacher needed. A good meal, a market and a stove will do.';if(o){b.querySelector('.cks').replaceChildren(...o.cards.map(k=>{const e=el('div','ck');e.append(el('h3','',k.h),el('p','',k.p));if(o.pl){const l=el('a','',k.a);l.href=k.u;l.target='_blank';l.rel='noopener noreferrer';e.append(l)}return e}));b.querySelector('.note').hidden=!o.pl;return}b.querySelector('.note').hidden=false;if(!d)return;
    const p=c.place,t=p.split(',')[0],L=FOOD.links(p,d.any?'traditional':d.n),buy=d.buy.length?d.buy:c.shop||[],card=(h,x,li,a,u)=>{const e=el('div','ck');e.append(el('h3','',h));if(x)e.append(el('p','',x));if(li?.length){const q=el('ul');q.append(...li.map(i=>el('li','',i)));e.append(q)}if(a){const l=el('a','',a);l.href=u;l.target='_blank';l.rel='noopener noreferrer';e.append(l)}return e};
    b.querySelector('.cks').replaceChildren(...[card('Eat it first',`Find a busy place that serves ${d.any?'home-style food':d.n}.${d.out.length?' While you are there, look for these too.':''}`,d.out,`Places to eat in ${t}`,L.eat),
      card('Take this list to the market',buy.length?`For ${d.n}.`:'Ask the sellers what people cook at home this week, and buy that.',buy,`Markets in ${t}`,L.market),
      card('Stay where you can cook','A stove with two burners, a big pan, a sharp knife and a fridge. Ask for a photo before you pay.',null,`Homes with a kitchen in ${t}`,L.stay),
      d.two&&card('Got time for one more?',`A vegetarian dish from here: ${d.two.n}.`,d.two.buy),FOOD.cls(t)&&card('Rather have someone show you?',`${t} is a food town, so a half-day class is worth a look.`,null,`Cooking classes in ${t}`,L.cls)].filter(Boolean));
    self.COOKT=()=>['','The dish: '+d.n,...(buy.length?['Shopping list: '+buy.join(', ')]:[]),...(d.two?['Second dish: '+d.two.n+' ('+d.two.buy.join(', ')+')']:[]),...(d.out.length?['Also eat: '+d.out.join(', ')]:[]),'Stay somewhere with a kitchen: '+L.stay]};
  // one job for the to-do list
  const job=()=>{const f=list.find(q=>/^Fight night/.test(q.t));if(!list.length)return[];const I=list.filter(q=>q.k==='icon').map(q=>q.t),tip=Object.entries(TIP).filter(([k])=>I.some(t=>t.toLowerCase().includes(k.toLowerCase()))).map(x=>x[1]);return[...(f?[['Fight night tickets','Get your fight night seat',"Look at the stadium's own page for the nights and the prices. Then tell your trainer which night, so training is lighter that day."]]:[]),...(I.length?[['Sights and tickets','Check the sights are open on your days',['Look at each one\'s own page for closed days, tickets and what to wear.',...tip].join(' ')]]:[])]};
  return{put,draw,job,icons,clear:p=>{list=[];end='';away=!self.__c?.home?.name||self.TRAVEL?.land?.(p)!==self.__c.home.name},get list(){return list},get away(){return away},get end(){return end},text:()=>list.map(q=>`Day ${q.d}: ${q.t}${q.g?' ('+q.g+')':''}`)}})();
// If our own font file cannot be reached, borrow the same font from Google.
{const g=()=>{const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Caveat:wght@600&family=Figtree:wght@400;500;700;800;900&display=swap';document.head.append(l)};document.fonts?.load('700 16px Figtree').then(f=>{if(!f.length)g()},g)}
{ // The map and the PDF maker are big and rarely the first thing anyone wants, so they come after the page is up.
  const get=f=>new Promise(ok=>{const e=document.createElement('script');e.src=f;e.onload=e.onerror=ok;document.head.append(e)});let m=0,p=0;const map=()=>m||(m=get('map.js')),pdf=()=>p||(p=get('pdf.js')),at=()=>{if(location.hash==='#map')map();if(location.hash==='#plan')pdf()};
  addEventListener('hashchange',at);at();document.querySelectorAll('a[href="#map"]').forEach(a=>['pointerenter','touchstart','focus'].forEach(v=>a.addEventListener(v,map,{passive:true,once:true})));
  const rest=()=>setTimeout(()=>(self.requestIdleCallback||setTimeout)(()=>pdf().then(map)),1200);document.readyState==='complete'?rest():addEventListener('load',rest)}
{ // Numbers without names: what this visit was like, and what happened to each skill. The number for the visit is thrown away when the tab closes.
  const V={trips:0,changes:0,got:0,saved:0,shared:0,asked:0},ls=(k,v)=>{try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch{return null}},ss=(k,v)=>{try{return v===undefined?sessionStorage.getItem(k):sessionStorage.setItem(k,v)}catch{return null}},off=()=>!SEND.on||self.TESTING||navigator.globalPrivacyControl||navigator.webdriver&&!self.TALLYTEST||document.documentElement.classList.contains('shut');
  let old=null;try{old=JSON.parse(ss('peripatos.visit'))}catch{}
  const today=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5),last=+ls('peripatos.lastday'),src=()=>{const q=new URLSearchParams(location.search).get('utm_source')||'',h=(()=>{try{return new URL(document.referrer).hostname}catch{return''}})(),x=(q||h||(/Instagram/.test(navigator.userAgent)?'instagram':/FBAN|FBAV/.test(navigator.userAgent)?'facebook':'')).toLowerCase();if(!x||h===location.hostname&&!q||/studioperipatos|manty98/.test(x))return'Direct';const m=Object.entries({instagram:'Instagram',facebook:'Facebook',whatsapp:'WhatsApp','wa.me':'WhatsApp',google:'Google',bing:'Bing',linkedin:'LinkedIn','lnkd.in':'LinkedIn',youtube:'YouTube','t.co':'X',twitter:'X',reddit:'Reddit',chatgpt:'ChatGPT',claude:'Claude',perplexity:'Perplexity'}).find(([k])=>x.includes(k));return m?m[1]:x.replace(/^www\./,'').slice(0,30)};
  const v=old&&old.id?old:{id:[...crypto.getRandomValues(new Uint8Array(12))].map(x=>x.toString(16).padStart(2,'0')).join(''),gap:last?Math.max(0,today-last):-1,source:src(),secs:0,sk:[],cats:[],...V};let sent='';
  const keep=()=>ss('peripatos.visit',JSON.stringify(v)),flush=()=>{if(off()||v.secs<5&&!v.trips)return;const o={id:v.id,gap:v.gap,source:v.source,secs:v.secs,skills:v.sk.length,country:self.__c?.home?.name||'',phone:matchMedia('(pointer:coarse)').matches};for(const k in V)o[k]=v[k];const j=JSON.stringify(o);if(j===sent)return;sent=j;ls('peripatos.lastday',today);SEND.visit(o)};
  self.TALLY=k=>{v[k]++;keep();if(k!=='trips')flush()};
  self.NOTE=(what,t=TRIP.get())=>{if(!t)return;if(t.state.mix){for(const m of t.state.mix)self.NOTE(what,{...t,cat:'',state:{...t.state,k:m.k,mix:null}});return}const n=t.state.k==null?(t.state.x?'Not on our list':'No skill named'):SKILLOF(t.state.k),cat=t.cat||CATOF(n,t.state.k)||'';if(what==='built'&&!v.sk.includes(n)){v.sk.push(n);keep()}if(!off())SEND.count({what,skill:n,cat,place:t.now.place,city:t.state.from||self.__c?.home?.city||'',ai:!!t.now.ai})};
  const look=()=>{const k=location.hash.slice(1);if(CATS[k]&&!v.cats.includes(k)&&!off()){v.cats.push(k);keep();SEND.count({what:'seen',skill:'seen',cat:k})}};addEventListener('hashchange',look);setTimeout(look,1500);
  const person=SEND.person;SEND.person=async p=>{const ok=await person(p);if(ok&&!/^(joined|tester|letter)$/.test(p.kind)){self.TALLY('asked');if(p.no)self.NOTE('asked')}return ok};
  for(const i of['ccopy','cshare'])document.getElementById(i)?.addEventListener('click',()=>self.TALLY('shared'));
  setInterval(()=>{if(!document.hidden){v.secs+=5;keep();if(v.secs%60===0)flush()}},5000);document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});addEventListener('pagehide',flush)}

// ---- "there is more below": on phones a page with a picture on top names its next part, and that line always sits just above the tab bar ----
(()=>{const mq=matchMedia('(max-width:820px)'),b=document.createElement('button');b.type='button';b.className='cue';const t=document.createElement('span'),i=document.createElement('i');i.setAttribute('aria-hidden','true');b.append(i,t);let to=null,say=null;
  const put=()=>{if(!mq.matches){b.remove();return}const P=document.querySelector('main [data-page]:not([hidden]):not([data-page=home]):not([data-page=plan]),[data-page]:not([hidden]):not([data-page=home]):not([data-page=plan])'),h=P?.querySelector(':scope>.hero'),s=h?.querySelector('.say');if(!s){b.remove();say=null;return}
    to=null;for(let n=h.nextElementSibling;n&&!to;n=n.nextElementSibling)if(!n.hidden&&n.getClientRects().length)to=[...n.querySelectorAll('h2')].find(x=>x.textContent.trim()&&x.getClientRects().length)||null;if(!to){b.remove();return}
    // a plain next part just peeks in under the picture; a moving one is mostly empty at the top, so it gets the line
    let f=h.nextElementSibling;while(f&&(f.hidden||!f.getClientRects().length))f=f.nextElementSibling;const line=!!f?.matches('[data-story],#fst');s.classList.toggle('peek',!line);if(!line){b.remove();if(say!==s){say=s;ro.disconnect();ro.observe(s)}fit();return}
    const w=to.textContent.trim().replace(/[.:]$/,'');if(t.textContent!==w)t.textContent=w;if(s.lastElementChild!==b)s.append(b);if(say!==s){say=s;ro.disconnect();ro.observe(s)}fit()};
  const fit=()=>{if(!say)return;const c=getComputedStyle(say),h=Math.ceil(say.offsetHeight-parseFloat(c.paddingTop)-parseFloat(c.paddingBottom));if(h>0&&say._h!==h){say._h=h;say.style.setProperty('--sayh',h+'px')}},ro=new ResizeObserver(fit);
  b.onclick=()=>{if(to)scrollTo({top:(to.closest('[data-story],#fst')||to).getBoundingClientRect().top+scrollY+2,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
  const soon=()=>{setTimeout(put,60);setTimeout(put,500);setTimeout(put,1400)};addEventListener('hashchange',soon);mq.addEventListener('change',put);soon()})();

// ---- hidden stories on the skills page: a few, then all ----
(()=>{const u=document.getElementById('tales'),m=document.getElementById('talem'),L=Object.values(self.TRAILS||{});if(!u||!L.length)return;const home=self.__c?.home?.name,near=x=>TRAVEL.land(x.place)===home;let all=false;
  // a mix from home and abroad first, a different handful every day
  const d=Math.floor(Date.now()/864e5),spin=a=>a.map((x,i)=>a[(i+d*3)%a.length]),H=spin(L.filter(near)),A=spin(L.filter(x=>!near(x))),O=[];for(let i=0;i<Math.max(H.length,A.length);i++){if(H[i])O.push(H[i]);if(A[i])O.push(A[i])}
  const draw=()=>{u.replaceChildren(...(all?O:O.slice(0,6)).map(x=>{const l=document.createElement('li'),a=document.createElement('a'),b=document.createElement('b'),s=document.createElement('span');a.href='#plan';a.dataset.wish=x.name;b.textContent=x.name;s.textContent=x.place;a.append(b,s);l.append(a);return l}));m.hidden=all||O.length<7;m.textContent=`See all ${O.length} stories`};m.onclick=()=>{all=true;draw();u.children[6]?.querySelector('a').focus({preventScroll:true})};draw()})();
