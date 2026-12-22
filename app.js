"use strict";
/* ---------- the program ---------- */
const B={ // id: [title on the spine, author, height, width, parts or 0, warm-up]
warburton:["A Little History of Philosophy","Nigel Warburton",252,34,["Socrates and Plato","Rousseau","Kant","Hegel","Marx"],1],
meno:["Meno","Plato",206,30,0],
hobsbawm:["The Age of Revolution","Hobsbawm",236,32,["Chapter 1","Chapter 3"]],
rousseau:["Discourse on Inequality","Rousseau",214,34,0],
doyle:["The French Revolution","William Doyle",196,36,0],
james:["The Black Jacobins","C. L. R. James",244,34,["Chapter 1","Chapter 4","Chapter 5"]],
fiorin:["Introdução à linguística","Fiorin, ed.",222,28,["Chapter 1","Chapter 3"],1],
saussure:["Course in General Linguistics","Saussure",240,28,["The nature of the sign","Linguistic value"]],
kant:["What Is Enlightenment?","Kant",190,25,0],
prolegomena:["Prolegomena","Kant",208,28,["Preface","Preamble"]],
singer:["Hegel, by Peter Singer","Peter Singer",206,40,0,1],
history:["Philosophy of History","Hegel",222,46,["Introduction"]],
phen:["Phenomenology of Spirit","Hegel",238,60,["Introduction, §73 to 89","Sense-Certainty, §90 to 110","Lordship and Bondage, §178 to 196","Absolute Freedom and Terror, §582 to 595"]],
haiti:["Hegel and Haiti","Susan Buck-Morss",180,34,0],
barthes:["Mythologies","Barthes",196,38,["Myth Today"]],
manifesto:["Communist Manifesto","Marx and Engels",190,30,0],
jakobson:["Linguistics and Poetics","Jakobson",202,28,0],
mss:["1844 Manuscripts","Marx",214,34,["Estranged Labour","Critique of Hegel’s dialectic"]],
theses:["Theses on Feuerbach","Marx",176,24,0],
brumaire:["The Eighteenth Brumaire","Marx",226,42,0],
capital:["Capital, volume 1","Marx",246,60,["Chapter 1","Primitive accumulation"]],
heinrich:["Introduction to Capital","Michael Heinrich",206,28,["Chapter 3"]],
ross:["Communal Luxury","Kristin Ross",210,38,["Introduction","Chapter 1","Chapter 2"]],
turgenev:["Fathers and Sons","Turgenev",212,40,0],
fitz:["The Russian Revolution","Sheila Fitzpatrick",240,50,["Introduction","Chapter 1","Chapter 2","Chapter 3","Chapter 4","Chapter 5","Chapter 6"]],
lenin:["The State and Revolution","Lenin",218,34,["Chapter 1","Chapter 3","Chapter 5"]],
luxemburg:["The Russian Revolution","Rosa Luxemburg",196,28,0],
voloch:["Marxism and Philosophy of Language","Volochinov",250,40,["Part 1","Part 2"]],
kola:["Main Currents of Marxism","Kołakowski",230,30,["Epilogue"]],
prado:["Formação do Brasil contemporâneo","Caio Prado Júnior",244,28,["Sentido da colonização"]]};
// one French reading for each term. It runs beside the others, so it is never late and holds nothing up
Object.assign(B,{fr1:["French: the basics","With RFI’s easy news on weekdays",186,28,["Passé composé","Imparfait","Object pronouns"],0,1],
place:["La Place","Annie Ernaux, in French",192,30,0,0,1],
sieyes:["Qu’est-ce que le tiers état ?","Sieyès, in French",222,28,["Chapter 1"],0,1],
mytho:["Mythologies, en français","Barthes, four essays in French",214,30,["Jouets","Le vin et le lait","Le plastique","La nouvelle Citroën"],0,1]});
const FR=["fr1","place","sieyes","mytho"];
const X={xprado:["Formação do Brasil contemporâneo","Caio Prado Júnior",244,46,0],xhunt:["The Frock-Coated Communist","Tristram Hunt, on Engels",226,42,0],xkrop:["Memoirs of a Revolutionist","Kropotkin",236,46,0],xherzen:["My Past and Thoughts","Herzen",246,50,0],xlukacs:["What Is Orthodox Marxism?","Lukács",200,30,0],xleopard:["The Leopard, a film","Visconti",190,36,["Watched"]]};
Object.assign(B,X);
const D=86400000,day=(y,m,d)=>Date.UTC(y,m-1,d)/D,ZERO=day(2027,1,4);
const TERMS=["Term 1","Term 2","Term 3","Term 4"];
// [name, readings {book:[parts] or 0}, question, highlighted words]
const RAW=[
["Meno",{meno:0,hobsbawm:[0]},"What does Socrates do to Meno’s first definition of virtue?","do to Meno’s first definition"],
["Rousseau",{rousseau:0},"Where does Rousseau place the start of inequality, and is that a historical claim?","the start of inequality"],
["Doyle",{doyle:0,hobsbawm:[1]},"Hobsbawm calls it a bourgeois revolution and Doyle doubts it. What evidence does each use?","What evidence"],
["James",{james:[0,1,2]},"How did events in Paris and Saint-Domingue push each other along?","push each other along"],
["Saussure",{fiorin:[0,1],saussure:[0,1]},"Why is the sign arbitrary? Test the claim on a typeface or a logo.","a typeface or a logo"],
["Kant",{kant:0,prolegomena:[0,1]},"Essay: was the French Revolution a revolution of ideas or of classes?","of ideas or of classes"],
["Singer on Hegel",{singer:0},"What does Hegel mean by freedom, and how does it differ from doing what you want?","doing what you want"],
["Hegel on history",{history:[0]},"What is the “cunning of reason”? Who gets left out of this history?","Who gets left out"],
["Sense-Certainty",{phen:[0,1]},"Why does pointing at “this” fail to give certain knowledge?","pointing at “this”"],
["Lordship and Bondage",{phen:[2]},"Why does the lord end up worse off than the bondsman?","worse off"],
["Hegel and Haiti",{haiti:0,phen:[3]},"Did Hegel have Haiti in mind? Separate her evidence from her inference.","evidence from her inference"],
["Barthes",{barthes:[0]},"Essay: explain the lord and bondsman passage to a friend who has read no philosophy","a friend who has read no philosophy"],
["the Manifesto",{manifesto:0,jakobson:0},"Which of Jakobson’s functions of language does the Manifesto use, and where?","functions of language"],
["the 1844 Manuscripts",{mss:[0,1],theses:0},"What does Marx keep from Hegel, and what does he reject?","keep from Hegel"],
["the Brumaire",{brumaire:0},"Does class explain the coup, or does Marx need other causes too?","explain the coup"],
["Capital",{capital:[0],heinrich:[0]},"What is fetishism in the commodity? Use an object that you designed or bought.","fetishism in the commodity"],
["Primitive accumulation",{capital:[1]},"How does this history of violence fit with the theory in chapter 1?","history of violence"],
["Communal Luxury",{ross:[0,1,2]},"Essay: what did the Commune change about who counts as an artist?","who counts as an artist"],
["Turgenev",{turgenev:0},"What does Bazarov want to destroy, and what does Turgenev think of him?","want to destroy"],
["Fitzpatrick",{fitz:[0,1,2,3]},"Why did the Bolsheviks win in October and then survive the civil war?","win in October"],
["Lenin and Luxemburg",{lenin:[0,1,2],luxemburg:0},"Where do Lenin and Luxemburg disagree about democracy?","disagree about democracy"],
["Fitzpatrick, part two",{fitz:[4,5,6]},"When did the revolution end? Defend a date.","Defend a date"],
["Volochinov",{voloch:[0,1]},"What is his objection to Saussure? Is it fair?","Is it fair?"],
["Kołakowski and Caio Prado",{kola:[0],prado:[0]},"Essay: is Marxism better as a way of writing history than as a program for a state?","a way of writing history"]];
const BL=[{id:"w",term:0,name:"the warm-up",items:{warburton:[0,1,2,3,4]},q:"Warm up with a few short chapters, then Plato",hl:"a few short chapters",base:day(2026,12,22),len:13},
...RAW.map((r,i)=>({id:"b"+i,term:i/6|0,name:r[0],items:r[1],q:r[2],hl:r[3],base:ZERO+(i/6|0)*91+(i%6)*14,len:14}))];

