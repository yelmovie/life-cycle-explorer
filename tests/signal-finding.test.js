import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {previewFieldForPhase} from '../src/field-preview.js';
import {fieldAction,CARE_SIGNS} from '../src/field-model.js';
import {roomUI,roomPhase,holdObservation,releaseObservation} from '../src/field-flow.js';
import {FIELD_CHAPTERS} from '../src/field-content.js';

const ANSWER=/처진|처졌|마른|말라|시든|옅|연한|길어/;
const room=index=>{const f=previewFieldForPhase({preview:true},2,index?'care-next':'measure');if(index)Object.assign(f.chapters[2],{case:1});return f;};
test('the greenhouse never names the signs before the learner has pressed them',async()=>{
 const {title,goal,intro}=FIELD_CHAPTERS[2];for(const text of [title,goal,intro])assert.doesNotMatch(text||'',ANSWER);
 for(const index of [0,1]){
  const f=room(index);assert.doesNotMatch(roomUI({field:f},{}).objective,ANSWER);
  const measured=fieldAction(f,'care-measure',{sensor:'both'});assert.equal(measured.ok,true);assert.doesNotMatch(measured.message,ANSWER);
  assert.doesNotMatch(roomUI({field:f},{}).objective,ANSWER);
 }
 const scene=await readFile(new URL('../src/field-plant-scenes.js',import.meta.url),'utf8'),start=scene.indexOf("if(phase==='symptom')");
 assert.ok(start>0);assert.doesNotMatch(scene.slice(start,scene.indexOf('const pour=',start)).replace(/\/\/.*/g,''),ANSWER);
});
test('pressing the changed place names it, and the healthy-looking soil is answered with a question',()=>{
 const f=room(0);fieldAction(f,'care-measure',{sensor:'both'});
 assert.ok(fieldAction(structuredClone(f),'care-pin',{part:'soil',feature:'dry-soil'}).message.includes(CARE_SIGNS['dry-soil']));
 assert.ok(fieldAction(f,'care-pin',{part:'leaf',feature:'drooping-leaf'}).message.includes(CARE_SIGNS['drooping-leaf']));
 const pale=room(1);fieldAction(pale,'care-measure',{sensor:'both'});
 assert.equal(fieldAction(pale,'care-pin',{part:'soil',feature:'dry-soil'}).ok,false);
 assert.ok(fieldAction(pale,'care-pin',{part:'leaf',feature:'pale-leaf'}).message.includes(CARE_SIGNS['pale-leaf']));
});
test('the two tied name-tag lines stay on screen before the sorting page opens',()=>{
 const f=previewFieldForPhase({preview:true},3,'plant-identity');
 fieldAction(f,'plant-classify',{plant:'apple',answer:'same'});holdObservation(f,'plant-identity','plant-classify');assert.equal(roomPhase(f),'plant-identity');
 fieldAction(f,'plant-classify',{plant:'balsam',answer:'new'});holdObservation(f,'plant-identity','plant-classify');
 assert.equal(roomPhase(f),'plant-identity');assert.equal(roomUI({field:f},{}).nextAction,'observation-done');
 releaseObservation(f);assert.equal(roomPhase(f),'transfer');
});
