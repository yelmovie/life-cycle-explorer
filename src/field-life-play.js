// Winding rule borrowed from 14 environments/src/time-wheel.js:29 (wind, need), commit 121fd07.
import {reducedMotion} from './game-motion.js';
import {FORM_NAMES} from './field-content.js';
export const LEAVES=3;
export const TREMBLE=16;
const TURN={egg:270,larva:270,pupa:450},NEXT={egg:'larva',larva:'pupa',pupa:'adult'};
export const freshLife=()=>({form:'egg',fed:0,wound:0});
// Degrees wound so far. A turn either way counts, and crossing the ±180° seam is not a jump.
export const wind=(from,to)=>Math.abs(((to-from+540)%360+360)%360-180);
// Only a caterpillar eats. Nothing stops the learner from offering a leaf to the others: seeing it left is the clue.
export function feed(life){if(life.form!=='larva'||life.fed>=LEAVES)return false;life.fed++;return true;}
// A caterpillar that has not eaten stays as it is however long the wheel turns. True when the body changes.
export function turnTime(life,degrees){
 if(!NEXT[life.form]||life.form==='larva'&&life.fed<LEAVES)return false;
 life.wound+=degrees;if(life.wound<TURN[life.form])return false;
 life.form=NEXT[life.form];life.wound=0;return true;
}
const CHOICE='잎을 줘 볼까, 시간을 돌려 볼까?';
const ART={egg:'lifeEgg',larva:'lifeLarva',pupa:'lifePupa',adult:'adult'};
// The whole life in a row, ending in the egg it began with. Wider cells go to the longer names.
function lifeOrder(v,y,right,width){
 v.paper(right-width/2,y,width,440);v.text(right-width/2,y-145,'나비의 한살이',28,500);
 const cells=[['egg','알',2.2,64],['larva','애벌레',4.2,112],['pupa','번데기',3.2,124],['adult','어른벌레',4.6,150],['egg','알',2.2,64]],unit=(width-40)/16.4;let x=right-width+20;
 cells.forEach(([form,name,share,size],i)=>{
  const w=share*unit;v.pic(ART[form],x+w/2,y-20,size);v.text(x+w/2,y+85,name,24,w+20);
  x+=w;if(i<cells.length-1)v.text(x,y-20,'→',28,80);
 });
}
// One life lived by hand: hatch, eat, wait as a pupa, say which body waited, fly to a new leaf. It fills the same two
// saves as the old clue question (film-reason) and egg drag (generation), so the zone finishes exactly as before.
export function renderLifePlay(v,ctx,phase,act){
 const still=reducedMotion(ctx.s.settings),ms=n=>still?1:n,at=p=>v.pointerWorld?.(p)||p,ui=ctx.ui,small=v.screenScale()<.7;
 if(phase==='generation')ui.life={form:'adult',fed:LEAVES,wound:0};
 else if(!ui.life||ui.life.form==='adult'&&!ui.life.cards)ui.life=freshLife();
 // GROUND is where the big leaf's upper side lies in the picture: the egg, caterpillar and pupa rest on it.
 const life=ui.life,X=450,Y=400,CX=1000,GROUND=482;
 v.paper(X,Y,640,440);v.pic('lifeScene',X,Y,612,412);
 // A new butterfly asks once which body waited without eating. A wrong pick comes up large on the left, to look at again.
 if(life.cards){
  v.pic(ART[life.look||'adult'],X,Y,{egg:150,larva:330}[life.look]||290);v.label(small?640:X,small?695:660,life.look?FORM_NAMES[life.look]:'나비가 됐어!',24,700);
  v.lookAt('life-look',X,Y,640,440);v.paper(CX,Y,400,440);
  life.cards.forEach((form,i)=>{const x=CX+(i%2?92:-92),y=Y+(i>1?104:-104);
   v.pic(ART[form],x,y-24,form==='egg'?72:136);v.text(x,y+70,FORM_NAMES[form],24,160);
   v.click(x,y,176,200,()=>{if(!ui.lock)life.look=form;act('film-reason',{clue:form});},FORM_NAMES[form]+' 고르기');
  });
  return;
 }
 const size=()=>({egg:64,larva:175+life.fed*62,pupa:190,adult:270}[life.form]);
 const body=v.pic(ART[life.form],X,life.form==='adult'?Y:GROUND,size()).setDepth(4);if(life.form!=='adult')body.setOrigin(.5,1);
 const say=v.label(small?640:X,small?695:660,'',24,small?1500:700),tell=text=>say.setText(text);
 const near=(o,x,y,r)=>Math.hypot(o.x-x,o.y-y)<r;
 const home=(o,x,y)=>v.tweens.add({targets:o,x,y,duration:ms(260)});
 // A drag, or a plain press that does the same thing.
 const carry=(o,x,y,label,reach,done)=>{
  // Only a press that began on the thing itself counts, and a finger that trembles a little still presses.
  let pressed=false;const go=v.guardRoomAction(done);o.setInteractive({useHandCursor:true});v.input.setDraggable(o);
  o.on('pointerdown',()=>{pressed=true;});
  o.on('drag',p=>{if(p.getDistance()>TREMBLE)pressed=false;const q=at(p);o.setPosition(q.x,q.y);});
  o.on('dragend',()=>{if(!pressed&&!reach(o))home(o,x,y);else if(!pressed)go();});
  o.on('pointerup',()=>{if(pressed)go();pressed=false;});v.focusTargets.push({x,y,w:Math.max(80,o.displayWidth),h:Math.max(80,o.displayHeight),label,fn:go});
 };
 if(life.form==='adult'){
  tell('번데기는 잎을 먹지 않고 나비가 됐어! 새 잎으로 날려 보내 줘.');
  v.paper(CX,Y,360,440);v.pic('lifeNewLeaf',CX,Y,332,412);v.label(CX,Y-170,'새 잎',24,200);
  let landed=false;const land=()=>{if(landed)return;landed=true;body.disableInteractive();
   const wing=body.scaleX,rest=.62;ctx.emit('cue','wind');
   if(!still)v.tweens.add({targets:body,scaleX:wing*.45,duration:110,yoyo:true,repeat:4});
   v.tweens.add({targets:body,x:CX-40,y:Y-55,duration:ms(1150),ease:'Sine.easeInOut',onComplete:()=>{
    v.tweens.add({targets:body,scaleX:wing*rest,scaleY:body.scaleY*rest,duration:ms(300)});
    // The learner ends the page by pressing the new egg, so the order stays up as long as it is being read.
    const egg=v.pic('lifeEgg',CX+48,Y+70,54).setDepth(5),keys=document.activeElement?.closest?.('#focus-targets');v.marker(egg,46);v.label(egg.x,egg.y+(small?92:70),'새 알',22,200);lifeOrder(v,Y,X+320,small?860:640);
    tell('새 알을 낳았어! 새 생명의 한살이가 시작돼. 새 알을 눌러 봐.');
    v.focusTargets=[];v.click(egg.x,egg.y,100,100,()=>act('generation',{target:'next-egg'}),'새 알');ctx.focusTargets(v.focusTargets);if(keys)document.querySelector('#focus-targets button')?.focus({preventScroll:true});}});};
  carry(body,X,Y,'나비를 새 잎으로 날려 보내기',o=>near(o,CX,Y,220),land);
  v.click(CX,Y,280,300,land,'새 잎');return;
 }
 tell({egg:'아주 작은 알을 크게 그렸어. 시간 바퀴를 돌려 봐.',larva:(!life.fed?'애벌레가 나왔어. ':life.fed<LEAVES?'조금 자랐어. ':'많이 자랐어! ')+CHOICE,pupa:'번데기가 됐어. '+CHOICE}[life.form]);
 if(life.form==='pupa')v.click(X,GROUND-size()/2,size(),size(),()=>tell('눌러도 움직이지 않아.'),'번데기 눌러 보기');
 // The wheel: drag it round, or press it for a quarter turn.
 const wheel=v.pic('timeWheel',CX,310,230).setDepth(3).setInteractive({useHandCursor:true});wheel.angle=life.angle||0;v.label(CX,455,'시간 바퀴',22,360).setDepth(4);
 let last=null,pressed=false,ticked=0;const angle=p=>{const q=at(p);return Math.atan2(q.y-310,q.x-CX)*180/Math.PI;};
 const pass=n=>{
  ticked+=n;if(ticked>=90){ticked%=90;ctx.emit('clock-tick');}
  if(turnTime(life,n)){body.disableInteractive();v.tweens.add({targets:body,alpha:0,duration:ms(320),onComplete:()=>{
   const keys=document.activeElement?.closest?.('#focus-targets');
   if(life.form==='adult'){life.cards=Object.keys(ART).map(form=>[Math.random(),form]).sort((a,b)=>a[0]-b[0]).map(([,form])=>form);ctx.emit('redraw');}
   ctx.emit('cue','success');v.refresh();if(keys&&life.cards)document.querySelector('#focus-targets button')?.focus({preventScroll:true});
  }});return;}
  tell(life.form==='larva'&&life.fed<LEAVES?'시간이 흘러도 그대로야. 잎을 먹으면 어떨까?':'시간이 흐르고 있어. 조금 더 돌려 봐.');
 };
 // Each new form redraws the scene. The press that holds the wheel is kept on life, so a finger still turning goes on with the new wheel.
 const holds=p=>p.isDown&&p.downTime===life.press,held=v.input.manager.pointers.find(holds);if(held)last=angle(held);
 wheel.on('pointerdown',p=>{life.press=p.downTime;last=angle(p);pressed=true;});
 v.input.on('pointermove',p=>{if(!holds(p))return;const now=angle(p),n=wind(last,now);last=now;if(p.getDistance()>TREMBLE)pressed=false;wheel.angle+=n;life.angle=wheel.angle;if(body.alpha===1)pass(n);});
 const quarter=v.guardRoomAction(()=>{if(body.alpha<1)return;life.angle=wheel.angle+90;v.tweens.add({targets:wheel,angle:life.angle,duration:ms(260)});pass(90);});
 wheel.on('pointerup',()=>{if(pressed)quarter();pressed=false;});v.focusTargets.push({x:CX,y:310,w:220,h:220,label:'시간 바퀴 돌리기',fn:quarter});
 if(life.form==='egg')return;
 // The leaf is offered the same way to a caterpillar and to a pupa.
 v.paper(CX,585,240,150);const leaf=v.pic('lifeLeaf',CX,585,190,138).setDepth(6);
 let offered=false;const offer=()=>{if(offered)return;offered=true;v.tweens.add({targets:leaf,x:X-size()/2-10,y:GROUND-45,duration:ms(380),onComplete:()=>{
  if(!feed(life)){tell(life.form==='pupa'?'번데기는 잎을 먹지 않아. 잎이 그대로 남았어.':'다 자랐어. 시간 바퀴를 돌려 봐.');v.time.delayedCall(900,()=>{offered=false;home(leaf,CX,585);});return;}
  // Bites open in the leaf while the caterpillar chews, then the body grows.
  ctx.emit('cue','place');tell('애벌레가 잎을 먹고 있어.');leaf.setTexture('lifeLeafBitten').setDepth(3);if(!still)v.tweens.add({targets:body,angle:-3,duration:120,yoyo:true,repeat:4});
  v.tweens.add({targets:leaf,alpha:0,delay:1000,duration:ms(350),onComplete:()=>{const to=body.scale*size()/(size()-62);v.tweens.add({targets:body,angle:0,scale:to,duration:ms(350),onComplete:()=>v.refresh()});}});
 }});};
 carry(leaf,CX,585,'잎을 먹이로 주기',o=>near(o,X,Y,260),offer);
}
