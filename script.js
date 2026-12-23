// YOUNGLEZAK® — PS2-era archive. Replace placeholder content with your own.
const BEATS = [
  {year:2026,title:"PLACEHOLDER BEAT 01",type:"UNRELEASED",audio:"",tags:"glitch / experimental"},
  {year:2026,title:"PLACEHOLDER BEAT 02",type:"BEAT ARCHIVE",audio:"",tags:"textures"},
  {year:2025,title:"PLACEHOLDER BEAT 01",type:"BEAT ARCHIVE",audio:"",tags:"experimental"},
  {year:2024,title:"EARLY ARCHIVE 01",type:"EARLY ARCHIVE",audio:"",tags:"first era"}
];
const PRODUCTIONS = [
  {title:"TRACK TITLE",artist:"ARTIST NAME",year:"2026",role:"PRODUCER",streaming:"",genius:""},
  {title:"TRACK TITLE",artist:"ARTIST NAME",year:"2025",role:"CO-PRODUCER",streaming:"",genius:""}
];
const years=[2026,2025,2024];
let activeYear=2026;
const yearSelect=document.querySelector("#year-select");
const beatList=document.querySelector("#beat-list");
const search=document.querySelector("#beat-search");
function safe(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderYears(){
  document.querySelectorAll(".year-button").forEach(btn=>{
    const year=Number(btn.dataset.year);
    btn.classList.toggle("active",year===activeYear);
    const count=BEATS.filter(b=>b.year===year).length;
    btn.querySelector("span").textContent=`${count} FILE${count===1?"":"S"} / OPEN ↗`;
  });
}
function renderBeats(){
  document.querySelector("#archive-label").textContent=`/BEATS/${activeYear}`;
  const q=search.value.trim().toLowerCase();
  const items=BEATS.filter(b=>b.year===activeYear&&`${b.title} ${b.type} ${b.tags||""}`.toLowerCase().includes(q));
  beatList.innerHTML="";
  if(!items.length){beatList.innerHTML='<div class="empty">NO FILES FOUND — ADD BEATS TO SCRIPT.JS</div>';return;}
  items.forEach((b,i)=>{
    const row=document.createElement("article");row.className="beat-row";
    const audio=b.audio?`<audio controls preload="none" src="${safe(b.audio)}">Audio playback is not supported.</audio><a href="${safe(b.audio)}" download>DOWNLOAD FILE ↧</a>`:"";
    row.innerHTML=`<div class="track-num">${String(i+1).padStart(2,"0")}</div><div><div class="track-title">${safe(b.title)}</div><div class="track-meta">${safe(b.type||"BEAT")} / ${safe(b.tags||"")}</div>${audio||'<div class="track-meta">AUDIO FILE NOT ADDED YET</div>'}</div>`;
    beatList.appendChild(row);
  });
}
function renderProductions(){
  const target=document.querySelector("#production-list");target.innerHTML="";
  PRODUCTIONS.forEach(p=>{
    const links=[];
    links.push(p.streaming?`<a href="${safe(p.streaming)}" target="_blank" rel="noopener noreferrer">STREAMING ↗</a>`:'<span>STREAMING —</span>');
    links.push(p.genius?`<a href="${safe(p.genius)}" target="_blank" rel="noopener noreferrer">GENIUS ↗</a>`:'<span>GENIUS —</span>');
    const row=document.createElement("article");row.className="production-row";
    row.innerHTML=`<div><h3>${safe(p.title)}</h3><p>${safe(p.artist)} / ${safe(p.year)} / ${safe(p.role||"PRODUCER")}</p></div><div class="production-links">${links.join("")}</div>`;
    target.appendChild(row);
  });
}
yearSelect.addEventListener("click",e=>{const btn=e.target.closest("[data-year]");if(!btn)return;activeYear=Number(btn.dataset.year);renderYears();renderBeats();});
search.addEventListener("input",renderBeats);
document.querySelectorAll("[data-placeholder]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();alert("Edit this link in index.html and add your real profile URL.");}));
const dateFormatter=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Warsaw",day:"2-digit",month:"2-digit",year:"numeric"});
const timeFormatter=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Warsaw",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});
const zoneLabel=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Warsaw",timeZoneName:"short"}).formatToParts(new Date()).find(p=>p.type==="timeZoneName")?.value||"Europe/Warsaw";
function updateClocks(){
  const now=new Date();
  document.querySelector("#local-date").textContent=dateFormatter.format(now);
  document.querySelector("#local-time").textContent=timeFormatter.format(now);
  document.querySelector("#local-zone").textContent=`WARSAW / ${zoneLabel} / LIVE SYSTEM CLOCK`;
  document.querySelector("#footer-year").textContent=new Intl.DateTimeFormat("en",{year:"numeric",timeZone:"Europe/Warsaw"}).format(now);
  document.querySelectorAll("[data-clock]").forEach(el=>{
    el.textContent=new Intl.DateTimeFormat("en-GB",{timeZone:el.dataset.clock,hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}).format(now);
  });
  document.querySelectorAll("[data-date]").forEach(el=>{
    el.textContent=new Intl.DateTimeFormat("en-GB",{timeZone:el.dataset.date,day:"2-digit",month:"2-digit",year:"numeric"}).format(now);
  });
}
renderYears();renderBeats();renderProductions();updateClocks();setInterval(updateClocks,1000);
