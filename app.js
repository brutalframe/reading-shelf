"use strict";
/* ---------- the program ---------- */
const B={ // id: [title, author, parts or 0 for a percentage]
warburton:["A Little History of Philosophy","Nigel Warburton",["Socrates and Plato","Rousseau","Kant","Hegel","Marx"]],
meno:["Meno","Plato",0],
carroll:["What the Tortoise Said to Achilles","Lewis Carroll",["The dialogue"]],
republic:["Republic","Plato",["Book 1","Book 2","Book 5","Book 6","Book 7"]],
ethics:["Nicomachean Ethics","Aristotle",["Book 1","Book 2"]],
copi:["Introdução à lógica","Irving Copi",["Chapter 1","Informal fallacies"]],
politics:["Politics","Aristotle",["Book 1"]],
descartes:["Meditations","Descartes",["First","Second"]],
hobbes:["Leviathan","Hobbes",["Chapter 13","Chapter 14","Chapter 15","Chapter 16","Chapter 17","Chapter 18"]],
locke:["Second Treatise","Locke",["Chapter 2","Chapter 3","Chapter 4","Chapter 5","Chapter 8","Chapter 9"]],
hume:["Enquiry Concerning Human Understanding","Hume",["Section 2","Section 3","Section 4","Section 5"]],
rousseau:["Discourse on Inequality","Rousseau",0],
contract:["The Social Contract","Rousseau",["Book 1","Book 2"]],
doyle:["The French Revolution","William Doyle",0],
hobsbawm:["The Age of Revolution","Hobsbawm",["Chapter 1","Chapter 3"]],
sieyes:["What Is the Third Estate?","Sieyès",["Chapter 1"]],
rights:["Declaration of the Rights of Man","National Assembly, 1789",["The declaration"]],
gouges:["Declaration of the Rights of Woman","Olympe de Gouges",["The declaration"]],
burke:["Reflections on the Revolution in France","Burke",["An extract"]],
james:["The Black Jacobins","C. L. R. James",["Chapter 1","Chapter 4","Chapter 5"]],
tocqueville:["The Old Regime and the Revolution","Tocqueville",["Part 3, ch. 1","Part 3, ch. 4","Part 3, ch. 8"]],
kant:["What Is Enlightenment?","Kant",["The essay"]],
fiorin:["Introdução à linguística I","José Luiz Fiorin, ed.",["Linguagem, língua, linguística","A língua como objeto da linguística","Teoria dos signos","A competência linguística"]],
saussure:["Course in General Linguistics","Saussure",["The nature of the sign","Linguistic value"]],
fiorin2:["Introdução à linguística II","José Luiz Fiorin, ed.",["Fonética","Fonologia","Morfologia"]],
baker:["The Atoms of Language","Mark Baker",["Chapter 1","Chapter 2"]]};
// the stash: [title, author, when it makes sense], tracked by percentage once it is on the shelf
const STASH=[["Philosophy",{xmeditations:["Meditations, the rest","Descartes","after term 2"],xdialogues:["Dialogues Concerning Natural Religion","Hume","after term 2"],xhalbach:["The Logic Manual","Volker Halbach","after term 1"],xbeiser:["The Fate of Reason","Frederick Beiser","2028"],xphen:["Phenomenology: Perception and the preface","Hegel","2028"],xlogic:["The Logic","Hegel","2028"],xgrundrisse:["Grundrisse, selections","Marx","2029"],xlukacs:["History and Class Consciousness","Lukács","2029"]}],
["Linguistics",{xadger:["Language Unlimited","David Adger","after term 4"],xsaussure:["Course in General Linguistics, all of it","Saussure","after term 4"],xtallerman:["Understanding Syntax","Maggie Tallerman","2028"],xmeyerhoff:["Introducing Sociolinguistics","Miriam Meyerhoff","2028"]}],
["France and Haiti",{xdarnton:["The Great Cat Massacre","Robert Darnton","any time"],xpopkin:["A Concise History of the Haitian Revolution","Jeremy Popkin","after term 3"],xdubois:["Avengers of the New World","Laurent Dubois","after term 3"],xlefebvre:["The Coming of the French Revolution","Georges Lefebvre","after term 3"],xmcphee:["The French Revolution, 1789–1799","Peter McPhee","after term 3"]}],
["Brazil",{xprado:["Formação do Brasil contemporâneo","Caio Prado Júnior","2029"],xnovais:["Portugal e Brasil na crise do antigo sistema colonial","Fernando Novais","2029"]}],
["Russia",{xfitz:["Everyday Stalinism","Sheila Fitzpatrick","2030"],xkotkin:["Magnetic Mountain, selections","Stephen Kotkin","2030"]}],
["Radicals from rich families",{xhunt:["The Frock-Coated Communist","Tristram Hunt, on Engels","any time"],xkrop:["Memoirs of a Revolutionist","Kropotkin","any time"],xleopard:["The Leopard, a film","Visconti","any time"]}]];
const X=Object.assign({},...STASH.map(s=>s[1]));
for(const [id,[t,a]] of Object.entries(X))B[id]=[t,a,id==="xleopard"?["Watched"]:0];
const D=86400000,day=(y,m,d)=>Date.UTC(y,m-1,d)/D,ZERO=day(2027,1,4);
const TERMS=["Term 1","Term 2","Term 3","Term 4"],TOPICS=["Argument","The moderns","Revolutions","Language"];
// [name, readings {book:[parts] or 0}, question]
const RAW=[
["Meno",{meno:0,carroll:[0]},"What does Socrates do to Meno’s first definition of virtue?"],
["Republic 1, 2",{republic:[0,1]},"Is justice only what suits the strong?"],
["Republic 5 to 7",{republic:[2,3,4]},"Why should philosophers rule? Would you let them?"],
["Ethics",{ethics:[0,1]},"Can you become good by practicing, as you would with a craft?"],
["Logic",{copi:[0,1]},"Find three arguments in the news. Which one fails, and why?"],
["Politics",{politics:[0]},"Essay: can virtue be taught? Compare Plato and Aristotle"],
["Descartes",{descartes:[0,1]},"What survives the doubt, and why that?"],
["Hobbes",{hobbes:[0,1,2,3,4,5]},"Why would anyone agree to an absolute ruler?"],
["Locke",{locke:[0,1,2,3,4,5]},"How does Locke get from labor to property?"],
["Hume",{hume:[0,1,2,3]},"What makes you expect the sun to rise tomorrow?"],
["Rousseau",{rousseau:0},"Where does Rousseau place the start of inequality, and is that a historical claim?"],
["Social Contract",{contract:[0,1]},"Essay: what is the “state of nature” for in Hobbes, Locke and Rousseau?"],
["Doyle",{doyle:0},"Which cause of 1789 does Doyle find most convincing?"],
["Hobsbawm",{hobsbawm:[0,1],sieyes:[0]},"Was it a bourgeois revolution?"],
["Gouges, Burke",{rights:[0],gouges:[0],burke:[0]},"What does Burke fear, and what does Gouges say was left out?"],
["C. L. R. James",{james:[0,1,2]},"How did events in Paris and Saint-Domingue push each other along?"],
["Tocqueville",{tocqueville:[0,1,2]},"What did the Revolution keep from the old regime?"],
["Kant",{kant:[0]},"Essay: was it a revolution of ideas or of classes?"],
["Fiorin",{fiorin:[0,1]},"What makes linguistics different from grammar at school?"],
["Saussure",{fiorin:[2],saussure:[0,1]},"Why is the sign arbitrary? Test the claim on a typeface or a logo"],
["Sounds",{fiorin2:[0,1]},"Which sounds separate your Portuguese from another accent?"],
["Words",{fiorin2:[2]},"Take apart five long words from your own work"],
["Chomsky",{fiorin:[3]},"What do children know that nobody taught them?"],
["Baker",{baker:[0,1]},"Essay: is a language a social system or something in the head?"]];
const BL=[{id:"w",term:0,name:"the warm-up",items:{warburton:[0,1,2,3,4]},q:"Warm up with a few short chapters, then Plato",base:day(2026,12,22),len:13},
...RAW.map((r,i)=>({id:"b"+i,term:i/6|0,name:r[0],items:r[1],q:r[2],base:ZERO+(i/6|0)*91+(i%6)*14,len:14}))];
// later years are an outline until their own December
const LATER={2028:["Kant and Hegel",[["Ethics",["Mill, 1 and 2","Mill, 4 and 5","Groundwork 1","Groundwork 2","Wollstonecraft","Nietzsche"]],["Kant",["Prolegomena","Mathematics","The Critique","World history","Pinkard","Singer on Hegel"]],["Hegel",["On history","Sense-Certainty","Lord, bondsman","Hegel and Haiti","On right","Aesthetics"]],["Meaning",["Sentences","Semantics","Language, society","Jakobson","Barthes","A poster essay"]]]],
2029:["Marx and the wider world",[["Marx",["The Manifesto","1844, Feuerbach","Capital, ch. 1","Manufacture","Accumulation","Lukács"]],["1848 to 1914",["The June Days","The Brumaire","The Commune","Kristin Ross","Hobsbawm","Lenin on empire"]],["China",["Analects","Mozi, Mencius","Laozi","Zhuangzi","Xunzi, Han Fei","Ban Zhao"]],["Brazil",["Caio Prado","Raízes 1, 2","Raízes 4, 5","Nabuco","Viotti da Costa","Celso Furtado"]]]],
2030:["Russia, and a long essay",[["The empire",["1801 to 1855","Herzen","Turgenev","Reform","Chekhov","Trotsky"]],["1917",["Fitzpatrick 1 to 3","Lenin, Luxemburg","Fitzpatrick 4 to 6","Sofia Petrovna","Volochinov","Kołakowski"]],["Critics",["Du Bois","Arendt","Ambedkar","Fanon","Foucault","Hegel again"]],["Long essay",["A question","Reading","More reading","First draft","Rewrite","Finish"]]]]};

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
  const keepMail=$("#mail")?.value||"",[t,h,cta]={in:["Sign in","Sign in to your shelf","Sign in"],forgot:["Password","Get a new password","Send the email"],reset:["Password","Choose a new password","Save"]}[form];
  $("#foot").innerHTML="";$("#dlg").hidden=true;
  $("#view").innerHTML=win(t,`<div class="full"><canvas id="fullmoon" aria-hidden="true"></canvas></div><form id="door" class="in"><h1>${h}</h1>
${ios&&!alone&&form!=="reset"?`<p>On iPhone, first tap Share, then Add to Home Screen. Open it from there and sign in once.</p>`:""}
${form==="reset"?"":`<label for="mail">Email</label><input id="mail" type="email" name="email" autocomplete="username" autocapitalize="none" required>`}
${form==="forgot"?"":`<label for="pass">${form==="in"?"Password":"New password, 8 characters or more"}</label><input id="pass" type="password" name="password" ${form==="in"?"":'minlength="8"'} autocomplete="${form==="in"?"current-password":"new-password"}" required>`}
<p id="note" role="alert">${esc(note)}</p><div class="row">${form==="in"?`<button type="button" class="link" data-a="forgot">I forgot my password</button>`:form==="reset"?"":`<button type="button" class="link" data-a="back">Back</button>`}<i class="gap"></i>${btn(cta,"",1)}</div></form>`);
  moon($("#fullmoon"),"warburton",.55,132);if($("#mail"))$("#mail").value=keepMail}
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
const fmts=n=>fmt(n,{day:"numeric",month:"short"});
const NUM=["no","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen"];
const days=n=>(NUM[n]??n)+(n===1?" day":" days"),cap=s=>s[0].toUpperCase()+s.slice(1);
const plan=()=>({k:"plan",ext:{},open:{},cut:{},early:{},rest:{},extras:[],log:[],...get("plan")});
const bookOf=id=>({k:"book",pct:null,from:0,to:100,parts:{},...get("b-"+id)});
const raw=b=>b.pct??b.from;
const clamp=x=>Math.max(0,Math.min(1,x));
const at01=(b,v)=>clamp((v-b.from)/Math.max(1,b.to-b.from));
// how much of a book is read, 0 to 1. For a book in parts, only the parts asked about
const prog=(id,only)=>{const b=bookOf(id),p=B[id][2];if(!p)return at01(b,raw(b));
  const c=plan().cut,live=(only||p.map((_,i)=>i)).filter(i=>!c[id+i]);return live.length?live.filter(i=>b.parts[i]).length/live.length:1};
