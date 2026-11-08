const $=s=>document.querySelector(s);
const S={lang:'en',step:'what',cat:null,budget:0,weeks:null,options:[],product:null,calc:null,pending:null,plan:null,planEl:null,sheetState:null,timer:null};
const OTHER=[
  {name:{en:'Fridge for Ammu',bn:'আম্মুর জন্য ফ্রিজ'},icon:'❄️',saved:37200,target:60000},
  {name:{en:'Eid gifts',bn:'ঈদের উপহার'},icon:'🎁',saved:4500,target:15000}
];
const GRADS=['linear-gradient(135deg,#E60154,#FA0070)','linear-gradient(135deg,#FA0070,#FF5C9E)','linear-gradient(135deg,#B8003F,#E60154)'];
const SOFT=['#FFE6F0','#FFF0F6','#FFDCEA'];
const CATS={
  phone:{icon:'📱',en:'Phone',bn:'ফোন',min:10000,max:150000,def:45000,step:1000,
    names:['Lumen A7 5G','Zephyr Note 14','Aero Pro X'],
    specs:[['6.7" AMOLED 120Hz','50MP OIS camera','5000mAh · 45W'],['6.6" AMOLED','108MP camera','5500mAh · 67W'],['6.8" LTPO 120Hz','Triple 50MP','12GB / 256GB']]},
  laptop:{icon:'💻',en:'Laptop',bn:'ল্যাপটপ',min:35000,max:250000,def:85000,step:1000,
    names:['Vertex Book 14','Nimbus Air 15','Forge Pro 16'],
    specs:[['Core i5 · 16GB','512GB SSD','14" FHD IPS'],['Ryzen 7 · 16GB','1TB SSD','15.6" 2.5K'],['Core Ultra 7 · 32GB','1TB SSD','16" OLED']]},
  fridge:{icon:'🧊',en:'Fridge',bn:'ফ্রিজ',min:25000,max:180000,def:60000,step:1000,
    names:['FrostLine 252L','CoolNest 300L','Arctica 380L Smart'],
    specs:[['252L · Non-frost','Inverter','10-yr compressor'],['300L · Inverter','Twin cooling','Low noise'],['380L · Wi-Fi','Convertible','Smart control']]},
  tv:{icon:'📺',en:'TV',bn:'টিভি',min:20000,max:200000,def:55000,step:1000,
    names:['Vista 43" 4K','Lumo 50" QLED','Cinema 55" QLED'],
    specs:[['4K UHD','Smart TV','Dolby Audio'],['QLED 4K','Google TV','HDR10+'],['120Hz panel','Dolby Vision','Google TV']]}
};
const T={
en:{brand:'Kinbo',online:'Online · plans in seconds',myPlans:'My plans',today:'Today',foot:'Payments via <b>bKash</b> · Demo prototype, sample prices',ph:'Type what you want to buy…',
cvTitle:'Your plan',cvLive:'Updates live as you chat',emptyT:'Your plan builds here',emptyS:'Pick a product in the chat. Your budget, best options and bKash schedule will appear here, live.',
sBudget:'Budget',sPick:'Product',sPlan:'Plan',sBk:'bKash',budget:'Budget',needBy:'Needed by',price:'Price',choosePay:'Choose how to pay in the chat',pickHint:'Pick one of the 3 options in the chat',
lookingFor:'Looking for',around:'Budget around {b}',lowest:'Lowest of 6 shops',
saved:'saved',of:'of {a}',daysLeft:'Yours by {d}',onTrack:'On track',upcoming:'Auto-save schedule',more:'+ {n} more weekly saves',paid:'Paid',due:'Due',
autoOn:'bKash Auto-Save · Active',autoSub:'Every week · ending {d} · pause anytime',paidOn:'Paid with bKash',paidSub:'Receipt saved · TrxID demo-8KX29',splitOn:'bKash · 1 of 2 paid',splitSub:'Next {a} on {d}',
delivery:'Delivery in 2–3 days',order:'Order confirmed',alertOn:'Price watch on',otherPlans:'Other plans',
greetA:'Hi Nusrat 👋 I\'m <b>Kinbo</b>, your purchase planner.',greetB:'Tell me what you want to buy. I\'ll find the right one, plan the money, and you pay easily with bKash.',
askBudget:'{i} Nice! What\'s your budget?',budgetHint:'Drag to set. I\'ll find the best options around it.',setBudget:'Set budget',
askWhen:'Got it. When do you need it?',w0:'This week',w4:'In 1 month',w12:'In 3 months',w26:'In 6 months',
showOpts:'I compared prices from 6 shops. Here are 3 picks around <b>{b}</b>:',take:'Choose this',tags:['Best value','Most popular','Premium pick'],userTake:'I\'ll take the {n}',
howPay:'Great choice! How do you want to pay for it?',pNow:'Pay now',pNowS:'Full {a} with bKash, one tap',pSave:'Save up & buy',pSaveS:'{a}/week for {w} weeks, auto from bKash',pSplit:'Half now, half later',pSplitS:'{a} today + {a} in 30 days',rec:'Best for you',
shSaveT:'Set up bKash Auto-Save',shPayT:'Pay with bKash',rGoal:'Goal',rWeekly:'Every week',rFirst:'First save',rDur:'Duration',rAmt:'You pay now',rLater:'Second payment',weeksN:'{w} weeks',todayW:'Today',
remind:'Remind me 1 day before each payment',shNote:'You\'ll approve this once in the bKash app. Pause or cancel anytime.',shBtn:'Continue with bKash',cancel:'Not now',
waitT:'Approve in your bKash app',waitS:'We sent a request to your bKash account. Open the app and confirm.',sim:'Simulate approval (demo)',waiting:'Waiting for approval…',
okT:'You\'re all set!',okSave:'Auto-Save is on. {a} saved today.',okPay:'{a} paid. Your order is confirmed.',done:'Done',
fSave:'Your <b>{n}</b> plan is live 🎯 First {a} is saved. I\'ll remind you a day before every auto-save, and it\'s yours by <b>{d}</b>.',
fNow:'Paid! 🎉 Your <b>{n}</b> is ordered. Delivery in 2–3 days. The receipt is in your plan.',
fSplit:'First half paid ✅ Your <b>{n}</b> is ordered. The next {a} is due on <b>{d}</b>. I\'ll remind you.',
cAlert:'🔔 Alert me on price drops',cNew:'➕ Plan another purchase',cView:'📊 View my plan',
alertMsg:'Done 🔔 If the price drops, I\'ll tell you and lower your goal automatically.',newAsk:'Sure! What\'s next on your list?',
fallback:'In this demo I can plan phones, laptops, fridges and TVs. Tap one below 👇',cancelled:'No problem. Pick any option above when you\'re ready.'},
bn:{brand:'কিনবো',online:'অনলাইন · সেকেন্ডেই প্ল্যান',myPlans:'আমার প্ল্যান',today:'আজ',foot:'পেমেন্ট <b>বিকাশে</b> · ডেমো প্রোটোটাইপ, নমুনা দাম',ph:'কী কিনতে চান লিখুন…',
cvTitle:'আপনার প্ল্যান',cvLive:'চ্যাটের সাথে সাথে আপডেট হয়',emptyT:'আপনার প্ল্যান এখানে তৈরি হবে',emptyS:'চ্যাটে একটা পণ্য বেছে নিন। বাজেট, সেরা অপশন আর বিকাশ শিডিউল এখানে লাইভ দেখাবে।',
sBudget:'বাজেট',sPick:'পণ্য',sPlan:'প্ল্যান',sBk:'বিকাশ',budget:'বাজেট',needBy:'কবের মধ্যে',price:'দাম',choosePay:'চ্যাটে পেমেন্টের ধরন বেছে নিন',pickHint:'চ্যাটের ৩টি অপশন থেকে একটা বেছে নিন',
lookingFor:'খুঁজছেন',around:'বাজেট প্রায় {b}',lowest:'৬টি দোকানের মধ্যে সর্বনিম্ন',
saved:'জমেছে',of:'{a} এর মধ্যে',daysLeft:'{d} এর মধ্যে আপনার',onTrack:'ঠিক পথে আছেন',upcoming:'অটো-সেভ শিডিউল',more:'+ আরও {n}টি সাপ্তাহিক সেভ',paid:'পরিশোধিত',due:'বাকি',
autoOn:'বিকাশ অটো-সেভ · চালু',autoSub:'প্রতি সপ্তাহে · শেষ {d} · যেকোনো সময় বন্ধ করুন',paidOn:'বিকাশে পরিশোধিত',paidSub:'রসিদ সেভ করা আছে · TrxID demo-8KX29',splitOn:'বিকাশ · ২টির ১টি পরিশোধিত',splitSub:'পরের {a}, {d}',
delivery:'২–৩ দিনে ডেলিভারি',order:'অর্ডার কনফার্ম',alertOn:'দাম নজরে রাখা হচ্ছে',otherPlans:'অন্যান্য প্ল্যান',
greetA:'হাই নুসরাত 👋 আমি <b>কিনবো</b>, আপনার কেনাকাটার প্ল্যানার।',greetB:'কী কিনতে চান বলুন। সঠিকটা খুঁজে দেব, টাকার প্ল্যান করে দেব, আর বিকাশে সহজে পেমেন্ট করবেন।',
askBudget:'{i} দারুণ! আপনার বাজেট কত?',budgetHint:'টেনে ঠিক করুন। এর আশেপাশে সেরা অপশন খুঁজে দেব।',setBudget:'বাজেট ঠিক করুন',
askWhen:'বুঝেছি। কবের মধ্যে লাগবে?',w0:'এই সপ্তাহে',w4:'১ মাসে',w12:'৩ মাসে',w26:'৬ মাসে',
showOpts:'৬টি দোকানের দাম মিলিয়ে দেখেছি। <b>{b}</b> এর আশেপাশে ৩টি সেরা পছন্দ:',take:'এটা নেব',tags:['সেরা দাম','সবচেয়ে জনপ্রিয়','প্রিমিয়াম'],userTake:'{n} নেব',
howPay:'চমৎকার পছন্দ! কীভাবে পেমেন্ট করবেন?',pNow:'এখনই পেমেন্ট',pNowS:'বিকাশে পুরো {a}, এক ট্যাপে',pSave:'জমিয়ে কিনুন',pSaveS:'প্রতি সপ্তাহে {a}, {w} সপ্তাহ, বিকাশ থেকে অটো',pSplit:'অর্ধেক এখন, অর্ধেক পরে',pSplitS:'আজ {a} + ৩০ দিন পর {a}',rec:'আপনার জন্য সেরা',
shSaveT:'বিকাশ অটো-সেভ চালু করুন',shPayT:'বিকাশে পেমেন্ট',rGoal:'লক্ষ্য',rWeekly:'প্রতি সপ্তাহে',rFirst:'প্রথম সেভ',rDur:'সময়',rAmt:'এখন দেবেন',rLater:'দ্বিতীয় পেমেন্ট',weeksN:'{w} সপ্তাহ',todayW:'আজ',
remind:'প্রতিটি পেমেন্টের ১ দিন আগে মনে করিয়ে দিন',shNote:'বিকাশ অ্যাপে একবার অনুমোদন দিলেই হবে। যেকোনো সময় বন্ধ বা বাতিল করতে পারবেন।',shBtn:'বিকাশ দিয়ে এগিয়ে যান',cancel:'এখন না',
waitT:'বিকাশ অ্যাপে অনুমোদন দিন',waitS:'আপনার বিকাশ অ্যাকাউন্টে রিকোয়েস্ট পাঠানো হয়েছে। অ্যাপ খুলে কনফার্ম করুন।',sim:'অনুমোদন সিমুলেট করুন (ডেমো)',waiting:'অনুমোদনের অপেক্ষায়…',
okT:'সব রেডি!',okSave:'অটো-সেভ চালু। আজ {a} জমা হয়েছে।',okPay:'{a} পরিশোধিত। অর্ডার কনফার্ম।',done:'ঠিক আছে',
fSave:'আপনার <b>{n}</b> প্ল্যান চালু 🎯 প্রথম {a} জমা হয়েছে। প্রতিটি অটো-সেভের এক দিন আগে মনে করিয়ে দেব। <b>{d}</b> এর মধ্যে এটা আপনার।',
fNow:'পেমেন্ট হয়েছে! 🎉 আপনার <b>{n}</b> অর্ডার হয়েছে। ২–৩ দিনে ডেলিভারি। রসিদ প্ল্যানে আছে।',
fSplit:'প্রথম অর্ধেক পরিশোধিত ✅ <b>{n}</b> অর্ডার হয়েছে। পরের {a} দিতে হবে <b>{d}</b>; আমি মনে করিয়ে দেব।',
cAlert:'🔔 দাম কমলে জানাবেন',cNew:'➕ আরেকটা কেনাকাটা প্ল্যান',cView:'📊 আমার প্ল্যান দেখুন',
alertMsg:'হয়ে গেছে 🔔 দাম কমলে জানাব, আর আপনার লক্ষ্য নিজে থেকেই কমিয়ে দেব।',newAsk:'অবশ্যই! এরপর কী কিনতে চান?',
fallback:'এই ডেমোতে ফোন, ল্যাপটপ, ফ্রিজ আর টিভি প্ল্যান করতে পারি। নিচে একটা বেছে নিন 👇',cancelled:'সমস্যা নেই। তৈরি হলে উপরের যেকোনো অপশন বেছে নিন।'}
};
function t(k,v={}){let s=T[S.lang][k]??T.en[k]??k;if(typeof s!=='string')return s;for(const x in v)s=s.split('{'+x+'}').join(v[x]);return s;}
const loc=()=>S.lang==='bn'?'bn-BD':'en-IN';
const num=n=>new Intl.NumberFormat(loc()).format(n);
const money=n=>'৳'+num(n);
const dt=d=>d.toLocaleDateString(S.lang==='bn'?'bn-BD':'en-GB',{day:'numeric',month:'short'});
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x;};
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const AV='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>';

