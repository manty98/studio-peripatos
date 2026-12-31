// The title and the grey text people see in search results and shared links, for every page. Descriptions stay under 160 letters.
self.ALT={about:'A traveller walking between tall white columns, like the walkways Aristotle taught in',certified:'A person on a podium holding up a certificate beside a large gold rosette',cook:'A cook in a white hat tossing chillies and herbs in a flaming wok',home:'A backpacker walking over hills in front of a huge low sun',how:'A traveller following a lamp-lit path through the hills at night',inspire:'A traveller with both arms raised, watching hot air balloons at sunset',make:'A potter shaping a clay jar at a wheel, in front of glowing arches',meet:'A speaker pointing at a screen on a conference stage, with an audience in front',mind:'A person sitting in meditation in front of a full moon',nature:'A walker in a pine forest under a pale sun, with birds overhead',perform:'A dancer in a pool of light on a theatre stage',style:'A make-up artist at a round mirror ringed with light bulbs',teach:'A teacher leading a learner up a sand dune at sunset',thai:'A Muay Thai fighter facing a heavy bag in a red-lit ring',water:'A surfer riding down the face of a tall blue wave',wine:'A glass of red wine standing over rows of vines at sunset'};
self.META=(()=>{const S='Studio Peripatos',M={
home:[S+': travel to learn a skill, anywhere in the world','Say what you want to be able to do and get a free day-by-day trip to learn it where it is really done, from Muay Thai in Thailand to tango in Buenos Aires.'],
trips:['Skills to learn while travelling','Browse thousands of skills and journeys: pottery, surfing, bread, dance, languages and more. Pick one and get a free trip plan built around learning it.'],
map:['World map of places to learn a skill','See where in the world people really learn surfing, cooking, crafts, dance and martial arts. Tap a place, then build a free trip around it.'],
how:['How a trip works','Say what you want to learn, get a day-by-day plan, find a teacher and go. How a skill trip works, step by step, and what you can do on your own for free.'],
help:['Help with planning a skill trip','Planning is free. If you get stuck, ask a person to check your plan or plan the whole trip. See what each kind of help includes and what it costs.'],
teach:['Teach travellers your craft','Do you cook, fight, make, dance or grow something well? Tell us what you teach and where, and meet beginners who travel to learn it.'],
about:['About','The best thing to bring home from a trip is something you can do. What Studio Peripatos believes, where the name comes from, and who is behind it.'],
contact:['Write to us','Ask about a trip, a skill or teaching with us. Write to Studio Peripatos.'],
plan:['Build a trip to learn a skill, free','Type a skill, a place or a dream. Get a day-by-day trip with the best months, flight times and what to arrange before you leave.'],
'muay-thai':['Learn Muay Thai in Thailand: a beginner\'s trip','What training is like, what a week holds and how to start at home. Try the eight limbs, then build a free Muay Thai trip to Thailand.'],
cooking:['Learn to cook where the food comes from','Thai, Japanese, Italian or Kerala cooking, learned in the kitchens and markets of the place. Play with the balance of a dish, then build a free trip.'],
wine:['Learn wine making, from the vine up','Follow the work from vineyard to bottle beside the people who make it. Make a wine with four choices, then build a free trip to a working cellar.'],
surfing:['Learn to surf: a trip for beginners','Why surfers spend so long sitting still, how to pick a first wave and what to practise at home. Then build a free surf trip.'],
bread:['Learn to bake bread: a trip for beginners','What is alive in the dough, how to tell when it is ready and what to try at home this week. Then build a free baking trip.'],
tango:['Learn tango: a trip for beginners','How strangers dance with no steps planned. Lead a dance on the page, practise at home, then build a free tango trip.'],
pottery:['Learn pottery: a trip for beginners','Why every bowl begins with a fight. Throw a pot on the page, practise at home, then build a free pottery trip.'],
flamenco:['Learn flamenco: a trip for beginners','Who leads, the guitar or the feet? Clap the twelve-beat count on the page, then build a free flamenco trip.']},
C={make:['Learn to make things by hand','pottery, weaving, woodwork, calligraphy and other crafts'],taste:['Learn to cook, bake and brew','bread, sushi, coffee, cheese, chocolate and food from everywhere'],move:['Learn a martial art or sport','Muay Thai, kalaripayattu, karate, climbing and more'],wild:['Learn to surf, dive, sail and climb','surfing, scuba diving, sailing, trekking and more'],perform:['Learn to dance, play and perform','tango, flamenco, salsa, singing, drums and the stage'],style:['Learn make-up, hair and fashion','make-up, hair, styling and clothes'],nature:['Learn from nature','birdwatching, stargazing, farming, beekeeping and more'],mind:['Learn a language, or how to slow down','languages, writing, chess, yoga and technology'],certified:['Get certified while you travel','diving, yoga teaching, barista, wine and other courses that award a certificate'],inspire:['Trips to be inspired by','the people, buildings and ideas worth crossing the world for'],meet:['Conferences and festivals worth travelling for','technology, science, film, design and book events']};
const cut=t=>t.length<158?t:t.slice(0,154).replace(/\s+\S*$/,'')+'...';
return(k,ch)=>{let m=M[k];if(ch){const p={'muay-thai':'Muay Thai',cooking:'Cooking',wine:'Wine making'}[k]||'';m=[ch.t+', '+p+' guide',ch.k||'']}else if(!m&&C[k])m=[C[k][0]+', where it is really done',`Pick from ${CATS[k].count} ideas: ${C[k][1]}. Choose one and get a free day-by-day trip built around it.`];m=m||M.home;
  document.title=m===M.home?m[0]:m[0]+' | '+S;const set=(q,v)=>document.querySelector(q)?.setAttribute('content',v);set('meta[name=description]',cut(m[1]));set('meta[property="og:title"]',document.title);set('meta[property="og:description"]',cut(m[1]))}})();
