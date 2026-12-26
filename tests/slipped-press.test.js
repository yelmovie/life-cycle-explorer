import test from 'node:test';
import assert from 'node:assert/strict';

globalThis.Phaser={Scene:class{},CANVAS:1,Scale:{RESIZE:1,NO_CENTER:0},Geom:{Rectangle:class{constructor(x,y,width,height){Object.assign(this,{x,y,width,height});}static Contains(){}static Union(a,b){const x=Math.min(a.x,b.x),y=Math.min(a.y,b.y);return new this(x,y,Math.max(a.x+a.width,b.x+b.width)-x,Math.max(a.y+a.height,b.y+b.height)-y);}}},Game:class{constructor(config){this.scene=new config.scene();}}};
const {createFieldGame}=await import('../src/field-scenes.js');

test('살짝 밀린 탭이나 끊긴 끌기는 아래에 있는 칸의 답으로 세지 않고, 제대로 끌어 놓은 것만 센다',()=>{
 const sent=[],home=[],on={};
 const {scene}=createFieldGame({ui:{},s:{settings:{}},modalOpen:()=>false,mode:()=>'room',emit:(type,data)=>sent.push({type,data})});
 Object.assign(scene,{theme:{touch:48},focusTargets:[],screenScale:()=>1,input:{setDraggable(){}},tweens:{add:tween=>home.push(tween)},markPick(){}});
 const end={x:452,y:502,width:56,height:56,displayWidth:56,displayHeight:56,scaleX:1,scale:1,input:{},setInteractive(){},on(name,fn){on[name]=fn;}};
 scene.draggable(end,'line',{plant:'apple'});
 const zone={getData:()=>'apple-seed'},release=(distance,wasCanceled=false)=>{const p={getDistance:()=>distance,wasCanceled};on.drop(p,zone);on.dragend(p,0,0,true);};
 on.pointerdown();assert.deepEqual(sent.map(e=>e.type),['select']);
 release(14);
 assert.deepEqual(sent.map(e=>e.type),['select'],'14px 밀린 탭은 고르기만 한다');
 assert.deepEqual([home.length,home[0].x,home[0].y],[1,452,502],'줄 끝은 제자리로 돌아간다');
 release(60,true);
 assert.deepEqual([sent.length,home.length],[1,2],'끊긴 끌기도 제자리로 돌아간다');
 release(60);
 assert.deepEqual(sent.at(-1),{type:'drop',data:{kind:'line',plant:'apple',target:'apple-seed'}});
 assert.equal(home.length,2);
});

test('고른 표시는 카드 안 그림이 아니라 카드 전체를 둘러서 카드에 가려지지 않고, 카드 밖 글자도 감싼다',()=>{
 const {scene}=createFieldGame({ui:{},s:{settings:{}},modalOpen:()=>false,mode:()=>'room',emit(){}});let drawn;
 const mark={setAngle:v=>(drawn.angle=v,mark),lineStyle:()=>mark,strokeRoundedRect:(...rect)=>(drawn.rect=rect,mark),setDepth:()=>mark,destroy(){}};
 scene.add={graphics:at=>(drawn={at},mark)};
 const card={x:640,y:345,angle:-6,displayWidth:150,displayHeight:170,getBounds(){assert.equal(this.angle,0,'기울이지 않은 크기를 잰다');return {x:581,y:268,width:118,height:153};}};
 scene.markPick(card);
 assert.deepEqual([drawn,card.angle],[{at:{x:640,y:345},angle:-6,rect:[-82,-92,164,184,16]},-6]);
 scene.markPick({x:0,y:0,angle:0,displayWidth:80,displayHeight:190,getBounds:()=>({x:-95,y:-121,width:190,height:216})});
 assert.deepEqual(drawn.rect,[-102,-128,204,230,16],'온도계 위 글자까지 감싼다');
});
