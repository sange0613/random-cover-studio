import test from 'node:test';
import assert from 'node:assert/strict';
import {generateComposition} from '../src/generative.js';
const copy={title:'不稳定边界\nUNSTABLE BOUNDARY',brand:'自然展览',subtitle:'ART EXHIBITION',kicker:'2026.10.04',freeParagraphs:'第一段，观看与秩序。\n段内换行保留。\n\n第二段，留白与边界。\n\n第三段，主办方信息。'};
test('generative plans are stable for export and history, and cover all structures',()=>{
 const families=new Set();for(let seed=1;seed<=500;seed++){const s={...copy,freeSeed:seed*991};const a=generateComposition(s);assert.deepEqual(a,generateComposition(s));families.add(a.family);assert.deepEqual(a.items.filter(e=>e.kind==='paragraph').map(e=>e.value),copy.freeParagraphs.split('\n\n'));}assert.equal(families.size,10);
});
test('variable paragraph plans stay inside margins and do not overlap',()=>{
 for(let seed=1;seed<200;seed++)for(const count of [0,1,3,8,10]){const s={...copy,freeSeed:seed*1703,freeParagraphs:Array.from({length:count},(_,i)=>'段落 '+i).join('\n\n'),freePhoto:true};const items=generateComposition(s).items.filter(e=>e.kind!=='circle'&&e.kind!=='overlay');
 for(const e of items){assert.ok(e.x>=0&&e.y>=0&&e.x+e.w<=1&&e.y+e.h<=1,JSON.stringify(e));}
 for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++){const a=items[i],b=items[j];assert.ok(a.x+a.w<=b.x+.0001||b.x+b.w<=a.x+.0001||a.y+a.h<=b.y+.0001||b.y+b.h<=a.y+.0001,`${seed}: ${a.kind} overlaps ${b.kind}`);}}
});

test('fold composition is seeded, keeps text boxes separate and never draws guides',()=>{
 const input={freeFold:true,title:'空间的尺度',subtitle:'住宅改造',brand:'案例档案',freeParagraphs:'光线\n\n材料',freeRules:true,freePhoto:true};
 const families=new Set();
 for(let seed=1;seed<=100;seed++){
  const state={...input,freeSeed:seed};
  const plan=generateComposition(state);
  assert.deepEqual(plan,generateComposition(state));
  assert.equal(plan.rules,false);
  families.add(plan.family);
  assert.ok(plan.items.some(item=>Math.abs(item.rotate)===90));
  assert.ok(plan.items.some(item=>item.rotate===0));
  plan.items.forEach((item,index)=>{
   assert.ok(item.x>=0&&item.x+item.w<=1&&item.y+item.h<=1);
   for(const other of plan.items.slice(0,index)){
    assert.ok(item.x+item.w<=other.x+1e-8||other.x+other.w<=item.x+1e-8||
     item.y+item.h<=other.y+1e-8||other.y+other.h<=item.y+1e-8);
   }
  });
 }
 assert.equal(families.size,12);
});

import {balanceHeadline} from '../src/generative-render.js';
test('case headlines balance short last lines',()=>{
 assert.deepEqual(balanceHeadline('光落在日常',4),['光落在','日常']);
});
test('case grids reserve an independent photo and preserve the five fields',()=>{
 for(const ratio of ['3:4','16:9','9:16','1:1'])for(let i=0;i<4;i++)for(let seed=1;seed<100;seed++){
  const state={...copy,ratio,freeSeed:seed*799,freeRoute:'case'+i,freeFreedom:100};
  const {items}=generateComposition(state);
  assert.equal(items.length,6);
  assert.equal(items.filter(e=>e.kind==='photo').length,1);
  assert.deepEqual(generateComposition({...state,freePhoto:false}).items,items.filter(e=>e.kind!=='photo'));
  for(const [idx,a] of items.entries()){
   assert.ok(a.x>=0&&a.y>=0&&a.x+a.w<=1.00001&&a.y+a.h<=1.00001);
   for(const b of items.slice(idx+1))assert.ok(a.x+a.w<=b.x+.0001||b.x+b.w<=a.x+.0001||a.y+a.h<=b.y+.0001||b.y+b.h<=a.y+.0001);
  }
 }
});
