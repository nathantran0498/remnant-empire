(function(root){
'use strict';
const DEFAULT='ruins';
const LAYOUTS={
 ruins:{id:'ruins',name:'Đường mòn tàn tích',theme:'ruins',seed:7143,obstacles:[{x:8.1,y:3.4,w:1.05,h:2.65,type:'wall'},{x:10.8,y:8,w:2.1,h:.9,type:'wall'},{x:4,y:3.2,r:.65,type:'tree'},{x:16.9,y:9.2,r:.78,type:'tree'},{x:12.8,y:2.3,r:.55,type:'pillar'}]},
 'forest-clearing':{id:'forest-clearing',name:'Trảng rừng Irrawa',theme:'clearing',seed:28471,obstacles:[{x:7.4,y:3,r:.6,type:'tree'},{x:11.6,y:9.8,r:.7,type:'tree'},{x:17.3,y:5.9,r:.75,type:'tree'},{x:2.6,y:2.3,r:.65,type:'tree'},{x:10.4,y:2.3,r:.55,type:'rock'},{x:6.7,y:9.6,r:.5,type:'rock'},{x:12,y:6.7,w:2.1,h:.55,type:'log'}]},
 'forest-brook':{id:'forest-brook',name:'Bờ suối Irrawa',theme:'brook',seed:58139,obstacles:[{x:7.1,y:2.7,r:.65,type:'tree'},{x:12,y:10,r:.7,type:'tree'},{x:18.3,y:7.5,r:.7,type:'tree'},{x:2.1,y:10.2,r:.65,type:'tree'},{x:9.1,y:9.5,r:.55,type:'rock'},{x:11.4,y:2.2,r:.6,type:'rock'},{x:5.2,y:4.3,w:1.8,h:.5,type:'log'}]}
};
LAYOUTS['taxorr-mire']={id:'taxorr-mire',name:'Bãi lầy Taxorr',theme:'swamp',seed:61047,obstacles:[{x:7.4,y:3,r:.6,type:'deadTree'},{x:11.6,y:9.8,r:.7,type:'deadTree'},{x:17.3,y:5.9,r:.75,type:'deadTree'},{x:2.6,y:2.3,r:.65,type:'deadTree'},{x:10.4,y:2.3,r:.55,type:'rock'},{x:6.7,y:9.6,r:.5,type:'rock'},{x:12,y:6.7,w:2.1,h:.55,type:'log'}]};
LAYOUTS['taxorr-roots']={id:'taxorr-roots',name:'Rễ chết Taxorr',theme:'swamp',seed:71039,obstacles:[{x:7.1,y:2.7,r:.65,type:'deadTree'},{x:12,y:10,r:.7,type:'deadTree'},{x:18.3,y:7.5,r:.7,type:'deadTree'},{x:2.1,y:10.2,r:.65,type:'deadTree'},{x:9.1,y:9.5,r:.55,type:'rock'},{x:11.4,y:2.2,r:.6,type:'rock'},{x:5.2,y:4.3,w:1.8,h:.5,type:'log'}]};
LAYOUTS['bolspock-barricade']={id:'bolspock-barricade',name:'Chiến lũy Bolspock',theme:'war',seed:86121,obstacles:[{x:7.4,y:3,r:.6,type:'deadTree'},{x:11.6,y:9.8,r:.7,type:'rock'},{x:17.3,y:5.9,r:.75,type:'deadTree'},{x:2.6,y:2.3,r:.65,type:'rock'},{x:10.4,y:2.3,w:2.2,h:.45,type:'wall'},{x:6.7,y:9.6,r:.5,type:'deadTree'},{x:12,y:6.7,w:2.1,h:.55,type:'log'}],fires:[{x:3,y:10.4,r:.6},{x:10.9,y:2.5,r:.6},{x:18,y:2.2,r:.8},{x:17.7,y:10.3,r:.65}]};
LAYOUTS['bolspock-embers']={id:'bolspock-embers',name:'Doanh trại rực lửa',theme:'war',seed:96717,obstacles:[{x:7.1,y:2.7,r:.65,type:'deadTree'},{x:12,y:10,r:.7,type:'deadTree'},{x:18.3,y:7.5,r:.7,type:'rock'},{x:2.1,y:10.2,r:.65,type:'rock'},{x:9.1,y:9.5,w:1.5,h:.4,type:'wall'},{x:11.4,y:2.2,r:.6,type:'rock'},{x:5.2,y:4.3,w:1.8,h:.5,type:'log'}],fires:[{x:5.8,y:4.3,r:.65},{x:15.5,y:10.5,r:.8},{x:18,y:3,r:.65},{x:2.2,y:1.4,r:.7}]};
// Frontier atlas sprites stand on the front edge of their ground footprint.
const frontierSolid=(type,x,front,w,h)=>({type,x:x-w/2,y:front-h,w,h});
const crater=(x,y,size)=>({type:'crater',x,y,size,ground:true});
LAYOUTS['frontier-convoy']={
 id:'frontier-convoy',name:'Đoàn xe tiếp tế vỡ nát',theme:'frontier',seed:18725,
 obstacles:[
  frontierSolid('wagon',8,3.5,2.7,1.08),frontierSolid('barrels',12.2,8.8,1.4,.68),
  frontierSolid('wheel',6,9.7,1.1,.45),frontierSolid('grain',14,2.3,1.6,.67),
  frontierSolid('rubble',17,10,1.8,.82),{x:17.5,y:4,r:.6,type:'deadTree'},{x:3,y:2.5,r:.55,type:'rock'}
 ],
 props:[crater(10,6,2.2)],fires:[{x:2,y:10,r:.6},{x:16,y:2,r:.65},{x:18,y:9,r:.5}]
};
LAYOUTS['frontier-craters']={
 id:'frontier-craters',name:'Vành đai hố pháo',theme:'frontier',seed:25187,
 obstacles:[
  frontierSolid('wagon',12.5,9.6,2.5,1.02),frontierSolid('barrels',17.5,7,1.4,.68),
  frontierSolid('rubble',3,3,1.8,.82),frontierSolid('grain',14,11,1.8,.72),
  frontierSolid('wheel',6,8,1.1,.45),{x:7,y:2.8,r:.6,type:'deadTree'},{x:4,y:10,r:.55,type:'rock'}
 ],
 props:[crater(9,6,2.5),crater(15,3,2)],fires:[{x:2,y:1.8,r:.5},{x:10,y:10.8,r:.65},{x:18,y:2,r:.6}]
};
LAYOUTS['frontier-breach']={
 id:'frontier-breach',name:'Chiến lũy gãy',theme:'frontier',seed:36417,
 road:[{x:0,y:9.5},{x:5,y:8},{x:10.5,y:6.5},{x:15.5,y:5.5},{x:20,y:4.8}],
 obstacles:[
  frontierSolid('palisade',6.8,5.2,2.4,.62),frontierSolid('palisade',10.1,3.9,2.5,.66),
  frontierSolid('rubble',9.1,8.9,1.7,.76),frontierSolid('barrels',17.1,9.8,1.4,.68),
  {x:18.2,y:5.9,r:.55,type:'deadTree'},{x:2.6,y:3.3,r:.53,type:'rock'}
 ],
 props:[crater(5.9,11,2.2),crater(13.4,7.3,1.8),crater(17.4,3.1,2.25)],
 fires:[{x:6.9,y:4.7,r:.52},{x:12.7,y:1.8,r:.61},{x:18.7,y:9.9,r:.59}]
};
LAYOUTS['frontier-watchpost']={
 id:'frontier-watchpost',name:'Trạm gác tro tàn',theme:'frontier',seed:40889,
 road:[{x:0,y:6.4},{x:5,y:6.1},{x:9.4,y:6.6},{x:13.7,y:8.4},{x:20,y:9.7}],
 obstacles:[
  frontierSolid('guardhouse',8.4,4.8,2.8,1.12),frontierSolid('wagon',10.7,10.4,2.5,1.06),
  frontierSolid('wheel',8.2,11,1.1,.45),frontierSolid('grain',16.75,3.1,1.5,.63),
  frontierSolid('barrels',17.65,7.6,1.35,.67),{x:3,y:10,r:.53,type:'rock'}
 ],
 props:[crater(6.25,8.8,1.85),crater(13.3,3.1,2.25),crater(16.3,11,1.6)],
 fires:[{x:6.9,y:3.2,r:.55},{x:10.6,y:9.9,r:.72},{x:18.4,y:3.4,r:.63}]
};
const MAWLES_IDS=['mawles-meadow','mawles-lotus','mawles-silverfall','mawles-wildgarden','mawles-sunstone'];
LAYOUTS['mawles-meadow']={id:'mawles-meadow',name:'Đồng hoa Mawles',theme:'mawles',seed:26321,obstacles:[{x:6.5,y:2.8,r:.55,type:'tree'},{x:10.4,y:10.4,r:.6,type:'tree'},{x:16.8,y:3,r:.55,type:'rock'},{x:4.5,y:10,r:.45,type:'rock'}],props:[{x:2,y:3,type:'antiqueLamp',size:1.8},{x:9,y:10.5,type:'flowers',size:1.2},{x:16,y:1.8,type:'flowers',size:1.3}]};
LAYOUTS['mawles-lotus']={id:'mawles-lotus',name:'Bờ hồ sen Mawles',theme:'mawles',seed:29612,obstacles:[{x:6,y:2.6,r:.55,type:'tree'},{x:11,y:9.8,r:.5,type:'rock'},{x:17.2,y:8.6,r:.6,type:'tree'}],props:[{x:2,y:2,type:'lotus',size:1.5},{x:15,y:2,type:'antiqueLamp',size:1.7},{x:5,y:9.5,type:'flowers',size:1}]};
LAYOUTS['mawles-silverfall']={id:'mawles-silverfall',name:'Chân thác Ngân Lưu',theme:'mawles',meadowStyle:'waterfall',waterfallBackdrop:{x:.25,y:-.35,w:8.8,h:3.79},seed:31621,obstacles:[{x:.5,y:.45,w:7.7,h:2.4,type:'lotusLake'},{x:8.8,y:2.6,r:.5,type:'rock'},{x:12.6,y:9.8,r:.65,type:'rock'},{x:18.2,y:10.5,r:.5,type:'tree',height:2.7}],props:[{x:8.5,y:3.4,type:'flowerBush',size:1.1,variant:0},{x:2,y:10,type:'antiqueLamp',size:1.8},{x:9,y:10.7,type:'flowerBush',size:1.2,variant:2},{x:16.8,y:2,type:'shrub',size:1.2},{x:18.2,y:3.5,type:'flowers',size:1.3,variant:1},{x:1.2,y:9,type:'flowers',size:1.2,variant:0}]};
LAYOUTS['mawles-wildgarden']={id:'mawles-wildgarden',name:'Vườn Hoa Lãng Quên',theme:'mawles',meadowStyle:'garden',seed:33781,obstacles:[{x:2,y:2.7,r:.5,type:'tree',height:3.3},{x:5.3,y:2.8,w:2.1,h:.18,type:'twigFence'},{x:12,y:9.7,w:2.8,h:.18,type:'twigFence'},{x:7.8,y:8.7,w:1.8,h:.55,type:'log'},{x:17.8,y:10.2,r:.5,type:'rock'}],props:[{x:4.7,y:3.3,type:'antiqueLamp',size:1.8},{x:15.5,y:10.7,type:'antiqueLamp',size:1.8},{x:5.4,y:3.5,type:'flowerBush',size:1.2,variant:1},{x:7.4,y:3.6,type:'flowerBush',size:1,variant:2},{x:12.1,y:10.7,type:'flowerBush',size:1.1,variant:0},{x:14,y:10.7,type:'flowerBush',size:1.2,variant:1},{x:18.2,y:2.2,type:'flowerBush',size:1.4,variant:2},{x:1.2,y:10.5,type:'shrub',size:1.2}]};
LAYOUTS['mawles-sunstone']={id:'mawles-sunstone',name:'Bãi Đá Hoa Nắng',theme:'mawles',meadowStyle:'stone',seed:35117,obstacles:[{x:8,y:3.4,r:.7,type:'rock',variant:1},{x:12.5,y:8.7,r:.7,type:'rock'},{x:17.8,y:2.3,r:.45,type:'rock',variant:1},{x:5.5,y:9,w:1.8,h:.55,type:'log'},{x:1.7,y:2.5,r:.5,type:'tree',height:3},{x:18.4,y:10.6,r:.45,type:'tree',height:2.8}],props:[{x:7.1,y:3.8,type:'flowerBush',size:1,variant:0},{x:13.5,y:9.2,type:'flowerBush',size:1.2,variant:1},{x:18.5,y:3.1,type:'flowerBush',size:.95,variant:0},{x:5,y:10,type:'shrub',size:1.2},{x:4,y:2,type:'flowers',size:1.4,variant:0},{x:17,y:10.8,type:'flowers',size:1.2,variant:1}]};
const CAVE_IDS=['cave-grotto','cave-veins'];
LAYOUTS['cave-grotto']={
 id:'cave-grotto',name:'Lòng hang Lam Thạch',theme:'cave',seed:31431,
 obstacles:[{type:'caveWall',x:7.4,y:1,w:2.5,h:2},{type:'caveWall',x:10.2,y:8.8,w:4.7,h:1.7},
  {type:'caveWall',x:16.2,y:2.5,w:2.1,h:1.3},{type:'rock',x:4.9,y:9.8,r:.6}],
 props:[{type:'caveCrystal',x:8.15,y:3.25,variant:1},{type:'caveCrystal',x:14.2,y:10.9,variant:3},
  {type:'caveCrystal',x:18.7,y:3.8,variant:2}],
 cavePools:[{x:2,y:1.15,w:3.8,h:1.6},{x:13.9,y:10.75,w:5,h:1}]
};
LAYOUTS['cave-veins']={
 id:'cave-veins',name:'Mạch Nước Ánh Ngọc',theme:'cave',seed:34317,
 obstacles:[{type:'caveWall',x:3.1,y:1.1,w:3.25,h:1.5},{type:'caveWall',x:9.4,y:4.3,w:1.5,h:1.15},
  {type:'caveWall',x:15.6,y:9.1,w:3.1,h:1.4},{type:'rock',x:7.5,y:8.7,r:.6}],
 props:[{type:'caveCrystal',x:5.2,y:2.9,variant:2},{type:'caveCrystal',x:16.5,y:10.9,variant:3},
  {type:'caveCrystal',x:12.8,y:1.7,variant:0}],
 cavePools:[{x:9,y:.8,w:5,h:1.2},{x:2.3,y:9.8,w:3.6,h:1.5}]
};
const DEEP_CAVE_IDS=['cave-amethyst','cave-copper-vault'];
LAYOUTS['cave-amethyst']={id:'cave-amethyst',name:'Khoang Tử Tinh',theme:'cave',deepCave:true,seed:36147,
 obstacles:[{type:'caveSpire',x:8.1,y:4.5,r:1,size:2,variant:1},
  {type:'caveSpire',x:13.2,y:9.5,r:1.1,size:2.3,variant:1},{type:'caveSpire',x:17.6,y:6.1,r:.85,size:1.7,variant:0},
  {type:'caveWall',x:1.8,y:1.1,w:5.3,h:1.5},{type:'caveWall',x:13.5,y:1.3,w:3.1,h:1.15}],
 props:[{type:'caveCrystal',x:3.2,y:3.2,size:1.55,variant:0},{type:'caveCrystal',x:10.2,y:10.7,size:1.5,variant:1},
  {type:'caveCrystal',x:19,y:3.3,size:1.35,variant:1}],
 cavePools:[{x:1,y:9.5,w:3.8,h:1.85},{x:16.6,y:9.2,w:3,h:2.1}]
};
LAYOUTS['cave-copper-vault']={id:'cave-copper-vault',name:'Hành Lang Mạch Đồng',theme:'cave',deepCave:true,seed:38273,
 obstacles:[{type:'caveSpire',x:6.7,y:9.1,r:1,size:2,variant:0},
  {type:'caveSpire',x:12.9,y:4,r:1.15,size:2.3,variant:1},{type:'caveSpire',x:17.4,y:8.6,r:.9,size:1.8,variant:1},
  {type:'caveWall',x:6.5,y:1.1,w:4.4,h:1.3},{type:'caveWall',x:9.7,y:9.6,w:4.7,h:1.1}],
 props:[{type:'caveCrystal',x:3,y:4,size:1.45,variant:1},{type:'caveCrystal',x:9.3,y:3.5,size:1.25,variant:0},
  {type:'caveCrystal',x:15.6,y:10.8,size:1.55,variant:0}],
 cavePools:[{x:.9,y:1.2,w:4.1,h:1.6},{x:15.8,y:1,w:3.65,h:1.5}]
};
const TOMB_HALL='tomb-hall',TOMB_SANCTUM='tomb-sanctum';
LAYOUTS[TOMB_HALL]={id:TOMB_HALL,name:'Hành lang Hộ Mộ',theme:'tomb',seed:30523,
 obstacles:[{type:'pillar',x:6.9,y:4.7,r:.55},{type:'pillar',x:6.9,y:9.5,r:.55},
  {type:'rock',x:13.6,y:2.3,r:.63},{type:'wall',x:11.7,y:9.4,w:3.1,h:.6}]};
LAYOUTS[TOMB_SANCTUM]={id:TOMB_SANCTUM,name:'Điện Tattankhamun',theme:'tomb',tombBoss:true,seed:30612,
 obstacles:[{type:'pillar',x:4.3,y:2.4,r:.56},{type:'pillar',x:8.2,y:2.3,r:.56},
  {type:'pillar',x:16.8,y:2.4,r:.56},{type:'pillar',x:16.7,y:9.8,r:.56},
  {type:'wall',x:11.7,y:10,w:2.8,h:.55}]};
LAYOUTS['vale-fern-court']={
 id:'vale-fern-court',name:'Sân Dương Xỉ',theme:'beast-vale',seed:53071,
 trails:[[[0,8],[6,6],[11,5.8],[15,5.9],[20,4.9]],[[5.7,12],[8,9.2],[11,5.8],[14,0]]],
 obstacles:[{x:7.6,y:3,r:.65,type:'tree'},{x:11.2,y:9.4,r:.62,type:'rock'},{x:17.3,y:2.3,r:.64,type:'tree'},{x:4.7,y:10.45,r:.44,type:'rock'}]
};
LAYOUTS['vale-stone-pen']={
 id:'vale-stone-pen',name:'Khoảnh Đá Canh Thú',theme:'beast-vale',seed:54843,
 trails:[[[0,6],[4,6.4],[9.8,6.9],[14.2,6.1],[20,7.35]],[[6.4,1],[7,5.8],[9.8,6.9],[12.1,11.9]]],
 obstacles:[{x:8,y:2.6,w:3,h:.7,type:'ruin'},{x:8.9,y:9.1,w:2.15,h:.65,type:'ruin'},{x:14,y:2.6,r:.56,type:'rock'},{x:16.7,y:10.1,r:.63,type:'tree'}]
};
const VEYRATH_IDS=['veyrath-fields','veyrath-canal'];
LAYOUTS['veyrath-fields']={id:'veyrath-fields',name:'Đường Gặt Veyrath',theme:'veyrath',seed:64013,obstacles:[{x:7,y:2.2,w:1.5,h:.7,type:'veyrathWagon',size:2.6},{x:12.6,y:9.5,w:1.1,h:.6,type:'veyrathSacks',size:1.5},{x:17.6,y:2.4,r:.5,type:'veyrathTree',size:2.8},{x:3,y:9.8,r:.45,type:'veyrathTree',size:2.6},{x:10.5,y:2.1,r:.4,type:'rock'}]};
LAYOUTS['veyrath-canal']={id:'veyrath-canal',name:'Sân Trạm Dẫn Nước',theme:'veyrath',seed:67241,obstacles:[{x:6.7,y:2.5,w:2.1,h:.6,type:'veyrathAqueduct',size:2.8},{x:13.2,y:9.4,w:1.4,h:.7,type:'veyrathSluice',size:2.3},{x:16.7,y:2.5,r:.4,type:'rock'},{x:3.2,y:9.8,w:1,h:.5,type:'veyrathSacks',size:1.4}]};
const FACTORY_IDS=['factory-pumps','factory-core'];
LAYOUTS['factory-pumps']={id:'factory-pumps',name:'Gian Bơm Áp Lực',theme:'factory',seed:43101,obstacles:[{x:6.3,y:2.3,w:2.4,h:1,type:'factoryBoiler',size:3},{x:12.8,y:9.5,w:2.2,h:.9,type:'factoryBoiler',size:2.8},{x:17,y:3,w:1.4,h:.7,type:'factoryCabinet',size:2},{x:3,y:9.7,w:1.5,h:.6,type:'factoryCrates',size:2}],props:[]};
LAYOUTS['factory-core']={id:'factory-core',name:'Sảnh Lõi Điện',theme:'factory',seed:46201,obstacles:[{x:8.5,y:2.1,w:1.6,h:1,type:'factoryTesla',size:2.7},{x:12.5,y:9.8,w:2.6,h:1,type:'factoryGenerator',size:3.3},{x:16.5,y:2.4,w:2,h:.7,type:'factoryConsole',size:2.7},{x:3,y:9.2,w:1.4,h:.7,type:'factoryCrates',size:2}],props:[]};
const FACTORY_CONTROL_IDS=['factory-control-command','factory-control-service'];
LAYOUTS['factory-control-command']={id:'factory-control-command',name:'Phòng Điều Khiển Chính',theme:'factory',factoryDepths:true,factoryControl:true,seed:55917,obstacles:[{x:6,y:1.7,w:3.3,h:1.1,type:'factoryConsole'},{x:11.2,y:1.7,w:3.3,h:1.1,type:'factoryConsole'},{x:17.2,y:2.8,w:1,h:2.1,type:'factoryCabinet'},{x:6,y:9.8,w:2.2,h:1,type:'factoryCrates'}],props:[]};
LAYOUTS['factory-control-service']={id:'factory-control-service',name:'Gian Bảo Trì Tối',theme:'factory',factoryDepths:true,factoryControl:true,seed:57631,obstacles:[{x:7,y:2,w:2.5,h:1.3,type:'factoryGenerator'},{x:12.2,y:9.3,w:2.4,h:1.5,type:'factoryPipes'},{x:16.8,y:2.5,w:1.7,h:1.3,type:'factoryConsole'},{x:3,y:9.2,w:2,h:1.4,type:'factoryCrates'}],props:[]};
const FACTORY_DEPTHS_IDS=['factory-depths-wreckage','factory-depths-blackout'];
LAYOUTS['factory-depths-wreckage']={id:'factory-depths-wreckage',name:'Xưởng Phân Rã',theme:'factory',factoryDepths:true,seed:49511,obstacles:[{x:6.2,y:2,w:2.2,h:1.3,type:'factoryPipes'},{x:13,y:9.2,w:2.4,h:1.6,type:'factoryCabinet'},{x:16.5,y:2.3,w:2,h:1.3,type:'factoryGenerator'},{x:3,y:9.3,w:1.8,h:1.3,type:'factoryCrates'}],props:[]};
LAYOUTS['factory-depths-blackout']={id:'factory-depths-blackout',name:'Phòng Điện Tắt',theme:'factory',factoryDepths:true,seed:52631,obstacles:[{x:8.2,y:2,w:2.1,h:1.4,type:'factoryCabinet'},{x:12.5,y:9.3,w:2.5,h:1.5,type:'factoryGenerator'},{x:17,y:2.4,w:1.6,h:1.2,type:'factoryPipes'},{x:3,y:9.2,w:2,h:1.4,type:'factoryCrates'}],props:[]};
const VALE_IDS=['vale-fern-court','vale-stone-pen'];
LAYOUTS['ranked-court']={id:'ranked-court',name:'Đấu trường Tebacia',theme:'ruins',seed:48177,obstacles:[{x:10,y:2.2,r:.52,type:'pillar'},{x:10,y:9.8,r:.52,type:'pillar'}]};
const FRONTIER_IDS=Object.keys(LAYOUTS).filter(id=>LAYOUTS[id].theme==='frontier');
const FOREST_IDS=Object.keys(LAYOUTS).filter(id=>id!=='ranked-court'&&!['swamp','war','frontier','mawles','cave','tomb','beast-vale','veyrath','factory'].includes(LAYOUTS[id].theme)),SWAMP_IDS=Object.keys(LAYOUTS).filter(id=>LAYOUTS[id].theme==='swamp'),WAR_IDS=Object.keys(LAYOUTS).filter(id=>LAYOUTS[id].theme==='war');
LAYOUTS['orven-court']={id:'orven-court',name:'Đài Hải Đăng',theme:'east-coast',seed:6565,obstacles:[],props:[],fires:[]};
LAYOUTS['south-court']={id:'south-court',name:'Bãi cỏ Lôi Tháp',theme:'south-outskirts',seed:7076,obstacles:[],props:[],fires:[]};
LAYOUTS['stone-court']={...LAYOUTS['south-court'],id:'stone-court',name:'Mạch đá hổ phách',obstacles:[
 {x:3.3,y:2.6,r:.77,type:'rock',crag:0},{x:7.3,y:4,r:.94,type:'rock',crag:3},
 {x:12.5,y:2,r:.72,type:'rock',crag:2},{x:12.7,y:8.3,r:.9,type:'rock',crag:0},
 {x:8.6,y:9.9,r:.77,type:'rock',crag:1},{x:16.9,y:9.95,r:.83,type:'rock',crag:2}
]};
LAYOUTS['coast-strand']={id:'coast-strand',name:'Bãi triều',theme:'east-coast',seed:6569,obstacles:[{x:6,y:3,r:.61,type:'rock'},{x:12,y:9,r:.65,type:'rock'}],props:[],fires:[]};
LAYOUTS['west-road']={id:'west-road',name:'Đường xe lương',theme:'west-relay',seed:6064,obstacles:[{x:6,y:3,r:.65,type:'rock'},{x:13,y:8.5,w:2,h:.65,type:'log'}],props:[],fires:[]};
function get(id){const layout=LAYOUTS[id]||LAYOUTS[DEFAULT];return {...layout,...(layout.road?{road:layout.road.map(p=>({...p}))}:{}),obstacles:layout.obstacles.map(o=>({...o})),fires:(layout.fires||[]).map(f=>({...f})),props:(layout.props||[]).map(p=>({...p}))};}
// Artwork stays in its original 20 × 12 frame. Only collision and actor positions use the larger floor.
function battleFloor(layout,boss){
 if(layout.theme==="tower")return {k:1,width:32,height:24,obstacles:[]};
 const circle=layout.id==='orven-court',k=circle?root.RemnantOrven.scale:boss?root.RemnantWorld.BOSS_SCALE:1;
 const obstacles=k===1?layout.obstacles:layout.obstacles.map(o=>{
  const scaled={...o};
  for(const key of ['x','y','w','h','r','height','size'])if(typeof o[key]==='number')scaled[key]*=k;
  return scaled;
 });
 return {k,width:circle?root.RemnantOrven.center.x*2:20*k,height:(circle?16:12)*k,obstacles};
}
function placeUnits(list,width,height,step,spacing,open,arenaId,desired=1.1){
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const occupied=[],displaced=[];
 // Preserve authored positions that already work before relocating any blocked unit.
 for(const unit of list){
  if(unit.hp<=0)continue;
  const valid=open(unit)&&occupied.every(other=>dist(unit,other)>=spacing);
  (valid?occupied:displaced).push(unit);
 }
 for(const unit of displaced){
  let closest=null,roomiest=null,closestDistance=Infinity,roomyDistance=Infinity;
  for(let y=.75;y<=height-.55;y+=step)for(let x=.5;x<=width-.45;x+=step){
   const point={x,y};
   if(!open(point)||occupied.some(other=>dist(point,other)<spacing))continue;
   const distance=dist(point,unit);
   if(distance<closestDistance){closest=point;closestDistance=distance;}
   if(distance<roomyDistance&&occupied.every(other=>dist(point,other)>=desired)){roomiest=point;roomyDistance=distance;}
  }
  const spawn=roomiest||closest;
  if(!spawn)throw new Error(`Arena ${arenaId} has no open spawn for ${unit.id}`);
  Object.assign(unit,spawn);
  occupied.push(unit);
 }
}
function bossSpawn(circle,seat,companion=false,enemy=false){
 const k=circle?root.RemnantOrven.scale:root.RemnantWorld.BOSS_SCALE;
 if(circle){
  const offset=[0,-1,1,-2,2][seat];
  const dx=enemy?(seat?3.6:4.95):companion?-5.48:-3.6;
  return {x:root.RemnantOrven.center.x+dx*k,y:root.RemnantOrven.center.y+offset*(companion?1.64:1.87)*k};
 }
 if(enemy)return {x:[17,14.3,14.3,17.6,17.6][seat]*k,y:[6,4,8,2,10][seat]*k};
 return {x:(companion?1.9:4.8)*k,y:(6+[0,-2.15,2.15,-4.3,4.3][seat])*k};
}
function blocksPoint(obstacles,p,padding=0){
 return obstacles.some(o=>o.r?Math.hypot(p.x-o.x,p.y-o.y)<o.r+padding:
  p.x>o.x-padding&&p.x<o.x+o.w+padding&&p.y>o.y-padding&&p.y<o.y+o.h+padding);
}
function choose(random=Math.random){const n=Number(random());return FOREST_IDS[Math.floor(Math.max(0,Math.min(.999999,Number.isFinite(n)?n:0))*FOREST_IDS.length)];}
function chooseForZone(zoneId,random=Math.random){if(zoneId==='south-outskirts')return 'south-court';if(zoneId==='east-coast')return 'coast-strand';if(zoneId==='west-relay')return 'west-road';if(zoneId==='abandoned-factory-control')return FACTORY_CONTROL_IDS[root.RemnantRules.rollInt(0,FACTORY_CONTROL_IDS.length-1,random)];if(zoneId==='abandoned-factory-depths')return FACTORY_DEPTHS_IDS[root.RemnantRules.rollInt(0,FACTORY_DEPTHS_IDS.length-1,random)];if(zoneId==='abandoned-factory')return FACTORY_IDS[root.RemnantRules.rollInt(0,FACTORY_IDS.length-1,random)];if(zoneId==='veyrath')return VEYRATH_IDS[root.RemnantRules.rollInt(0,VEYRATH_IDS.length-1,random)];if(zoneId==='lake-tomb'||zoneId==='dungeon-30-4-lake-tomb')return TOMB_HALL;if(zoneId==='beast-vale')return VALE_IDS[root.RemnantRules.rollInt(0,VALE_IDS.length-1,random)];if(zoneId==='mawles-cave-depths')return DEEP_CAVE_IDS[root.RemnantRules.rollInt(0,DEEP_CAVE_IDS.length-1,random)];if(zoneId==='mawles-cave')return CAVE_IDS[root.RemnantRules.rollInt(0,CAVE_IDS.length-1,random)];if(zoneId==='mawles')return MAWLES_IDS[root.RemnantRules.rollInt(0,MAWLES_IDS.length-1,random)];if(zoneId==='frontier')return FRONTIER_IDS[root.RemnantRules.rollInt(0,FRONTIER_IDS.length-1,random)];if(zoneId==='bolspock')return WAR_IDS[root.RemnantRules.rollInt(0,WAR_IDS.length-1,random)];if(zoneId!=='taxorr')return zoneId==='irrowa'?choose(random):DEFAULT;return SWAMP_IDS[root.RemnantRules.rollInt(0,SWAMP_IDS.length-1,random)];}
function oval(g,x,y,rx,ry,color){g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();}
// Shared creature art in map metres and arena pixels, without UI or hit geometry.
function drawCreature(g,species,x,y,size=1,time=0,boss=false){
 if(!['bat','crocodile','darktree','bird','infected','darkSorcerer'].includes(species))return false;g.save();g.translate(x,y);g.scale(size,size);oval(g,.03,.12,.5,.17,'#0b1e1c80');
 if(species==='bat'){const wing=.09*Math.sin(time/140);g.fillStyle=boss?'#23182f':'#49344e';g.strokeStyle=boss?'#bc75d4':'#a178a6';g.lineWidth=.025;for(const side of [-1,1]){g.beginPath();g.moveTo(0,-.75);g.quadraticCurveTo(side*.5,-1.45-wing,side*.95,-.9+wing);g.lineTo(side*.7,-.7);g.lineTo(side*.57,-.86);g.lineTo(side*.38,-.58);g.lineTo(side*.2,-.72);g.closePath();g.fill();g.stroke();}oval(g,0,-.65,.19,.4,boss?'#42284e':'#6a5269');g.fillStyle='#937b91';g.beginPath();g.moveTo(-.2,-.93);g.lineTo(-.18,-1.23);g.lineTo(0,-1.01);g.lineTo(.18,-1.23);g.lineTo(.2,-.93);g.fill();oval(g,-.07,-.92,.035,.035,boss?'#ff6b62':'#edb4cd');oval(g,.07,-.92,.035,.035,boss?'#ff6b62':'#edb4cd');}
 if(species==='crocodile'){g.fillStyle=boss?'#657343':'#4d6d4b';g.beginPath();g.moveTo(-.4,-.28);g.lineTo(-1,-.35);g.lineTo(-.55,-.6);g.lineTo(.45,-.65);g.lineTo(1.03,-.4);g.lineTo(.95,-.18);g.lineTo(.33,-.08);g.closePath();g.fill();for(const xx of [-.35,.32]){oval(g,xx,-.06,.16,.12,'#39543d');oval(g,xx,-.53,.13,.1,'#39543d');}g.fillStyle=boss?'#d0b773':'#96aa6b';for(let i=0;i<6;i++){const xx=-.53+i*.19;g.beginPath();g.moveTo(xx,-.55);g.lineTo(xx+.06,-.78);g.lineTo(xx+.16,-.56);g.fill();}oval(g,.63,-.48,.07,.06,'#dbc7d7');oval(g,.65,-.48,.025,.05,'#6f385f');g.strokeStyle='#1e352b';g.lineWidth=.035;g.beginPath();g.moveTo(.4,-.27);g.lineTo(.98,-.31);g.stroke();g.fillStyle='#c7c4a3';for(let i=0;i<5;i++)g.fillRect(.45+i*.1,-.29,.035,.08);oval(g,-.2,-.4,.06,.04,'#94719a');oval(g,.1,-.32,.045,.035,'#b48db4');}
 if(species==='darktree'){g.strokeStyle='#303b32';g.lineWidth=.13;g.lineCap='round';g.beginPath();g.moveTo(0,-.1);g.lineTo(-.45,.15);g.moveTo(0,-.1);g.lineTo(.5,.1);g.moveTo(-.03,-.55);g.lineTo(-.55,-1.1);g.lineTo(-.65,-1.4);g.moveTo(.05,-.8);g.lineTo(.55,-1.2);g.lineTo(.65,-1.45);g.moveTo(0,-1.05);g.lineTo(-.12,-1.65);g.stroke();g.fillStyle='#4a473a';g.beginPath();g.moveTo(-.3,.05);g.lineTo(-.2,-1.35);g.lineTo(.15,-1.5);g.lineTo(.33,.05);g.fill();for(const [xx,yy]of [[-.5,-1.25],[.45,-1.35],[-.1,-1.6]])oval(g,xx,yy,.28,.14,'#283e35');oval(g,0,-.55,.1,.2,'#8c669c');oval(g,-.12,-1.03,.04,.055,'#b49cc9');oval(g,.13,-1.03,.04,.055,'#b49cc9');}
 if(species==='bird'){const flap=Math.sin(time/160)*.15;g.fillStyle='#514b66';g.strokeStyle='#999083';g.lineWidth=.025;for(const side of [-1,1]){g.beginPath();g.moveTo(0,-.65);g.lineTo(side*.75,-1.15-flap);g.lineTo(side*.9,-.72+flap);g.lineTo(side*.63,-.75);g.lineTo(side*.67,-.55);g.lineTo(side*.38,-.62);g.lineTo(side*.25,-.4);g.closePath();g.fill();g.stroke();}oval(g,0,-.55,.25,.36,'#746878');oval(g,.14,-.91,.19,.17,'#8d828b');g.fillStyle='#d6b36c';g.beginPath();g.moveTo(.28,-.95);g.lineTo(.58,-.87);g.lineTo(.28,-.82);g.fill();oval(g,.2,-.95,.035,.04,'#d6a1e2');g.strokeStyle='#d9c397';g.lineWidth=.04;for(const xx of [-.1,.13]){g.beginPath();g.moveTo(xx,-.25);g.lineTo(xx+.02,-.04);g.lineTo(xx+.12,-.02);g.stroke();}}
 if(species==='infected'){g.fillStyle='#273530';g.fillRect(-.2,-.18,.14,.3);g.fillRect(.07,-.18,.14,.3);g.fillStyle='#657261';g.beginPath();g.moveTo(-.23,-.85);g.lineTo(.23,-.85);g.lineTo(.31,-.14);g.lineTo(-.31,-.14);g.closePath();g.fill();g.fillStyle='#a99d75';g.fillRect(-.28,-.3,.55,.07);oval(g,0,-1.02,.18,.22,'#b8a184');g.fillStyle='#8d579c';g.beginPath();g.ellipse(0,-1.02,.18,.22,0,-Math.PI/2,Math.PI/2);g.closePath();g.fill();g.fillStyle='#87907b';g.fillRect(-.21,-1.26,.42,.1);g.strokeStyle='#c6cbb9';g.lineWidth=.06;g.beginPath();g.moveTo(.33,-.35);g.lineTo(.57,-.94);g.stroke();g.fillStyle='#414b41';g.fillRect(-.46,-.67,.2,.4);oval(g,.08,-1.04,.025,.03,'#e1bee4');}
 if(species==='darkSorcerer'){g.fillStyle='#292335';g.beginPath();g.moveTo(-.19,-.92);g.lineTo(.18,-.92);g.lineTo(.38,.06);g.lineTo(-.38,.06);g.closePath();g.fill();g.strokeStyle='#76588c';g.lineWidth=.055;g.beginPath();g.moveTo(0,-.87);g.lineTo(.03,.02);g.stroke();oval(g,0,-1.11,.22,.26,'#3d304d');oval(g,.01,-1.08,.12,.16,'#191f25');oval(g,-.04,-1.1,.025,.025,'#dba5ef');oval(g,.07,-1.1,.025,.025,'#dba5ef');g.strokeStyle='#8b7561';g.lineWidth=.055;g.beginPath();g.moveTo(.43,.02);g.lineTo(.43,-1.4);g.stroke();oval(g,.43,-1.45,.11,.14,'#ac83ca');}
 g.restore();return true;
}
function drawDeadTree(g,x,y,size=1,fallen=false){g.save();g.translate(x,y);g.scale(size,size);g.strokeStyle='#202d2988';g.lineWidth=.25;g.beginPath();g.moveTo(-.45,.1);g.lineTo(.65,.2);g.stroke();if(fallen){g.strokeStyle='#635f48';g.lineWidth=.28;g.beginPath();g.moveTo(-.75,-.2);g.lineTo(.65,-.45);g.stroke();g.strokeStyle='#948368';g.lineWidth=.05;g.beginPath();g.moveTo(-.65,-.24);g.lineTo(.6,-.48);g.moveTo(-.15,-.3);g.lineTo(-.3,-.7);g.stroke();}else{g.strokeStyle='#635e4c';g.lineWidth=.18;g.lineCap='round';g.beginPath();g.moveTo(0,.1);g.lineTo(-.03,-1.65);g.moveTo(0,-.7);g.lineTo(-.65,-1.2);g.lineTo(-.8,-1.65);g.moveTo(-.45,-1.07);g.lineTo(-.7,-.95);g.moveTo(0,-1.15);g.lineTo(.55,-1.6);g.lineTo(.6,-1.95);g.moveTo(-.03,-1.4);g.lineTo(-.25,-1.95);g.stroke();g.strokeStyle='#a4936d70';g.lineWidth=.035;g.beginPath();g.moveTo(.03,-.2);g.lineTo(.02,-1.5);g.stroke();}g.restore();}
function drawBoulder(g,x,y,size=1,r=.6){g.save();g.translate(x,y);g.scale(size,size);oval(g,.12,.13,r+.25,r*.38,'#10171870');g.fillStyle='#686e69';g.beginPath();g.moveTo(-r,.12);g.lineTo(-r*.7,-r*.7);g.lineTo(r*.35,-r*1.1);g.lineTo(r,-r*.35);g.lineTo(r*.85,.2);g.closePath();g.fill();g.fillStyle='#93978a';g.beginPath();g.moveTo(-r*.7,-r*.7);g.lineTo(r*.35,-r*1.1);g.lineTo(r*.15,-r*.15);g.closePath();g.fill();g.restore();}
function drawWoundedIvan(g,x,y,size=1){g.save();g.translate(x,y);g.scale(size,size);oval(g,-.02,.15,.55,.19,'#10191799');g.strokeStyle='#343e35';g.lineWidth=.16;g.lineCap='round';g.beginPath();g.moveTo(.06,-.1);g.lineTo(-.33,-.04);g.lineTo(-.52,.16);g.moveTo(.1,-.09);g.lineTo(-.03,.13);g.lineTo(.18,.22);g.stroke();g.fillStyle='#7a8672';g.beginPath();g.moveTo(-.16,-.17);g.lineTo(-.02,-.78);g.lineTo(.32,-.78);g.lineTo(.29,-.14);g.closePath();g.fill();g.fillStyle='#8c4842';g.fillRect(-.02,-.42,.2,.17);g.strokeStyle='#c6ac89';g.lineWidth=.11;g.beginPath();g.moveTo(.28,-.64);g.lineTo(.31,-.39);g.lineTo(.02,-.37);g.moveTo(-.06,-.62);g.lineTo(-.33,-.28);g.lineTo(-.35,.04);g.stroke();oval(g,.01,-.37,.09,.065,'#d0b793');oval(g,.19,-.98,.18,.21,'#c7b18c');g.fillStyle='#929b80';g.fillRect(-.01,-1.18,.41,.12);g.fillStyle='#d6bc7a';g.fillRect(.15,-1.16,.06,.07);g.restore();}
function drawWarFire(g,x,y,size=1,time=0){if(root.RemnantWorldArt?.fire(g,x,y,size,time))return;g.save();g.translate(x,y);g.scale(size,size);oval(g,0,.06,1.1,.52,'#161817b0');oval(g,0,-.02,.83,.34,'#803f244c');for(let i=0;i<3;i++){const xx=(i-1)*.32,w=.25+.04*Math.sin(time/180+i),h=.9+.2*Math.sin(time/130+i*2);g.fillStyle=i===1?'#ffb047':'#ed6c2c';g.beginPath();g.moveTo(xx-w,.03);g.quadraticCurveTo(xx-w*.6,-h*.5,xx+.1*Math.sin(time/180+i),-h);g.quadraticCurveTo(xx+w*.7,-h*.5,xx+w,.03);g.closePath();g.fill();g.fillStyle='#ffe1a0';g.beginPath();g.moveTo(xx-w*.5,.02);g.quadraticCurveTo(xx,-h*.8,xx+w*.45,.02);g.fill();}for(let i=0;i<3;i++){const t=((time/2500+i*.3)%1),xx=Math.sin(i+time/1200)*.15;oval(g,xx,-1-t*1.4,.3+t*.2,.22+t*.1,`rgba(31,30,35,${.3*(1-t)})`);}g.restore();}
root.RemnantArenas={placeUnits,battleFloor,bossSpawn,VEYRATH_IDS,VALE_IDS,TOMB_SANCTUM,MAWLES_IDS,CAVE_IDS,DEFAULT,LAYOUTS,FOREST_IDS,SWAMP_IDS,WAR_IDS,FRONTIER_IDS,get,blocksPoint,choose,chooseForZone,drawCreature,drawDeadTree,drawBoulder,drawWoundedIvan,drawWarFire};
})(globalThis);