/* ---------- saving: this device first, then Supabase ---------- */
const LS={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}},del(k){try{localStorage.removeItem(k)}catch{}}};
const {url:URL0,key:KEY}=window.SHELF;
let sess=LS.get("rs-sess",null);
let docs=LS.get("rs-docs",{}),pend=LS.get("rs-pend",{}),rev=LS.get("rs-rev",{}),cursor=LS.get("rs-cursor",null);
let ready=!!cursor,running=null,again=false,timer=0;
const get=id=>id in pend?pend[id]:docs[id]??null;
const all=k=>[...new Set([...Object.keys(docs),...Object.keys(pend)])].map(id=>[id,get(id)]).filter(([,d])=>d&&d.k===k);
const say=s=>{const e=document.getElementById("say");if(e.textContent!==s)e.textContent=s};
const keep=()=>LS.set("rs-docs",docs)&LS.set("rs-pend",pend)&LS.set("rs-rev",rev)&LS.set("rs-cursor",cursor);
function put(id,data,wait=0){pend[id]=data;if(!LS.set("rs-pend",pend))say("This device is out of room, so the last change isn’t safe yet. Stay online until it syncs.");clearTimeout(timer);timer=setTimeout(sync,Math.max(wait,300))}
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const canEdit=()=>ready||(say("Still loading your notes. Try again in a moment."),false);

class Stop extends Error{constructor(status,msg){super(msg);this.status=status}}
async function call(path,{method="GET",body,token,headers={}}={}){
  const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);
  try{const r=await fetch(URL0+path,{method,signal:c.signal,cache:"no-store",headers:{apikey:KEY,...(token?{Authorization:"Bearer "+token}:{}),...(body?{"Content-Type":"application/json"}:{}),...headers},body:body?JSON.stringify(body):undefined});
    const x=await r.text();let j=null;try{j=x?JSON.parse(x):null}catch{}
    if(!r.ok)throw new Stop(r.status,j?.msg||j?.error_description||j?.message||"");return j}
  finally{clearTimeout(t)}}
const adopt=j=>{sess={at:j.access_token,rt:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000,id:j.user.id,email:j.user.email};LS.set("rs-sess",sess)};
const locked=f=>navigator.locks?navigator.locks.request("rs-token",f):f();
async function token(force){
  if(!force&&sess.exp-60000>Date.now())return sess.at;
  const old=sess.rt;
  return locked(async()=>{const s=LS.get("rs-sess",null);if(s&&s.rt!==old&&s.exp-60000>Date.now()){sess=s;return s.at} // another tab renewed it
    try{adopt(await call("/auth/v1/token?grant_type=refresh_token",{method:"POST",body:{refresh_token:old}}));return sess.at}
    catch(e){if(e.status>=400&&e.status<500&&e.status!==429){sess=null;LS.del("rs-sess");form="in";note="Please sign in again. Everything on this device is still here.";draw(true)}throw e}})}
async function rest(path,o){try{return await call(path,{...o,token:await token()})}catch(e){if(e.status===401&&sess)return call(path,{...o,token:await token(true)});throw e}}

function sync(){if(!sess)return;if(running){again=true;return running}
  clearTimeout(timer);return running=work().finally(()=>{running=null;if(again){again=false;timer=setTimeout(sync,300)}})}
async function work(){
  const me=sess.id;let moved=false;
  try{
    for(;;){ // what changed elsewhere, with a few seconds of overlap so that nothing slips between two reads
      const from=cursor?new Date(Date.parse(cursor)-5000).toISOString():"1970-01-01T00:00:00Z";
      const rows=await rest("/rest/v1/reading_docs?select=id,data,deleted,updated_at&order=updated_at.asc,id.asc&limit=1000&updated_at=gte."+encodeURIComponent(from));
      if(sess?.id!==me)return;let fresh=0;
      for(const d of rows){if(rev[d.id]===d.updated_at)continue;fresh++;moved=true;
        if(d.id in pend){const mine=pend[d.id],o=d.data; // edited here and elsewhere: this device wins, but no essay text is lost
          if(!d.deleted&&o?.k==="essay"&&(o.body||"").trim()&&o.body!==mine?.body)pend["e-"+uid()]={...o,title:(o.title||"Untitled")+" (other copy)"}}
        else if(d.deleted)delete docs[d.id];else docs[d.id]=d.data;
        rev[d.id]=d.updated_at;if(!cursor||Date.parse(d.updated_at)>Date.parse(cursor))cursor=d.updated_at}
      if(rows.length<1000||!fresh)break}
    if(!cursor)cursor=new Date(0).toISOString();ready=true;keep();
    const ids=Object.keys(pend).slice(0,100);
    if(ids.length){const sent=Object.fromEntries(ids.map(i=>[i,pend[i]]));
      const back=await rest("/rest/v1/reading_docs?on_conflict=user_id,id&select=id,updated_at",{method:"POST",headers:{Prefer:"resolution=merge-duplicates,return=representation"},body:ids.map(id=>({user_id:me,id,data:sent[id],deleted:sent[id]===null}))});
      if(sess?.id!==me)return;
      for(const d of back){rev[d.id]=d.updated_at;if(sent[d.id]===null)delete docs[d.id];else docs[d.id]=sent[d.id];if(pend[d.id]===sent[d.id])delete pend[d.id]}
      keep();if(Object.keys(pend).length)again=true}
    say("");const p=get("prefs");if(p&&!LS.get("rs-mode")){document.documentElement.dataset.mode=p.mode;label()}
  }catch(e){
    if(!sess)return;const n=Object.keys(pend).length;
    if(e.status===400||e.status===413||e.status===403)say("Your last change couldn’t be saved online. It’s still on this device.");
    else if(!ready)say("Can’t reach your notes. Check your connection and try again.");
    else if(n)say(navigator.onLine===false?"Offline. Your changes are safe on this device.":"Can’t reach your notes online. Your changes are safe on this device.");else say("");
    clearTimeout(timer);timer=setTimeout(sync,navigator.onLine===false?60000:20000)}
  if(moved||!painted)soft()}

