// For somebody who came in with a gift page (/gift/ and a name). The whole site is theirs to explore, and the call is already given,
// so every place that would offer paid help offers the gift instead. Nobody else ever sees any of this.
if(self.GIFT){
  const G=self.GIFT,who=G.host||'us',to='/for/'+G.slug+'#send',el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e},$=i=>document.getElementById(i),all=s=>document.querySelectorAll(s);
  document.documentElement.classList.add('gifted');
  const go=()=>location.href=to,link=(c,x)=>{const a=el('a',c,x);a.href=to;return a},talk='Talk to '+who;
  // in the header, on every page
  {const a=link('','');a.id='giftb';a.setAttribute('aria-label',`Your gift from ${G.from}: talk to ${who}`);a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11h16v9H4zM3 7.500h18V11H3zM12 7.500V20M12 7.500C9 7.500 7 6.500 7 4.800S9.800 2.600 12 7.500C14.200 2.600 17 3 17 4.800S15 7.500 12 7.500Z"/></svg><span class="s">Gift</span><span class="l"></span>';a.querySelector('.l').textContent='Your gift from '+G.from;$('acc').before(a)}
  // paid help becomes the gift
  const hand=document.querySelector('.stk.hand');
  const off=e=>{if(e)e.style.display='none'}; // hidden and not removed, because the plan page still writes into them
  if(hand){[...hand.children].forEach(off);const o=el('div','do');o.append(link('btn',talk));hand.prepend(el('h2','','When one of these feels right'),el('p','lead',`These trips are inspiration. To make one real, talk it through with ${who}. That conversation is your gift from ${G.from}, so there is nothing to pay for it.`),o)}
  all('[data-book=call][data-skill]').forEach(b=>{const s=b.closest('section');s.querySelector('h2').textContent='Like the sound of this?';s.querySelector('.lead').textContent=`Talk it through with ${who}. It is part of your gift from ${G.from}.`;s.querySelector('.do').replaceChildren(link('btn',talk))});
  all('[data-page=home] li:has([data-fee]),[data-page=how] .words li:has([data-fee])').forEach(l=>{const p=el('p');p.append(el('b','','Your gift.'),` ${G.from} has given you a conversation with ${who}. Explore first, then talk. `,link('',talk));l.replaceChildren(el('h3','','With '+who),p)});
  all('details:has([data-fee]),[data-book=prep]').forEach(e=>off(e.closest('.prep')||e));off($('csend')?.closest('.stk'));
  all('a[href="#help"]').forEach(a=>{a.href=to;a.textContent=a.closest('.rows,nav')?'Your gift':talk});
  document.addEventListener('click',e=>{if(e.target.closest('[data-book]')){e.preventDefault();e.stopImmediatePropagation();go()}},true);
  const help=()=>{if(location.hash==='#help')location.replace(to)};addEventListener('hashchange',help);help();
  // stuck on one of the jobs: take the question along
  G.ask=t=>{try{const k='gift.'+G.slug,a=JSON.parse(localStorage.getItem(k))||{},n='I am stuck on: '+t;if(!(a.note||'').includes(n))a.note=[a.note,n].filter(Boolean).join('\n');localStorage.setItem(k,JSON.stringify(a))}catch{}go()};
  const me=document.querySelector('[data-page=me] .det');if(me){const d=el('section','in band gme');d.append(el('h2','',talk),el('p','lead',`Your gift from ${G.from}. Send the ideas you like, and ${G.host||'we'} will write to you.`),link('btn','Send my ideas'));me.before(d)}
  // the first screen knows her name, and her trips once there are some. A long name is left out, so the line never grows
  const nm=G.first?.length<15?', '+G.first:'',p=document.querySelector('#deck .s0 .tx p'),l=document.querySelector('#homef label'),ideas=document.querySelector('#homef .do a'),mine=el('a','txt gmine');mine.href='#me';mine.hidden=true;ideas?.after(mine);
  G.back=n=>{const w=n===1?'your trip':`your ${n} trips`;
    if(p){if(n){const a=el('a','','See '+w);a.href='#me';p.replaceChildren(`Welcome back${nm}. `,a,', or build another.')}else p.textContent=`Welcome${nm}. Pick a picture, or say it in your own words.`}
    if(l)l.textContent=`Welcome${n?' back':''}${nm}. What do you want to be able to do?`;mine.hidden=!n;mine.textContent='See '+w;if(ideas)ideas.hidden=!!n;
    if(localStorage.getItem('peripatos.gift'))try{localStorage.setItem('peripatos.gift',JSON.stringify({slug:G.slug,first:G.first,from:G.from,host:G.host,n}))}catch{}};
  G.back(self.MYTRIPS?.()||0);
  const none=document.querySelector('#men .lead');if(none)none.textContent='Nothing here yet. Every trip you build is kept here for you.';
}