/* ---------- message engine ---------- */
let Q=Promise.resolve();
const msgsIn=$('#msgsIn'),msgs=$('#msgs');
function scrollDown(){requestAnimationFrame(()=>msgs.scrollTop=msgs.scrollHeight);}
function append(el){msgsIn.appendChild(el);scrollDown();return el;}
function me(html){const r=document.createElement('div');r.className='row user';r.innerHTML=`<div class="bubble">${html}</div>`;append(r);}
function say(html,o={}){
  Q=Q.then(()=>new Promise(res=>{
    const tip=document.createElement('div');tip.className='row';
    tip.innerHTML=`<div class="av">${AV}</div><div class="bubble typing"><span></span><span></span><span></span></div>`;
    append(tip);
    setTimeout(()=>{tip.remove();const r=document.createElement('div');
      r.className='row'+(o.card?' card-row':'');
      r.innerHTML=o.card?`<div class="av ghost"></div><div class="content">${html}</div>`:`<div class="av">${AV}</div><div class="bubble">${html}</div>`;
      append(r);if(o.after)o.after(r);res();},o.delay??(o.card?450:700));
  }));return Q;
}
function lock(el){const g=el.closest('.interactive');if(!g||g.classList.contains('used'))return false;g.classList.add('used');el.classList.add('sel');return true;}
function lockAll(sel){document.querySelectorAll(sel+':not(.used)').forEach(g=>g.classList.add('used'));}