/* ---------- the door ---------- */
let form="in",note="",painted=false,busyDoor=false;
const wipe=()=>{docs={};pend={};rev={};cursor=null;ready=false;["rs-docs","rs-pend","rs-rev","rs-cursor","rs-draft","rs-user"].forEach(LS.del)};
function enter(j){const last=LS.get("rs-user",null);if(last&&last!==j.user.id)wipe();adopt(j);LS.set("rs-user",j.user.id);note="";painted=false;draw(true);if(!ready)say("Loading your notes");sync()}
function signOut(){const t=sess?.at;if(t)call("/auth/v1/logout?scope=local",{method:"POST",token:t}).catch(()=>{});sess=null;LS.del("rs-sess");wipe();form="in";note="";say("");draw(true)}
const PLACE=location.origin+location.pathname;
const ios=/iPhone|iPad/.test(navigator.userAgent),alone=navigator.standalone||matchMedia("(display-mode: standalone)").matches;
document.documentElement.classList.toggle("alone",navigator.standalone===true&&navigator.maxTouchPoints>0); // an iPhone or iPad Home Screen app
function signIn(){
  const V=$("#view"),keepMail=$("#mail")?.value||"",T={in:["Sign in to <span class=\"hl\">your shelf</span>","Sign in"],forgot:["Get <span class=\"hl\">a new password</span>","Send the email"],reset:["Choose <span class=\"hl\">a new password</span>","Save password"]}[form];
  $("#foot").innerHTML="";
  V.innerHTML=`<div class="row0" aria-hidden="true">${[[100,"warm"],[74,"book"],[90,"book"],[66,"fr"],[84,"book"]].map(([h,c])=>`<i style="height:${h}%;background:var(--${c})"></i>`).join("")}</div>
<div class="top" style="padding-top:24px"><h1>${T[0]}</h1></div><form id="door">
${ios&&!alone&&form!=="reset"?`<p>On iPhone, first tap Share, then Add to Home Screen. Open it from there and sign in once.</p>`:""}
${form==="reset"?"":`<label for="mail">Email</label><input id="mail" type="email" name="email" autocomplete="username" autocapitalize="none" required>`}
${form==="forgot"?"":`<label for="pass">${form==="in"?"Password":"New password, 8 characters or more"}</label><input id="pass" type="password" name="password" ${form==="in"?"":'minlength="8"'} autocomplete="${form==="in"?"current-password":"new-password"}" required>`}
<button class="b key">${T[1]}</button><p id="note" role="alert">${esc(note)}</p>
${form==="in"?`<button type="button" class="link" data-a="forgot">I forgot my password</button>`:form==="reset"?"":`<button type="button" class="link" data-a="back">Back to sign in</button>`}</form>`;
  if($("#mail"))$("#mail").value=keepMail}
async function door(f){
  if(busyDoor)return;busyDoor=true;const email=f.email?.value.trim(),password=f.password?.value,tell=s=>{note=s;const n=$("#note");if(n)n.textContent=s};tell("One moment");
  try{
    if(form==="in")enter(await call("/auth/v1/token?grant_type=password",{method:"POST",body:{email,password}}));
    else if(form==="forgot"){await call("/auth/v1/recover?redirect_to="+encodeURIComponent(PLACE),{method:"POST",body:{email}});form="in";note="If that address has an account, an email is on its way.";signIn()}
    else{await call("/auth/v1/user",{method:"PUT",token:recover,body:{password}});recover=null;form="in";note="Your password is saved. Sign in with it here, or in the app on your Home Screen.";signIn()}
  }catch(e){tell(!e.status?"No connection. Try again when you’re online.":e.status===429?"Too many tries. Wait a few minutes.":/not confirmed/i.test(e.message)?"Open the link in your confirmation email first.":form==="in"&&e.status===400?"That email and password don’t match.":e.message||"That didn’t work. Try again.")}
  busyDoor=false}
let recover=null;
function boot(){
  const h=new URLSearchParams(location.hash.slice(1)); // a link from an email ends up here
  if(h.get("access_token")||h.get("error_description")){history.replaceState(null,"",PLACE);
    if(h.get("type")==="recovery"){sess=null;recover=h.get("access_token");form="reset"}
    else note=h.get("error_description")||"Your email is confirmed. Sign in here, or in the app on your Home Screen."}
  draw(true);painted=!!sess;if(sess){if(!ready)say("Loading your notes");sync()}
  addEventListener("online",()=>sync());setInterval(()=>{if(!document.hidden)sync()},60000);
  addEventListener("storage",e=>{if(e.key==="rs-sess"){const s=LS.get("rs-sess",null);if(!s!==!sess)location.reload();else sess=s}});
  const sw=navigator.serviceWorker,had=!!sw?.controller,t0=Date.now();
  sw?.addEventListener("controllerchange",()=>{if(had&&Date.now()-t0<8000&&!document.activeElement?.matches("input,textarea,[contenteditable]"))location.reload()}); // a new version arrived while opening
  sw?.register("sw.js").catch(()=>{});navigator.storage?.persist?.().catch(()=>{})}

/* ---------- progress and dates ---------- */
const today=()=>{const d=new Date();return day(d.getFullYear(),d.getMonth()+1,d.getDate())};
const fmt=(n,o={day:"numeric",month:"long"})=>new Date(n*D).toLocaleDateString("en-GB",{...o,timeZone:"UTC"});
const NUM=["no","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen"];
const days=n=>(NUM[n]??n)+(n===1?" day":" days");
const plan=()=>({k:"plan",ext:{},open:{},cut:{},early:{},rest:{},extras:[],log:[],...get("plan")});
const bookOf=id=>({k:"book",pct:null,from:0,to:100,parts:{},...get("b-"+id)});
const raw=b=>b.pct??b.from;
const prog=id=>{const b=bookOf(id),p=B[id][4];if(p){const c=plan().cut,live=p.map((_,i)=>i).filter(i=>!c[id+i]);return live.length?live.filter(i=>b.parts[i]).length/live.length*100:100}
  return Math.max(0,Math.min(100,(raw(b)-b.from)/Math.max(1,b.to-b.from)*100))};
