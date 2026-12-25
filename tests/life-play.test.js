import test from 'node:test';
import assert from 'node:assert/strict';
import {freshLife,feed,turnTime,wind,LEAVES} from '../src/field-life-play.js';

test('a caterpillar grows only by eating, and a pupa changes only by the time wheel',()=>{
 const life=freshLife();assert.equal(feed(life),false);
 assert.equal(turnTime(life,180),false);assert.equal(turnTime(life,90),true);assert.equal(life.form,'larva');
 for(let i=0;i<20;i++)assert.equal(turnTime(life,360),false);assert.equal(life.form,'larva');
 for(let i=0;i<LEAVES;i++)assert.equal(feed(life),true);assert.equal(feed(life),false);
 assert.equal(turnTime(life,270),true);assert.equal(life.form,'pupa');
 assert.equal(feed(life),false);assert.equal(life.form,'pupa');
 assert.equal(turnTime(life,360),false);assert.equal(turnTime(life,90),true);assert.equal(life.form,'adult');
 assert.equal(turnTime(life,999),false);
});
test('winding counts both ways and does not jump at the seam',()=>{assert.equal(wind(170,-170),20);assert.equal(wind(10,-10),20);});