/* ---------- flow ---------- */
function catChips(){return `<div class="chips interactive cats">${Object.keys(CATS).map(k=>`<button class="chip" onclick="pickCat('${k}',this)">${CATS[k].icon} ${CATS[k][S.lang]}</button>`).join('')}</div>`;}
function start(){S.step='what';say(t('greetA'));say(t('greetB'));say(catChips(),{card:true});render();}

function pickCat(k,el){
  if(el){if(!lock(el))return;}else lockAll('.cats');
  if(S.step!=='what')return;
  const c=CATS[k];S.cat=k;S.budget=c.def;S.step='budget';
  me(`${c.icon} ${c[S.lang]}`);
  say(t('askBudget',{i:c.icon}));
  say(budgetCard(),{card:true});render();
}
function budgetCard(){const c=CATS[S.cat];const p=(S.budget-c.min)/(c.max-c.min)*100;
  return `<div class="card budget interactive bud"><div class="b-top"><span class="lbl">${t('budget')}</span><span class="b-val">${money(S.budget)}</span></div>
  <input type="range" min="${c.min}" max="${c.max}" step="${c.step}" value="${S.budget}" style="--p:${p}%" oninput="onBudget(this)">
  <div class="b-scale"><span>${money(c.min)}</span><span>${money(c.max)}</span></div>
  <p class="hint">${t('budgetHint')}</p><button class="btn primary full" onclick="setBudget(this)">${t('setBudget')} →</button></div>`;}