// What sits behind every word and every day. t title, k opening, s sections, m mistakes with fixes, h practice at home.
const CH={
'muay-thai':{
 stance:{t:'Stance',k:'Every strike starts and ends here. If your stance is wrong, nothing you add on top will work.',v:'1.5,62%,70%',s:[
  ['Feet','Shoulder width apart, one foot ahead, back heel light. You should be able to lift either foot at any moment without shifting your weight first.'],
  ['Hips and weight','Hips face mostly forward, unlike a boxer who stands side-on. It leaves you more open, but it lets you kick and block with both legs.'],
  ['Hands','High, near the eyebrows, elbows in front of the ribs. Thai fighters hold them higher than boxers because elbows and head kicks are allowed.'],
  ['Moving','Step with the foot nearest to where you are going, then let the other follow. Your feet never cross and never touch.']],
  m:[['Standing too wide','You feel solid but cannot lift a leg to block. Bring your feet in.'],['Hands dropping when tired','Touch your eyebrow with your glove after every strike.'],['Bouncing on your toes','Shift your weight in a slow rhythm instead.']],
  h:['Three minutes in front of a mirror, moving in all four directions.','Lift each knee to your elbow ten times without losing balance.','Repeat with your eyes closed for the last thirty seconds.']},
 strikes:{t:'Strikes',k:'Two fists, two elbows, two knees, two shins. The power in all eight comes from the ground and the hips.',v:'1.7,72%,30%',s:[
  ['Fists','The jab measures distance and the cross follows it. Your back heel turns out as the punch lands, which is where the weight comes from.'],
  ['Elbows','Short and close. Think of combing your hair with your forearm and letting the point of the elbow lead.'],
  ['Knees','Push the hips forward and lean slightly back as the knee rises. The hips do the work, and the leg only delivers it.'],
  ['The round kick','You hit with the shin, not the foot. Step out, turn the standing foot, and let the whole body swing through.']],
  m:[['Kicking with the foot','It is full of small bones. Move closer so the shin lands.'],['Flat standing foot','Your hip cannot turn and your knee takes the twist. Turn on the ball of the foot.'],['Holding your breath','Breathe out sharply on every strike.']],
  h:['Ten slow round kicks a side, holding a wall, watching the standing foot turn.','Two minutes of jab and cross at half speed.','Ten knees a side, pausing at the top.']},
 'pad-work':{t:'Pad work',k:'The heart of Thai training. One trainer, one learner, and a conversation in strikes.',v:'1.35,78%,55%',s:[
  ['How a round runs','The trainer shows a pad and you answer with the right strike. Rounds are usually three to five minutes, with a short rest between.'],
  ['What the trainer is reading','Your balance after the strike, more than the strike itself. If you fall forward, you have shown them what to fix.'],
  ['The trainer hits back','Lightly, with the pads, when your guard drops. You learn to finish a combination and return to safety.'],
  ['Building combinations','Start with two strikes. Add a third only when the first two land with balance.']],
  m:[['Hitting as hard as you can','You tire in a minute and learn nothing. Work at six out of ten.'],['Admiring the kick','Bring the leg back to your stance straight away.'],['Waiting for instructions','Keep moving between calls.']],
  h:['Shadow box two rounds of two minutes, calling your own combinations out loud.','Skip rope for five minutes to build the breath for rounds.','Film one round and count how often your hands drop.']},
 clinch:{t:'Clinch',k:'Standing wrestling, with knees. It looks like a hug and feels like a chess match with someone leaning on you.',v:'2,70%,45%',s:[
  ['Position','Stay tall, hips close, head up against theirs. The person whose posture breaks first is the one who gets kneed.'],
  ['Grip','Inside control wins. You keep moving your arms inside theirs, and they keep taking it back.'],
  ['Off balance','Pull and turn as they step, when only one foot is on the floor. Timing beats strength here.'],
  ['Safety','Clinch is trained slowly and with control. You can tap or say stop at any time, and nobody pulls hard on the neck.']],
  m:[['Bending at the waist','It puts your face in line with a knee. Bring your hips in.'],['Lacing your fingers','They can be trapped and hurt. Cup one hand over the other.'],['Using only your arms','Move your feet, and let your weight do the pulling.']],
  h:['Hold a tall posture against a wall, hips in, for thirty seconds, five times.','Neck care: slow turns and tilts, no weight.','Ten slow knees a side, staying upright.']}},
cooking:{
 market:{t:'Market',k:'A good cook has decided half the meal before lighting the stove.',v:'1.5,72%,8%',s:[
  ['Go first, plan second','Walk the whole market once without buying. Then choose what looks best and build the menu around it.'],
  ['Reading ingredients','Fish should smell of the sea, not of fish. Herbs should stand up. Fruit should feel heavy for its size.'],
  ['Asking the seller','Tell them when you will eat it and how you will cook it. They will often choose better than you.'],
  ['When you go home','You will not find everything. Learn what each ingredient does, such as sour, salty or fragrant, and replace the job it does.']],
  m:[['Buying to a fixed list','You end up with tired ingredients. Keep one dish open.'],['Too much of everything','Buy for two days, not a week.'],['Skipping the pantry','Salt, acid, fat and spice decide the dish. Check them first.']],
  h:['Visit your nearest market and buy one thing you have never cooked.','Ask a seller how they cook it at home.','Smell every spice in your kitchen and throw out those with no scent.']},
 method:{t:'Method',k:'Recipes change from place to place. Heat, cutting and timing are what you carry everywhere.',v:'1.4,72%,88%',s:[
  ['The knife','Cut pieces the same size so they cook at the same speed. Slow and even beats fast.'],
  ['Heat','A pan needs time to get hot, and crowding cools it. Wet food steams, and dry food browns.'],
  ['Order','What takes longest goes in first. What is most delicate goes in last, often with the heat already off.'],
  ['Tasting','Taste at every stage, not just the end. Season in small amounts so you can hear each one.']],
  m:[['Starting before you are ready','Cut and measure everything first.'],['Moving food too much','Leave it alone and let it brown.'],['Salting only at the end','It sits on the surface. Add a little at each step.']],
  h:['Dice three onions and compare the last with the first.','Fry the same vegetable in a crowded pan and an empty one. Taste both.','Salt a soup in four small steps, tasting each time.']},
 dishes:{t:'Dishes',k:'Three dishes cooked four times will teach you more than twelve cooked once.',v:'1.9,68%,52%',s:[
  ['First time: follow','Do exactly what your teacher does. Ask why afterwards.'],
  ['Second time: notice','You start to hear the oil and smell the moment before something burns. These cues matter more than minutes.'],
  ['Third time: alone','Nobody helps. You find out which parts you only thought you knew.'],
  ['Fourth time: your version','Change one thing, on purpose, and decide whether it was better.']],
  m:[['Collecting recipes','Choose a few and repeat them.'],['Changing three things at once','You will never know which one worked.'],['Trusting the clock','Your stove is not their stove. Trust colour, smell and sound.']],
  h:['Cook one dish three times this week.','Write one line after each: what you would change.','Cook it for someone who will tell you the truth.']},
 table:{t:'Table',k:'What you eat together, and in what order, is part of the recipe.',v:'1.25,60%,100%',s:[
  ['Balance across the meal','One rich dish, one sharp, one plain. The plain one, often rice or bread, lets you taste the others.'],
  ['Serving','Some food must be eaten within a minute and some improves overnight. A good menu mixes both.'],
  ['Manners','Who starts, whether you share, whether you use your hands. You learn these at the table, by watching.'],
  ['Hosting','Aim to be sitting down with your guests. If you are stuck at the stove, the menu was too hard.']],
  m:[['Every dish a showpiece','Let one lead, and keep the rest quiet.'],['Everything at the last minute','Choose two dishes that can wait.'],['Forgetting something sharp','A pickle or a squeeze of lime wakes up the table.']],
  h:['Plan a three dish meal: rich, sharp, plain.','Work backwards from serving time and write the order.','Invite two people.']}},
wine:{
 vineyard:{t:'Vineyard',k:'Winemakers like to say wine is made in the vineyard. The cellar can only keep what the grape brings.',v:'1.5,50%,100%',s:[
  ['The vine','Left alone, it grows leaves and climbs. Pruning forces it to put its effort into fewer, better bunches.'],
  ['Soil and water','Vines often do well in poor, well drained ground. A little struggle keeps the berries small and the flavour strong.'],
  ['Ripeness','As a grape ripens, sugar rises and acid falls. The whole harvest decision sits between those two lines.'],
  ['Picking','Often at night or early morning, while the fruit is cool. By hand if the slope or the style demands it.']],
  m:[['Judging by colour','Grapes turn dark weeks before they are ripe. Taste the skin and the seed.'],['Thinking more fruit is better','Too many bunches make thin wine.'],['Ignoring the weather','One storm before harvest can change the year.']],
  h:['Taste a few kinds of table grape slowly: skin, flesh, then seed.','Find where the seed turns bitter.','Read the label of one bottle and find the place on a map.']},
 cellar:{t:'Cellar',k:'Yeast eats sugar and makes alcohol. Everything else in the cellar is a choice about how that happens.',v:'1.6,86%,40%',s:[
  ['Red, white, pink, orange','The juice of most grapes is clear, and colour comes from the skins. Red ferments with them, white without, pink briefly, and orange is white grapes treated like red.'],
  ['Fermentation','It warms up by itself and has to be watched day and night. Cooler keeps fresh fruit, and warmer pulls out more colour and grip.'],
  ['Barrel or tank','Steel keeps wine bright. Oak lets in a little air, softens it, and can add vanilla and spice.'],
  ['Blending','Small lots are kept apart, then tasted together. One gives perfume, another structure, and the mix can be better than either.']],
  m:[['Thinking oak means quality','It is a flavour. Too much hides the fruit.'],['Rushing','Wine needs to settle before you can judge it.'],['Leaning over a tank','Fermentation gives off carbon dioxide, which is dangerous in closed spaces. Follow the cellar staff.']],
  h:['Taste one oaked and one unoaked wine from the same grape.','Smell each before you read the label.','Mix two dry reds, half and half, and see what changes.']},
 tasting:{t:'Tasting',k:'Tasting is paying attention in a fixed order. Nobody is born with it.',v:'1.9,84%,18%',s:[
  ['Look','Tilt the glass over white paper. Red wine turns from purple to brick as it ages, and white turns from pale to gold.'],
  ['Smell','Swirl, then take short sniffs. Name the family first, such as fruit, flower, spice or earth, before the exact thing.'],
  ['Taste','Acid makes your mouth water. Tannin dries your gums. Alcohol feels warm at the back. Notice each one alone.'],
  ['Decide','Is it balanced, and does the taste last? Then ask which choice in the vineyard or cellar made it so.']],
  m:[['Searching for clever words','Say what you notice, even if it is just red fruit.'],['Tasting after coffee or mint','Give your mouth twenty minutes.'],['Swallowing everything','Spit. Professionals do, and it keeps you sharp.']],
  h:['Taste black tea brewed for ten minutes. That drying feeling is tannin.','Taste water with lemon. That is acid.','Now taste one wine and find both.']}}};
