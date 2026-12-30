// 足した4つの場面の計算。絵は同じファイルの下、ボタンと言葉は so・ko・su
// 5. バス。円い道を4台が回る。客が多いほど、止まる時間が長い
var Bus={C:151,RY:.135,r:24,S:8,B:4,hajime:function(h){this.hold=h?1:0;this.T=0;this.chikai=0;this.b=[];this.w=[];this.dan=0;this.oku=0;for(var i=0;i<4;i++)this.b.push({x:i*151/4+4,s:0,k:[],v:7,j:-1,mae:-1});for(i=0;i<8;i++)this.w[i]=1+(rnd()*2|0)},
 // 前のバスとの間（m）
 ai:function(i){return((this.b[(i+1)%4].x-this.b[i].x)%151+151)%151},
 ho:function(d){var q=this;this.T+=d;if(this.oku>0)this.oku-=d;for(var j=0;j<8;j++)if(rnd()<this.RY*d)this.w[j]++;
  this.b.forEach(function(b,i){var g=q.ai(i);if(b.j>=0){ // 停留所に止まっている
    b.s-=d;if(b.s>0)return;var o=b.k.indexOf(0);if(o>=0){b.k.splice(o,1);b.s=.3;return}if(q.w[b.j]>0){q.w[b.j]--;b.k.push(2+(rnd()*4|0));b.s=.85;return}
    if(q.hold&&g<151/4*.86){b.matsu=1;return}b.matsu=0;b.mae=b.j;b.j=-1;b.v=1}
   if(q.oku>0&&i==1){b.v=Math.max(0,b.v-9*d);b.x=(b.x+b.v*d)%151;return}
   var m=g<17?Math.max(0,(g-11)*1.2):7;b.v+=Math.max(-14*d,Math.min(7*d,m-b.v));var t=151/8,n=(Math.floor((b.x+1e-6)/t)+1)%8,r=((n*t-b.x)%151+151)%151;if(r<8)b.v=Math.min(b.v,Math.max(1,r*1.6));
   if(r<=b.v*d+.05){b.x=n*t;b.j=n;b.v=0;b.s=.5;b.k=b.k.map(function(z){return z-1});return}b.x=(b.x+b.v*d)%151})
  var m=Math.min.apply(0,[0,1,2,3].map(function(i){return q.ai(i)}));if(m<15)this.dan+=d;else if(m>20)this.dan=0;this.m=m;if(m<24)this.chikai=1},
 susumu:function(s){for(var t=s*1.5;t>1e-6;t-=.03)this.ho(Math.min(.03,t))}};
