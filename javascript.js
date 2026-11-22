const SONGS=[
{id:1,title:"Naatu Naatu",artist:"Rahul Sipligunj & Kaala Bhairava",album:"RRR",lang:"Telugu",dur:"3:40",seed:"t1"},{id:2,title:"Srivalli",artist:"Sid Sriram",album:"Pushpa",lang:"Telugu",dur:"4:10",seed:"t2"},{id:3,title:"Saami Saami",artist:"Mounika Yadav",album:"Pushpa",lang:"Telugu",dur:"3:55",seed:"t3"},{id:4,title:"Buttabomma",artist:"Armaan Malik",album:"Ala Vaikunthapurramuloo",lang:"Telugu",dur:"4:22",seed:"t4"},{id:5,title:"Ramuloo Ramulaa",artist:"Anurag Kulkarni",album:"Ala Vaikunthapurramuloo",lang:"Telugu",dur:"3:50",seed:"t5"},{id:6,title:"Oo Antava",artist:"Indravathi Chauhan",album:"Pushpa",lang:"Telugu",dur:"3:30",seed:"t6"},
{id:7,title:"Enjoy Enjaami",artist:"Dhee ft. Arivu",album:"Single",lang:"Tamil",dur:"4:05",seed:"tm1"},{id:8,title:"Arabic Kuthu",artist:"Anirudh Ravichander",album:"Beast",lang:"Tamil",dur:"3:48",seed:"tm2"},{id:9,title:"Kannazhaga",artist:"Dhanush & Shruti Haasan",album:"3",lang:"Tamil",dur:"5:12",seed:"tm3"},{id:10,title:"Rowdy Baby",artist:"Dhanush & Dhee",album:"Maari 2",lang:"Tamil",dur:"3:33",seed:"tm4"},{id:11,title:"Vaathi Coming",artist:"Anirudh Ravichander",album:"Master",lang:"Tamil",dur:"3:55",seed:"tm5"},{id:12,title:"Kaavaalaa",artist:"Shilpa Rao & Anirudh",album:"Jailer",lang:"Tamil",dur:"4:18",seed:"tm6"},
{id:13,title:"Kesariya",artist:"Arijit Singh",album:"Brahmastra",lang:"Hindi",dur:"4:28",seed:"h1"},{id:14,title:"Tum Hi Ho",artist:"Arijit Singh",album:"Aashiqui 2",lang:"Hindi",dur:"4:37",seed:"h2"},{id:15,title:"Raataan Lambiyan",artist:"Jubin Nautiyal & Asees Kaur",album:"Shershaah",lang:"Hindi",dur:"3:55",seed:"h3"},{id:16,title:"Apna Bana Le",artist:"Arijit Singh",album:"Bhediya",lang:"Hindi",dur:"4:50",seed:"h4"},{id:17,title:"Ghungroo",artist:"Arijit Singh & Shilpa Rao",album:"War",lang:"Hindi",dur:"5:05",seed:"h5"},{id:18,title:"Dil Chahta Hai",artist:"Shankar-Ehsaan-Loy",album:"Dil Chahta Hai",lang:"Hindi",dur:"4:15",seed:"h6"},
{id:19,title:"Blinding Lights",artist:"The Weeknd",album:"After Hours",lang:"English",dur:"3:20",seed:"e1"},{id:20,title:"Shape of You",artist:"Ed Sheeran",album:"Divide",lang:"English",dur:"3:54",seed:"e2"},{id:21,title:"Stay",artist:"The Kid LAROI & Justin Bieber",album:"F*CK LOVE 3",lang:"English",dur:"2:21",seed:"e3"},{id:22,title:"As It Was",artist:"Harry Styles",album:"Harry's House",lang:"English",dur:"2:37",seed:"e4"},{id:23,title:"Anti-Hero",artist:"Taylor Swift",album:"Midnights",lang:"English",dur:"3:21",seed:"e5"},{id:24,title:"Levitating",artist:"Dua Lipa",album:"Future Nostalgia",lang:"English",dur:"3:24",seed:"e6"},
{id:25,title:"Jimikki Kammal",artist:"Vineeth Sreenivasan",album:"Velipadinte Pusthakam",lang:"Malayalam",dur:"3:45",seed:"ml1"},{id:26,title:"Malare",artist:"Vijay Yesudas",album:"Premam",lang:"Malayalam",dur:"4:30",seed:"ml2"},{id:27,title:"Poomaram",artist:"Kalidas Jayaram",album:"Poomaram",lang:"Malayalam",dur:"4:05",seed:"ml3"},{id:28,title:"Kidu Padam",artist:"Shaan Rahman",album:"Single",lang:"Malayalam",dur:"3:10",seed:"ml4"},
{id:29,title:"Yoyo",artist:"Vijay Prakash",album:"KGF Chapter 1",lang:"Kannada",dur:"3:22",seed:"kn1"},{id:30,title:"Salaga Salaga",artist:"Ravi Basrur",album:"KGF Chapter 2",lang:"Kannada",dur:"4:00",seed:"kn2"},{id:31,title:"Toofan",artist:"Ravi Basrur",album:"KGF Chapter 2",lang:"Kannada",dur:"3:48",seed:"kn3"},{id:32,title:"Huttidare Kannada Nadu",artist:"Rajkumar",album:"Classic Hits",lang:"Kannada",dur:"5:15",seed:"kn4"}];
const ALBUMS=[{id:"a1",name:"RRR",artist:"M.M. Keeravani",lang:"Telugu",seed:"t1",sids:[1]},{id:"a2",name:"Pushpa",artist:"Devi Sri Prasad",lang:"Telugu",seed:"t2",sids:[2,3,6]},{id:"a3",name:"Ala Vaikunthapurramuloo",artist:"Thaman S",lang:"Telugu",seed:"t4",sids:[4,5]},{id:"a4",name:"Beast",artist:"Anirudh Ravichander",lang:"Tamil",seed:"tm2",sids:[8]},{id:"a5",name:"Master",artist:"Anirudh Ravichander",lang:"Tamil",seed:"tm5",sids:[11]},{id:"a6",name:"Jailer",artist:"Anirudh Ravichander",lang:"Tamil",seed:"tm6",sids:[12]},{id:"a7",name:"Maari 2",artist:"Yuvan Shankar Raja",lang:"Tamil",seed:"tm4",sids:[10]},{id:"a8",name:"Brahmastra",artist:"Pritam",lang:"Hindi",seed:"h1",sids:[13]},{id:"a9",name:"Shershaah",artist:"Various Artists",lang:"Hindi",seed:"h3",sids:[15]},{id:"a10",name:"Aashiqui 2",artist:"Mithoon",lang:"Hindi",seed:"h2",sids:[14]},{id:"a11",name:"After Hours",artist:"The Weeknd",lang:"English",seed:"e1",sids:[19]},{id:"a12",name:"Midnights",artist:"Taylor Swift",lang:"English",seed:"e5",sids:[23]},{id:"a13",name:"Premam",artist:"Rajesh Murugesan",lang:"Malayalam",seed:"ml2",sids:[26]},{id:"a14",name:"Velipadinte Pusthakam",artist:"Shaan Rahman",lang:"Malayalam",seed:"ml1",sids:[25]},{id:"a15",name:"KGF Chapter 2",artist:"Ravi Basrur",lang:"Kannada",seed:"kn2",sids:[30,31]},{id:"a16",name:"Classic Hits",artist:"Rajkumar",lang:"Kannada",seed:"kn4",sids:[32]}];
const representedTracks = new Set(ALBUMS.flatMap(album => album.sids));
const albumsByTitle = new Map(ALBUMS.map(album => [album.lang + ":" + album.name, album]));
for (const song of SONGS) {
  if (representedTracks.has(song.id)) continue;
  const key = song.lang + ":" + song.album;
  let album = albumsByTitle.get(key);
  if (!album) {
    album = { id: "catalog-" + song.id, name: song.album, artist: song.artist,
      lang: song.lang, seed: song.seed, sids: [] };
    albumsByTitle.set(key, album);
    ALBUMS.push(album);
  }
  album.sids.push(song.id);
}
const GENRES=[{name:"Telugu",color:"linear-gradient(135deg,#d97706,#ef4444)",icon:"fa-music"},{name:"Tamil",color:"linear-gradient(135deg,#db2777,#7c3aed)",icon:"fa-drum"},{name:"Hindi",color:"linear-gradient(135deg,#6d28d9,#a855f7)",icon:"fa-microphone"},{name:"English",color:"linear-gradient(135deg,#0284c7,#7c3aed)",icon:"fa-headphones"},{name:"Malayalam",color:"linear-gradient(135deg,#059669,#0891b2)",icon:"fa-guitar"},{name:"Kannada",color:"linear-gradient(135deg,#ea580c,#f59e0b)",icon:"fa-star"}];
const LANGCOLORS={Telugu:"#f59e0b",Tamil:"#ec4899",Hindi:"#a855f7",English:"#0ea5e9",Malayalam:"#10b981",Kannada:"#f97316"};
let favs=new Set(),myPlaylist=[],recent=[],stats={},curId=null,playing=false,prog=0,queue=[],qi=0,heroSong=null,sotdSong=null,prevSec="home",timer=null,shuffle=false,repeat=false,muted=false,volume=.7,volumeBeforeMute=.7;
const $=id=>document.getElementById(id),byId=id=>SONGS.find(s=>s.id===id),cur=()=>byId(curId);const STORAGE={favs:"melodify-favourites-v2",playlist:"melodify-playlist-v2",recent:"melodify-recent-v2",stats:"melodify-stats-v2",volume:"melodify-volume-v2",lastVolume:"melodify-last-volume-v2"};
function esc(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}
function coverData(label,lang){const p={Telugu:["#f59e0b","#7c2d12"],Tamil:["#ec4899","#581c87"],Hindi:["#a855f7","#312e81"],English:["#0ea5e9","#172554"],Malayalam:["#10b981","#064e3b"],Kannada:["#f97316","#7c2d12"]}[lang]||["#8b5cf6","#18181b"];const initials=label.split(/\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase();const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${p[0]}"/><stop offset="1" stop-color="${p[1]}"/></linearGradient></defs><rect width="600" height="600" fill="url(#g)"/><circle cx="480" cy="100" r="180" fill="white" opacity=".1"/><path d="M-50 470 Q160 280 350 430 T680 280" fill="none" stroke="white" stroke-opacity=".12" stroke-width="60"/><text x="48" y="475" fill="white" font-family="Arial" font-size="145" font-weight="800">${initials}</text><text x="52" y="535" fill="white" opacity=".7" font-family="Arial" font-size="22" font-weight="700" letter-spacing="5">${lang.toUpperCase()}</text><circle cx="500" cy="500" r="45" fill="black" opacity=".25"/><path d="M489 472v48c-8-5-21-2-27 7-7 10 0 22 12 22 13 0 23-9 23-21v-34l27-7v29c-8-5-21-2-27 7-7 10 0 22 12 22 13 0 23-9 23-21v-47z" fill="white" opacity=".86"/></svg>`;return"data:image/svg+xml;charset=UTF-8,"+encodeURIComponent(svg)}
const img=(seed)=>{const s=SONGS.find(x=>x.seed===seed)||SONGS[0];return coverData(s.album,s.lang)};const albumImg=a=>coverData(a.name,a.lang);
function save() {
  try {
    localStorage.setItem(STORAGE.favs, JSON.stringify([...favs]));
    localStorage.setItem(STORAGE.playlist, JSON.stringify(myPlaylist.map(song => song.id)));
    localStorage.setItem(STORAGE.recent, JSON.stringify(recent));
    localStorage.setItem(STORAGE.stats, JSON.stringify(stats));
    localStorage.setItem(STORAGE.volume, String(volume));
    localStorage.setItem(STORAGE.lastVolume, String(volumeBeforeMute));
  } catch {
    // Keep the current session usable when storage is denied or full.
  }
}
function readSaved(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

function readSavedTracks(key) {
  const ids = readSaved(key, []);
  return Array.isArray(ids) ? ids.filter(id => byId(id)) : [];
}

function restore() {
  favs = new Set(readSavedTracks(STORAGE.favs));
  myPlaylist = readSavedTracks(STORAGE.playlist).map(byId);
  recent = readSavedTracks(STORAGE.recent).slice(0, 8);

  const savedStats = readSaved(STORAGE.stats, {});
  stats = {};
  for (const { name } of GENRES) {
    const count = savedStats?.[name];
    if (Number.isSafeInteger(count) && count >= 0) stats[name] = count;
  }

  const savedVolume = readSaved(STORAGE.volume, 0.7);
  volume = Number.isFinite(savedVolume) ? Math.max(0, Math.min(1, savedVolume)) : 0.7;
  muted = volume === 0;
  const savedLastVolume = readSaved(STORAGE.lastVolume, 0.7);
  volumeBeforeMute = muted
    ? (Number.isFinite(savedLastVolume) && savedLastVolume > 0 ? Math.min(1, savedLastVolume) : 0.7)
    : volume;
}
document.addEventListener("DOMContentLoaded",()=>{restore();syncVolumeControls();document.querySelectorAll(".ni").forEach(n=>n.addEventListener("click",()=>goSec(n.dataset.sec)));renderGrid("trendGrid",ALBUMS.slice(0,8));renderGrid("moreGrid",ALBUMS.slice(8));renderGenres();renderChips();renderSotd();refreshHero();renderPlaylist();renderFavs();renderRecent();renderStats();updateCounts();document.addEventListener("keydown",handleKeys);$("volumeRange").addEventListener("input",e=>{volume=Number(e.target.value)/100;muted=volume===0;if(!muted)volumeBeforeMute=volume;save();syncVolumeControls()})});
function goSec(sec){prevSec=document.querySelector(".sec.active")?.id||"home";document.querySelectorAll(".sec").forEach(s=>s.classList.remove("active"));$(sec).classList.add("active");document.querySelectorAll(".ni").forEach(n=>n.classList.toggle("active",n.dataset.sec===sec));$("mainEl").scrollTop=0;if(sec==="favourites")renderFavs();if(sec==="playlist")renderPlaylist();if(innerWidth<=800)$("sidebar").classList.remove("open")}function goBack(){goSec(prevSec==="albumDetail"?"home":prevSec)}function toggleSidebar(){$("sidebar").classList.toggle("open")}
function refreshHero(){let p;do{p=SONGS[Math.floor(Math.random()*SONGS.length)]}while(heroSong&&p.id===heroSong.id);heroSong=p;const a=ALBUMS.find(x=>x.sids.includes(p.id));$("heroTag").textContent=`FEATURED · ${p.lang}`;$("heroTitle").textContent=p.title;$("heroSub").textContent=`${p.artist}  •  ${a?.name||p.album}`;$("heroImg").src=coverData(p.album,p.lang);$("heroBg").style.background=`radial-gradient(circle at 78% 45%,${LANGCOLORS[p.lang]}55,transparent 34%),linear-gradient(120deg,#171024,#0e0c14 62%)`}function playHero(){if(heroSong)loadPlay(heroSong.id,SONGS.map(s=>s.id))}
function renderChips(){const l=["All",...GENRES.map(g=>g.name)];$("chipsEl").innerHTML=l.map((x,i)=>`<button class="chip${i===0?" on":""}" onclick="chipFilter('${x}',this)">${x}</button>`).join("")}function chipFilter(lang,el){document.querySelectorAll(".chip").forEach(c=>c.classList.remove("on"));el.classList.add("on");const a=lang==="All"?ALBUMS:ALBUMS.filter(x=>x.lang===lang);renderGrid("trendGrid",a.slice(0,8));renderGrid("moreGrid",a.slice(8));$("trendH").textContent=lang==="All"?"Featured albums":`${lang} albums`;$("moreH").textContent=lang==="All"?"More albums":`More ${lang}`}function renderSotd(){sotdSong=SONGS[Math.floor(Math.random()*SONGS.length)];const a=ALBUMS.find(x=>x.sids.includes(sotdSong.id));$("sotdEl").innerHTML=`<img src="${coverData(sotdSong.album,sotdSong.lang)}" alt=""><div class="sotd-info"><div class="sotd-badge">Song of the day · ${sotdSong.lang}</div><div class="sotd-title">${esc(sotdSong.title)}</div><div class="sotd-sub">${esc(sotdSong.artist)} · ${esc(a?.name||sotdSong.album)}</div></div><div class="sotd-play"><i class="fa-solid fa-play"></i></div>`;$("sotdEl").onclick=()=>loadPlay(sotdSong.id,SONGS.map(s=>s.id))}
function renderRecent(){if(!recent.length){$("recentBlock").style.display="none";return}$("recentBlock").style.display="block";const seen=new Set(),a=[];recent.forEach(id=>{const x=ALBUMS.find(y=>y.sids.includes(id));if(x&&!seen.has(x.id)){seen.add(x.id);a.push(x)}});renderGrid("recentGrid",a)}function renderStats(){if(!Object.keys(stats).length){$("statsBlock").style.display="none";return}$("statsBlock").style.display="block";const max=Math.max(...Object.values(stats),1);$("statsGrid").innerHTML=Object.entries(stats).sort((a,b)=>b[1]-a[1]).map(([l,n])=>`<div class="statcard"><div class="statlang">${esc(l)}</div><div class="statnum">${n}<span> plays</span></div><div class="statbar"><div class="statfill" style="width:${n/max*100}%;background:${LANGCOLORS[l]||"var(--accent-2)"}"></div></div></div>`).join("")}
function activateCard(event) {
  if (event.key === "Enter" || event.code === "Space") {
    event.preventDefault();
    if (!event.repeat) event.currentTarget.click();
  }
}
function renderGrid(cid,albums){const e=$(cid);if(!e)return;e.innerHTML=albums.length?albums.map(a=>`<article class="acard" tabindex="0" role="button" onkeydown="activateCard(event)" onclick="openAlbum('${a.id}')"><div class="aiwrap"><img src="${albumImg(a)}" alt="${esc(a.name)}" loading="lazy"><div class="hplay"><div class="pcircle"><i class="fa-solid fa-play"></i></div></div><span class="lbadge">${esc(a.lang)}</span></div><div class="aname">${esc(a.name)}</div><div class="aartist">${esc(a.artist)}</div></article>`).join(""):`<p class="empty" style="grid-column:1/-1">No albums found.</p>`}
function openAlbum(aid){prevSec=document.querySelector(".sec.active")?.id||"home";const a=ALBUMS.find(x=>x.id===aid);if(!a)return;const songs=a.sids.map(byId).filter(Boolean);$("adImg").src=albumImg(a);$("adName").textContent=a.name;$("adArtist").textContent=a.artist;$("adLang").textContent=a.lang.toUpperCase();$("adCount").textContent=`${songs.length} ${songs.length===1?"song":"songs"}`;$("adPlayBtn").onclick=()=>loadPlay(songs[0].id,songs.map(s=>s.id));$("adAddBtn").onclick=()=>songs.forEach(s=>addToPlaylist(null,s.id,true));$("adList").innerHTML=songs.map((s,i)=>rowHTML(s,i,songs.map(x=>x.id))).join("");goSec("albumDetail")}
function rowHTML(s,i,qids,inPlaylist=false){const liked=favs.has(s.id),inPl=myPlaylist.some(x=>x.id===s.id),q=encodeURIComponent(JSON.stringify(qids));const action=inPlaylist?`<button class="hbtn remove-btn" onclick="removeFromPlaylist(event,${s.id})"><i class="fa-solid fa-trash"></i></button>`:`<button class="hbtn add-btn${inPl?" in-pl":""}" onclick="addToPlaylist(event,${s.id})"><i class="fa-solid fa-${inPl?"check":"plus"}"></i></button>`;return`<div class="srow${curId===s.id&&playing?" playing":""}" id="sr${s.id}" onclick="rowClick(${s.id},'${q}')"><div class="snum">${i+1}</div><div class="spicon"><i class="fa-solid fa-volume-high fa-beat"></i></div><div class="sinfo"><img src="${coverData(s.album,s.lang)}" alt=""><div><div class="stitle">${esc(s.title)}</div><div class="smeta">${esc(s.lang)}</div></div></div><div class="sart">${esc(s.artist)}</div><div class="sdur">${s.dur}</div><div class="row-actions"><button class="hbtn${liked?" liked":""}" onclick="toggleFav(event,${s.id})"><i class="fa-${liked?"solid":"regular"} fa-heart"></i></button>${action}</div></div>`}
function rowClick(id,q){const x=JSON.parse(decodeURIComponent(q));if(curId===id&&playing)pausePlay();else if(curId===id)startPlay();else loadPlay(id,x)}
function renderGenres(){$("genreEl").innerHTML=GENRES.map(g=>`<div class="gc" tabindex="0" role="button" onkeydown="activateCard(event)" style="background:${g.color}" onclick="langSearch('${g.name}')"><i class="fa-solid ${g.icon}"></i>${g.name}</div>`).join("")}function langSearch(l){goSec("search");$("searchQ").value=l;doSearch();$("searchQ").focus()}function doSearch() {
  const query = $("searchQ").value.toLowerCase().trim();
  $("clearSearch").classList.toggle("show", Boolean(query));
  $("srH").style.display = query ? "flex" : "none";
  if (!query) {
    $("srGrid").innerHTML = "";
    return;
  }
  const matches = value => value.toLowerCase().includes(query);
  const albums = ALBUMS.filter(album =>
    [album.name, album.artist, album.lang].some(matches)
    || album.sids.map(byId).filter(Boolean).some(song => [song.title, song.artist].some(matches))
  );
  $("resultCount").textContent = albums.length + (albums.length === 1 ? " album" : " albums");
  renderGrid("srGrid", albums);
}
function clearSearch(){$("searchQ").value="";doSearch();$("searchQ").focus()}
function addToPlaylist(e,id,silent=false){if(e?.stopPropagation)e.stopPropagation();if(myPlaylist.some(s=>s.id===id)){if(!silent)toast("Already in your playlist");return}const s=byId(id);if(!s)return;myPlaylist.push(s);save();renderPlaylist();updateCounts();if(!silent)toast("Added to My Playlist")}function addCurrentToPlaylist(){if(curId)addToPlaylist(null,curId);else toast("Choose a song first")}function removeFromPlaylist(e,id){e.stopPropagation();myPlaylist=myPlaylist.filter(s=>s.id!==id);save();renderPlaylist();updateCounts();toast("Removed from playlist")}function clearPlaylist(){if(!myPlaylist.length){toast("Playlist is already empty");return}myPlaylist=[];save();renderPlaylist();updateCounts();toast("Playlist cleared")}function renderPlaylist(){$("plCnt").textContent=`${myPlaylist.length} ${myPlaylist.length===1?"song":"songs"}`;$("plList").innerHTML=myPlaylist.length?myPlaylist.map((s,i)=>rowHTML(s,i,myPlaylist.map(x=>x.id),true)).join(""):`<p class="empty">Your playlist is empty. Add songs from any album.</p>`;$('playlistArt').style.background=myPlaylist.length?`linear-gradient(135deg,${LANGCOLORS[myPlaylist[0].lang]},#17111f)`:`linear-gradient(135deg,#0ea5e9,#8b5cf6)`}function playAll(){if(!myPlaylist.length){toast("Playlist is empty");return}loadPlay(myPlaylist[0].id,myPlaylist.map(s=>s.id))}function renderFavs(){const f=SONGS.filter(s=>favs.has(s.id));$("favCnt").textContent=`${f.length} ${f.length===1?"song":"songs"}`;$("favList").innerHTML=f.length?f.map((s,i)=>rowHTML(s,i,f.map(x=>x.id))).join(""):`<p class="empty">No liked songs yet. Tap the heart on any track.</p>`}function playFavs(){const ids=SONGS.filter(s=>favs.has(s.id)).map(s=>s.id);if(!ids.length){toast("No liked songs yet");return}loadPlay(ids[0],ids)}
function toggleFav(e,id){if(e?.stopPropagation)e.stopPropagation();favs.has(id)?favs.delete(id):favs.add(id);save();refreshRows();renderFavs();updateCounts();updatePheart();toast(favs.has(id)?"Added to Liked Songs":"Removed from Liked Songs")}function toggleCurFav(e){if(e?.stopPropagation)e.stopPropagation();if(curId)toggleFav(null,curId)}function updatePheart(){const l=curId&&favs.has(curId);$("pheart").className="hbtn"+(l?" liked":"");$("pheart").innerHTML=`<i class="fa-${l?"solid":"regular"} fa-heart"></i>`;$("npHeart").innerHTML=`<i class="fa-${l?"solid":"regular"} fa-heart"></i> ${l?"Liked":"Like"}`}function refreshRows(){document.querySelectorAll(".srow").forEach(r=>{const id=Number(r.id.replace("sr","")),b=r.querySelector(".row-actions .hbtn");if(b){const l=favs.has(id);b.className="hbtn"+(l?" liked":"");b.innerHTML=`<i class="fa-${l?"solid":"regular"} fa-heart"></i>`}})}function updateCounts(){$("favNavCount").textContent=favs.size||"";$("plNavCount").textContent=myPlaylist.length||""}
function addRecent(id){recent=[id,...recent.filter(x=>x!==id)].slice(0,8);save();renderRecent()}function addStats(s){stats[s.lang]=(stats[s.lang]||0)+1;save();renderStats()}
function loadPlay(id,q){if(!byId(id))return;queue=(q?.length?q:[id]).slice();qi=Math.max(0,queue.indexOf(id));loadTrack(id);startPlay()}function loadTrack(id){clearInterval(timer);curId=id;prog=0;const s=cur();if(!s)return;const c=coverData(s.album,s.lang);$("ptitle").textContent=s.title;$("partist").textContent=s.artist;$("pcover").src=c;$("ctime").textContent="0:00";$("ttime").textContent=s.dur;$("progFill").style.width="0%";$("npCover").src=c;$("npBackdrop").style.backgroundImage=`url("${c}")`;$('npTitle').textContent=s.title;$('npArtist').textContent=s.artist;$('npLang').textContent=s.lang;$('npDuration').textContent=s.dur;$('npFill').style.width="0%";updatePheart();addRecent(id);addStats(s)}function startPlay(){if(!curId)return;playing=true;clearInterval(timer);updatePlayButtons();const total=parseDuration(cur().dur);timer=setInterval(()=>{prog+=100/total;if(prog>=100){prog=100;updateProgress(total);clearInterval(timer);nextT();return}updateProgress(total)},1000)}function pausePlay(){playing=false;clearInterval(timer);updatePlayButtons()}function togglePlay(){if(!curId){toast("Choose a song to start");return}playing?pausePlay():startPlay()}function nextT(){if(!queue.length)return;if(repeat){prog=0;loadTrack(curId);startPlay();return}const offset = shuffle && queue.length > 1
  ? 1 + Math.floor(Math.random() * (queue.length - 1))
  : 1;
qi = (qi + offset) % queue.length;
loadTrack(queue[qi]);startPlay()}function prevT(){if(!queue.length)return;if(prog>15){prog=0;updateProgress(parseDuration(cur().dur));return}qi=(qi-1+queue.length)%queue.length;loadTrack(queue[qi]);startPlay()}function toggleShuf(){shuffle=!shuffle;$("shufBtn").classList.toggle("on",shuffle);toast(shuffle?"Shuffle on":"Shuffle off")}function toggleRep(){repeat=!repeat;$("repBtn").classList.toggle("on",repeat);toast(repeat?"Repeat on":"Repeat off")}
function parseDuration(v){const p=v.split(":").map(Number);return p[0]*60+p[1]}function fmt(s){s=Math.max(0,Math.floor(s));return`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`}function updateProgress(total=parseDuration(cur()?.dur||"0:00")){const pct=Math.max(0,Math.min(100,prog));$("progFill").style.width=pct+"%";$("npFill").style.width=pct+"%";const e=total*pct/100;$("ctime").textContent=fmt(e);$("npTime").textContent=fmt(e)}function seekT(event) {
  const song = cur();
  if (!song) return;
  const { left, width } = event.currentTarget.getBoundingClientRect();
  if (width <= 0) return;
  prog = 100 * Math.max(0, Math.min(1, (event.clientX - left) / width));
  updateProgress(parseDuration(song.dur));
}function updatePlayButtons(){const i=playing?"pause":"play";$("ppBtn").innerHTML=`<i class="fa-solid fa-${i}"></i>`;$("npPlay").innerHTML=`<i class="fa-solid fa-${i}"></i>`;document.querySelectorAll(".srow").forEach(r=>r.classList.toggle("playing",r.id===`sr${curId}`&&playing))}
function toggleMute() {
  muted = !muted;
  volume = muted ? 0 : volumeBeforeMute;
  save();
  syncVolumeControls();
}
function syncVolumeControls() {
  $("volumeRange").value = Math.round(volume * 100);
  updateVolumeIcon();
}
function updateVolumeIcon(){$("volumeIcon").className=volume===0?"fa-solid fa-volume-xmark":volume<.5?"fa-solid fa-volume-low":"fa-solid fa-volume-high"}function openNowPlaying(){if(!curId){toast("Choose a song first");return}$("nowPlaying").classList.add("open")}function closeNowPlaying(){$("nowPlaying").classList.remove("open")}function openShortcuts(){$("shortcutsModal").classList.add("open")}function closeShortcuts(){$("shortcutsModal").classList.remove("open")}
function handleKeys(event) {
  if (event.defaultPrevented) return;
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    goSec("search");
    $("searchQ").focus();
    return;
  }
  if (event.key === "Escape") {
    closeNowPlaying();
    closeShortcuts();
    return;
  }

  const active = document.activeElement;
  if (event.ctrlKey || event.metaKey || event.altKey || active?.isContentEditable
      || ["INPUT", "TEXTAREA", "SELECT"].includes(active?.tagName)) return;

  if (event.code === "Space" && active?.tagName !== "BUTTON") {
    event.preventDefault();
    if (!event.repeat) togglePlay();
  } else if (queue.length && (event.key === "ArrowRight" || event.key === "ArrowLeft")) {
    event.preventDefault();
    if (!event.repeat) {
      if (event.key === "ArrowRight") nextT();
      else prevT();
    }
  }
}
let toastTimer;function toast(m){const e=$("toastEl");e.textContent=m;e.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>e.classList.remove("show"),2200)}
