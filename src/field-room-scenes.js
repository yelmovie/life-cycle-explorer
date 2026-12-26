import {SORT_CARDS,SORT_BINS} from './field-content.js';
import {reducedMotion} from './game-motion.js';
import {roomPhase} from './field-flow.js';
import {renderObservationRoom} from './field-observation-scenes.js';
import {renderPlantRoom} from './field-plant-scenes.js';
import {renderStoryRoom,storyRoomAssets} from './field-story-scenes.js';
import {renderQuestRoom,questReady,DISCOVERY_MISSIONS} from './field-quests.js';
import {fieldRecords,sortCards} from './field-model.js';
import {FIELD_CHAPTERS,FORM_NAMES,FORM_TRAITS} from './field-content.js';

const ROOM_ART=[['fieldClearing','egg','larva','pupa','adult','leaf','observationLens','timeWheel','lifeScene','lifeNewLeaf','lifeLeaf','lifeLeafBitten','lifeEgg','lifeLarva','lifePupa'],['bg2','vessel','soil','seed0','pot0','pot1','pot2','pot3','watercan','watercanPour','thermometer','heatMat','lamp','timeWheel'],['bg4','dry','pale','paleRecover1','paleRecover2','dryRecover1','pot3','watercan','lamp','shade','lightSensor','moistureSensor','timeWheel'],['gardenSeasons','egg','larva','pupa','adult','puppy','dogYoung','dog','timeWheel','seasonCompass','appleSpring','appleSummer','apple','winter','balsam','balsamDry','balsamSprout','balsamSeeds','balsamSeedPile','appleSeeds','rose'],['towerRoomSleep','towerRoomAwake','towerEvidenceBoard',...storyRoomAssets]];
const QUEST_ART=[['leaf','pupa','egg','larva','adult'],['vessel','pot0'],['pot3','pale'],['appleSpring','balsamSprout','storyCamera'],['storyCamera']];
export const fieldRoomAssets=ctx=>[...new Set([...ROOM_ART[ctx.s.field.active],...(ctx.s.field.active===3?SORT_CARDS.map(c=>c.art).filter(Boolean):[]),...QUEST_ART[ctx.s.field.active],FIELD_CHAPTERS[ctx.s.field.active].art,'paperCard','rewardRays'])];
const names={water:'물',warm:'온도',light:'빛'}, seasons=['첫봄','여름','가을','겨울','다음 봄'];
const APPLES=['appleSpring','appleSummer','apple','winter','appleSpring'],BALSAMS=['balsamSprout','balsam','balsamSeeds','balsamDry','balsamSprout'];
export function renderFieldRoom(v,ctx){
 const f=ctx.s.field,c=f.active,q=f.chapters[c],phase=roomPhase(f),act=(type,payload={})=>ctx.emit('act',{type,payload});
 const target=(x,y,w,h,id,label)=>v.drop(x,y,w,h,id,label,()=>ctx.emit('target',id));
 const tool=(key,x,y,kind,data={},label='')=>{const o=v.pic(key,x,y,115);v.draggable(o,kind,data,label||key);return o;};
 // A garden name tag: pointed paper tag with an eyelet and a string loop.
 const tagShape=(text,x,y)=>{const g=v.add.graphics().fillStyle(0xfff4cf).lineStyle(3,0x8a6a35).beginPath().moveTo(-58,-30).lineTo(42,-30).lineTo(66,0).lineTo(42,30).lineTo(-58,30).closePath().fillPath().strokePath();g.fillStyle(0x8a6a35).fillCircle(46,0,6).lineStyle(2,0xb2945a).strokeEllipse(76,-10,30,40);return v.add.container(x,y,[g,v.text(-8,0,text,26,96,'#4a3a1a')]).setSize(150,64).setAngle(-6);};
 const nameTag=(text,x,y,data)=>{const o=tagShape(text,x,y);v.draggable(o,'tag',data,text+' 이름표 옮기기');return o;};
 const check=(x,y,yes)=>{if(yes)v.text(x,y,'✓',35,50,'#21573b');};
 // The garden art already paints two easel boards, so plants sit on them without an extra paper card.
 const plant=(key,x,y,size=260)=>{v.shadow(x,y+size*.40,size*.65);return v.pic(key,x,y,size,size);};
 const line=(x1,y1,x2,y2)=>v.add.graphics().lineStyle(5,0xffe8a9,.9).lineBetween(x1,y1,x2,y2);
 const tag=(x,y,text)=>v.label(x,y,text,22,250);
 const dayDial=(key,x,y,value,max,type,payload={},labels)=>{v.dial(key,x,y,value,max,'dial',labels);ctx.ui.dial={type,payload};};
 // One plant's year as small photos on a tag line. An unbroken line means the
 // same plant lived on; for balsam the line breaks into a seed arrow before the
 // new B-02 sprout, so a new generation is visible, not just told.
 const yearStrip=(id,x,y,steps,{current=-1,shown=()=>true,gap=70,endsOnly=false}={})=>{
  const apple=id==='apple',arts=apple?APPLES:BALSAMS,xs=steps.map((_,i)=>x+(i-(steps.length-1)/2)*gap),by=y+44,line=v.add.graphics();
  for(let i=0;i<steps.length-1;i++){
   // How the next spring joins the line is what the learner works out, so it stays open until then.
   if(!shown(steps[i])||!shown(steps[i+1])||steps[i+1]===4&&!q.classifications[id])continue;
   if(apple||steps[i+1]!==4){line.lineStyle(6,0x5d8a4a,.95).lineBetween(xs[i],by,xs[i+1],by);continue;}
   for(let t=.15;t<.75;t+=.2)line.lineStyle(4,0x9b6a3a).lineBetween(xs[i]+(xs[i+1]-xs[i])*t,by,xs[i]+(xs[i+1]-xs[i])*(t+.1),by);
   line.fillStyle(0x9b6a3a).fillTriangle(xs[i+1]-24,by-7,xs[i+1]-24,by+7,xs[i+1]-12,by);
  }
  steps.forEach((n,i)=>{
   const sx=xs[i],on=n===current;
   v.add.graphics().fillStyle(0xfffbed,.96).fillRoundedRect(sx-27,y-27,54,54,10).lineStyle(on?4:2,on?0xd39b36:0xb9a676).strokeRoundedRect(sx-27,y-27,54,54,10);
   if(!shown(n)){v.text(sx,y,'?',24,40,'#8a7a55');return;}
   v.pic(arts[n],sx,y,48,48);
   // On a phone neighbouring tags would run together, so only the first and last are drawn.
   if(endsOnly&&i>0&&i<steps.length-1)return;
   const chip=n===4&&!q.classifications[id]?'?':apple?'A-01':n===4?'B-02':n===3?'씨앗':'B-01',seed=!apple&&n===3,born=!apple&&n===4&&!!q.classifications[id];
   v.add.graphics().fillStyle(born?0xd6ecc9:seed?0xf6e2c8:0xfff4cf).fillRoundedRect(sx-27,by-12,54,24,8).lineStyle(2,born?0x3f7a4e:0x8a6a35).strokeRoundedRect(sx-27,by-12,54,24,8);
   v.text(sx,by,chip,15,52,born?'#21573b':seed?'#7a3f1c':'#4a3a1a');
  });
 };
 if(phase==='discovery'){renderQuestRoom(v,ctx);return;}
 if(phase==='ready'){
  v.pic(c===4?'guideStory':'guideCare',370,440,370,440);const art=FIELD_CHAPTERS[c].art;
  const rays=v.pic('rewardRays',800,360,520).setAlpha(.85);
  const reward=v.pic(art,800,360,280);v.shadow(800,510,260);
  if(!reducedMotion(ctx.s.settings))v.tweens.add({targets:rays,angle:360,duration:24000,repeat:-1});
  // Each line hangs under the one before it: a long name or use wraps downward instead of onto its neighbour.
  let foot=516;const under=(text,size,width)=>{const tag=v.label(800,0,text,size,width);tag.y=foot+tag.height/2;foot+=tag.height+6;};
  under(FIELD_CHAPTERS[c].reward,38,530);if(v.screenScale()>=.7)under(FIELD_CHAPTERS[c].use,24,530);
  if(questReady(f,c))under('✓ '+DISCOVERY_MISSIONS[c].name+' 도장',23,600);
  if(!reducedMotion(ctx.s.settings))v.tweens.add({targets:reward,y:340,duration:1300,yoyo:true,repeat:-1});return;
 }
 if(c===0){renderObservationRoom(v,ctx,phase);return;}
 if(c===1||c===2){renderPlantRoom(v,ctx,phase);return;}
 if(c===3){
  if(phase==='animals'||phase==='animal-birth'){
   // Centres of the two easel boards painted in the garden background.
   const BX=[452,825],a=q.animals,reused=phase==='animals'&&[0,3].every(n=>a.butterfly.photos.includes(n));
   if(phase==='animal-birth'){
    // One name tag follows the mother from her own birth to now. Her line ends before the baby, and the learner picks the baby's tag.
    const tagged=q.generation==='different',still=reducedMotion(ctx.s.settings)||tagged||!!ctx.ui.misses,tag=(name,n)=>v.screenScale()<.7?String(n):name+' '+n;
    for(const [i,[mother,baby,name,line,size]] of [['adult','egg','나비',['egg','larva','pupa','adult'],[190,62]],['dog','puppy','개',['puppy','dogYoung','dog'],[180,130]]].entries()){
     const x=BX[i],gap=66,xs=[...line,baby].map((_,n)=>x+(n-line.length/2)*gap),y=510,by=y+44,last=line.length;
     v.label(x,205,i?'어미 개와 강아지':'어미 나비와 새 알',25,330);
     v.pic(mother,x-72,345,size[0]);const child=[v.pic(baby,x+98,i?380:395,size[1])];
     const string=v.add.graphics(),draw=t=>{string.clear().lineStyle(7,0x5d8a4a,.95).lineBetween(xs[0],by,xs[0]+(xs[last-1]-xs[0])*t,by);};
     const chip=(cx,text,born)=>[v.add.graphics().fillStyle(born?0xd6ecc9:0xfff4cf).fillRoundedRect(cx-31,by-14,62,28,8).lineStyle(2,born?0x3f7a4e:0x8a6a35).strokeRoundedRect(cx-31,by-14,62,28,8),v.text(cx,by,text,16,62,born?'#21573b':'#4a3a1a')];
     const box=(cx,key)=>[v.add.graphics().fillStyle(0xfffbed,.96).fillRoundedRect(cx-29,y-29,58,58,10).lineStyle(2,0xb9a676).strokeRoundedRect(cx-29,y-29,58,58,10),v.pic(key,cx,y,key==='egg'?26:50)];
     line.forEach((key,n)=>box(xs[n],key));chip(xs[0],tag(name,1));chip(xs[last-1],tag(name,1));
     child.push(...box(xs[last],baby),...chip(xs[last],tagged?tag(name,2):ctx.ui.lock?tag(name,1):'?',tagged));
     if(i)v.lookAt('birth-line',(xs[0]+xs[last])/2,532,xs[last]-xs[0]+66,104);
     if(!tagged)target(x+98,380,170,170,'baby',(i?'강아지':'새 알')+'에게 이름표 달기');
     draw(still?1:0);
     if(!still){child.forEach(o=>o.setAlpha(0));const t={v:0};v.tweens.add({targets:t,v:1,duration:1500,delay:400,ease:'Sine.easeInOut',onUpdate:()=>draw(t.v),onComplete:()=>v.tweens.add({targets:child,alpha:1,duration:450})});}
    }
    if(tagged){const said=v.label(640,640,'어미의 이름표 줄은 아기에게 이어지지 않아.\n아기는 새 이름표를 달아.',24,900);said.y=Math.max(640,592+said.height/2);return;}
    ctx.ui.birthTags??=Math.random()<.5?[1,2]:[2,1];
    ctx.ui.birthTags.forEach((n,i)=>v.draggable(tagShape(String(n),540+i*200,655),'birth-tag',{n},n+'번 이름표 옮기기'));
    return;
   }
   v.label(BX[0],205,reused?'나비의 숲에서 본 나비':'나비의 시간',25,345);v.label(BX[1],205,'개의 시간',26,300);
   if(reused){
    for(const [i,id] of ['egg','larva','pupa','adult'].entries()){
     const x=BX[0]+(i%2?91:-91),y=285+Math.floor(i/2)*141;
     v.pic(id,x,y,id==='egg'?52:120,105);
     v.text(x,y+62,FORM_NAMES[id],19,124);
    }
    v.label(BX[0],554,'내가 관찰한 한살이',21,300);
   }else v.pic(['egg','larva','pupa','adult'][a.butterfly.step],BX[0],345,a.butterfly.step===0?160:230);
   v.pic(['puppy','dogYoung','dog'][a.dog.step],BX[1],345,250,230);
    if(!reused)v.dial('timeWheel',BX[0],598,a.butterfly.step,3,'animal-dial-butterfly',['알','애벌레','번데기','어른벌레'],168);
   v.dial('timeWheel',BX[1],598,a.dog.step,2,'animal-dial-dog',['갓 태어난 강아지','어린 개','다 자란 개'],168);
   return;
  }
  if(['tags','seasons','plant-identity'].includes(phase)){
   const tying=phase==='plant-identity',step=tying?4:q.season,balsamNew=step===4&&phase!=='tags';
   plant(APPLES[step],452,335,265);
   // Next spring: last year's B-01 plant is gone (a faded husk with its old tag); the sprout beside it is new.
   if(balsamNew){v.pic('balsamDry',730,410,110).setAlpha(.38);tagShape('B-01',738,470).setScale(.55).setAngle(16).setAlpha(.7);plant('balsamSprout',870,355,200);}
   else plant(BALSAMS[step],825,345,240);
   target(452,330,320,300,'plant-apple','사과나무 이름표');target(825,330,320,300,'plant-balsam','봉선화 이름표');
   const bornTag=q.classifications.balsam==='new'?'B-02':'?';
   v.label(452,205,'사과나무'+(q.tags.includes('apple')?' · A-01':''),27,340);v.label(825,205,'봉선화'+(q.tags.includes('balsam')&&!balsamNew?' · B-01':''),27,340);
   // Tags already hung show on the plant; unused tags wait in the tray below.
   if(q.tags.includes('apple'))tagShape('A-01',548,250);if(q.tags.includes('balsam'))tagShape(balsamNew?bornTag:'B-01',915,250);
   if(phase==='tags'){v.label(640,535,'이름표 ↓',23,200);if(!q.tags.includes('apple'))nameTag('A-01',540,610,{plant:'apple'});if(!q.tags.includes('balsam'))nameTag('B-01',740,610,{plant:'balsam'});return;}
   if(tying){
    // The loose end of the spring plant's tag line is carried (or a source is tapped) to last winter's plant or to the seeds.
    for(const [id,x,name,rootX,rootY,winterArt,seedArt] of [['apple',452,'사과나무',452,452,'winter','appleSeeds'],['balsam',825,'봉선화',870,440,'balsamDry','balsamSeedPile']]){
     v.lookAt('line-'+id,x,330,320,300);
     const answer=q.classifications[id],sources=[['same',x-88,winterArt,'지난겨울 모습'],['new',x+88,seedArt,'떨어진 씨앗']],sy=572;
     const string=v.add.graphics().setDepth(3),tie=(tx,ty,color=0xb2945a)=>string.clear().lineStyle(7,color,.95).lineBetween(rootX,rootY,tx,ty);
     for(const [value,sx,art,caption] of sources){
      v.paper(sx,sy,164,150);v.pic(art,sx,sy-14,112);v.text(sx,sy+56,v.screenScale()<.7?caption.split(' ').at(value==='same'?0:-1):caption,18,156);
      if(!answer)v.drop(sx,sy,164,150,id+'-'+value,name+': '+caption+'에 잇기',()=>act('plant-classify',{plant:id,answer:value}));
     }
     if(answer){const [,sx]=sources.find(([value])=>value===answer);tie(sx,sy-68,0x5d8a4a);v.label(x,680,answer==='same'?'✓ 작년 그 나무야 · A-01':'✓ 새로 자란 봉선화야 · B-02',21,345);continue;}
     const end=v.add.container(x,sy-70,[v.add.circle(0,0,24,0xfff4cf).setStrokeStyle(5,0x8a6a35),v.text(0,0,'줄',18,40,'#4a3a1a')]).setSize(56,56).setDepth(6);
     v.draggable(end,'line',{plant:id},name+' 이름표 줄 끝 옮기기');
     tie(end.x,end.y);v.time.addEvent({delay:16,loop:true,callback:()=>tie(end.x,end.y)});
    }
    return;
   }
   // Each plant's year sits under its easel, so last year and this year are compared side by side.
   const shown=id=>n=>n<=step||q.plantPhotos.includes(`${id}-${n}`);
   yearStrip('apple',452,525,[0,1,2,3,4],{current:step,shown:shown('apple')});yearStrip('balsam',825,525,[0,1,2,3,4],{current:step,shown:shown('balsam')});
   dayDial('seasonCompass',1115,470,step,4,'season',{},seasons);
   // The season dial runs by itself and #objective carries the question, so the canvas adds no sentence here.
   return;
  }
  if(phase==='transfer'){
   // 생물 탐정 분류: unsorted cards on top, two answer boxes below. A replay may deal animals instead of plants.
   const cards=sortCards(q),group=cards[0].group,left=cards.filter(x=>q.transfers[x.id]!==x.bin);
   v.label(640,205,`${group==='plant'?'사과나무처럼 살까, 봉선화처럼 살까?':'나비처럼 태어날까, 개처럼 태어날까?'}  ${cards.length-left.length}/${cards.length}`,24,1000);
   const card=(x,y,c,small=false)=>{
    const w=small?96:150,h=small?104:170,g=v.add.graphics().fillStyle(0xfffbed).fillRoundedRect(-w/2,-h/2,w,h,14).lineStyle(3,0x8a6a35).strokeRoundedRect(-w/2,-h/2,w,h,14);
    const parts=[g];
    if(c.art&&v.textures.exists(c.art))parts.push(v.pic(c.art,0,small?-12:-18,small?70:118),v.text(0,h/2-(small?16:24),c.name,small?18:23,w-10));
    else parts.push(v.text(0,0,c.name,small?22:32,w-12));
    return v.add.container(x,y,parts).setSize(w,h);
   };
   left.forEach((c,i)=>{const o=card(640+(i-(left.length-1)/2)*172,345,c);v.draggable(o,'sort',{card:c.id},c.name+' 카드 옮기기');});
   SORT_BINS[group].forEach(([bin,title],i)=>{
    const x=i?885:395,y=600,w=440,h=200;
    v.add.graphics().fillStyle(0xfffbed,.88).fillRoundedRect(x-w/2,y-h/2,w,h,18);v.dashedBox(x,y,w,h);
    v.label(x,y-h/2,title,24,420);
    target(x,y,w,h,'sort-'+bin,title+' 상자');
    // The garden plants the child just tracked are the worked example for each box.
    const example=bin==='many'?'apple':'balsam',sorted=cards.filter(c=>q.transfers[c.id]===bin);
    // Centre the example strip and any sorted cards together inside the box.
    const stripW=188,total=stripW+(sorted.length?20+sorted.length*100-4:0),sx=x-total/2+stripW/2;
    const strip=(cx,cy)=>{
     if(group==='plant')yearStrip(example,cx,cy-8,[0,3,4],{gap:64,endsOnly:v.screenScale()<.7});
     else for(const [key,dx,size] of i?[['dog',-46,96],['puppy',46,70]]:[['adult',-46,92],['egg',46,46]])v.pic(key,cx+dx,cy+6,size);
     if(v.screenScale()>=.7)v.text(cx,cy+70,group==='plant'?example==='apple'?'예: 사과나무':'예: 봉선화':i?'예: 개와 강아지':'예: 나비와 알',18/Math.min(1,v.screenScale()),230,'#4a3a1a');
    };
    strip(sx,y);
    // The whole box is an answer, so the strip to look at again comes up large beside the cards, away from both boxes.
    if(ctx.ui.lock?.look==='box-'+bin){
     const bx=i?1066:214,by=345,[w,h,k,up]=v.screenScale()<.7?[240,120,1,8]:[276,180,1.3,23];v.paper(bx,by,w,h);const from=v.children.length;strip(bx,by-up);
     v.add.container(bx*(1-k),by*(1-k),v.children.getChildren().slice(from)).setScale(k);
     v.lookAt('box-'+bin,bx,by,w,h);
    }
    sorted.forEach((c,n)=>card(sx+stripW/2+20+48+n*100,y+18,c,true));
   });
   return;
  }
 }
 if(c===4){renderStoryRoom(v,ctx,phase);return;}
}
