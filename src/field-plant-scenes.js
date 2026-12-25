import {reducedMotion} from './game-motion.js';
import {seedObservation,careTimeLabels,seedExpectation,CARE_SIGNS} from './field-model.js';
import {autoPlayRoom,autoStep,autoCarry} from './field-autoplay.js';

// Plant rooms keep the specimens at the same baseline. Every drag also has
// a labelled tap path; visual size never determines the seed's hit area.
export function renderPlantRoom(v,ctx,phase){
 const f=ctx.s.field,c=f.active,q=f.chapters[c],act=(type,payload={})=>ctx.emit('act',{type,payload});
 const reduced=reducedMotion(ctx.s.settings);
 const observationMat=(x,y,w,h)=>v.paper(x,y,w,h);
 const card=(x,y,w,h)=>v.paper(x,y,w,h);
 // A card that grows with its caption, since the 20px reading floor can make two lines taller than the design.
 const cardText=(x,y,w,h,message)=>{const t=v.text(x,y,message,23,w-20).setDepth(2);card(x,y,w,Math.max(h,t.height+16));return t;};
 const label=(x,y,text,size=23,w=270)=>v.label(x,y,text,size,w);
 const button=(x,y,w,text,fn,active=false)=>{
  const face=v.add.graphics();
  const caption=v.text(x,y,text,23,w-20,active?'#fffbea':'#254d3b'),height=Math.max(64,caption.height+16);
  face.fillStyle(0x244d3d,.94).fillRoundedRect(x-w/2,y+4-height/2,w,height,16).fillStyle(active?0x3c7353:0xfffbee,.98).fillRoundedRect(x-w/2,y-height/2,w,height,16).lineStyle(2,active?0x2e5c41:0x829779).strokeRoundedRect(x-w/2,y-height/2,w,height,16);
  v.click(x,y,w,height+4,fn,text);return face;
 };
 const tool=(key,x,y,kind,data,text,size=100)=>{
  const o=v.pic(key,x,y,size);v.draggable(o,kind,data,text);
  // The bean is intentionally tiny, so enlarge only its invisible hit area.
  if(size<64&&o.setInteractive){const area=new globalThis.Phaser.Geom.Rectangle(o.width/2-32/o.scaleX,o.height/2-32/o.scaleY,64/o.scaleX,64/o.scaleY);o.setInteractive(area,globalThis.Phaser.Geom.Rectangle.Contains);}
  return o;
 };
 const drop=(x,y,w,h,id,text)=>v.drop(x,y,w,h,id,text,()=>ctx.emit('target',id));
 const specimen=(key,x,y,size=280)=>{v.shadow(x,y+size*.42,size*.63);return v.pic(key,x,y,size,size);};
 // Both plant-room headlines already say the time runs by itself, so the dial keeps only its day label.
 const dial=(x,y,value,max,type,labels)=>{v.dial('timeWheel',x,y,value,max,'dial',labels).instruction?.destroy();ctx.ui.dial={type,payload:{}};};
 const fadeSpecimen=(key,x,y,size,id,frame)=>{
  const next=specimen(key,x,y,size);ctx.ui.plantFrames||={};const previous=ctx.ui.plantFrames[id];ctx.ui.plantFrames[id]={key,frame};
  if(previous&&previous.key!==key&&previous.frame!==frame&&!reduced){const old=v.pic(previous.key,x,y,size,size);next.setAlpha(0);v.tweens.add({targets:old,alpha:0,duration:320,onComplete:()=>old.destroy()});v.tweens.add({targets:next,alpha:1,duration:320});}
  return next;
 };
 const thermo=(x,y,temp,h=140)=>{
  // In the 1024px art the tube runs from 0°C at y=684 to 30°C at y=208; the bulb top is y=770.
  const s=(h+90)/1024,art=v.pic('thermometer',0,0,h+90),g=v.add.graphics(),txt=v.text(0,-(h+90)/2-14,temp+'°C',24,100,'#a8352b');
  const draw=t=>{const top=(684-476*Math.min(1,Math.max(0,t/30))-512)*s,bottom=(770-512)*s;g.clear().fillStyle(0xd23a2e).fillRect(-6*s*1.6,top,12*s*1.6,bottom-top);};
  draw(temp);const c=v.add.container(x,y,[art,g,txt]).setSize(80,h+90);
  c.setTemp=t=>{draw(t);txt.setText(Math.round(t)+'°C');return c;};return c;
 };
 // The glass pot already shows its roots: a big round lens in place of the pot enlarges the soil half of the same picture.
 const rootLens=(key,x,y)=>{
  const R=108,S=540,shape=v.make.graphics({add:false}).fillStyle(0xffffff).fillCircle(x,y,R);v.worldMasks.push(shape);
  v.add.circle(x,y,R,0xfffbed).setDepth(2);v.pic(key,x,y-S*.17,S).setDepth(2).setMask(shape.createGeometryMask());
  v.add.circle(x,y,R).setStrokeStyle(8,0xb88a3a).setDepth(2);
 };
 const check=(yes,text)=>`${yes?'✓':'○'} ${text}`;
 if(c===1&&phase==='reason'){
  const r=q.rounds[q.round],names={a:'A만 싹이 날 거야',b:'B만 싹이 날 거야',both:'둘 다 싹이 날 거야',neither:'둘 다 싹이 안 날 거야',unsure:'아직 모르겠어'};
  // Three picture cards let the learner compare A with B; in the water test they take the prediction's place after a miss.
  if(r.variable==='warm'||ctx.ui.misses){
   v.lookAt('conditions',275,302,308,165);
   [['물','watercan','water'],['온도','thermometer','warm'],['흙','soil']].forEach(([name,art,key],i)=>{
    const x=275+(i-1)*103,roomy=v.screenScale()>=.9;card(x,302,98,165);v.text(x,241,name,21,90);
    for(const [side,dx] of [['a',-23],['b',23]]){
     const on=!key||r.run[side][key],icon=v.pic(art,x+dx,298,42).setDepth(5).setAlpha(key==='water'&&!on?.28:1);
     if(key==='warm'&&!on)icon.setTint(0x8ec5f0);
     if(key==='water'&&on)v.add.ellipse(x+dx+15,312,9,13,0x4fa9c7).setDepth(6);
     if(roomy)v.text(x+dx,354,side.toUpperCase()+(key?'\n'+(key==='water'?(on?'있음':'없음'):on?'22°C':'5°C'):''),17,48);
    }
   });
  }else{card(275,302,300,165);label(275,302,'내 첫 예상\n'+names[r.run.prediction],24,275);}
  const days=[0,r.photos.find(d=>d>=2&&d<=4),r.photos.find(d=>d>=6)];
  days.forEach((day,i)=>{const x=590+i*235;observationMat(x,302,215,165);for(const[side,dx]of [['a',-43],['b',43]]){const frame=seedObservation({...r,day},side);v.pic('pot'+frame.level,x+dx,290,84,100);v.text(x+dx,335,side.toUpperCase(),18,60);}label(x,367,day+'일 노트 사진',20,180);});
  // The last day's photo shows both pots side by side.
  v.lookAt('pots',1060,302,215,165);
  // One placement answers both questions: which pot sprouted, and which condition was different.
  // The reflection on the first prediction follows from the learner's own choice, so it is told, not asked.
  const lastDay=days[2],done=r.reason===r.variable&&r.report?.result==='b';
  const pots={a:360,b:920};
  for(const side of ['a','b']){
   const x=pots[side],frame=seedObservation({...r,day:lastDay},side);
   observationMat(x,575,300,190);
   v.pic('pot'+frame.level,x,560,110,130);
   v.text(x,648,`화분 ${side.toUpperCase()} · ${lastDay}일`,20,260);
   if(!done)drop(x,575,300,190,'reason-'+side,`화분 ${side.toUpperCase()}에 꼬리표 붙이기`);
  }
  if(done){
   label(920,455,'✓ '+(r.variable==='water'?'물을':'온도를')+' 다르게 했어',22,300);
   label(640,712,r.variable==='water'?{same:'처음 예상과 같았어!',changed:'처음 예상과 달랐지만, 사진으로 확인했어.',unsure:'처음엔 몰랐지만, 사진으로 알아냈어.'}[seedExpectation(r)]:'물은 같게, 온도만 다르게 두었어.',23,900);
  }else{
   label(640,445,'싹이 난 화분에 ‘다르게 둔 조건’ 꼬리표를 붙여 줘.',24,900);
   for(const [i,[reason,text]] of [['water','물을 다르게 했어'],['warm','온도를 다르게 했어']].entries()){
    const y=540+i*80,g=v.add.graphics().fillStyle(0xfff4cf).lineStyle(3,0x8a6a35).fillRoundedRect(-100,-30,200,60,14).strokeRoundedRect(-100,-30,200,60,14);
    const tag=v.add.container(640,y,[g,v.text(0,0,text,21,186,'#4a3a1a')]).setSize(200,60);
    v.draggable(tag,'seed-reason',{reason},text+' 꼬리표 옮기기');
   }
  }
  return true;
 }
 if(c===1){
  const r=q.rounds[q.round],started=!!r.run,day=started?r.day:0,variable=r.variable;
  const positions={a:390,b:790};
  // The soil is viewed from above, inside the rim of vessel.webp.
  const soilY=337;
  // When both pots look the same (day 0), one caption between them says it once.
  const potCaption=side=>{const o=seedObservation(r,side);return o.detail;},oneCaption=potCaption('a')===potCaption('b');
  for(const side of ['a','b']){
   const x=positions[side],p=r.prepared[side],state=seedObservation(r,side),cond=state.condition;
   observationMat(x,405,330,310);
   if(variable==='warm'&&cond.warm&&side==='b')v.pic('heatMat',x,505,250,150);
   // A phone in landscape keeps only the pot's name, and its captions move below the condition cards.
   const small=v.screenScale()<.7;label(x,small?222:240,`화분 ${side.toUpperCase()}${small?'':side==='a'?' · 그대로':' · 바꿔 보기'}`,27,325);
   if(phase==='design'&&side==='b')drop(x,405,285,290,'pot-b','화분 B에 선택한 도구 놓기');
   if(started){if(phase==='grow'&&ctx.ui.crossSection)rootLens('pot'+state.level,x,368);else fadeSpecimen('pot'+state.level,x,410,280,`seed-${q.round}-${side}`,day);if(!oneCaption||side==='a')label(oneCaption?(positions.a+positions.b)/2:x,small?652:630,potCaption(side),21,340).setDepth(3);}
   else{
    specimen('vessel',x,410,280);
    if(p.soil){
     v.add.ellipse(x,soilY,118,43,cond.water?0x3a2718:0x614a32);
     if(cond.water)v.add.ellipse(x-19,soilY-6,48,8,0xa9dcea,.55);
     for(let n=0;n<p.seeds;n++)v.pic('seed0',x-34+n*34,soilY-1,24);
    }
   }
   if(phase==='prepare'){
    const ready=p.soil&&p.seeds===3;
    if(ready)label(x,565,'✓ 같은 흙 · 콩 세 알',23,305);
    else button(x,565,300,'같은 흙과 콩 세 알 넣기',()=>act('seed-prepare',{side,soil:true,seeds:3}));
   }
  }
  // One card per condition with A's picture on the left and B's on the right: the changed one turns gold and says 「다름」.
  // Small screens enlarge every letter, so there the unchanged cards keep only their name and the A/B captions are left out.
  if(phase!=='prepare'){
   const a=seedObservation(r,'a').condition,b=seedObservation(r,'b').condition,roomy=v.screenScale()>=.9;
   const rows=[['물','watercan',a.water?'있음':'없음',b.water?'있음':'없음'],['온도','thermometer',a.warm?'22°C':'5°C',b.warm?'22°C':'5°C'],['흙','soil','',''],['콩','seed0','',''],['빛·공기','lamp','','']];
   rows.forEach(([name,art,va,vb],i)=>{
    const x=292+i*146,y=551,same=va===vb;
    v.add.graphics().fillStyle(same?0xfffbed:0xffefb8,.97).fillRoundedRect(x-69,y-51,138,102,14).lineStyle(same?2:5,same?0x5f7d45:0xd39b36).strokeRoundedRect(x-69,y-51,138,102,14).setDepth(4);
    v.text(x,y-(roomy?34:28),roomy||!same&&v.screenScale()>=.7?`${name} ${same?'같음':'다름'}`:name,20,130,same?'#356c47':'#8a5a12').setDepth(5);
    for(const [side,dx,value] of [['A',-34,va],['B',34,vb]]){
     const px=x+dx,py=y+(roomy?1:18),icon=v.pic(art,px,py,art==='seed0'?28:48).setDepth(5).setAlpha(value==='없음'?.28:1);
     if(value==='5°C')icon.setTint(0x8ec5f0);
     if(value==='있음')v.add.ellipse(px+19,py+15,10,14,0x4fa9c7).setDepth(6);
     if(roomy)v.text(px,y+37,value?side+' '+value:side,17,68,value==='5°C'?'#2f6f9f':value==='22°C'?'#a8352b':undefined).setDepth(5);
    }
   });
  }
  if(phase==='prepare'){
   const mx=1115;
   observationMat(mx,420,225,320);v.text(mx,296,'똑같은 재료',24,200);
   v.pic('soil',mx,395,145);
   for(let n=0;n<3;n++)v.pic('seed0',mx-42+n*42,468,32);
   label(mx,535,'같은 흙 · 콩 세 알',21,210);
   label(590,650,'A와 B의 재료가 같아야 한 조건만 비교할 수 있어.',22,760);
   autoPlayRoom(v,ctx,()=>{
    const side=['a','b'].find(k=>!r.prepared[k].soil||r.prepared[k].seeds<3);if(!side)return;
    autoStep(v,ctx,450,()=>act('seed-prepare',{side,soil:true,seeds:3}));
   });
  }
  if(phase==='design'&&ctx.ui.waterFx){
   ctx.ui.waterFx=false;const x=positions.b;
   if(!reduced){
    // Align the painted stream with the soil, then animate drops from its spout.
    const canSize=190,can=v.pic('watercanPour',x+98,soilY-88,canSize).setDepth(40).setAlpha(0);
    v.tweens.add({targets:can,alpha:1,x:x+88,duration:350,onComplete:()=>{
     for(let i=0;i<22;i++){
      const d=v.add.ellipse(can.x-canSize*.23+(Math.random()-.5)*8,can.y+canSize*.05,7,12,0x6dbbd1).setDepth(39).setAlpha(0);
      const landingX=x+9+Math.random()*18,landingY=soilY-5+Math.random()*7;
      v.tweens.add({targets:d,alpha:{from:.9,to:.9},x:landingX,y:landingY,delay:i*55,duration:350,onComplete:()=>{
       d.destroy();
       const splash=v.add.ellipse(landingX,landingY,14,5,0xa9dcea,.8).setDepth(39);
       v.tweens.add({targets:splash,scaleX:2.4,alpha:0,duration:350,onComplete:()=>splash.destroy()});
      }});
     }
     v.tweens.add({targets:can,alpha:0,delay:1500,duration:350,onComplete:()=>can.destroy()});
    }});
   }
  }
  if(['design','grow'].includes(phase)&&ctx.ui.tempFx){
   ctx.ui.tempFx=false;const x=positions.b;
   if(!reduced){
    const glow=v.add.circle(x,410,150,0xffb347,0).setDepth(38),th=thermo(x+120,360,5,170).setDepth(40).setAlpha(0),t={v:5};
    v.tweens.add({targets:th,alpha:1,duration:250});
    v.tweens.add({targets:glow,fillAlpha:.32,duration:600,yoyo:true,repeat:1,onComplete:()=>glow.destroy()});
    v.tweens.add({targets:t,v:22,delay:250,duration:1300,ease:'Sine.easeInOut',onUpdate:()=>th.setTemp(t.v)});
    for(let i=0;i<3;i++){const w=v.add.text(x-40+i*40,470,'〰',{fontSize:'34px',color:'#e0782f'}).setOrigin(.5).setDepth(39).setAlpha(0);v.tweens.add({targets:w,y:330,alpha:{from:.9,to:0},delay:300+i*220,duration:1100,repeat:1,onComplete:()=>w.destroy()});}
    v.tweens.add({targets:th,alpha:0,delay:2300,duration:350,onComplete:()=>th.destroy()});
   }
  }
  if(phase==='design'){
   const changed=r.b.water&&r.b.warm;
   const changer=variable==='water'?tool('watercan',1060,340,'seed-condition',{key:variable},'B의 물 조건 바꾸기',95):thermo(1060,310,changed?22:5,100);
   if(variable!=='water')v.draggable(changer,'seed-condition',{key:variable},'B의 온도 조건 바꾸기');
   // Autoplay changes only B's condition; the prediction stays the learner's choice.
   autoPlayRoom(v,ctx,()=>{if(!r.b[variable])autoStep(v,ctx,700,()=>autoCarry(v,ctx,changer,positions.b+60,330,()=>act('seed-condition',{side:'b',key:variable,value:true})));});
   button(1060,438,245,variable==='water'?(changed?'✓ B에 물을 주었어':'① B에 물 주기'):(changed?'✓ B를 22°C로 맞췄어':'① B를 22°C로 올리기'),()=>act('seed-condition',{side:'b',key:variable,value:true}),changed);
   // Once B is changed the picture strip shows the difference (its values need the roomy layout), so the label would only repeat it.
   if(!changed||v.screenScale()<.9)label(1060,540,variable==='warm'?(changed?'A 5°C · B 22°C\n두 화분의 차이: 온도':'콩은 20~25°C에서\n싹이 잘 터.'):changed?'두 화분의 차이: 물':'먼저 B의 조건을\n바꿔 줘.',22,270);
   // One task at a time: the prediction row appears after step ① (or when a prediction is already saved).
   if(variable==='water'&&(changed||r.prediction)){label(640,650,'② 어느 쪽에서 싹이 날까?',22,950);
   const predictions=[['a','A만'],['b','B만'],['both','둘 다'],['neither','둘 다 안 틈'],['unsure','아직 모르겠어']];
   predictions.forEach(([id,title],i)=>button(220+i*210,704,192,title,()=>act('seed-predict',{choice:id}),r.prediction===id));}
   else if(variable!=='water')label(640,660,'B를 따뜻하게 하면 바로 실험이 시작돼.',22,950);
  }
  if(phase==='grow'){
   dial(1070,397,day,7,'seed-day');
   if(r.photos.length)label(v.screenScale()<.7?1092:1065,v.screenScale()<.7?640:582,`노트에 남은 날\n${r.photos.map(n=>n+'일').join(' · ')}`,21,275);
   // The roomy picture strip says 「같음」 on each card; the small layout shows names only, so it keeps the sentence.
   if(v.screenScale()>=.7)label(650,190,'씨앗 종류와 환경에 따라 싹트는 때가 달라.'+(v.screenScale()<.9?' 두 화분의 빛·공기·흙·콩 수는 같아.':''),20,1080);
  }
  if(phase==='seed-next')label(640,715,'물을 주고 22°C에 둔 콩에서 싹이 났어.\n다음에는 다른 조건을 하나만 바꿔 보자.',24,850);
  return true;
 }
 if(c!==2)return false;
 const r=q.cases[q.case],isLight=r.variable==='light',after=!!r.tool,level=after?r.day:0,labels=careTimeLabels(r);
 const frames=isLight?['pale','paleRecover1','paleRecover2']:['dry','dryRecover1','pot3'],image=frames[level];
 if(phase==='care-compare'||phase==='care-next'){
  for(const [index,x] of [[0,434],[2,846]]){
   observationMat(x,411,365,352);label(x,260,labels[index],25,318);
   specimen(frames[index],x,422,252);v.lookAt('photos',x,411,365,352);
  }
  if(phase==='care-compare'){
   const choices=isLight?[['shorter-stem','길어진 줄기가 짧아졌어'],['green-leaves','새로 자란 잎이 더 초록빛이야']]:[['more-leaves','잎의 수가 더 많아졌어'],['upright-leaves','축 처졌던 잎이 다시 섰어']];
   if(!isLight)choices.reverse();
   choices.forEach(([change,title],i)=>button(397+486*i,638,450,title,()=>act('care-compare',{change})));
  }else label(640,638,'전후 모습이 실험일지에 남았어.',24,700);
  v.text(640,716,'관찰 모형이야. 실제 회복 모습과 걸리는 시간은 식물과 환경에 따라 달라.',20,970);
  return true;
 }
 if(phase==='symptom'){
  // A healthy pot of the same beans stands beside the troubled one. The learner presses the changed place on the
  // picture itself; its name appears only afterwards, as a tag on the care page.
  const sick=885,y=462,size=350;
  for(const [x,key,name] of [[395,'pot3','건강한 화분'],[sick,frames[0],'돌볼 화분']]){
   observationMat(x,y,400,400);v.shadow(x,y+size*.42,size*.63);v.pic(key,x,y,size);label(x,682,name,23,300);
  }
  v.lookAt('pots',395,y,400,400);
  // Both readings belong to the troubled pot, so they hang over it alone.
  cardText(sick,218,400,56,`물기 ${isLight?'충분':'부족'} · 빛 ${isLight?'부족':'충분'}`);
  let pinBusy=false;
  const choose=(part,feature)=>{if(pinBusy)return;pinBusy=true;act('care-pin',{part,feature});};
  v.click(sick,y-size*.24,size*.9,size*.46,()=>choose('leaf',isLight?'pale-leaf':'drooping-leaf'),'돌볼 화분의 잎 누르기');
  v.click(sick,y+size*.21,size*.62,size*.42,()=>choose('soil','dry-soil'),'돌볼 화분의 흙 누르기');
  return true;
 }
 const pour=phase==='care'&&ctx.ui.carePour?.key===c+':'+q.case?ctx.ui.carePour:null;
 if(pour)return renderCareAction(v,ctx,pour,{frame:frames[0],observationMat,label,act,reduced}),true;
 observationMat(655,420,340,370);
 fadeSpecimen(image,655,420,350,`care-${q.case}`,level);
 drop(655,420,325,360,'plant','화분에 선택한 물·빛 도구 놓기');
 // Tags hang only on what the learner pressed.
 if(phase==='care')for(const {feature} of r.observations||[]){const soil=feature==='dry-soil';label(soil?655:735,soil?505:268,'✓ '+CARE_SIGNS[feature],22,200).setDepth(4);}
 for(const [sensor,x]of [['water',350],['light',970]]){
  const measured=r.measured.includes(sensor),low=sensor===r.variable;
  // After care nothing is re-measured, so the reading stays labelled as before care.
  const read=cardText(x,298,255,78,`${sensor==='water'?'흙의 물기':'받는 빛'}${after&&measured?' · 돌봄 전':''}\n${measured?(low?'부족':'충분'):'도구로 재어 봐'}`);
  // On a phone the words make the card taller, and the frame has to go round it, not through the words.
  v.lookAt('meter-'+sensor,x,298,255,Math.max(78,read.height+16));
 }
 if(after)cardText(350,410,255,78,`적용한 돌봄\n${isLight?'빛이 드는 곳으로':'알맞게 물 주기'}`);
 if(phase==='measure'){
  // Either meter carried to the pot reads water and light together: one measuring step, two readings.
  for(const[x,key]of [[350,'moistureSensor'],[970,'lightSensor']])tool(key,x,490,'sensor',{sensor:'both'},'물기·빛 재는 도구를 화분으로',105);
  button(655,660,360,q.case?'이 화분도 물기·빛 재기':'물기·빛 함께 재기',()=>act('care-measure',{sensor:'both'}));
 }
 if(phase==='care'){
  tool('watercan',350,460,'care-tool',{tool:'water'},'물로 돌보기',110);
  tool('lamp',970,460,'care-tool',{tool:'light'},'빛으로 돌보기',110);
  button(350,575,250,'알맞게 물 주기',()=>ctx.emit('drop',{kind:'care-tool',tool:'water',target:'plant'}));
  button(970,575,250,'빛이 드는 곳으로',()=>ctx.emit('drop',{kind:'care-tool',tool:'light',target:'plant'}));
  label(655,v.screenScale()<.7?700:657,q.case?'잰 결과에 맞는 돌봄을 골라 줘.':'시든 모습만 보고 정하지 말고, 물·빛을 잰 결과를 비교해 줘.',23,830);
 }
 if(phase==='care-after'){
  dial(1070,478,r.day,2,'care-day',labels);
  if(isLight)label(655,650,r.day===0?'시간이 흐르면 무엇이 달라질까?':'줄기와 새잎의 색을 살펴봐.',23,820);
  v.text(655,702,'관찰 모형이야. 실제 회복 모습과 걸리는 시간은 식물과 환경에 따라 달라.',20,950);
  const effectKey=`${q.case}:${r.tool}`;
  if(r.day===0&&ctx.ui.careApplied!==effectKey){
   ctx.ui.careApplied=effectKey;
   if(!reduced&&!isLight)for(let i=0;i<5;i++){
    const drop=v.add.ellipse(730+i*7,355,6,12,0x69aeca,.9);v.tweens.add({targets:drop,x:655+i*5,y:470,alpha:0,delay:i*100,duration:600,onComplete:()=>drop.destroy()});
   }
   if(!reduced&&isLight){const ray=v.add.rectangle(655,380,270,330,0xf8f4da,.30);v.tweens.add({targets:ray,alpha:0,duration:1100,onComplete:()=>ray.destroy()});}
  }
 }
 if(phase==='care-next')label(655,650,'측정 → 관찰 표시 → 사진 → 돌봄 → 시간 뒤 비교\n네가 찾은 기록이 실험일지에 남았어.',24,850);
 return true;
}

