// 近道の場面の道の形。katachi.js・egaku.js（絵）と bamen3.js（車の動き）の両方が使う
(function(G){var S=[-35,1],A=[-9,-14.5],B=[9,14.5],E=[35,-1];
var C={W:88,oy:.515,michi:[ // P: 始まり・ひき手・終わり h: 幅の半分
 {P:[S,[-25,-11],A],h:2.1},{P:[A,[25,-23],E],h:4},{P:[S,[-25,23],B],h:4},{P:[B,[25,11],E],h:2.1},{P:[A,[0,0],B],h:2.1},{P:[[-48,1],[-42,1],S],h:3},{P:[E,[42,-1],[48,-1]],h:3}],
 ie:[[-38,-10,7],[-39,13,6],[38,-13,6],[38,12,7]],
 // 広い道は、はしで、せまい道の幅に合わせる
 haba:function(q,t){var h=C.michi[q].h;if(q!=1&&q!=2)return h;var e=Math.min(t,1-t)/.16;return e>=1?h:2.3+(h-2.3)*e*e*(3-2*e)},
 ba:function(q,t){var P=C.michi[q].P,u=1-t,a=2*u,b=2*t,x=u*u*P[0][0]+a*t*P[1][0]+t*t*P[2][0],z=u*u*P[0][1]+a*t*P[1][1]+t*t*P[2][1],dx=a*(P[1][0]-P[0][0])+b*(P[2][0]-P[1][0]),dz=a*(P[1][1]-P[0][1])+b*(P[2][1]-P[1][1]);return[x,z,Math.atan2(dx,dz)]}};
C.ie=C.ie.filter(function(p){return p[2]});
if(typeof module!='undefined')module.exports=C;else G.Michi3=C})(this);
