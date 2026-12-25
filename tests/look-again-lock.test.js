import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createChoiceLock} from '../src/choice-lock.js';

// A learner who never looks at the evidence used to finish by pressing the other answer.
const src=name=>readFileSync(new URL(`../src/${name}.js`,import.meta.url),'utf8');

test('a wrong answer shuts the answers until its own picture is pressed',()=>{
 const lock=createChoiceLock({pick:['care-tool'],look:['meters']});
 assert.equal(lock.press('care-tool',{missed:false}),'pass');
 assert.equal(lock.press('care-tool',{missed:true}),'lock');
 for(let i=0;i<30;i++)assert.equal(lock.press('care-tool'),'block');
 assert.equal(lock.press('meters'),'open');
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
