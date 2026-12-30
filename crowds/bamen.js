// 4つの場面。どれも {hajime, susumu(秒), kaku()} を持つ
var TAU=Math.PI*2,rnd=Math.random;
function gauss(){return Math.sqrt(-2*Math.log(rnd()+1e-9))*Math.cos(TAU*rnd())}
// 絵は pic/ の、先に計算した立体の絵。E(名前) で読む
var PIC={};function yomu(na){return new Promise(function(ok,no){na.forEach(function(n){var i=new Image();i.onload=function(){PIC[n]=i;if(na.every(function(x){return PIC[x]}))ok()};i.onerror=no;i.src='pic/'+n+'.webp?v=1'})})}
function haru(g,n,i,yo,w,h,x,y,ox,oy,k){g.drawImage(PIC[n],i%yo*w,(i/yo|0)*h,w,h,x-ox*k,y-oy*k,w*k,h*k)}
function fuda(g,t,x,y,p,ao,ura){g.font='700 '+p+"px 'Shippori Mincho B1',serif";var w=g.measureText(t).width+p*1.1,h=p*1.75;g.fillStyle='#fff';g.fillRect(x-w/2,y-h,w,h);var v=ura?y-h+.5:y-.5,V=ura?-1:1;g.beginPath();g.moveTo(x-p*.4,v);g.lineTo(x+p*.4,v);g.lineTo(x,v+V*p*.55);g.fill();g.fillStyle=ao||'#b3121d';g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y-h/2)}
// 道の上の向きが、画面でどの向きに見えるか
function muki(t){return Math.atan2(Math.cos(t)*.548,Math.sin(t))}
// 1. 渋滞。最適速度の式（前の車との間で、出したい速さが決まる）
var Juutai={L:230,r:36.6,N:12,hayasa:4,iro:[[.72,.13,.11],[.93,.92,.88],[.17,.29,.47],[.88,.62,.16],[.60,.63,.66],[.21,.42,.36],[.93,.92,.88],[.13,.14,.17]],
 V:function(h){return Math.max(0,5.4*(Math.tanh((h-9.4)/2.6)+.898))},
 hajime:function(n){this.N=n||this.N;this.x=[];this.v=[];this.a=[];this.T=0;this.J=[];this.k=0;this.dekita=0;this.b=0;this.yuku=0;for(var i=0;i<this.N;i++){this.x[i]=i*230/this.N+(rnd()-.5)*.6;this.v[i]=this.V(230/this.N);this.a[i]=0}},
 fumu:function(){this.b=2;this.yuku=9;this.bi=0;var q=this,m=1e9;this.x.forEach(function(x,i){var d=Math.abs(((x-172+345)%230)-115);if(d<m){m=d;q.bi=i}})},
 ho:function(dt){var n=this.N,x=this.x,v=this.v,a=[];for(var i=0;i<n;i++){var k=(i+1)%n,h=((x[k]-x[i])%230+230)%230,d=v[k]-v[i];a[i]=Math.max(-6,1.5*(this.V(h)-v[i])+(d<0?.4*d:0))+(rnd()-.5)*.5}if(this.b>0){a[this.bi]=-6;this.b-=dt}
  for(i=0;i<n;i++){v[i]=Math.max(0,v[i]+a[i]*dt);x[i]=(x[i]+v[i]*dt)%230;this.a[i]+=(a[i]-this.a[i])*.12}this.T+=dt},
 susumu:function(s){for(var t=s*(this.yuku>0?1:this.hayasa);t>0;t-=.03){this.ho(Math.min(.03,t));if(this.yuku>0)this.yuku-=.03}
  // とまりかけの車が3台以上つづく所を、渋滞とする（いくつあってもよい）
  var q=this,n=this.N,osoi=function(i){return q.v[(i+n)%n]<2.6},Z=[];this.k=0;for(var i=0;i<n;i++)if(osoi(i)&&!osoi(i-1)){var m=1;while(osoi(i+m)&&m<n)m++;this.k=Math.max(this.k,m);if(m>2){var A=this.x[i],B=this.x[(i+m-1)%n];if(B<A)B+=230;Z.push((A+B)/2%230)}}
  this.J=Z.map(function(z){var o=q.J.filter(function(y){var d=Math.abs(y-z);return Math.min(d,230-d)<24})[0];if(o===undefined)return z;var e=z-o;if(e>115)e-=230;if(e<-115)e+=230;return(o+e*Math.min(1,s*6)+230)%230});if(Z.length)this.dekita=1},
 ba:function(s,r){var t=-s/230*TAU;return[Math.cos(t)*r,-Math.sin(t)*r]},
 tate:function(){return 1040/1850},
 kaku:function(g,W,H,p){var q=this,k=W/1850,S=22.727,ox=(1000-75)*k,oy=(590.6-72)*k,L=[];g.drawImage(PIC.michi,75,72,1850,1040,0,0,W,H);
  this.x.forEach(function(s,i){var t=-s/230*TAU;L.push([-Math.sin(t)*q.r,Math.cos(t)*q.r,t,i])});L.sort(function(a,b){return a[0]-b[0]});
  L.forEach(function(c){var x=ox+c[1]*S*k,y=oy+(c[0]*.548-.07*.836)*S*k,t=(c[2]%TAU+TAU)%TAU,f=Math.round(t/TAU*48)%48,i=c[3],z=t-f*TAU/48;if(z>3)z-=TAU;
   var hi=Math.max(0,Math.min(1,(-q.a[i]-.3)*1.3+(q.v[i]<1.2?.9:0)));g.save();g.translate(x,y);g.rotate(muki(f*TAU/48+z)-muki(f*TAU/48));haru(g,'kuruma',i%5*48+f,24,164,112,0,0,72,62,k);
   if(hi>.05){g.globalAlpha=hi;haru(g,'brake',f,24,164,112,0,0,72,62,k);g.globalCompositeOperation='lighter';[-.62,.62].forEach(function(d){var X=(Math.cos(t)*d-Math.sin(t)*2.6)*S*k,Y=((-Math.sin(t)*d-Math.cos(t)*2.6)*.548-.9*.836)*S*k,R=26*k,G=g.createRadialGradient(X,Y,0,X,Y,R);G.addColorStop(0,'rgba(255,70,40,.95)');G.addColorStop(.3,'rgba(255,30,20,.5)');G.addColorStop(1,'rgba(255,0,0,0)');g.fillStyle=G;g.fillRect(X-R,Y-R,R*2,R*2)})}g.restore()});
  var fu=function(z,w,c){var t=-z/230*TAU;f=(W/p<500?12:16)*p,X=ox+Math.cos(t)*q.r*S*k,Y=oy-Math.sin(t)*q.r*.548*S*k,u=Y<H*.2;var sx=Math.cos(t)*(Math.abs(Math.cos(t))>.55?-5.2:0)*S*k;fuda(g,w,X+sx,u?Y+2.6*S*k+f*2.3:Y-(sx?0:3.8)*S*k,f,c,u)};this.J.forEach(function(z){fu(z,'渋滞')});if(this.yuku>5.5)fu(this.x[this.bi],'ブレーキ','#111')}};
