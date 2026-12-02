import test from 'node:test';
import assert from 'node:assert/strict';
import {mean,total,scoreCount,scoreText,validateRecord} from '../site/assets/model.js';
const base={id:'test',name:'Test',day:2,time:'19:15',duration:30,files:[],scores:[null,null,null,null]};
test('empty scores are not zero',()=>{assert.equal(total(base),null);assert.equal(scoreText(base),'Not scored');assert.equal(mean([]),null)});
test('partial assessments retain denominator',()=>{let r={...base,scores:[7.5,6.5,5.5,null]};assert.equal(total(r),null);assert.equal(scoreText(r),'19.5 / 30');assert.equal(scoreCount(r),3)});
test('complete scores and genuine zeros',()=>{assert.equal(total({...base,scores:[8,7,6,0]}),21);assert.equal(scoreText({...base,scores:[0,0,0,0]}),'0 / 40');assert.equal(mean([0,10]),5)});
test('record validation',()=>{assert.equal(validateRecord(base),base);for(const change of [{day:1},{day:32},{name:' '},{duration:-1},{scores:[0,10,11,null]},{scores:[0,10,NaN,null]},{time:'99:99'}])assert.throws(()=>validateRecord({...base,...change}));});
