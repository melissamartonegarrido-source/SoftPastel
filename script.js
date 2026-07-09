
const titles = {
  "countdown":"Countdown",
  "quote":"Quote of the Day",
  "writing-prompt":"Writing Prompt",
  "brain-teaser":"Brain Teaser",
  "literary-device":"Literary Device",
  "grammar-tip":"Grammar Tip",
  "quick-links":"Quick Links",
  "bell-schedule":"Bell Schedule",
  "announcement-box":"Announcements",
  "staff-shoutout":"Staff Shout-Out"
};

function type(){
  const p = window.location.pathname.toLowerCase();
  for (const k of Object.keys(titles)){ if(p.includes("/"+k)) return k; }
  return "countdown";
}
function dayNum(){
  const start = new Date("2025-01-01T00:00:00");
  const today = new Date(); today.setHours(0,0,0,0);
  return Math.floor((today-start)/86400000);
}
function pick(arr){
  const i=Math.abs(dayNum())%arr.length;
  return {item:arr[i], number:i+1};
}
function dateText(){
  return new Date().toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"});
}
function resize(){
  const w=document.querySelector(".widget");
  if(!w) return;
  const h=w.offsetHeight;
  document.documentElement.style.height=h+"px";
  document.body.style.height=h+"px";
}
async function loadJSON(path){
  const res = await fetch(path);
  if(!res.ok) throw new Error("Could not load "+path);
  return await res.json();
}
function daysUntil(dateString){
  const today=new Date(); today.setHours(0,0,0,0);
  const target=new Date(dateString+"T00:00:00");
  return Math.ceil((target-today)/86400000);
}

async function render(){
  const t=type();
  document.getElementById("title").textContent=titles[t];
  document.getElementById("date").textContent=dateText();
  try{
    let html="";
    if(t==="countdown"){
      const data=await loadJSON("../data/countdown.json");
      const d=daysUntil(data.targetDate);
      html=`<div class="label">${data.eventName}</div>
            <div class="big-number">${d}</div>
            <p class="secondary-text">${d===1?"day":"days"} remaining</p>`;
    }
    if(t==="quote"){
      const p=pick(await loadJSON("../data/quotes.json"));
      html=`<div class="label">Quote #${p.number}</div>
            <p class="main-text">“${p.item.quote}”</p>
            <p class="secondary-text">— ${p.item.author}</p>`;
    }
    if(t==="writing-prompt"){
      const p=pick(await loadJSON("../data/writing-prompts.json"));
      html=`<div class="label">Prompt #${p.number}</div><p class="main-text">${p.item.prompt}</p>`;
    }
    if(t==="brain-teaser"){
      const p=pick(await loadJSON("../data/brain-teasers.json"));
      html=`<div class="label">Brain Teaser #${p.number}</div>
            <p class="main-text">${p.item.question}</p>
            <details><summary class="secondary-text">Show answer</summary><p class="secondary-text answer">${p.item.answer}</p></details>`;
    }
    if(t==="literary-device"){
      const p=pick(await loadJSON("../data/literary-devices.json"));
      html=`<div class="label">Device #${p.number}</div>
            <p class="main-text"><strong>${p.item.term}</strong></p>
            <p class="secondary-text">${p.item.definition}</p>
            <p class="secondary-text"><strong>Example:</strong> ${p.item.example}</p>`;
    }
    if(t==="grammar-tip"){
      const p=pick(await loadJSON("../data/grammar-tips.json"));
      html=`<div class="label">Tip #${p.number}</div>
            <p class="main-text">${p.item.tip}</p>
            <p class="secondary-text">${p.item.example}</p>`;
    }
    if(t==="quick-links"){
      const data=await loadJSON("../data/quick-links.json");
      html=`<div class="grid">`+data.map(x=>`<div class="link-card"><a href="${x.url}" target="_blank">${x.label}</a></div>`).join("")+`</div>`;
    }
    if(t==="bell-schedule"){
      const data=await loadJSON("../data/bell-schedule.json");
      html=data.map(x=>`<div class="list-item"><strong>${x.time}</strong> — ${x.label}</div>`).join("");
    }
    if(t==="announcement-box"){
      const data=await loadJSON("../data/announcements.json");
      html=data.map(x=>`<div class="list-item"><strong>${x.title}</strong><br><span class="secondary-text">${x.message}</span></div>`).join("");
    }
    if(t==="staff-shoutout"){
      const p=pick(await loadJSON("../data/staff-shoutouts.json"));
      html=`<div class="label">Shout-Out #${p.number}</div>
            <p class="main-text">${p.item.name}</p>
            <p class="secondary-text">${p.item.message}</p>`;
    }
    document.getElementById("content").innerHTML=html;
  }catch(e){
    document.getElementById("content").innerHTML=`<p class="main-text">This widget could not load. Check that the data files were uploaded correctly.</p>`;
  }
  resize(); setTimeout(resize,300); window.addEventListener("resize",resize);
}
render();