// Each session: morning, afternoon, evening, what you can do by night, chapter to read
const DAY={
'muay-thai':{first:['Land, check in, eat, and sleep if you need to.','Meet your trainer. Wraps on, light skipping, then a slow round of pads so they can see how you move.','Early dinner, and a talk about what you want from the week. Ask why a fighter dances before a fight.','Wrap your own hands.','stance'],
 last:['Three pad rounds using everything from the week.','Your trainer goes through what improved and what still needs work.','Dinner together, then home or onward.','Train alone at home with a plan.','pad-work'],
 s:[['Skipping, then an hour on feet and guard.','Moving with a partner, no contact.','Stretch, and watch an evening session.','Move in any direction without losing balance.','stance'],
 ['Jab and cross in the mirror.','Bag rounds at half power.','Ice or rest your hands. Early night.','Throw a cross from the hip, not the shoulder.','strikes'],
 ['Round kicks, broken into three slow steps.','Blocking with the shin, and why it works.','Long stretch for hips and calves.','Land a kick with the shin and recover your stance.','strikes'],
 ['Knees on the bag, standing tall.','Elbows on pads, short and slow.','A massage if you want one.','Choose the right strike for the distance.','strikes'],
 ['Four full pad rounds.','Go over the video of your rounds with your trainer.','Rest. Tomorrow builds on this.','Answer a pad without thinking first.','pad-work'],
 ['Three and four strike combinations.','The same ones with your trainer hitting back lightly.','Watch a local bout, if there is one on.','Finish a combination in balance.','pad-work'],
 ['Posture, grip and inside control.','Slow clinch rounds with one partner.','Neck and shoulder stretch.','Hold your posture while someone pulls you down.','clinch'],
 ['Warm up, then technical drills with a partner.','Light sparring with a trainer, if they agree you are ready.','Talk through what you saw.','Stay calm when something comes back at you.','clinch']]},
cooking:{first:['Arrive and settle in.','Tea with your teacher, and a talk about what you cook at home and cannot eat.','Eat out together, tasting slowly, naming what you notice.','Describe a dish by what is in it.','table'],
 last:['Shop alone, with your own list.','Cook the full meal while your teacher watches and says nothing.','Everyone eats it. Then the corrections, on paper.','Repeat the meal at home.','dishes'],
 s:[['Market before breakfast, while the best is still there.','Lay it all out and learn what each thing does.','A simple supper from what you bought.','Choose fresh ingredients in a market you do not know.','market'],
 ['Knife grip, and an hour of even cutting.','Pastes, stocks and other things made ahead.','Cook with only what you prepared.','Prepare a full meal before lighting the stove.','method'],
 ['One dish, cooked by your teacher, then by you.','The same dish at three different heats.','Taste all three side by side.','Tell by sound when a pan is ready.','method'],
 ['Two dishes people here cook on a weekday.','Write each in your own words.','Eat with a family or in a local place.','Cook two dishes at the same time.','dishes'],
 ['Yesterday\'s dishes again, no help.','Fix one thing in each.','Your teacher tastes both versions.','Find your own mistake by tasting.','dishes'],
 ['Start something slow early.','Work on side dishes while it cooks.','Eat it properly, late and together.','Plan around a dish that takes six hours.','method'],
 ['Menu for eight, worked backwards from serving time.','Cook it as a group.','Serve it and sit down with your guests.','Run a table without panic.','table'],
 ['Choose a menu from what the market has.','Cook it alone.','Serve it to your teacher.','Cook without a recipe.','market']]},
wine:{first:['Arrive and drop your bags.','Walk the property from the top row to the cellar door.','Taste what they make, with food.','Taste in the right order.','tasting'],
 last:['A blind tasting of what you met this week.','Trace each glass back to a choice in the vineyard or cellar.','Long lunch or dinner to finish.','Say why a wine tastes as it does.','tasting'],
 s:[['Walk the rows with the grower.','Compare two plots of the same grape.','Taste a wine from each, if there is one.','Point out what makes one plot differ from another.','vineyard'],
 ['Work the rows: pruning, tying, thinning or picking, whichever the month needs.','Keep going until lunch, then stop.','Easy evening. You will be tired.','Do one vineyard job properly.','vineyard'],
 ['Follow the route from grape to press to tank.','Clean equipment, because most cellar work is cleaning.','Taste juice and young wine.','Explain why red wine is red.','cellar'],
 ['Measure sugar and temperature with the winemaker.','Smell and compare tanks or finished lots.','A short talk on wild and added yeast.','Read what stage a tank is at.','cellar'],
 ['Acid, tannin, sugar and alcohol, tasted one at a time.','Six wines, blind.','Dinner matched to two of them.','Separate acid from tannin in your mouth.','tasting'],
 ['Taste the same wine from steel and from oak.','Taste across ages, if there are older bottles.','Quiet evening.','Recognise oak without being told.','cellar'],
 ['Taste the parts of a blend separately.','Build it back together in small measures.','Compare yours with theirs.','Say what each part adds.','cellar'],
 ['Choose your parts and write the proportions.','Measure, taste, correct, repeat.','Pour it for the others without saying which is yours.','Make a blend and defend it.','cellar']]}};
{ // Things to try. Fighter, seasoning, wine.
  const $=i=>document.getElementById(i),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
  const calm=matchMedia('(prefers-reduced-motion:reduce)');
  // --- fighter ---
  const B={hip:[0,-88],sh:[5,-150],hd:[13,-180],lh:[36,-170],rh:[24,-166],lf:[27,0],rf:[-28,0],re:0,rk:0,lk:0};
  const P={
    Jab:[{hip:[7,-88],sh:[14,-150],hd:[19,-179],lh:[79,-160],lf:[36,0]},'lh','Front hand, straight out and straight back. It finds the distance and keeps the other person busy.'],
    Cross:[{hip:[12,-87],sh:[21,-149],hd:[26,-177],rh:[84,-158],lh:[30,-170],rf:[-22,0]},'rh','Back hand. The heel, hip and shoulder turn together, and the fist arrives last.'],
    Elbow:[{hip:[26,-88],sh:[36,-150],hd:[38,-180],re:[74,-166],rh:[47,-172],lh:[44,-160],lf:[52,0],rf:[2,0]},'re','Very close range. The forearm folds and the point of the elbow leads.'],
    Knee:[{hip:[26,-98],sh:[6,-156],hd:[6,-186],rk:[74,-126],rf:[44,-88],lh:[44,-168],rh:[34,-160],lf:[16,0]},'rk','Hips drive forward and the body leans back a little. Stand tall on the other foot.'],
    Kick:[{hip:[12,-98],sh:[-20,-148],hd:[-30,-176],rf:[92,-146],lh:[4,-164],rh:[-58,-122],lf:[6,0]},'rf','The shin lands, not the foot. The standing foot turns so the hip can open.'],
    'Push kick':[{hip:[2,-94],sh:[-18,-150],hd:[-22,-180],lf:[86,-118],lh:[10,-160],rh:[2,-166],rf:[-8,0]},'lf','Front foot, pushing like a door. Used to stop someone or make space.'],
    Block:[{hip:[-6,-93],sh:[-1,-155],hd:[8,-184],lk:[34,-120],lf:[36,-74],rf:[-12,0],lh:[30,-174],rh:[18,-170]},'lk','Lift the shin and meet the kick with it. Knee turned slightly out, hands still up.']};
  const cv=$('ring'),c=cv.getContext('2d');let pose=structuredClone(B),q=[],cur=null,t0=0,ang=0,av=0,hit='',raf=0,last=0,slow=1;
  const lerp=(a,b,t)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*t):b;
  const ik=(a,b,L1,L2,dir)=>{let dx=b[0]-a[0],dy=b[1]-a[1],D=Math.min(Math.hypot(dx,dy),L1+L2-.5)||1,g=Math.atan2(dy,dx),k=Math.acos(Math.max(-1,Math.min(1,(L1*L1+D*D-L2*L2)/(2*L1*D))));return[a[0]+Math.cos(g+dir*k)*L1,a[1]+Math.sin(g+dir*k)*L1]};
  const paint=()=>{const r=Math.min(devicePixelRatio||1,2),W=cv.clientWidth,H=cv.clientHeight;if(!W)return;if(cv.width!==Math.round(W*r)){cv.width=Math.round(W*r);cv.height=Math.round(H*r)}
    const k=Math.min(W/300,H/262);c.setTransform(r,0,0,r,0,0);c.clearRect(0,0,W,H);c.translate(W/2-28*k,H-22*k);c.scale(k,k);c.lineCap=c.lineJoin='round';
    const seg=(w,col,...p)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();p.forEach((a,i)=>i?c.lineTo(...a):c.moveTo(...a));c.stroke()};
    c.fillStyle='#ffffff1c';c.beginPath();c.ellipse(28,4,140,11,0,0,7);c.fill();
    c.save();c.translate(116,-262);c.rotate(-ang);seg(3,'#ffb7a3',[0,0],[0,46]);c.fillStyle='#e8432f';c.beginPath();c.roundRect(-25,44,50,176,17);c.fill();c.fillStyle='#ffe9df';c.fillRect(-25,66,50,9);c.restore();
    const p=pose,F='#ffe9df',D='#b8705f',H1='#ffd23f',col=(n,b)=>hit===n?H1:b;
    const rk=p.rk||ik(p.hip,p.rf,48,48,-1),lk=p.lk||ik(p.hip,p.lf,48,48,-1),re=p.re||ik([p.sh[0]-2,p.sh[1]+6],p.rh,33,34,1),le=ik([p.sh[0]+2,p.sh[1]+6],p.lh,33,34,1);
    seg(17,D,p.hip,rk);seg(17,hit==='rk'?H1:col('rf',D),rk,p.rf);if(hit==='rk')seg(17,D,rk,p.rf);seg(13,D,[p.sh[0]-2,p.sh[1]+6],re,p.rh);
    if(hit==='re'||hit==='rk'){c.fillStyle=H1;c.beginPath();c.arc(...(hit==='re'?re:rk),11,0,7);c.fill()}
    c.fillStyle=col('rh','#d9584a');c.beginPath();c.arc(...p.rh,11.5,0,7);c.fill();
    seg(27,F,p.hip,p.sh);seg(18,'#e8432f',[p.hip[0]-5,p.hip[1]+3],[p.hip[0]+5,p.hip[1]+3]);seg(17,F,p.hip,lk);seg(17,hit==='lk'||hit==='lf'?H1:F,lk,p.lf);
    c.fillStyle=F;c.beginPath();c.arc(...p.hd,15.5,0,7);c.fill();seg(4,'#e8432f',[p.hd[0]-14,p.hd[1]-6],[p.hd[0]+13,p.hd[1]-6]);
    seg(13,F,[p.sh[0]+2,p.sh[1]+6],le,p.lh);c.fillStyle=col('lh','#ff5a45');c.beginPath();c.arc(...p.lh,12,0,7);c.fill()};
  const mixp=(a,b,t)=>{const o={};for(const k in B)o[k]=k==='re'||k==='rk'||k==='lk'?joint(k,a,b,t):lerp(a[k],b[k],t);return o};
  const joint=(k,a,b,t)=>{if(!a[k]&&!b[k])return 0;const f=(p)=>p[k]||(k==='re'?ik([p.sh[0]-2,p.sh[1]+6],p.rh,33,34,1):ik(p.hip,k==='rk'?p.rf:p.lf,48,48,-1));return lerp(f(a),f(b),t)};
  const say=(n)=>{$('mvn').textContent=n;$('mvt').textContent=n==='Guard'?'Hands high, weight even. Everything starts and finishes here.':P[n][2];document.querySelectorAll('#moves button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===n))};
  const tick=n=>{raf=0;const dt=Math.min(.04,(n-last)/1000||0);last=n;
    if(!cur&&q.length){cur=q.shift();t0=0;cur.hit=0;say(cur.n)}
    if(cur){t0+=dt/slow;const g={...B,...P[cur.n][0]},o=.16,h=.2,b=.32,e=x=>x*x*(3-2*x);
      pose=t0<o?mixp(B,g,e(t0/o)):t0<o+h?mixp(g,g,1):t0<o+h+b?mixp(g,B,e((t0-o-h)/b)):structuredClone(B);hit=t0>o*.6&&t0<o+h+.08?P[cur.n][1]:'';
      if(t0>=o*.85&&!cur.hit){cur.hit=1;if(cur.n!=='Block')av+={Jab:.6,Cross:1,Elbow:.8,Knee:1.1,Kick:1.4,'Push kick':1.1}[cur.n]}
      if(t0>o+h+b+(q.length?.02:.25)){cur=null;hit=''}}
    av+=(-ang*26-av*1.7)*dt;ang+=av*dt;ang=Math.max(-.05,ang);paint();if(cur||q.length||Math.abs(av)+Math.abs(ang)>.004)go();else{ang=av=0;paint()}};
  const go=()=>{if(!raf)raf=requestAnimationFrame(tick)};
  const play=(...n)=>{if(calm.matches){q=[];cur=null;pose=mixp(B,{...B,...P[n[0]][0]},1);hit=P[n[0]][1];say(n[0]);paint();return}cur=null;hit='';q=n.map(x=>({n:x}));last=performance.now();go()};
  Object.keys(P).forEach(n=>{const b=el('button','tog',n);b.type='button';b.dataset.m=n;b.onclick=()=>play(n);$('moves').append(b)});
  $('combo').onclick=()=>play('Jab','Cross','Knee','Jab','Cross','Kick');$('slow').onchange=e=>slow=e.target.checked?4:1;
  new ResizeObserver(paint).observe(cv);say('Guard');paint();
  // --- seasoning ---
  const N=['Salt','Sour','Sweet','Heat','Rich'],COL=['#fff6df','#d9f27a','#ff9ecb','#ff4a2f','#ffb54d'];
  const START=[['It tastes of nothing much.',[1,1,2,1,3]],['Someone added chilli twice.',[4,2,1,9,1]],['Far too much lime.',[3,9,1,3,2]],['Heavy and greasy.',[3,1,2,2,9]],['The salt slipped.',[9,2,1,2,3]],['It tastes like dessert.',[2,1,9,3,2]]];
  const feel=v=>[v[0]-.22*v[1]-.2*v[2],v[1]-.45*v[2]-.15*v[4],v[2]-.35*v[1]-.1*v[3],v[3]-.35*v[4]-.25*v[2],v[4]-.45*v[1]];
  const LO=[1.6,.6,-9,-9,-9],HI=[4.6,3.6,3.4,4,4];
  const HELP=[['Flat','Too salty'],['Dull','Too sharp'],['','Too sweet'],['','Too hot'],['','Too heavy']];
  const ADD=[['Salt',0,1,'Salt brings the other flavours forward.'],['Lime',1,1.3,'A squeeze of lime lifts it.'],['Sugar',2,1,'A little sugar rounds it off.'],['Chilli',3,1.2,'Chilli gives it an edge.'],['Coconut or butter',4,1.6,'Something rich calms it.'],['Plain stock',-1,0,'Plain stock spreads everything out.']];
  const put=(v,k)=>{const[,i,a]=ADD[k];return i<0?v.map(x=>x*.8):v.map((x,n)=>n===i?Math.min(14,x+a):x)};
  const next=v=>{let fr=[[v,-1]];const seen=new Set();for(let n=0;n<8;n++){const nx=[];for(const[x,f]of fr)for(const k of[5,1,2,4,0,3]){const y=put(x,k),id=y.map(z=>z.toFixed(1)).join();if(seen.has(id))continue;seen.add(id);const a=f<0?k:f;if(!judge(y)[0])return a;nx.push([y,a])}fr=nx}return 5};
  let dish=[],di=-1,mv=0;
  const judge=v=>{const f=feel(v);let w=0,m='',i=-1;f.forEach((x,k)=>{if(LO[k]-x>w){w=LO[k]-x;m=HELP[k][0];i=k}if(x-HI[k]>w){w=x-HI[k];m=HELP[k][1];i=k}});return[m,i]};
  const bowl=()=>{const f=feel(dish).map(x=>Math.max(.4,Math.min(10,x))),[m,b]=judge(dish),pt=(i,r)=>{const a=-Math.PI/2+i*Math.PI*2/5;return[150+Math.cos(a)*r,150+Math.sin(a)*r]};
    const S='http://www.w3.org/2000/svg',s=$('blob');s.replaceChildren();const add=(n,a,x)=>{const e=document.createElementNS(S,n);for(const k in a)e.setAttribute(k,a[k]);if(x)e.textContent=x;s.append(e)};
    const R=v=>18+v*10.5;add('circle',{cx:150,cy:150,r:R(4.2),fill:'none',stroke:'#fff',"stroke-opacity":.55,'stroke-dasharray':'5 7','stroke-width':2});
    const p=f.map((v,i)=>pt(i,R(v)));let d='';p.forEach((a,i)=>{const n=p[(i+1)%5];d+=(i?'':`M${(p[4][0]+a[0])/2} ${(p[4][1]+a[1])/2}`)+`Q${a[0]} ${a[1]} ${(a[0]+n[0])/2} ${(a[1]+n[1])/2}`});
    add('path',{d,fill:m?'#ff7a2a':'#58d27f','fill-opacity':.85});
    N.forEach((n,i)=>{const[x,y]=pt(i,R(f[i]));add('circle',{cx:x,cy:y,r:i===b?10:6,fill:COL[i]});const[a,z]=pt(i,139);add('text',{x:a,y:z+5,'text-anchor':'middle',fill:i===b?'#ffd23f':'#fff','font-size':16,'font-weight':800},n)});
    $('verdict').textContent=m?m+'.':`Balanced, in ${mv} ${mv===1?'move':'moves'}. Serve it.`;$('advice').textContent=m?'Hint: '+ADD[next(dish)][3]:'Notice how you fixed it: by adding something else, never by taking anything away.'};
  const dishUp=()=>{di=(di+1)%START.length;dish=[...START[di][1]];mv=0;$('story').textContent=START[di][0];bowl()};
  ADD.forEach(([n],k)=>{const b=el('button','tog','+ '+n);b.type='button';b.onclick=()=>{dish=put(dish,k);mv++;bowl()};$('adds').append(b)});
  $('newdish').onclick=dishUp;dishUp();self.__dish={judge,put,next,START};
  // --- wine ---
  const wf=$('wf'),hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mx=(a,b,t)=>'rgb('+hx(a).map((v,i)=>Math.round(v+(hx(b)[i]-v)*t))+')';
  const pour=()=>{const g=n=>wf.querySelector(`[name=${n}]:checked`).value,red=g('wg')==='red',r=+$('wr').value,s=+$('wk').value,o=+g('wo');
    const col=red?(s===0?mx('#f7b7a8','#f08a86',r/4):s===1?mx('#ee6f7c','#d23c5a',r/4):mx('#b0173f','#4d0420',(s-2)*.3+r*.1)):(s===0?mx('#f3f0b4','#f0cf5e',r/8+o*.22):mx('#f2c04c','#d9791f',s/4*.8+o*.08));
    $('wfill').setAttribute('fill',col);$('wtop').setAttribute('fill',col);
    const acid=5-r*.8,tan=Math.min(5,s*(red?1:.6)+(o===2?.8:0)+.2),alc=1.6+r*.75,oak=[.1,1.2,4][o];
    $('wbars').replaceChildren(...[['Acid, makes your mouth water',acid],['Tannin, dries your gums',tan],['Alcohol, feels warm',alc],['Oak, vanilla and spice',oak]].map(([n,v])=>{const l=el('li','',n),b=el('i');b.style.width=Math.max(3,v*20)+'%';l.append(b);return l}));
    $('wname').textContent=red?(s===0?'Very pale pink':s===1?'Rosé':s===2?'Light red':s===3?'Medium red':'Deep, firm red'):(s===0?(o===2?'Rich, oaked white':r<2?'Crisp white':r>3?'Ripe, full white':'Dry white'):s<3?'Lightly orange wine':'Orange wine');
    $('wrv').textContent=['Early','A little early','Ripe','Very ripe','Late'][r];$('wkv').textContent=['None','A few hours','A few days','A week or two','Three weeks or more'][s];
    $('wsay').textContent=[r<2?'Picked early, so it stays sharp and light.':r>2?'Picked late, so there is more sugar to turn into alcohol, and less acid.':'Picked ripe, with acid and sugar in balance.',s===0?(red?'With no time on the skins, even a red grape makes a pale wine.':'The skins were taken away at once, so there is little grip.'):s<3?'Some skin contact adds colour and a little grip.':'Long skin contact gives deep colour and a firm, drying feel.',['Steel keeps the fruit bright.','Old oak softens it without adding much flavour.','New oak adds vanilla and spice, and can hide delicate fruit.'][o]].join(' ')};
  wf.addEventListener('input',pour);wf.addEventListener('submit',e=>e.preventDefault());pour();
  // --- chapters ---
  self.openChapter=(k,id)=>{const x=CH[k][id],ks=Object.keys(CH[k]),nx=ks[(ks.indexOf(id)+1)%ks.length],[z,px,py]=x.v.split(','),img=$('cimg');
    img.src={'muay-thai':'thai',cooking:'cook',wine:'wine'}[k]+'.svg';img.style.cssText=`--x:72%;transform:scale(${z});transform-origin:${px} ${py};animation:none`;
    const nm={'muay-thai':'Muay Thai',cooking:'Cooking',wine:'Wine making'}[k];
    $('cback').textContent='← '+nm;$('cback').href='#'+k;$('ct').textContent=x.t;$('ck').textContent=x.k;
    $('cs').replaceChildren(...x.s.map(([a,b])=>{const d=el('div');d.append(el('h2','',a),el('p','lead',b));return d}));
    $('cm').replaceChildren(...x.m.map(([a,b])=>{const l=el('li');l.append(el('h3','',a),el('p','',b));return l}));
    $('chh').replaceChildren(...x.h.map((a,i)=>{const l=el('li');l.append(el('b','',i+1),el('p','',a));return l}));
    const others=$('cnav');others.replaceChildren(...ks.map(i=>{const a=el('a','',CH[k][i].t);a.href='#'+k+'/'+i;if(i===id)a.setAttribute('aria-current','page');return a}));
    $('cn').href='#'+k+'/'+nx;$('cnt').textContent=CH[k][nx].t;$('cb').dataset.plan=k};
}