const units=bl=>Object.entries(bl.items).flatMap(([id,p])=>p?p.map(i=>({id,i,key:id+i})):[{id,i:null,key:id}]);
const uDone=u=>u.i===null?prog(u.id)>=1:!!bookOf(u.id).parts[u.i];
const left=(bl,p=plan())=>units(bl).filter(u=>!p.cut[u.key]&&!uDone(u));
const done=bl=>!left(bl).length;
const blProg=bl=>{const p=plan(),u=units(bl).filter(x=>!p.cut[x.key]);return u.length?u.reduce((s,x)=>s+(x.i===null?prog(x.id):+uDone(x)),0)/u.length:1};
function dates(p=plan()){const o={};let off=0;
  BL.forEach((b,i)=>{o[b.id]={s:b.base+off};off+=p.ext[b.id]||0;o[b.id].e=b.base+off+b.len-1;
    if(i&&i%6===0){const last=i/6-1;o["off"+last]={s:o[b.id].e+1,e:b.base+20};off=Math.max(0,off-7);if(o["off"+last].e<o["off"+last].s)o["off"+last].e=o["off"+last].s-1}});return o}
const current=()=>{const p=plan();return BL.find(b=>!p.open[b.id]&&!done(b))};
function change(what,f){if(!canEdit())return;const p=structuredClone(plan()),{log,...was}=structuredClone(p);f(p);p.log=[...log,{what,was}].slice(-10);put("plan",p);draw()}

