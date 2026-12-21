/* 「触って調べる」共通の部品。道具が増えたら TOOLS に1行足す */
(function(){
var HERE=document.currentScript.dataset.here,BASE=document.currentScript.dataset.base||'../';
var LIST=true; /* 道具の一覧ページ（/tools/）ができたら true にする */
var TOOLS=[
 {id:'periodic_table',n:'元素周期表',d:'元素を押して、性質や使い道、見つけた人を調べる',u:BASE+'periodic_table/',pic:'table'},
 {id:'molecules',n:'分子図鑑',d:'身近な138の分子を、立体にして回して見る',u:BASE+'molecules/',pic:'/tools/card_molecules.jpg'},
 {id:'compare',n:'似た分子を見比べる',d:'形の似た分子41組を並べて、どこが違うかを見る',u:BASE+'molecules/compare/',pic:'/tools/card_compare.jpg'},
 {id:'scale',n:'宇宙のスケール',d:'原子から宇宙全体まで、78のものの大きさをくらべる',u:BASE+'scale_universe/',pic:'/tools/card_scale.jpg'}];
/* 元素ごとの代表の分子 */
var EM={H:[['water','飲む水'],['h2','いちばん軽い分子'],['ammonia','つんとくるにおい'],['methane','都市ガスの主な成分'],['ethanol','お酒']],
C:[['co2','吐く息'],['methane','都市ガスの主な成分'],['glucose','体を動かす糖'],['caffeine','コーヒーの眠気ざまし'],['c60','炭素だけの球']],
N:[['nitrogen','空気の約8割'],['ammonia','つんとくるにおい'],['caffeine','コーヒーの眠気ざまし'],['dopamine','やる気にかかわる'],['dna','遺伝の情報']],
O:[['oxygen','吸う空気'],['water','飲む水'],['ozone','空の上で紫外線を防ぐ'],['co2','吐く息'],['h2o2','消毒液の成分']],
S:[['h2s','腐った卵のにおい'],['allicin','にんにくのにおい'],['aitc','わさびの辛さ'],['penicillin','青カビから見つかった薬']],
P:[['atp','体のエネルギーの通貨'],['dna','遺伝の情報'],['imp','鰹節のうま味'],['gmp','干し椎茸のうま味']],
Cl:[['sucralose','人工甘味料'],['chlorphen','鼻水を止める薬']],Mg:[['chlorophyll','葉の緑色']],Fe:[['heme','血の赤い色']]};
var css=document.createElement('style');css.textContent=
'.tl{font-family:"Source Sans 3",sans-serif;color:#3d3020}.tl *{box-sizing:border-box;margin:0;padding:0}.tl a{text-decoration:none;color:inherit}'+
'.tl h3{font-family:"Playfair Display",serif;font-size:19px;font-weight:700;color:#1a1208;margin-bottom:14px}'+
'.tl-m{margin-top:44px}.tl-row{display:grid;grid-template-columns:repeat(auto-fill,minmax(128px,1fr));gap:12px}'+
'.tl-c{display:block;background:#fff;border:1px solid #e0d8c8;border-radius:3px;padding:10px 8px 12px;text-align:center;transition:border-color .2s}.tl-c:hover{border-color:#8b1a1a}'+
'.tl-c canvas{width:84px;height:84px;display:block;margin:0 auto 6px}.tl-c b{display:block;font-size:13.5px;font-weight:600;color:#1a1208;line-height:1.4}.tl-c span{display:block;font-size:12px;color:#7a6a55;line-height:1.5;margin-top:2px}'+
'.tl-more{display:inline-block;margin-top:12px;font-size:13px;color:#8b1a1a!important;border-bottom:1px solid #8b1a1a}'+
'.tl-s{max-width:900px;margin:56px auto;padding:28px 20px 0}.tl-s h3{border-top:1px solid #c8bfaa;padding-top:24px}'+
'.tl-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.tl-t{display:block;border:1px solid #c8bfaa;background:#fff;transition:border-color .2s}.tl-t:hover{border-color:#8b1a1a}.tl-t:hover b{color:#8b1a1a}'+
'.tl-p{position:relative;height:150px;overflow:hidden;container-type:size;background:#1a1208}'+
'.tl-sp{width:100%;height:100%;display:block}.tl-p img{width:100%;height:100%;object-fit:cover;display:block}.tl-p canvas{position:absolute;filter:drop-shadow(0 0 .6px #f3e6c8) drop-shadow(0 0 .6px #f3e6c8) drop-shadow(0 3px 6px rgba(0,0,0,.45))}'+
'.tl-tb{position:absolute;inset:0;background:radial-gradient(circle at 55% 40%,#5b4630 0,#2a1e12 55%,#140d06 100%)}.tl-tb>div{position:absolute;left:50%;top:50%;display:grid;grid-template-columns:repeat(18,21cqh);grid-template-rows:repeat(9,21cqh);gap:1.6cqh;transform:translate(-57%,-50%) perspective(420cqh) rotateX(48deg) rotateZ(-24deg);transform-style:preserve-3d}'+
'.tl-tb i{font:700 10.5cqh/1 "Playfair Display",serif;color:#1a1208;display:flex;align-items:center;justify-content:center;border-radius:1.4cqh;box-shadow:-.8cqh 1.6cqh 0 #0c0703}.tl-tb i.up{transform:translateZ(22cqh) scale(1.35);background:#f0c75a!important;box-shadow:-5cqh 9cqh 7cqh rgba(0,0,0,.55),0 0 10cqh rgba(240,199,90,.55)}'+
'.tl-x{padding:11px 13px 14px}.tl-x b{display:block;font-family:"Playfair Display",serif;font-size:15px;color:#1a1208}.tl-x span{display:block;font-size:12.5px;line-height:1.55;color:#7a6a55;margin-top:3px}'+
'.tl-bar{display:flex;justify-content:center;gap:24px;border-bottom:1px solid #c8bfaa;font:400 14px/1.4 "Source Sans 3",sans-serif;padding:0 12px;background:#faf8f3}.tl-bar a{padding:12px 2px 10px;border-bottom:2px solid transparent;color:#5a4a36;text-decoration:none;white-space:nowrap}.tl-bar a:hover{color:#8b1a1a}.tl-bar a[aria-current]{border-color:#8b1a1a;color:#1a1208;font-weight:600}.tl-bar .nm{color:#8b1a1a;font-weight:600;padding-right:22px;position:relative}.tl-bar .nm:after{content:"";position:absolute;right:0;top:15px;height:14px;border-right:1px solid #c8bfaa}@media(max-width:600px){.tl-bar{gap:14px}.tl-bar .nm{padding-right:14px}}@media(max-width:400px){.tl-bar{gap:10px;font-size:13px;padding:0 8px}.tl-bar .nm{padding-right:10px}.tl-bar .nm:after{top:14px}}'+
'.tl-big{margin:8px auto 64px;padding-top:0}.tl-big .tl-g{grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}.tl-big .tl-p{height:230px}.tl-big .tl-x{padding:16px 18px 20px}.tl-big .tl-x b{font-size:19px}.tl-big .tl-x span{font-size:14px}'+
'@media(max-width:600px){.tl-row{grid-template-columns:repeat(2,minmax(0,1fr))}.tl-g,.tl-big .tl-g{grid-template-columns:1fr}.tl-p{height:140px}.tl-big .tl-p{height:180px}}';
document.head.appendChild(css);
/* 分子の絵は、見える位置に来たときだけ読みこむ。周期表と名前がぶつからないよう、閉じた中で動かす */
var LP=null;function mol(){if(!LP)LP=(typeof XYZ!='undefined'&&typeof Viewer!='undefined')?Promise.resolve({V:Viewer,M:M}):fetch('/molecules/mol.js').then(function(r){if(!r.ok)throw new Error(r.status);return r.text()}).then(function(t){return new Function(t+'\n;return {V:Viewer,M:M}')()});return LP}
function paint(box){mol().then(function(K){[].forEach.call(box.querySelectorAll('canvas[data-id]'),function(c){var v=Object.create(K.V.prototype);v.cv=c;v.id=c.dataset.id;v.mode=c.dataset.m||'sf';v.thumb=true;v.zoom=1;v.zid=v.id;var w=c.dataset.y?[+c.dataset.y,+c.dataset.p]:(K.M[v.id].view||[0,0]);v.yaw=w[0];v.pitch=w[1];v.draw()})})}
function near(box){if(!('IntersectionObserver' in window))return paint(box);var o=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){o.disconnect();paint(box)}},{rootMargin:'300px 0px'});o.observe(box);return o}
var NAME={water:'水',h2:'水素',ammonia:'アンモニア',methane:'メタン',ethanol:'エタノール',co2:'二酸化炭素',glucose:'ブドウ糖',caffeine:'カフェイン',c60:'フラーレン',nitrogen:'窒素',dopamine:'ドーパミン',dna:'DNAのひと粒',oxygen:'酸素',ozone:'オゾン',h2o2:'過酸化水素',h2s:'硫化水素',allicin:'アリシン',aitc:'アリルイソチオシアネート',penicillin:'ペニシリン',atp:'ATP',imp:'イノシン酸',gmp:'グアニル酸',sucralose:'スクラロース',chlorphen:'クロルフェニラミン',chlorophyll:'クロロフィル',heme:'ヘム'};
var prev=null;
window.elMols=function(sym,ja){var b=document.getElementById('molArea');if(prev)prev.disconnect();prev=null;var L=EM[sym];b.className='tl tl-m';b.style.display=L?'':'none';if(!L){b.innerHTML='';return}
 b.innerHTML='<h3>'+ja+'が入っている分子</h3><div class="tl-row">'+L.map(function(x){return '<a class="tl-c" href="'+BASE+'molecules/#'+x[0]+'"><canvas data-id="'+x[0]+'"></canvas><b>'+NAME[x[0]]+'</b><span>'+x[1]+'</span></a>'}).join('')+'</div><a class="tl-more" href="'+BASE+'molecules/">分子図鑑で、ほかの分子も見る →</a>';prev=near(b)};
