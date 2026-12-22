import test from 'node:test';
import assert from 'node:assert/strict';
import {initialField,fieldAction} from '../src/field-model.js';
import {previewFieldForPhase} from '../src/field-preview.js';
import {roomPhase} from '../src/field-flow.js';
import {createDialogs} from '../src/field-dialogs.js';
const phases=[['search','closeup','film','film-reason','generation','discovery'],['prepare','design','grow','reason','seed-next','discovery'],['measure','symptom','care','care-after','care-compare','care-next','discovery'],['animals','animal-birth','tags','seasons','plant-identity','transfer','discovery'],['tower-evidence','tower-note','tower-run','discovery']];
test('all teacher phase choices open the requested activity without completing any chapter',()=>{
 const source={...initialField(),preview:true};source.chapters[0].note='학생 원본에 있던 관찰';const before=structuredClone(source);
 for(let c=0;c<phases.length;c++)for(const phase of phases[c]){
  const preview=previewFieldForPhase(source,c,phase);
  assert.equal(roomPhase(preview),phase,`${c}: ${phase}`);
  assert.deepEqual(preview.completed,[]);assert.deepEqual(preview.snapshots,{});assert.equal(preview.previewSample,true);
 }
 assert.deepEqual(source,before,'opening sample phases must leave the source notebook unchanged');
});
test('student play cannot call the teacher sample helper',()=>{assert.throws(()=>previewFieldForPhase(initialField(),4,'plan'),/교사 시연/);});


test('teacher preview keeps the last visited season visible and opens the choice once winter and next spring are seen',()=>{const f=previewFieldForPhase({...initialField(),preview:true},3,'seasons');assert.equal(fieldAction(f,'season',{step:4}).ok,true);assert.equal(roomPhase(f),'seasons');assert.equal(fieldAction(f,'season',{step:3}).ok,true);assert.equal(f.chapters[3].season,3);assert.equal(roomPhase(f),'plant-identity');});

test('the first-mission briefing offers the teacher shortcut, and each activity it lists opens as that activity',()=>{
 const shown=[],dialogs=createDialogs({s:{field:initialField()},dialog:options=>shown.push(options)});
 dialogs.opening();assert.match(shown[0].actions,/data-action="teacher-jump"[\s\S]*data-action="begin"/);
 dialogs.teacherJump();const values=[...shown[1].body.matchAll(/<option value="([^"]+)"/g)].map(m=>m[1]);
 assert.deepEqual(values,phases.flatMap((list,c)=>list.map(phase=>c+':'+phase)));
 assert.match(shown[1].actions,/data-action="opening"[\s\S]*data-action="teacher-jump-go"/);
});
