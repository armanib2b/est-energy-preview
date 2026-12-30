// Where answers are delivered.
const SEND_TO=['armanib2b','proton.me'].join('@');
const f=document.getElementById('f'),S=[...f.querySelectorAll('.step')],B=f.querySelectorAll('.prog i'),nx=document.getElementById('nx'),bk=document.getElementById('bk'),msg=document.getElementById('msg'),done=document.getElementById('done'),K='est-goals-2';let n=0;
const els=()=>[...f.elements].filter(e=>e.name&&e.name!=='_honey');
function data(){const o={};els().forEach(e=>{if(e.type==='radio'||e.type==='checkbox'){if(e.checked)o[e.name]=o[e.name]?o[e.name]+', '+e.value:e.value}else if(e.value.trim())o[e.name]=e.value.trim()});return o}
function save(){try{localStorage[K]=JSON.stringify(els().map(e=>/radio|checkbox/.test(e.type)?e.checked:e.value))}catch(e){}}
try{JSON.parse(localStorage[K]||'[]').forEach((v,i)=>{const e=els()[i];if(e)typeof v==='boolean'?e.checked=v:e.value=v})}catch(e){}
f.addEventListener('input',save);f.addEventListener('change',save);f.onsubmit=e=>e.preventDefault();
const text=()=>'J’s answers for Armani\n\n'+Object.entries(data()).map(([k,v])=>k+':\n'+v).join('\n\n');
async function copy(b){try{await navigator.clipboard.writeText(text());b.textContent='Copied'}catch(e){b.textContent='Copy didn’t work'}}
document.querySelector('[data-copy]').onclick=e=>copy(e.target);
function show(m){S.forEach((s,i)=>s.classList.toggle('on',i===n));B.forEach((b,i)=>b.classList.toggle('on',i<=n));document.getElementById('where').textContent=`Part ${n+1} of 4. Your answers save on this device as you go.`;bk.hidden=!n;nx.textContent=n===3?'Send to Armani':'Next';msg.innerHTML='';if(m){scrollTo(0,0);S[n].querySelector('h1').focus({preventScroll:true})}}
bk.onclick=()=>{n--;show(1)};
function failed(){msg.innerHTML='<div class="msg">That didn’t go through. Your answers are still saved. Try again, or text them to Armani.</div><div class="nav" style="margin-top:18px"><button type="button" class="btn k" id="tx">Text my answers</button><button type="button" class="bk" id="cp">Copy my answers</button></div>';
 document.getElementById('tx').onclick=()=>{navigator.share?navigator.share({text:text()}).catch(()=>{}):location.href='sms:?&body='+encodeURIComponent(text())};document.getElementById('cp').onclick=e=>copy(e.target)}
nx.onclick=async()=>{if(n<3){n++;return show(1)}
 const d=data(),em=f.elements.email;if(em.value&&!em.checkValidity()){msg.innerHTML='<div class="msg">Check your email address, then send again.</div>';em.focus();return}
 if(!Object.keys(d).some(k=>k!=='email')){msg.innerHTML='<div class="msg">Answer at least one question first.</div>';return}
 if(f.elements._honey.value)return;
 nx.disabled=true;nx.textContent='Sending';msg.innerHTML='';
 const p={...d,_subject:'J answered your Accelerator questions',_template:'box',_captcha:'false'};
 if(d.email)p._autoresponse='Thank you, cuz! Your answers came through. I’ll read them before we talk, and then we get to work. Text me your new name, logo and colors when they’re ready. Love you, Armani. Your plan: https://armanib2b.github.io/est-energy-preview/';
 try{const c=new AbortController(),t=setTimeout(()=>c.abort(),20000);const r=await fetch('https://formsubmit.co/ajax/'+SEND_TO,{method:'POST',signal:c.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(p)});clearTimeout(t);const j=await r.json();
  if(!r.ok||String(j.success)!=='true')throw 0;f.hidden=true;done.hidden=false;scrollTo(0,0);done.querySelector('h1').focus({preventScroll:true})}
 catch(e){failed()}finally{nx.disabled=false;nx.textContent='Send to Armani'}};
show();