/* ---------- windows ---------- */
const $=s=>document.querySelector(s),esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
// box: [action, label] gives the window a working close box
const win=(t,body,{box,cls="",attr=""}={})=>`<section class="win ${cls}" aria-label="${t}" ${attr}><div class="tb">${box?`<button class="cb" data-a="${box[0]}" ${box[2]||""} aria-label="${box[1]}"><i></i></button>`:""}<h2 ${t.length>27?'class="long"':""}>${t}</h2></div>${body}</section>`;
const btn=(t,a,main)=>`<button class="b ${main?"main":""}" ${a}>${t}</button>`;
const tick=f=>`<i class="tick" style="--f:${Math.round(f*100)}%"></i>`;
const ICON={page:'<path d="M8 3H23L31 11V37H8Z"/><path d="M23 3V11H31"/><path d="M13 18H26M13 23H26M13 28H21"/>',map:'<path d="M5 6H35V34H5Z"/><path d="M5 12H35"/><path d="M10 17H17V21H10ZM23 17H30V21H23ZM10 26H17V30H10ZM23 26H30V30H23Z"/>',stash:'<path d="M4 10H15L18 14H36V34H4Z"/>'};
const icon=(t,k,a)=>`<button class="ic" ${a}><svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">${ICON[k]}</svg><span>${t}</span></button>`;

/* ---------- the moon: every book has its own, and it lights up as you read ---------- */
const BAYER=[0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21];
const lands={};
function land(id,N){ // light and dark ground with craters, always the same for the same book
  const key=id+N;if(lands[key])return lands[key];
  let h=2166136261;for(const c of id)h=Math.imul(h^c.charCodeAt(0),16777619);
  const rnd=()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};for(let i=0;i<5;i++)rnd();
  const grid=s=>{const g=Array.from({length:(s+1)*(s+1)},rnd);return(x,y)=>{const u=x/N*s,v=y/N*s,i=u|0,j=v|0,a=u-i,b=v-j,f=a*a*(3-2*a),e=b*b*(3-2*b),w=s+1;return(g[j*w+i]*(1-f)+g[j*w+i+1]*f)*(1-e)+(g[(j+1)*w+i]*(1-f)+g[(j+1)*w+i+1]*f)*e}};
  const n1=grid(4),n2=grid(9),n3=grid(20),C=Array.from({length:26},()=>{const a=rnd()*6.283,d=Math.sqrt(rnd())*.9;return[d*Math.cos(a),d*Math.sin(a),.04+rnd()*.09]}),R=N/2-2,c=(N-1)/2,o=new Float32Array(N*N);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const nx=(x-c)/R,ny=(y-c)/R;if(nx*nx+ny*ny>1.1)continue;
    const t=.5*n1(x,y)+.3*n2(x,y)+.2*n3(x,y);let v=(t<.47?.45:.95)*.6+t*.6;
    for(const[a,b,s]of C){const q=Math.hypot(nx-a,ny-b)/s;if(q<.75)v*=.5;else if(q<1.05)v=Math.min(v*1.8,1.25)}o[y*N+x]=v}
  return lands[key]=o}
function moon(cv,id,p,S){
  const N=S>>1,g=cv.getContext("2d"),L=land(id,N),R=N/2-2,c=(N-1)/2,k=2*p-1,dark=isDark(),ink=dark?[216,215,209]:[255,255,255];
  cv.width=cv.height=N;cv.style.width=cv.style.height=N*2+"px";const im=g.createImageData(N,N);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const nx=(x-c)/R,ny=(y-c)/R,r=nx*nx+ny*ny,T=BAYER[(y&7)*8+(x&7)]/64;let on=false;
    if(r<=1){const lit=p<=0?0:p>=1?1:clamp((k*Math.sqrt(1-ny*ny)-nx)*7+.35);on=L[y*N+x]*(.35+.65*Math.pow(1-r,.25))*lit+.035*(1-lit)>T*.98+.02}
    if(Math.abs(Math.sqrt(r)-1)<1.1/R&&(Math.atan2(ny,nx)*R|0)%4===0)on=true;
    if(on)im.data.set([...ink,255],(y*N+x)*4)}
  g.putImageData(im,0,0)}
// the sky: the moon, with up to three notes pinned where the light had reached when they were written
function sky(id,p,notes){
  const el=$(".sky"),W=el?.clientWidth;if(!W)return;
  const S=Math.min(W-50,360)&~1,x0=Math.min(W-S+1,(W-S)/2+60),y0=16,q=S/308;el.style.height=S+68+"px";
  const cv=el.querySelector("canvas");cv.style.left=x0+"px";cv.style.top=y0+"px";moon(cv,id,p,S);
  const pc=el.querySelector(".pc"),wide=p>.6;pc.classList.toggle("corner",wide);pc.style.top=wide?"":y0+190*q+"px";
  const pick=notes.slice().sort((a,b)=>b[1].t-a[1].t).slice(0,3).sort((a,b)=>a.p-b.p),slots=pick.length===1?[0]:pick.length===2?[0,2]:[0,1,2],pos=[[8,10],[8,S-26],[W-134,12]],ny=[.2,.42,-.42];
  let lines="";pick.forEach((n,i)=>{const s=slots[i],b=document.createElement("button");b.className="pin";b.dataset.a="edit";b.dataset.id=n[0];b.innerHTML=`<b>${esc(n[1].mark)}</b><span>${esc(n[1].text)}</span>`;
    b.style.left=pos[s][0]+"px";b.style.top=pos[s][1]+"px";el.append(b);
    const R=S/2-4,px=x0+S/2+(2*n.p-1)*R*Math.sqrt(1-ny[s]**2),py=y0+S/2+ny[s]*R,h=b.offsetHeight,ax=s===2?W-110:s?92:70,ay=s===1?pos[s][1]+2:pos[s][1]+h-2;
    lines+=`<path class="halo" d="M${ax} ${ay}L${px} ${py}"/><path d="M${ax} ${ay}L${px} ${py}"/><circle cx="${px}" cy="${py}" r="5"/>`});
  el.querySelector("svg").innerHTML=lines}