// 6. 通路。ぶつかりそうな相手を、少しだけ横によける
var Tsuuro={n:50,hajime:function(n,se){if(n)this.n=n;if(se!==undefined)this.se=se;var L=this.L=this.se?9:14,W=this.W=this.se?8:6,N=Math.round(this.n*(L*W)/84);this.p=[];this.T=0;this.nari=0;for(var i=0;i<N;i++){var s=i%2?1:-1;this.p.push({x:rnd()*L,y:.3+rnd()*(W-.6),vx:s*1.2,vy:0,s:s,v0:1.3+(rnd()-.5)*.3,h:rnd()*4|0,a:rnd()*1.4,d:0})}this.ma()},
 ho:function(dt){var P=this.p,L=this.L,W=this.W,i,j,p,q;for(i=0;i<P.length;i++){p=P[i];var fx=(p.s*p.v0-p.vx)/.5,fy=-p.vy/.5;for(j=0;j<P.length;j++)if(i!=j){q=P[j];var dx=p.x-q.x;dx-=Math.round(dx/L)*L;var dy=p.y-q.y,d=Math.hypot(dx,dy)||.01;if(d>3)continue;
   var a=2*Math.exp((.5-d)/.2);fx+=a*dx/d;fy+=a*dy/d;if(d<.55){fx+=60*(.55-d)*dx/d;fy+=60*(.55-d)*dy/d}
   var vx=p.vx-q.vx,vy=p.vy-q.vy,vv=vx*vx+vy*vy;if(vv>.05){var t=-(dx*vx+dy*vy)/vv;if(t>0&&t<3){var ex=dx+vx*t,ey=dy+vy*t,e=Math.hypot(ex,ey);if(e<.8)fy+=3*(1-e/.8)*(1-t/3)*((ey||rnd()-.5)>0?1:-1)}}}
   p.fx=fx;p.fy=fy+5*Math.exp((.25-p.y)/.1)-5*Math.exp((p.y-W+.25)/.1)+(rnd()-.5)}
  P.forEach(function(p){p.vx+=p.fx*dt;p.vy+=p.fy*dt;var m=Math.hypot(p.vx,p.vy);if(m>1.8){p.vx*=1.8/m;p.vy*=1.8/m}p.x=((p.x+p.vx*dt)%L+L)%L;p.y=Math.max(.2,Math.min(W-.2,p.y+p.vy*dt));p.a+=Math.abs(p.vx)*dt})},
 // すぐ前（2.5m以内・よこ0.5m以内）から、反対向きの人が来ている人
 ma:function(){var P=this.p,L=this.L;this.k=P.filter(function(p){return P.some(function(q){if(q.s==p.s)return false;var d=(q.x-p.x)*p.s;d=((d%L)+L)%L;return d<2.5&&Math.abs(q.y-p.y)<.5})}).length;this.v=P.reduce(function(s,p){return s+p.vx*p.s},0)/P.length},
 susumu:function(s){this.T+=s;for(var t=s;t>1e-6;t-=.025)this.ho(Math.min(.025,t));this.ma();var r=this.k/this.p.length;this.kk=this.kk===undefined||this.T<.1?r:this.kk+(r-this.kk)*Math.min(1,s*.8);if(this.T>2&&this.kk<.1)this.nari=1}};
// 7. ヒット曲。120人が1人ずつ、8つの曲から1つを選ぶ
var Hit={N:120,su:[.9,.8,1.3,1,1.7,.7,1.2,.6],hajime:function(m){if(m!==undefined)this.mieru=m;this.n=[0,0,0,0,0,0,0,0];this.f=[];this.go=false;this.owari=false;this.kazu=0;this.u=0},
 erabu:function(){var q=this,w=this.n.map(function(n,i){return q.su[i]*(q.mieru?(n+1):1)}),r=rnd()*w.reduce(function(a,b){return a+b}),i=0;while((r-=w[i])>0&&i<7)i++;this.f.push({i:i,j:this.n[i]++,t:0,h:rnd()*2|0});this.kazu++},
 susumu:function(s){if(this.go){this.u-=s;while(this.u<0&&this.kazu<120){this.erabu();this.u+=.11}}this.f.forEach(function(f){if(f.t<1)f.t=Math.min(1,f.t+s/1.5)});if(this.go&&this.kazu>=120&&this.f[119].t>=1){this.go=false;this.owari=true}},
 iti:function(){return this.n.indexOf(Math.max.apply(0,this.n))},isogu:function(){while(this.kazu<120)this.erabu();this.f.forEach(function(f){f.t=1});this.owari=true}};