const units=bl=>Object.entries(bl.items).flatMap(([id,p])=>p?p.map(i=>({id,i,key:id+i})):[{id,i:null,key:id}]);
const uDone=u=>u.i===null?prog(u.id)>=100:!!bookOf(u.id).parts[u.i];
const left=(bl,p=plan())=>units(bl).filter(u=>!p.cut[u.key]&&!uDone(u));
const done=bl=>!left(bl).length;
function dates(p=plan()){const o={};let off=0;
  BL.forEach((b,i)=>{o[b.id]={s:b.base+off};off+=p.ext[b.id]||0;o[b.id].e=b.base+off+b.len-1;
    if(i&&i%6===0){const last=i/6-1;o["off"+last]={s:o[b.id].e+1,e:b.base+20};off=Math.max(0,off-7);if(o["off"+last].e<o["off"+last].s)o["off"+last].e=o["off"+last].s-1}});return o}
const current=()=>{const p=plan();return BL.find(b=>!p.open[b.id]&&!done(b))};
function change(what,f){if(!canEdit())return;const p=structuredClone(plan()),{log,...was}=structuredClone(p);f(p);p.log=[...log,{what,was}].slice(-10);put("plan",p);draw()}

/* ---------- drawing ---------- */
const $=s=>document.querySelector(s),esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const lit=(q,h)=>esc(q).replace(esc(h),m=>`<span class="hl">${m}</span>`);
let view={v:({"#shelf":"shelf","#essays":"essays"})[location.hash]||"now"},ed=null,pick=0,cuts={},sure=null,edge=false,later=false;
const draft=LS.get("rs-draft",{});
const go=v=>{view=v;ed=null;pick=0;cuts={};sure=null;edge=false;const h=["shelf","essays"].includes(v.v)?"#"+v.v:"#now";if(location.hash!==h)history.replaceState(null,"",h);draw(true)};
const typing=()=>{const a=document.activeElement;return a&&a!==document.body&&/^(INPUT|TEXTAREA)$/.test(a.tagName)||a?.id==="body"};
function soft(){if(typing())later=true;else draw()}
document.addEventListener("focusout",()=>setTimeout(()=>{if(later&&!typing()){later=false;draw()}},150));