// 2. 拍手。たたく間を、まわりの音に少しずつ合わせる（蔵本の式）
var Hakushu={R:6,C:14,osoi:0,hajime:function(o){this.osoi=o?1:0;this.n=84;this.p=[];this.g=[];this.m=[];this.c=[];this.oto=[];this.kz=0;this.kn=0;for(var i=0;i<84;i++){this.p[i]=rnd()*TAU;this.g[i]=gauss();this.c[i]=(i*5+(i/14|0)*2+(i%3)*(i%4))%6}this.f=o?2:4},
 susumu:function(s){for(var t=s;t>1e-6;t-=.012){var d=Math.min(.012,t),a=0,b=0;this.f+=((this.osoi?2:4)-this.f)*d*1.6;for(var i=0;i<84;i++){a+=Math.cos(this.p[i]);b+=Math.sin(this.p[i])}a/=84;b/=84;this.r=Math.hypot(a,b);var h=Math.atan2(b,a),sd=.06+.075*Math.max(0,Math.min(1,(this.f-2)/2));
  for(i=0;i<84;i++){var o=this.p[i];this.p[i]+=d*(TAU*this.f*(1+sd*this.g[i])+2.2*this.r*Math.sin(h-o));if(Math.floor(this.p[i]/TAU)>Math.floor(o/TAU)){this.kn++;if(this.naru)this.naru()}}
  this.kz+=d;if(this.kz>=.05){this.oto.push(this.kn);this.kn=0;this.kz=0;if(this.oto.length>120)this.oto.shift()}}},
 tate:function(se){return se?.95:.5},
 kaku:function(g,W,H,p,se){var cn=se?7:14,w=cn*122+50,k=W/w,dy=112*k,y0=H-dy*5-(se?52:46)*k,q=this,G=g.createLinearGradient(0,0,0,H);G.addColorStop(0,'#1c1310');G.addColorStop(1,'#4a3226');g.fillStyle=G;g.fillRect(0,0,W,H);
  for(var y=5;y>=0;y--){var Y=y0+(5-y)*dy;G=g.createLinearGradient(0,Y-60*k,0,Y+56*k);G.addColorStop(0,'#5d4030');G.addColorStop(.86,'#7a543d');G.addColorStop(.87,'#2c1c15');G.addColorStop(1,'#3a261c');g.fillStyle=G;g.fillRect(0,Y-60*k,W,116*k);
   for(var x=0;x<cn;x++){var i=y*14+x,X=W/2+((x-(cn-1)/2)*122+(y%2?27:-27)*(se?.5:1)-0)*k,u=(1-Math.cos(this.p[i]))/2,f=Math.max(0,Math.min(5,Math.round(Math.pow(u,.7)*5)));haru(g,'kyaku',this.c[i]*6+f,6,170,270,X,Y-(1-u)*11*k,75,218,k)}}
  G=g.createRadialGradient(W/2,H*.55,H*.35,W/2,H*.55,W*.66);G.addColorStop(0,'rgba(10,5,4,0)');G.addColorStop(1,'rgba(10,5,4,.72)');g.fillStyle=G;g.fillRect(0,0,W,H)}};
