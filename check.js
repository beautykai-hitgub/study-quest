
const schedule = [{"date": "12/27（日）", "items": [["08:30–09:20", "國語", "L11 課文、語詞（配合學校進度）"], ["09:30–10:20", "數學", "U9 觀念理解、例題"], ["10:30–11:20", "社會", "U4-1 課文及重點整理"], ["14:30–16:30", "休息", "自由活動、親子時間"], ["19:00–19:45", "英文", "L3 單字及發音"], ["19:55–20:40", "自然", "U3-1 課文及重點"], ["20:50–21:30", "國語", "L10 語詞、注音複習（銜接 L11）"]]}, {"date": "1/1（五）", "items": [["08:30–09:20", "國語", "L12 課文及語詞（配合學校進度）"], ["09:30–10:20", "數學", "U10 觀念理解、例題"], ["10:30–11:20", "數學", "U9 習題練習及訂正"], ["14:30–15:20", "社會", "U4-2 課文及重點整理"], ["15:30–16:20", "自然", "U3-2 課文及重點"], ["19:00–19:45", "國語", "L11 語詞、注音及造句複習"], ["19:55–20:40", "英文", "L3 課文、句型練習"], ["20:50–21:30", "社會", "U4-1、U4-2 重點問答"]]}, {"date": "1/2（六）", "items": [["07:30–08:20", "自然", "U4-1 課文及重點"], ["08:30–09:20", "自然", "U4-2 課文及重點"], ["09:30–10:20", "數學", "U10 習題練習"], ["11:00–12:30", "桌球", "固定課程"], ["13:00–14:30", "午睡", "固定午休"], ["14:30–15:20", "社會", "U4-3 課文及重點"], ["15:30–16:20", "英文", "L4 單字及發音"], ["19:00–19:45", "國語", "L12 語詞、注音及造句"], ["19:55–20:40", "數學", "U9、U10 易錯題整理"], ["20:50–21:30", "自然", "U3-1、U3-2 重點口頭測驗"]]}, {"date": "1/3（日）", "items": [["08:30–09:20", "國語", "L7、L8 課文及語詞"], ["09:30–10:20", "國語", "L9 課文及語詞"], ["10:30–11:20", "社會", "U5-1 課文及重點"], ["14:30–16:30", "休息", "自由活動、戶外活動"], ["19:00–19:45", "英文", "L4 課文及句型"], ["19:55–20:40", "自然", "U4-3 課文及重點"], ["20:50–21:30", "國語", "L7～L9 語詞小測驗"]]}, {"date": "1/9（六）", "items": [["07:30–08:20", "數學", "U6 觀念及基本題"], ["08:30–09:20", "數學", "U7、U8 觀念及易錯題"], ["09:30–10:20", "數學", "U6～U10 綜合練習"], ["11:00–12:30", "桌球", "固定課程"], ["13:00–14:30", "午睡", "固定午休"], ["14:30–15:20", "社會", "U5-2 課文及重點"], ["15:30–16:20", "社會", "U5-3 課文及重點"], ["19:00–19:45", "國語", "L10 課文、語詞及造句"], ["19:55–20:40", "國語", "L11、L12 課文及重點複習"], ["20:50–21:30", "英文", "L3、L4 單字及句型總整理"]]}, {"date": "1/10（日）", "items": [["08:30–09:20", "國語", "L7～L12 語詞、注音、成語"], ["09:30–10:20", "國語", "閱讀理解、造句、綜合測驗"], ["10:30–11:20", "英文", "L3～L4 單字、句型小考"], ["14:30–16:30", "休息", "自由活動、放鬆"], ["19:00–19:45", "數學", "U9、U10 綜合測驗及訂正"], ["19:55–20:40", "社會", "U4、U5 全範圍重點測驗"], ["20:50–21:30", "自然", "U3、U4 全範圍重點測驗"]]}];
const KEY='primary-school-final-quest-v1';
const houses=[{name:'咒語圖書館',subject:'國語',crest:'📚'},{name:'符文高塔',subject:'數學',crest:'🔮'},{name:'時光迴廊',subject:'社會',crest:'🏛️'},{name:'自然奇術學院',subject:'自然',crest:'🌿'},{name:'國際魔法交流所',subject:'英文',crest:'🦉'}];
let selectedSubject='全部';
let state={done:[],selected:0};
try{state={...state,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
const $=id=>document.getElementById(id);
const studyItems=()=>schedule.flatMap((d,di)=>d.items.map((it,ii)=>({it,di,ii})).filter(x=>!['休息','午睡','桌球'].includes(x.it[1])));
function save(){localStorage.setItem(KEY,JSON.stringify(state));renderProgress();renderAchievements()}
function id(di,ii){return `${di}-${ii}`}
function renderProgress(){const all=studyItems().length,done=state.done.length,pct=Math.round(done/all*100);$('progressText').textContent=pct+'%';$('progressFill').style.width=pct+'%';$('taskCount').textContent=`已完成 ${done} / ${all} 項試煉`;$('starCount').textContent=`✦ ${done} 枚魔法印記`;$('level').textContent=pct===100?'🏆 大法師・試煉全制霸':pct>=70?'🪄 高年級・魔法學徒':pct>=35?'📜 中年級・咒語見習生':'✨ 一年級・見習巫師';const bySubject={};houses.forEach(h=>{const a=studyItems().filter(x=>x.it[1]===h.subject);bySubject[h.subject]=a.filter(x=>state.done.includes(id(x.di,x.ii))).length});window.dispatchEvent(new CustomEvent('academyProgress',{detail:bySubject}));
const subjectStatus={};houses.forEach(h=>{const tasks=studyItems().filter(x=>x.it[1]===h.subject);const completed=tasks.filter(x=>state.done.includes(id(x.di,x.ii))).length;subjectStatus[h.subject]={completed,total:tasks.length,complete:tasks.length>0&&completed>=tasks.length};});
window.dispatchEvent(new CustomEvent('academyTaskStatus',{detail:subjectStatus}));renderIslands()}
function renderIslands(){const all=studyItems();$('islandMap').innerHTML=houses.map(h=>{const tasks=all.filter(x=>x.it[1]===h.subject);const done=tasks.filter(x=>state.done.includes(id(x.di,x.ii))).length;const pct=tasks.length?Math.round(done/tasks.length*100):0;return `<button class="island ${selectedSubject===h.subject?'active':''}" data-subject="${h.subject}"><span class="crest">${h.crest}</span><strong>${h.name}</strong><small>${h.subject} · ${done}/${tasks.length} 試煉</small><div class="mini-bar"><i style="width:${pct}%"></i></div></button>`}).join('');document.querySelectorAll('[data-subject]').forEach(b=>b.addEventListener('click',()=>{selectedSubject=b.dataset.subject;renderIslands();renderTasks();$('allSubjects').classList.remove('active');$('mapHint').textContent=`目前探索：${houses.find(h=>h.subject===selectedSubject).name}。點「顯示全部學科」可回到完整任務。`}));$('allSubjects').onclick=()=>{selectedSubject='全部';window.dispatchEvent(new Event('showAllSubjects'));renderIslands();renderTasks();$('allSubjects').classList.add('active');$('mapHint').textContent='已顯示全部學科任務。'};$('allSubjects').classList.toggle('active',selectedSubject==='全部')}
function renderDays(){$('days').innerHTML=schedule.map((d,i)=>`<button class="daybtn ${state.selected===i?'active':''}" data-day="${i}">第 ${i+1} 關<small>${d.date}</small></button>`).join('');document.querySelectorAll('[data-day]').forEach(b=>b.addEventListener('click',()=>{state.selected=+b.dataset.day;save();render()}))}
function renderTasks(){const d=schedule[state.selected];$('dayTitle').textContent=`✦ ${d.date}｜第 ${state.selected+1} 日試煉`;$('tasks').innerHTML=d.items.map((it,ii)=>{const fixed=['休息','午睡','桌球'].includes(it[1]),done=state.done.includes(id(state.selected,ii));if(!fixed&&selectedSubject!=='全部'&&it[1]!==selectedSubject)return '';return `<div class="task ${fixed?'fixed':''} ${done?'done':''}" ${fixed?'':'role="button" tabindex="0"'} data-task="${ii}"><div class="time">${it[0]}</div><div class="taskbody"><div class="subject">${it[1]} ${fixed?(it[1]==='桌球'?'🏓':it[1]==='午睡'?'😴':'🌙'):''}</div><div class="desc">${it[2]}</div></div>${fixed?'<span>✧</span>':`<div class="check">${done?'✓':''}</div>`}</div>`}).join('');document.querySelectorAll('[data-task]').forEach(el=>{const toggle=()=>{const k=id(state.selected,+el.dataset.task);state.done=state.done.includes(k)?state.done.filter(x=>x!==k):[...state.done,k];save();renderTasks();if(state.done.includes(k)){toast('試煉完成！獲得 1 枚魔法印記 ✦');celebrateTask();renderAchievements()}};el.addEventListener('click',toggle);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle()}})});const n=d.items.filter((it,ii)=>!['休息','午睡','桌球'].includes(it[1])&&state.done.includes(id(state.selected,ii))).length;const total=d.items.filter(it=>!['休息','午睡','桌球'].includes(it[1])).length;$('daySummary').textContent=`本日已完成 ${n}/${total} 項試煉 · ${Math.round(n/total*100)}%`+(selectedSubject==='全部'?'':` · 正在查看：${selectedSubject}`)}
const achievementDefs=[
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
function render(){renderDays();renderTasks();renderProgress();renderAchievements()}
function toast(t){$('toast').textContent=t;$('toast').classList.add('show');setTimeout(()=>$('toast').classList.remove('show'),1500)}
let npcDialogueTimer;
function showNpcDialogue(message,kind='chat'){const el=$('npcDialogue');el.innerHTML=`<span class="speaker">${kind==='task'?'✦ 任務提醒 ✦':'✦ 魔法學院居民 ✦'}</span>${message}`;el.classList.add('show');clearTimeout(npcDialogueTimer);npcDialogueTimer=setTimeout(()=>el.classList.remove('show'),4200)}
$('reset').addEventListener('click',()=>{if(confirm('確定要清除所有打卡紀錄嗎？此動作無法復原。')){state.done=[];save();render();toast('試煉紀錄已重設')}})
$('installHelp').addEventListener('click',()=>alert('iPhone 安裝方式：先將這個網站部署到 HTTPS 網址，再用 Safari 開啟，點「分享」→「加入主畫面」→「加入」。'))
render();

window.addEventListener('selectSubject', (e) => {
  selectedSubject = e.detail || '全部';
  renderIslands();
  renderTasks();
  $('allSubjects').classList.toggle('active', selectedSubject === '全部');
  $('mapHint').textContent = selectedSubject === '全部'
    ? '已顯示全部學科任務。'
    : `目前探索：${houses.find(h=>h.subject===selectedSubject)?.name || selectedSubject}。`;
});

// Move the existing curriculum controls into a contextual slide-out drawer.
(()=>{
 const drawer=document.getElementById('questDrawer'),backdrop=document.getElementById('drawerBackdrop');
 const days=document.getElementById('days'),tasks=document.getElementById('tasks');
 const daySection=days?.closest('section'),taskSection=tasks?.closest('section');
 const dayHost=document.getElementById('drawerDays'),taskHost=document.getElementById('drawerTasks');
 if(daySection&&dayHost)dayHost.appendChild(daySection);
 if(taskSection&&taskHost)taskHost.appendChild(taskSection);
 const open=subject=>{drawer.classList.add('open');backdrop.classList.add('show');document.getElementById('drawerSubjectTitle').textContent=subject==='全部'?'全部學科試煉':`${subject}｜今日任務`;};
 const close=()=>{drawer.classList.remove('open');backdrop.classList.remove('show')};
 document.getElementById('closeQuestDrawer').addEventListener('click',close);
 backdrop.addEventListener('click',close);
 document.getElementById('openRules').addEventListener('click',()=>{open('全部');document.getElementById('drawerSubjectTitle').textContent='學院守則與學習紀錄';});
 document.getElementById('drawerAllSubjects').addEventListener('click',()=>{selectedSubject='全部';window.dispatchEvent(new Event('showAllSubjects'));renderIslands();renderTasks();close()});
 document.getElementById('drawerRules').addEventListener('click',()=>{const reset=document.getElementById('reset');if(reset)reset.click()});
 window.addEventListener('selectSubject',e=>open(e.detail||'全部'));
})();
if('serviceWorker' in navigator && location.protocol.startsWith('http')){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}))}
</script>
<script type="module">
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const canvas = document.getElementById('threeMapCanvas');
const loading = document.getElementById('worldLoading');
const stage = document.getElementById('worldStage');
if (canvas && stage) {
  try {
    const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(stage.clientWidth, stage.clientHeight, false);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x6e9eae, 19, 38);
    const camera = new THREE.PerspectiveCamera(38, stage.clientWidth/stage.clientHeight, 0.1, 100);
    let radius = 18, theta = 0.25, phi = 1.02;
    const target = new THREE.Vector3(0, 0.6, 0);
    const cameraGoal = new THREE.Vector3(0, 0.6, 0);
    let radiusGoal = 18;
    function updateCamera(){
      phi = Math.max(0.55, Math.min(1.35, phi));
      radius = Math.max(7, Math.min(25, radius));
      camera.position.set(
        target.x + radius*Math.sin(phi)*Math.sin(theta),
        target.y + radius*Math.cos(phi),
        target.z + radius*Math.sin(phi)*Math.cos(theta)
      );
      camera.lookAt(target);
    }
    updateCamera();

    scene.add(new THREE.HemisphereLight(0xe9f5ff, 0x5d604f, 2.0));
    const sun = new THREE.DirectionalLight(0xffe4b2, 3.0);
    sun.position.set(-7, 13, 8); sun.castShadow = true;
    sun.shadow.mapSize.set(1024,1024); scene.add(sun);
    const fill = new THREE.DirectionalLight(0x8fc9ff, 1.2);
    fill.position.set(8,5,-8); scene.add(fill);

    const ocean = new THREE.Mesh(
      new THREE.CircleGeometry(15, 64),
      new THREE.MeshStandardMaterial({color:0x548fa8, roughness:.8, metalness:.05})
    );
    ocean.rotation.x = -Math.PI/2; ocean.position.y = -2.6; scene.add(ocean);

    const mats = {
      stone:new THREE.MeshStandardMaterial({color:0x827b83,roughness:1}),
      grass:new THREE.MeshStandardMaterial({color:0x83b86d,roughness:1}),
      grass2:new THREE.MeshStandardMaterial({color:0x9acb78,roughness:1}),
      gold:new THREE.MeshStandardMaterial({color:0xe6bd65,metalness:.25,roughness:.55}),
      white:new THREE.MeshStandardMaterial({color:0xf1e8d2,roughness:.9}),
      wood:new THREE.MeshStandardMaterial({color:0x815a43,roughness:1}),
      roof:new THREE.MeshStandardMaterial({color:0x795a9e,roughness:.8}),
      water:new THREE.MeshStandardMaterial({color:0x78c8df,roughness:.3,metalness:.1})
    };
    const islandGroups = [];
    const subjectData = [
      {subject:'國語', name:'咒語圖書館', color:0x9b7ac2, pos:[-4.5,0,-2.8], kind:0},
      {subject:'數學', name:'符文高塔', color:0x6f83c8, pos:[0,0,-4.5], kind:1},
      {subject:'社會', name:'時光迴廊', color:0xd7a75e, pos:[4.5,0,-2.7], kind:2},
      {subject:'自然', name:'自然奇術學院', color:0x75ad72, pos:[-2.6,0,3.1], kind:3},
      {subject:'英文', name:'魔法交流所', color:0x65aeb9, pos:[2.7,0,3.2], kind:4}
    ];
    function box(parent, w,h,d, material,x,y,z, rotY=0){
      const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
      m.position.set(x,y,z);m.rotation.y=rotY;m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
    }
    function cone(parent,r,h,material,x,y,z,segments=6){
      const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,segments),material);
      m.position.set(x,y,z);m.castShadow=true;parent.add(m);return m;
    }
    function tree(parent,x,z,s=1){
      const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.09*s,.13*s,.48*s,5),mats.wood);
      trunk.position.set(x,.47*s,z);trunk.castShadow=true;parent.add(trunk);
      cone(parent,.48*s,.9*s,new THREE.MeshStandardMaterial({color:0x477e55}),x,.98*s,z,6);
      cone(parent,.34*s,.72*s,new THREE.MeshStandardMaterial({color:0x6d9d5d}),x,1.35*s,z,6);
    }
    function makeBuilding(parent, kind, accent){
      const accentMat=new THREE.MeshStandardMaterial({color:accent,roughness:.7});
      if(kind===1){
        box(parent,.95,1.35,.95,mats.white,0,1.0,0);
        cone(parent,.78,.95,accentMat,0,2.12,0,6);
        const spire= new THREE.Mesh(new THREE.ConeGeometry(.12,.8,6),mats.gold); spire.position.set(0,2.95,0);parent.add(spire);
      } else if(kind===0){
        box(parent,1.45,.9,1.05,mats.white,0,.78,0);
        box(parent,.32,.7,.32,mats.wood,-.48,1.55,0);
        box(parent,.32,.7,.32,mats.wood,.48,1.55,0);
        cone(parent,.48,.65,accentMat,-.48,2.18,0,4);
        cone(parent,.48,.65,accentMat,.48,2.18,0,4);
        box(parent,1.65,.18,1.2,accentMat,0,1.3,0);
      } else {
        box(parent,1.35,.95,1.1,mats.white,0,.8,0);
        cone(parent,.95,.75,accentMat,0,1.65,0,5);
        box(parent,.28,.55,.08,mats.wood,0,.62,.57);
      }
    }
    const clickable=[];
    subjectData.forEach((d,i)=>{
      const g=new THREE.Group();g.position.set(...d.pos);scene.add(g);g.userData.subject=d.subject;
      const rock=new THREE.Mesh(new THREE.CylinderGeometry(2.45,2.05,.95,6,1),mats.stone);
      rock.position.y=-.25;rock.rotation.y=Math.PI/6;rock.castShadow=true;rock.receiveShadow=true;g.add(rock);
      const grass=new THREE.Mesh(new THREE.CylinderGeometry(2.5,2.35,.38,6,1),i%2?mats.grass2:mats.grass);
      grass.position.y=.38;grass.rotation.y=Math.PI/6;grass.castShadow=true;grass.receiveShadow=true;g.add(grass);
      // Small cliff facets give the floating island a layered low-poly silhouette.
      for(let k=0;k<6;k++){
        const a=k*Math.PI/3;
        const peb=new THREE.Mesh(new THREE.ConeGeometry(.42,.9,4),mats.stone);
        peb.position.set(Math.cos(a)*2.05,-.72,Math.sin(a)*2.05);peb.rotation.z=Math.PI;g.add(peb);
      }
      makeBuilding(g,d.kind,d.color);
      // Give every subject island its own recognizable low-poly landmark set.
      if(d.kind===0){ // Chinese: spell library and stacked books
        const shelfMat=new THREE.MeshStandardMaterial({color:0x79543f,roughness:1});
        box(g,.82,.12,.28,shelfMat,-1.45,.92,-.55);
        box(g,.82,.12,.28,shelfMat,-1.45,1.34,-.55);
        [0xe6bd65,0x9b7ac2,0x6f9eaa,0xc97d70].forEach((c,j)=>{
          box(g,.13,.31,.22,new THREE.MeshStandardMaterial({color:c}),-1.72+j*.18,1.12,-.55);
        });
        const quill=new THREE.Mesh(new THREE.ConeGeometry(.07,.55,5),mats.gold);quill.position.set(1.45,1.0,.65);quill.rotation.z=-.22;g.add(quill);
      } else if(d.kind===1){ // Math: rune pillars and orbiting geometry
        [-1.45,1.45].forEach((x,j)=>{
          const pillar=new THREE.Mesh(new THREE.CylinderGeometry(.16,.22,.95,6),new THREE.MeshStandardMaterial({color:0x8795c9,metalness:.25}));pillar.position.set(x,.88,-.72);g.add(pillar);
          const rune=new THREE.Mesh(new THREE.OctahedronGeometry(.25),new THREE.MeshStandardMaterial({color:0xf3d47c,emissive:0x8d6b2d,emissiveIntensity:.35}));rune.position.set(x,1.52,-.72);g.add(rune);
        });
        const orbit=new THREE.Mesh(new THREE.TorusGeometry(.82,.035,6,36),new THREE.MeshStandardMaterial({color:0xd8c4ff,metalness:.35}));orbit.position.set(0,1.95,0);orbit.rotation.x=.9;g.add(orbit);
      } else if(d.kind===2){ // Social studies: history columns and sundial
        [-1.45,1.45].forEach(x=>{
          const col=new THREE.Mesh(new THREE.CylinderGeometry(.13,.17,.82,6),new THREE.MeshStandardMaterial({color:0xe3c99b}));col.position.set(x,.88,-.7);g.add(col);
          const cap=new THREE.Mesh(new THREE.BoxGeometry(.42,.12,.42),mats.gold);cap.position.set(x,1.34,-.7);g.add(cap);
        });
        const dial=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.08,12),new THREE.MeshStandardMaterial({color:0xb58b59}));dial.position.set(0,.64,1.35);g.add(dial);
        const pointer=new THREE.Mesh(new THREE.ConeGeometry(.12,.5,5),mats.gold);pointer.position.set(0,.94,1.35);g.add(pointer);
      } else if(d.kind===3){ // Nature: pond, reeds and extra trees
        const pond=new THREE.Mesh(new THREE.CylinderGeometry(.58,.62,.08,12),mats.water);pond.position.set(0,.62,1.35);g.add(pond);
        for(let j=0;j<4;j++){
          const reed=new THREE.Mesh(new THREE.ConeGeometry(.055,.52,5),new THREE.MeshStandardMaterial({color:0x477e55}));reed.position.set(-.48+j*.3,.88,1.65);reed.rotation.z=(j-1.5)*.12;g.add(reed);
        }
        tree(g,-1.65,.25,.85);tree(g,1.65,.15,.92);
      } else { // English: international flags and message posts
        const poleMat=new THREE.MeshStandardMaterial({color:0x725d4b,metalness:.2});
        [ -1.45, 1.45 ].forEach((x,j)=>{
          const pole=new THREE.Mesh(new THREE.CylinderGeometry(.035,.045,.95,6),poleMat);pole.position.set(x,1.05,-.72);g.add(pole);
          const flag=new THREE.Mesh(new THREE.BoxGeometry(.48,.27,.035),new THREE.MeshStandardMaterial({color:j?0xc96e72:0x6487bd,side:THREE.DoubleSide}));flag.position.set(x+.23,1.34,-.72);g.add(flag);
        });
        const sign=new THREE.Mesh(new THREE.BoxGeometry(.72,.36,.09),new THREE.MeshStandardMaterial({color:0xf0dfb7}));sign.position.set(0,.92,1.42);g.add(sign);
      }
      tree(g,-1.25,.65,.85);tree(g,1.35,-.55,.72);
      const path=new THREE.Mesh(new THREE.BoxGeometry(.55,.035,1.5),new THREE.MeshStandardMaterial({color:0xd6c49b}));
      path.position.set(.65,.59,.9);path.rotation.y=-.5;g.add(path);
      const glow=new THREE.PointLight(d.color,0,4);glow.position.set(0,1.8,0);g.add(glow);g.userData.glow=glow;
      // Floating rune crystals
      const crystal=new THREE.Mesh(new THREE.OctahedronGeometry(.28),new THREE.MeshStandardMaterial({color:d.color,emissive:d.color,emissiveIntensity:.35,metalness:.3}));
      crystal.position.set(0,3.05,0);g.add(crystal);g.userData.crystal=crystal;
      g.userData.baseY=0;clickable.push(g);islandGroups.push(g);
    });
    // Central academy island: a larger, layered hub that anchors the five subject isles.
    const centralIsland=new THREE.Group();scene.add(centralIsland);
    const centralRock=new THREE.Mesh(new THREE.CylinderGeometry(3.55,2.75,1.35,8,1),mats.stone);
    centralRock.position.y=-.55;centralRock.rotation.y=Math.PI/8;centralRock.castShadow=true;centralRock.receiveShadow=true;centralIsland.add(centralRock);
    const centralGrass=new THREE.Mesh(new THREE.CylinderGeometry(3.62,3.35,.42,8,1),new THREE.MeshStandardMaterial({color:0x91bd78,roughness:1}));
    centralGrass.position.y=.28;centralGrass.rotation.y=Math.PI/8;centralGrass.castShadow=true;centralGrass.receiveShadow=true;centralIsland.add(centralGrass);
    const centralRim=new THREE.Mesh(new THREE.TorusGeometry(3.48,.075,8,64),mats.gold);centralRim.rotation.x=Math.PI/2;centralRim.position.y=.51;centralIsland.add(centralRim);
    // Central academy castle
    const castle=new THREE.Group();centralIsland.add(castle);
    box(castle,2.1,1.6,1.7,mats.white,0,.8,0);
    box(castle,.55,2.5,.55,mats.white,-.85,1.25,-.45);
    box(castle,.55,2.5,.55,mats.white,.85,1.25,-.45);
    cone(castle,.55,.85,mats.roof,-.85,2.95,-.45,6);
    cone(castle,.55,.85,mats.roof,.85,2.95,-.45,6);
    cone(castle,.9,1.1,mats.gold,0,2.15,.15,6);
    box(castle,.38,.75,.08,mats.wood,0,.48,.88);
    const castleLight=new THREE.PointLight(0xffd77a,1.5,7);castleLight.position.set(0,2.5,0);castle.add(castleLight);

    // A welcoming magical town grows around the academy castle.
    const town=new THREE.Group();centralIsland.add(town);
    const plaza=new THREE.Mesh(new THREE.CylinderGeometry(.92,.92,.07,12),new THREE.MeshStandardMaterial({color:0xd9c9a8,roughness:1}));
    plaza.position.set(0,.53,2.18);town.add(plaza);
    const fountainBase=new THREE.Mesh(new THREE.CylinderGeometry(.42,.5,.22,10),mats.white);fountainBase.position.set(0,.68,2.18);town.add(fountainBase);
    const fountainWater=new THREE.Mesh(new THREE.CylinderGeometry(.32,.32,.08,12),mats.water);fountainWater.position.set(0,.82,2.18);town.add(fountainWater);
    const fountainJet=new THREE.Mesh(new THREE.ConeGeometry(.12,.48,8),new THREE.MeshStandardMaterial({color:0x9be7f4,transparent:true,opacity:.8,emissive:0x397f9a,emissiveIntensity:.35}));fountainJet.position.set(0,1.08,2.18);town.add(fountainJet);
    const townBuildings=[];
    [[-2.35,1.25,0xc98f68,0],[2.35,1.25,0x7b9bc4,2],[-2.3,-1.55,0x9c82bb,2],[2.3,-1.55,0xd6ad62,0]].forEach((v,i)=>{
      const house=new THREE.Group();house.position.set(v[0],.48,v[1]);house.scale.setScalar(.56);makeBuilding(house,v[3],v[2]);town.add(house);townBuildings.push(house);
      const awning=box(house,.95,.12,.72,new THREE.MeshStandardMaterial({color:v[2]}),0,1.12,.2);
      awning.rotation.z=-.08;
    });
    const lampMat=new THREE.MeshStandardMaterial({color:0x493b58,metalness:.35,roughness:.55});
    const lampGlowMat=new THREE.MeshStandardMaterial({color:0xffe6a0,emissive:0xffc85b,emissiveIntensity:1.4});
    [[-1.25,2.25],[1.25,2.25],[-2.7,0],[2.7,0]].forEach(([x,z])=>{
      const pole=new THREE.Mesh(new THREE.CylinderGeometry(.045,.065,.9,6),lampMat);pole.position.set(x,.98,z);town.add(pole);
      const orb=new THREE.Mesh(new THREE.SphereGeometry(.14,8,8),lampGlowMat);orb.position.set(x,1.48,z);town.add(orb);
      const light=new THREE.PointLight(0xffd58a,.38,2.5);light.position.copy(orb.position);town.add(light);
    });
    const townWalk=new THREE.Mesh(new THREE.TorusGeometry(2.05,.055,5,48),new THREE.MeshStandardMaterial({color:0xd9c69d}));
    townWalk.rotation.x=Math.PI/2;townWalk.position.y=.53;town.add(townWalk);

    // Floating clouds around the archipelago
    const cloudMat=new THREE.MeshStandardMaterial({color:0xf5f4ee,transparent:true,opacity:.72,roughness:1});
    const clouds=[];
    for(let i=0;i<11;i++){
      const c=new THREE.Group();
      const x=Math.cos(i*2.4)*(7.2+(i%3)),z=Math.sin(i*2.4)*(6.2+(i%2)),y=-.3+(i%4)*.25;
      for(let j=0;j<4;j++){
        const puff=new THREE.Mesh(new THREE.SphereGeometry(.48+(j%2)*.12,8,6),cloudMat);
        puff.position.set((j-1.5)*.42,Math.sin(j)*.12,Math.cos(j*2)*.2);c.add(puff);
      }
      c.position.set(x,y,z);scene.add(c);clouds.push(c);
    }


    // Living academy: villagers, railway, a moving train, and progress-unlocked buildings.
    const villagePeople=[];
    const peopleColors=[0xe8b46b,0x8db7d9,0xd99bb7,0x9bc78b,0xc5a5e8];
    const villagerGreetings=['你好呀！今天也要努力完成魔法試煉喔！','歡迎來到魔法學院！四處走走會有新發現。','聽說完成學習任務，島嶼就會慢慢變得更熱鬧！','車站的列車快要出發了，一起去探索吧！','願知識的星光陪伴你今天的冒險！'];
    function makeVillager(parent,x,z,index){
      const v=new THREE.Group();v.position.set(x,.62,z);v.scale.setScalar(1.32);
      const robe=new THREE.Mesh(new THREE.CylinderGeometry(.13,.19,.42,7),new THREE.MeshStandardMaterial({color:peopleColors[index%peopleColors.length]}));robe.position.y=.22;v.add(robe);
      const head=new THREE.Mesh(new THREE.SphereGeometry(.13,10,8),new THREE.MeshStandardMaterial({color:0xf1c9a2}));head.position.y=.52;v.add(head);
      const hat=new THREE.Mesh(new THREE.ConeGeometry(.16,.25,7),new THREE.MeshStandardMaterial({color:0x55406f}));hat.position.y=.72;v.add(hat);
      const hitArea=new THREE.Mesh(new THREE.SphereGeometry(.48,10,8),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hitArea.position.y=.43;v.add(hitArea);
      const marker=new THREE.Mesh(new THREE.SphereGeometry(.075,8,6),new THREE.MeshStandardMaterial({color:0xffdf75,emissive:0xffb52e,emissiveIntensity:1.8}));marker.position.y=1.12;marker.visible=!!parent.userData.subject;v.add(marker);
      const arms=[];for(const side of [-1,1]){const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.045,.19,3,6),new THREE.MeshStandardMaterial({color:peopleColors[index%peopleColors.length]}));arm.position.set(side*.17,.34,0);arm.rotation.z=side*.48;v.add(arm);arms.push(arm);}
      v.userData.npc=true;v.userData.subject=parent.userData.subject||null;v.userData.greeting=villagerGreetings[index%villagerGreetings.length];