// 8. 感染症。歩く100人。近くにいると、うつることがある。s: 0まだ 1うつっている 2ワクチン 3治った
var Kansen={UT:.55,v:0,hajime:function(v,se){if(v!==undefined)this.v=v;if(se!==undefined)this.se=se;var A=this.A=this.se?13:20,Bb=this.Bb=this.se?14:9,P=this.p=[];for(var i=0;i<100;i++)P.push({x:rnd()*A,y:rnd()*Bb,h:rnd()*TAU,s:i<this.v*100?2:0,t:0,a:rnd()*1.4,m:i%4,w:.8+rnd()*.5});for(i=0;i<3;i++){P[99-i].s=1;P[99-i].x=A*(.2+.3*i);P[99-i].y=Bb-.9}this.hh=100-Math.round(this.v*100)-3;this.go=false;this.owari=false;this.T=0;this.e=[]},
 ho:function(d){var P=this.p,A=this.A,Bb=this.Bb,q=this;P.forEach(function(p,i){p.h+=(rnd()-.5)*d*9;P.forEach(function(o,j){if(i==j)return;var dx=p.x-o.x,dy=p.y-o.y,r=dx*dx+dy*dy;if(r<.36&&r>1e-4){r=Math.sqrt(r);p.x+=dx/r*d*.9;p.y+=dy/r*d*.9}if(o.s==1&&p.s==0&&r<1.0&&rnd()<q.UT*d){p.s=1;p.t=0;q.e.push({x:p.x,y:p.y,t:1})}});
   var c=Math.cos(p.h),s=Math.sin(p.h);if(p.x<.6&&c<0||p.x>A-.6&&c>0){p.h=Math.PI-p.h}if(p.y<.6&&s<0||p.y>Bb-.6&&s>0)p.h=-p.h;p.x=Math.max(.2,Math.min(A-.2,p.x+Math.cos(p.h)*p.w*d));p.y=Math.max(.2,Math.min(Bb-.2,p.y+Math.sin(p.h)*p.w*d));p.a+=p.w*d;if(p.s==1&&(p.t+=d)>5)p.s=3})},
 kz:function(s){return this.p.filter(function(p){return p.s==s}).length},utu:function(){return this.kz(1)+this.kz(3)-3},
 susumu:function(s){this.T+=s;this.e=this.e.filter(function(e){return(e.t-=s*1.3)>0}).slice(-4);if(!this.go){this.aruku(s);return}for(var t=s*1.5;t>1e-6;t-=.03)this.ho(Math.min(.03,t));if(!this.kz(1)){this.go=false;this.owari=true}},
 aruku:function(s){var P=this.p,b=P.map(function(p){return[p.s,p.t]});P.forEach(function(p){if(p.s<2)p.s=9});this.ho(Math.min(.05,s));P.forEach(function(p,i){p.s=b[i][0];p.t=b[i][1]})},isogu:function(n){this.go=true;for(var k=0;k<n&&this.go;k++)this.susumu(.05)}};
// ── ここから、足した4つの場面の絵と言葉 ──
function hachi(p){return[0,1,0,2][Math.floor(p/.35)%4]}
Bus.tate=function(){return .57};
Bus.kaku=function(g,W,H,p){var q=this,k=W/2000,S=33.333,ox=1000*k,oy=609.9*k,sn=.548,cs=.836,L=[],hs=1.42;g.drawImage(PIC.michib,0,0,W,H);
 var P=function(t,r){return[ox+Math.cos(t)*r*S*k,oy-Math.sin(t)*r*sn*S*k]};
 for(var j=0;j<8;j++){var t=j/8*TAU,a=P(t,19.9);L.push([a[1],a[0],0]);for(var i=0;i<Math.min(9,this.w[j]);i++){var u=P(t-(i+1)*1.35/18.6,18.6);L.push([u[1],u[0],1,(j*3+i*5)%4])}}
 this.b.forEach(function(b,i){var t=b.x/151*TAU,a=P(t,24);L.push([a[1]+18*k,a[0],2,t,i])});L.sort(function(a,b){return a[0]-b[0]});
 L.forEach(function(o){if(o[2]==0)haru(g,'tei',0,1,160,180,o[1],o[0],40,150,k*.78);else if(o[2]==1)haru(g,'hito',o[3],4,290,236,o[1],o[0],80,194,k*S*hs/110);else{var y=((o[3]+Math.PI)%TAU+TAU)%TAU,f=Math.round(y/TAU*48)%48,z=y-Math.round(y/TAU*48)*TAU/48;g.save();g.translate(o[1],o[0]-18*k);g.rotate(muki(f*TAU/48+z)-muki(f*TAU/48));haru(g,'bus',f,12,380,290,0,0,165,180,k);g.restore()}});
 var f=(W/p<500?12:16)*p;this.b.forEach(function(b,i){if(!b.k.length&&q.T<6)return;var a=P(b.x/151*TAU,24),u=a[1]<H*.24,s=q.b[(i+3)%4],da=q.dan>.6&&q.ai((i+3)%4)<20,mae=q.ai(i)<20;fuda(g,b.k.length+'人',a[0],u?a[1]+44*k+f*2.3:a[1]-108*k,f,da&&!mae?'#b3121d':'#111',u)})};
