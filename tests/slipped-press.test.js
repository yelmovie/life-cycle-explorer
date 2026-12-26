import test from 'node:test';
import assert from 'node:assert/strict';

globalThis.Phaser={Scene:class{},CANVAS:1,Scale:{RESIZE:1,NO_CENTER:0},Geom:{Rectangle:class{static Contains(){}}},Game:class{constructor(config){this.scene=new config.scene();}}};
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