var CL={n:'#d5dfb2',l:'#e5c8cf',a:'#d3bcc8',k:'#e9c3ab',e:'#ecd6a8',g:'#d6c7e2',h:'#c3d2e3',t:'#d8d0c0',m:'#bcd3cb',p:'#c8d6c4'},CE='H 1,1,n|He 1,18,g|Li 2,1,k|Be 2,2,e|B 2,13,m|C 2,14,n|N 2,15,n|O 2,16,n|F 2,17,h|Ne 2,18,g|Na 3,1,k|Mg 3,2,e|Al 3,13,p|Si 3,14,m|P 3,15,n|S 3,16,n|Cl 3,17,h|Ar 3,18,g|K 4,1,k|Ca 4,2,e|Sc 4,3,t|Ti 4,4,t|V 4,5,t|Cr 4,6,t|Mn 4,7,t|Fe 4,8,t|Co 4,9,t|Ni 4,10,t|Cu 4,11,t|Zn 4,12,t|Ga 4,13,p|Ge 4,14,m|As 4,15,m|Se 4,16,n|Br 4,17,h|Kr 4,18,g|Rb 5,1,k|Sr 5,2,e|Y 5,3,t|Zr 5,4,t|Nb 5,5,t|Mo 5,6,t|Tc 5,7,t|Ru 5,8,t|Rh 5,9,t|Pd 5,10,t|Ag 5,11,t|Cd 5,12,t|In 5,13,p|Sn 5,14,p|Sb 5,15,m|Te 5,16,m|I 5,17,h|Xe 5,18,g|Cs 6,1,k|Ba 6,2,e|La 8,3,l|Ce 8,4,l|Pr 8,5,l|Nd 8,6,l|Pm 8,7,l|Sm 8,8,l|Eu 8,9,l|Gd 8,10,l|Tb 8,11,l|Dy 8,12,l|Ho 8,13,l|Er 8,14,l|Tm 8,15,l|Yb 8,16,l|Lu 8,17,l|Hf 6,4,t|Ta 6,5,t|W 6,6,t|Re 6,7,t|Os 6,8,t|Ir 6,9,t|Pt 6,10,t|Au 6,11,t|Hg 6,12,t|Tl 6,13,p|Pb 6,14,p|Bi 6,15,p|Po 6,16,p|At 6,17,h|Rn 6,18,g|Fr 7,1,k|Ra 7,2,e|Ac 9,3,a|Th 9,4,a|Pa 9,5,a|U 9,6,a|Np 9,7,a|Pu 9,8,a|Am 9,9,a|Cm 9,10,a|Bk 9,11,a|Cf 9,12,a|Es 9,13,a|Fm 9,14,a|Md 9,15,a|No 9,16,a|Lr 9,17,a|Rf 7,4,t|Db 7,5,t|Sg 7,6,t|Bh 7,7,t|Hs 7,8,t|Mt 7,9,t|Ds 7,10,t|Rg 7,11,t|Cn 7,12,t|Nh 7,13,p|Fl 7,14,p|Mc 7,15,p|Lv 7,16,p|Ts 7,17,h|Og 7,18,g';
var ART={table:function(){return '<div class="tl-tb"><div>'+CE.split('|').map(function(x){var a=x.split(' '),b=a[1].split(',');return '<i'+(a[0]=='Au'?' class="up"':'')+' style="grid-area:'+b[0]+'/'+b[1]+';background:'+CL[b[2]]+'">'+a[0]+'</i>'}).join('')+'</div></div>'}};
window.tlKit={art:ART,near:near};
var s=document.getElementById('toolStrip');
if(s){var big=HERE=='tools';s.className='tl tl-s'+(big?' tl-big':'');s.innerHTML=(big?'':'<h3>ほかにも、触って調べる</h3>')+'<div class="tl-g">'+TOOLS.filter(function(t){return t.id!=HERE}).map(function(t){return '<a class="tl-t" href="'+t.u+'"><div class="tl-p">'+(ART[t.pic]?ART[t.pic]():'<img src="'+t.pic+'" alt="" loading="lazy">')+'</div><div class="tl-x"><b>'+t.n+'</b><span>'+t.d+'</span></div></a>'}).join('')+'</div>'+(big||!LIST?'':'<a class="tl-more" href="'+BASE+'tools/">一覧を見る →</a>');near(s)}
})();