// 3. 街。近所の同じ色の割合が足りない家が、空き地へ引っこす
var Machi={W:18,H:11,th:.3,hajime:function(t){if(t)this.th=t;var n=198,e=24,g=[],i;for(i=0;i<n;i++)g[i]=i<e?0:1+i%2;for(i=n-1;i>0;i--){var j=rnd()*(i+1)|0,x=g[i];g[i]=g[j];g[j]=x}this.g=g;this.u=[];this.kai=0;this.go=false;this.z0=this.wari();this.owari=false},
 tonari:function(i){var x=i%18,y=i/18|0,o=[];for(var a=-1;a<2;a++)for(var b=-1;b<2;b++)if((a||b)&&x+a>=0&&x+a<18&&y+b>=0&&y+b<11)o.push(i+a+b*18);return o},
 sh:function(i,c){var m=0,t=0,g=this.g;this.tonari(i).forEach(function(j){if(g[j]>0){t++;if(g[j]==c)m++}});return t?m/t:1},
 wari:function(){var a=0,k=0,q=this;this.g.forEach(function(c,i){if(c>0){a+=q.sh(i,c);k++}});return Math.round(a/k*100)},
 fuman:function(){var q=this,o=[];this.g.forEach(function(c,i){if(c>0&&q.sh(i,c)<q.th-1e-9)o.push(i)});return o},
 hikkoshi:function(){var f=this.fuman(),q=this;while(f.length){var i=f.splice(rnd()*f.length|0,1)[0],c=this.g[i],v=[];this.g[i]=0;this.g.forEach(function(k,j){if(k===0&&j!=i&&q.sh(j,c)>=q.th-1e-9)v.push(j)});if(!v.length){this.g[i]=c;continue}var t=v[rnd()*v.length|0];this.g[t]=-1;this.u.push({a:i,b:t,c:c,t:0});this.kai++;return true}return false},
 susumu:function(s){var q=this;this.u.forEach(function(u){u.t+=s/.75;if(u.t>=1)q.g[u.b]=u.c});this.u=this.u.filter(function(u){return u.t<1});if(this.go){var m=this.th>.7?9:4;while(this.u.length<m&&(this.ma=(this.ma||0)-s)<0){this.ma=.12;if(!this.hikkoshi()){if(!this.u.length){this.go=false;this.owari=true}break}}}},
 isogu:function(){for(var k=0;k<2500;k++){if(!this.hikkoshi())break;var u=this.u.pop();this.g[u.b]=u.c}},
 tate:function(se){return se?1.2:.475},
 kaku:function(g,W,H,p,se){var q=this,nx=se?11:18,ny=se?18:11,w=nx*150+90,k=W/w,D=107.6*k,x0=(45+75)*k,y0=H-(ny-1)*D-66*k,F={},L=[],G=g.createLinearGradient(0,0,0,H);G.addColorStop(0,'#c9bc9c');G.addColorStop(1,'#ddd1b3');g.fillStyle=G;g.fillRect(0,0,W,H);this.fuman().forEach(function(i){F[i]=1});
  var P=function(i){var x=i%18,y=i/18|0;return se?[x0+y*150*k,y0+x*D]:[x0+x*150*k,y0+y*D]};this.g.forEach(function(c,i){var a=P(i);haru(g,'tochi',0,1,160,130,a[0],a[1],80,62,k)});
  this.g.forEach(function(c,i){if(c>0){var a=P(i);L.push([a[1],a[0],0,c,F[i]])}});this.u.forEach(function(u){var a=P(u.a),b=P(u.b),t=u.t*u.t*(3-2*u.t),d=Math.hypot(a[0]-b[0],a[1]-b[1]);L.push([a[1]+(b[1]-a[1])*t,a[0]+(b[0]-a[0])*t,Math.sin(t*Math.PI)*(95*k+d*.12),u.c,0])});
  L.sort(function(a,b){return a[0]-b[0]});L.forEach(function(h){haru(g,'ie',2,3,260,230,h[1],h[0]+12*k,100,160,k*.72)});L.sort(function(a,b){return a[0]+(a[2]?1e3:0)-b[0]-(b[2]?1e3:0)});L.forEach(function(h){haru(g,'ie',h[3]-1,3,260,230,h[1],h[0]+12*k-h[2],100,160,k*.72)});
  L.forEach(function(h){if(!h[4])return;var r=Math.max(6*p,18*k),x=h[1]+34*k,y=h[0]-68*k;g.beginPath();g.arc(x,y,r,0,7);g.fillStyle='#fff';g.fill();g.lineWidth=Math.max(1,2.4*k);g.strokeStyle='#111';g.stroke();g.fillStyle='#b3121d';g.font='800 '+r*1.6+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('!',x,y+r*.08)})}};