// Hands-on care (A17): after the right tool is chosen, the learner tilts the can until the soil
// moisture gauge reads "알맞음", or carries the pale pot out of the shade into the light.
// Only the scene moves; the care record is written by the same 'care-tool' action when it ends.
// Every drag has a tap path (one pour per tap, one tap to carry the pot) for keyboard and switch users.
function renderCareAction(v,ctx,pour,{frame,observationMat,label,act,reduced}){
 const P=globalThis.Phaser,clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),guard=fn=>v.guardRoomAction(fn);
 const finish=()=>{if(pour.done)return;pour.done=true;v.time.delayedCall(reduced?60:650,()=>{if(ctx.ui.carePour!==pour)return;ctx.ui.carePour=null;act('care-tool',{tool:pour.tool});});};
 // A scene rebuilt while the finish was waiting (resize, focus) still writes the record once.
 if(pour.done){pour.done=false;finish();}
 if(pour.tool==='water'){
  const px=560,py=420,soilY=py+128;
  observationMat(px,py,340,370);v.shadow(px,py+140,210);v.pic(frame,px,py,330,330);
  const soil=v.add.ellipse(px,soilY,150,26,0x4a2f1c,0).setDepth(3);
  const gx=1100,gy=430,bh=200,card=v.paper(gx,gy,190,320),bar=v.add.graphics().setDepth(3),gText=v.text(gx,gy-132,'흙 물기',22,180).setDepth(3),state=v.text(gx,gy+136,'',21,180).setDepth(3);
  const drawGauge=()=>{const a=pour.amount;bar.clear().fillStyle(0xf1ead4).fillRoundedRect(gx-24,gy-bh/2,48,bh,14).fillStyle(a>=1?0x3f8f63:0x69aeca).fillRoundedRect(gx-24,gy+bh/2-bh*a,48,Math.max(bh*a,a?12:0),12).lineStyle(2,0x6c7e63).strokeRoundedRect(gx-24,gy-bh/2,48,bh,14).lineStyle(3,0x2e5c41).lineBetween(gx-34,gy-bh/2+6,gx+34,gy-bh/2+6);
   soil.setFillStyle(0x4a2f1c,.55*a);state.setText(a>=1?'✓ 알맞음':a>0?'조금 더':'부족');};
  drawGauge();
  const rest={x:875,y:300},can=v.pic('watercan',rest.x,rest.y,200).setDepth(6).setOrigin(.72,.58);
  const spout=()=>{const s=can.scaleX,dx=(70-.72*640)*s,dy=(225-.58*585)*s,a=can.rotation;return {x:can.x+dx*Math.cos(a)-dy*Math.sin(a),y:can.y+dx*Math.sin(a)+dy*Math.cos(a)};};
  const pourDrop=()=>{const o=spout(),d=v.add.ellipse(o.x,o.y,7,13,0x69aeca,.9).setDepth(5);v.tweens.add({targets:d,x:px+P.Math.Between(-40,40),y:soilY,alpha:.2,duration:reduced?1:420,onComplete:()=>d.destroy()});};
  const add=n=>{if(pour.done)return;pour.amount=clamp(Math.round((pour.amount+n)*1000)/1000,0,1);drawGauge();if(pour.amount>=1)finish();};
  const tilt=t=>{can.rotation=-t*.95;can.x=rest.x-t*95;can.y=rest.y+t*18;};
  let pouring=false,busy=false,moved=false,start=null;
  v.time.addEvent({delay:110,loop:true,callback:()=>{if(!pouring||pour.done)return;pourDrop();add(1/16);}});
  can.setInteractive({useHandCursor:true});v.input.setDraggable(can);
  can.on('pointerdown',p=>{moved=false;start=v.pointerWorld?.(p)||p;});
  can.on('drag',p=>{if(pour.done||busy||!start)return;moved=true;const q=v.pointerWorld?.(p)||p,t=clamp(((start.x-q.x)*.7+(q.y-start.y)*.9)/170,0,1);tilt(t);pouring=t>.55;});
  const settle=()=>{pouring=false;v.tweens.add({targets:can,rotation:0,x:rest.x,y:rest.y,duration:reduced?1:260});};
  can.on('dragend',settle);
  // A tap pours a third of what the soil needs, so three taps (or Enter presses) finish it.
  const step=guard(()=>{if(pour.done||busy||pouring)return;busy=true;const n={t:0};v.tweens.add({targets:n,t:1,duration:reduced?1:240,onUpdate:()=>tilt(n.t),onComplete:()=>{
   let k=0;v.time.addEvent({delay:reduced?1:90,repeat:4,callback:()=>{pourDrop();add(1/15);if(++k===5){busy=false;settle();}}});}});});
  can.on('pointerup',()=>{if(!moved)step();});
  v.focusTargets.push({x:rest.x-60,y:rest.y,w:200,h:190,label:'물뿌리개 기울여 물 붓기',fn:step});
  label(640,668,'물뿌리개를 화분 쪽으로 끌어 기울여 봐. 눌러도 조금씩 부어져.\n흙 물기가 알맞음이 되면 돌봄이 끝나.',22,900);
  return;
 }
 const from=430,to=880,py=430,size=280;
 // Two mats side by side: the shaded one where the pot stands now, and a warm one under light from the glass roof.
 observationMat(from,py,330,370);v.add.graphics().fillStyle(0x1d3326,.2).fillRoundedRect(from-165,py-185,330,370,18).setDepth(1);
 observationMat(to,py,330,370);
 const rays=v.add.graphics().setDepth(1);rays.fillStyle(0xffe9a3,.38).fillRoundedRect(to-165,py-185,330,370,18).fillStyle(0xfff6cf,.5).fillTriangle(to+40,py-185,to-150,py+185,to+165,py+185);
 v.pic('shade',from-80,py-40,200).setDepth(2);
 label(from,py-150,'그늘',22,140);label(to,py-150,'☀ 빛이 드는 자리',22,240);
 const shadow=v.shadow(from,py+size*.42,size*.63),pot=v.pic(frame,from,py,size,size).setDepth(5);
 const place=x=>{pot.x=x;shadow.x=x;const t=(x-from)/(to-from),g=Math.round(150+105*clamp(t,0,1));pot.setTint(P.Display.Color.GetColor(g,g,g));pour.amount=clamp(t,0,1);};
 place(from+(to-from)*(pour.amount||0));
 const arrive=()=>{place(to);finish();};
 pot.setInteractive({useHandCursor:true});v.input.setDraggable(pot);
 let moved=false;
 pot.on('pointerdown',()=>{moved=false;});
 pot.on('drag',p=>{if(pour.done)return;moved=true;const q=v.pointerWorld?.(p)||p;place(clamp(q.x,from,to));});
 pot.on('dragend',()=>{if(!pour.done&&pot.x>=to-90)arrive();});
 const carry=guard(()=>{if(pour.done)return;const n={x:pot.x};v.tweens.add({targets:n,x:to,duration:reduced?1:700,ease:'Sine.easeInOut',onUpdate:()=>place(n.x),onComplete:arrive});});
 pot.on('pointerup',()=>{if(!moved)carry();});
 v.focusTargets.push({x:from,y:py,w:size,h:size,label:'화분을 빛이 드는 곳으로 옮기기',fn:carry});
 label(655,660,'화분을 끌어서 빛이 드는 자리로 옮겨 줘. 눌러도 옮겨져.',22,900);
}
