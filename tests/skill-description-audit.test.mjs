import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {model} from './model.mjs';
test('all class and companion ranks retain concise damage/effect descriptions and valid references',()=>{
 const {P,R,CP}=model(),p=P.normalizeProgress({classId:'Fighter',level:105,companions:{version:2,roster:Object.fromEntries(Object.keys(CP.CATALOG).map(id=>[id,{unlocked:true,level:105,xpVersion:CP.XP_VERSION}]))}}),examples=[];
 for(const id of Object.keys(R.CLASSES)){p.classId=id;examples.push([R.basicAttack(id),P.characterStats(p)]);for(const n of P.nodesFor(id))for(let r=1;r<=5;r++)examples.push([P.abilityFor(p,n.id,r),P.characterStats(p)]);}
 for(const id of Object.keys(CP.CATALOG)){for(let r=1;r<=5;r++)examples.push([CP.basic(id,r),CP.stats(p,id)]);for(const n of CP.nodesFor(id))for(let r=1;r<=7;r++)examples.push([CP.ability(p,n.id,r),CP.stats(p,id)]);}
 let count=0;for(const [s,stats]of examples){const html=R.skillBodyHTML(s,stats),doc=JSDOM.fragment(html),text=doc.textContent;count++;assert.ok(text.trim(),s.id);assert.doesNotMatch(text,/undefined|NaN|pipeline|snapshot|đệ quy|roll|thông số gốc|đồng hồ|raw|hiệu dụng/i,s.id);assert.ok(text.split(/\s+/).length<=100,s.id+' too long');assert.equal(doc.querySelector('script'),null);assert.equal(doc.querySelector('.effect-reference .effect-reference'),null);for(const ref of doc.querySelectorAll('.effect-reference'))assert.ok(ref.dataset.definition?.length>=5,s.id);if(R.damageTypeOf(s)&&!s.psychicWire)assert.ok(doc.querySelector('.skill-damage'),s.id+' missing damage');assert.doesNotMatch(R.skillInfo(s,stats),/\.\p{Lu}/u,s.id+' joined sentences');}
 assert.ok(count>1000);console.log(`Audited ${count} skill/rank descriptions.`);
});