Bus.so=function(B){var q=this;return[['バスの出し方',[B('客が乗ったら、すぐ出す',function(){q.hold=0},!q.hold),B('前のバスと間があくまで待つ',function(){q.hold=1},!!q.hold)]],['動かす',[B('はじめにもどす',function(){q.hajime(q.hold)})]]]};
Bus.ko=function(){var d=this.dan>.6;if(this.hold)return this.m<18?['バスの間を、広げていく。','前のバスと近すぎるバスは、停留所で待つ。間があくと、待っている客も同じくらいずつに分かれる。']:['間をあけて出すので、バスがくっつかない。','停留所で待つバスの客は、発車が遅くなる。その代わり、長く待たされる停留所がへり、待っている人の合計は少なくなりやすい。'];
 return d?['バスが、続けて来るようになった。','前のバス（赤い数字）は、多くの客を乗せるので、停留所を出るのが遅い。後ろのバスは、待つ客が少なく、すぐ追いつく。']:this.chikai?['1台の後ろに、次のバスが近づいてきた。','前のバスは、停留所で客を乗せるたびに、少しずつ遅れる。このまま見ていると、どうなるだろう。']:['4台のバスが、同じ間をあけて走り出した。','白い札は、乗っている人数。どのバスも、同じ速さで走る。1分ほど見ていると、変化が出る。']};
Bus.kz=function(){return'いちばん近い2台のすき間<b>'+Math.max(0,Math.round((this.m||38)-11))+'</b>メートル|停留所で待っている人 合計<b>'+this.w.reduce(function(a,b){return a+b})+'</b>人'};
// 通路
Tsuuro.tate=function(se){return se?.9:.43};
Tsuuro.kaku=function(g,W,H,p,se){if(!!se!=!!this.se)this.hajime(0,se);var q=this,k=W/this.L,sn=.581,cs=.814,y0=H-this.W*k*sn-k*.32,G,i,D=[];
 // かべ（タイル）と床
 G=g.createLinearGradient(0,0,0,y0);G.addColorStop(0,'#b9b4a6');G.addColorStop(1,'#d9d4c5');g.fillStyle=G;g.fillRect(0,0,W,y0);g.strokeStyle='rgba(90,80,62,.28)';g.lineWidth=Math.max(1,k*.012);g.beginPath();var tl=.5*k;for(i=0;i*tl*.55<y0;i++){var Y=y0-i*tl*.55;g.moveTo(0,Y);g.lineTo(W,Y);for(var x=(i%2)*tl/2;x<W;x+=tl){g.moveTo(x,Y);g.lineTo(x,Y-tl*.55)}}g.stroke();g.fillStyle='#6d665a';g.fillRect(0,y0-k*.13,W,k*.13);
 G=g.createLinearGradient(0,y0,0,H);G.addColorStop(0,'#a59c8a');G.addColorStop(1,'#c8bfab');g.fillStyle=G;g.fillRect(0,y0,W,H-y0);g.strokeStyle='rgba(70,60,44,.22)';g.beginPath();for(i=1;i<this.W+2;i++){g.moveTo(0,y0+i*k*sn);g.lineTo(W,y0+i*k*sn)}for(i=0;i<=this.L;i++){g.moveTo(i*k,y0);g.lineTo(i*k,H)}g.stroke();
 this.p.forEach(function(a){[0,-q.L,q.L].forEach(function(o){var x=a.x+o;if(x>-1.6&&x<q.L+1)D.push([a.y,x,a])})});D.sort(function(a,b){return a[0]-b[0]});
 D.forEach(function(d){var a=d[2],f=Math.hypot(a.vx,a.vy)<.25?0:hachi(a.a);haru(g,'aruku',(a.s>0?0:12)+a.h*3+f,6,270,236,d[1]*k,y0+d[0]*k*sn,90,194,k/110)})};