function onBudget(r){const c=CATS[S.cat];S.budget=+r.value;r.style.setProperty('--p',((S.budget-c.min)/(c.max-c.min)*100)+'%');r.closest('.card').querySelector('.b-val').textContent=money(S.budget);render();}
function setBudget(el){
  if(el){if(!lock(el))return;}else lockAll('.bud');
  if(S.step!=='budget')return;
  S.step='when';me(money(S.budget));say(t('askWhen'));
  say(`<div class="chips interactive whens">${[0,4,12,26].map(w=>`<button class="chip" onclick="pickWhen(${w},this)">🗓 ${t('w'+w)}</button>`).join('')}</div>`,{card:true});render();
}
function pickWhen(w,el){
  if(!lock(el))return;S.weeks=w;S.step='pick';me(t('w'+w));
  const c=CATS[S.cat];
  S.options=[.86,.98,1.12].map((f,i)=>({i,name:c.names[i],icon:c.icon,price:Math.max(999,Math.round(S.budget*f/500)*500-1),specs:c.specs[i]}));
  say(t('showOpts',{b:money(S.budget)}));
  say(`<div class="prods interactive">${S.options.map(p=>`<div class="prod"><div class="tile" style="background:${GRADS[p.i]}"><span class="tag">${t('tags')[p.i]}</span>${p.icon}</div>
   <div class="pb"><h4>${p.name}</h4><div class="price">${money(p.price)}</div>${p.i===0?`<div class="low">✓ ${t('lowest')}</div>`:''}
   <ul>${p.specs.map(s=>`<li>${s}</li>`).join('')}</ul><button class="btn primary" onclick="pickProd(${p.i},this)">${t('take')}</button></div></div>`).join('')}</div>`,{card:true});
  render();
}
function pickProd(i,el){
  const card=el.closest('.prod');const g=el.closest('.interactive');if(g.classList.contains('used'))return;
  g.classList.add('used');card.classList.add('sel');
  S.product=S.options[i];S.step='plan';me(t('userTake',{n:S.product.name}));
  const price=S.product.price,sw=S.weeks||4;
  S.calc={weeks:sw,weekly:Math.ceil(price/sw/10)*10,half:Math.ceil(price/2)};
  const rec=S.weeks===0?'now':S.weeks>=12?'save':'split';
  const opt=(k,ic,bg,title,sub)=>`<button class="popt" onclick="pickPlan('${k}',this)"><span class="pi" style="background:${bg}">${ic}</span><span class="pt"><b>${title}${rec===k?` <span class="rec">${t('rec')}</span>`:''}</b><small>${sub}</small></span><span class="arr">›</span></button>`;
  say(t('howPay'));
  say(`<div class="plans interactive pl">
    ${opt('save','🎯',SOFT[0],t('pSave'),t('pSaveS',{a:money(S.calc.weekly),w:num(sw)}))}
    ${opt('now','⚡',SOFT[2],t('pNow'),t('pNowS',{a:money(price)}))}
    ${opt('split','🌓',SOFT[1],t('pSplit'),t('pSplitS',{a:money(S.calc.half)}))}</div>`,{card:true});
  render();
}
function pickPlan(k,el){
  const g=el.closest('.interactive');if(g.classList.contains('used'))return;
  g.querySelectorAll('.popt').forEach(b=>b.classList.remove('sel'));el.classList.add('sel');
  S.pending=k;S.planEl=g;me(k==='save'?t('pSave'):k==='now'?t('pNow'):t('pSplit'));
  openSheet();
}

