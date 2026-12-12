import test from 'node:test';
import assert from 'node:assert/strict';
import {matchedPairs,contrast} from '../src/palettes.js';
import {typography} from '../src/typography.js';

test('photo pairings are repeatable, distinct and keep readable paper contrast',()=>{
 for(const tone of [null,[63,90,62],[200,156,126],[40,50,120]])for(let i=0;i<6;i++){
  const choices=matchedPairs(tone,i);
  assert.deepEqual(choices,matchedPairs(tone,i));
  assert.equal(new Set(choices.map(v=>v.font)).size,6);
  assert.equal(new Set(choices.map(v=>v.p.id)).size,6);
  for(const {p,font} of choices){
   assert.ok(typography[font]);
   assert.ok(contrast(...p.colors)>=4.5);
  }
 }
 assert.notDeepEqual(matchedPairs([42,65,86]).map(v=>v.p.id),matchedPairs([140,84,50]).map(v=>v.p.id));
});
