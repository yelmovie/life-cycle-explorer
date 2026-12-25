import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

// Modules split out of game-app.js (E2, 2026-11-21) must be served, packaged and syntax-checked like the rest.
test('modules split out of game-app.js are served, built and checked',()=>{
 const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8'),app=read('src/game-app.js');
 for(const file of ['src/game-shell.js','src/room-time-controls.js','src/doto-voice.js','src/map-door-layout.js','src/back-guard.js','src/choice-lock.js']){
  assert.match(app,new RegExp(`from './${file.slice(4).replace('.','\\.')}'`),file+' imported');
  for(const list of ['server.mjs','scripts/build.mjs','scripts/check.mjs'])assert.ok(read(list).includes(`'${file}'`),`${file} listed in ${list}`);
 }
});

// 2026-12-11: the top-left group is home → back → map; the map button is hidden on the map itself (title hides the whole group).
test('header shows home, back and map in order, and no map button on the map',()=>{
 const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8'),left=read('src/game-shell.js').match(/<div class="nav-left">(.*?)<\/div>/)[1];
 assert.equal(left,"${ib('home','처음으로','home')}${ib('back','이전 화면','back')}${ib('map','지도로 돌아가기','map-start')}");
 assert.match(read('src/ui-icons.js'),/\n map:'/);
 assert.match(read('src/game-app.js'),/name==='map-start'\|\|name==='begin'\)\{modal\.close\(\);view\('map'\)/);
 assert.ok(read('src/game.css').includes('#app[data-view=map] .nav-left [data-action=map-start]{display:none}'));
});
