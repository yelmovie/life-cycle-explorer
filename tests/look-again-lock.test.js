import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createChoiceLock} from '../src/choice-lock.js';
import {hintLook} from '../src/field-companion.js';

// A learner who never looks at the evidence used to finish by pressing the other answer.
const src=name=>readFileSync(new URL(`../src/${name}.js`,import.meta.url),'utf8');

test('a wrong answer shuts the answers until its own picture is pressed',()=>{
 const lock=createChoiceLock({pick:['care-tool'],look:['meter-light']});
 assert.equal(lock.press('care-tool',{missed:false}),'pass');
 assert.equal(lock.press('care-tool',{missed:true}),'lock');
 for(let i=0;i<30;i++)assert.equal(lock.press('care-tool'),'block');
 assert.equal(lock.press('meter-light'),'open');
 assert.notEqual(lock.press('care-tool'),'block');
});

test('a shut answer is stopped before the record and the hands-on care step see it',()=>{
 const app=src('game-app'),act=app.slice(app.indexOf('function act('),app.indexOf('// What the learner'));
 assert.ok(act.indexOf("ui.lock?.press(type)==='block'")>0&&act.indexOf("ui.lock?.press(type)==='block'")<act.indexOf('fieldAction('));
 assert.match(app,/function startCare\(t,tool\)\{if\(ui\.lock\|\|/);
 // Only pressing the picture, a new page or leaving the room opens it: never a timer.
 assert.doesNotMatch(app,/setTimeout\([^;]*ui\.lock/);
});

test('the photos of the clock tower are dealt, not kept in a fixed order',()=>{
 assert.match(src('field-story-scenes'),/ctx\.ui\.deal\?\.request!==task\.request/);
 assert.doesNotMatch(src('field-story-scenes'),/candidates\.reverse/);
});

test('while the answers are shut Doto only points at the picture, and his clue waits until they open',()=>{
 const app=src('game-app'),part=(from,to)=>app.slice(app.indexOf(from),app.indexOf(to));
 assert.match(part('function pointInstead(','function pointHint('),/!ui\.lock&&!onlyPoints/);
 assert.match(part('function countMiss(','// A wrong answer locks'),/missStreak>=2&&!ui\.lock/);
 assert.match(part('function lookAgain(',"document.addEventListener('pointerdown',armIdleHint"),/ui\.lock=null;[\s\S]*missStreak>=2/);
 // Once open, a line about a picture lights that picture, and the picture is there to light.
 assert.deepEqual([hintLook('reason',0),hintLook('reason',1),hintLook('animal-birth',0),hintLook('care',0)],['pots','conditions','birth-line',undefined]);
 for(const look of ['pots','conditions','birth-line'])assert.ok((src('field-plant-scenes')+src('field-room-scenes')).includes(`lookAt('${look}'`));
});

test('a wrong care tool and a wrong tower photo send the learner to the one thing the words name',async()=>{
 const {fieldAction,TOWER_EVIDENCE_TASKS}=await import('../src/field-model.js'),{previewFieldForPhase}=await import('../src/field-preview.js');
 const care=previewFieldForPhase({preview:true},2,'care');care.active=2;
 const wrong=fieldAction(care,'care-tool',{tool:'light'});assert.equal(wrong.look,'meter-light');assert.match(wrong.message,/받는 빛 카드/);
 const tower=previewFieldForPhase({preview:true},4,'tower-evidence');tower.active=4;
 for(const {request,check} of TOWER_EVIDENCE_TASKS){
  const id=request==='care'?'field-seed-warm':'field-care-light',r=fieldAction(tower,'book-evidence',{request,id});
  assert.equal(r.ok,false);assert.equal(r.look,'photo-'+id);assert.equal(r.message,'네가 고른 사진을 다시 봐. '+check);assert.doesNotMatch(r.message,/찾아/);
 }
});

test('the picture to look at again never lies on an answer box, so pressing the box again is not looking',()=>{
 const room=src('field-room-scenes'),sort=room.slice(room.indexOf("if(phase==='transfer')")),nums=re=>sort.match(re).slice(1).map(Number);
 const [y,boxH]=nums(/y=(\d+),w=440,h=(\d+)/),[right,left,by]=nums(/bx=i\?(\d+):(\d+),by=(\d+)/),sizes=nums(/\[(\d+),(\d+),1,8\]:\[(\d+),(\d+),/);
 assert.match(sort,/lookAt\('box-'\+bin,bx,by,w,h\)/);
 for(const [w,h] of [sizes.slice(0,2),sizes.slice(2)]){
  assert.ok(by+h/2<y-boxH/2-20,'다시 볼 그림이 상자나 상자 이름에 닿아');
  // Three cards wait in the middle, 494 wide; a 4:3 tablet shows 65 to 1247.
  assert.ok(left+w/2<640-247&&right-w/2>640+247,'다시 볼 그림이 카드에 닿아');assert.ok(left-w/2-4>65&&right+w/2+36<1247,'다시 볼 그림이 화면 밖으로 나가');
 }
 // Equal depth: whatever is laid later wins, so the lens zone may not be lifted above the answers.
 assert.match(src('field-scenes'),/'돋보기가 붙은 그림 다시 보기'\);/);
 assert.ok(room.indexOf("lookAt('birth-line'")<room.indexOf("'baby',(i?"));
});
