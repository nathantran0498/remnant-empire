(function(root){
'use strict';
// Fighter's own action vocabulary; neither its poses nor its skill mapping affect other classes.
const row=n=>Array.from({length:6},(_,i)=>n*6+i),action=(n,{impact=[3],recovery=[4,5]}={})=>({frames:row(n),windup:[n*6,n*6+1,n*6+2],strike:impact.map(i=>n*6+i),recover:recovery.map(i=>n*6+i)});
const clips={idle:{frames:row(0)},walk:{frames:row(1)},slash:action(2),overhead:action(3,{impact:[3,4],recovery:[5]}),sweep:action(4),heal:action(5),guard:action(6),charge:action(7),hit:{frames:row(8)},stun:{frames:row(9)},riposte:{frames:[38,39,14,15,16,17],windup:[38,39,14],strike:[15],recover:[16,17]}};
const skills={attack:'slash','fighter-strike':'overhead','fighter-wind':'heal','fighter-golden':'guard','fighter-strength':'charge','fighter-bleed':'slash','fighter-sweep':'sweep','fighter-rally':'charge','fighter-endurance':'guard','fighter-break':'overhead','fighter-counter':'guard','fighter-quake':'overhead','fighter-dusk':'slash','fighter-iron-aegis':'guard','fighter-combination':'slash','fighter-combo':'slash','fighter-blood-pact':'charge','fighter-thunderbreak':'overhead','fighter-bloodstorm':'sweep','fighter-armybreaker':'overhead','fighter-adamant':'guard','fighter-ascendance':'charge'};
const pack={classId:'Fighter',genders:{male:root.RemnantFighterMaleMotion,female:root.RemnantFighterFemaleMotion},clips,skills,styles:{heal:'heal',armor:'guard',shield:'guard',counter:'guard',bloodshield:'charge',warcry:'charge',quake:'overhead',heavy:'overhead',rend:'slash',breaker:'overhead',cleave:'sweep'},effects:{armorWard:'guard',endurance:'guard',counter:'guard',ironAegis:'guard',bloodPact:'charge',battleRage:'charge',ascendance:'charge'},hitMs:280};
root.RemnantFighterMotion=pack;root.RemnantClassMotion.register('Fighter',pack);
})(globalThis);