Tsuuro.so=function(B){var q=this;return[['歩く人の数',[B('すいている',function(){q.hajime(24)},q.n==24),B('混んでいる',function(){q.hajime(50)},q.n==50)]],['動かす',[B('もう一度、ばらばらに混ぜる',function(){q.hajime()})]]]};
Tsuuro.ko=function(){return this.nari&&this.kk>.16?['列が乱れた。','前から来た人をよけるうちに、また、同じ向きの人の列にもどっていく。']:!this.nari?['右へ行く人と、左へ行く人が混ざっている。','正面から人が来たら、少しだけ横によける。「列を作る」という決まりは、入れていない。オレンジの服は右へ、青い服は左へ歩く。']:['同じ向きの人が、列になった。','だれも「列を作ろう」とは言っていない。同じ向きの人の後ろにいれば、よけなくてすむので、そこに落ち着く。']};
Tsuuro.kz=function(){return'正面からぶつかりそうな人<b>'+this.k+'</b>人|歩いている人<b>'+this.p.length+'</b>人'};
// ヒット曲。人の列が、そのまま棒グラフになる
Hit.tate=function(se){return se?1.02:.5};
Hit.kaku=function(g,W,H,p,se){var q=this,w=se?1050:2000,k=W/w,dy=(H-(se?150:205)*k)/7.05,y0=(se?128:180)*k,G=g.createLinearGradient(0,0,0,H),s=(se?.62:.86)*k;G.addColorStop(0,'#5a4a4a');G.addColorStop(1,'#8d7a6c');g.fillStyle=G;g.fillRect(0,0,W,H);
 for(var i=0;i<8;i++){g.fillStyle=i%2?'rgba(255,240,215,.07)':'rgba(20,10,8,.10)';g.fillRect(0,y0+(i-.5)*dy+10*k,W,dy)}
 var x0=(se?262:430)*k,mx=Math.max.apply(0,this.n),st=Math.min((se?30:38)*k,(W-x0-(se?125:120)*k)/Math.max(1,mx)),A=this.n.map(function(){return[]});this.f.forEach(function(f){A[f.i].push(f)});
 for(i=0;i<8;i++){var y=y0+i*dy;haru(g,'uta',i,4,300,290,((se?58:95)+(i%2)*(se?82:135))*k,y,100,226,s*.86);
  A[i].slice().reverse().forEach(function(f){var u=1-Math.pow(1-f.t,2),X=x0+f.j*st,z=W+60*k;X=z+(X-z)*u;haru(g,'fan',i*6+f.h*3+(f.t<1?hachi(X/k/110+f.j*.2):0),12,220,194,X,y,74,160,s)});
  var n=A[i].filter(function(f){return f.t>=1}).length,F=Math.max(12.5*p,30*k);g.font='700 '+F+"px 'Shippori Mincho B1',serif";g.textAlign='left';g.textBaseline='middle';if(n||this.owari){var v=x0+(this.n[i])*st+20*k;g.lineWidth=F*.22;g.strokeStyle='rgba(30,18,14,.85)';g.strokeText(n+'人',v,y-60*s);g.fillStyle='#fff';g.fillText(n+'人',v,y-60*s)}
  g.fillStyle='#fff';g.textAlign='center';g.lineWidth=F*.2;g.strokeStyle='rgba(30,18,14,.85)';var c='ABCDEFGH'[i];g.strokeText(c,x0-(se?34:62)*k,y-60*s);g.fillText(c,x0-(se?34:62)*k,y-60*s)}};
