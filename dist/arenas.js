(function(root){
'use strict';
const DEFAULT='ruins';
const LAYOUTS={
 ruins:{id:'ruins',name:'Đường mòn tàn tích',theme:'ruins',seed:7143,obstacles:[{x:8.1,y:3.4,w:1.05,h:2.65,type:'wall'},{x:10.8,y:8,w:2.1,h:.9,type:'wall'},{x:4,y:3.2,r:.65,type:'tree'},{x:16.9,y:9.2,r:.78,type:'tree'},{x:12.8,y:2.3,r:.55,type:'pillar'}]},
 'forest-clearing':{id:'forest-clearing',name:'Trảng rừng Irrawa',theme:'clearing',seed:28471,obstacles:[{x:7.4,y:3,r:.6,type:'tree'},{x:11.6,y:9.8,r:.7,type:'tree'},{x:17.3,y:5.9,r:.75,type:'tree'},{x:2.6,y:2.3,r:.65,type:'tree'},{x:10.4,y:2.3,r:.55,type:'rock'},{x:6.7,y:9.6,r:.5,type:'rock'},{x:12,y:6.7,w:2.1,h:.55,type:'log'}]},
 'forest-brook':{id:'forest-brook',name:'Bờ suối Irrawa',theme:'brook',seed:58139,obstacles:[{x:7.1,y:2.7,r:.65,type:'tree'},{x:12,y:10,r:.7,type:'tree'},{x:18.3,y:7.5,r:.7,type:'tree'},{x:2.1,y:10.2,r:.65,type:'tree'},{x:9.1,y:9.5,r:.55,type:'rock'},{x:11.4,y:2.2,r:.6,type:'rock'},{x:5.2,y:4.3,w:1.8,h:.5,type:'log'}]}
};
const FOREST_IDS=Object.keys(LAYOUTS);
function get(id){const layout=LAYOUTS[id]||LAYOUTS[DEFAULT];return {...layout,obstacles:layout.obstacles.map(o=>({...o}))};}
function choose(random=Math.random){const n=Number(random());return FOREST_IDS[Math.floor(Math.max(0,Math.min(.999999,Number.isFinite(n)?n:0))*FOREST_IDS.length)];}
root.RemnantArenas={DEFAULT,LAYOUTS,FOREST_IDS,get,choose};
})(globalThis);