function draw(fresh){
  document.body.classList.toggle("out",!sess);if(!sess)return signIn();
  const V=$("#view"),F=$("#foot"),keep=V.scrollTop;F.innerHTML="";
  const tab=view.v==="essay"?"essays":view.v==="book"?"shelf":view.v==="late"?"now":view.v;
  document.querySelectorAll("nav [data-v]").forEach(b=>b.dataset.v===tab?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current"));
  const h={now,shelf,essays,essay,late,book:()=>reader(view.id,null)}[view.v];
  const after=h(V,F);if(after)after(fresh);
  if(!fresh)V.scrollTop=keep;else if(!after?.scrolls)V.scrollTop=0}

function now(V,F){
  const c=current(),T=today(),d=dates(),p=plan();
  if(!c){V.innerHTML=`<div class="top"><h1>You’ve finished <span class="hl">the whole program</span></h1><p>Books you left open are still on the shelf.</p></div>`;return}
  const i=BL.indexOf(c),prev=BL[i-1];
  if(d[c.id].s>T&&!p.early[c.id]){
    if(prev&&done(prev)&&T<=d[prev.id].e&&!p.rest[c.id])return ahead(V,F,c,prev,d);
    V.innerHTML=`<div class="top"><h1>${i&&i%6===1&&i>1?"Week off. ":""}Next is ${esc(c.name)}, <span class="hl">from ${fmt(d[c.id].s)}</span></h1><p style="font-size:18px">${esc(c.q)}</p></div>`+mini(c,d);
    F.innerHTML=`<div class="row"><button class="b solid" data-a="early" data-id="${c.id}">Start now</button></div>`;return}
  const ids=[...Object.keys(c.items),c.id==='w'?'':FR[c.term]],id=ids.includes(view.id)?view.id:left(c)[0].id;
  return reader(id,c)}

function reader(id,bl){
  const V=$("#view"),F=$("#foot"),[title,who,,,parts,warm,fr]=B[id],b=bookOf(id),d=dates(),T=today(),p=plan();
  const over=bl&&!fr?T-d[bl.id].e:0,n=bl?d[bl.id].e-T:0,ids=bl?[...Object.keys(bl.items),...(bl.id==="w"?[]:[FR[bl.term]])]:[];
  const notes=all("note").filter(([,x])=>x.book===id).sort((a,c)=>a[1].at-c[1].at||a[1].t-c[1].t);
  const noteEl=([nid,x])=>nid===ed?bar(x.text,x.mark,nid,""):`<button class="note" data-a="edit" data-id="${nid}">${x.mark?`<b>${esc(x.mark)}</b> `:""}${esc(x.text)}</button>`;
  const show=parts?(bl&&!fr?bl.items[id]:parts.map((_,i)=>i)):0;
  let body;
  if(parts){
    const act=show.includes(view.part)?view.part:show.find(i=>!b.parts[i]&&!p.cut[id+i])??show.at(-1),short=parts[act].replace(/, §.*/,"").replace(/^(Introduction|Preface|Preamble|Epilogue)$/,m=>"the "+m.toLowerCase()).replace(/^(Chapter|Part|The|Linguistic|Primitive) /,m=>m.toLowerCase());
    body=`<div class="parts">${show.map(i=>`<div class="part" data-i="${i}" ${b.parts[i]?"data-done":""}>${i===act&&!ed?bar(draft[id+i]?.text||"",draft[id+i]?.mark??(/^Chapter/.test(parts[i])?parts[i].replace("Chapter","ch."):""),"","Note on "+short):""}${notes.filter(([,x])=>x.at===i).reverse().map(noteEl).join("")}<button class="p" data-a="part" data-id="${id}" data-i="${i}" aria-pressed="${!!b.parts[i]}"><span>${esc(parts[i])}</span><span>${p.cut[id+i]?"cut":b.parts[i]?(id==="fr1"?"done":"read"):id==="fr1"?"mark done":"mark read"}</span></button></div>`).join("")}</div>`;
  }else body=notes.map(noteEl).join("")+(ed?"":bar(draft[id]?.text||"",draft[id]?.mark??Math.round(raw(b))+"%","","Add a note at "+Math.round(raw(b))+"%"));
  V.innerHTML=`<div class="top"><h1>${bl&&!fr?lit(bl.q,bl.hl):esc(title)}</h1>
<div class="meta"><span>${esc(who)}${bl&&ids.length<2&&!warm?", "+esc(title):""}</span>${bl&&fr?`<span>by ${fmt(d["off"+bl.term].s-1)}</span>`:bl&&over<=0?`<span>${n?n+(n===1?" day left":" days left"):"Last day"}</span>`:""}</div>
${ids.length>1?`<div class="chips">${ids.map(x=>`<button data-a="pick" data-id="${x}" aria-pressed="${x===id}">${B[x][6]?"French":esc(B[x][0])}</button>`).join("")}</div>`:""}
${id==="fr1"?`<a class="link" style="display:inline-flex;align-items:center" target="_blank" rel="noopener" href="https://francaisfacile.rfi.fr/fr">Open RFI’s easy news</a>`:""}${parts||bl&&b.pct!==null&&!edge?"":edge?`<div class="edge"><label for="from">Starts at</label><input id="from" inputmode="numeric" value="${b.from}"><label for="to">% and ends at</label><input id="to" inputmode="numeric" value="${b.to}">%<button class="b key" data-a="edge" data-id="${id}">Save</button></div>`:`<button class="link" data-a="edges">${b.from||b.to<100?`From ${b.from}% to ${b.to}% of your ebook`:"Is it part of a larger ebook?"}</button>`}</div>
${over>0?`<button class="strip" data-a="late"><span>${days(over)[0].toUpperCase()+days(over).slice(1)} over</span><span>See your choices</span></button>`:""}
<div class="stack ${parts?"":"pct"} ${warm?"warm":fr?"fr":""}"><div class="rule"></div><div class="spine"></div><div id="fills"></div>${body}</div>`;
  const wr=bl&&bl.id!=="w"?`<button class="b solid" style="margin-left:auto" data-a="write" data-id="${bl.id}">${get("e-"+bl.id)?"Open page":"Write page"}</button>`:bl?`<button class="b solid" style="margin-left:auto" data-a="skipwarm">Start Plato early</button>`:"";
  F.innerHTML=`<div class="row">${parts?`<span style="font-weight:700;font-size:17px">${show.filter(i=>b.parts[i]).length} of ${show.length} ${id==="fr1"?"done":"read"}</span>`:`<button class="sq thin" data-a="step" data-id="${id}" data-n="-1" aria-label="One percent back">−</button><label style="display:flex;align-items:center;font-weight:700;font-size:20px"><input class="num" id="pct" style="width:46px" inputmode="numeric" aria-label="Percent on your Kindle" value="${Math.round(raw(b))}">%</label><button class="sq key" style="margin-left:6px" data-a="step" data-id="${id}" data-n="1" aria-label="One percent on">+</button>`}${wr}</div>`;
  F.dataset.book=id;
  const f=fresh=>{place(id,notes);if(fresh){const x=$(".bar");if(x&&V.scrollHeight>V.clientHeight+20){const r=x.getBoundingClientRect(),v=V.getBoundingClientRect();if(r.bottom>v.bottom)V.scrollTop+=r.bottom-v.bottom+24}}};
  f.scrolls=true;if(document.activeElement===document.body)V.scrollTop=V.scrollTop;return f}

const bar=(text,mark,nid,ph)=>`<form class="bar ${text?"on":""}" data-nid="${nid}"><textarea rows="1" id="note${nid}" aria-label="Note" placeholder="${esc(ph)}">${esc(text)}</textarea><div class="do"><input id="mark${nid}" aria-label="Place in the book" placeholder="Place" value="${esc(mark)}">${nid?`<button type="button" class="b" data-a="del" data-id="${nid}">${sure===nid?"Really delete?":"Delete"}</button>`:""}<button class="b solid">Save</button></div></form>`;

let seen=null,seat=null;const sizes=new ResizeObserver(()=>{if(seen?.isConnected&&seen.clientHeight!==seat.h)place(seat.id,seat.notes)}); // the page can settle after the first drawing
const watch=(st,id,notes)=>{if(st!==seen){sizes.disconnect();sizes.observe(st);seen=st}seat={id,notes,h:0};queueMicrotask(()=>{seat.h=st.clientHeight})};
function place(id,notes){ // the book stands on the shelf; notes sit at their height on it
  const st=$(".stack");if(!st)return;watch(st,id,notes);
  const [title,,,,parts]=B[id],b=bookOf(id),fills=[];let H=st.clientHeight;
  if(parts){const base=st.getBoundingClientRect().bottom;
    document.querySelectorAll(".part").forEach(x=>{if("done" in x.dataset){const r=x.getBoundingClientRect();fills.push([base-r.bottom,r.height])}})}
  else{
    st.style.minHeight="";H=st.clientHeight;
    const at=v=>Math.max(0,Math.min(1,(v-b.from)/Math.max(1,b.to-b.from))),els=[...st.querySelectorAll(".note,.bar")].map(el=>{const nid=el.dataset.nid||el.dataset.id,x=nid&&notes.find(n=>n[0]===nid);return{el,a:at(x?x[1].at:raw(b)),me:!x}}).sort((x,y)=>x.a-y.a||x.me-y.me);
    let y=0,fill=null;
    for(const e of els){y=Math.max(y,e.a*(H-64));e.el.style.bottom=y+"px";if(e.me)fill=y;y+=e.el.offsetHeight+8}
    const p=at(raw(b));if(y>H){st.style.minHeight=y+"px";H=Math.max(y,st.clientHeight)}
    if(fill===null)fill=p*H;fills.push([0,p>=1?H:p<=0?0:fill])}
  const size=Math.max(15,Math.min(34,(Math.min(H,430)-34)/(title.length*.56))),t=y=>`<span class="t" aria-hidden="true" style="bottom:${14-y}px;font-size:${size}px">${esc(title)}</span>`;
  $(".spine").innerHTML=t(0);
  $("#fills").innerHTML=fills.map(([y,h])=>`<div class="fill" style="bottom:${y}px;height:${h}px">${t(y)}</div>`).join("")}

/* ---------- early and late ---------- */
function mini(c,d){const i=BL.indexOf(c),ids=[...new Set(BL.slice(Math.max(0,i-1),i+3).flatMap(b=>Object.keys(b.items)))].slice(0,7);
  return `<div class="shelf"><div class="books">${ids.map(x=>spine(x,1.35,.8)).join("")}</div></div>`}
const options=(o,cta)=>o.map(([t,s],k)=>`<button class="opt" data-a="opt" data-k="${k}" aria-pressed="${k===pick}"><b>${t}</b><span>${s}</span></button>${k===pick&&o[k][2]||""}`).join("");
function termNote(p,bl){const a=dates(),z=dates(p),nx=BL[(bl.id==="w"?0:bl.term+1)*6+1];
  if(!nx)return`The program ends on ${fmt(z.b23.e)}.`;const n=bl.id==="w"?"Term 1":TERMS[bl.term+1];
  return a[nx.id].s===z[nx.id].s?`It comes out of the week off, so ${n} still starts on ${fmt(z[nx.id].s)}.`:`${n} then starts on ${fmt(z[nx.id].s)} instead of ${fmt(a[nx.id].s)}.`}
function late(V,F){
  const c=current(),d=dates(),T=today(),over=c?T-d[c.id].e:0;if(over<=0)return go({v:"now"});
  const w=Math.ceil(over/7),p=structuredClone(plan());p.ext[c.id]=(p.ext[c.id]||0)+7*w;
  const nx=BL[BL.indexOf(c)+1],U=left(c),nm=u=>u.i===null?B[u.id][0]:B[u.id][0]+": "+B[u.id][4][u.i].replace(/, §.*/,"");
  const o=[[`Move everything ${w===1?"a week":NUM[w]+" weeks"}`,termNote(p,c)],
    ["Cut something","Choose what to drop. It stays on the shelf as an empty outline.",`<div class="sub">${U.map(u=>`<label><input type="checkbox" data-cut="${u.key}" id="cut-${u.key}" ${cuts[u.key]?"checked":""}>${esc(nm(u))}</label>`).join("")}</div>`],
    ["Leave it open",nx?`Start ${esc(nx.name)} now. What you have here stays on the shelf, with its notes.`:"The books stay on the shelf, with their notes."]];
  V.innerHTML=`<div class="top"><h1>${esc(c.name[0].toUpperCase()+c.name.slice(1))} has run over by <span class="hl">${days(over)}</span></h1></div>${mini(c,d)}<div style="margin-top:16px;padding-bottom:20px">${options(o)}</div>`;
  const k=Object.values(cuts).filter(Boolean).length;
  F.innerHTML=`<div class="row"><button class="b key" style="flex:1" data-a="dolate" data-w="${w}" ${pick===1&&!k?"disabled style='flex:1;opacity:.5'":""}>${pick===0?(w===1?"Move a week":"Move "+NUM[w]+" weeks"):pick===1?(k?`Cut ${k===1?"one reading":NUM[k]+" readings"}`:"Choose what to cut"):"Leave it open"}</button><button class="b" data-a="go" data-v="now">Back</button></div>`}
function ahead(V,F,c,prev,d){
  const n=d[prev.id].e-today(),ex=Object.keys(X).filter(x=>!plan().extras.includes(x)),e=n?days(n)+" early":"right on time";
  const o=[[`Start ${esc(c.name)}, keep its date`,`It’s still due on ${fmt(d[c.id].e)}, so you get ${d[c.id].s-today()===1?"an extra day":days(d[c.id].s-today())+" more"} for it.`],
    ["Move everything up","The rest of the term comes sooner, and its week off gets longer."],
    ["Take the time off",`${esc(c.name[0].toUpperCase()+c.name.slice(1))} starts on ${fmt(d[c.id].s)}, as planned.`],
    ["Read something extra","From the list of radicals from rich families in your program.",`<div class="sub">${ex.map(x=>`<label><input type="radio" name="ex" data-ex="${x}" id="ex-${x}" ${cuts.ex===x?"checked":""}>${esc(X[x][0])}, ${esc(X[x][1])}</label>`).join("")}</div>`]];
  V.innerHTML=`<div class="top"><h1>${esc(prev.name[0].toUpperCase()+prev.name.slice(1))} is finished, <span class="hl">${e}</span></h1></div>${mini(c,d)}<div style="margin-top:16px;padding-bottom:20px">${options(o)}</div>`;
  F.innerHTML=`<div class="row"><button class="b key" style="flex:1" data-a="doahead" data-c="${c.id}" data-p="${prev.id}" data-n="${n}">${["Start now","Move up and start","Take the time off",cuts.ex?"Add to the shelf":"Choose one"][pick]}</button>${prev.id==="w"?"":`<button class="b thin" data-a="write" data-id="${prev.id}">${get("e-"+prev.id)?"Open page":"Write page"}</button>`}</div>`}

/* ---------- shelf ---------- */
function spine(id,k=1,hs=1){const [t,,h0,w,parts,warm,fr]=B[id],h=h0*hs,fs=Math.max(12,Math.min(14,(h-18)/(t.length*.55))).toFixed(1),f=prog(id),c=plan().cut,gone=parts?parts.every((_,i)=>c[id+i]):c[id];
  return `<button class="bk ${gone?"cut":warm?"w":fr?"f":""}" data-a="book" data-id="${id}" aria-label="${esc(t)}, ${Math.round(f)}% read" style="flex:${w} 1 0;max-width:${w*1.5*k}px;height:${h}px;font-size:${fs}px"><span class="t">${esc(t)}</span>${gone?"":`<i style="height:${f}%"><span class="t">${esc(t)}</span></i>`}</button>`}
function shelf(V){
  const d=dates(),p=plan(),c=current(),T=today();
  V.innerHTML=TERMS.map((t,n)=>{const bs=BL.filter(b=>b.term===n),ids=[...new Set(bs.flatMap(b=>Object.keys(b.items))),FR[n]],o=d["off"+n],l=o.e-o.s+1;
    return `<section class="shelf"><h2>${t}</h2><div class="books">${ids.map(x=>spine(x)).join("")}${l>0?`<div class="bk off" style="flex:30 1 0;min-width:30px;max-width:38px;height:${Math.min(170,82+l*2)}px"><span class="t">${l===7?"Week off":l+" days off"}</span></div>`:""}</div><div class="under"><span>${fmt(d[bs[0].id].s,{day:"numeric",month:"short"})}</span><span>${fmt(Math.max(o.e,d[bs.at(-1).id].e),{day:"numeric",month:"short"})}</span></div></section>`}).join("")
  +(p.extras.length?`<section class="shelf"><h2>Extra</h2><div class="books">${p.extras.map(x=>spine(x)).join("")}</div></section>`:"")
  +`<div class="foot">${p.log.length?`Last change: ${esc(p.log.at(-1).what)}.<br><button class="link" data-a="undo">Undo it</button><br>`:""}<span style="color:var(--mute)">Signed in as ${esc(sess.email)}.</span><br><button class="link" data-a="signout">${sure==="out"?"Changes here haven’t synced yet. Sign out anyway?":"Sign out"}</button></div>`;
  return()=>{if(!c)return;const id=left(c)[0].id,el=V.querySelector(`.bk[data-id="${id}"]`),u=el?.closest(".shelf").querySelector(".under");if(!u)return;
    const x=el.getBoundingClientRect(),r=u.getBoundingClientRect(),l=x.left-r.left+x.width/2;u.insertAdjacentHTML("beforeend",`<span class="today" style="left:${l}px"></span>`);
    const a=document.createElement("b");a.textContent="now";a.style.cssText=`position:absolute;top:8px;left:${l}px;transform:translateX(-50%)`;const s=u.querySelectorAll("span");u.append(a);
    const q=a.getBoundingClientRect(),z=s[0].getBoundingClientRect(),y=s[1].getBoundingClientRect();if(q.left<z.right+6)a.style.cssText=`position:absolute;top:8px;left:${z.right-r.left+8}px`;if(q.right>y.left-6)a.style.cssText=`position:absolute;top:8px;right:${r.right-y.left+8}px`}}

/* ---------- essays ---------- */
const words=s=>(s||"").replace(/==/g,"").trim().split(/\s+/).filter(Boolean).length;
function essays(V,F){
  const c=current(),state=e=>e?`${words(e.body)} words${e.done?", finished":""}`:"Not started",own=all("essay").filter(([id])=>!BL.some(b=>"e-"+b.id===id)).sort((a,b)=>b[1].c-a[1].c);
  V.innerHTML=`<div class="top"><h1>Your pages and essays</h1></div><div style="margin-top:16px">${own.map(([id,e])=>`<button class="q" data-a="essay" data-id="${id}"><b>${esc(e.title||"Untitled")}</b><span>${state(e)}</span></button>`).join("")}</div>`
  +TERMS.map((t,n)=>`<section class="shelf"><h2>${t}</h2>${BL.filter(b=>b.term===n&&b.id!=="w").map(b=>`<button class="q ${b===c?"cur":""}" data-a="write" data-id="${b.id}"><b><span>${esc(get("e-"+b.id)?.title||b.q)}</span></b><span>${state(get("e-"+b.id))}</span></button>`).join("")}</section>`).join("");
  F.innerHTML=`<div class="row"><button class="b solid" data-a="new">New essay</button></div>`}
const html=s=>(s||"").split("\n").map(l=>`<p>${esc(l).replace(/==(.+?)==/g,"<mark>$1</mark>")||"<br>"}</p>`).join("");
function text(el){const out=[""];(function walk(n){for(const c of n.childNodes){if(c.nodeType===3)out[out.length-1]+=c.data.replace(/\n/g," ");else if(c.nodeName==="BR"){if(c.nextSibling)out.push("")}
  else if(c.nodeName==="MARK"){if(c.textContent)out[out.length-1]+="=="+c.textContent+"=="}else if(/^(P|DIV|LI|H\d)$/.test(c.nodeName)){if(c.previousSibling)out.push("");walk(c)}else walk(c)}})(el);return out.join("\n").replace(/====/g,"").replace(/\s+$/,"")}
function essay(V,F){
  const id=view.id,bl=BL.find(b=>"e-"+b.id===id),e=get(id)||{title:"",body:"",done:false};
  const ns=bl?all("note").filter(([,x])=>x.book in bl.items&&(!bl.items[x.book]||bl.items[x.book].includes(x.at))).sort((a,b)=>Object.keys(bl.items).indexOf(a[1].book)-Object.keys(bl.items).indexOf(b[1].book)||a[1].at-b[1].at):[];
  V.innerHTML=`<div class="ask"><span>${bl?esc(bl.q):"Essay"}</span><span class="hl" id="count" style="flex:none;align-self:flex-start;padding:2px 6px">${words(e.body)} words</span></div>
<div class="sheet ${ns.length?"":"free"}">${ns.length?`<aside class="side" aria-label="Your notes">${ns.map(([,x])=>`<div><b>${esc(x.mark||B[x.book][4]?.[x.at]?.replace(/, §.*/,"")||"")}</b>${esc(x.text)}</div>`).join("")}</aside>`:""}
<div class="page"${ns.length?"":' style="padding-left:20px"'}><textarea id="title" rows="1" placeholder="Title" aria-label="Title">${esc(e.title)}</textarea><div id="body" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Essay">${e.body?html(e.body):""}</div></div></div>`;
  F.innerHTML=`<div class="row"><button class="b thin" data-a="mark">Highlight</button><button class="b key" data-a="finish">${e.done?"Reopen":"Finish"}</button>${get(id)?`<button class="b" style="margin-left:auto" data-a="delessay">${sure===id?"Really delete?":"Delete"}</button>`:""}</div>`;
  try{document.execCommand("defaultParagraphSeparator",false,"p")}catch{}
  return()=>grow($("#title"))}
const grow=t=>{if(!t)return;t.style.height="auto";t.style.height=t.scrollHeight+"px"};
function saveEssay(over={},wait=700){const id=view.id,was=get(id),title=$("#title").value.replace(/\n/g," "),body=text($("#body"));$("#count").textContent=words(body)+" words";
  if(!was&&!title.trim()&&!body.trim())return;put(id,{k:"essay",done:false,c:Date.now(),...was,title,body,t:Date.now(),...over},wait)}
function highlight(){const s=getSelection(),box=$("#body");if(!s.rangeCount||s.isCollapsed||!box.contains(s.anchorNode)||!box.contains(s.focusNode))return say("Select some of your text first, then tap Highlight."),setTimeout(()=>say(""),3000);
  const r=s.getRangeAt(0),w=document.createTreeWalker(box,4),ts=[];while(w.nextNode())if(r.intersectsNode(w.currentNode))ts.push(w.currentNode);
  const [sc,so,ec,eo]=[r.startContainer,r.startOffset,r.endContainer,r.endOffset];
  if(ts.length&&ts.every(t=>t.parentNode.closest("mark"))){new Set(ts.map(t=>t.parentNode.closest("mark"))).forEach(m=>m.replaceWith(...m.childNodes))}
  else ts.forEach(t=>{if(t.parentNode.closest("mark"))return;const a=t===sc?so:0,b=t===ec?eo:t.length;if(b<=a)return;let n=a?t.splitText(a):t;if(b-a<n.length)n.splitText(b-a);const m=document.createElement("mark");n.replaceWith(m);m.append(n)});
  s.removeAllRanges();saveEssay()}

/* ---------- actions ---------- */
function setPct(id,v){if(!canEdit())return;const b=bookOf(id),n=Math.max(b.from,Math.min(b.to,Math.round(+v)));if(!Number.isFinite(n))return draw();delete draft[id]?.mark;put("b-"+id,{...b,pct:n},400);draw()}
const A={
signout(){if(Object.keys(pend).length&&sure!=="out"){sure="out";return draw()}sure=null;signOut()},
forgot(){form="forgot";note="";signIn()},
back(){form="in";note="";signIn()},
go:x=>go({v:x.v}),
mode(){const m=isDark()?"light":"dark";document.documentElement.dataset.mode=m;LS.set("rs-mode",m);if(sess&&ready)put("prefs",{k:"prefs",mode:m});label()},
pick(x){view.id=x.id;view.part=null;ed=null;draw(true)},
part(x){if(!canEdit())return;const b=bookOf(x.id),i=+x.i,parts={...b.parts};if(parts[i])delete parts[i];else parts[i]=true;view.part=null;view.id=x.id;put("b-"+x.id,{...b,parts});if(view.v==="now"&&parts[i]&&!B[x.id][6]){const c=current();if(!c||!(x.id in c.items)||!left(c).some(u=>u.id===x.id))delete view.id}draw()},
step(x){const b=bookOf(x.id);setPct(x.id,raw(b)+ +x.n)},
edges(){edge=true;draw();$("#from").focus()},
edge(x){if(!canEdit())return;const f=Math.max(0,Math.min(99,parseInt($("#from").value)||0)),t=Math.max(f+1,Math.min(100,parseInt($("#to").value)||100)),b=bookOf(x.id);edge=false;put("b-"+x.id,{...b,from:f,to:t,pct:b.pct===null?null:Math.max(f,Math.min(t,b.pct))});draw()},
edit(x){ed=x.id;sure=null;draw();const t=$("#note"+x.id);grow(t);t.closest("form").classList.add("on");t.focus();place(shown(),all("note").filter(([,n])=>n.book===shown()))},
del(x){if(sure!==x.id){sure=x.id;const b=document.querySelector(`[data-a=del]`);b.textContent="Really delete?";return}put(x.id,null);ed=sure=null;draw()},
book:x=>go({v:"book",id:x.id}),
late:()=>go({v:"late"}),
opt(x){pick=+x.k;draw()},
early:x=>change("started "+BL.find(b=>b.id===x.id).name+" early",p=>{p.early[x.id]=1}),
skipwarm:()=>change("left the warm-up and started Plato",p=>{p.open.w=1;p.early.b0=1}),
dolate(x){const c=current();if(pick===1&&!Object.values(cuts).some(Boolean))return;
  const f=[p=>{p.ext[c.id]=(p.ext[c.id]||0)+7*x.w},p=>{for(const k in cuts)if(cuts[k])p.cut[k]=1},p=>{p.open[c.id]=1;const n=BL[BL.indexOf(c)+1];if(n)p.early[n.id]=1}][pick];
  const what=[`moved everything by ${7*x.w} days`,"cut a reading",`left ${c.name} open`][pick];change(what,f);go({v:"now"})},
doahead(x){const c=x.c;if(pick===3&&!cuts.ex)return;const e=cuts.ex;
  const f=[p=>{p.early[c]=1},p=>{p.ext[x.p]=(p.ext[x.p]||0)-x.n;p.early[c]=1},p=>{p.rest[c]=1},p=>{p.extras.push(e);p.rest[c]=1}][pick],nm=BL.find(b=>b.id===c).name;
  change([`started ${nm} early`,`moved the term up by ${x.n} days`,`waiting to start ${nm}`,`added ${X[e]?.[0]}`][pick],f);go(pick===3?{v:"book",id:e}:{v:"now"})},
undo(){if(!canEdit())return;const p=plan(),l=p.log.at(-1);put("plan",{...l.was,log:p.log.slice(0,-1)});draw()},
write:x=>go({v:"essay",id:"e-"+x.id}),essay:x=>go({v:"essay",id:x.id}),
new:()=>go({v:"essay",id:"e-"+uid()}),
mark:highlight,
finish(){const e=get(view.id);saveEssay({done:!e?.done},0);if(get(view.id))go({v:"essays"})},
delessay(){if(sure!==view.id){sure=view.id;$("[data-a=delessay]").textContent="Really delete?";return}put(view.id,null);go({v:"essays"})}};
const shown=()=>$("#foot").dataset.book;
document.addEventListener("pointerdown",e=>{if(e.target.closest("[data-a=mark]"))e.preventDefault()});
document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(b&&!b.disabled)A[b.dataset.a]({...b.dataset})});
document.addEventListener("change",e=>{const t=e.target;if(t.id==="pct")setPct(shown(),t.value);if(t.dataset.cut){cuts[t.dataset.cut]=t.checked;draw()}if(t.dataset.ex){cuts.ex=t.dataset.ex;draw()}});
document.addEventListener("focusin",e=>{if(e.target.id==="pct")e.target.select();if(e.target.id==="body"&&!e.target.firstChild)e.target.innerHTML="<p><br></p>"});
document.addEventListener("keydown",e=>{if(e.target.id==="pct"&&e.key==="Enter")e.target.blur();if(e.target.id==="title"&&e.key==="Enter"){e.preventDefault();$("#body").focus()}});
document.addEventListener("input",e=>{const t=e.target,f=t.closest?.(".bar");
  if(f){const ta=f.querySelector("textarea");f.classList.toggle("on",!!ta.value||!!f.dataset.nid);grow(ta);const id=shown();if(!f.dataset.nid){const i=f.closest(".part")?.dataset.i??"";draft[id+i]={text:ta.value,...(t!==ta||draft[id+i]?.mark!=null?{mark:f.querySelector("input").value}:{})};LS.set("rs-draft",draft)}place(id,all("note").filter(([,n])=>n.book===id))}
  else if(t.id==="title"){grow(t);saveEssay()}else if(t.id==="body")saveEssay()});