Hit.so=function(B){var q=this;return[['選んだ人数の表示',[B('見えない',function(){q.hajime(0)},!q.mieru),B('見える',function(){q.hajime(1)},!!q.mieru)]],['動かす',q.owari?[B('もう一度、はじめから',function(){q.hajime();q.go=true},null,'tu'),B('あと5回、まとめて試す',function(){for(var i=0;i<5;i++){q.hajime();q.isogu();q.nokosu()}})]:[B('120人に選んでもらう',function(){q.go=true},null,'tu',q.go)]]]};
Hit.nokosu=function(){var k=this.ki=this.ki||{0:[],1:[]};k[+!!this.mieru].push(this.n.slice())};
Hit.hi=function(){var k=this.ki,I=['#d3231c','#e58a17','#e3cf23','#5a9e33','#25a0a4','#2450c8','#8a3fc0','#e58fb0'];if(!k||!k[0].length&&!k[1].length)return'';return'<p>これまでの結果。1本の帯が、1回分の120人。色は、選ばれた曲</p><div class="hh">'+[0,1].map(function(m){return'<div><b>人数が'+(m?'見える時':'見えない時')+'</b>'+(k[m].length?k[m].slice(-8).map(function(n){var x=Math.max.apply(0,n),i=n.indexOf(x);return'<div class="hb"><i>'+n.map(function(c,j){return'<s style="width:'+c/1.2+'%;background:'+I[j]+'"></s>'}).join('')+'</i>1位 '+'ABCDEFGH'[i]+' '+x+'人</div>'}).join(''):'<em>まだ試していない</em>')+'</div>'}).join('')+'</div>'};
Hit.ko=function(){var a='ABCDEFGH'[this.iti()],m=Math.max.apply(0,this.n);if(this.owari)return this.mieru?['1位は'+a+'の曲。'+m+'人が集まった。','人気が次の人を呼び、差が開いた。はじめの何人かの選び方しだいで、1曲に集まる人数は、回ごとに大きく変わる。何度か試して、下の帯を見くらべてほしい。']:['1位は'+a+'の曲。'+m+'人が選んだ。','ほかの人の選び方を知らないので、良い曲ほど選ばれやすい。1位が入れかわる回もあるが、人数の分かれ方は、どの回も似ている。'];
 if(this.go)return this.mieru?['人数の多い曲ほど、次の人にも選ばれやすい。','1人ずつ順番に来て、前の人たちが選んだ数を見てから、1曲を選ぶ。']:['1人ずつ、自分の好みだけで選んでいる。','前の人が何を選んだかは、知らない。'];return['8つの曲から、120人が1曲ずつ選ぶ。','左の人が歌う8曲は、選ばれやすさに少し差をつけてある。いちばん選ばれやすいのはEの曲。'+(this.mieru?'今度は、前の人たちが選んだ数が見える。':'まずは、ほかの人が何を選んだか、見えないようにしてある。')]};
Hit.kz=function(){return'選んだ人<b>'+this.kazu+'</b>人'};
// 感染症
Kansen.tate=function(se){return se?.86:.40};
Kansen.kaku=function(g,W,H,p,se){if(!!se!=!!this.se){this.hajime(undefined,se)}var q=this,k=W/this.A,sn=.581,y0=H-this.Bb*k*sn-k*.12,G=g.createLinearGradient(0,0,0,H),i;G.addColorStop(0,'#b5aa93');G.addColorStop(1,'#d6cbb3');g.fillStyle=G;g.fillRect(0,0,W,H);g.strokeStyle='rgba(80,66,44,.16)';g.lineWidth=Math.max(1,k*.02);g.beginPath();for(i=-3;i<=this.Bb+1;i+=1.5){g.moveTo(0,y0+i*k*sn);g.lineTo(W,y0+i*k*sn)}for(i=0;i<=this.A;i+=1.5){g.moveTo(i*k,0);g.lineTo(i*k,H)}g.stroke();
 this.p.forEach(function(a){if(a.s==1){var x=a.x*k,y=y0+a.y*k*sn,r=k*1.0;g.fillStyle='rgba(190,20,16,.07)';g.strokeStyle='rgba(180,20,16,.55)';g.lineWidth=k*.035;g.setLineDash([k*.13,k*.1]);g.beginPath();g.ellipse(x,y,r,r*sn,0,0,7);g.fill();g.stroke();g.setLineDash([])}else if(q.owari&&q.v&&a.s==0){g.fillStyle='rgba(255,205,40,.92)';g.beginPath();g.ellipse(a.x*k,y0+a.y*k*sn,k*.62,k*.62*sn,0,0,7);g.fill()}});
 this.p.slice().sort(function(a,b){return a.y-b.y}).forEach(function(a){var y=Math.atan2(Math.cos(a.h),Math.sin(a.h)),d=((Math.round(y/TAU*8)%8)+8)%8;haru(g,'sanpo',a.s*48+(a.m%2)*24+d*3+hachi(a.a),12,196,172,a.x*k,y0+a.y*k*sn,66,142,k/80)});
 this.e.forEach(function(e){g.globalAlpha=Math.min(1,e.t*2);fuda(g,'うつった',e.x*k,y0+e.y*k*sn-1.9*k,Math.max(11*p,k*.2));g.globalAlpha=1})};