v.userData.taskGreetings=['還有任務等著你喔！趕快完成試煉，島嶼會變得更熱鬧！','別忘了今天的學習任務，完成後再來找我聊天吧！','魔法能量正在等待你的努力！快去完成任務吧！','再加把勁！完成這座島的所有任務，就能點亮新的成就！'];
v.userData.completeGreetings=['太棒了！這座島的任務都完成了，今天也辛苦啦！','恭喜完成所有試煉！要不要在島上散散步？','你真是可靠的魔法學徒！來聊聊天、休息一下吧！','任務全部完成，願星光陪你開啟下一段冒險！'];clickable.push(v);
      parent.add(v);villagePeople.push({mesh:v,baseX:x,baseZ:z,phase:index*1.7,arms,marker,originX:x,originZ:z});return v;
    }
    const growth=[];
    makeVillager(centralIsland,-2.0,.15,0);makeVillager(centralIsland,1.95,.15,1);
    makeVillager(centralIsland,-.95,2.45,2);makeVillager(centralIsland,.95,2.45,3);
    const townMilestones=townBuildings.map((mesh,i)=>{mesh.visible=false;return {mesh,level:[4,8,12,16][i]};});
    islandGroups.forEach((g,i)=>{
      makeVillager(g,-.45,.9,i);makeVillager(g,.8,-.85,i+2);
      const extra=new THREE.Group();extra.position.set(.95,.55,.1);g.add(extra);
      // Three visible construction milestones per subject island.
      for(let j=0;j<3;j++){
        const b=new THREE.Group();b.position.set(-1.05+j*.72,.58,-.95);
        const base=new THREE.Mesh(new THREE.BoxGeometry(.42,.38,.42),mats.white);base.position.y=.19;b.add(base);
        const roof=new THREE.Mesh(new THREE.ConeGeometry(.34,.38,4),new THREE.MeshStandardMaterial({color:subjectData[i].color}));roof.position.y=.55;roof.rotation.y=Math.PI/4;b.add(roof);
        extra.add(b);b.visible=false;growth.push({mesh:b,subject:subjectData[i].subject,level:[1,3,5][j]});
      }
      g.userData.growthGroup=extra;
    });
    // A golden railway loops around the central academy, with sleepers and a moving train.
    const railPoints=[];for(let i=0;i<=100;i++){const a=i/100*Math.PI*2;railPoints.push(new THREE.Vector3(Math.cos(a)*7.1,-.78,Math.sin(a)*5.9));}
    const railCurve=new THREE.CatmullRomCurve3(railPoints);
    const rail=new THREE.Mesh(new THREE.TubeGeometry(railCurve,180,.055,6,false),new THREE.MeshStandardMaterial({color:0xd6b46d,metalness:.55,roughness:.4}));scene.add(rail);
    const sleeperMat=new THREE.MeshStandardMaterial({color:0x654b42});
    for(let i=0;i<48;i++){const p=railCurve.getPoint(i/48);const sl=new THREE.Mesh(new THREE.BoxGeometry(.42,.09,.18),sleeperMat);sl.position.copy(p);sl.rotation.y=Math.atan2(p.z,p.x)+Math.PI/2;scene.add(sl);}
    const train=new THREE.Group();
    const trainBody=new THREE.Mesh(new THREE.BoxGeometry(.9,.42,.55),new THREE.MeshStandardMaterial({color:0xb94f55,metalness:.2,roughness:.5}));trainBody.position.y=.22;train.add(trainBody);
    const trainCab=new THREE.Mesh(new THREE.BoxGeometry(.38,.42,.48),new THREE.MeshStandardMaterial({color:0xf0d18b}));trainCab.position.set(-.12,.62,0);train.add(trainCab);
    const chimney=new THREE.Mesh(new THREE.CylinderGeometry(.07,.1,.25,8),new THREE.MeshStandardMaterial({color:0x493d4a}));chimney.position.set(.28,.58,0);train.add(chimney);
    const wheelMat=new THREE.MeshStandardMaterial({color:0x332d3c,metalness:.4});
    for(const x of [-.28,.28])for(const z of [-.23,.23]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.105,.105,.07,12),wheelMat);w.rotation.x=Math.PI/2;w.position.set(x,.06,z);train.add(w);}
    scene.add(train);

    // Five magical pedestrian bridges connect the central academy to each subject island.
    // They are visual world objects only; the existing learning state and task logic remain untouched.
    const bridgeDeckMat=new THREE.MeshStandardMaterial({color:0xc9a879,roughness:.9});
    const bridgeRailMat=new THREE.MeshStandardMaterial({color:0x8b6849,roughness:.85});
    const bridgeGlowMat=new THREE.MeshStandardMaterial({color:0xf1d58b,emissive:0x9a7130,emissiveIntensity:.22});
    const stations=[];
    subjectData.forEach((d,index)=>{
      const end=new THREE.Vector3(d.pos[0],.52,d.pos[2]);
      const dir=new THREE.Vector3(d.pos[0],0,d.pos[2]).normalize();
      const start=dir.clone().multiplyScalar(3.55);start.y=.52;
      const finish=end.clone().add(dir.clone().multiplyScalar(-2.48));finish.y=.52;
      const delta=finish.clone().sub(start);const length=delta.length();
      const bridge=new THREE.Group();bridge.position.copy(start);bridge.rotation.y=Math.atan2(delta.x,delta.z);scene.add(bridge);
      const deck=new THREE.Mesh(new THREE.BoxGeometry(.82,.16,length),bridgeDeckMat);deck.position.set(0,0,length/2);deck.castShadow=true;deck.receiveShadow=true;bridge.add(deck);
      for(let j=0;j<=Math.floor(length/.48);j++){
        const z=.18+j*.48;
        const plank=new THREE.Mesh(new THREE.BoxGeometry(.86,.055,.12),bridgeGlowMat);plank.position.set(0,.105,z);bridge.add(plank);
        for(const side of [-1,1]){
          const post=new THREE.Mesh(new THREE.BoxGeometry(.09,.48,.09),bridgeRailMat);post.position.set(side*.43,.28,z);bridge.add(post);
        }
      }
      for(const side of [-1,1]){
        const rail=new THREE.Mesh(new THREE.BoxGeometry(.07,.08,length),mats.gold);rail.position.set(side*.43,.51,length/2);bridge.add(rail);
      }
      // A small landing platform and glowing beacon mark each island station.
      const station=new THREE.Group();station.position.copy(finish);station.rotation.y=Math.atan2(dir.x,dir.z);scene.add(station);
      const platform=new THREE.Mesh(new THREE.CylinderGeometry(.72,.78,.18,8),bridgeDeckMat);platform.position.y=.02;station.add(platform);
      const beacon=new THREE.Mesh(new THREE.OctahedronGeometry(.22),new THREE.MeshStandardMaterial({color:d.color,emissive:d.color,emissiveIntensity:.6}));beacon.position.y=.55;station.add(beacon);
      const beaconStem=new THREE.Mesh(new THREE.CylinderGeometry(.045,.06,.48,6),mats.gold);beaconStem.position.y=.3;station.add(beaconStem);
      stations.push({beacon,phase:index*.9});
    });

    // Add two passenger carriages behind the locomotive; they follow the same moving rail path.
    const carriageGroups=[];
    for(let i=0;i<2;i++){
      const carriage=new THREE.Group();
      const body=new THREE.Mesh(new THREE.BoxGeometry(.72,.34,.52),new THREE.MeshStandardMaterial({color:i?0x668e9d:0x8c75ad,roughness:.55}));body.position.y=.2;carriage.add(body);
      const roof=new THREE.Mesh(new THREE.BoxGeometry(.78,.1,.58),new THREE.MeshStandardMaterial({color:0xf0d18b,roughness:.65}));roof.position.y=.43;carriage.add(roof);
      const windowMat=new THREE.MeshStandardMaterial({color:0xbce5ee,emissive:0x477b8b,emissiveIntensity:.25});
      for(const side of [-1,1]){const win=new THREE.Mesh(new THREE.BoxGeometry(.24,.16,.025),windowMat);win.position.set(0,.27,side*.267);carriage.add(win);}
      for(const x of [-.22,.22]){const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.085,.085,.065,10),wheelMat);wheel.rotation.x=Math.PI/2;wheel.position.set(x,.06,0);carriage.add(wheel);}
      scene.add(carriage);carriageGroups.push(carriage);
    }
    const smoke=[];for(let i=0;i<3;i++){const puff=new THREE.Mesh(new THREE.SphereGeometry(.09+i*.025,8,6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5}));scene.add(puff);smoke.push(puff);}
    function applyAcademyProgress(data){
      growth.forEach(o=>{o.mesh.visible=(data[o.subject]||0)>=o.level;});
      const total=Object.values(data).reduce((a,b)=>a+(Number(b)||0),0);
      townMilestones.forEach(o=>{o.mesh.visible=total>=o.level;});
      fountainJet.visible=total>=4;
      // The academy responds immediately to each completed task: subject lights brighten,
      // while town buildings and the fountain unlock at clear cumulative milestones.
      islandGroups.forEach(g=>{const n=data[g.userData.subject]||0;g.userData.glow.intensity=n?Math.min(2.8,.5+n*.12):.25;});
    }
    window.addEventListener('academyProgress',e=>applyAcademyProgress(e.detail||{}));
