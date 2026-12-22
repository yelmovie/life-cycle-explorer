// 2026-12-22 화면 글자 양 점검: 같은 안내를 한 화면에 두 번 적지 않고, 씨앗 연구소 조건 바꾸기는 한 번에 한 가지 일만 보인다.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {initialField} from '../src/field-model.js';
import {previewFieldForPhase} from '../src/field-preview.js';
import {roomUI} from '../src/field-flow.js';
const read=name=>readFileSync(new URL('../src/'+name,import.meta.url),'utf8');
const plant=read('field-plant-scenes.js');

test('the plant-room dial drops its caption only because the headline already says the time runs by itself',()=>{
 assert.match(plant,/v\.dial\('timeWheel',x,y,value,max,'dial',labels\)\.instruction\?\.destroy\(\)/);
 for(const [chapter,phase] of [[1,'grow'],[2,'care-after']]){
  const field=previewFieldForPhase({...initialField(),preview:true},chapter,phase);
  assert.match(roomUI({field},{}).objective,/^시간이 저절로 흘러가\./,`${phase} headline`);
 }
});

test('the seed design screen asks for the prediction after B is changed, one task at a time',()=>{
 assert.match(plant,/if\(variable==='water'&&\(changed\|\|r\.prediction\)\)\{label\(640,650,'② 어느 쪽에서 싹이 날까\?'/);
 assert.match(plant,/if\(!changed\|\|v\.screenScale\(\)<\.9\)label\(1060,540,/);
});

test('guidance that repeated the headline, the picture strip or the time buttons stays removed',()=>{
 assert.match(plant,/\(v\.screenScale\(\)<\.9\?' 두 화분의 빛·공기·흙·콩 수는 같아\.':''\)/);
 assert.doesNotMatch(plant,/지금 모습|시간이 흐른 뒤 잎의 모습을 살펴봐|아직 없음/);
 assert.doesNotMatch(read('field-quests.js'),/선택 버튼을 눌러 줘/);
 assert.doesNotMatch(read('field-observation-scenes.js'),/야\. 이 단계인 줄 어떻게 알았어\?/);
});
