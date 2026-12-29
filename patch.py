from pathlib import Path
p=Path('/mnt/data/phase7work/index.html')
s=p.read_text()
# CSS
s=s.replace('</style>', '''
/* Stage 7: achievements and celebration */
#openAchievements{position:fixed;z-index:8;right:14px;top:62px;border:1px solid #e7cf91;border-radius:22px;padding:10px 14px;background:#39294fdf;color:#fff4d2;font-weight:900;backdrop-filter:blur(10px);box-shadow:0 4px 14px #10102055}
#achievementBackdrop{position:fixed;z-index:200;inset:0;background:#101426b8;display:none;place-items:center;padding:16px;backdrop-filter:blur(6px)}
#achievementBackdrop.show{display:grid}
#achievementBook{width:min(620px,100%);max-height:min(82dvh,760px);overflow:auto;border:2px solid #dfc27d;border-radius:22px;padding:20px;background:linear-gradient(145deg,#fff9e8,#e9dcc0);box-shadow:0 18px 60px #080b1acc;color:#392c4d}
.achievement-head{display:flex;align-items:center;justify-content:space-between;gap:12px}.achievement-head h2{font-size:21px;margin:0}.achievement-head button{border:1px solid #bba46e;border-radius:50%;width:36px;height:36px;background:#fff3d3;color:#493753;font-size:20px}
.achievement-sub{font-size:12px;color:#746984;margin:7px 0 14px}.achievement-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.achievement-card{border:1px solid #cdb982;border-radius:14px;padding:13px;background:#fffdf6;display:flex;gap:10px;align-items:center;min-height:88px}.achievement-card.locked{filter:grayscale(1);opacity:.58;background:#eee9df}.achievement-icon{font-size:30px;flex:none}.achievement-card strong{display:block;font-size:13px}.achievement-card small{display:block;font-size:11px;line-height:1.4;color:#746984;margin-top:4px}
#celebrationLayer{position:fixed;z-index:190;inset:0;pointer-events:none;overflow:hidden;display:none}#celebrationLayer.show{display:block}.celebrate-piece{position:absolute;top:-24px;font-size:22px;animation:celebrateFall 1.9s ease-out forwards;filter:drop-shadow(0 2px 3px #241b3d55)}@keyframes celebrateFall{0%{transform:translateY(-5vh) rotate(0deg) scale(.6);opacity:0}12%{opacity:1}100%{transform:translate(var(--drift),105vh) rotate(620deg) scale(1.1);opacity:0}}
#openRules{top:14px}
@media(max-width:700px){#openAchievements{right:8px;top:54px;padding:8px 10px;font-size:11px}.achievement-grid{grid-template-columns:1fr}.achievement-head h2{font-size:18px}}
@media(prefers-reduced-motion:reduce){.celebrate-piece{animation-duration:.01ms}}
</style>''',1)
# Controls
s=s.replace('<button id="openRules">📜 學院守則</button><div class="toast" id="toast"></div>', '<button id="openRules">📜 學院守則</button><button id="openAchievements">🏅 魔法成就</button><div id="achievementBackdrop" role="dialog" aria-modal="true" aria-label="魔法成就收藏冊"><section id="achievementBook"><div class="achievement-head"><h2>🏅 魔法成就收藏冊</h2><button id="closeAchievements" aria-label="關閉">×</button></div><p class="achievement-sub" id="achievementSummary">每一次努力，都會成為你的魔法勳章。</p><div class="achievement-grid" id="achievementGrid"></div></section></div><div id="celebrationLayer" aria-hidden="true"></div><div class="toast" id="toast"></div>')
# add achievement functions before render()
needle='function render(){renderDays();renderTasks();renderProgress()}'
insert='''const achievementDefs=[
 {key:'first',icon:'🌟',name:'初次試煉',desc:'完成第一項學習任務',goal:1,kind:'count'},
 {key:'ten',icon:'📘',name:'勤奮學徒',desc:'累積完成 10 項學習任務',goal:10,kind:'count'},
 {key:'thirty',icon:'🪄',name:'魔法熟手',desc:'累積完成 30 項學習任務',goal:30,kind:'count'},
 {key:'fifty',icon:'⚔️',name:'知識勇者',desc:'累積完成 50 項學習任務',goal:50,kind:'count'},
 {key:'guardian',icon:'🏝️',name:'島嶼守護者',desc:'五座學科島都完成全部試煉',goal:5,kind:'islands'},
 {key:'grand',icon:'👑',name:'五科大法師',desc:'完成所有學習試煉',goal:100,kind:'all'}
];
function achievementProgress(def){const total=studyItems().length,done=state.done.length;if(def.kind==='count')return Math.min(done,def.goal);if(def.kind==='all')return total?Math.round(done/total*100):0;return houses.filter(h=>{const tasks=studyItems().filter(x=>x.it[1]===h.subject);return tasks.length&&tasks.every(x=>state.done.includes(id(x.di,x.ii)))}).length}
function achievementUnlocked(def){if(def.kind==='count')return state.done.length>=def.goal;if(def.kind==='all')return state.done.length>=studyItems().length;return achievementProgress(def)>=5}
function renderAchievements(){const unlocked=achievementDefs.filter(achievementUnlocked).length;$('achievementSummary').textContent=`已收藏 ${unlocked} / ${achievementDefs.length} 枚勳章　・　完成任務持續累積你的榮耀`;$('achievementGrid').innerHTML=achievementDefs.map(def=>{const yes=achievementUnlocked(def),progress=achievementProgress(def),target=def.kind==='islands'?5:def.kind==='all'?100:def.goal,label=def.kind==='all'?`${progress}%`:`${progress}/${target}`;return `<article class="achievement-card ${yes?'':'locked'}"><div class="achievement-icon">${yes?def.icon:'🔒'}</div><div><strong>${def.name} ${yes?'✓':''}</strong><small>${def.desc}<br>${yes?'已解鎖':`進度 ${label}`}</small></div></article>`}).join('')}
function openAchievements(){renderAchievements();$('achievementBackdrop').classList.add('show')}
$('openAchievements').addEventListener('click',openAchievements);$('closeAchievements').addEventListener('click',()=>$('achievementBackdrop').classList.remove('show'));$('achievementBackdrop').addEventListener('click',e=>{if(e.target===$('achievementBackdrop'))$('achievementBackdrop').classList.remove('show')});document.addEventListener('keydown',e=>{if(e.key==='Escape')$('achievementBackdrop').classList.remove('show')});
function celebrateTask(){const layer=$('celebrationLayer'),symbols=['✦','✨','⭐','🌟','💫'];layer.innerHTML='';for(let i=0;i<34;i++){const piece=document.createElement('span');piece.className='celebrate-piece';piece.textContent=symbols[i%symbols.length];piece.style.left=(Math.random()*100)+'%';piece.style.setProperty('--drift',((Math.random()-.5)*180)+'px');piece.style.animationDelay=(Math.random()*.45)+'s';layer.appendChild(piece)}layer.classList.add('show');setTimeout(()=>{layer.classList.remove('show');layer.innerHTML=''},2500)}
function render(){renderDays();renderTasks();renderProgress();renderAchievements()}'''
assert needle in s
s=s.replace(needle,insert)
# Save renders achievement UI too
s=s.replace("function save(){localStorage.setItem(KEY,JSON.stringify(state));renderProgress()}","function save(){localStorage.setItem(KEY,JSON.stringify(state));renderProgress();renderAchievements()}")
# completion toast and celebration
s=s.replace("if(state.done.includes(k))toast('試煉完成！獲得 1 枚魔法印記 ✦')", "if(state.done.includes(k)){toast('試煉完成！獲得 1 枚魔法印記 ✦');celebrateTask();renderAchievements()}")
p.write_text(s)