function applySubjectTaskStatus(data){villagePeople.forEach(person=>{const subject=person.mesh.userData.subject;if(!subject)return;const status=data[subject];const complete=!!status?.complete;person.mesh.userData.subjectComplete=complete;person.marker.visible=!complete;});}
window.addEventListener('academyTaskStatus',e=>applySubjectTaskStatus(e.detail||{}));
    // Restore construction levels from the learner's saved check-ins.
    try{
      const saved=JSON.parse(localStorage.getItem('primary-school-final-quest-v1')||'{}');
      const done=saved.done||[];const totals={};subjectData.forEach(d=>totals[d.subject]=0);
      const scheduleData=[
        [['國語'],['數學'],['社會'],['休息'],['英文'],['自然'],['國語']],
        [['國語'],['數學'],['數學'],['社會'],['自然'],['國語'],['英文'],['社會']],
        [['自然'],['自然'],['數學'],['桌球'],['午睡'],['社會'],['英文'],['國語'],['數學'],['自然']],
        [['國語'],['國語'],['社會'],['休息'],['英文'],['自然'],['國語']],
        [['數學'],['數學'],['數學'],['桌球'],['午睡'],['社會'],['社會'],['國語'],['國語'],['英文']],
        [['國語'],['國語'],['英文'],['休息'],['數學'],['社會'],['自然']]
      ];
      done.forEach(key=>{const parts=String(key).split('-').map(Number);const subject=scheduleData[parts[0]]?.[parts[1]]?.[0];if(subject&&totals[subject]!==undefined)totals[subject]++;});
      applyAcademyProgress(totals);
      const subjectStatus={};subjectData.forEach(d=>subjectStatus[d.subject]={completed:totals[d.subject]||0,total:scheduleData.reduce((n,day)=>n+day.filter(row=>row[0]===d.subject).length,0)});
      Object.values(subjectStatus).forEach(s=>s.complete=s.total>0&&s.completed>=s.total);applySubjectTaskStatus(subjectStatus);
    }catch(e){console.warn('Could not restore academy growth',e)}

    const raycaster=new THREE.Raycaster(), pointer=new THREE.Vector2();
    let down=null, dragging=false;
    canvas.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,theta,phi};dragging=false;canvas.setPointerCapture(e.pointerId)});
    canvas.addEventListener('pointermove',e=>{
      if(!down)return;
      const dx=e.clientX-down.x,dy=e.clientY-down.y;
      if(Math.abs(dx)+Math.abs(dy)>4)dragging=true;
      if(dragging){theta=down.theta-dx*.008;phi=down.phi+dy*.006;updateCamera();}
    });
    canvas.addEventListener('pointerup',e=>{
      if(!down)return;
      if(!dragging){
        const r=canvas.getBoundingClientRect();
        pointer.x=((e.clientX-r.left)/r.width)*2-1;
        pointer.y=-((e.clientY-r.top)/r.height)*2+1;
        raycaster.setFromCamera(pointer,camera);
        const hits=raycaster.intersectObjects(clickable,true);
        if(hits.length){
          let obj=hits[0].object;while(obj && !obj.userData.npc && !obj.userData.subject)obj=obj.parent;
          if(obj?.userData.npc){
            if(obj.userData.subject&&!obj.userData.subjectComplete){const lines=obj.userData.taskGreetings||['還有任務等著你，趕快去完成吧！'];showNpcDialogue(lines[Math.floor(Math.random()*lines.length)],'task');}
            else{const lines=obj.userData.subjectComplete?obj.userData.completeGreetings:[obj.userData.greeting||'嗨！一起探索魔法學院吧！'];showNpcDialogue(lines[Math.floor(Math.random()*lines.length)],'chat');}
          }
          else if(obj?.userData.subject){
            const chosen=islandGroups.find(g=>g.userData.subject===obj.userData.subject);
            if(chosen){cameraGoal.set(chosen.position.x,.7,chosen.position.z);radiusGoal=11.5;}
            window.dispatchEvent(new CustomEvent('selectSubject',{detail:obj.userData.subject}));
          }
        }
      }
      down=null;
    });
    canvas.addEventListener('wheel',e=>{e.preventDefault();radiusGoal=Math.max(7,Math.min(25,radiusGoal+e.deltaY*.012));},{passive:false});
    let touchDist=0;
    canvas.addEventListener('touchstart',e=>{if(e.touches.length===2)touchDist=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);},{passive:true});
    canvas.addEventListener('touchmove',e=>{if(e.touches.length===2){const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);radiusGoal=Math.max(7,Math.min(25,radiusGoal+(touchDist-d)*.025));touchDist=d;}},{passive:true});

    const clock=new THREE.Clock();
    function animate(){
      requestAnimationFrame(animate);
      const t=clock.getElapsedTime();
      target.lerp(cameraGoal,.045);radius+=(radiusGoal-radius)*.045;updateCamera();
      islandGroups.forEach((g,i)=>{
        g.position.y=Math.sin(t*1.15+i)*.09;
        g.rotation.y=Math.sin(t*.22+i)*.035;
        const active=document.querySelector(`.island[data-subject="${g.userData.subject}"]`)?.classList.contains('active');
        g.userData.glow.intensity=active?1.8:.35;
        g.userData.crystal.rotation.y=t*.65+i;
        g.userData.crystal.rotation.x=Math.sin(t+i)*.25;
        g.userData.crystal.material.emissiveIntensity=active?.9:.28;
      });
      clouds.forEach((c,i)=>{c.position.x+=Math.sin(t*.12+i)*.0009;c.position.z+=Math.cos(t*.1+i)*.0009});
      const trainU=(t*.025)%1;const trainPos=railCurve.getPoint(trainU);const trainTan=railCurve.getTangent(trainU);train.position.copy(trainPos);train.position.y=-.63;train.rotation.y=Math.atan2(trainTan.x,trainTan.z);
      carriageGroups.forEach((carriage,i)=>{const u=(trainU-(i+1)*.018+1)%1;const p=railCurve.getPoint(u);const tangent=railCurve.getTangent(u);carriage.position.set(p.x,-.63,p.z);carriage.rotation.y=Math.atan2(tangent.x,tangent.z);});
      stations.forEach((station,i)=>{station.beacon.rotation.y=t*.7+station.phase;station.beacon.position.y=.55+Math.sin(t*1.7+station.phase)*.07;});
      smoke.forEach((p,i)=>{p.position.set(train.position.x+.28+i*.12,train.position.y+.85+i*.18,train.position.z);p.material.opacity=.45-i*.1;});
      villagePeople.forEach((v,i)=>{const walk=t*.72+v.phase;const dx=Math.sin(walk)*.58,dz=Math.cos(walk*.83)*.48;v.mesh.position.x=v.originX+dx;v.mesh.position.z=v.originZ+dz;v.mesh.position.y=.62+Math.abs(Math.sin(t*2+v.phase))*.075;v.mesh.rotation.y=Math.atan2(Math.cos(walk)*.58,-Math.sin(walk*.83)*.40);v.arms.forEach((arm,j)=>{arm.rotation.z=(j===0?-.48:.48)+Math.sin(t*6+v.phase+j*Math.PI)*.62;});v.marker.position.y=1.12+Math.sin(t*3+v.phase)*.09;v.marker.material.emissiveIntensity=1.2+Math.sin(t*4+v.phase)*.6;});
      castle.rotation.y=Math.sin(t*.25)*.025;
      fountainJet.scale.y=.88+Math.sin(t*2.4)*.16;fountainWater.material.emissive=new THREE.Color(0x16445a);fountainWater.material.emissiveIntensity=.15+Math.sin(t*2)*.12;
      renderer.render(scene,camera);
    }
    function resize(){
      const w=stage.clientWidth,h=stage.clientHeight;
      camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);
    }
    new ResizeObserver(resize).observe(stage);
    updateCamera();animate();
    loading.classList.add('hidden');
    setTimeout(()=>loading.remove(),500);
    window.addEventListener('selectSubject',e=>{
      islandGroups.forEach(g=>{g.userData.glow.intensity=g.userData.subject===e.detail?2:.35});
    });
    window.addEventListener('showAllSubjects',()=>{cameraGoal.set(0,.6,0);radiusGoal=18;});
  } catch(err) {
    console.error('3D map could not start',err);
    loading.textContent='立體地圖載入失敗，請確認網路連線後重新整理。';
  }
}