Kansen.so=function(B){var q=this,z=function(v){q.hajime(v)};return[['先にワクチンを打った人',[[0,'0人'],[.4,'40人'],[.8,'80人']].map(function(a){return B(a[1],function(){z(a[0])},Math.abs(q.v-a[0])<.01)})],['動かす',q.owari?[B('もう一度、はじめから',function(){z();q.go=true},null,'tu'),B('あと5回、まとめて試す',function(){for(var i=0;i<5;i++){z();q.isogu(4000);q.nokosu()}q.e=[]})]:[B('うつり方を見る',function(){q.go=true},null,'tu',q.go)]]]};
Kansen.nokosu=function(){var K=this.ki=this.ki||{};(K[this.v]=K[this.v]||[]).push(this.utu()/this.hh*100)};
Kansen.hi=function(){var K=this.ki;if(!K||!Object.keys(K).length)return'';return'<p>これまでの結果。打っていない人のうち、うつった割合。1本の帯が1回分</p><div class="hh h3">'+[0,.4,.8].map(function(v){var a=K[v];return'<div><b>打った人が'+Math.round(v*100)+'人の時</b>'+(a?a.slice(-8).map(function(x){return'<div class="hb"><i><s style="width:'+x+'%;background:#c8231c"></s></i>'+Math.round(x)+'%</div>'}).join('')+(a.length>1?'<em>'+a.length+'回の平均 '+Math.round(a.reduce(function(p,q){return p+q})/a.length)+'%</em>':''):'<em>まだ試していない</em>')+'</div>'}).join('')+'</div>'};
Kansen.ko=function(){var u=this.utu(),h=this.hh,v=Math.round(this.v*100);if(this.owari)return[u?'打っていない'+h+'人のうち、<span class="nb">うつったのは'+u+'人。</span>':'だれにもうつらずに、感染が止まった。',(v?u/h<.5?v>60?'黄色い丸の'+(h-u)+'人は、打っていないが、うつらなかった。青い服の打った人の所で感染が止まり、届きにくくなったためだ。ただし、打たない人が増えると、この守りは弱くなる。':'この回は、打っていない人の半分にうつる前に止まった。同じ人数でも、多くの人にうつる回もある。何度か試して、下の割合を見くらべてほしい。':'青い服の打った人の所では止まる。それでも、別の道を通って、打っていない人の多くにうつった。':'感染を止める人がいないので、次々に伝わった。')+(u?'（はじめの3人は、数に入れていない）':'')];
 if(this.go)return['赤い点線の中にいると、うつることがある。','この絵では、うつった人は、しばらくすると治り、もううつらない（緑の服）。'+(v?'青い服は、ワクチンを打った人。この絵では、必ず効くことにしている。':'')];return['100人のうち、3人が感染している。','赤い服の人から、点線の中の人にうつる。白い服は、まだうつっていない人。'+(v?'青い服の'+v+'人は、ワクチンを打った人。':'まずは、だれもワクチンを打っていない時。')]};
Kansen.su2=function(){return'今、感染している人<b>'+this.kz(1)+'</b>人|打っていない人で、うつった人<b>'+this.utu()+'</b>人'};