// 4. うわさ。知っている人が、だれか1人に話す。相手がもう知っていたら空振り
var Uwasa={k:1,p0:[],hajime:function(k){if(k)this.k=k;this.s=[];this.m=[];this.w=[];this.p=[];this.o=[];this.d=[];this.kb=[];this.t=[];this.go=false;this.owari=false;for(var i=0;i<100;i++){this.s[i]=0;this.m[i]=0;this.w[i]=0;this.p[i]=this.p0[i]||(this.p0[i]=[rnd(),rnd()]);this.o[i]=0}this.s[44]=1;this.kazu=0;this.kara=0},
 hanasu:function(i){var b=rnd()*99|0;if(b>=i)b++;this.t.push({a:i,b:b,t:0});this.w[i]=1},
 todoku:function(m){this.kazu++;if(this.s[m.b]==0){this.s[m.b]=1;this.w[m.b]=0;}else{this.kara++;if(this.kb.length<4)this.kb.push({i:m.b,t:.9});if(++this.m[m.a]>=this.k)this.s[m.a]=2}this.w[m.a]=0},
 susumu:function(s){var q=this;this.kb.forEach(function(b){b.t-=s});this.t.forEach(function(m){m.t+=s/.9;if(m.t>=1)q.todoku(m)});this.t=this.t.filter(function(m){return m.t<1});if(this.go||this.hito){for(var i=0;i<100;i++)if(this.s[i]==1&&!this.w[i]){if(this.hito){if(!this.t.length)this.hanasu(i);this.hito=0;break}if(rnd()<s*3)this.hanasu(i)}if(this.go&&!this.t.length&&this.s.indexOf(1)<0){this.go=false;this.owari=true}}},
 kazoe:function(n){return this.s.filter(function(x){return x==n}).length},
 isogu:function(n){var k=0;this.go=true;while(this.s.indexOf(1)>=0&&k++<n){this.susumu(.05)}this.go=false},
 tate:function(se){return se?.69:.47},
 kaku:function(g,W,H,p,se){var q=this,nx=se?10:17,ny=Math.ceil(100/nx),dx=se?150:140,w=nx*dx+110,k=W/w,dy=(se?90:150)*k,y0=H-(ny-1)*dy-48*k,L=[],G=g.createLinearGradient(0,0,0,H);G.addColorStop(0,'#b9ab90');G.addColorStop(1,'#d8ccb2');g.fillStyle=G;g.fillRect(0,0,W,H);
  var P=function(i){var y=i/nx|0,n=Math.min(nx,100-y*nx);return[W/2+((i%nx-(n-1)/2)*dx+(q.p[i][0]-.5)*46+(y%2?18:-18)-14)*k,y0+y*dy+(q.p[i][1]-.5)*34*k]};
  this.p.forEach(function(a,i){var z=P(i);L.push([z[1],z[0],i])});L.sort(function(a,b){return a[0]-b[0]});L.forEach(function(h){var i=h[2],s=q.s[i];if(q.o[i]!==s){q.o[i]=s;q.d[i]=1}var e=q.d[i]=Math.max(0,(q.d[i]||0)-.06),y=h[0]-Math.sin(Math.min(1,e*1.4)*Math.PI)*16*k*(s==1?1:0);haru(g,'hito',s*4+(i*7+(i/9|0))%4,4,290,236,h[1],y,80,194,k)});
  this.t.forEach(function(m){var a=P(m.a),b=P(m.b),d=Math.hypot(a[0]-b[0],a[1]-b[1]),h=150*k;t=m.t*m.t*(3-2*m.t),yy=function(u){return a[1]+(b[1]-a[1])*u-h-Math.sin(u*Math.PI)*(34*k+d*.2)};g.strokeStyle='rgba(201,74,0,.75)';g.lineWidth=Math.max(1.5*p,5*k);g.setLineDash([9*k,9*k]);g.beginPath();for(var u=0;u<=t+.001;u+=t/12+.0001)g[u?'lineTo':'moveTo'](a[0]+(b[0]-a[0])*u,yy(u));g.stroke();g.setLineDash([]);
   var x=a[0]+(b[0]-a[0])*t,y=yy(t),w=Math.max(11*p,33*k),e=w*.7;g.fillStyle='#fff';g.strokeStyle='#c94a00';g.lineWidth=Math.max(1.2*p,4*k);g.beginPath();g.moveTo(x-w*.25,y+e*.5);g.lineTo(x-w*.5,y+e*.95);g.lineTo(x+w*.08,y+e*.5);g.arcTo(x+w,y+e*.5,x+w,y-e*.5,e*.4);g.arcTo(x+w,y-e*.5,x-w,y-e*.5,e*.4);g.arcTo(x-w,y-e*.5,x-w,y+e*.5,e*.4);g.arcTo(x-w,y+e*.5,x,y+e*.5,e*.4);g.closePath();g.fill();g.stroke();g.fillStyle='#c94a00';[-.5,0,.5].forEach(function(q){g.beginPath();g.arc(x+w*q,y,w*.13,0,7);g.fill()})})
  ;this.kb=this.kb.filter(function(b){return b.t>0});this.kb.forEach(function(b){var a=P(b.i);g.globalAlpha=Math.min(1,b.t*2);fuda(g,'もう知ってる',a[0],a[1]-172*k,Math.max(11*p,20*k),'#1b3f6e');g.globalAlpha=1})}};
