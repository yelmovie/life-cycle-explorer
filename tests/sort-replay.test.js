import test from 'node:test';
import assert from 'node:assert/strict';
import {previewFieldForPhase} from '../src/field-preview.js';
import {fieldAction,fieldReady,restoreField,sortCards} from '../src/field-model.js';
import {roomPhase,roomUI} from '../src/field-flow.js';
import {SORT_CARDS,CORE_PLANT_CARDS,dealCards} from '../src/field-content.js';

// A learner who finished the garden, then explores it again up to the sorting table.
function garden(sortMisses){
 const f=previewFieldForPhase({preview:true},3,'transfer');delete f.preview;delete f.previewSample;
 f.completed=[0,1,2,3];const done=f.chapters[3];done.transfers=Object.fromEntries(CORE_PLANT_CARDS.map(id=>[id,SORT_CARDS.find(c=>c.id===id).bin]));
 if(sortMisses!==undefined)done.sortMisses=sortMisses;f.snapshots=Object.fromEntries([0,1,2,3].map(c=>[c,structuredClone(f.chapters[c])]));return restoreField(JSON.stringify(f));
}
function replay(f,wrong=0){
 assert.equal(fieldAction(f,'chapter-restart',{chapter:3}).ok,true);const deck=f.chapters[3].deck;
 Object.assign(f.chapters[3],structuredClone(f.snapshots[3]),{deck,transfers:{},sortMisses:undefined});delete f.chapters[3].sortMisses;
 f=restoreField(JSON.stringify(f));assert.equal(roomPhase(f),'transfer');let last;
 for(const card of sortCards(f.chapters[3])){while(wrong-->0)assert.equal(fieldAction(f,'transfer',{card:card.id,bin:'wrong'}).ok,false);last=fieldAction(f,'transfer',{card:card.id,bin:card.bin});}
 return {f,deck,message:last.message};
}
test('every deal is three cards of one group, holds both answers and shares none with the last deal',()=>{
 let last=CORE_PLANT_CARDS;const groups=new Set();
 for(let i=0;i<300;i++){
  const deck=dealCards(last),cards=deck.map(id=>SORT_CARDS.find(c=>c.id===id));
  assert.equal(new Set(deck).size,3);assert.ok(deck.every(id=>!last.includes(id)));
  assert.equal(new Set(cards.map(c=>c.group)).size,1);assert.equal(new Set(cards.map(c=>c.bin)).size,2);
  groups.add(cards[0].group);last=deck;
 }
 assert.deepEqual([...groups].sort(),['animal','plant']);
});
test('the first visit keeps the same three cards and a replay shows other cards that survive a reload',()=>{
 const first=garden();assert.deepEqual(sortCards(first.chapters[3]).map(c=>c.id),CORE_PLANT_CARDS);
 const {f,deck}=replay(first);assert.ok(deck.every(id=>!CORE_PLANT_CARDS.includes(id)));
 assert.equal(fieldReady(f,3),true);assert.equal(fieldReady(restoreField(JSON.stringify(f)),3),true);
 assert.match(roomUI({field:replay(f).f},{}).objective,/./);
});
test('a worse replay leaves the kept sort alone and says so; a better one replaces it',()=>{
 const worse=garden(0),before=structuredClone(worse.snapshots[3]),bad=replay(worse,2);
 assert.match(bad.message,/지난 기록이 더 좋아서 그대로 둘게/);assert.deepEqual(bad.f.snapshots[3],before);
 const good=replay(garden(3),1);
 assert.match(good.message,/이번 기록으로 바꿔 둘게/);assert.equal(good.f.snapshots[3].sortMisses,1);assert.deepEqual(good.f.snapshots[3].deck,good.deck);
 assert.equal(fieldReady(restoreField(JSON.stringify(good.f)),3),true);
 assert.match(replay(garden(0)).message,/지난번만큼 잘했어/);
});
test('a record from before misses were counted is kept without comparing',()=>{
 for(const wrong of [0,2]){
  const old=garden(),before=structuredClone(old.snapshots[3]),{f,message}=replay(old,wrong);
  assert.doesNotMatch(message,/지난/);assert.deepEqual(f.snapshots[3],before);
 }
});
test('saves without a deal, or with a damaged one, still sort the first three cards',()=>{
 for(const deck of [undefined,['rose'],['rose','frog','bean'],['x','y','z'],'rose']){
  const f=garden();f.chapters[3].deck=deck;assert.deepEqual(sortCards(restoreField(JSON.stringify(f)).chapters[3]).map(c=>c.id),CORE_PLANT_CARDS);
 }
});