/* ---------- drawing ---------- */
let view={v:({"#shelf":"shelf","#essays":"essays"})[location.hash]||"now"},dlg=null,pick=0,cuts={},sure=null,edge=false,later=false,year=2027,caret=null;
const draft=LS.get("rs-draft",{}),fold=LS.get("rs-fold",{});
const go=v=>{view=v;dlg=null;pick=0;cuts={};sure=null;edge=false;caret=null;const h=["shelf","essays"].includes(v.v)?"#"+v.v:"#now";if(location.hash!==h)history.replaceState(null,"",h);draw(true)};
const typing=()=>{const a=document.activeElement;return a&&a!==document.body&&(/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.type!=="radio"&&a.type!=="checkbox"||a.id==="body")};
function soft(){if(typing())later=true;else draw()}
document.addEventListener("focusout",()=>setTimeout(()=>{if(later&&!typing()){later=false;draw()}},150));

function draw(fresh){
  document.body.classList.toggle("out",!sess);if(!sess)return signIn();
  const V=$("#view"),F=$("#foot"),keep=V.scrollTop;F.innerHTML="";F.dataset.book="";
  const tab={essay:"essays",book:"shelf",block:"shelf",stash:"shelf",late:"now"}[view.v]||view.v;
  document.querySelectorAll("nav [data-v]").forEach(b=>b.dataset.v===tab?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current"));
  const h={now,shelf,essays,essay,late,stash,book:()=>reader(view.id,null),block:()=>{const bl=BL.find(b=>b.id===view.bl),ids=Object.keys(bl.items);return reader(ids.includes(view.id)?view.id:(left(bl)[0]?.id||ids[0]),bl)}}[view.v];
  const after=h(V,F),kind=V.querySelector(".over")?"book":view.v+(V.querySelector(".opts")?"?":"");if(after)after(fresh);V.scrollTop=fresh||kind!==lastKind?0:keep;lastKind=kind;drawDlg()}
let lastKind="";

function now(V){
  const c=current(),T=today(),d=dates(),p=plan();
  if(!c){V.innerHTML=win("2027",`<div class="in"><h1>You’ve finished the whole year</h1><p>Books you left open are still on the shelf. The outline for 2028 is there too.</p></div>`)+icons();return}
  const i=BL.indexOf(c),prev=BL[i-1];
  if(d[c.id].s>T&&!p.early[c.id]){
    if(prev&&done(prev)&&T<=d[prev.id].e&&!p.rest[c.id])return ahead(V,c,prev,d);
    V.innerHTML=win(i%6===1&&i>1?"Week off":"Time off",`<div class="in"><h1>Next is ${esc(c.name)}, from ${fmt(d[c.id].s)}</h1><p>${esc(c.q)}</p><div class="row end">${btn("Start now",`data-a="early" data-id="${c.id}"`,1)}</div></div>`)+icons();return}
  const ids=Object.keys(c.items);return reader(ids.includes(view.id)?view.id:left(c)[0].id,c)}
const icons=bl=>`<div class="icons">${bl&&bl.id!=="w"?icon(get("e-"+bl.id)?"Open page":"Write page","page",`data-a="write" data-id="${bl.id}"`):icon("Pages","page",'data-a="go" data-v="essays"')}${icon("Four years","map",'data-a="go" data-v="shelf"')}${icon("Stash","stash",'data-a="go" data-v="stash"')}</div>`;

// notes on one book. In a block, only those on the parts that the block asks for
function notesOf(id,show){const b=bookOf(id),P=B[id][2];
  return all("note").filter(([,x])=>x.book===id&&(!P||!show||show.includes(x.at))).map(([n,x])=>{const o=[n,x];o.p=P?clamp(((show||P.map((_,i)=>i)).indexOf(x.at)+.55)/(show||P).length):at01(b,x.at);return o}).sort((a,c)=>a.p-c.p||a[1].t-c[1].t)}
function reader(id,bl){
  const V=$("#view"),[title,who,parts]=B[id],b=bookOf(id),d=dates(),T=today(),p=plan(),cur=bl&&bl===current(),show=parts?(bl?.items[id]||parts.map((_,i)=>i)):null;
  const f=parts?prog(id,show):prog(id),pc=parts?show.length===1?(b.parts[show[0]]?"Read":"Unread"):`${show.filter(i=>b.parts[i]).length} of ${show.length}`:Math.round(raw(b))+"%",notes=notesOf(id,show);
  const n=bl?d[bl.id].e-T:0,over=cur?-n:0,others=bl?Object.keys(bl.items).filter(x=>x!==id):[],i=bl?BL.indexOf(bl):0;
  const t2=!bl?"This book":cur?(over>0?days(over)[0].toUpperCase()+days(over).slice(1)+" over":n===0?"Last day":n+(n===1?" day left":" days left")):bl.id==="w"?"Warm-up":`Block ${(i-1)%6+1} of 6`;
  const wide=parts&&show.some(x=>parts[x].length>15),shut=fold.moon;
  V.innerHTML=`<div class="desk">${others.map((x,k)=>`<button class="win back" style="--k:${others.length-k}" data-a="pick" data-id="${x}"><span>${esc(B[x][0])}</span></button>`).join("")}
${win(esc(title),shut?"":`<div class="sky" role="group" aria-label="${pc} read"><canvas aria-hidden="true"></canvas><svg aria-hidden="true"></svg><b class="pc">${pc}</b></div>`,{box:view.v==="now"?["fold",shut?"Show the moon":"Hide the moon"]:["go","Close",'data-v="shelf"'],cls:shut?"shut":""})}
${win(t2,`<div class="in"><h1>${esc(bl?bl.q:title)}</h1><p class="who">${esc(who)}${bl?`. ${cur&&over<=0||T<=d[bl.id].e?"Ends":"Ended"} ${fmt(d[bl.id].e)}.`:id in X?`. From the stash.`:""}${notes.length?` <button class="link nl" data-a="notes">${notes.length===1?"1 note":notes.length+" notes"}</button>`:""}</p>
${over>0?`<div class="row">${btn("See your choices",'data-a="late"')}</div>`:""}
${parts?`<div class="ticks ${wide?"one":""}">${show.map(x=>`<button class="tk" data-a="part" data-id="${id}" data-i="${x}" aria-pressed="${!!b.parts[x]}">${tick(b.parts[x]?1:0)}<span>${p.cut[id+x]?`<s>${esc(parts[x])}</s>`:esc(parts[x])}</span></button>`).join("")}</div><div class="row end">`
:`${edge?`<div class="edge"><label for="from">Starts at</label><input id="from" inputmode="numeric" value="${b.from}">% <label for="to">and ends at</label><input id="to" inputmode="numeric" value="${b.to}">%${btn("Save",`data-a="edge" data-id="${id}"`)}</div>`:b.pct===null||!bl||b.from||b.to<100?`<button class="link" data-a="edges">${b.from||b.to<100?`From ${b.from}% to ${b.to}% of your ebook`:"Is it part of a larger ebook?"}</button>`:""}
<div class="row"><button class="b sq" data-a="step" data-id="${id}" data-n="-1" aria-label="One percent back">–</button><label class="pct"><input id="pct" inputmode="numeric" aria-label="Percent on your Kindle" value="${Math.round(raw(b))}">%</label><button class="b sq" data-a="step" data-id="${id}" data-n="1" aria-label="One percent on">+</button><i class="gap"></i>`}
${btn("Add a note",'data-a="newnote"',1)}</div>
${cur&&bl.id==="w"?`<div class="row"><button class="link" data-a="skipwarm">Skip the rest and start Plato</button></div>`:""}</div>`,{cls:"over"})}
${icons(bl)}</div>`;
  $("#foot").dataset.book=id;view.show=show;
  return()=>{if(!shut)sky(id,f,notes)}}

/* ---------- small windows in front ---------- */
function drawDlg(){
  const E=$("#dlg"),id=shown();if(!dlg||!id&&dlg.t!=="info"){E.innerHTML="";E.hidden=true;return}
  const same=E.dataset.key===JSON.stringify(dlg);if(same&&!E.hidden&&dlg.t==="note"&&typing())return;
  const [title,,parts]=B[id],b=bookOf(id),show=view.show;
  if(dlg.t==="note"){
    const x=dlg.id?get(dlg.id):null;if(dlg.id&&!x){dlg=null;return drawDlg()}
    const dr=draft[dlg.id||id],i=dr?.at??x?.at??(parts?show.find(k=>!b.parts[k])??show.at(-1):raw(b));
    const place=parts?(show.length>1?`<label class="plc">On <select id="nat">${show.map(k=>`<option value="${k}" ${+i===k?"selected":""}>${esc(parts[k])}</option>`).join("")}</select></label>`:`<input type="hidden" id="nat" value="${show[0]}">`):`<label class="plc">At <input id="nat" inputmode="numeric" value="${Math.round(i)}">%</label>`;
    E.innerHTML=win(x?"Your note":"New note",`<form id="nf"><textarea id="ntext" rows="4" aria-label="Note" placeholder="What did you notice?">${esc(dr?.text??x?.text??"")}</textarea>${place}<div class="row end">${x?btn(sure===dlg.id?"Really delete?":"Delete",'type="button" data-a="del"')+'<i class="gap"></i>':""}${btn("Save","",1)}</div></form>`,{box:["shutdlg","Close"]})}
  else E.innerHTML=win("Your notes",`<div class="list">${notesOf(id,show).map(([n,x])=>`<button data-a="edit" data-id="${n}"><b>${esc(x.mark)}</b><span>${esc(x.text)}</span></button>`).join("")}</div><div class="row end pad">${btn("Add a note",'data-a="newnote"',1)}</div>`,{box:["shutdlg","Close"]});
  E.hidden=false;E.dataset.key=JSON.stringify(dlg)}

/* ---------- early and late ---------- */
const options=(o,cta)=>`<div class="opts">${o.map(([t,s],k)=>`<button class="opt" data-a="opt" data-k="${k}" aria-pressed="${k===pick}"><i class="rad"></i><span><b>${t}</b>${s}</span></button>${k===pick&&o[k][2]||""}`).join("")}</div>`;
function termNote(p,bl){const a=dates(),z=dates(p),nx=BL[(bl.id==="w"?0:bl.term+1)*6+1];
  if(!nx)return`The year then ends on ${fmt(z.b23.e)}.`;const n=bl.id==="w"?"Term 1":TERMS[bl.term+1];
  return a[nx.id].s===z[nx.id].s?`It comes out of the week off, so ${n} still starts on ${fmt(z[nx.id].s)}.`:`${n} then starts on ${fmt(z[nx.id].s)} instead of ${fmt(a[nx.id].s)}.`}
function late(V){
  const c=current(),d=dates(),T=today(),over=c?T-d[c.id].e:0;if(over<=0){view={v:"now"};return now(V)}
  const w=Math.ceil(over/7),p=structuredClone(plan());p.ext[c.id]=(p.ext[c.id]||0)+7*w;
  const nx=BL[BL.indexOf(c)+1],U=left(c),nm=u=>u.i===null?B[u.id][0]:B[u.id][0]+": "+B[u.id][2][u.i];
  const o=[[`Move everything ${w===1?"a week":(NUM[w]??w)+" weeks"}`,termNote(p,c)],
    ["Cut something","Choose what to drop. You can still read it later.",`<div class="sub">${U.map(u=>`<label><input type="checkbox" data-cut="${u.key}" id="cut-${u.key}" ${cuts[u.key]?"checked":""}><i class="tick" style="--f:${cuts[u.key]?100:0}%"></i>${esc(nm(u))}</label>`).join("")}</div>`],
    ["Leave it open",nx?`Start ${esc(nx.name)} now. What you have here stays on the shelf, with its notes.`:"The books stay on the shelf, with their notes."]];
  const k=Object.values(cuts).filter(Boolean).length;
  V.innerHTML=win(cap(days(over))+" over",`<div class="in"><h1>${esc(cap(c.name))} has run over. What now?</h1></div>${options(o)}<div class="row end pad">${btn(pick===0?"Move it":pick===1?(k?`Cut ${k===1?"one":NUM[k]}`:"Choose one"):"Leave it open",`data-a="dolate" data-w="${w}" ${pick===1&&!k?"disabled":""}`,1)}</div>`,{box:["go","Back",'data-v="now"']})}
function ahead(V,c,prev,d){
  const n=d[prev.id].e-today(),x=d[c.id].s-today(),e=n?days(n)+" early":"right on time";
  const o=[[`Start ${esc(c.name)}, keep its date`,`It’s still due on ${fmt(d[c.id].e)}, so you get ${x===1?"an extra day":days(x)+" more"} for it.`],
    ["Move everything up","The rest of the term comes sooner, and its week off gets longer."],
    ["Take the time off",`${esc(cap(c.name))} starts on ${fmt(d[c.id].s)}, as planned.`],
    ["Read something from the stash",`Pick a book, then start ${esc(c.name)} on ${fmt(d[c.id].s)}.`]];
  V.innerHTML=win(cap(e),`<div class="full"><canvas id="fullmoon" aria-hidden="true"></canvas></div><div class="in"><h1>${esc(cap(prev.name))} is finished</h1></div>${options(o)}<div class="row end pad">${prev.id==="w"?"":btn(get("e-"+prev.id)?"Open page":"Write page",`data-a="write" data-id="${prev.id}"`)}${btn(["Start now","Move up","Take it off","Open the stash"][pick],`data-a="doahead" data-c="${c.id}" data-p="${prev.id}" data-n="${n}"`,1)}</div>`)+icons();
  return()=>moon($("#fullmoon"),Object.keys(prev.items)[0],1,132)}

/* ---------- shelf ---------- */
function shelf(V){
  const d=dates(),p=plan(),c=current(),ys=[2030,2029,2028,2027].filter(y=>y!==year),nm=y=>y===2027?"2027: foundations":`${y}: ${LATER[y][0]}`;
  const card=(t,sub,rows,on)=>`<div class="card ${on?"on":""}"><h3>${t}</h3><p>${sub}</p>${rows}</div>`;
  const front=year===2027?TOPICS.map((t,n)=>{const bs=BL.filter(b=>b.term===n&&b.id!=="w"),o=d["off"+n];
    return card(`${n+1}. ${t}`,`${fmts(d[bs[0].id].s)} to ${fmts(d[bs.at(-1).id].e)}`,bs.map(b=>`<button class="r ${b===c?"cur":""}" data-a="block" data-bl="${b.id}">${tick(blProg(b))}<span>${esc(b.name)}</span></button>`).join(""),c&&(c.id==="w"?n===0:c.term===n))}).join("")
    :LATER[year][1].map(([t,bs],n)=>card(`${n+1}. ${t}`,`Term ${n+1}`,bs.map(b=>`<div class="r">${tick(0)}<span>${esc(b)}</span></div>`).join(""))).join("");
  const w=BL[0],nx=c?BL[BL.indexOf(c)+1]:null;
  V.innerHTML=`<div class="desk">${ys.map((y,k)=>`<button class="win back" style="--k:${ys.length-k}" data-a="year" data-y="${y}"><span>${nm(y)}</span></button>`).join("")}
${win(nm(year),`<div class="cards">${front}</div>${year===2027?"":`<p class="in small">This year is an outline for now. You’ll set its dates and questions next December.</p>`}`)}
<div class="slip">${year===2027&&!done(w)?`<button class="r" data-a="block" data-bl="w">${tick(blProg(w))}<span>Warm-up: A Little History of Philosophy</span></button>`:""}${nx?`<p>Next: <button class="link" data-a="block" data-bl="${nx.id}">${esc(cap(nx.name))}</button>, ${fmt(d[nx.id].s)}</p>`:""}</div>
${p.extras.length?win("From the stash",`<div class="list ex">${p.extras.filter(x=>B[x]).map(x=>`<button data-a="book" data-id="${x}">${tick(prog(x))}<span>${esc(B[x][0])}</span></button>`).join("")}</div>`):""}
<div class="icons">${icon("Stash","stash",'data-a="go" data-v="stash"')}</div>
<div class="slip">${p.log.length?`<p>Last change: ${esc(p.log.at(-1).what)}. <button class="link" data-a="undo">Undo it</button></p>`:""}<p>Signed in as ${esc(sess.email)}. <button class="link" data-a="signout">${sure==="out"?"Changes here haven’t synced yet. Sign out anyway?":"Sign out"}</button></p></div></div>`}
function stash(V){const on=plan().extras;
  V.innerHTML=win("Stash",`<p class="in small">Harder or longer books, for weeks off and for the long essay in 2030. Tap one to put it on your shelf.</p>${STASH.map(([t,xs])=>`<h3 class="hd">${t}</h3><div class="list ex">${Object.entries(xs).map(([id,[n,a,w]])=>`<button data-a="${on.includes(id)?"book":"addx"}" data-id="${id}">${tick(prog(id))}<span>${esc(n)}<small>${esc(a)}${on.includes(id)?", on your shelf":", "+w}</small></span></button>`).join("")}</div>`).join("")}`,{box:["go","Close",'data-v="shelf"']})}

/* ---------- pages ---------- */
const words=s=>(s||"").replace(/==/g,"").trim().split(/\s+/).filter(Boolean).length;
function essays(V){
  const c=current(),state=e=>e?`${words(e.body)} words${e.done?", finished":""}`:"Not started",own=all("essay").filter(([id])=>!BL.some(b=>"e-"+b.id===id)).sort((a,b)=>b[1].c-a[1].c);
  const row=(id,t,e,cur,q)=>`<button class="${cur?"cur":""}" data-a="essay" data-id="${id}"><span>${esc(t)}<small>${q?esc(q)+". ":""}${state(e)}</small></span></button>`;
  V.innerHTML=(own.length?win("Your essays",`<div class="list">${own.map(([id,e])=>row(id,e.title||"Untitled",e)).join("")}</div>`):"")
  +TERMS.map((t,n)=>win(`${t}: ${TOPICS[n].toLowerCase().replace("the moderns","the moderns")}`,`<div class="list">${BL.filter(b=>b.term===n&&b.id!=="w").map(b=>row("e-"+b.id,get("e-"+b.id)?.title||b.q,get("e-"+b.id),b===c,b.name)).join("")}</div>`)).join("");
  $("#foot").innerHTML=`<div class="row bar">${btn("New essay",'data-a="new"',1)}</div>`}
const html=s=>(s||"").split("\n").map(l=>`<p>${esc(l).replace(/==(.+?)==/g,"<mark>$1</mark>")||"<br>"}</p>`).join("");
function text(el){const out=[""];(function walk(n){for(const c of n.childNodes){if(c.nodeType===3)out[out.length-1]+=c.data.replace(/\n/g," ");else if(c.nodeName==="BR"){if(c.nextSibling)out.push("")}
  else if(c.nodeName==="MARK"){if(c.textContent)out[out.length-1]+="=="+c.textContent+"=="}else if(/^(P|DIV|LI|H\d)$/.test(c.nodeName)){if(c.previousSibling)out.push("");walk(c)}else walk(c)}})(el);return out.join("\n").replace(/====/g,"").replace(/\s+$/,"")}
function essay(V,F){
  const id=view.id,bl=BL.find(b=>"e-"+b.id===id),e=get(id)||{title:"",body:"",done:false},i=bl?BL.indexOf(bl):0;
  const ns=bl?Object.entries(bl.items).flatMap(([x,s])=>notesOf(x,s||null)):all("note").sort((a,b)=>b[1].t-a[1].t).slice(0,40),open=view.ns??ns.length>0;view.ns=open;
  if(!ns.some(([n])=>n===view.sel))view.sel=ns[0]?.[0];
  V.innerHTML=win(bl?`Page ${i}`:"Essay",`<div class="in">${bl?`<p class="ask">${esc(bl.q)}</p>`:""}<textarea id="title" rows="1" placeholder="${bl?"Add a title":"Title"}" aria-label="Title">${esc(e.title)}</textarea><div id="body" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Page">${e.body?html(e.body):""}</div><p class="who" id="count">${words(e.body)} words</p></div>`,{box:["go","Close",'data-v="essays"'],cls:"paper"});
  F.innerHTML=`${open&&ns.length?win("Your notes",`<div class="list pickn">${ns.map(([n,x])=>`<button data-a="sel" data-id="${n}" aria-pressed="${n===view.sel}"><b>${esc(x.mark)}</b><span>${esc(x.text)}</span></button>`).join("")}</div><div class="row end pad">${btn("Close",'data-a="tog"')}${btn("Put in page",'data-a="ins"',1)}</div>`,{cls:"nw"}):""}
<div class="row bar">${btn("Highlight",'data-a="mark"')}${ns.length&&!open?btn("Notes",'data-a="tog"'):""}<i class="gap"></i>${get(id)?btn(sure===id?"Really delete?":"Delete",'data-a="delessay"'):""}${btn(e.done?"Reopen":"Finish",'data-a="finish"')}</div>`;
  try{document.execCommand("defaultParagraphSeparator",false,"p")}catch{}
  return()=>grow($("#title"))}
const grow=t=>{if(!t)return;t.style.height="auto";t.style.height=t.scrollHeight+"px"};
function insertNote(){const x=get(view.sel),box=$("#body");if(!x)return;
  if(!box.firstChild)box.innerHTML="<p><br></p>";box.focus();const s=getSelection();
  if(caret&&box.contains(caret.startContainer)){s.removeAllRanges();s.addRange(caret)}else{const r=document.createRange();r.selectNodeContents(box.lastElementChild||box);r.collapse(false);s.removeAllRanges();s.addRange(r)}
  s.collapseToEnd();const before=s.anchorNode.nodeType===3?s.anchorNode.data.slice(0,s.anchorOffset):s.anchorNode.textContent;
  document.execCommand("insertText",false,(before&&!/\s$/.test(before)?" ":"")+x.text+(x.mark?` (${x.mark})`:"")+" ");saveEssay()}
function saveEssay(over={},wait=700){const id=view.id,was=get(id),title=$("#title").value.replace(/\n/g," "),body=text($("#body"));$("#count").textContent=words(body)+" words";
  if(!was&&!title.trim()&&!body.trim())return;put(id,{k:"essay",done:false,c:Date.now(),...was,title,body,t:Date.now(),...over},wait)}
function highlight(){const s=getSelection(),box=$("#body");if(!s.rangeCount||s.isCollapsed||!box.contains(s.anchorNode)||!box.contains(s.focusNode))return say("Select some of your text first, then tap Highlight."),setTimeout(()=>say(""),3000);
  const r=s.getRangeAt(0),w=document.createTreeWalker(box,4),ts=[];while(w.nextNode())if(r.intersectsNode(w.currentNode))ts.push(w.currentNode);
  const [sc,so,ec,eo]=[r.startContainer,r.startOffset,r.endContainer,r.endOffset];
  if(ts.length&&ts.every(t=>t.parentNode.closest("mark"))){new Set(ts.map(t=>t.parentNode.closest("mark"))).forEach(m=>m.replaceWith(...m.childNodes))}
  else ts.forEach(t=>{if(t.parentNode.closest("mark"))return;const a=t===sc?so:0,b=t===ec?eo:t.length;if(b<=a)return;let n=a?t.splitText(a):t;if(b-a<n.length)n.splitText(b-a);const m=document.createElement("mark");n.replaceWith(m);m.append(n)});
  s.removeAllRanges();saveEssay()}


/* ---------- actions ---------- */
function setPct(id,v){if(!canEdit())return;const b=bookOf(id),n=Math.max(b.from,Math.min(b.to,Math.round(+v)));if(!Number.isFinite(n))return draw();put("b-"+id,{...b,pct:n},400);draw()}
const name=id=>BL.find(b=>b.id===id).name;
const A={
signout(){if(Object.keys(pend).length&&sure!=="out"){sure="out";return draw()}sure=null;signOut()},
forgot(){form="forgot";note="";signIn()},
back(){form="in";note="";signIn()},
go:x=>go({v:x.v}),
mode(){const m=isDark()?"light":"dark";document.documentElement.dataset.mode=m;LS.set("rs-mode",m);if(sess&&ready)put("prefs",{k:"prefs",mode:m});label();soft()},
fold(){fold.moon=!fold.moon;LS.set("rs-fold",fold);draw()},
pick(x){view.id=x.id;draw()},
year(x){year=+x.y;draw(true)},
block(x){const c=current();go(c&&x.bl===c.id&&(dates()[c.id].s<=today()||plan().early[c.id])?{v:"now"}:{v:"block",bl:x.bl})},
part(x){if(!canEdit())return;const b=bookOf(x.id),i=+x.i,parts={...b.parts};if(parts[i])delete parts[i];else parts[i]=true;view.id=x.id;put("b-"+x.id,{...b,parts});if(view.v==="now"&&parts[i]){const c=current();if(!c||!(x.id in c.items)||!left(c).some(u=>u.id===x.id))delete view.id}draw()},
step(x){const b=bookOf(x.id);setPct(x.id,raw(b)+ +x.n)},
edges(){edge=true;draw();$("#from").focus()},
edge(x){if(!canEdit())return;const f=Math.max(0,Math.min(99,parseInt($("#from").value)||0)),t=Math.max(f+1,Math.min(100,parseInt($("#to").value)||100)),b=bookOf(x.id);edge=false;put("b-"+x.id,{...b,from:f,to:t,pct:b.pct===null?null:Math.max(f,Math.min(t,b.pct))});draw()},
newnote(){dlg={t:"note"};drawDlg();$("#ntext").focus()},
edit(x){sure=null;dlg={t:"note",id:x.id};drawDlg()},
notes(){dlg={t:"list"};drawDlg()},
shutdlg(){const k=dlg?.id;if(k){delete draft[k];LS.set("rs-draft",draft)}dlg=null;sure=null;document.activeElement?.blur();drawDlg();draw()},
del(){const k=dlg.id;if(sure!==k){sure=k;$("[data-a=del]").textContent="Really delete?";return}delete draft[k];put(k,null);dlg=sure=null;draw()},
book:x=>go({v:"book",id:x.id}),
addx(x){change("added "+B[x.id][0],p=>{if(!p.extras.includes(x.id))p.extras.push(x.id)});if(plan().extras.includes(x.id))go({v:"book",id:x.id})},
late:()=>go({v:"late"}),
opt(x){pick=+x.k;draw()},
early:x=>change("started "+name(x.id)+" early",p=>{p.early[x.id]=1}),
skipwarm:()=>change("left the warm-up and started Plato",p=>{p.open.w=1;p.early.b0=1}),
dolate(x){const c=current();if(pick===1&&!Object.values(cuts).some(Boolean))return;
  const f=[p=>{p.ext[c.id]=(p.ext[c.id]||0)+7*x.w},p=>{for(const k in cuts)if(cuts[k])p.cut[k]=1},p=>{p.open[c.id]=1;const n=BL[BL.indexOf(c)+1];if(n)p.early[n.id]=1}][pick];
  const what=[`moved everything by ${7*x.w} days`,"cut a reading",`left ${c.name} open`][pick];change(what,f);go({v:"now"})},
doahead(x){const c=x.c,k=pick,f=[p=>{p.early[c]=1},p=>{p.ext[x.p]=(p.ext[x.p]||0)-x.n;p.early[c]=1},p=>{p.rest[c]=1},p=>{p.rest[c]=1}][k];
  change([`started ${name(c)} early`,`moved the term up by ${x.n} days`,`waiting to start ${name(c)}`,`waiting to start ${name(c)}`][k],f);go({v:k===3?"stash":"now"})},
undo(){if(!canEdit())return;const p=plan(),l=p.log.at(-1);put("plan",{...l.was,log:p.log.slice(0,-1)});draw()},
write:x=>go({v:"essay",id:"e-"+x.id}),essay:x=>go({v:"essay",id:x.id}),
new:()=>go({v:"essay",id:"e-"+uid()}),
mark:highlight,ins:insertNote,
sel(x){view.sel=x.id;document.querySelectorAll(".pickn button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.id===x.id))},
tog(){view.ns=!view.ns;const s=caret;draw();caret=null},
finish(){const e=get(view.id);saveEssay({done:!e?.done},0);if(get(view.id))go({v:"essays"})},
delessay(){if(sure!==view.id){sure=view.id;$("[data-a=delessay]").textContent="Really delete?";return}put(view.id,null);go({v:"essays"})}};
const shown=()=>$("#foot").dataset.book;
document.addEventListener("pointerdown",e=>{if(e.target.closest("[data-a=mark],[data-a=ins],[data-a=sel]"))e.preventDefault();if(e.target.id==="dlg")A.shutdlg()});
document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(b&&!b.disabled)A[b.dataset.a]({...b.dataset})});
document.addEventListener("selectionchange",()=>{const s=getSelection(),b=$("#body");if(b&&s.rangeCount&&b.contains(s.anchorNode))caret=s.getRangeAt(0).cloneRange()});
document.addEventListener("change",e=>{const t=e.target;if(t.id==="pct")setPct(shown(),t.value);if(t.dataset.cut){cuts[t.dataset.cut]=t.checked;draw()}});
document.addEventListener("focusin",e=>{if(e.target.id==="pct")e.target.select();if(e.target.id==="body"&&!e.target.firstChild)e.target.innerHTML="<p><br></p>"});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&dlg)A.shutdlg();if(e.target.id==="pct"&&e.key==="Enter")e.target.blur();if(e.target.id==="title"&&e.key==="Enter"){e.preventDefault();$("#body").focus()}});
document.addEventListener("input",e=>{const t=e.target;
  if(t.closest?.("#nf")){draft[dlg.id||shown()]={text:$("#ntext").value,at:$("#nat").value};LS.set("rs-draft",draft)}
  else if(t.id==="title"){grow(t);saveEssay()}else if(t.id==="body")saveEssay()});