/* ---------- bKash sheet ---------- */
function openSheet(){S.sheetState='confirm';drawSheet();$('#sheet').classList.add('open');}
function drawSheet(){
  const p=S.product,k=S.pending,c=S.calc,today=new Date();let h='';
  if(S.sheetState==='confirm'){
    const rows=k==='save'?[[t('rGoal'),money(p.price)],[t('rWeekly'),money(c.weekly),1],[t('rFirst'),t('todayW')],[t('rDur'),t('weeksN',{w:num(c.weeks)})]]
      :k==='now'?[[t('rAmt'),money(p.price),1]]
      :[[t('rAmt'),money(c.half),1],[t('rLater'),`${money(p.price-c.half)} · ${dt(addDays(today,30))}`]];
    h=`<div class="sh-top"><span class="bl">bKash</span><h3>${k==='save'?t('shSaveT'):t('shPayT')}</h3></div>
    <div class="sh-prod"><span class="ic" style="background:${GRADS[p.i]}">${p.icon}</span><div><b>${p.name}</b><span>${money(p.price)}</span></div></div>
    <div class="rows">${rows.map(r=>`<div class="${r[2]?'big':''}"><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')}</div>
    ${k!=='now'?`<label class="chk"><input type="checkbox" checked> ${t('remind')}</label>`:''}
    <div class="sh-btns"><button class="btn bkash full" onclick="sheetGo()">${t('shBtn')}</button><button class="btn ghost full" onclick="closeSheet(false)">${t('cancel')}</button></div>
    <p class="sh-note">🔒 ${t('shNote')}</p>`;
  }else if(S.sheetState==='wait'){
    h=`<div class="wait"><div class="phone"><span class="bl">bKash</span></div><h3>${t('waitT')}</h3><p>${t('waitS')}</p>
    <button class="btn bkash full" onclick="approve()"><span class="spin"></span> ${t('sim')}</button><p class="wait-note">${t('waiting')}</p></div>`;
  }else{
    const amt=k==='save'?c.weekly:k==='now'?p.price:c.half;
    h=`<div class="ok"><div class="okc"><svg viewBox="0 0 24 24" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>
    <h3>${t('okT')}</h3><p>${k==='save'?t('okSave',{a:money(amt)}):t('okPay',{a:money(amt)})}</p>
    <button class="btn primary full" onclick="closeSheet(true)">${t('done')}</button></div>`;
  }
  $('#sheetP').innerHTML=h;
}
function sheetGo(){S.sheetState='wait';drawSheet();clearTimeout(S.timer);S.timer=setTimeout(approve,3200);}
function approve(){
  clearTimeout(S.timer);if(S.sheetState!=='wait')return;
  const p=S.product,k=S.pending,c=S.calc,today=new Date();
  S.plan={type:k,price:p.price,weekly:c.weekly,weeks:c.weeks,half:c.half,start:today,alert:false,
    saved:k==='save'?c.weekly:k==='now'?p.price:c.half,
    end:k==='save'?addDays(today,(c.weeks-1)*7):addDays(today,30)};
  S.sheetState='ok';drawSheet();confetti();render();
}
function closeSheet(done){
  clearTimeout(S.timer);
  if(S.sheetState==='ok'){done=true;}
  else if(S.sheetState==='wait'){return;}
  $('#sheet').classList.remove('open');
  if(done){S.planEl&&S.planEl.classList.add('used');finish();}
  else{S.planEl&&S.planEl.querySelectorAll('.popt').forEach(b=>b.classList.remove('sel'));say(t('cancelled'));}
  S.sheetState=null;
}
function finish(){
  S.step='done';const p=S.plan,n=S.product.name;
  if(p.type==='save')say(t('fSave',{n,a:money(p.weekly),d:dt(p.end)}));
  else if(p.type==='now')say(t('fNow',{n}));
  else say(t('fSplit',{n,a:money(p.price-p.half),d:dt(p.end)}));
  say(`<div class="chips after"><button class="chip" onclick="doAlert(this)">${t('cAlert')}</button><button class="chip" onclick="doView()">${t('cView')}</button><button class="chip" onclick="doNew(this)">${t('cNew')}</button></div>`,{card:true,after:()=>{if(isMobile())setTimeout(()=>toggleCanvas(true),900);}});
}
function doAlert(el){el.disabled=true;me(el.textContent);if(S.plan)S.plan.alert=true;say(t('alertMsg'));render();}
function doView(){isMobile()?toggleCanvas(true):flashCanvas();}
function doNew(el){if(el)el.disabled=true;me(t('cNew'));resetPlan(true);say(t('newAsk'));say(catChips(),{card:true});}
function headerNew(){if(S.step==='what')return;lockAll('.interactive');me(t('cNew'));resetPlan(!!S.plan);say(t('newAsk'));say(catChips(),{card:true});}
function resetPlan(archive){
  if(archive&&S.plan&&S.product){OTHER.unshift({name:{en:S.product.name,bn:S.product.name},icon:S.product.icon,saved:S.plan.saved,target:S.plan.price});}
  Object.assign(S,{step:'what',cat:null,budget:0,weeks:null,options:[],product:null,calc:null,pending:null,plan:null,planEl:null});
  render();
}

/* ---------- text input ---------- */
function send(e){
  e.preventDefault();const inp=$('#inp');const v=inp.value.trim();if(!v)return;inp.value='';
  const low=v.toLowerCase();
  const KW={phone:['phone','mobile','smartphone','ফোন','মোবাইল'],laptop:['laptop','notebook','computer','ল্যাপটপ','কম্পিউটার'],fridge:['fridge','refrigerator','freezer','ফ্রিজ','ফ্রিজার'],tv:['tv','television','টিভি']};
  const latin=v.replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d));
  const m=latin.match(/(\d[\d,]*)\s*(k|হাজার)?/i);
  if(S.step==='what'){
    const cat=Object.keys(KW).find(k=>KW[k].some(w=>low.includes(w)));
    if(cat){me(esc(v));S.step='what';lockAll('.cats');
      const c=CATS[cat];S.cat=cat;S.budget=c.def;S.step='budget';
      if(m){let n=+m[1].replace(/,/g,'');if(m[2]||n<1000)n*=1000;S.budget=Math.min(c.max,Math.max(c.min,n));}
      say(t('askBudget',{i:c.icon}));say(budgetCard(),{card:true});render();return;}
  }
  if(S.step==='budget'&&m){let n=+m[1].replace(/,/g,'');if(m[2]||n<1000)n*=1000;const c=CATS[S.cat];S.budget=Math.min(c.max,Math.max(c.min,n));
    document.querySelectorAll('.bud:not(.used)').forEach(b=>{const r=b.querySelector('input');r.value=S.budget;onBudget(r);});
    lockAll('.bud');S.step='budget';
    S.step='when';me(esc(v));say(t('askWhen'));
    say(`<div class="chips interactive whens">${[0,4,12,26].map(w=>`<button class="chip" onclick="pickWhen(${w},this)">🗓 ${t('w'+w)}</button>`).join('')}</div>`,{card:true});render();return;}
  me(esc(v));
  if(S.step==='what'||S.step==='done'){say(t('fallback'));if(S.step==='done')resetPlan(true);lockAll('.cats');say(catChips(),{card:true});}
  else say(t('cancelled'));
}

/* ---------- canvas ---------- */
function render(){
  const b=$('#cvBody');let h='';
  if(!S.cat){
    h+=`<div class="empty"><div class="art"><div class="a1"></div><div class="a2">🛍️</div></div><h3>${t('emptyT')}</h3><p>${t('emptyS')}</p></div>`;
  }else{
    const c=CATS[S.cat];
    const st=[['sBudget',S.step!=='budget','budget'],['sPick',!!S.product,'pick'],['sPlan',!!S.plan,'plan'],['sBk',!!S.plan,'x']];
    const cur=S.step==='budget'?'budget':(S.step==='when'||S.step==='pick')?'pick':S.step==='plan'?'plan':'';
    h+=`<div class="steps">${st.map(s=>`<div class="st ${s[1]?'done':(s[2]===cur?'cur':'')}"><div class="bar"><i></i></div>${t(s[0])}</div>`).join('')}</div>`;
    if(S.product){
      const p=S.product;
      h+=`<div class="hero" style="background:${GRADS[p.i]}"><span class="ic">${p.icon}</span><div><small>${c[S.lang]}</small><h3>${p.name}</h3><div class="hp">${money(p.price)}</div></div></div>`;
    }else{
      h+=`<div class="hero" style="background:linear-gradient(135deg,#E60154,#FA0070)"><span class="ic">${c.icon}</span><div><small>${t('lookingFor')}</small><h3>${c[S.lang]}</h3><div class="hp">${t('around',{b:money(S.budget)})}</div></div></div>`;
    }
    h+=`<div class="stats"><div class="stat"><small>${t('budget')}</small><b>${money(S.budget)}</b></div><div class="stat"><small>${t('needBy')}</small><b>${S.weeks==null?'—':t('w'+S.weeks)}</b></div><div class="stat"><small>${t('price')}</small><b>${S.product?money(S.product.price):'—'}</b></div></div>`;
    if(S.plan){
      const P=S.plan,pct=Math.min(1,P.saved/P.price),C=2*Math.PI*52;
      h+=`<div class="prog"><div class="ringw"><svg class="ring" viewBox="0 0 120 120"><circle class="trk" cx="60" cy="60" r="52"/><circle class="bar" cx="60" cy="60" r="52" style="stroke-dasharray:${C};stroke-dashoffset:${C}" data-off="${C*(1-pct)}"/></svg>
        <div class="ringc"><div><b>${num(Math.round(pct*100))}%</b><small>${t('saved')}</small></div></div></div>
        <div class="pt"><b>${money(P.saved)}</b><span>${t('of',{a:money(P.price)})}</span>
        ${P.type==='now'?`<span class="pill mint">✓ ${t('order')}</span>`:`<span class="pill mint">● ${t('onTrack')}</span>`}
        ${P.alert?`<div style="margin-top:6px"><span class="pill pink">🔔 ${t('alertOn')}</span></div>`:''}</div></div>`;
      h+=`<div class="sec-t">${t('upcoming')}<span class="pill pink">${P.type==='save'?t('daysLeft',{d:dt(P.end)}):P.type==='now'?t('delivery'):dt(P.end)}</span></div><div class="sched">`;
      if(P.type==='save'){
        for(let i=0;i<Math.min(4,P.weeks);i++){const d=addDays(P.start,i*7);
          h+=`<div class="si ${i===0?'paid':''}"><span class="dt">${dt(d).replace(' ','<br>')}</span><span class="sx">${i===0?t('paid'):t('rWeekly')}<small>bKash Auto-Save</small></span><b>${money(P.weekly)}</b></div>`;}
        h+=`</div>${P.weeks>4?`<div class="more">${t('more',{n:num(P.weeks-4)})}</div>`:''}`;
      }else if(P.type==='split'){
        h+=`<div class="si paid"><span class="dt">${dt(P.start).replace(' ','<br>')}</span><span class="sx">${t('paid')}<small>bKash</small></span><b>${money(P.half)}</b></div>
            <div class="si"><span class="dt">${dt(P.end).replace(' ','<br>')}</span><span class="sx">${t('due')}<small>bKash</small></span><b>${money(P.price-P.half)}</b></div></div>`;
      }else{
        h+=`<div class="si paid"><span class="dt">${dt(P.start).replace(' ','<br>')}</span><span class="sx">${t('paid')}<small>${t('delivery')}</small></span><b>${money(P.price)}</b></div></div>`;
      }
      const bk=P.type==='save'?[t('autoOn'),t('autoSub',{d:dt(P.end)})]:P.type==='now'?[t('paidOn'),t('paidSub')]:[t('splitOn'),t('splitSub',{a:money(P.price-P.half),d:dt(P.end)})];
      h+=`<div class="bk"><span class="bl">bKash</span><div class="bx"><b>${bk[0]}</b><span>${bk[1]}</span></div></div>`;
    }else if(S.product){
      h+=`<div class="empty" style="padding:18px"><p>💳 ${t('choosePay')}</p></div>`;
    }else if(S.step==='pick'){
      h+=`<div class="empty" style="padding:18px"><p>👈 ${t('pickHint')}</p></div>`;
    }
  }
  if(OTHER.length){
    h+=`<div class="sec-t">${t('otherPlans')}</div><div>${OTHER.map(o=>{const pc=Math.round(o.saved/o.target*100);
      return `<div class="op"><span class="oi">${o.icon}</span><div class="ox"><b>${o.name[S.lang]}</b><div class="ob"><i style="width:${pc}%"></i></div></div><span class="opc">${num(pc)}%</span></div>`;}).join('')}</div>`;
  }
  b.innerHTML=h;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const bar=b.querySelector('.ring .bar');if(bar)bar.style.strokeDashoffset=bar.dataset.off;}));
  renderMini();
}
function renderMini(){
  const m=$('#mini');$('#pc').textContent=num(OTHER.length+(S.plan?1:0));
  if(!S.plan){m.hidden=true;return;}
  const P=S.plan,pc=Math.round(P.saved/P.price*100);
  m.hidden=false;
  m.innerHTML=`<span class="mi" style="background:${SOFT[S.product.i]}">${S.product.icon}</span><div class="mx"><b>${S.product.name}</b>${money(P.saved)} / ${money(P.price)}<div class="mb"><i style="width:${pc}%"></i></div></div><span class="mp">${num(pc)}%</span>`;
}

/* ---------- UI helpers ---------- */
function isMobile(){return $('#app').getBoundingClientRect().width<=820;}
function toggleCanvas(o){$('#canvas').classList.toggle('open',o);}
function flashCanvas(){const c=$('#canvas');c.classList.remove('flash');void c.offsetWidth;c.classList.add('flash');}
function setMode(m){document.body.classList.toggle('mode-mobile',m==='mobile');document.body.classList.toggle('mode-desktop',m==='desktop');
  $('#dDesk').classList.toggle('on',m==='desktop');$('#dMob').classList.toggle('on',m==='mobile');toggleCanvas(false);scrollDown();}
function setLang(l){S.lang=l;document.documentElement.lang=l;document.body.classList.toggle('lang-bn',l==='bn');
  $('#lEn').classList.toggle('on',l==='en');$('#lBn').classList.toggle('on',l==='bn');
  document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=t(e.dataset.i));$('#inp').placeholder=t('ph');
  if(S.sheetState)drawSheet();render();}
function confetti(){const box=$('#confetti');const cols=['#FA0070','#E60154','#FFFFFF','#FF7AB0','#FFC2DA','#B8003F'];
  for(let i=0;i<70;i++){const c=document.createElement('i');c.style.left=Math.random()*100+'%';c.style.background=cols[i%cols.length];
    c.style.animationDuration=(1.6+Math.random()*1.4)+'s';c.style.animationDelay=(Math.random()*.3)+'s';c.style.transform=`rotate(${Math.random()*360}deg)`;box.appendChild(c);}
  setTimeout(()=>box.innerHTML='',3400);}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.sheetState==='confirm')closeSheet(false);});
start();