document.addEventListener("paste",e=>{if(e.target.closest?.("#body")){e.preventDefault();document.execCommand("insertText",false,e.clipboardData.getData("text/plain"))}});
document.addEventListener("submit",e=>{e.preventDefault();if(e.target.id==="door")return door(e.target);const f=e.target,txt=f.querySelector("textarea").value.trim(),mark=f.querySelector("input").value.trim(),id=shown(),nid=f.dataset.nid;if(!txt)return;
  if(nid){put(nid,{...get(nid),text:txt,mark});ed=null}
  else{const i=f.closest(".part")?.dataset.i,p=/^(\d{1,3})\s*%$/.exec(mark);put("n-"+uid(),{k:"note",book:id,at:i!=null?+i:p?+p[1]:raw(bookOf(id)),mark,text:txt,t:Date.now()});delete draft[id+(i??"")];LS.set("rs-draft",draft)}
  document.activeElement?.blur();later=false;draw()});

/* ---------- light and dark ---------- */
const mq=matchMedia("(prefers-color-scheme: dark)"),R=document.documentElement;
const isDark=()=>(R.dataset.mode||R.dataset.theme||(mq.matches?"dark":"light"))==="dark";
const label=()=>{document.querySelectorAll("meta[name=theme-color]").forEach(m=>m.content=isDark()?"#21141F":"#FFFFFF");$(".mode").textContent=isDark()?"Light":"Dark";$(".mode").setAttribute("aria-label",isDark()?"Switch to light mode":"Switch to dark mode")};
{const m=LS.get("rs-mode",get("prefs")?.mode);if(m)R.dataset.mode=m}
mq.addEventListener("change",label);new MutationObserver(label).observe(R,{attributes:true,attributeFilter:["data-theme"]});label();
let wd=innerWidth;addEventListener("resize",()=>{if(innerWidth!==wd){wd=innerWidth;soft()}});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)soft();if(sess)sync()});
document.fonts?.ready.then(()=>soft());
boot();