document.addEventListener("paste",e=>{if(e.target.closest?.("#body")){e.preventDefault();document.execCommand("insertText",false,e.clipboardData.getData("text/plain"))}});
document.addEventListener("submit",e=>{e.preventDefault();if(e.target.id==="door")return door(e.target);
  const txt=$("#ntext").value.trim(),id=shown(),P=B[id][2],v=parseInt($("#nat").value),k=dlg.id;if(!txt||!canEdit())return;
  const at=Number.isFinite(v)?(P?v:Math.max(0,Math.min(100,v))):raw(bookOf(id)),mark=P?P[at]:at+"%";
  put(k||"n-"+uid(),{k:"note",book:id,t:Date.now(),...(k?get(k):{}),at,mark,text:txt});delete draft[k||id];LS.set("rs-draft",draft);dlg=null;
  document.activeElement?.blur();later=false;draw()});

/* ---------- light and dark ---------- */
const mq=matchMedia("(prefers-color-scheme: dark)"),R=document.documentElement;
const isDark=()=>(R.dataset.mode||(mq.matches?"dark":"light"))==="dark";
const label=()=>{document.querySelectorAll("meta[name=theme-color]").forEach(m=>m.content=isDark()?"#1D1D1C":"#FFFFFF");$(".mode").textContent=isDark()?"Light":"Dark";$(".mode").setAttribute("aria-label",isDark()?"Switch to light mode":"Switch to dark mode")};
{const m=LS.get("rs-mode",get("prefs")?.mode);if(m)R.dataset.mode=m}
mq.addEventListener("change",()=>{label();soft()});label();
let wd=innerWidth;addEventListener("resize",()=>{if(innerWidth!==wd){wd=innerWidth;soft()}});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)soft();if(sess)sync()});
document.fonts?.ready.then(()=>soft());
boot();
