(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var xr=(e,t,n)=>e<t?t:e>n?n:e,us=e=>xr(e,0,1),tu=(e,t,n)=>e+(t-e)*n,vu=e=>{let t=us(e);return t*t*(3-2*t)},i=(e,t,n)=>e<t?Math.min(e+n,t):Math.max(e-n,t),a=e=>{let t=e;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t},o=class e{x;y;z;constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return this.x=e,this.y=t,this.z=n,this}copy(e){return this.set(e.x,e.y,e.z)}clone(){return new e(this.x,this.y,this.z)}add(e){return this.set(this.x+e.x,this.y+e.y,this.z+e.z)}sub(e){return this.set(this.x-e.x,this.y-e.y,this.z-e.z)}addS(e,t){return this.set(this.x+e.x*t,this.y+e.y*t,this.z+e.z*t)}mul(e){return this.set(this.x*e,this.y*e,this.z*e)}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}len(){return Math.hypot(this.x,this.y,this.z)}norm(){let e=this.len();return e>1e-6?this.mul(1/e):this}cross(e,t){return this.set(e.y*t.z-e.z*t.y,e.z*t.x-e.x*t.z,e.x*t.y-e.y*t.x)}dist(e){return Math.hypot(this.x-e.x,this.y-e.y,this.z-e.z)}flatDist(e){return Math.hypot(this.x-e.x,this.z-e.z)}},s=class{x=0;y=0;z=0;w=1;set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}copy(e){return this.set(e.x,e.y,e.z,e.w)}setYaw(e){return this.set(0,Math.sin(e/2),0,Math.cos(e/2))}norm(){let e=Math.hypot(this.x,this.y,this.z,this.w)||1;return this.set(this.x/e,this.y/e,this.z/e,this.w/e)}integrate(e,t){let n=t*.5,{x:r,y:i,z:a,w:o}=this;return this.x+=n*(e.x*o+e.y*a-e.z*i),this.y+=n*(e.y*o+e.z*r-e.x*a),this.z+=n*(e.z*o+e.x*i-e.y*r),this.w+=n*(-e.x*r-e.y*i-e.z*a),this.norm()}rot(e,t){let{x:n,y:r,z:i,w:a}=this,o=2*(r*e.z-i*e.y),s=2*(i*e.x-n*e.z),c=2*(n*e.y-r*e.x);return t.set(e.x+a*o+r*c-i*s,e.y+a*s+i*o-n*c,e.z+a*c+n*s-r*o)}invRot(e,t){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.rot(e,t),this.x=-this.x,this.y=-this.y,this.z=-this.z,t}fwd(e){let{x:t,y:n,z:r,w:i}=this;return e.set(2*(t*r+i*n),2*(n*r-i*t),1-2*(t*t+n*n))}up(e){let{x:t,y:n,z:r,w:i}=this;return e.set(2*(t*n-i*r),1-2*(t*t+r*r),2*(n*r+i*t))}yaw(){let{x:e,y:t,z:n,w:r}=this;return Math.atan2(2*(e*n+r*t),1-2*(e*e+t*t))}nlerp(e,t){let n=this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w<0?-1:1;return this.set(tu(this.x,e.x*n,t),tu(this.y,e.y*n,t),tu(this.z,e.z*n,t),tu(this.w,e.w*n,t)).norm()}},c=class{s;constructor(e){this.s=e>>>0||0x9e3779b9}next(){let e=this.s;return e^=e<<13,e^=e>>>17,e^=e<<5,this.s=e>>>0,(this.s&0xffffff)/16777216}range(e,t){return e+(t-e)*this.next()}int(e){return Math.floor(this.next()*e)}pick(e){return e[this.int(e.length)]}},l=[{x:0,hw:6.5},{x:-88.5,hw:5},{x:88.5,hw:5}],u=-58.5,d=class e{heights=new Float32Array(6561);props=[];spawns=[];pickups=[];gn=new o(0,1,0);groundProp=-1;cells=[];static HASH=12;static HN=20;constructor(){for(let e=0;e<81;e++)for(let t=0;t<81;t++)this.heights[e*81+t]=p(-120+t*3,-120+e*3);this.layout(),this.buildHash(),this.aimSpawns()}aimSpawns(){let e=new Uint8Array(this.props.length).fill(1),t=new o,n=new o;for(let r of this.spawns){let i=r.yaw,a=-1/0;for(let o=-12;o<=12;o++){let s=r.yaw+o/12*Math.PI,c=1;for(let i of[-.35,-.15,0,.15,.35])for(let a of[-1.6,1.6]){let o=s+i;t.set(r.x+Math.cos(s)*a,this.terrain(r.x,r.z)+1.1,r.z-Math.sin(s)*a),n.set(t.x+Math.sin(o)*45,0,t.z+Math.cos(o)*45),n.y=Math.max(t.y,this.terrain(n.x,n.z)+1.1);let l=Math.max(Math.abs(n.x),Math.abs(n.z))>101?.45:1;c=Math.min(c,this.raycast(t,n,e,!0)*l)}let l=c-Math.abs(o)*.035;l>a&&(a=l,i=s)}r.yaw=i}}terrain(e,t){let n=xr((e+120)/3,0,79.999),r=xr((t+120)/3,0,79.999),i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a,c=a*81+i,l=this.heights,u=l[c],d=l[c+1],f=l[c+81],p=l[c+81+1];return o+s<=1?u+(d-u)*o+(f-u)*s:p+(f-p)*(1-o)+(d-p)*(1-s)}ground(e,t,n){let r=this.terrain(e,t);this.groundProp=-1,this.gn.set(this.terrain(e-.9,t)-this.terrain(e+.9,t),1.8,this.terrain(e,t-.9)-this.terrain(e,t+.9)).norm();let i=this.near(e,t);for(let a of i){let i=this.props[a];if(!i.walk)continue;let o=e-i.x,s=t-i.z,c=o*i.cos-s*i.sin,l=o*i.sin+s*i.cos;if(Math.abs(c)>i.hx||Math.abs(l)>i.hz)continue;let u=(l+i.hz)/(2*i.hz),d=i.y+i.s0+(i.s1-i.s0)*u;if(d>n||d<=r)continue;r=d,this.groundProp=a;let f=(i.s1-i.s0)/(2*i.hz);this.gn.set(-f*i.sin,1,-f*i.cos).norm()}return r}zone(e,t){let n=Math.abs(e),r=Math.abs(t),i=Math.hypot(e,t);return i<6?`grass`:n<6||r<6||i<19?`road`:t>-66&&t<-51?`river`:n>84&&n<93&&r<93||r>84&&r<93&&n<93?`road`:e>36&&e<81&&t>30&&t<81?`sawah`:e>-57&&e<-18&&t>6&&t<48?`concrete`:e>9&&e<81&&t>-48&&t<-9?`paving`:e<-9&&e>-81&&t>-48&&t<-9?`concrete`:t<-69&&t>-84||e<-18&&e>-81&&t>48&&t<84?`dirt`:`grass`}near(t,n){let r=xr(Math.floor((t+120)/e.HASH),0,e.HN-1),i=xr(Math.floor((n+120)/e.HASH),0,e.HN-1);return this.cells[i*e.HN+r]}buildHash(){let t=e.HN;for(let e=0;e<t*t;e++)this.cells.push([]);this.props.forEach((n,r)=>{if(n.ghost)return;let i=Math.abs(n.cos)*n.hx+Math.abs(n.sin)*n.hz+3.2,a=Math.abs(n.sin)*n.hx+Math.abs(n.cos)*n.hz+3.2,o=xr(Math.floor((n.x-i+120)/e.HASH),0,t-1),s=xr(Math.floor((n.x+i+120)/e.HASH),0,t-1),c=xr(Math.floor((n.z-a+120)/e.HASH),0,t-1),l=xr(Math.floor((n.z+a+120)/e.HASH),0,t-1);for(let e=c;e<=l;e++)for(let n=o;n<=s;n++)this.cells[e*t+n].push(r)})}hitProp=-2;raycast(e,t,n,r=!1){let i=1;this.hitProp=-2;let a=t.x-e.x,o=t.y-e.y,s=t.z-e.z;for(let t=0;t<this.props.length;t++){let c=this.props[t];if(c.ghost||!n[t]||r&&c.smash)continue;let l=e.x-c.x,u=e.z-c.z,d=l*c.cos-u*c.sin,p=l*c.sin+u*c.cos,m=a*c.cos-s*c.sin,h=a*c.sin+s*c.cos,g=Math.max(c.h,c.s0,c.s1),_=f(d,e.y-c.y-g/2,p,m,o,h,c.hx,g/2,c.hz);if(_>=0&&_<i){if(c.s0!==c.s1){let t=p+h*_;if(e.y+o*_-c.y>c.s0+(c.s1-c.s0)*(t+c.hz)/(2*c.hz)+.2)continue}i=_,this.hitProp=t}}let c=Math.max(1,Math.ceil(Math.hypot(a,s)/2.5));for(let t=1;t<=c;t++){let n=t/c;if(n>i)break;if(e.y+o*n<this.terrain(e.x+a*n,e.z+s*n)){i=n,this.hitProp=-1;break}}return i}add(e,t,n,r={}){let i=r.yaw??0,a=r.h??2,o={kind:e,x:t,z:n,yaw:i,hx:r.hx??1,hz:r.hz??1,y:r.y??this.terrain(t,n),h:a,s0:r.s0??a,s1:r.s1??a,round:r.round??!1,walk:r.walk??!1,smash:r.smash??!1,hp:r.hp??0,explosive:r.explosive??!1,ghost:r.ghost??!1,variant:r.variant??0,sin:Math.sin(i),cos:Math.cos(i)};return this.props.push(o),o}layout(){let e=new c(77123),t=Math.PI,n=Math.PI/2;this.add(`monument`,0,0,{hx:3.4,hz:3.4,h:14,round:!0}),l.forEach((e,t)=>{this.add(`bridge`,e.x,u,{hx:e.hw,hz:9.5,y:-.55,h:.6,s0:.6,s1:.6,walk:!0,variant:t})}),this.add(`canopy`,-38,22,{hx:11,hz:6,y:5.2,h:.9,walk:!0});for(let[e,t]of[[-47,18],[-29,18],[-47,26],[-29,26]])this.add(`column`,e,t,{hx:.35,hz:.35,h:5.2});for(let e of[-43,-38,-33])this.add(`pump`,e,22,{hx:.8,hz:1.3,h:2,hp:30,explosive:!0});this.add(`shop`,-38,39,{hx:9,hz:4.5,h:3.6,walk:!0,yaw:t}),this.add(`ramp`,-52,39,{hx:3,hz:5.5,h:3.6,s0:0,s1:3.6,walk:!0,yaw:n}),[[-76,57,t],[-60,56,t],[-44,58,t],[-28,57,t],[-70,75,t],[-52,76,t],[-34,75,t],[-74,20,n],[-74,36,n],[26,15.5,t],[44,15.5,t],[63,15.5,t],[22,40,-n],[22,58,-n],[22,75,-n]].forEach(([e,t,n],r)=>this.add(`house`,e,t,{hx:5,hz:4.2,h:4.4,yaw:n,variant:r})),this.add(`pos`,-66,47,{hx:1.6,hz:1.6,h:3,yaw:t});for(let e of[-7.6,7.6])this.add(`gapura`,e,46,{hx:.9,hz:.9,h:6.5,variant:e<0?0:1});this.add(`saung`,58,55,{hx:2.6,hz:2.6,h:3.2,yaw:.3});let r=0;for(let n of[-17,-29,-41])for(let i of[25,37,49,61,73])e.next()<.08||this.add(`stall`,i+e.range(-.8,.8),n,{hx:2.6,hz:1.6,h:2.8,smash:!0,hp:18,variant:r++,yaw:n===-29?0:t});for(let[t,n]of[[31,-23],[44,-35],[56,-23],[67,-35],[14,-35],[79,-23]])this.add(`cart`,t,n,{hx:.8,hz:1.2,h:2.1,smash:!0,hp:8,yaw:e.range(0,6),variant:r++});for(let e of[-19,-27])this.add(`gapura`,13,e,{hx:.7,hz:.7,h:6,variant:2});this.add(`watertower`,79,-44,{hx:2.2,hz:2.2,h:11,hp:0});for(let[e,n]of[[20,21],[35,20],[53,20]])this.add(`warung`,e,n+3.5,{hx:2.6,hz:1.8,h:3,smash:!0,hp:30,yaw:t,variant:r++});this.add(`halte`,-26,-14,{hx:7,hz:1.8,h:3.4,walk:!0,yaw:0}),this.add(`container`,-44,-26,{hx:6.2,hz:1.6,h:2.8,walk:!0,variant:0}),this.add(`container`,-44,-29.3,{hx:6.2,hz:1.6,h:2.8,walk:!0,variant:1}),this.add(`container`,-28,-40,{hx:6.2,hz:1.6,h:2.8,walk:!0,variant:2,yaw:.2}),this.add(`container`,-62,-43,{hx:6.2,hz:1.6,h:2.8,walk:!0,variant:3,yaw:-.1}),this.add(`ramp`,-54.7,-27.6,{hx:3,hz:4.5,h:2.8,s0:0,s1:2.8,walk:!0,yaw:n}),this.add(`ramp`,-33.3,-27.6,{hx:3,hz:4.5,h:2.8,s0:0,s1:2.8,walk:!0,yaw:-n}),this.add(`wreck`,-73,-17,{hx:1.4,hz:4.6,h:3,yaw:.35}),this.add(`wreck`,-18,-30,{hx:1.4,hz:4.6,h:3,yaw:.05,variant:1}),this.add(`ramp`,-40,-46.5,{hx:3.4,hz:4.5,h:2.6,s0:0,s1:2.6,walk:!0,yaw:t,variant:1}),this.add(`ramp`,40,-70.5,{hx:3.4,hz:4.5,h:2.6,s0:0,s1:2.6,walk:!0,yaw:0,variant:1}),this.add(`slab`,46,-97,{hx:10,hz:6,y:2.8,h:.5,walk:!0});for(let[e,t]of[[37,-92],[55,-92],[37,-102],[55,-102]])this.add(`column`,e,t,{hx:.45,hz:.45,h:2.9});this.add(`ramp`,31,-97,{hx:3,hz:5.2,h:3.3,s0:0,s1:3.3,walk:!0,yaw:n,variant:1}),this.add(`crane`,70,-98,{hx:1.6,hz:1.6,h:26}),this.add(`sandpile`,16,-99,{hx:3,hz:3,h:2.2,round:!0});for(let[e,t]of[[62,-80],[64,-81.5],[20,-80],[-22,-96],[-24,-95]])this.add(`drum`,e,t,{hx:.45,hz:.45,h:1.3,round:!0,smash:!0,hp:4,explosive:!0});for(let[e,t]of[[-36,-44],[-37.5,-43],[-64,-30],[-22,30],[-52,28],[30,-46],[76,24]])this.add(`drum`,e,t,{hx:.45,hz:.45,h:1.3,round:!0,smash:!0,hp:4,explosive:!0});for(let e=0;e<9;e++)this.add(`cone`,-8+e*2,-77,{hx:.3,hz:.3,h:.8,round:!0,smash:!0,hp:1});this.add(`billboard`,-24,-72,{hx:.5,hz:.5,h:9,yaw:.25,variant:0}),this.add(`billboard`,30,-8.6,{hx:.5,hz:.5,h:9,yaw:-.5,variant:1}),this.add(`billboard`,-80,7.8,{hx:.5,hz:.5,h:9,yaw:1.2,variant:2});for(let e=-80;e<=80;e+=20)Math.abs(e)<21||(Math.abs(e-u)>11&&this.add(`pole`,-7.4,e,{hx:.2,hz:.2,h:8,round:!0,smash:!0,hp:12}),this.add(`pole`,e,-7.4,{hx:.2,hz:.2,h:8,round:!0,smash:!0,hp:12,yaw:n}));for(let[t,n]of[[36,28],[46,27.5],[57,27],[70,28],[34,44],[34,60],[34,76],[82,40],[82,62],[60,82.5],[46,82.5],[-14,66],[-14,80],[-84,47],[-16,40],[-60,10],[66,-50],[20,-50],[-14,-50],[-70,-49],[-30,-84],[-64,-84],[8.5,-88],[8.5,-102],[78,-84]])this.add(`palm`,t,n,{hx:.28,hz:.28,h:8,round:!0,smash:!0,hp:25,yaw:e.range(0,6),variant:e.int(3)});for(let[t,n]of[[14,30],[-64,29],[-63,66],[-20,70],[14,84],[-78,-44],[84,-80],[-8.5,-94],[-86,78],[76,84]])this.add(`tree`,t,n,{hx:.5,hz:.5,h:6,round:!0,hp:0,yaw:e.range(0,6),variant:e.int(3)});for(let t=0;t<96;t++){let n=t/96*Math.PI*2+e.range(-.02,.02),r=Math.max(Math.abs(Math.cos(n)),Math.abs(Math.sin(n))),i=e.range(109.5,117)/r;this.add(e.next()<.45?`palm`:`tree`,Math.cos(n)*i,Math.sin(n)*i,{ghost:!0,yaw:e.range(0,6),variant:e.int(3)})}let i=(e,t,n,r,i,a,o=!1)=>a.forEach(([a,s,c],l)=>this.add(e,a,s,{hx:t,hz:n,h:r,hp:i,smash:!0,round:o,yaw:c??0,variant:l}));i(`motor`,.36,.98,1.2,6,[[-46.2,32.4,.3],[-44.9,32.4,.34],[-43.6,32.4,.28],[-33.2,32.4,.3],[-31.9,32.4,.26],[16.2,-19.4,n],[16.2,-20.7,n],[16.2,-25.6,n],[16.2,-26.9,n],[-16.6,-11.4,.4],[-15.3,-11.4,.36]]),i(`pagar`,2,.14,1.15,4,[[-79,50.4],[-74.8,50.4],[-63.4,50.4],[-57.6,50.4],[-47.6,50.4],[-41.4,50.4],[-31.6,50.4],[-25.4,50.4],[16.2,35.6,n],[16.2,44.2,n],[16.2,53.8,n],[16.2,62.2,n],[16.2,70.8,n],[16.2,79,n]]),i(`kursi`,1.15,1.15,1,3,[[23.4,21.6],[16.4,21.8],[38.4,21.2],[31.6,21.4],[56.5,21.2],[49.6,21.3],[-50.5,33.6]],!0),i(`tong`,.34,.34,.95,3,[[-9.4,27],[9.3,-12.6],[-9.6,41],[9.5,31],[-9.4,63],[46,-10.6],[-31,-10.2],[-58,9.6],[30,9.4],[20.4,-32]],!0),i(`jemuran`,1.9,.3,1.9,4,[[-69,65.5],[-43.5,66.5],[-26.5,66],[28.6,66.4,n],[-67.5,28.6,n]]),i(`umbul`,.12,.12,5.4,3,[[-8.6,24.6],[8.6,24.6],[-8.6,33],[8.6,35.5],[-8.6,52],[8.6,52],[-8.6,69],[8.6,69],[25.5,-8.9],[47.5,-8.9],[-35,8.9],[-49,8.9]],!0);for(let[e,t]of[[0,78],[-88,62],[-88,-30],[-66,-76],[0,-84],[88,-74],[88,-28],[88,52],[-58,6.5],[40,-9]])this.spawns.push({x:e,z:t,yaw:Math.atan2(-e,-t)});for(let[e,t]of[[14,14],[-14,-14],[0,34],[-38,39],[-38,30],[-60,67],[-66,0],[58,66],[44,42],[66,0],[43,-23],[67,-29],[-44,-27.6],[-70,-34],[0,-58.5],[-52,-92],[46,-97],[0,-96],[88,0],[-88,0],[-26,-20],[88,-90]])this.pickups.push({x:e,y:0,z:t});this.buildPickupHeights()}buildPickupHeights(){for(let e of this.pickups){let t=this.terrain(e.x,e.z);for(let n of this.props){if(!n.walk||n.kind===`canopy`)continue;let r=e.x-n.x,i=e.z-n.z,a=r*n.cos-i*n.sin,o=r*n.sin+i*n.cos;Math.abs(a)>n.hx||Math.abs(o)>n.hz||(t=Math.max(t,n.y+n.s0+(n.s1-n.s0)*(o+n.hz)/(2*n.hz)))}e.y=t}}};function f(e,t,n,r,i,a,o,s,c){let l=0,u=1,d=[e,t,n],f=[r,i,a],p=[o,s,c];for(let e=0;e<3;e++){if(Math.abs(f[e])<1e-7){if(Math.abs(d[e])>p[e])return-1;continue}let t=(-p[e]-d[e])/f[e],n=(p[e]-d[e])/f[e];if(t>n&&([t,n]=[n,t]),l=Math.max(l,t),u=Math.min(u,n),l>u)return-1}return l}function p(e,t){let n=0,r=Math.abs(e),i=Math.max(r,Math.abs(t));if(n+=vu((i-99)/18)*13,i>100&&(n+=Math.sin(e*.21)*Math.cos(t*.17)*1.6*vu((i-100)/12)),r<102){let e=Math.abs(t-u);n-=(1-vu((e-2.5)/5))*2.7*(1-vu((r-93)/9))}if(e>36&&e<81&&t>30&&t<81){let r=Math.floor((e-36)/9),i=Math.min(vu((e-36)/3),vu((81-e)/6),vu((t-30)/6),vu((81-t)/6)),a=(e-36)%9<1.5||(t-30)%15<1.5?.42:0;n+=(r*.42+a)*i-.35*i}let a=Math.hypot(e+52,t+92);return n+=(1-vu(a/19))*5.2,n+=(t>12&&t<82&&e>-16&&e<16&&r>9)*.25*Math.sin(e*.5)*Math.sin(t*.35)}var m=1e3,h=1001,g=1002,_=1003,v=1004,y=1005,b=1006,x=1007,S=1008,C=1009,w=1010,T=1011,E=1012,D=1013,ee=1014,O=1015,k=1016,A=1017,te=1018,ne=1020,re=35902,j=35899,ie=1021,ae=1022,oe=1023,se=1026,ce=1027,le=1028,ue=1029,de=1030,fe=1031,pe=1033,me=33776,he=33777,ge=33778,_e=33779,ve=35840,ye=35841,be=35842,xe=35843,Se=36196,Ce=37492,we=37496,Te=37488,Ee=37489,et=37490,tt=37491,nt=37808,rt=37809,it=37810,at=37811,ot=37812,st=37813,ct=37814,lt=37815,M=37816,ut=37817,dt=37818,ft=37819,N=37820,pt=37821,P=36492,mt=36494,ht=36495,gt=36283,_t=36284,vt=36285,yt=36286,bt=2300,xt=2301,St=2302,Ct=2303,wt=2400,Tt=2401,Et=2402,en=3200,tn=`srgb`,nn=`srgb-linear`,rn=`linear`,an=`srgb`,on=7680,sn=35044,cn=35048,ln=2e3;function un(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var dn={};function fn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function pn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function F(...e){e=pn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function I(...e){e=pn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function mn(...e){let t=e.join(` `);t in dn||(dn[t]=!0,F(...e))}var hn={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},_n=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),vn=1234567,yn=Math.PI/180,bn=180/Math.PI;function xn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(_n[e&255]+_n[e>>8&255]+_n[e>>16&255]+_n[e>>24&255]+`-`+_n[t&255]+_n[t>>8&255]+`-`+_n[t>>16&15|64]+_n[t>>24&255]+`-`+_n[n&63|128]+_n[n>>8&255]+`-`+_n[n>>16&255]+_n[n>>24&255]+_n[r&255]+_n[r>>8&255]+_n[r>>16&255]+_n[r>>24&255]).toLowerCase()}function L(e,t,n){return Math.max(t,Math.min(n,e))}function Sn(e,t){return(e%t+t)%t}function Cn(e,t,n){return(1-n)*e+n*t}function wn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function Tn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var En={DEG2RAD:yn,RAD2DEG:bn,generateUUID:xn,clamp:L,euclideanModulo:Sn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:Cn,damp:function(e,t,n,r){return Cn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(Sn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(vn=e);let t=vn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*yn},radToDeg:function(e){return e*bn},isPowerOfTwo:function(e){return!(e&e-1)&&e!==0},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:function(e){return 2**Math.floor(Math.log(e)/Math.LN2)},setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:F(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:Tn,denormalize:wn},R=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(L(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},er=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:F(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(L(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this.z=L(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this.z=L(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tr.copy(this).projectOnVector(e),this.sub(tr)}reflect(e){return this.sub(tr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(L(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tr=new z,nr=new er,B=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(rr.makeScale(e,t)),this}rotate(e){return this.premultiply(rr.makeRotation(-e)),this}translate(e,t){return this.premultiply(rr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rr=new B,ir=new B().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ar=new B().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),or=function(){let e={enabled:!0,workingColorSpace:nn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=sr(e.r),e.g=sr(e.g),e.b=sr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=cr(e.r),e.g=cr(e.g),e.b=cr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?rn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return mn(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return mn(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[nn]:{primaries:t,whitePoint:r,transfer:rn,toXYZ:ir,fromXYZ:ar,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:r,transfer:an,toXYZ:ir,fromXYZ:ar,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),e}();function sr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function cr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var lr,ur=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lr===void 0&&(lr=un(`canvas`)),lr.width=e.width,lr.height=e.height;let t=lr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=un(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=sr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(sr(t[e]/255)*255):t[e]=sr(t[e]);return{data:t,width:e.width,height:e.height}}return F(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},dr=0,fr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dr++}),this.uuid=xn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(pr(r[t].image)):e.push(pr(r[t]))}else e=pr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function pr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ur.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(F(`Texture: Unable to serialize Texture.`),{})}var mr=0,hr=new z,gr=class e extends gn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=h,i=h,a=b,o=S,s=oe,c=C,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mr++}),this.uuid=xn(),this.name=``,this.source=new fr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new B,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(hr).x}get height(){return this.source.getSize(hr).y}get depth(){return this.source.getSize(hr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){F(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?F(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case m:e.x-=Math.floor(e.x);break;case h:e.x=e.x<0?0:1;break;case g:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case m:e.y-=Math.floor(e.y);break;case h:e.y=e.y<0?0:1;break;case g:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gr.DEFAULT_IMAGE=null,gr.DEFAULT_MAPPING=300,gr.DEFAULT_ANISOTROPY=1;var _r=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this.z=L(this.z,e.z,t.z),this.w=L(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this.z=L(this.z,e,t),this.w=L(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vr=class extends gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:b,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _r(0,0,e,t),this.scissorTest=!1,this.viewport=new _r(0,0,e,t),this.textures=[];let r=new gr({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:b,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new fr(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:`dispose`})}},yr=class extends vr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},br=class extends gr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_,this.minFilter=_,this.wrapR=h,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends gr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_,this.minFilter=_,this.wrapR=h,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},V=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Sr.setFromMatrixColumn(e,0).length(),i=1/Sr.setFromMatrixColumn(e,1).length(),a=1/Sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wr,e,Tr)}lookAt(e,t,n){let r=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Er.crossVectors(n,ti),Er.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Er.crossVectors(n,ti)),Er.normalize(),ei.crossVectors(ti,Er),r[0]=Er.x,r[4]=ei.x,r[8]=ti.x,r[1]=Er.y,r[5]=ei.y,r[9]=ti.y,r[2]=Er.z,r[6]=ei.z,r[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],ne=r[3],re=r[7],j=r[11],ie=r[15];return i[0]=a*x+o*T+s*O+c*ne,i[4]=a*S+o*E+s*k+c*re,i[8]=a*C+o*D+s*A+c*j,i[12]=a*w+o*ee+s*te+c*ie,i[1]=l*x+u*T+d*O+f*ne,i[5]=l*S+u*E+d*k+f*re,i[9]=l*C+u*D+d*A+f*j,i[13]=l*w+u*ee+d*te+f*ie,i[2]=p*x+m*T+h*O+g*ne,i[6]=p*S+m*E+h*k+g*re,i[10]=p*C+m*D+h*A+g*j,i[14]=p*w+m*ee+h*te+g*ie,i[3]=_*x+v*T+y*O+b*ne,i[7]=_*S+v*E+y*k+b*re,i[11]=_*C+v*D+y*A+b*j,i[15]=_*w+v*ee+y*te+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinant();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Sr.set(r[0],r[1],r[2]).length(),o=Sr.set(r[4],r[5],r[6]).length(),s=Sr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Cr.copy(this);let c=1/a,l=1/o,u=1/s;return Cr.elements[0]*=c,Cr.elements[1]*=c,Cr.elements[2]*=c,Cr.elements[4]*=l,Cr.elements[5]*=l,Cr.elements[6]*=l,Cr.elements[8]*=u,Cr.elements[9]*=u,Cr.elements[10]*=u,t.setFromRotationMatrix(Cr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ln,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ln,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Sr=new z,Cr=new V,wr=new z(0,0,0),Tr=new z(1,1,1),Er=new z,ei=new z,ti=new z,ni=new V,ri=new er,ii=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(L(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-L(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(L(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-L(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(L(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-L(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:F(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ni.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ni,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ri.setFromEuler(this),this.setFromQuaternion(ri,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER=`XYZ`;var ai=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},oi=0,si=new z,ci=new er,li=new V,ui=new z,di=new z,fi=new z,pi=new er,mi=new z(1,0,0),hi=new z(0,1,0),gi=new z(0,0,1),_i={type:`added`},vi={type:`removed`},yi={type:`childadded`,child:null},bi={type:`childremoved`,child:null},xi=class e extends gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oi++}),this.uuid=xn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new ii,r=new er,i=new z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new V},normalMatrix:{value:new B}}),this.matrix=new V,this.matrixWorld=new V,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ai,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ci.setFromAxisAngle(e,t),this.quaternion.multiply(ci),this}rotateOnWorldAxis(e,t){return ci.setFromAxisAngle(e,t),this.quaternion.premultiply(ci),this}rotateX(e){return this.rotateOnAxis(mi,e)}rotateY(e){return this.rotateOnAxis(hi,e)}rotateZ(e){return this.rotateOnAxis(gi,e)}translateOnAxis(e,t){return si.copy(e).applyQuaternion(this.quaternion),this.position.add(si.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mi,e)}translateY(e){return this.translateOnAxis(hi,e)}translateZ(e){return this.translateOnAxis(gi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ui.copy(e):ui.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),di.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(di,ui,this.up):li.lookAt(ui,di,this.up),this.quaternion.setFromRotationMatrix(li),r&&(li.extractRotation(r.matrixWorld),ci.setFromRotationMatrix(li),this.quaternion.premultiply(ci.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?I(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_i),yi.child=e,this.dispatchEvent(yi),yi.child=null):I(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vi),bi.child=e,this.dispatchEvent(bi),bi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_i),yi.child=e,this.dispatchEvent(yi),yi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(di,e,fi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(di,pi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};xi.DEFAULT_UP=new z(0,1,0),xi.DEFAULT_MATRIX_AUTO_UPDATE=!0,xi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Si=class extends xi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ci={type:`move`},wi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ci)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ti={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ei={h:0,s:0,l:0},ea={h:0,s:0,l:0};function ta(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,or.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=or.workingColorSpace){return this.r=e,this.g=t,this.b=n,or.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=or.workingColorSpace){if(e=Sn(e,1),t=L(t,0,1),n=L(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ta(i,r,e+1/3),this.g=ta(i,r,e),this.b=ta(i,r,e-1/3)}return or.colorSpaceToWorking(this,r),this}setStyle(e,t=tn){function n(t){t!==void 0&&parseFloat(t)<1&&F(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:F(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);F(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let n=Ti[e.toLowerCase()];return n===void 0?F(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return or.workingToColorSpace(na.copy(this),e),Math.round(L(na.r*255,0,255))*65536+Math.round(L(na.g*255,0,255))*256+Math.round(L(na.b*255,0,255))}getHexString(e=tn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=or.workingColorSpace){or.workingToColorSpace(na.copy(this),t);let n=na.r,r=na.g,i=na.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=or.workingColorSpace){return or.workingToColorSpace(na.copy(this),t),e.r=na.r,e.g=na.g,e.b=na.b,e}getStyle(e=tn){or.workingToColorSpace(na.copy(this),e);let t=na.r,n=na.g,r=na.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL(ea);let n=Cn(Ei.h,ea.h,t),r=Cn(Ei.s,ea.s,t),i=Cn(Ei.l,ea.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},na=new H;H.NAMES=Ti;var ra=class extends xi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ia=new z,aa=new z,oa=new z,sa=new z,ca=new z,la=new z,ua=new z,da=new z,fa=new z,pa=new z,ma=new _r,ha=new _r,ga=new _r,_a=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ia.subVectors(e,t),r.cross(ia);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ia.subVectors(r,t),aa.subVectors(n,t),oa.subVectors(e,t);let a=ia.dot(ia),o=ia.dot(aa),s=ia.dot(oa),c=aa.dot(aa),l=aa.dot(oa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,sa)!==null&&sa.x>=0&&sa.y>=0&&sa.x+sa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,sa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,sa.x),s.addScaledVector(a,sa.y),s.addScaledVector(o,sa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ma.setScalar(0),ha.setScalar(0),ga.setScalar(0),ma.fromBufferAttribute(e,t),ha.fromBufferAttribute(e,n),ga.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ma,i.x),a.addScaledVector(ha,i.y),a.addScaledVector(ga,i.z),a}static isFrontFacing(e,t,n,r){return ia.subVectors(n,t),aa.subVectors(e,t),ia.cross(aa).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ia.subVectors(this.c,this.b),aa.subVectors(this.a,this.b),ia.cross(aa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ca.subVectors(r,n),la.subVectors(i,n),da.subVectors(e,n);let s=ca.dot(da),c=la.dot(da);if(s<=0&&c<=0)return t.copy(n);fa.subVectors(e,r);let l=ca.dot(fa),u=la.dot(fa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(ca,a);pa.subVectors(e,i);let f=ca.dot(pa),p=la.dot(pa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(la,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ua.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ua,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ca,a).addScaledVector(la,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},va=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ba.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ba.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ba.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ba):ba.fromBufferAttribute(r,t),ba.applyMatrix4(e.matrixWorld),this.expandByPoint(ba);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),xa.copy(e.boundingBox)),xa.applyMatrix4(e.matrixWorld),this.union(xa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ba),ba.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(to),no.subVectors(this.max,to),Sa.subVectors(e.a,to),Ca.subVectors(e.b,to),wa.subVectors(e.c,to),Ta.subVectors(Ca,Sa),Ea.subVectors(wa,Ca),eo.subVectors(Sa,wa);let t=[0,-Ta.z,Ta.y,0,-Ea.z,Ea.y,0,-eo.z,eo.y,Ta.z,0,-Ta.x,Ea.z,0,-Ea.x,eo.z,0,-eo.x,-Ta.y,Ta.x,0,-Ea.y,Ea.x,0,-eo.y,eo.x,0];return!ao(t,Sa,Ca,wa,no)||(t=[1,0,0,0,1,0,0,0,1],!ao(t,Sa,Ca,wa,no))?!1:(ro.crossVectors(Ta,Ea),t=[ro.x,ro.y,ro.z],ao(t,Sa,Ca,wa,no))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ba).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ba).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ya[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ya[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ya[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ya[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ya[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ya[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ya[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ya[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ya)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ya=[new z,new z,new z,new z,new z,new z,new z,new z],ba=new z,xa=new va,Sa=new z,Ca=new z,wa=new z,Ta=new z,Ea=new z,eo=new z,to=new z,no=new z,ro=new z,io=new z;function ao(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){io.fromArray(e,a);let o=i.x*Math.abs(io.x)+i.y*Math.abs(io.y)+i.z*Math.abs(io.z),s=t.dot(io),c=n.dot(io),l=r.dot(io);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var oo=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),so=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&F(`DataUtils.toHalfFloat(): Value out of range.`),e=L(e,-65504,65504),oo.floatView[0]=e;let t=oo.uint32View[0],n=t>>23&511;return oo.baseTable[n]+((t&8388607)>>oo.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return oo.uint32View[0]=oo.mantissaTable[oo.offsetTable[t]+(e&1023)]+oo.exponentTable[t],oo.floatView[0]}(e)}},co=new z,lo=new R,uo=0,fo=class extends gn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=sn,this.updateRanges=[],this.gpuType=O,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lo.fromBufferAttribute(this,t),lo.applyMatrix3(e),this.setXY(t,lo.x,lo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXYZ(t,co.x,co.y,co.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix4(e),this.setXYZ(t,co.x,co.y,co.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyNormalMatrix(e),this.setXYZ(t,co.x,co.y,co.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.transformDirection(e),this.setXYZ(t,co.x,co.y,co.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),n=Tn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),n=Tn(n,this.array),r=Tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),n=Tn(n,this.array),r=Tn(r,this.array),i=Tn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:`dispose`})}},po=class extends fo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},mo=class extends fo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ho=class extends fo{constructor(e,t,n){super(new Float32Array(e),t,n)}},go=new va,_o=new z,vo=new z,yo=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?go.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_o.subVectors(e,this.center);let t=_o.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(_o,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_o.copy(e.center).add(vo)),this.expandByPoint(_o.copy(e.center).sub(vo)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bo=0,xo=new V,So=new xi,Co=new z,wo=new va,To=new va,Eo=new z,es=class e extends gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bo++}),this.uuid=xn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?mo:po)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new B().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xo.makeRotationFromQuaternion(e),this.applyMatrix4(xo),this}rotateX(e){return xo.makeRotationX(e),this.applyMatrix4(xo),this}rotateY(e){return xo.makeRotationY(e),this.applyMatrix4(xo),this}rotateZ(e){return xo.makeRotationZ(e),this.applyMatrix4(xo),this}translate(e,t,n){return xo.makeTranslation(e,t,n),this.applyMatrix4(xo),this}scale(e,t,n){return xo.makeScale(e,t,n),this.applyMatrix4(xo),this}lookAt(e){return So.lookAt(e),So.updateMatrix(),this.applyMatrix4(So.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Co).negate(),this.translate(Co.x,Co.y,Co.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ho(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&F(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new va);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)I(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];wo.setFromBufferAttribute(n),this.morphTargetsRelative?(Eo.addVectors(this.boundingBox.min,wo.min),this.boundingBox.expandByPoint(Eo),Eo.addVectors(this.boundingBox.max,wo.max),this.boundingBox.expandByPoint(Eo)):(this.boundingBox.expandByPoint(wo.min),this.boundingBox.expandByPoint(wo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&I(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)I(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(wo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];To.setFromBufferAttribute(n),this.morphTargetsRelative?(Eo.addVectors(wo.min,To.min),wo.expandByPoint(Eo),Eo.addVectors(wo.max,To.max),wo.expandByPoint(Eo)):(wo.expandByPoint(To.min),wo.expandByPoint(To.max))}wo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Eo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Eo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Eo.fromBufferAttribute(a,t),o&&(Co.fromBufferAttribute(e,t),Eo.add(Co)),r=Math.max(r,n.distanceToSquared(Eo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&I(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){I(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new fo(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let c=new z,l=new z,u=new z,d=new R,f=new R,p=new R,m=new z,h=new z;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new z,y=new z,b=new z,x=new z;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new fo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Eo.fromBufferAttribute(e,t),Eo.normalize(),e.setXYZ(t,Eo.x,Eo.y,Eo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new fo(a,r,i)}if(this.index===null)return F(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},ts=0,ns=class extends gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ts++}),this.uuid=xn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=on,this.stencilZFail=on,this.stencilZPass=on,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){F(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?F(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},rs=new z,is=new z,as=new z,os=new z,ss=new z,cs=new z,ls=new z,t=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){is.copy(e).add(t).multiplyScalar(.5),as.copy(t).sub(e).normalize(),os.copy(this.origin).sub(is);let i=e.distanceTo(t)*.5,a=-this.direction.dot(as),o=os.dot(this.direction),s=-os.dot(as),c=os.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(is).addScaledVector(as,d),f}intersectSphere(e,t){rs.subVectors(e.center,this.origin);let n=rs.dot(this.direction),r=rs.dot(rs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,n,r,i){ss.subVectors(t,e),cs.subVectors(n,e),ls.crossVectors(ss,cs);let a=this.direction.dot(ls),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;os.subVectors(this.origin,e);let s=o*this.direction.dot(cs.crossVectors(os,cs));if(s<0)return null;let c=o*this.direction.dot(ss.cross(os));if(c<0||s+c>a)return null;let l=-o*os.dot(ls);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ds=class extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fs=new V,ps=new t,ms=new yo,hs=new z,gs=new z,_s=new z,vs=new z,ys=new z,bs=new z,xs=new z,Ss=new z,Cs=class extends xi{constructor(e=new es,t=new ds){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){bs.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ys.fromBufferAttribute(s,e),a?bs.addScaledVector(ys,r):bs.addScaledVector(ys.sub(t),r))}t.add(bs)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ms.copy(n.boundingSphere),ms.applyMatrix4(i),ps.copy(e.ray).recast(e.near),ms.containsPoint(ps.origin)===!1&&(ps.intersectSphere(ms,hs)===null||ps.origin.distanceToSquared(hs)>(e.far-e.near)**2)||(fs.copy(i).invert(),ps.copy(e.ray).applyMatrix4(fs),(n.boundingBox===null||ps.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ws(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ws(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ws(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ws(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ws(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,gs),e.getVertexPosition(c,_s),e.getVertexPosition(l,vs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Ss.copy(s),Ss.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Ss);return c<n.near||c>n.far?null:{distance:c,point:Ss.clone(),object:e}}(e,t,n,r,gs,_s,vs,xs);if(u){let e=new z;_a.getBarycoord(xs,gs,_s,vs,e),i&&(u.uv=_a.getInterpolatedAttribute(i,s,c,l,e,new R)),a&&(u.uv1=_a.getInterpolatedAttribute(a,s,c,l,e,new R)),o&&(u.normal=_a.getInterpolatedAttribute(o,s,c,l,e,new z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new z,materialIndex:0};_a.getNormal(gs,_s,vs,t.normal),u.face=t,u.barycoord=e}return u}var Ts=class extends gr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=_,l=_,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Es=class extends fo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ec=new V,tc=new V,nc=[],rc=new va,ic=new V,ac=new Cs,oc=new yo,sc=class extends Cs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Es(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ic)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new va),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ec),rc.copy(e.boundingBox).applyMatrix4(ec),this.boundingBox.union(rc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ec),oc.copy(e.boundingSphere).applyMatrix4(ec),this.boundingSphere.union(oc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ac.geometry=this.geometry,ac.material=this.material,ac.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oc.copy(this.boundingSphere),oc.applyMatrix4(n),e.ray.intersectsSphere(oc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ec),tc.multiplyMatrices(n,ec),ac.matrixWorld=tc,ac.raycast(e,nc);for(let e=0,n=nc.length;e<n;e++){let n=nc[e];n.instanceId=i,n.object=this,t.push(n)}nc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ts(new Float32Array(r*this.count),r,this.count,le,O));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cc=new z,lc=new z,uc=new B,dc=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=cc.subVectors(n,t).cross(lc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(cc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||uc.getNormalMatrix(e),r=this.coplanarPoint(cc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fc=new yo,pc=new R(.5,.5),mc=new z,hc=class{constructor(e=new dc,t=new dc,n=new dc,r=new dc,i=new dc,a=new dc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ln,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fc)}intersectsSprite(e){return fc.center.set(0,0,0),fc.radius=.7071067811865476+pc.distanceTo(e.center),fc.applyMatrix4(e.matrixWorld),this.intersectsSphere(fc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(mc.x=r.normal.x>0?e.max.x:e.min.x,mc.y=r.normal.y>0?e.max.y:e.min.y,mc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(mc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gc=class extends gr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_c=class extends gr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vc=class extends gr{constructor(e,t,n=ee,r,i,a,o=_,s=_,c,l=se,u=1){if(l!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},yc=class extends vc{constructor(e,t=ee,n=301,r,i,a=_,o=_,s,c=se){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bc=class extends gr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xc=class e extends es{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ho(c,3)),this.setAttribute(`normal`,new ho(l,3)),this.setAttribute(`uv`,new ho(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Sc(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Cc(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Cc(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(sl(o))}i.sort(rl);for(let e=0;e<i.length;e++)n=il(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Tc(a,o,n,s,c,l,0),o}function Cc(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=vl(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=vl(i/r|0,e[i],e[i+1],a);return a&&fl(a,a.next)&&(yl(a),a=a.next),a}function wc(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(fl(n,n.next)||dl(n.prev,n,n.next)===0)){if(yl(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Tc(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=ol(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?el(e,r,i,a):Ec(e))t.push(c.i,e.i,l.i),yl(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=tl(wc(e),t),Tc(e,t,n,r,i,a,2)):o===2&&nl(e,t,n,r,i,a):Tc(wc(e),t,n,r,i,a,1);break}}}function Ec(e){let t=e.prev,n=e.next;if(dl(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&ll(r,o,i,s,a,c,p.x,p.y)&&dl(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function el(e,t,n,r){let i=e.prev,a=e.next;if(dl(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=ol(f,p,t,n,r),_=ol(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&ll(o,l,s,u,c,d,v.x,v.y)&&dl(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&ll(o,l,s,u,c,d,y.x,y.y)&&dl(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&ll(o,l,s,u,c,d,v.x,v.y)&&dl(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&ll(o,l,s,u,c,d,y.x,y.y)&&dl(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function tl(e,t){let n=e;do{let r=n.prev,i=n.next.next;!fl(r,i)&&pl(r,n,n.next,i)&&gl(r,i)&&gl(i,r)&&(t.push(r.i,n.i,i.i),yl(n),yl(n.next),n=e=i),n=n.next}while(n!==e);return wc(n)}function nl(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&ul(o,e)){let s=_l(o,e);o=wc(o,o.next),s=wc(s,s.next),Tc(o,t,n,r,i,a,0),Tc(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function rl(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function il(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(fl(e,n))return n;do{if(fl(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&cl(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);gl(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&al(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=_l(n,e);return wc(r,r.next),wc(n,n.next)}function al(e,t){return dl(e.prev,e,t.prev)<0&&dl(t.next,e,e.next)<0}function ol(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function sl(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function cl(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ll(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&cl(e,t,n,r,i,a,o,s)}function ul(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&pl(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(gl(e,t)&&gl(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(dl(e.prev,e,t.prev)||dl(e,t.prev,t))||fl(e,t)&&dl(e.prev,e,e.next)>0&&dl(t.prev,t,t.next)>0)}function dl(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function fl(e,t){return e.x===t.x&&e.y===t.y}function pl(e,t,n,r){let i=hl(dl(e,t,n)),a=hl(dl(e,t,r)),o=hl(dl(n,r,e)),s=hl(dl(n,r,t));return!!(i!==a&&o!==s||i===0&&ml(e,n,t)||a===0&&ml(e,r,t)||o===0&&ml(n,e,r)||s===0&&ml(n,t,r))}function ml(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function hl(e){return e>0?1:e<0?-1:0}function gl(e,t){return dl(e.prev,e,e.next)<0?dl(e,t,e.next)>=0&&dl(e,e.prev,t)>=0:dl(e,t,e.prev)<0||dl(e,e.next,t)<0}function _l(e,t){let n=bl(e.i,e.x,e.y),r=bl(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function vl(e,t,n,r){let i=bl(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function yl(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function bl(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var xl=class{static triangulate(e,t,n=2){return Sc(e,t,n)}},Sl=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Cl(e),wl(n,e);let a=e.length;t.forEach(Cl);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,wl(n,t[e]);let o=xl.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Cl(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function wl(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Tl=class e extends es{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ho(p,3)),this.setAttribute(`normal`,new ho(m,3)),this.setAttribute(`uv`,new ho(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},El=class e extends es{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new z,d=new z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ho(p,3)),this.setAttribute(`normal`,new ho(m,3)),this.setAttribute(`uv`,new ho(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function eu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(nu(i))i.isRenderTargetTexture?(F(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(nu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=eu(e[n]);for(let e in r)t[e]=r[e]}return t}function nu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ru(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:or.workingColorSpace}var iu={clone:eu,merge:n},au=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ou=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,su=class extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=au,this.fragmentShader=ou,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=eu(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},cu=class extends su{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},lu=class extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=en,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uu=class extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function du(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}var fu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},pu=class extends fu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wt,endingEnd:wt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tt:i=e,o=2*t-n;break;case Et:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Tt:a=e,s=2*n-t;break;case Et:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},mu=class extends fu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},hu=class extends fu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},gu=class extends fu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.settings||this.DefaultSettings_,u=l.inTangents,d=l.outTangents;if(!u||!d){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let f=o*2,p=e-1;for(let l=0;l!==o;++l){let o=a[c+l],m=a[s+l],h=p*f+l*2,g=d[h],_=d[h+1],v=e*f+l*2,y=u[v],b=u[v+1],x=(n-t)/(r-t),S,C,w,T,E;for(let e=0;e<8;e++){S=x*x,C=S*x,w=1-x,T=w*w,E=T*w;let e=E*t+3*T*x*g+3*w*S*y+C*r-n;if(Math.abs(e)<1e-10)break;let i=3*T*(g-t)+6*w*x*(y-g)+3*S*(r-y);if(Math.abs(i)<1e-10)break;x-=e/i,x=Math.max(0,Math.min(1,x))}i[l]=E*o+3*T*x*_+3*w*S*b+C*m}return i}},_u=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=du(t,this.TimeBufferType),this.values=du(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:du(e.times,Array),values:du(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new gu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case bt:t=this.InterpolantFactoryMethodDiscrete;break;case xt:t=this.InterpolantFactoryMethodLinear;break;case St:t=this.InterpolantFactoryMethodSmooth;break;case Ct:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return F(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bt;case this.InterpolantFactoryMethodLinear:return xt;case this.InterpolantFactoryMethodSmooth:return St;case this.InterpolantFactoryMethodBezier:return Ct}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(I(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(I(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){I(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){I(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){I(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===St,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};_u.prototype.ValueTypeName=``,_u.prototype.TimeBufferType=Float32Array,_u.prototype.ValueBufferType=Float32Array,_u.prototype.DefaultInterpolation=xt;var r=class extends _u{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=bt,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var yu=class extends _u{constructor(e,t,n,r){super(e,t,n,r)}};yu.prototype.ValueTypeName=`color`;var bu=class extends _u{constructor(e,t,n,r){super(e,t,n,r)}};bu.prototype.ValueTypeName=`number`;var xu=class extends fu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)er.slerpFlat(i,0,a,c-o,a,c,s);return i}},Su=class extends _u{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xu(this.times,this.values,this.getValueSize(),e)}};Su.prototype.ValueTypeName=`quaternion`,Su.prototype.InterpolantFactoryMethodSmooth=void 0;var Cu=class extends _u{constructor(e,t,n){super(e,t,n)}};Cu.prototype.ValueTypeName=`string`,Cu.prototype.ValueBufferType=Array,Cu.prototype.DefaultInterpolation=bt,Cu.prototype.InterpolantFactoryMethodLinear=void 0,Cu.prototype.InterpolantFactoryMethodSmooth=void 0;var wu=class extends _u{constructor(e,t,n,r){super(e,t,n,r)}};wu.prototype.ValueTypeName=`vector`;var Tu=new z,Eu=new er,ed=new z,td=class extends xi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new V,this.projectionMatrix=new V,this.projectionMatrixInverse=new V,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tu,Eu,ed),ed.x===1&&ed.y===1&&ed.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tu,Eu,ed.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Tu,Eu,ed),ed.x===1&&ed.y===1&&ed.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tu,Eu,ed.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},nd=new z,rd=new R,id=new R,ad=class extends td{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bn*2*Math.atan(Math.tan(yn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){nd.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(nd.x,nd.y).multiplyScalar(-e/nd.z),nd.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(nd.x,nd.y).multiplyScalar(-e/nd.z)}getViewSize(e,t){return this.getViewBounds(e,rd,id),t.subVectors(id,rd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},od=class extends td{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sd=class extends es{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},cd=-90,ld=1,ud=class extends xi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ad(cd,ld,e,t);r.layers=this.layers,this.add(r);let i=new ad(cd,ld,e,t);i.layers=this.layers,this.add(i);let a=new ad(cd,ld,e,t);a.layers=this.layers,this.add(a);let o=new ad(cd,ld,e,t);o.layers=this.layers,this.add(o);let s=new ad(cd,ld,e,t);s.layers=this.layers,this.add(s);let c=new ad(cd,ld,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},dd=class extends ad{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},fd=RegExp(`[\\[\\]\\.:\\/]`,`g`),pd=`[^\\[\\]\\.:\\/]`,md=`((?:WC+[\\/:])*)`.replace(`WC`,pd),hd=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,pd),gd=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,pd),_d=RegExp(`^`+md+`([^\\[\\]:\\/]+)?`+hd+gd+`$`),vd=[`material`,`materials`,`bones`,`map`],yd=class{constructor(e,t,n){let r=n||bd.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bd=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(fd,``)}static parseTrackName(e){let t=_d.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);vd.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){F(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){I(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){I(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){I(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){I(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){I(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){I(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){I(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){I(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){I(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){I(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function xd(e,t,n,r){let i=function(e){switch(e){case C:case w:return{byteLength:1,components:1};case E:case T:case k:return{byteLength:2,components:1};case A:case te:return{byteLength:2,components:4};case ee:case D:case O:return{byteLength:4,components:1};case re:case j:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}(r);switch(n){case ie:return e*t;case le:case ue:return e*t/i.components*i.byteLength;case de:case fe:return e*t*2/i.components*i.byteLength;case ae:return e*t*3/i.components*i.byteLength;case oe:case pe:return e*t*4/i.components*i.byteLength;case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ye:case xe:return Math.max(e,16)*Math.max(t,8)/4;case ve:case be:return Math.max(e,8)*Math.max(t,8)/2;case Se:case Ce:case Te:case Ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case we:case et:case tt:case nt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case rt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case it:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case at:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ot:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case st:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ct:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case lt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case M:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ut:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case dt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ft:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case N:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case pt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case P:case mt:case ht:return Math.ceil(e/4)*Math.ceil(t/4)*16;case gt:case _t:return Math.ceil(e/4)*Math.ceil(t/4)*8;case vt:case yt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}bd.Composite=yd,bd.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},bd.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},bd.prototype.GetterByBindingType=[bd.prototype._getValue_direct,bd.prototype._getValue_array,bd.prototype._getValue_arrayElement,bd.prototype._getValue_toArray],bd.prototype.SetterByBindingTypeAndVersioning=[[bd.prototype._setValue_direct,bd.prototype._setValue_direct_setNeedsUpdate,bd.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bd.prototype._setValue_array,bd.prototype._setValue_array_setNeedsUpdate,bd.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bd.prototype._setValue_arrayElement,bd.prototype._setValue_arrayElement_setNeedsUpdate,bd.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bd.prototype._setValue_fromArray,bd.prototype._setValue_fromArray_setNeedsUpdate,bd.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`184`}})),typeof window<`u`&&(window.__THREE__?F(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`184`);function Sd(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Cd(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var U={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},W={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new z},probesMax:{value:new z},probesResolution:{value:new z}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},wd={basic:{uniforms:n([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:U.meshbasic_vert,fragmentShader:U.meshbasic_frag},lambert:{uniforms:n([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:U.meshlambert_vert,fragmentShader:U.meshlambert_frag},phong:{uniforms:n([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:U.meshphong_vert,fragmentShader:U.meshphong_frag},standard:{uniforms:n([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag},toon:{uniforms:n([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new H(0)}}]),vertexShader:U.meshtoon_vert,fragmentShader:U.meshtoon_frag},matcap:{uniforms:n([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:U.meshmatcap_vert,fragmentShader:U.meshmatcap_frag},points:{uniforms:n([W.points,W.fog]),vertexShader:U.points_vert,fragmentShader:U.points_frag},dashed:{uniforms:n([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:U.linedashed_vert,fragmentShader:U.linedashed_frag},depth:{uniforms:n([W.common,W.displacementmap]),vertexShader:U.depth_vert,fragmentShader:U.depth_frag},normal:{uniforms:n([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:U.meshnormal_vert,fragmentShader:U.meshnormal_frag},sprite:{uniforms:n([W.sprite,W.fog]),vertexShader:U.sprite_vert,fragmentShader:U.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:U.background_vert,fragmentShader:U.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:U.backgroundCube_vert,fragmentShader:U.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:U.cube_vert,fragmentShader:U.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:U.equirect_vert,fragmentShader:U.equirect_frag},distance:{uniforms:n([W.common,W.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:U.distance_vert,fragmentShader:U.distance_frag},shadow:{uniforms:n([W.lights,W.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:U.shadow_vert,fragmentShader:U.shadow_frag}};wd.physical={uniforms:n([wd.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag};var Td={r:0,b:0,g:0},Ed=new V,ef=new B;ef.set(-1,0,0,0,1,0,0,0,1);function tf(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(Td,ru(e)),n.buffers.color.setClear(Td.r,Td.g,Td.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new Cs(new xc(1,1,1),new su({name:`BackgroundCubeMaterial`,uniforms:eu(wd.backgroundCube.uniforms),vertexShader:wd.backgroundCube.vertexShader,fragmentShader:wd.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ed.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ef),l.material.toneMapped=or.getTransfer(i.colorSpace)!==an,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Cs(new Tl(2,2),new su({name:`BackgroundMaterial`,uniforms:eu(wd.background.uniforms),vertexShader:wd.background.vertexShader,fragmentShader:wd.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=or.getTransfer(i.colorSpace)!==an,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function nf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,g=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function rf(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function af(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(F(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&l===!1&&F(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function of(e){let t=this,n=null,r=0,i=!1,a=!1,o=new dc,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var sf=4,cf=[.125,.215,.35,.446,.526,.582],lf=20,uf=256,df=new od,ff=new H,pf=null,mf=0,hf=0,gf=!1,_f=new z,vf=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_f}=i;pf=this._renderer.getRenderTarget(),mf=this._renderer.getActiveCubeFace(),hf=this._renderer.getActiveMipmapLevel(),gf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(pf,mf,hf),this._renderer.xr.enabled=gf,e.scissorTest=!1,bf(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pf=this._renderer.getRenderTarget(),mf=this._renderer.getActiveCubeFace(),hf=this._renderer.getActiveMipmapLevel(),gf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:b,minFilter:b,generateMipmaps:!1,type:k,format:oe,colorSpace:nn,depthBuffer:!1},r=yf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yf(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=function(e){let t=[],n=[],r=[],i=e,a=e-sf+1+cf.length;for(let o=0;o<a;o++){let a=2**i;t.push(a);let s=1/a;o>e-sf?s=cf[o-e+sf-1]:o===0&&(s=0),n.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new es;h.setAttribute(`position`,new fo(f,3)),h.setAttribute(`uv`,new fo(p,2)),h.setAttribute(`faceIndex`,new fo(m,1)),r.push(new Cs(h,null)),i>sf&&i--}return{lodMeshes:r,sizeLods:t,sigmas:n}}(r)),this._blurMaterial=function(e,t,n){let r=new Float32Array(lf),i=new z(0,1,0);return new su({name:`SphericalGaussianBlur`,defines:{n:lf,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Cf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t),this._ggxMaterial=function(e,t,n){return new su({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:uf,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Cf(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return r}_compileMaterial(e){let t=new Cs(new es,e);this._renderer.compile(t,df)}_sceneToCubeUV(e,t,n,r,i){let a=new ad(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(ff),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Cs(new xc,new ds({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(ff),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;bf(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xf());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;bf(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,df)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(0+c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-sf?n-d+sf:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,bf(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,df),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,bf(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,df)}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&I(`blur direction must be either latitudinal or longitudinal!`);let l=this._lodMeshes[r];l.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):lf;m>lf&&F(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${lf}`);let h=[],g=0;for(let e=0;e<lf;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];bf(t,3*v*(r>_-sf?r-_+sf:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,df)}};function yf(e,t,n){let r=new yr(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function bf(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function xf(){return new su({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Cf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Sf(){return new su({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Cf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var wf=class extends yr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new gc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new xc(5,5,5),i=new su({name:`CubemapFromEquirect`,uniforms:eu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Cs(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=b),new ud(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function Tf(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new vf(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new vf(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new wf(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Ef(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&mn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ep(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?mo:po)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function tp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function np(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:I(`WebGLInfo: Unknown draw mode:`,r)}}}}function rp(e,t,n){let r=new WeakMap,i=new _r;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new br(h,p,m,u);g.type=O,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new R(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ip(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ap={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function op(e,t,n,r,i){let a=new yr(t,n,{type:e,depthBuffer:r,stencilBuffer:i,depthTexture:r?new vc(t,n):void 0}),o=new yr(t,n,{type:k,depthBuffer:!1,stencilBuffer:!1}),s=new es;s.setAttribute(`position`,new ho([-1,3,0,-1,-1,0,3,-1,0],3)),s.setAttribute(`uv`,new ho([0,2,0,0,2,0],2));let c=new cu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),l=new Cs(s,c),u=new od(-1,1,1,-1,0,1),d=null,f=null,p=!1,m,h=null,g=[],_=!1;this.setSize=function(e,t){a.setSize(e,t),o.setSize(e,t);for(let n=0;n<g.length;n++){let r=g[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){g=e,_=g.length>0&&g[0].isRenderPass===!0;let t=a.width,n=a.height;for(let e=0;e<g.length;e++){let r=g[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(p||e.toneMapping===0&&g.length===0)return!1;if(h=t,t!==null){let e=t.width,n=t.height;(a.width!==e||a.height!==n)&&this.setSize(e,n)}return _===!1&&e.setRenderTarget(a),m=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return _},this.end=function(e,t){e.toneMapping=m,p=!0;let n=a,r=o;for(let i=0;i<g.length;i++){let a=g[i];if(a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1)){let e=n;n=r,r=e}}if(d!==e.outputColorSpace||f!==e.toneMapping){d=e.outputColorSpace,f=e.toneMapping,c.defines={},or.getTransfer(d)===`srgb`&&(c.defines.SRGB_TRANSFER=``);let t=ap[f];t&&(c.defines[t]=``),c.needsUpdate=!0}c.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(h),e.render(l,u),h=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),s.dispose(),c.dispose()}}var sp=new gr,cp=new vc(1,1),lp=new br,up=new e,dp=new gc,fp=[],pp=[],mp=new Float32Array(16),hp=new Float32Array(9),gp=new Float32Array(4);function _p(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=fp[i];if(a===void 0&&(a=new Float32Array(i),fp[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function vp(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function yp(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function bp(e,t){let n=pp[t];n===void 0&&(n=new Int32Array(t),pp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function xp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Sp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vp(n,t))return;e.uniform2fv(this.addr,t),yp(n,t)}}function Cp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(vp(n,t))return;e.uniform3fv(this.addr,t),yp(n,t)}}function wp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vp(n,t))return;e.uniform4fv(this.addr,t),yp(n,t)}}function Tp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vp(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),yp(n,t)}else{if(vp(n,r))return;gp.set(r),e.uniformMatrix2fv(this.addr,!1,gp),yp(n,r)}}function Ep(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vp(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),yp(n,t)}else{if(vp(n,r))return;hp.set(r),e.uniformMatrix3fv(this.addr,!1,hp),yp(n,r)}}function em(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vp(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),yp(n,t)}else{if(vp(n,r))return;mp.set(r),e.uniformMatrix4fv(this.addr,!1,mp),yp(n,r)}}function tm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function nm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vp(n,t))return;e.uniform2iv(this.addr,t),yp(n,t)}}function rm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vp(n,t))return;e.uniform3iv(this.addr,t),yp(n,t)}}function im(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vp(n,t))return;e.uniform4iv(this.addr,t),yp(n,t)}}function am(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function om(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vp(n,t))return;e.uniform2uiv(this.addr,t),yp(n,t)}}function sm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vp(n,t))return;e.uniform3uiv(this.addr,t),yp(n,t)}}function cm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vp(n,t))return;e.uniform4uiv(this.addr,t),yp(n,t)}}function lm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(cp.compareFunction=n.isReversedDepthBuffer()?518:515,a=cp):a=sp,n.setTexture2D(t||a,i)}function um(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||up,i)}function dm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||dp,i)}function fm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||lp,i)}function pm(e,t){e.uniform1fv(this.addr,t)}function mm(e,t){let n=_p(t,this.size,2);e.uniform2fv(this.addr,n)}function hm(e,t){let n=_p(t,this.size,3);e.uniform3fv(this.addr,n)}function gm(e,t){let n=_p(t,this.size,4);e.uniform4fv(this.addr,n)}function _m(e,t){let n=_p(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function vm(e,t){let n=_p(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ym(e,t){let n=_p(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function bm(e,t){e.uniform1iv(this.addr,t)}function xm(e,t){e.uniform2iv(this.addr,t)}function Sm(e,t){e.uniform3iv(this.addr,t)}function Cm(e,t){e.uniform4iv(this.addr,t)}function wm(e,t){e.uniform1uiv(this.addr,t)}function Tm(e,t){e.uniform2uiv(this.addr,t)}function Em(e,t){e.uniform3uiv(this.addr,t)}function eh(e,t){e.uniform4uiv(this.addr,t)}function th(e,t,n){let r=this.cache,i=t.length,a=bp(n,i),o;vp(r,a)||(e.uniform1iv(this.addr,a),yp(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?cp:sp;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function nh(e,t,n){let r=this.cache,i=t.length,a=bp(n,i);vp(r,a)||(e.uniform1iv(this.addr,a),yp(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||up,a[e])}function rh(e,t,n){let r=this.cache,i=t.length,a=bp(n,i);vp(r,a)||(e.uniform1iv(this.addr,a),yp(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||dp,a[e])}function ih(e,t,n){let r=this.cache,i=t.length,a=bp(n,i);vp(r,a)||(e.uniform1iv(this.addr,a),yp(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||lp,a[e])}var ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return xp;case 35664:return Sp;case 35665:return Cp;case 35666:return wp;case 35674:return Tp;case 35675:return Ep;case 35676:return em;case 5124:case 35670:return tm;case 35667:case 35671:return nm;case 35668:case 35672:return rm;case 35669:case 35673:return im;case 5125:return am;case 36294:return om;case 36295:return sm;case 36296:return cm;case 35678:case 36198:case 36298:case 36306:case 35682:return lm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return dm;case 36289:case 36303:case 36311:case 36292:return fm}}(t.type)}},oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return pm;case 35664:return mm;case 35665:return hm;case 35666:return gm;case 35674:return _m;case 35675:return vm;case 35676:return ym;case 5124:case 35670:return bm;case 35667:case 35671:return xm;case 35668:case 35672:return Sm;case 35669:case 35673:return Cm;case 5125:return wm;case 36294:return Tm;case 36295:return Em;case 36296:return eh;case 35678:case 36198:case 36298:case 36306:case 35682:return th;case 35679:case 36299:case 36307:return nh;case 35680:case 36300:case 36308:case 36293:return rh;case 36289:case 36303:case 36311:case 36292:return ih}}(t.type)}},sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ch=/(\w+)(\])?(\[|\.)?/g;function lh(e,t){e.seq.push(t),e.map[t.id]=t}function uh(e,t,n){let r=e.name,i=r.length;for(ch.lastIndex=0;;){let a=ch.exec(r),o=ch.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){lh(n,l===void 0?new ah(s,e,t):new oh(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new sh(s),lh(n,e)),n=e}}}var dh=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);uh(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function fh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ph=37297,mh=0,hh=new B;function gh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var _h={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},vh=new z;function yh(e){return e!==``}function bh(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sh=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(e){return e.replace(Sh,Th)}var wh=new Map;function Th(e,t){let n=U[t];if(n===void 0){let e=wh.get(t);if(e!==void 0)n=U[e],F(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return Ch(n)}var Eh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eg(e){return e.replace(Eh,tg)}function tg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ng(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var rg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ig={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`},ag={302:`ENVMAP_MODE_REFRACTION`},og={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function sg(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return rg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMap===!1?`ENVMAP_TYPE_CUBE`:ig[n.envMapMode]||`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ag[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:og[n.combine]||`ENVMAP_BLENDING_NONE`,f=function(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}(n),p=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(yh).join(`
`),m=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(yh).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(yh).join(`
`)).length>0&&(_+=`
`)):(g=[ng(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(yh).join(`
`),_=[ng(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:U.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=_h[t];return n===void 0?(F(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,U.colorspace_pars_fragment,function(e,t){let n=function(e){or._getMatrix(hh,or.workingColorSpace,e);let t=`mat3( ${hh.elements.map(e=>e.toFixed(4))} )`;switch(or.getTransfer(e)){case rn:return[t,`LinearTransferOETF`];case an:return[t,`sRGBTransferOETF`];default:return F(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(or.getLuminanceCoefficients(vh),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${vh.x.toFixed(4)}, ${vh.y.toFixed(4)}, ${vh.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(yh).join(`
`)),o=Ch(o),o=bh(o,n),o=xh(o,n),s=Ch(s),s=bh(s,n),s=xh(s,n),o=eg(o),s=eg(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=fh(i,i.VERTEX_SHADER,y),S=fh(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=gh(i,x,`vertex`),n=gh(i,S,`fragment`);I(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):F(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new dh(i,h),T=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,ph)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=mh++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var cg=0,lg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ug(e),t.set(e,n)),n}},ug=class{constructor(e){this.id=cg++,this.code=e,this.usedTimes=0}};function dg(e,t,n,r,i,a){let o=new ai,s=new lg,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,h,g){var _;let v=u.fog,y=h.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=S&&S.mapping===306?S.image.height:null,w=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision))!==i.precision&&F(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0,ee,O,k,A;if(y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3),w){let e=wd[w];ee=e.vertexShader,O=e.fragmentShader}else ee=i.vertexShader,O=i.fragmentShader,s.update(i),k=s.getVertexShaderID(i),A=s.getFragmentShaderID(i);let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),re=h.isInstancedMesh===!0,j=h.isBatchedMesh===!0,ie=!!i.map,ae=!!i.matcap,oe=!!S,se=!!i.aoMap,ce=!!i.lightMap,le=!!i.bumpMap,ue=!!i.normalMap,de=!!i.displacementMap,fe=!!i.emissiveMap,pe=!!i.metalnessMap,me=!!i.roughnessMap,he=i.anisotropy>0,ge=i.clearcoat>0,_e=i.dispersion>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=he&&!!i.anisotropyMap,Se=ge&&!!i.clearcoatMap,Ce=ge&&!!i.clearcoatNormalMap,we=ge&&!!i.clearcoatRoughnessMap,Te=ve&&!!i.iridescenceMap,Ee=ve&&!!i.iridescenceThicknessMap,et=ye&&!!i.sheenColorMap,tt=ye&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=be&&!!i.transmissionMap,ot=be&&!!i.thicknessMap,st=!!i.gradientMap,ct=!!i.alphaMap,lt=i.alphaTest>0,M=!!i.alphaHash,ut=!!i.extensions,dt=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft={shaderID:w,shaderType:i.type,shaderName:i.name,vertexShader:ee,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:j,batchingColor:j&&h._colorsTexture!==null,instancing:re,instancingColor:re&&h.instanceColor!==null,instancingMorph:re&&h.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:or.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ie,matcap:ae,envMap:oe,envMapMode:oe&&S.mapping,envMapCubeUVHeight:C,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:de,emissiveMap:fe,normalMapObjectSpace:ue&&i.normalMapType===1,normalMapTangentSpace:ue&&i.normalMapType===0,packedNormalMap:ue&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:pe,roughnessMap:me,anisotropy:he,anisotropyMap:xe,clearcoat:ge,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,dispersion:_e,iridescence:ve,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ye,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:be,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ct,alphaTest:lt,alphaHash:M,combine:i.combine,mapUv:ie&&m(i.map.channel),aoMapUv:se&&m(i.aoMap.channel),lightMapUv:ce&&m(i.lightMap.channel),bumpMapUv:le&&m(i.bumpMap.channel),normalMapUv:ue&&m(i.normalMap.channel),displacementMapUv:de&&m(i.displacementMap.channel),emissiveMapUv:fe&&m(i.emissiveMap.channel),metalnessMapUv:pe&&m(i.metalnessMap.channel),roughnessMapUv:me&&m(i.roughnessMap.channel),anisotropyMapUv:xe&&m(i.anisotropyMap.channel),clearcoatMapUv:Se&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&m(i.sheenRoughnessMap.channel),specularMapUv:nt&&m(i.specularMap.channel),specularColorMapUv:rt&&m(i.specularColorMap.channel),specularIntensityMapUv:it&&m(i.specularIntensityMap.channel),transmissionMapUv:at&&m(i.transmissionMap.channel),thicknessMapUv:ot&&m(i.thicknessMap.channel),alphaMapUv:ct&&m(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ue||he),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!y.attributes.uv&&(ie||ct),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&ue===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:h.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:ie&&i.map.isVideoTexture===!0&&or.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&i.emissiveMap.isVideoTexture===!0&&or.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapCubeUVHeight),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.morphAttributeCount),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=wd[t];n=iu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new sg(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function fg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function pg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function mg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function hg(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||pg),r.length>1&&r.sort(t||mg),i.length>1&&i.sort(t||mg)}}}function gg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new hg,e.set(t,[i])):n>=r.length?(i=new hg,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function _g(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new z,color:new H};break;case`SpotLight`:n={position:new z,direction:new z,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}var vg=0;function yg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function bg(e){let t=new _g,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new z);let i=new z,a=new V,o=new V;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(yg);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=null;if(y.shadow&&y.shadow.map&&(C=y.shadow.map.texture.format===1030?y.shadow.map.texture:y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=vg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:r}}function xg(e){let t=new bg(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)},pushLightProbeGrid:function(e){i.push(e)}}}function Sg(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new xg(e),t.set(n,[a])):r>=i.length?(a=new xg(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var Cg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Tg=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Eg=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],e_=new V,t_=new z,n_=new z;function r_(e,t,n){let r=new hc,i=new R,a=new R,o=new _r,s=new lu,c=new uu,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new su({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:Cg,fragmentShader:wg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new es;m.setAttribute(`position`,new fo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Cs(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(F(`WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=v!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){F(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){F(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new yr(i.x,i.y,{format:de,type:k,minFilter:b,magFilter:b,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new vc(i.x,i.y,O),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=se,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=_,d.map.depthTexture.magFilter=_}else l.isPointLight?(d.map=new wf(i.x),d.map.depthTexture=new yc(i.x,ee)):(d.map=new yr(i.x,i.y),d.map.depthTexture=new vc(i.x,i.y,ee)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=se,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=b,d.map.depthTexture.magFilter=b):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=_,d.map.depthTexture.magFilter=_);d.camera.updateProjectionMatrix()}let g=d.map.isWebGLCubeRenderTarget?6:1;for(let t=0;t<g;t++){if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),t_.setFromMatrixPosition(l.matrixWorld),e.position.copy(t_),n_.copy(e.position),n_.add(Tg[t]),e.up.copy(Eg[t]),e.lookAt(n_),e.updateMatrixWorld(),n.makeTranslation(-t_.x,-t_.y,-t_.z),e_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(e_,e.coordinateSystem,e.reversedDepth)}else d.updateMatrices(l);r=d.getFrustum(),S(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&y(d,s),d.needsUpdate=!1}v=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function y(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new yr(i.x,i.y,{format:de,type:k})),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=x(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)S(c[e],i,a,o,s)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function i_(e,t){let n=new function(){let t=!1,n=new _r,r=null,i=new _r(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=hn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let ne=null,re={},j=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new _r().fromArray(j),oe=new _r().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),le(e.DEPTH_TEST),r.setFunc(3),me(!1),he(1),le(e.CULL_FACE),pe(0);function le(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ue(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ue(e.BLEND),p=!1);else if(p===!1&&(le(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:I(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:I(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:I(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:I(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(de[n],de[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function me(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function he(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ge(t,n,i){t?(le(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n),e.polygonOffset(n,i))):ue(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:le,disable:ue,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:pe,setMaterial:function(t,a){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let o=t.side===1;a&&(o=!o),me(o),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:me,setCullFace:he,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:ge,setScissorTest:function(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),ne!==t&&(e.activeTexture(t),ne=t)},bindTexture:function(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+O-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ne=null,re={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function a_(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new R,u=new WeakMap,d=new Set,f,p=new WeakMap,C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):un(`canvas`)}function T(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=w(n,a));let o=t?w(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),F(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&F(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.generateMipmaps}function D(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];F(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||F(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?rn:or.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,F(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=e.target;t.removeEventListener(`dispose`,te),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&re(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(t),t.isVideoTexture&&u.delete(t),t.isHTMLTexture&&d.delete(t)}function ne(t){let n=t.target;n.removeEventListener(`dispose`,ne),function(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}(n)}function re(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let j=0;function ie(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)F(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)F(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let ae={[m]:e.REPEAT,[h]:e.CLAMP_TO_EDGE,[g]:e.MIRRORED_REPEAT},oe={[_]:e.NEAREST,[v]:e.NEAREST_MIPMAP_NEAREST,[y]:e.NEAREST_MIPMAP_LINEAR,[b]:e.LINEAR,[x]:e.LINEAR_MIPMAP_NEAREST,[S]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function le(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&F(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ue(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&re(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ue(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=or.getPrimaries(or.workingColorSpace),r=o.colorSpace===``?null:or.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=T(o.image,!1,i.maxTextureSize);t=xe(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=O(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);le(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=f.__version===void 0||l===!0,y=u.dataReady,b=A(o,t);if(o.isDepthTexture)m=k(o.format===ce,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,b,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=de(n.start,r.width,4),c=de(t.start,r.width,4);n.start<=i+1&&a===c&&de(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(y){if(o.layerUpdates.size>0){let t=xd(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data)}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,b,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,m,t.width,t.height,t.depth),y){if(o.layerUpdates.size>0){let i=xd(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,b,m,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}let r=e.RGBA,i=e.RGBA,a=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,r,i,a,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Se(g[0]);n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(v){let r=Se(t);n.texStorage2D(e.TEXTURE_2D,b,m,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);E(o)&&D(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=O(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ye(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=O(o.internalFormat,c,l,o.normalized,o.colorSpace);be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,l.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,te)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),le(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else ie(i.depthTexture,0);let u=l.__webglTexture,d=ye(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`Unknown depthTexture format`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[],ve=[];function ye(e){return Math.min(i.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(or.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&F(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):I(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=j;return e>=i.maxTextures&&F(`WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),j+=1,e},this.resetTextureUnits=function(){j=0},this.getTextureUnits=function(){return j},this.setTextureUnits=function(e){j=e},this.setTexture2D=ie,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,o){let s=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ue(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=or.getPrimaries(or.workingColorSpace),r=o.colorSpace===``?null:or.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=T(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=xe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=O(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=A(o,h),C;if(le(e.TEXTURE_CUBE_MAP,o),f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}E(o)&&D(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ne);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&be(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),me(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),le(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);E(i)&&D(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),le(c,a),pe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),E(a)&&D(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),le(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);E(i)&&D(r),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(E(a)){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),D(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(_e.length=0,ve.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(_e.push(l),ve.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ve)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=be,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function o_(e,t){return{convert:function(n,r=``){let i,a=or.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var s_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,l_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new su({vertexShader:s_,fragmentShader:c_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Cs(new Tl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},u_=class extends gn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new l_,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new R,w=null,T=new ad;T.viewport=new _r;let E=new ad;E.viewport=new _r;let D=[T,E],O=new dd,k=null,A=null;function te(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,j);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:`sessionend`})}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new wi,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new wi,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new wi,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,j),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ce:se,a=_.stencil?ne:ee);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new yr(d.textureWidth,d.textureHeight,{format:oe,type:C,depthTexture:new vc(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new yr(f.framebufferWidth,f.framebufferHeight,{format:oe,type:C,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),de.setContext(r),de.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function j(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let ie=new z,ae=new z;function le(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;le(O,i);for(let e=0;e<a.length;e++)le(a[e],i);a.length===2?function(e,t,n){ie.setFromMatrixPosition(t.matrixWorld),ae.setFromMatrixPosition(n.matrixWorld);let r=ie.distanceTo(ae),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}(O,T,E):O.projectionMatrix.copy(T.projectionMatrix),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=bn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ue=null,de=new Sd;de.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new ad,o.layers.enable(n),o.viewport=new _r,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new bc,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ue&&ue(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ue=e},this.dispose=function(){}}},d_=new V,f_=new B;f_.set(-1,0,0,0,1,0,0,0,1);function p_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(d_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(f_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ru(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function m_(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function l(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?F(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):F(`WebGLRenderer: Unsupported uniform value type.`,e),t}function u(t){let n=t.target;n.removeEventListener(`dispose`,u);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(n,d){let f=i[n.id];f===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=l(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),f=function(t){let n=function(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return I(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}(n),i[n.id]=f,n.addEventListener(`dispose`,u));let p=d.program;r.updateUBOMapping(n,p);let m=t.render.frame;a[n.id]!==m&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(c(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=l(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):ArrayBuffer.isView(o)?i.__data.set(new o.constructor(o.buffer,o.byteOffset,i.__data.length)):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=m)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var h_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),g_=null,__=class{constructor(e={}){let{canvas:t=function(){let e=un(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=C}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,g=new Set([pe,fe,ue]),_=new Set([C,ee,E,ne,A,te]),v=new Uint32Array(4),y=new Int32Array(4),x=new z,w=null,T=null,D=[],O=[],re=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,ie=!1,ae=null;this._outputColorSpace=tn;let oe=0,se=0,ce=null,le=-1,me=null,he=new _r,ge=new _r,_e=null,ve=new H(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new _r(0,0,be,xe),Ee=new _r(0,0,be,xe),et=!1,tt=new hc,nt=!1,rt=!1,it=new V,at=new z,ot=new _r,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return ce===null?Se:1}let M=n;function ut(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r184`),t.addEventListener(`webglcontextlost`,dn,!1),t.addEventListener(`webglcontextrestored`,pn,!1),t.addEventListener(`webglcontextcreationerror`,mn,!1),M===null){let t=`webgl2`;if((M=ut(t,e))===null)throw ut(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw I(`WebGLRenderer: `+e.message),e}let dt,ft,N,pt,P,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,nn,rn,an,on;function sn(){dt=new Ef(M),dt.init(),rn=new o_(M,dt),ft=new af(M,dt,e,rn),N=new i_(M,dt),ft.reversedDepthBuffer&&d&&N.buffers.depth.setReversed(!0),pt=new np(M),P=new fg,mt=new a_(M,dt,N,P,ft,rn,pt),ht=new Tf(j),gt=new Cd(M),an=new nf(M,gt),_t=new ep(M,gt,pt,an),vt=new ip(M,_t,gt,an,pt),Et=new rp(M,ft,mt),Ct=new of(P),yt=new dg(j,ht,dt,ft,an,Ct),bt=new p_(j,P),xt=new gg,St=new Sg(dt),Tt=new tf(j,ht,N,vt,p,s),wt=new r_(j,vt,ft),on=new m_(M,pt,ft,N),en=new rf(M,dt,pt),nn=new tp(M,dt,pt),pt.programs=yt.programs,j.capabilities=ft,j.extensions=dt,j.properties=P,j.renderLists=xt,j.shadowMap=wt,j.state=N,j.info=pt}sn(),m!==1009&&(re=new op(m,t.width,t.height,r,i));let cn=new u_(j,M);function dn(e){e.preventDefault(),fn(`WebGLRenderer: Context Lost.`),ie=!0}function pn(){fn(`WebGLRenderer: Context Restored.`),ie=!1;let e=pt.autoReset,t=wt.enabled,n=wt.autoUpdate,r=wt.needsUpdate,i=wt.type;sn(),pt.autoReset=e,wt.enabled=t,wt.autoUpdate=n,wt.needsUpdate=r,wt.type=i}function mn(e){I(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function hn(e){let t=e.target;t.removeEventListener(`dispose`,hn),function(e){(function(e){let t=P.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial&&yt.releaseShaderCache(e))})(e),P.remove(e)}(t)}function gn(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,n),e.side=0,e.needsUpdate=!0,Tn(e,t,n),e.side=2):Tn(e,t,n)}this.xr=cn,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){cn.isPresenting?F(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),re!==null&&re.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)I(`THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){F(`THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}re.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),N.viewport(he.copy(Te).multiplyScalar(Se).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),N.scissor(ge.copy(Ee).multiplyScalar(Se).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){N.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=g.has(t)}if(e){let e=ce.texture.type,t=_.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(v[0]=i,v[1]=a,v[2]=o,v[3]=r,M.clearBufferuiv(M.COLOR,0,v)):(y[0]=i,y[1]=a,y[2]=o,y[3]=r,M.clearBufferiv(M.COLOR,0,y))}else r|=M.COLOR_BUFFER_BIT}t&&(r|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&M.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ae=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),Tt.dispose(),xt.dispose(),St.dispose(),P.dispose(),ht.dispose(),vt.dispose(),an.dispose(),on.dispose(),yt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,vn),cn.removeEventListener(`sessionend`,yn),bn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=st),mt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ce===null?j.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:or.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ht.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,g=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(g=j.toneMapping);let _=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,v=_===void 0?0:_.length,y=P.get(r),S=T.state.lights;if(nt===!0&&(rt===!0||e!==me)){let t=e===me&&r.id===le;Ct.setState(r,e,t)}let C=!1;r.version===y.__version?y.needsLights&&y.lightsStateVersion!==S.state.version?C=!0:y.outputColorSpace===s?i.isBatchedMesh&&y.batching===!1||!i.isBatchedMesh&&y.batching===!0||i.isBatchedMesh&&y.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&y.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&y.instancing===!1||!i.isInstancedMesh&&y.instancing===!0||i.isSkinnedMesh&&y.skinning===!1||!i.isSkinnedMesh&&y.skinning===!0||i.isInstancedMesh&&y.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&y.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&y.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&y.instancingMorph===!1&&i.morphTexture!==null?C=!0:y.envMap===l?r.fog===!0&&y.fog!==a||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==Ct.numPlanes||y.numIntersection!==Ct.numIntersection)?C=!0:y.vertexAlphas===u&&y.vertexTangents===d&&y.morphTargets===f&&y.morphNormals===p&&y.morphColors===m&&y.toneMapping===g&&y.morphTargetsCount===v?!!y.lightProbeGrid!=T.state.lightProbeGridArray.length>0&&(C=!0):C=!0:C=!0:C=!0:(C=!0,y.__version=r.version);let w=y.currentProgram;C===!0&&(w=Tn(r,t,i),ae&&r.isNodeMaterial&&ae.onUpdateProgram(r,w,y));let E=!1,D=!1,ee=!1,O=w.getUniforms(),A=y.uniforms;if(N.useProgram(w.program)&&(ee=D=E=!0),r.id!==le&&(le=r.id,D=!0),y.needsLights){let e=function(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];x.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(x))return n}return null}(T.state.lightProbeGridArray,i);y.lightProbeGrid!==e&&(y.lightProbeGrid=e,D=!0)}if(E||me!==e){N.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(M,`projectionMatrix`,e.projectionMatrix),O.setValue(M,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(M,at.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&O.setValue(M,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(M,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,ee=D=!0)}if(y.needsLights&&(S.state.directionalShadowMap.length>0&&O.setValue(M,`directionalShadowMap`,S.state.directionalShadowMap,mt),S.state.spotShadowMap.length>0&&O.setValue(M,`spotShadowMap`,S.state.spotShadowMap,mt),S.state.pointShadowMap.length>0&&O.setValue(M,`pointShadowMap`,S.state.pointShadowMap,mt)),i.isSkinnedMesh){O.setOptional(M,i,`bindMatrix`),O.setOptional(M,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(M,`boneTexture`,e.boneTexture,mt))}i.isBatchedMesh&&(O.setOptional(M,i,`batchingTexture`),O.setValue(M,`batchingTexture`,i._matricesTexture,mt),O.setOptional(M,i,`batchingIdTexture`),O.setValue(M,`batchingIdTexture`,i._indirectTexture,mt),O.setOptional(M,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(M,`batchingColorTexture`,i._colorsTexture,mt));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&Et.update(i,n,w),(D||y.receiveShadow!==i.receiveShadow)&&(y.receiveShadow=i.receiveShadow,O.setValue(M,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(g_===null&&(g_=new Ts(h_,16,16,de,k),g_.name=`DFG_LUT`,g_.minFilter=b,g_.magFilter=b,g_.wrapS=h,g_.wrapT=h,g_.generateMipmaps=!1,g_.needsUpdate=!0),g_)),D){if(O.setValue(M,`toneMappingExposure`,j.toneMappingExposure),y.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,ee),a&&r.fog===!0&&bt.refreshFogUniforms(A,a),bt.refreshMaterialUniforms(A,r,Se,xe,T.state.transmissionRenderTarget[e.id]),y.needsLights&&y.lightProbeGrid){let e=y.lightProbeGrid;A.probesSH.value=e.texture,A.probesMin.value.copy(e.boundingBox.min),A.probesMax.value.copy(e.boundingBox.max),A.probesResolution.value.copy(e.resolution)}dh.upload(M,En(y),A,mt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(dh.upload(M,En(y),A,mt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(M,`center`,i.center),O.setValue(M,`modelViewMatrix`,i.modelViewMatrix),O.setValue(M,`normalMatrix`,i.normalMatrix),O.setValue(M,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,w),on.bind(n,w)}}return w}(e,t,n,r,i);N.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=_t.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;an.setup(i,r,s,n,c);let g,_=en;if(c!==null&&(g=gt.get(c),(_=nn).setIndex(g)),i.isMesh)r.wireframe===!0?(N.setLineWidth(r.wireframeLinewidth*lt()),_.setMode(M.LINES)):_.setMode(M.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),N.setLineWidth(e*lt()),i.isLineSegments?_.setMode(M.LINES):i.isLineLoop?_.setMode(M.LINE_LOOP):_.setMode(M.LINE_STRIP)}else i.isPoints?_.setMode(M.POINTS):i.isSprite&&_.setMode(M.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))_.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?gt.get(c).bytesPerElement:1,o=P.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(M,`_gl_DrawID`,r),_.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)_.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(f,m,t)}else _.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),T=St.get(n),T.init(t),O.push(T),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),T.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];gn(a,n,e),r.add(a)}else gn(t,n,e),r.add(t)}}),T=O.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){P.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _n=null;function vn(){bn.stop()}function yn(){bn.start()}let bn=new Sd;function xn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)T.pushLightProbeGrid(e);else if(e.isLight)T.pushLight(e),e.castShadow&&T.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||tt.intersectsSprite(e)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let t=vt.update(e),i=e.material;i.visible&&w.push(e,t,i,n,ot.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||tt.intersectsObject(e))){let t=vt.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),ot.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&w.push(e,t,s,n,ot.z,o)}}else i.visible&&w.push(e,t,i,n,ot.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xn(i[e],t,n,r)}function L(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;T.setupLightsView(n),nt===!0&&Ct.setGlobalState(j.clippingPlanes,n),r&&N.viewport(he.copy(r)),i.length>0&&Cn(i,t,n),a.length>0&&Cn(a,t,n),o.length>0&&Cn(o,t,n),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);T.state.transmissionRenderTarget[r.id]=new yr(1,1,{generateMipmaps:!0,type:e?k:C,minFilter:S,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:or.workingColorSpace})}let a=T.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),l=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(ve),(ye=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),ct&&Tt.render(n);let u=j.toneMapping;j.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),T.setupLightsView(r),nt===!0&&Ct.setGlobalState(j.clippingPlanes,r),Cn(e,n,r),mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a))}j.setRenderTarget(s,c,l),j.setClearColor(ve,ye),d!==void 0&&(r.viewport=d),j.toneMapping=u}function Cn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wn(o,t,n,s,l,c)}}function wn(e,t,n,r,i,a){e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function Tn(e,t,n){t.isScene!==!0&&(t=st);let r=P.get(e),i=T.state.lights,a=T.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,T.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,hn),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return R(e,s),d}else s.uniforms=yt.getUniforms(e),ae!==null&&e.isNodeMaterial&&ae.build(e,n,s),e.onBeforeCompile(s,j),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ct.uniform),R(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=T.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function En(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=dh.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function R(e,t){let n=P.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}bn.setAnimationLoop(function(e){_n&&_n(e)}),typeof self<`u`&&bn.setContext(self),this.setAnimationLoop=function(e){_n=e,cn.setAnimationLoop(e),e===null?bn.stop():bn.start()},cn.addEventListener(`sessionstart`,vn),cn.addEventListener(`sessionend`,yn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){I(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ie===!0)return;ae!==null&&ae.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=re!==null&&(ce===null||n)&&re.begin(j,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(re===null||re.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,ce),T=St.get(e,O.length),T.init(t),T.state.textureUnits=mt.getTextureUnits(),O.push(T),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),tt.setFromProjectionMatrix(it,ln,t.reversedDepth),rt=this.localClippingEnabled,nt=Ct.init(this.clippingPlanes,rt),w=xt.get(e,D.length),w.init(),D.push(w),cn.enabled===!0&&cn.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&xn(e,t,-1/0,j.sortObjects)}xn(e,t,0,j.sortObjects),w.finish(),j.sortObjects===!0&&w.sort(Ce,we),(ct=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&Tt.addToRenderList(w,e),this.info.render.frame++,nt===!0&&Ct.beginShadows();let i=T.state.shadowsArray;if(wt.render(i,e,t),nt===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset(),(r&&re.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(T.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);ct&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];L(w,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),ct&&Tt.render(e),L(w,e,t)}ce!==null&&se===0&&(mt.updateMultisampleRenderTarget(ce),mt.updateRenderTargetMipmap(ce)),r&&re.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),an.resetDefaultState(),le=-1,me=null,O.pop(),O.length>0?(T=O[O.length-1],mt.setTextureUnits(T.state.textureUnits),nt===!0&&Ct.setGlobalState(j.clippingPlanes,T.state.camera)):T=null,D.pop(),w=D.length>0?D[D.length-1]:null,ae!==null&&ae.renderEnd()},this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=P.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),P.get(e.texture).__webglTexture=t,P.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=P.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let er=M.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=P.get(e);if(o.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(M.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,N.viewport(he),N.scissor(ge),N.setScissorTest(_e),le=-1;return}if(o.__webglFramebuffer===void 0)mt.setupRenderTarget(e);else if(o.__hasExternalTextures)mt.rebindTextures(e,P.get(e.texture).__webglTexture,P.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&P.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);mt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=P.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&mt.useMultisampledRTT(e)===!1?P.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).floor(),ge.copy(Ee).multiplyScalar(Se).floor(),_e=et;if(n!==0&&(r=er),N.bindFramebuffer(M.FRAMEBUFFER,r)&&N.drawBuffers(e,r),N.viewport(he),N.scissor(ge),N.setScissorTest(_e),i){let r=P.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=P.get(e.textures[r]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=P.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,t.__webglTexture,n)}le=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=P.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){N.bindFramebuffer(M.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s),!ft.textureFormatReadable(c)){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!ft.textureTypeReadable(l)){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&M.readPixels(t,n,r,i,rn.convert(c),rn.convert(l),a)}finally{let e=ce===null?null:P.get(ce).__webglFramebuffer;N.bindFramebuffer(M.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=P.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){N.bindFramebuffer(M.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s),!ft.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!ft.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,d),M.bufferData(M.PIXEL_PACK_BUFFER,a.byteLength,M.STREAM_READ),M.readPixels(t,n,r,i,rn.convert(l),rn.convert(u),0);let f=ce===null?null:P.get(ce).__webglFramebuffer;N.bindFramebuffer(M.FRAMEBUFFER,f);let p=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(M,p,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,d),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,a),M.deleteBuffer(d),M.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;mt.setTexture2D(e,0),M.copyTexSubImage2D(M.TEXTURE_2D,n,0,0,o,s,i,a),N.unbindTexture()};let tr=M.createFramebuffer(),nr=M.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rn.convert(t.format),_=rn.convert(t.type),v;t.isData3DTexture?(mt.setTexture3D(t,0),v=M.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(mt.setTexture2DArray(t,0),v=M.TEXTURE_2D_ARRAY):(mt.setTexture2D(t,0),v=M.TEXTURE_2D),N.activeTexture(M.TEXTURE0),N.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(M.UNPACK_ALIGNMENT,t.unpackAlignment);let y=N.getParameter(M.UNPACK_ROW_LENGTH),b=N.getParameter(M.UNPACK_IMAGE_HEIGHT),x=N.getParameter(M.UNPACK_SKIP_PIXELS),S=N.getParameter(M.UNPACK_SKIP_ROWS),C=N.getParameter(M.UNPACK_SKIP_IMAGES);N.pixelStorei(M.UNPACK_ROW_LENGTH,h.width),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,h.height),N.pixelStorei(M.UNPACK_SKIP_PIXELS,l),N.pixelStorei(M.UNPACK_SKIP_ROWS,u),N.pixelStorei(M.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=P.get(e),r=P.get(t),h=P.get(n.__renderTarget),g=P.get(r.__renderTarget);N.bindFramebuffer(M.READ_FRAMEBUFFER,h.__webglFramebuffer),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,P.get(e).__webglTexture,i,d+n),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,P.get(t).__webglTexture,a,m+n)),M.blitFramebuffer(l,u,o,s,f,p,o,s,M.DEPTH_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||P.has(e)){let n=P.get(e),r=P.get(t);N.bindFramebuffer(M.READ_FRAMEBUFFER,tr),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,nr);for(let e=0;e<c;e++)w?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,n.__webglTexture,i),T?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,r.__webglTexture,a),i===0?T?M.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):M.copyTexSubImage2D(v,a,f,p,l,u,o,s):M.blitFramebuffer(l,u,o,s,f,p,o,s,M.COLOR_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?M.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h);N.pixelStorei(M.UNPACK_ROW_LENGTH,y),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,b),N.pixelStorei(M.UNPACK_SKIP_PIXELS,x),N.pixelStorei(M.UNPACK_SKIP_ROWS,S),N.pixelStorei(M.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&M.generateMipmap(v),N.unbindTexture()},this.initRenderTarget=function(e){P.get(e).__webglFramebuffer===void 0&&mt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?mt.setTextureCube(e,0):e.isData3DTexture?mt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?mt.setTexture2DArray(e,0):mt.setTexture2D(e,0),N.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,N.reset(),an.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=or._getDrawingBufferColorSpace(e),t.unpackColorSpace=or._getUnpackColorSpace()}},v_=32e3,y_=Math.PI*2,b_=e=>440*2**((e-69)/12),x_=e=>Math.max(-1,Math.min(1,e));function S_(e){let t=e>>>0||1;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/0x80000000-1}function C_(e,t){let n=new Float32Array(Math.round(e*v_));for(let e=0;e<n.length;e++)n[e]=t(e/v_,e);let r=Math.min(n.length,256);for(let e=0;e<r;e++)n[n.length-1-e]*=e/r;return n}function w_(){let e=0;return(t,n)=>e+=(1-Math.exp(-y_*n/v_))*(t-e)}function T_(e,t){let n=0,r=0;return(i,a)=>{let o=2*Math.sin(Math.PI*(a??e)/v_);n+=o*r;let s=i-n-r/t;return r+=o*s}}function E_(e,t){let n=0;for(let t of e)n=Math.max(n,Math.abs(t));if(n>0)for(let r=0;r<e.length;r++)e[r]*=t/n;return e}function e1(e,t){let n=2*e-1;if(e<t){let r=e/t;n-=r+r-r*r-1}else if(e>1-t){let r=(e-1)/t;n-=r*r+r+r+1}return n}function t1(e,t,n,r){let i=S_(t),a=T_(2300,1.1),o=T_(4300,1.4);return E_(C_(e,e=>{let t=i();return(a(t)+o(t)*.7)*Math.exp(-e*r)+Math.sin(y_*n*e)*Math.exp(-e*r*.8)*.6}),.8)}function n1(e,t,n){let r=S_(t),i=w_(),a=[5230,6890,8170,9640];return E_(C_(e,e=>{let t=r();return((t-i(t,5200))*.8+a.reduce((t,n,r)=>t+Math.sin(y_*n*e+r)*.16,0))*Math.exp(-e*n)}),.6)}function r1(e,t,n,r,i){let a=S_(r),o=T_(t[0],7),s=T_(t[1],9),c=T_(2700,6),l=[0,.2,.5,.7,.9],u=[1,1.05,.93,1.13,.86];return E_(C_(e,d=>{let f=Math.min(1,d/(e*.5)),p=r*(1+.16*Math.sin(Math.min(1,d/e)*Math.PI)),m=0;for(let e=0;e<5;e++)l[e]=(l[e]+p*u[e]/v_)%1,m+=e1(l[e],p*u[e]/v_);return m=m*.3+a()*(.12+i*Math.exp(-d*45)),(o(m,t[0]+(n[0]-t[0])*f)+s(m,t[1]+(n[1]-t[1])*f)*.7+c(m)*.25)*Math.min(1,d*60)*Math.min(1,(e-d)*14)}),.75)}var i1={dut:()=>[{data:function(){let e=S_(7),t=w_(),n=0;return E_(C_(.46,r=>(n+=(66+62*(1-Math.exp(-r*17)))/v_,Math.tanh(1.7*(Math.sin(y_*n)+.22*Math.sin(y_*n*2))*Math.exp(-r*7.5))+t(e(),900)*Math.exp(-r*90)*1.4)),.95)}(),root:0}],tung:()=>[{data:function(){let e=S_(9);return E_(C_(.3,t=>{let n=236*(1+.05*Math.exp(-t*45));return(Math.sin(y_*n*t)+.5*Math.sin(y_*n*1.59*t)*Math.exp(-t*10)+.28*Math.sin(y_*n*2.14*t)*Math.exp(-t*18))*Math.exp(-t*15)+e()*Math.exp(-t*260)*.5}),.8)}(),root:0}],tak:()=>[{data:t1(.13,11,640,42),root:0}],ket:()=>[{data:t1(.07,13,900,85),root:0}],kick:()=>{let e=0;return[{data:E_(C_(.3,t=>(e+=(47+130*Math.exp(-t*32))/v_,Math.tanh(1.8*Math.sin(y_*e)*Math.exp(-t*9))+Math.exp(-t*500)*.4)),.95),root:0}]},clap:()=>[{data:function(){let e=S_(21),t=T_(1500,1.3);return E_(C_(.24,n=>{let r=Math.exp(n<.03?-(n*100%1)*5:-(n-.03)*21);return t(e())*r}),.8)}(),root:0}],kecrek:()=>[{data:n1(.14,17,30),root:0}],hat:()=>[{data:n1(.26,19,12),root:0}],bass:()=>[33,40].map(e=>({data:function(e){let t=b_(e),n=w_(),r=w_(),i=0;return E_(C_(.9,e=>{i=(i+t/v_)%1;let a=e1(i,t/v_)*.7+Math.sin(y_*i)*.9,o=190+1700*Math.exp(-e*15);return Math.tanh(1.5*r(n(a,o),o*1.6))*Math.exp(-e*2.6)*Math.min(1,e*400)}),.9)}(e),root:e})),organ:()=>[60,69].map(e=>({data:function(e){let t=b_(e),n=[[1,1],[2,.75],[3,.5],[4,.34],[6,.2],[8,.13]];return E_(C_(.5,e=>n.reduce((n,[r,i])=>n+i*(Math.sin(y_*t*r*e)+.6*Math.sin(y_*t*r*1.0035*e+r)),0)*Math.min(1,e*300)*Math.exp(-e*5)),.8)}(e),root:e})),suling:()=>[69,76,83].map(e=>({data:function(e){let t=b_(e),n=S_(e),r=T_(t*2,3),i=T_(t*3.1,2),a=0;return E_(C_(2,e=>{let o=Math.min(1,Math.max(0,e-.16)*5);a+=t*(1+.011*o*Math.sin(y_*5.9*e)-.02*Math.exp(-e*60))/v_;let s=n(),c=(r(s)*.5+i(s)*.35)*(.05+.5*Math.exp(-e*26));return(Math.sin(y_*a)+.26*Math.sin(y_*a*2+.4)+.12*Math.sin(y_*a*3)+c)*Math.min(1,e*55)*(1-.1*o*Math.sin(y_*5.9*e+1))}),.8)}(e),root:e})),orgen:()=>[64,73].map(e=>({data:function(e){let t=b_(e),n=w_(),r=T_(1500,1.2),i=0,a=.3;return E_(C_(2,e=>{let o=1+.009*Math.min(1,Math.max(0,e-.1)*6)*Math.sin(y_*6.3*e);i=(i+t*o/v_)%1,a=(a+t*1.006*o/v_)%1;let s=t/v_,c=e1(i,s)-e1((i+.3)%1,s)+.7*e1(a,s);return(n(c,3400)*.7+r(c)*.5)*Math.min(1,e*120)}),.7)}(e),root:e})),mandolin:()=>[64,71,78].map(e=>({data:function(e){let t=(e,t)=>{let n=v_/e-.48,r=Math.floor(n),i=n-r,a=S_(t),o=new Float32Array(r+2),s=w_();for(let e=0;e<o.length;e++)o[e]=s(a(),5200);let c=0,l=0;return C_(.9,e=>{let t=(c+1)%o.length,n=(c+2)%o.length,r=o[t]*i+o[n]*(1-i);return o[c%o.length]=(r*.52+l*.48)*.9965,l=r,c++,r*Math.exp(-e*3.4)})},n=b_(e),r=t(n,31),i=t(n*1.004,77);return E_(C_(.9,(e,t)=>r[t]+i[t]*.8),.8)}(e),root:e})),tiup:()=>[57,65].map(e=>({data:function(e){let t=b_(e),n=w_(),r=w_(),i=[0,.3,.6],a=[1,1.005,.9955];return E_(C_(.55,e=>{let o=0;for(let n=0;n<3;n++)i[n]=(i[n]+t*a[n]*(1-.03*Math.exp(-e*40))/v_)%1,o+=e1(i[n],t/v_);let s=500+3600*Math.min(1,e*24)*Math.exp(-e*4);return Math.tanh(r(n(o,s),s))*Math.min(1,e*120)*Math.exp(-e*4.2)}),.8)}(e),root:e})),hok:()=>[{data:r1(.17,[460,850],[560,980],205,.9),root:0}],ya:()=>[{data:r1(.3,[380,1900],[800,1300],225,.1),root:0}],gong:()=>[{data:function(){let e=[[1,1],[1.52,.5],[2.03,.4],[2.71,.25],[3.9,.12]];return E_(C_(2.2,t=>e.reduce((e,[n,r],i)=>e+r*Math.sin(y_*82*n*t*(1+.003*Math.sin(y_*3*t)))*Math.exp(-t*(1.5+i*1.3)),0)*Math.min(1,t*200)),.8)}(),root:0}]},a1=Object.keys(i1),o1=e=>i1[e]().map(e=>{for(let t=0;t<e.data.length;t++)e.data[t]=x_(e.data[t]);return e}),s1={dut:{g:.6,pan:-.08},tung:{g:.44,pan:.14},tak:{g:.36,pan:.22},ket:{g:.15,pan:.22},kick:{g:.52,pan:0},clap:{g:.26,pan:-.1},kecrek:{g:.17,pan:-.4},hat:{g:.14,pan:.4},bass:{g:.42,pan:0},organ:{g:.18,pan:-.35},suling:{g:.17,pan:.12},orgen:{g:.17,pan:-.14},mandolin:{g:.34,pan:.38},tiup:{g:.22,pan:.3},hok:{g:.26,pan:-.3},ya:{g:.28,pan:.3},gong:{g:.34,pan:0}},c1={Am:{root:33,v:[60,64,69]},Dm:{root:38,v:[62,65,69]},E:{root:40,v:[59,64,68]},F:{root:41,v:[60,65,69]},G:{root:43,v:[59,62,67]},C:{root:36,v:[60,64,67]},Gm:{root:43,v:[62,67,70]},A:{root:45,v:[61,64,69]},Bb:{root:46,v:[62,65,70]}},l1=[[[0,76,3],[3,74,1],[4,72,2],[6,71,2],[8,69,4],[12,72,2],[14,71,2]],[[0,69,6],[8,64,2],[10,69,2],[12,71,2],[14,72,2]],[[0,74,3],[3,72,1],[4,74,2],[6,76,2],[8,77,4],[12,74,2],[14,72,2]],[[0,72,4],[4,71,2],[6,69,6]],[[0,69,2],[2,72,2],[4,77,4],[8,76,2],[10,74,2],[12,72,4]],[[0,71,2],[2,74,2],[4,79,4],[8,77,2],[10,76,2],[12,74,4]],[[0,76,3],[3,77,1],[4,76,2],[6,74,2],[8,72,2],[10,71,2],[12,68,4]],[[0,71,9]]],u1=[[[0,81,4],[4,79,2],[6,76,2],[8,81,4],[12,79,2],[14,76,2]],[[0,74,2],[2,76,2],[4,79,6],[12,71,2],[14,74,2]],[[0,72,2],[2,74,2],[4,77,4],[8,76,2],[10,74,2],[12,72,2],[14,69,2]],[[0,71,2],[2,72,1],[3,71,1],[4,68,4],[8,64,4],[12,68,2],[14,71,2]],[[0,74,3],[3,76,1],[4,77,4],[8,81,4],[12,77,2],[14,74,2]],[[0,76,3],[3,77,1],[4,76,2],[6,72,2],[8,69,6]],[[0,68,2],[2,71,2],[4,74,2],[6,77,2],[8,76,4],[12,74,2],[14,71,2]],[[0,69,9]]],d1=[[[0,69,2],[3,69,1],[6,72,2]],[[10,67,2],[12,69,3]],[[0,74,2],[3,74,1],[6,77,2]],[[10,72,2],[12,69,3]],[[0,72,2],[3,72,1],[6,69,2]],[[0,74,2],[3,74,1],[6,71,2]],[[0,68,2],[3,71,1],[6,76,2]],[[8,76,1],[10,76,1],[12,76,3]]],f1=[[[0,74,6],[6,76,2],[8,77,6],[14,76,2]],[[0,74,4],[4,70,4],[8,67,6]],[[0,73,4],[4,76,4],[8,79,4],[12,77,2],[14,76,2]],[[0,74,12]],[[0,77,6],[6,74,2],[8,70,4],[12,74,4]],[[0,76,6],[6,72,2],[8,67,4],[12,72,4]],[[0,73,3],[3,74,1],[4,73,2],[6,70,2],[8,69,8]],[[0,69,4],[8,73,4],[12,76,4]]],p1=[[[0,64,2],[3,64,1],[4,65,2],[6,64,2],[8,68,2],[10,65,2],[12,64,3]],[[0,64,2],[3,64,1],[4,65,2],[6,68,2],[8,69,2],[10,68,2],[12,65,3]],[[0,65,2],[3,65,1],[4,69,2],[6,72,2],[8,69,2],[10,65,2],[12,69,3]],[[0,64,2],[3,68,1],[4,71,2],[6,74,2],[8,72,2],[10,71,2],[12,68,3]]],m1={menu:{bpm:98,kind:`santai`,order:[0,1],parts:[{chords:[`Dm`,`Gm`,`A`,`Dm`,`Bb`,`C`,`A`,`A`],lead:f1},{chords:[`Dm`,`Dm`,`Gm`,`Gm`,`Bb`,`C`,`A`,`A`]}]},tempur:{bpm:138,kind:`tempur`,order:[0,0,1,2,0,1],parts:[{chords:[`Am`,`Am`,`Dm`,`Am`,`F`,`G`,`E`,`E`],lead:l1,riff:d1},{chords:[`Am`,`G`,`F`,`E`,`Dm`,`Am`,`E`,`Am`],lead:u1},{chords:[`Am`,`Am`,`F`,`E`],riff:[d1[0],d1[1],d1[4],d1[7]],drop:!0}]},bos:{bpm:150,kind:`bos`,order:[0,1],parts:[{chords:[`E`,`E`,`F`,`E`],riff:p1},{chords:[`Am`,`F`,`E`,`E`],riff:[[[0,69,2],[3,69,1],[4,71,2],[6,72,2],[8,76,2],[10,74,2],[12,72,3]],p1[2],p1[0],p1[3]],lead:[u1[0],u1[2],l1[6],l1[7]]}]}},h1=[`D.ktT.ktk.TkD.TD`,`D.ktT.ktkTk.DDTk`,`D.kTt.kTk.TkD.TD`,`D.ktTkt.kkT.DDTD`],g1=[`D...t.k.T...D.t.`,`D..tt.k.T.k.D.T.`],_1=[`kkTTkkDDkTkTDDDD`,`k.kTk.kTDkTDkTDD`,`DDTTkkTTDDkkTkDD`],v1={D:`dut`,T:`tung`,k:`tak`,t:`ket`},y1=e=>e.order.reduce((t,n)=>t+e.parts[n].chords.length,0);function b1(e,t,n,r=0){let i=[],a=t%y1(e),o=0;for(;a>=e.parts[e.order[o]].chords.length;)a-=e.parts[e.order[o]].chords.length,o++;let s=e.parts[e.order[o]],c=s.chords.length,l=a===c-1,u=c1[s.chords[a]],d=c1[s.chords[(a+1)%c]],f=e.kind===`santai`,p=e.kind===`bos`,m=(e,t,n,a=0,o=0,s)=>{i.push({inst:e,at:t,vel:n,midi:a?a+r:0,len:o,slide:s})},h=(e,t)=>{for(let n=0;n<16;n++){let r=v1[e[n]];r&&m(r,n,t*(n%4==0?1:.84))}};if(l&&!f?h(_1[(t>>2)%_1.length],1):h(f?g1[a&1]:h1[(a+(t>>3))%h1.length],f?.72:1),a===0&&!f&&m(`gong`,0,.8),!f||a%2)for(let e=0;e<16;e+=f?4:n>1?1:2)m(`kecrek`,e,(e%4==2?1:e%2?.45:.7)*(f?.6:1));if(!f&&n>0)for(let e of[2,6,10,14])m(`hat`,e,.8);if(!f&&!(l&&n<3))for(let e of n>2||p?[0,4,8,12]:[0,8])m(`kick`,e,1);if(!f&&n>1)for(let e of[4,12])m(`clap`,e,.9);let g=u.root,_=g+7>47?g-5:g+7,v=d.root===g?_:d.root>g?d.root-1:d.root+2;if(f)m(`bass`,0,.9,g,6),m(`bass`,8,.75,_,4),m(`bass`,12,.7,g,3);else if(p)for(let e of[0,2,3,6,8,10,11,14])m(`bass`,e,e%8==0?1:.8,e===6||e===14?g+12:g,1.6);else m(`bass`,0,1,g,2.6),m(`bass`,3,.8,g,1.6),m(`bass`,6,.9,_,1.8),m(`bass`,8,.95,g,1.8),m(`bass`,10,.8,g+12>52?g:g+12,1.6),m(`bass`,12,.9,_,1.8),m(`bass`,14,.85,v,1.8);if(f)for(let e=0;e<16;e+=2)m(`mandolin`,e,e%8?.55:.8,u.v[[0,1,2,1,0,2,1,2][e/2]]+12,4);else if(!s.drop||n>2)for(let e of[2,6,10,14])for(let t of u.v)m(`organ`,e,.85,t,1.3);if(!f&&n>1)for(let e=0;e<16;e++)e%4!=0&&m(`mandolin`,e,e%2?.34:.6,u.v[(e*5+a)%3]+12,2);let y=e=>[-12,0,12].flatMap(e=>u.v.map(t=>t+e)).filter(t=>t<=e-3).sort((e,t)=>t-e)[0],b=s.lead?.[a%s.lead.length],x=f||e.order.slice(0,o).filter(t=>t===e.order[o]).length%2==0?`suling`:`orgen`;if(b&&(f||p||n>0)){for(let[e,t,r]of b)if(m(x,e,e%4==0?1:.86,t,r*.94,r>=4?e%8?2:-1:void 0),!f&&n>2&&r>1){let n=y(t);n&&m(`orgen`,e,.5,n,r*.9)}}let S=s.riff?.[a%s.riff.length];if(S&&(p||n>1||s.drop))for(let[e,t,n]of S)for(let r of[t,p?t-12:y(t)??t])m(`tiup`,e,.9,r,n);return!f&&(s.drop||n>1&&a%4==3)&&!l&&(m(`hok`,8,.9),m(`hok`,10,.9),m(`ya`,12,1)),!f&&l&&n>0&&(m(`hok`,12,1),m(`ya`,14,1)),i}var x1=.32,S1=class{ctx=null;bus;duckNode;echo;chan=new Map;kit=new Map;song=null;want=null;bar=0;next=0;volume=.6;timer=0;live=new Set;level=1;shown=1;rush=!1;ready=!1;async start(e){if(this.ctx)return;this.ctx=e;let t=e.createDynamicsCompressor();t.threshold.value=-12,t.ratio.value=8,t.attack.value=.004,t.release.value=.16,this.bus=e.createGain(),this.bus.gain.value=0,this.duckNode=e.createGain(),this.bus.connect(this.duckNode).connect(t).connect(e.destination),this.echo=e.createGain(),this.echo.gain.value=.2;let n=e.createDelay(.5),r=e.createGain(),i=e.createBiquadFilter();n.delayTime.value=.19,r.gain.value=.34,i.type=`lowpass`,i.frequency.value=2600,this.echo.connect(n).connect(i).connect(this.bus),i.connect(r).connect(n);for(let t of a1){await new Promise(e=>setTimeout(e,0)),this.kit.set(t,o1(t).map(t=>{let n=e.createBuffer(1,t.data.length,v_);return n.getChannelData(0).set(t.data),{buf:n,root:t.root}}));let n=e.createGain(),r=e.createStereoPanner();n.gain.value=s1[t].g,r.pan.value=s1[t].pan,n.connect(r).connect(this.bus),(t===`suling`||t===`orgen`||t===`tak`||t===`hok`||t===`ya`||t===`mandolin`)&&r.connect(this.echo),this.chan.set(t,{dry:n})}this.ready=!0,this.setVolume(this.volume),this.timer=window.setInterval(()=>this.pump(),70)}setVolume(e){this.volume=e,this.ctx&&this.ready&&this.bus.gain.setTargetAtTime(e*e*(this.dimmed?.3:.95),this.ctx.currentTime,.1)}dim(e){e!==this.dimmed&&this.ctx&&this.ready&&(this.dimmed=e,this.setVolume(this.volume))}dimmed=!1;play(e){this.want=e}get playing(){return this.song}duck(e){if(!this.ctx)return;let t=this.ctx.currentTime,n=this.duckNode.gain;n.cancelScheduledValues(t),n.setTargetAtTime(1-.62*Math.min(1,e),t,.012),n.setTargetAtTime(1,t+.1+e*.16,.24)}cut(e){let t=this.ctx.currentTime;for(let n of this.live)if(n.at>t)try{n.src.stop()}catch{}else n.g.gain.setTargetAtTime(0,t,e)}pump(){let e=this.ctx;if(!e||e.state!==`running`||this.volume<=.001)return;let t=e.currentTime;if(this.want!==this.song&&(this.cut(.12),this.song=this.want,this.bar=0,this.next=t+.18,this.shown=this.level),!this.song)return;this.next<t-.05&&(this.next=t+.05);let n=m1[this.song];for(;this.next<t+x1;){let e=60/(n.bpm*(this.rush?1.1:1))/4;this.shown+=Math.sign(this.level-this.shown)*Math.min(1,Math.abs(this.level-this.shown));for(let t of b1(n,this.bar,Math.round(this.shown),this.rush?2:0))this.note(t.inst,this.next+t.at*e,t.midi,t.len*e,t.vel,t.slide);this.next+=e*16,this.bar=(this.bar+1)%(y1(n)*6)}}note(e,t,n,r,i,a){let o=this.ctx,s=this.kit.get(e),c=s[0];if(n)for(let e of s)Math.abs(e.root-n)<Math.abs(c.root-n)&&(c=e);let l=o.createBufferSource(),u=o.createGain(),d=n?2**((n-c.root)/12):.985+Math.random()*.03;l.buffer=c.buf,a?(l.playbackRate.setValueAtTime(d*2**(a/12),t),l.playbackRate.exponentialRampToValueAtTime(d,t+.075)):l.playbackRate.value=d,u.gain.setValueAtTime(i,t);let f=r?Math.min(t+r,t+c.buf.duration/d):t+c.buf.duration/d;r&&u.gain.setTargetAtTime(0,f,.036),l.connect(u).connect(this.chan.get(e).dry),l.start(t),l.stop(f+(r?.2:.02));let p={src:l,g:u,at:t};this.live.add(p),l.onended=()=>{this.live.delete(p),u.disconnect()}}sting(e){if(!this.ready||!this.ctx||this.ctx.state!==`running`)return;this.play(null),this.song=null,this.cut(.05);let t=this.ctx.currentTime+.1,n=e?.1:.15,r=e?`kkTTkkDDTTDDTDTD`:`D...T...D..T....`;for(let e=0;e<r.length;e++){let i={D:`dut`,T:`tung`,k:`tak`}[r[e]];i&&this.note(i,t+e*n,0,0,1)}let i=e?[[0,69],[2,73],[4,76],[6,81],[8,78],[10,81],[12,83],[14,80]]:[[0,72],[4,71],[8,69],[12,68]];for(let[r,a]of i)this.note(e?`orgen`:`suling`,t+r*n,a,n*(e?1.8:3.8),1,r%4?void 0:2);let a=t+16*n;for(let t of e?[57,61,64,69]:[57,60,64])this.note(`tiup`,a,t,0,1),this.note(`organ`,a,t+12,0,1);for(let e of[`gong`,`kick`,`hat`,`dut`])this.note(e,a,0,0,1);this.note(`bass`,a,33,1.2,1),e&&(this.note(`hok`,a+n*2,0,0,1),this.note(`ya`,a+n*4,0,0,1))}stop(){clearInterval(this.timer)}},C1=1/60,G={gravity:20,countdown:3.5,matchTime:300,killGoal:10,endTime:12,respawn:3,spawnShield:2.5,gunRange:75,gunDamage:1.7,gunInterval:.1,gunCone:.24,gunHeat:.042,gunCool:.24,pickupRespawn:12,repair:35,specialPerSec:3.2,specialPerDamage:.7,turboDrain:30,turboRegen:11},w1={rocket:0,homing:1,mine:2},T1=[{name:`Roket petasan`,short:`Roket`,pickup:5,max:15,start:3,cooldown:.45},{name:`Petasan kejar`,short:`Kejar`,pickup:3,max:9,start:1,cooldown:.7},{name:`Tabung melon`,short:`Ranjau`,pickup:3,max:9,start:1,cooldown:.6}],E1={rocket:0,homing:1,mine:2,repair:3,turbo:4},e0=[`Roket petasan`,`Petasan kejar`,`Tabung melon`,`Servis bengkel`,`Jamu kuat`],K={rocket:0,homing:1,mine:2,tire:3,barrel:4,durian:5,smoke:6,scrap:7,rooster:8},t0={none:0,gun:1,ram:2,rocket:3,homing:4,mine:5,special:6,boom:7,crash:8},n0=[{name:`Angkot`,driver:`Bang Jali`,blurb:`Serba bisa. Ngetem di mana saja, nyerang dari mana saja.`,special:`tire`,specialName:`Ban serep`,specialHint:`Ban menggelinding mengejar musuh`,mass:1.5,hp:123,accel:19,maxSpeed:31,turn:2.35,grip:6.5,hw:.95,hh:.95,hl:2.1,ride:1.05,wheelR:.38,wheelX:.82,wheelF:1.3,wheelB:-1.3,pitch:1,stats:{speed:3,armor:3,power:3}},{name:`Bajaj`,driver:`Mpok Siti`,blurb:`Kecil dan lincah. Beloknya cuma dia dan Tuhan yang tahu.`,special:`smoke`,specialName:`Asap knalpot`,specialHint:`Jejak asap yang melukai dan memperlambat`,mass:.8,hp:114,accel:25,maxSpeed:36,turn:3,grip:7.5,hw:.72,hh:.88,hl:1.4,ride:.98,wheelR:.3,wheelX:.6,wheelF:.95,wheelB:-.85,pitch:1.55,stats:{speed:5,armor:1,power:3}},{name:`Truk oleng`,driver:`Cak Ndut`,blurb:`Berat dan bandel. Muatannya sering jatuh ke muka orang.`,special:`barrels`,specialName:`Muatan tumpah`,specialHint:`Menjatuhkan drum peledak ke belakang`,mass:3.1,hp:134,accel:15,maxSpeed:27.5,turn:1.95,grip:5.2,hw:1.25,hh:1.45,hl:3.5,ride:1.5,wheelR:.52,wheelX:1.06,wheelF:2.25,wheelB:-2,pitch:.68,stats:{speed:2,armor:4,power:5}},{name:`Bus malam`,driver:`Uda Rizal`,blurb:`Raja jalur lintas. Sekali klakson, satu kampung minggir.`,special:`telolet`,specialName:`Klakson telolet`,specialHint:`Gelombang suara yang melempar musuh di sekitar`,mass:3.6,hp:133,accel:14,maxSpeed:29,turn:1.75,grip:5.6,hw:1.3,hh:1.5,hl:4.5,ride:1.55,wheelR:.52,wheelX:1.1,wheelF:3,wheelB:-2.6,pitch:.6,stats:{speed:2,armor:5,power:3}},{name:`Pikap sayur`,driver:`Kang Dadang`,blurb:`Berangkat subuh bawa durian, pulang bawa kemenangan.`,special:`durian`,specialName:`Hujan durian`,specialHint:`Lima durian jatuh di sekitar target`,mass:1.8,hp:143,accel:20,maxSpeed:32.5,turn:2.25,grip:5.9,hw:.95,hh:.9,hl:2.35,ride:1,wheelR:.4,wheelX:.84,wheelF:1.5,wheelB:-1.4,pitch:.9,stats:{speed:4,armor:3,power:4}},{name:`Bentor`,driver:`Mbah Karto`,blurb:`Becak pakai mesin motor. Kandang ayamnya ikut dibawa perang.`,special:`rooster`,specialName:`Ayam jago`,specialHint:`Tiga ayam aduan mengejar musuh masing-masing`,mass:.95,hp:110,accel:24,maxSpeed:35,turn:2.8,grip:7,hw:.78,hh:.86,hl:1.7,ride:.98,wheelR:.38,wheelX:.68,wheelF:1.05,wheelB:-1.2,pitch:1.35,stats:{speed:5,armor:2,power:4}},{name:`Odong-odong`,driver:`Teh Ninih`,blurb:`Lagunya bikin anak senang, putarannya bikin lawan muntah.`,special:`vortex`,specialName:`Komidi putar`,specialHint:`Menyedot musuh sekitar, memutar, lalu melempar`,mass:2.3,hp:128,accel:17.5,maxSpeed:30,turn:2.1,grip:5.8,hw:1.08,hh:1.25,hl:2.7,ride:1.3,wheelR:.42,wheelX:.92,wheelF:1.75,wheelB:-1.6,pitch:.8,stats:{speed:3,armor:4,power:5}}].map(e=>({...e,dmg:1,charge:1,ammo:0,scale:1})),r0={engine:0,body:0,gun:0,jurus:0},i0={accel:.06,speed:.035,hp:.1,dmg:.08,charge:.15,ammo:1};function a0(e,t){let n=t.kit??r0,r=t.scale??1;return{...e,hp:Math.round(e.hp*(1+n.body*i0.hp)*(t.hp??1)),accel:e.accel*(1+n.engine*i0.accel),maxSpeed:e.maxSpeed*(1+n.engine*i0.speed),dmg:(1+n.gun*i0.dmg)*(t.dmg??1),charge:1+n.jurus*i0.charge,ammo:n.gun*i0.ammo,mass:e.mass*r*r,hw:e.hw*r,hh:e.hh*r,hl:e.hl*r,ride:e.ride*r,wheelR:e.wheelR*r,wheelX:e.wheelX*r,wheelF:e.wheelF*r,wheelB:e.wheelB*r,scale:r}}var o0={value:5,drop:4,bossDrop:10,ttl:18,pull:7},s0={lives:3,first:3,rest:7,boss:5,maxFoes:5,respawn:3},c0={gun:1,fire:2,special:4,turbo:8,handbrake:16,horn:32},l0=()=>({steer:0,throttle:0,btn:0,weapon:0}),u0=e=>Number.isFinite(e)?Math.round(Math.max(-1,Math.min(1,e))*127):0,d0=e=>({steer:u0(e.steer)/127,throttle:u0(e.throttle)/127,btn:e.btn&255,weapon:e.weapon>=0&&e.weapon<T1.length?e.weapon|0:0}),q={shot:0,launch:1,explode:2,hit:3,kill:4,pickup:5,smash:6,telolet:7,respawn:8,land:9,clang:10,special:11,horn:12,empty:13,start:14,end:15,scrap:16,wave:17,fling:18,civ:19},f0=[{name:`Santai`,aim:.16,react:.9,damage:.55,fireRate:.45},{name:`Jago`,aim:.09,react:.5,damage:.8,fireRate:.75},{name:`Ganas`,aim:.04,react:.25,damage:1,fireRate:1}],p0=[`Mas Bro`,`Pakde Kumis`,`Neng Ayu`,`Ucok`,`Daeng`,`Mbah Gas`,`Aa Gondrong`,`Cik Lela`],m0=[`Juragan Truk`,`Raja Telolet`,`Mandor Odong`,`Preman Pasar`,`Bandar Durian`],h0=.15,g0=G.gravity/h0/4,_0=2.75,v0=.75,y0=class{id;def=n0[0];defIdx=0;name=``;isBot=!0;active=!1;team;boss=!1;kit=r0;p=new o;v=new o;q=new s;w=new o;hp=100;turbo=100;special=35;heat=0;overheated=!1;ammo=[0,0,0];weapon=0;alive=!0;respawnT=0;shieldT=0;cdGun=0;cdFire=0;cdSpecial=0;smokeT=0;smokeTick=0;vortexT=0;slowT=0;hornT=0;flipT=0;kills=0;deaths=0;lastHitBy=-1;lastHitT=0;lockId=-1;grounded=0;airT=0;steer=0;throttle=0;turboOn=!1;slip=0;fwdSpeed=0;comp=[0,0,0,0];constructor(e){this.id=e,this.team=e}setDef(e,t,n=r0){this.defIdx=xr(e|0,0,n0.length-1),this.def=t??n0[this.defIdx],this.kit=n}spawn(e,t,n,r){this.p.set(e,r.ground(e,t,50)+this.def.ride+.4,t),this.v.set(0,0,0),this.w.set(0,0,0),this.q.setYaw(n),this.hp=this.def.hp,this.turbo=100,this.heat=0,this.overheated=!1,this.ammo=T1.map(e=>e.start+this.def.ammo),this.weapon=0,this.alive=!0,this.respawnT=0,this.shieldT=G.spawnShield,this.cdGun=this.cdFire=this.cdSpecial=this.smokeT=this.vortexT=this.slowT=this.flipT=this.airT=0,this.lastHitBy=-1,this.lockId=-1}radius(){return Math.max(1.3,(this.def.hw+this.def.hl)*.55)}},b0=new o,x0=new o,S0=new o,C0=new o,w0=new o,T0=new o,E0=new o,ev=new o,tv=new o,nv=new o,rv=new WeakMap;function iv(e){let t=rv.get(e);return t||rv.set(e,t=function(e){let t=e.hw*1.02,n=e.hl-t,r=Math.max(2,Math.ceil(n*2/(t*1.5))+1),i=[];for(let e=0;e<r;e++)i.push(-n+2*n*e/(r-1));return{r:t,off:i}}(e)),t}function av(e,t,n,r,a,s){let c=e.def,l=xr(t.throttle,-1,1),u=(t.btn&c0.handbrake)!==0;e.steer=i(e.steer,xr(t.steer,-1,1),a*7),e.throttle=l,e.turboOn=(t.btn&c0.turbo)!==0&&e.turbo>.5&&l>=0,e.turbo=xr(e.turbo+(e.turboOn?-G.turboDrain:G.turboRegen)*a,0,100);let d=e.slowT>0?.55:1;e.q.up(b0),e.q.fwd(x0),e.v.y-=G.gravity*a,E0.set(0,0,0),w0.set(0,0,0);let f=e.airT,p=e.v.y,m=0,h=c.ride+h0;for(let t=0;t<4;t++){tv.set(t&1?c.wheelX:-c.wheelX,0,t<2?c.wheelF:c.wheelB),e.q.rot(tv,T0),nv.copy(e.p).add(T0);let r=n.ground(nv.x,nv.z,nv.y-h+v0+Math.max(0,-e.v.y*a*2)),i=b0.y>.25?h-(nv.y-r):0;if(e.comp[t]=xr(i,-.25,.45),i<=0)continue;m++;let o=n.gn;w0.add(o),ev.cross(e.w,T0).add(e.v);let s=ev.dot(o),l=g0*i-_0*s;i>.4&&(l+=g0*5*(i-.4)),l=xr(l,0,160),e.v.addS(o,l*a),ev.cross(T0,o),E0.addS(ev,l),i>.75&&(e.p.y+=(i-.75)*.5)}if(e.grounded=m,m>0?(f>.35&&s&&s.land(e,-p),e.airT=0):e.airT+=a,m>=2){w0.norm(),S0.copy(x0).addS(w0,-x0.dot(w0)).norm(),C0.cross(S0,w0);let t=e.v.dot(S0),n=e.v.dot(C0),r=c.maxSpeed*(e.turboOn?1.42:1)*d,o=0;e.turboOn?o=c.accel*1.9:l>0?o=t<-.5?32:c.accel*l:l<0&&(o=t>.8?-32*-l:c.accel*.75*l);let s=o>=0?r:r*.42,f=Math.abs(t)/s;o*t>0&&(o*=f<1?1-f*f*f:0);let p=t;t+=o*a,Math.abs(l)<.05&&!e.turboOn&&(t=i(t,0,5*a)),f>1&&(t=i(t,Math.sign(t)*s,14*a)),u&&(t=i(t,0,15*a));let m=c.grip*(u?.28:1)*(e.turboOn?.8:1),h=n*Math.exp(-m*a),g=Math.abs(n)-Math.abs(h);!u&&Math.abs(t)>4&&(t+=Math.sign(t)*g*.45),e.v.addS(S0,t-p).addS(C0,h-n),n=h,e.slip=Math.abs(n),e.fwdSpeed=t;let _=xr(t/7,-1,1)*(1-.34*us(Math.abs(t)/c.maxSpeed)),v=-e.steer*c.turn*_*(u?1.4:1),y=e.w.dot(w0),b=v+(y-v)*Math.exp(-9*a);e.w.addS(w0,b-y);let x=-b*t;E0.addS(S0,xr(-x*.035,-1.6,1.6)*6),E0.addS(C0,xr((t-p)/Math.max(a,1e-4),-30,30)*.16)}else{e.slip*=.95,e.fwdSpeed=e.v.dot(x0),e.w.y+=(-e.steer*1.1-e.w.y*.6)*a,ev.cross(b0,ev.set(0,1,0));let t=b0.y<.3?26:7;E0.addS(ev,t*((c.hh*c.hh+c.hl*c.hl)/3))}e.q.invRot(E0,tv);let g=(c.hh*c.hh+c.hl*c.hl)/3,_=(c.hw*c.hw+c.hl*c.hl)/3,v=(c.hw*c.hw+c.hh*c.hh)/3;tv.set(tv.x/g,tv.y/_,tv.z/Math.max(v,.35)),e.q.rot(tv,ev),e.w.addS(ev,a);let y=Math.exp(-(m>=2?1.6:1.1)*a),b=e.w.dot(b0);e.w.addS(b0,-b).mul(y).addS(b0,b);let x=e.w.len();x>9&&e.w.mul(9/x),e.p.addS(e.v,a),e.q.integrate(e.w,a),function(e,t,n){let r=e.def,i=(r.hh*r.hh+r.hl*r.hl)/3;for(let a=0;a<8;a++){tv.set(a&1?r.hw:-r.hw,a&2?r.hh:-r.hh*.62,a&4?r.hl:-r.hl),e.q.rot(tv,T0),nv.copy(e.p).add(T0);let s=t.ground(nv.x,nv.z,nv.y+.6+Math.max(0,-e.v.y*n))-nv.y;if(s<=0)continue;let c=t.gn;e.p.addS(c,Math.min(s,.4)*.5),ev.cross(e.w,T0).add(e.v);let l=ev.dot(c);if(l>=0)continue;let u=new o().cross(T0,c),d=-1.15*l/(1+u.dot(u)/i);e.v.addS(c,d),e.w.addS(u,d/i),e.v.mul(.985),e.w.mul(.97)}}(e,n,a),function(e,t,n,r){let i=e.def,a=iv(e.def);e.q.fwd(x0);let o=e.p.y-i.ride,s=e.p.y+i.hh,c=(i.hw*i.hw+i.hl*i.hl)/3;for(let l of a.off){let u=e.p.x+x0.x*l,d=e.p.z+x0.z*l,f=x0.y*l;for(let p of t.near(u,d)){if(!n[p])continue;let m=t.props[p],h=u-m.x,g=d-m.z,_=0,v=0,y=0;if(m.round){let e=Math.hypot(h,g);if((y=m.hx+a.r-e)<=0||(_=e>1e-4?h/e:1,v=e>1e-4?g/e:0,o+f>m.y+m.h||s+f<m.y))continue}else{let e=h*m.cos-g*m.sin,t=h*m.sin+g*m.cos,n=xr(e,-m.hx,m.hx),r=xr(t,-m.hz,m.hz),i=m.y+m.s0+(m.s1-m.s0)*(r+m.hz)/(2*m.hz);if(m.walk&&i<=o+f+v0||o+f>i||s+f<m.y)continue;let c=e-n,l=t-r,u=Math.hypot(c,l);if(u>a.r)continue;if(u>1e-4)c/=u,l/=u,y=a.r-u;else{let n=m.hx-Math.abs(e),r=m.hz-Math.abs(t);n<r?(c=Math.sign(e)||1,l=0,y=n+a.r):(c=0,l=Math.sign(t)||1,y=r+a.r)}_=c*m.cos+l*m.sin,v=-c*m.sin+l*m.cos}let b=x0.x*l,x=x0.z*l,S=e.v.x+e.w.y*x,C=e.v.z-e.w.y*b,w=S*_+C*v;if(m.smash){let t=Math.hypot(e.v.x,e.v.z);if(t*i.mass>4.5||t>6){r&&r.smash(p,e,t),e.v.mul(.985);continue}}if(e.p.x+=_*Math.min(y,.8),e.p.z+=v*Math.min(y,.8),w>=0)continue;let T=x*_-b*v,E=-1.22*w/(1+T*T/c);e.v.x+=_*E,e.v.z+=v*E,e.w.y+=T*E/c*.7,r&&w<-7&&r.bump(e,-w,u-_*a.r,e.p.y,d-v*a.r)}}}(e,n,r,s);let S=107-c.hw;e.p.x>S&&(e.p.x=S,e.v.x>0&&(e.v.x*=-.4)),e.p.x<-S&&(e.p.x=-S,e.v.x<0&&(e.v.x*=-.4)),e.p.z>S&&(e.p.z=S,e.v.z>0&&(e.v.z*=-.4)),e.p.z<-S&&(e.p.z=-S,e.v.z<0&&(e.v.z*=-.4)),e.q.up(b0),b0.y<.35&&e.v.len()<6?e.flipT+=a:e.flipT=Math.max(0,e.flipT-a*2),e.flipT>1.1&&(e.flipT=0,e.q.setYaw(e.q.yaw()),e.p.y=n.ground(e.p.x,e.p.z,e.p.y+1)+c.ride+.8,e.w.set(0,0,0),e.v.y=2),Number.isFinite(e.p.x+e.p.y+e.p.z+e.v.x+e.v.y+e.v.z+e.q.w)||e.spawn(0,30,Math.PI,n)}function ov(e,t,n){if(Math.abs(e.p.y-t.p.y)>e.def.hh+t.def.hh+.2)return;let r=e.def.hl+t.def.hl+1;if(Math.abs(e.p.x-t.p.x)>r||Math.abs(e.p.z-t.p.z)>r)return;let i=iv(e.def),a=iv(t.def);e.q.fwd(x0),t.q.fwd(S0);let o=0,s=0,c=0,l=0,u=0;for(let n of i.off)for(let r of a.off){let d=e.p.x+x0.x*n-(t.p.x+S0.x*r),f=e.p.z+x0.z*n-(t.p.z+S0.z*r),p=Math.hypot(d,f),m=i.r+a.r-p;m>o&&(o=m,s=p>1e-4?d/p:1,c=p>1e-4?f/p:0,l=n,u=r)}if(o<=0)return;let d=e.def.mass,f=t.def.mass,p=d+f;e.p.x+=s*o*(f/p),e.p.z+=c*o*(f/p),t.p.x-=s*o*(d/p),t.p.z-=c*o*(d/p);let m=x0.x*l,h=x0.z*l,g=S0.x*u,_=S0.z*u,v=e.v.x+e.w.y*h-(t.v.x+t.w.y*_),y=e.v.z-e.w.y*m-(t.v.z-t.w.y*g),b=v*s+y*c;if(b>=0)return;let x=(e.def.hw**2+e.def.hl**2)/3*d,S=(t.def.hw**2+t.def.hl**2)/3*f,C=h*s-m*c,w=_*s-g*c,T=-1.35*b/(1/d+1/f+C*C/x+w*w/S);e.v.x+=s*T/d,e.v.z+=c*T/d,t.v.x-=s*T/f,t.v.z-=c*T/f,e.w.y+=C*T/x*.8,t.w.y-=w*T/S*.8,n&&b<-7&&n(e,t,-b,e.p.x+m-s*i.r,(e.p.y+t.p.y)/2,e.p.z+h-c*i.r)}var sv={dead:0,hit:1,horn:2},cv={mpv:0,taksi:1,motor:2,box:3,tangki:4},lv=(e,t)=>({name:e,driver:``,blurb:``,special:`tire`,specialName:``,specialHint:``,accel:14,maxSpeed:20,turn:2,grip:6,pitch:1,stats:{speed:0,armor:0,power:0},dmg:1,charge:1,ammo:0,scale:1,wheelX:t.hw-.12,...t}),uv=[lv(`Mobil keluarga`,{mass:1.4,hp:42,hw:.88,hh:.84,hl:2.15,ride:.94,wheelR:.34,wheelF:1.36,wheelB:-1.34,cruise:9.5,scrap:1,weight:.3,max:4}),lv(`Taksi`,{mass:1.3,hp:38,hw:.87,hh:.74,hl:2.25,ride:.84,wheelR:.33,wheelF:1.38,wheelB:-1.36,cruise:11,scrap:1,weight:.2,max:3}),lv(`Motor`,{mass:.3,hp:8,hw:.34,hh:.55,hl:.98,ride:.66,wheelR:.3,wheelF:.64,wheelB:-.6,cruise:12,scrap:1,weight:.3,max:3}),lv(`Mobil box`,{mass:2.3,hp:70,hw:1,hh:1.22,hl:2.75,ride:1.28,wheelR:.42,wheelF:1.85,wheelB:-1.6,cruise:8.5,scrap:5,weight:.12,max:2}),lv(`Truk tangki`,{mass:3,hp:62,hw:1.1,hh:1.3,hl:3.35,ride:1.38,wheelR:.48,wheelF:2.3,wheelB:-1.9,cruise:7.5,scrap:2,weight:.08,max:1})],dv=[[0,0],[0,88.5],[88.5,0],[0,-88.5],[-88.5,0],[88.5,88.5],[88.5,-88.5],[-88.5,-88.5],[-88.5,88.5]],fv=[[1,2,3,4],[0,5,8],[0,5,6],[0,6,7],[0,7,8],[1,2],[2,3],[3,4],[4,1]],pv=12,mv=6,hv=(e,t)=>{let n=dv[t][0]-dv[e][0],r=dv[t][1]-dv[e][1],i=Math.hypot(n,r);return{x:n/i,z:r/i}},gv=(e,t)=>e===0||t===0?2.7:2.2;function _v(e,t,n){let r=hv(e,t),i=gv(e,t),a=n?t:e,o=(a===0?Math.sqrt(144-i*i):mv)*(n?-1:1);return{x:dv[a][0]+r.x*o+r.z*i,z:dv[a][1]+r.z*o-r.x*i}}function vv(e,t,n){let r=_v(e,t,!1),i=_v(e,t,!0),a=[r,i];if(t===0){let t=Math.atan2(dv[e][0],dv[e][1]),r=Math.atan2(dv[n][0],dv[n][1]),i=Math.asin(gv(e,0)/pv),o=t-i,s=o-(r+i);for(;s<=0;)s+=Math.PI*2;let c=Math.max(2,Math.round(s/.24));for(let e=1;e<c;e++){let t=o-s*e/c;a.push({x:Math.sin(t)*pv,z:Math.cos(t)*pv})}return a}let o=hv(e,t),s=hv(t,n),c=gv(e,t),l=gv(t,n),u=_v(t,n,!1),d=o.x*s.x+o.z*s.z>.5?{x:(i.x+u.x)/2,z:(i.z+u.z)/2}:{x:dv[t][0]+o.z*c+s.z*l,z:dv[t][1]-o.x*c-s.x*l};for(let e=1;e<6;e++){let t=e/6,n=1-t;a.push({x:n*n*i.x+2*n*t*d.x+t*t*u.x,z:n*n*i.z+2*n*t*d.z+t*t*u.z})}return a}var yv=class{id;v;kind=0;mode=0;life=0;goneT=0;pts=[];at=0;a=0;b=0;c=0;yaw=0;speed=0;side=0;sideT=0;off={x:0,z:0};blockT=0;fearT=0;looseT=0;hornT=0;hitBy=-1;constructor(e){this.id=e,this.v=new y0(100+e),this.v.team=-9}get on(){return this.mode!==0}},bv={x:0,z:0,dx:0,dz:1},xv=new o,Sv=new o,Cv=new o,wv={...l0(),btn:c0.handbrake},Tv=l0(),Ev=class{w;list=Array.from({length:10},(e,t)=>new yv(t));closed=null;life=0;constructor(e){this.w=e}reset(){for(let e of this.list)e.mode=0,e.goneT=0;for(let e of this.list)this.spawn(e,20)}links(e){let t=this.closed;return fv[e].filter(n=>!t||!(e===t[0]&&n===t[1]||e===t[1]&&n===t[0]))}next(e,t){let n=this.links(t).filter(t=>t!==e);return n.length?n.includes(0)&&this.w.rng.next()<.6?0:this.w.rng.pick(n):e}pickKind(){let e=this.w.rng,t=uv.map((e,t)=>this.list.filter(e=>e.on&&e.kind===t).length<e.max?e.weight:0),n=e.next()*t.reduce((e,t)=>e+t,0);for(let e=0;e<t.length;e++)if((n-=t[e])<=0)return e;return 0}spawn(e,t){let n=this.w.rng;for(let r=0;r<8;r++){let r=n.next()<.45?0:n.int(dv.length),i=this.links(r);if(!i.length)continue;let a=n.pick(i),o=_v(r,a,!1),s=_v(r,a,!0),c=n.range(.1,.85),l=o.x+(s.x-o.x)*c,u=o.z+(s.z-o.z)*c;if(this.w.vehicles.some(e=>e.active&&e.alive&&Math.hypot(e.p.x-l,e.p.z-u)<t)||this.list.some(t=>t!==e&&t.on&&Math.hypot(t.v.p.x-l,t.v.p.z-u)<11))continue;e.kind=this.pickKind();let d=uv[e.kind],f=e.v;return e.mode=1,e.life=this.life=this.life%250+1,e.a=r,e.b=a,e.c=this.next(r,a),e.pts=vv(r,a,e.c),e.at=Math.hypot(l-o.x,u-o.z),e.yaw=Math.atan2(s.x-o.x,s.z-o.z),e.speed=d.cruise,e.side=e.sideT=e.blockT=e.fearT=e.looseT=e.hornT=0,e.off={x:0,z:0},e.hitBy=-1,f.def=d,f.defIdx=0,f.hp=d.hp,f.active=f.alive=!0,f.flipT=0,f.slowT=0,f.grounded=4,this.place(e,0),!0}return!1}ahead(e,t){let n=e.at+t;for(let t=0;t<e.pts.length-1;t++){let r=e.pts[t],i=e.pts[t+1],a=Math.hypot(i.x-r.x,i.z-r.z)||.001;if(n<=a||t===e.pts.length-2){let e=n/a;return bv.x=r.x+(i.x-r.x)*e,bv.z=r.z+(i.z-r.z)*e,bv.dx=(i.x-r.x)/a,bv.dz=(i.z-r.z)/a,bv}n-=a}return bv}place(e,t){let n=e.v,r=n.def,i=this.w.arena,a=this.ahead(e,0),o=a.x-a.dz*e.side+e.off.x,s=a.z+a.dx*e.side+e.off.z,c=Math.sin(e.yaw),l=Math.cos(e.yaw),u=(n.p.y||4)+1.2,d=i.ground(o+c*r.wheelF,s+l*r.wheelF,u),f=i.ground(o+c*r.wheelB,s+l*r.wheelB,u),p=-Math.atan2(d-f,r.wheelF-r.wheelB),m=(d+f)/2+r.ride;t>0?n.v.set((o-n.p.x)/t,xr((m-n.p.y)/t,-4,4),(s-n.p.z)/t):n.v.set(0,0,0),n.p.set(o,t>0?n.p.y+xr(m-n.p.y,-6*t,6*t):m,s);let h=Math.cos(e.yaw/2),g=Math.sin(e.yaw/2),_=Math.cos(p/2),v=Math.sin(p/2);n.q.set(h*v,g*_,-g*v,h*_),n.w.set(0,0,0),n.fwdSpeed=Math.hypot(n.v.x,n.v.z)}step(e){for(let t of this.list)t.mode===0?(t.goneT-=e,t.goneT<=0&&!this.spawn(t,42)&&(t.goneT=1)):t.mode===1?this.drive(t,e):this.slide(t,e);for(let e of this.list)if(e.on){for(let t of this.w.vehicles)t.active&&t.alive&&this.touch(t,e);if(e.mode===2)for(let t of this.list)t!==e&&t.on&&(t.mode===1||t.id>e.id)&&this.touch(e.v,t)}}drive(e,t){let n=e.v,r=uv[e.kind],i=this.w;e.fearT=Math.max(0,e.fearT-t),e.hornT=Math.max(0,e.hornT-t);let o=this.ahead(e,3.5+e.speed*.25),s=o.x-(n.p.x-e.off.x)-0,c=o.z-(n.p.z-e.off.z),l=Math.atan2(s,c);o=this.ahead(e,7+e.speed*.5);let u=Math.abs(a(Math.atan2(o.dx,o.dz)-e.yaw)),d=r.cruise*(e.fearT>0?1.55:1)*(1-.45*us(u/1.1)),f=Math.sin(e.yaw),p=Math.cos(e.yaw),m=!1,h=t=>{let i=t.p.x-n.p.x,a=t.p.z-n.p.z,o=i*f+a*p;if(o<.5||o>24||Math.abs(t.p.y-n.p.y)>3)return;let s=Math.abs(i*p-a*f),c=t.q.yaw(),l=Math.abs(Math.cos(c-e.yaw)),u=Math.abs(Math.sin(c-e.yaw));if(s>r.hw+t.def.hw*l+t.def.hl*u+.35)return;let h=o-r.hl-(t.def.hl*l+t.def.hw*u),g=Math.max(0,t.v.x*f+t.v.z*p),_=Math.max(0,(h-1.4)*1.3)+g*.8;_<d&&(d=_,_<2.5&&(m=!0))};for(let e of i.vehicles)e.active&&e.alive&&h(e);for(let t of this.list)t!==e&&t.on&&!(e.blockT>4&&t.mode===1)&&h(t.v);e.blockT=m?e.blockT+t:Math.max(0,e.blockT-t*2),m&&e.blockT>1&&e.hornT<=0&&(e.hornT=i.rng.range(2.2,4.5),i.emit(q.civ,e.id,sv.horn,e.kind,n.p)),e.blockT>2.2&&e.sideT<=0&&(e.sideT=3.6),e.sideT=Math.max(0,e.sideT-t);let g=e.sideT>0?3.1:0;for(e.side+=xr(g-e.side,-2.6*t,2.6*t),e.sideT>0&&d<4&&(d=Math.max(d,e.blockT>3?3.2:d)),e.speed+=xr(d-e.speed,-17*t,6*t),e.at+=e.speed*t;e.pts.length>2;){let t=Math.hypot(e.pts[1].x-e.pts[0].x,e.pts[1].z-e.pts[0].z);if(e.at<t)break;e.at-=t,e.pts.shift(),e.pts.length<9&&this.extend(e)}e.pts.length<9&&this.extend(e);let _=Math.hypot(e.off.x,e.off.z);if(_>.001){let n=Math.max(0,_-Math.max(1.2,e.speed*.45)*t)/_;e.off.x*=n,e.off.z*=n}let v=xr(a(l-e.yaw),-1,1)*Math.min(1,7*t);e.yaw=a(e.yaw+xr(v,-2.8*t,2.8*t)),n.steer=xr(-a(l-e.yaw)*1.6,-1,1),n.throttle=d<e.speed-.5?-1:.5,this.place(e,t)}extend(e){let t=e.b,n=e.c;e.a=t,e.b=n,e.c=this.next(t,n),e.pts.push(...vv(t,n,e.c))}hooks={smash:(e,t,n)=>this.w.breakProp(e,-1,n),bump:(e,t,n,r,i)=>{this.w.emit(q.clang,255,255,t,Cv.set(n,r,i)),this.hurt(this.list[e.id-100],t*.5,-1,Cv)},land:()=>void 0};slide(e,t){let n=e.v;if(e.looseT+=t,av(n,e.looseT<1.3?wv:Tv,this.w.arena,this.w.propAlive,t,this.hooks),e.mode!==2)return;if(n.v.x*=Math.exp(-.9*t),n.v.z*=Math.exp(-.9*t),e.looseT<1.1||Math.hypot(n.v.x,n.v.z)>2.2||(n.q.up(Cv),Cv.y<.8)){e.looseT>9&&this.gone(e);return}let r=1e9,i=0,a=0;for(let t=0;t<e.pts.length-1;t++){let o=e.pts[t],s=e.pts[t+1],c=s.x-o.x,l=s.z-o.z,u=c*c+l*l||1,d=us(((n.p.x-o.x)*c+(n.p.z-o.z)*l)/u),f=Math.hypot(o.x+c*d-n.p.x,o.z+l*d-n.p.z);f<r&&(r=f,i=t,a=d*Math.sqrt(u))}if(r>15||this.w.arena.zone(n.p.x,n.p.z)===`river`){this.gone(e);return}e.pts.splice(0,i),e.at=a,e.side=e.sideT=e.blockT=0,e.off={x:0,z:0};let o=this.ahead(e,0);e.off={x:n.p.x-o.x,z:n.p.z-o.z},e.yaw=n.q.yaw(),e.speed=1,e.fearT=6,e.mode=1}gone(e){this.w.vehicles.some(t=>t.active&&t.alive&&!t.isBot&&t.p.dist(e.v.p)<40)&&e.looseT<25||(e.mode=0,e.goneT=this.w.rng.range(3,7))}loosen(e){e.mode===1?(e.mode=2,e.looseT=0):e.looseT=Math.min(e.looseT,.4)}touch(e,t){let n=t.v,r=e.def.hl+n.def.hl+1;if(Math.abs(e.p.x-n.p.x)>r||Math.abs(e.p.z-n.p.z)>r)return;let i=n.v.x,a=n.v.z,o=n.p.x,s=n.p.z,c=e.id<100,l=0;ov(e,n,(e,t,n,r,i,a)=>{l=n,Sv.set(r,i,a)});let u=Math.hypot(n.v.x-i,n.v.z-a);if(u<.4&&l===0){t.mode===1&&(t.off.x+=n.p.x-o,t.off.z+=n.p.z-s);return}if(t.kind===cv.motor&&u>1.2){this.hurt(t,99,c?e.id:-1,e.p);return}if(this.loosen(t),!l)return;this.w.emit(q.clang,c?e.id:255,255,l,Sv);let d=Math.sqrt(e.def.mass/n.def.mass);this.hurt(t,(l-5)*2*xr(d,.6,1.7),c?e.id:t.hitBy,Sv),c&&l>11&&this.w.damage(e,(l-10)*.28*Math.min(1.2,1/d),-1,Sv,t0.crash)}shove(e,t,n,r){for(let i of this.list){if(!i.on)continue;let a=i.v,o=Math.max(0,a.p.dist(e)-a.def.hw);if(o>t)continue;xv.copy(a.p).sub(e),xv.y=0,xv.norm();let s=(1-o/t*.7)/Math.sqrt(a.def.mass);this.loosen(i),a.v.addS(xv,n*s),a.v.y+=r*s,a.w.x+=xv.z*r*s*.3,a.w.z-=xv.x*r*s*.3,a.w.y+=this.w.rng.range(-1,1)*n*s*.12}}blast(e,t,n,r,i){let a=this.list.filter(n=>n.on&&n.v.p.dist(e)-n.v.def.hl*.6<t+.6);this.shove(e,t+1,r*.9,r*.5);for(let r of a){let a=1-us((r.v.p.dist(e)-r.v.def.hl*.6)/(t+.6))*.7;this.hurt(r,n*a*1.25,i,e)}}hurt(e,t,n,r){if(!e.on||t<=0)return;let i=e.v;i.hp-=t,e.fearT=5,n>=0&&(e.hitBy=n),i.hp>0?this.w.emit(q.civ,e.id,sv.hit,Math.min(60,t),i.p,r):(e.mode=0,e.goneT=this.w.rng.range(8,15),this.w.civDown(e,e.hitBy))}},ey=class{ctx=null;onReady=null;master;noise;engines=new Map;skid=null;lastShot=0;lastTink=0;volume=.8;lx=0;lz=0;rx=1;rz=0;unlock(){if(this.ctx)this.ctx.state===`suspended`&&this.ctx.resume();else try{let e=new AudioContext;this.ctx=e;let t=e.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=6,this.master=e.createGain(),this.master.gain.value=this.volume,this.master.connect(t).connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate,e.sampleRate);let n=this.noise.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;this.onReady?.(e)}catch{this.ctx=null}}setVolume(e){this.volume=e,this.ctx&&this.master.gain.setTargetAtTime(e,this.ctx.currentTime,.05)}suspend(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}out(e,t){let n=this.ctx,r=n.createGain();r.gain.value=e;let i=n.createStereoPanner();return i.pan.value=Math.max(-.85,Math.min(.85,t)),r.connect(i).connect(this.master),r}burst(e,t,n,r,i,a=`lowpass`,o=.8,s=0){let c=this.ctx,l=c.currentTime+s,u=c.createBufferSource();u.buffer=this.noise,u.loop=!0;let d=c.createBiquadFilter();d.type=a,d.Q.value=o,d.frequency.setValueAtTime(t,l),d.frequency.exponentialRampToValueAtTime(Math.max(30,n),l+e);let f=c.createGain();f.gain.setValueAtTime(1,l),f.gain.exponentialRampToValueAtTime(.001,l+e),u.connect(d).connect(f).connect(this.out(r,i)),u.start(l,Math.random()*.8),u.stop(l+e+.02)}tone(e,t,n,r,i,a=0,o=0,s=.005){let c=this.ctx,l=c.currentTime+o,u=c.createOscillator();u.type=e,u.frequency.setValueAtTime(t,l),u.frequency.exponentialRampToValueAtTime(Math.max(20,n),l+r);let d=c.createGain();d.gain.setValueAtTime(1e-4,l),d.gain.linearRampToValueAtTime(1,l+s),d.gain.setValueAtTime(1,l+Math.max(s,r*.55)),d.gain.exponentialRampToValueAtTime(.001,l+r),u.connect(d).connect(this.out(i,a)),u.start(l),u.stop(l+r+.02)}listener(e,t,n){this.lx=e,this.lz=t,this.rx=-Math.cos(n),this.rz=Math.sin(n)}place(e,t,n){let r=e-this.lx,i=t-this.lz,a=Math.hypot(r,i);return{v:Math.max(0,1-a/n)**1.7,p:a<3?0:(r*this.rx+i*this.rz)/a}}ui(e){this.ctx&&(e===`tap`?this.tone(`square`,520,620,.06,.12):e===`back`?this.tone(`square`,420,300,.07,.12):e===`go`?[392,523,659].forEach((e,t)=>this.tone(`square`,e,e,.1,.12,0,t*.06)):e===`goal`?[784,988,1175,1568].forEach((e,t)=>this.tone(`triangle`,e,e,.16,.2,0,t*.07)):e===`count`?this.tone(`square`,440,440,.16,.2):e===`start`?this.tone(`square`,880,880,.42,.22):e===`win`?[523,659,784,1047,784,1047].forEach((e,t)=>this.tone(`square`,e,e,.15,.16,0,t*.13)):[392,370,349,311].forEach((e,t)=>this.tone(`triangle`,e,e*.98,.26,.25,0,t*.2)))}yell(e,t,n){let r=this.ctx;if(!r||r.state!==`running`)return;let{v:i,p:a}=this.place(e,t,42);if(i<.05)return;if(n===2){for(let e=0;e<4;e++)this.tone(`sawtooth`,900+Math.random()*300,620,.06,.07*i,a,e*.09,.005);return}let o=r.currentTime,s=(Math.random()<.5?165:270)*(.9+Math.random()*.25),c=n===0?1:2;for(let e=0;e<c;e++){let t=o+e*.19,c=n===0?.34:.15,l=r.createOscillator(),u=r.createGain(),d=r.createStereoPanner();l.type=`sawtooth`,l.frequency.setValueAtTime(s*(n===0?1.15:1.05),t),l.frequency.linearRampToValueAtTime(s*(n===0?1.7:.9),t+c*.4),l.frequency.linearRampToValueAtTime(s*.85,t+c),u.gain.setValueAtTime(0,t),u.gain.linearRampToValueAtTime(.5*i,t+.025),u.gain.setTargetAtTime(0,t+c*.6,c*.18);for(let[e,i,a,o]of n===0?[[420,820,7,.8],[900,1250,9,.45]]:[[520,400,7,.8],[1e3,820,9,.35]]){let n=r.createBiquadFilter(),s=r.createGain();n.type=`bandpass`,n.Q.value=a,s.gain.value=o,n.frequency.setValueAtTime(e,t),n.frequency.linearRampToValueAtTime(i,t+c*.6),l.connect(n).connect(s).connect(u)}d.pan.value=a,u.connect(d).connect(this.master),l.start(t),l.stop(t+c+.25)}}handle(e,t){if(!this.ctx||this.ctx.state!==`running`)return;let n=this.ctx.currentTime,{v:r,p:i}=this.place(e.x,e.z,e.t===q.explode||e.t===q.kill||e.t===q.telolet?130:75);if(r<.015&&e.t!==q.start&&e.t!==q.end&&e.t!==q.wave)return;let a=.92+Math.random()*.16;switch(e.t){case q.shot:if(n-this.lastShot<.03)return;this.lastShot=n,this.burst(.07,3800*a,700,.34*r,i,`bandpass`,.7),this.tone(`square`,190*a,70,.05,.16*r,i);break;case q.launch:e.b===K.mine?(this.tone(`triangle`,620,380,.1,.35*r,i),this.tone(`triangle`,540,330,.12,.3*r,i,.09)):(this.burst(.5,900*a,3600,.4*r,i,`bandpass`,1.6),this.tone(`sawtooth`,240,760*a,.35,.09*r,i));break;case q.explode:{let t=Math.min(1.5,e.v/5);this.burst(.75*t,2400*a,70,.85*r*t,i),this.tone(`sine`,120*a,34,.5*t,.8*r,i),this.burst(.14,6e3,1800,.3*r,i,`highpass`);break}case q.kill:this.burst(1.5,1800,50,+r,i),this.tone(`sine`,90,26,1.1,.9*r,i),e.a===t&&e.b!==t&&[659,880,1319].forEach((e,t)=>this.tone(`square`,e,e,.11,.14,0,.12+t*.08));break;case q.hit:e.a===t&&e.v>1?this.burst(.09,1500*a,400,Math.min(.4,.14+e.v*.02),0,`bandpass`,2):e.b===t&&this.tone(`triangle`,1350*a,1100,.035,.12);break;case q.clang:this.burst(.2,1500*a,260,Math.min(.75,e.v/22)*r,i,`bandpass`,1.3),this.tone(`triangle`,240*a,110,.15,Math.min(.5,e.v/30)*r,i);break;case q.smash:this.burst(.3,2600*a,500,.5*r,i,`bandpass`,.8),this.burst(.18,900,220,.5*r,i,`lowpass`,1,.06);break;case q.pickup:e.a===t&&[523,784,1047].forEach((t,n)=>this.tone(`square`,t*(e.b===3?.84:1),t,.08,.14,0,n*.055));break;case q.scrap:if(e.a===t){let e=1180+Math.random()*120;this.tone(`triangle`,e,e,.05,.2),this.tone(`triangle`,e*1.5,e*1.5,.12,.18,0,.05)}break;case q.fling:this.burst(.7,300,2600,.6*r,i,`bandpass`,1),this.tone(`sine`,90,36,.5,.7*r,i);break;case q.wave:if(e.b===1)[523,659,784].forEach((e,t)=>this.tone(`square`,e,e,.12,.12,0,t*.1));else if(e.b===2)for(let e=0;e<3;e++)this.tone(`sawtooth`,220,165,.34,.16,0,e*.42,.03);break;case q.land:this.burst(.18,420,90,Math.min(.7,e.v/16)*r,i);break;case q.horn:{let t=[420,620,260,230,380,700,520][Math.round(e.b)]??400;for(let e of[t,t*1.26])this.tone(`sawtooth`,e,e,.34,.13*r,i,0,.02);break}case q.civ:if(e.b===sv.horn){let t=Math.round(e.v),n=[460,510,690,380,250][t]??440,a=t===2||t===1;for(let e=0;e<(a?2:1);e++)for(let t of[n,n*1.19])this.tone(`square`,t,t,a?.1:.38,.07*r,i,e*.17,.008)}else e.b===sv.hit?n-this.lastTink>.06&&(this.lastTink=n,this.burst(.08,2600*a,900,Math.min(.35,.08+e.v*.02)*r,i,`bandpass`,2.5)):(this.burst(.35,2200*a,300,.6*r,i,`bandpass`,1),this.tone(`triangle`,300*a,90,.2,.35*r,i));break;case q.telolet:[587,740,880,740,587,880,988,740].forEach((e,t)=>{for(let n of[e,e*1.498])this.tone(`sawtooth`,n,n*1.01,.13,.17*r,i,t*.12,.012)}),this.tone(`sine`,70,40,.6,.8*r,i);break;case q.special:if(e.b===1)this.burst(1.1,500,1800,.45*r,i,`lowpass`,2);else if(e.b===5)for(let e=0;e<2;e++)[[620,900,.1],[900,880,.1],[860,1180,.16],[1180,640,.34]].reduce((e,[t,n,o])=>(this.tone(`sawtooth`,t*a,n*a,o,.13*r,i,e,.01),e+o*.92),e*.9);else e.b===6?[784,988,880,1175,988,1319,1175,1568,1319,1568,1760,1568].forEach((e,t)=>{this.tone(`triangle`,e,e,.2,.2*r,i,t*.2),this.tone(`sine`,e*2,e*2,.1,.08*r,i,t*.2)}):e.b!==3&&(this.tone(`sawtooth`,180,520,.3,.2*r,i),this.burst(.3,600,2e3,.35*r,i,`bandpass`,1));break;case q.empty:e.a===t&&(this.tone(`square`,210,190,.04,.14),this.tone(`square`,190,170,.04,.12,0,.07));break;case q.respawn:e.a===t&&[330,494,659].forEach((e,t)=>this.tone(`triangle`,e,e*1.02,.14,.24,0,t*.08))}}engineTick(e,t,n,r){let i=this.ctx;if(!i||i.state!==`running`)return;let a=new Map;if(r){let r=t[n]?.p;if(r){let i=e.vehicles.filter(e=>e.active&&e.alive).map(e=>({id:e.id,d:e.id===n?-1:Math.hypot(t[e.id].p.x-r.x,t[e.id].p.z-r.z)})).sort((e,t)=>e.d-t.d).slice(0,3);for(let e of i)e.d<50&&a.set(e.id,e.d)}}for(let[e,t]of this.engines)a.has(e)||(t.g.gain.setTargetAtTime(0,i.currentTime,.06),t.o1.stop(i.currentTime+.4),t.o2.stop(i.currentTime+.4),this.engines.delete(e));for(let[n,r]of a){let a=this.engines.get(n);if(!a){let e=i.createOscillator(),t=i.createOscillator(),r=i.createBiquadFilter(),o=i.createGain(),s=i.createStereoPanner();e.type=`sawtooth`,t.type=`square`,r.type=`lowpass`,o.gain.value=0,e.connect(r),t.connect(r),r.connect(o).connect(s).connect(this.master),e.start(),t.start(),a={o1:e,o2:t,f:r,g:o,pan:s},this.engines.set(n,a)}let o=e.vehicles[n],s=Math.abs(o.fwdSpeed),c=Math.min(3,Math.floor(s/11)),l=o.grounded>1?.35+((s-c*11)/11*.65+c*.12):1.05,u=(34+l*62)*n0[o.defIdx].pitch*(o.turboOn?1.25:1),d=r<0?{v:1,p:0}:this.place(t[n].p.x,t[n].p.z,50),f=i.currentTime;a.o1.frequency.setTargetAtTime(u,f,.05),a.o2.frequency.setTargetAtTime(u*.502,f,.05),a.f.frequency.setTargetAtTime(260+l*620+Math.abs(o.throttle)*420,f,.06),a.g.gain.setTargetAtTime((r<0?.13:.1*d.v)*(.55+.45*Math.abs(o.throttle)),f,.06),a.pan.pan.setTargetAtTime(d.p*.7,f,.08)}if(!this.skid){let e=i.createBufferSource();e.buffer=this.noise,e.loop=!0;let t=i.createBiquadFilter();t.type=`bandpass`,t.frequency.value=1700,t.Q.value=5;let n=i.createGain();n.gain.value=0,e.connect(t).connect(n).connect(this.master),e.start(),this.skid={g:n}}let o=e.vehicles[n],s=r&&o?.alive&&o.grounded>1?Math.max(0,Math.min(1,(o.slip-4)/9)):0;this.skid.g.gain.setTargetAtTime(s*.2,i.currentTime,.05)}};function ty(e,t,n){let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,0x4bf19f61);return r=Math.imul(r^r>>>13,0x41c64e6d),((r^=r>>>16)>>>0)/4294967296}var ny=class{S;cache=new Map;constructor(e){this.S=e}value(e,t,n){let r=this.S,i=new Float32Array(r*r);for(let a=0;a<r;a++){let o=a/r*t,s=Math.floor(o),c=o-s;c=c*c*c*(c*(c*6-15)+10);for(let o=0;o<r;o++){let l=o/r*e,u=Math.floor(l),d=l-u;d=d*d*d*(d*(d*6-15)+10);let f=(u+1)%e,p=(s+1)%t,m=ty(u,s,n),h=ty(f,s,n),g=ty(u,p,n),_=ty(f,p,n);i[a*r+o]=(m+(h-m)*d)*(1-c)+(g+(_-g)*d)*c}}return i}fbm(e,t=e,n=4,r=1){let i=`f${e},${t},${n},${r}`,a=this.cache.get(i);if(a)return a;let o=this.S*this.S,s=new Float32Array(o),c=.5,l=0;for(let i=0;i<n;i++){let n=e<<i,a=t<<i;if(n>this.S/2||a>this.S/2)break;let u=this.value(n,a,r+i*17);for(let e=0;e<o;e++)s[e]+=u[e]*c;l+=c,c*=.5}for(let e=0;e<o;e++)s[e]/=l;return this.cache.set(i,s),s}cells(e,t=5){let n=`w${e},${t}`,r=this.cache.get(n);if(r)return[r,this.cache.get(n+`e`),this.cache.get(n+`i`)];let i=this.S,a=new Float32Array(i*i),o=new Float32Array(i*i),s=new Float32Array(i*i);for(let n=0;n<i;n++)for(let r=0;r<i;r++){let c=r/i*e,l=n/i*e,u=Math.floor(c),d=Math.floor(l),f=9,p=9,m=0;for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++){let i=(u+r+e)%e,a=(d+n+e)%e,o=u+r+ty(i,a,t)-c,s=d+n+ty(i,a,t+9)-l,h=o*o+s*s;h<f?(p=f,f=h,m=ty(i,a,t+31)):h<p&&(p=h)}let h=n*i+r;a[h]=Math.min(1,Math.sqrt(f)),o[h]=Math.sqrt(p)-Math.sqrt(f),s[h]=m}return this.cache.set(n,a),this.cache.set(n+`e`,o),this.cache.set(n+`i`,s),[a,o,s]}white(e=3){let t=`r${e}`,n=this.cache.get(t);if(!n){let r=this.S;n=new Float32Array(r*r);for(let t=0;t<r;t++)for(let i=0;i<r;i++)n[t*r+i]=ty(i,t,e);this.cache.set(t,n)}return n}},ry=ty,iy={plain:0,asphalt:1,grass:2,dirt:3,brick:4,plaster:5,roof:6,wood:7,metal:8,concrete:9,paving:10,leaf:11,tarp:12,paint:13,crate:14,rice:15,iRocket:16,iHoming:17,iMine:18,iRepair:19,iTurbo:20,thatch:21,trim:22,glass:23,chrome:24,rubber:25,lampW:26,lampR:27,bark:28,palmbark:29,leafs:30,frond:31,roadpaint:32,cloth:33,mud:34,cracked:35},ay=36,oy=e=>e<0?0:e>1?1:e,J=(e,t,n)=>{let r=oy((n-e)/(t-e));return r*r*(3-2*r)},sy=(e,t,n)=>e+(t-e)*n,cy=(e,t,n,r)=>{e.r=t,e.g=n,e.b=r},ly=(e,t,n,r,i,a)=>{e.r=sy(e.r,t,a),e.g=sy(e.g,n,a),e.b=sy(e.b,r,a),e.tint=sy(e.tint,i,a)},uy={iRocket:[`.....#.....`,`....###....`,`....###....`,`...#####...`,`...#####...`,`...#####...`,`...#####...`,`..#######..`,`.##.###.##.`,`.#..#.#..#.`,`....#.#....`],iHoming:[`....###....`,`..##.#.##..`,`.#...#...#.`,`.#...#...#.`,`#.........#`,`####.#.####`,`#.........#`,`.#...#...#.`,`.#...#...#.`,`..##.#.##..`,`....###....`],iMine:[`...#####...`,`...#...#...`,`....###....`,`..#######..`,`.#########.`,`.#########.`,`.#########.`,`.#########.`,`..#######..`,`..#######..`,`...#####...`],iRepair:[`.##.....##.`,`.###...###.`,`..###.###..`,`...#####...`,`....###....`,`...#####...`,`..###.###..`,`.###...###.`,`###.....###`,`##.......##`,`...........`],iTurbo:[`......##...`,`.....##....`,`....##.....`,`...###.....`,`..#######..`,`.....###...`,`.....##....`,`....##.....`,`...##......`,`..##.......`,`...........`]};async function dy(e,t,n){let r=new ny(e),i=256/e,a=r.fbm(4,4,6,1),o=r.fbm(8,8,5,2),s=r.fbm(16,16,4,3),c=r.fbm(32,32,3,4),l=r.fbm(3,3,6,11),u=r.fbm(48,3,3,6),d=r.fbm(3,48,3,7),f=r.white(3),[p,h,g]=r.cells(8),[_,,v]=r.cells(20,8),[y,,x]=r.cells(40,12);await fy();let C=(t,n,r)=>t[((r|0)%e+e)%e*e+((n|0)%e+e)%e],w={plain:{k:.5,fn:(e,t,n,r)=>{r.h=c[n]*.15;let i=.94+o[n]*.1;cy(r,i,i,i),r.rough=.52+s[n]*.2}},trim:{k:1,fn:(e,t,n,r)=>{r.h=f[n]*.12,cy(r,1,1,1),r.rough=.48+s[n]*.22}},glass:{k:0,fn:(e,t,n,r)=>{cy(r,1,1,1),r.rough=.05+J(.55,.8,o[n])*.1,r.metal=.55}},cracked:{k:2.2,fn:(t,n,r,i)=>{let a=Math.max(J(.09,.02,h[r]),J(.07,.02,C(h,r%e*2,(r/e|0)*2))*.85);i.h=a*.5+g[r]*.3,cy(i,.55,.6,.64),ly(i,.95,1,1,0,a*.9),i.rough=sy(.12,.7,a),i.metal=.4*(1-a)}},chrome:{k:.3,fn:(e,t,n,r)=>{r.h=d[n]*.1,cy(r,1,1,1),r.rough=.16+o[n]*.16,r.metal=1}},lampW:{k:1.5,fn:(e,t,n,r)=>{r.h=Math.abs(e*i%32-16)/16*.3+Math.abs(t*i%32-16)/16*.3,cy(r,1,1,1),r.rough=.1,r.glow=1}},lampR:{k:1.5,fn:(e,t,n,r)=>{r.h=Math.hypot(e*i%16-8,t*i%16-8)/11*.5,cy(r,1,1,1),r.rough=.12,r.glow=.5}},rubber:{k:3,fn:(e,t,n,r)=>{let a=e*i,l=t*i;r.h=J(3,6,Math.abs((a+Math.abs(l*2%128-64))%32-16))*.6+c[n]*.08,cy(r,1,1,1),r.rough=.86+s[n]*.12,ly(r,.3,.26,.2,.4,J(.5,.75,o[n])*.5)}},asphalt:{k:1.3,fn:(e,t,n,r)=>{let i=1-y[n],c=J(.045,0,h[n])*J(.5,.62,a[n]);r.h=i*.42+s[n]*.25-c*.9;let u=.8+x[n]*.2*i+(o[n]-.5)*.34;cy(r,u*1.02,u,u*.98);let d=J(.6,.66,l[n]);ly(r,.5,.5,.52,1,d*.7),ly(r,.2,.18,.16,.5,c),ly(r,.62,.54,.42,.4,J(.58,.82,o[n])*.35),r.rough=sy(.9-i*.12,.58,d*.7)}},grass:{k:1.7,fn:(e,t,n,r)=>{let c=Math.max(C(u,e+o[n]*50/i,t),C(d,e,t+o[n]*50/i));r.h=c*.8+s[n]*.3;let l=J(.35,.7,a[n]);cy(r,sy(.78,1.12,l)*(.55+c*.75),sy(.92,1,l)*(.55+c*.75),sy(.7,.62,l)*(.55+c*.7)),ly(r,.9,.55,.9,0,J(.62,.78,o[n])*.5),r.rough=.9,r.sss=.25}},dirt:{k:1.7,fn:(e,t,n,r)=>{let i=J(.55,.15,_[n])*J(.55,.7,v[n]);r.h=o[n]*.55+c[n]*.2+i*.22;let a=.68+o[n]*.5+(c[n]-.5)*.2;cy(r,a*1.03,a*.98,a*.92),ly(r,.62,.58,.52,.3,i*.7),r.rough=.93-i*.2}},mud:{k:2.4,fn:(e,t,n,r)=>{r.h=o[n]*.7+s[n]*.3;let i=.66+o[n]*.45;cy(r,i,i*.96,i*.88),r.rough=.35+s[n]*.5}},rice:{k:2.6,fn:(e,t,n,r)=>{let a=Math.sin(e*i/32*Math.PI*2)*.5+.5;r.h=a*.55+s[n]*.35;let c=.6+o[n]*.45+a*.1;cy(r,c,c,c*.9),r.rough=sy(.22,.85,a)}},brick:{k:3,fn:(e,t,n,r)=>{let a=e*i,o=t*i,l=o/32|0,u=l&1?32:0,d=(a+u)/64|0,f=(a+u)%64,p=o%32,m=J(3.4,1.6,Math.min(f,64-f,p,32-p)+(c[n]-.5)*3),h=ry(d%4,l,77);r.h=(1-m)*(.7+h*.14)+c[n]*.16;let g=.74+h*.42+(s[n]-.5)*.3;cy(r,g,g*(.94+h*.08),g*.95),ly(r,.62,.59,.54,.1,m),r.rough=.88}},plaster:{k:1.5,fn:(e,t,n,r)=>{let i=J(.02,0,h[n])*J(.56,.64,a[n]),d=J(.68,.7,l[n]);r.h=c[n]*.16+s[n]*.12-i*.6-d*.35;let f=.9+o[n]*.14;cy(r,f,f,f),ly(r,.45,.42,.36,.5,J(.55,.85,u[n])*J(.3,.7,a[n])*.42),ly(r,.64,.58,.5,.15,d*.85),ly(r,.2,.18,.15,.3,i),r.rough=.84+d*.1}},roof:{k:4.6,fn:(e,t,n,r)=>{let o=e*i,l=t*i,u=l/32|0,d=(o+(u&1)*16)%32,f=l%32/32,p=ry((o+(u&1)*16)/32|0,u,9),m=Math.sin(d/32*Math.PI),h=J(0,.1,f);r.h=m*.5+(1-f)*.42*h+c[n]*.07;let g=.72+p*.42+(s[n]-.5)*.26;cy(r,g,g*(.92+p*.1),g*.94),ly(r,.2,.24,.12,0,J(.56,.74,a[n])*(1-m*.6)*.75),r.rough=.72+s[n]*.2,r.ao=.55+.45*h*(.5+m*.5)}},wood:{k:2.4,fn:(e,t,n,r)=>{let o=e*i,s=t*i,c=o/64|0,l=Math.min(o%64,64-o%64),d=ry(c,0,5),f=C(u,e+Math.sin(s*.05+c*3)*5/i+c*31,t+c*47),p=J(2.6,.8,l),m=J(3.2,1.6,Math.hypot(o%64-12,s%128-14))+J(3.2,1.6,Math.hypot(o%64-52,s%128-14));r.h=.7+f*.3-p*.9+m*.1;let h=.56+d*.3+f*.5;cy(r,h,h*.95,h*.88),ly(r,.5,.49,.47,.35,J(.55,.8,a[n])*.45),ly(r,.12,.08,.05,.3,p),ly(r,.25,.2,.18,0,m),r.rough=.74-f*.12,r.metal=m*.6}},metal:{k:3.4,fn:(e,t,n,r)=>{let l=Math.sin(e*i/32*Math.PI*2),d=J(.66,.77,a[n]+(s[n]-.5)*.3+(l<-.5?.05:0));r.h=l*.34+.4+d*(c[n]-.3)*.3;let f=.9+o[n]*.16;cy(r,f,f,f),ly(r,.52,.26,.12,.05,d*.9),ly(r,.24,.12,.07,0,d*J(.5,.8,s[n])),ly(r,.46,.4,.32,.4,J(.6,.85,u[n])*.35),r.rough=sy(.38+o[n]*.16,.94,d),r.metal=.12*(1-d)}},concrete:{k:1.9,fn:(e,t,n,r)=>{let u=e*i,d=t*i,f=Math.min(u,256-u,d,256-d),p=J(.16,.06,y[n])*J(.6,.8,x[n]);r.h=.5+o[n]*.16+c[n]*.1-J(3.5,1,f)*.5-p*.5;let m=.8+(a[n]-.5)*.36+(s[n]-.5)*.2;cy(r,m*1.01,m,m*.97),ly(r,.34,.34,.27,.3,J(.56,.8,l[n])*.5),ly(r,.25,.24,.22,.3,J(3.5,1,f)*.8+p*.5),r.rough=.8+s[n]*.14}},paving:{k:3.4,fn:(e,t,n,r)=>{let o=e*i,l=t*i,u=l/32|0,d=u&1?32:0,f=((o+d)/64|0)%4,p=(o+d)%64,m=l%32,h=J(3.2,1.4,Math.min(p,64-p,m,32-m)+(c[n]-.5)*2),g=ry(f,u,21);r.h=(1-h)*(.62+g*.2)+c[n]*.12;let _=.72+g*.44+(s[n]-.5)*.24;cy(r,_,_*(.96+(g-.5)*.1),_),ly(r,.22,.25,.13,0,h*J(.35,.6,a[n])),ly(r,.4,.34,.27,.1,h*J(.65,.4,a[n])),r.rough=sy(.74+g*.14,.95,h)}},leaf:{k:4,fn:(e,t,n,r)=>{r.h=(1-_[n])*.9;let i=.5+(1-_[n])*.55+v[n]*.24;cy(r,i*(.9+v[n]*.25),i,i*.82),r.rough=.56+s[n]*.2,r.sss=.8,r.ao=.45+.55*J(.75,.2,_[n])}},tarp:{k:1.8,fn:(e,t,n,r)=>{let o=e*i/64|0,c=Math.min(e*i%64,64-e*i%64);r.h=a[n]*1.1+((e^t)&1)*.04+J(2.5,.5,c)*.1,cy(r,1,1,1),o&1&&(cy(r,.96,.94,.88),r.tint=0),ly(r,.42,.37,.3,.2,J(.55,.85,l[n])*.35),r.rough=.55+s[n]*.2,r.sss=.75}},cloth:{k:1.2,fn:(e,t,n,r)=>{r.h=o[n]*.8+((e^t)&1)*.05;let i=.94+s[n]*.1;cy(r,i,i,i),r.rough=.72,r.sss=.9}},paint:{k:.35,fn:(t,n,r,i)=>{let s=J(.84,.94,C(d,r%e,r/e|0))*J(.5,.64,a[r]);i.h=c[r]*.1;let l=.97+o[r]*.05;cy(i,l,l,l),ly(i,.5,.42,.32,.5,J(.58,.9,a[r])*.25),ly(i,.72,.72,.72,.2,s*.5),i.rough=.3+J(.5,.9,a[r])*.22+s*.2,i.metal=.08}},thatch:{k:3.2,fn:(e,t,n,r)=>{let a=C(u,e,t+Math.sin(e*.7)*6),o=t*i%64/64;r.h=a*.8+(1-o)*.35;let s=.5+a*.72;cy(r,s,s*.95,s*.84),r.rough=.92,r.sss=.25,r.ao=.5+.5*J(0,.3,o)}},bark:{k:4.5,fn:(e,t,n,r)=>{let s=C(u,e+o[n]*24/i,t);r.h=s;let c=.45+s*.85;cy(r,c,c*.96,c*.9),ly(r,.3,.36,.18,0,J(.58,.75,a[n])*.55),r.rough=.93}},palmbark:{k:4,fn:(e,t,n,r)=>{let a=t*i%32/32;r.h=(1-a)*.7+u[n]*.35;let o=.58+(1-a)*.3+u[n]*.3;cy(r,o,o*.97,o*.92),r.rough=.92,r.ao=.5+.5*J(1,.8,a)}},roadpaint:{k:1,fn:(e,t,n,r)=>{r.h=(1-y[n])*.3,cy(r,.95,.95,.95),ly(r,.55,.53,.5,1,s[n]*.35),r.rough=.6,r.tint=J(.68,.56,o[n]*.6+s[n]*.5-(1-y[n])*.06)}},leafs:{k:2.2,fn:(e,t,n,r)=>{let a=e*i-128,o=t*i-128,c=0,l=0,u=0;for(let e=0;e<26;e++){let t=e*2.399,n=Math.sqrt((e+.5)/26)*96,r=Math.cos(t)*n,i=Math.sin(t)*n,s=t+.7*Math.sin(e*5.1),d=a-r,f=o-i,p=(d*Math.cos(s)+f*Math.sin(s))/32,m=(-d*Math.sin(s)+f*Math.cos(s))/(15*(1-p*.35)),h=1-p*p-m*m;if(h>0){let t=h*.3+e*.03;t>c&&(c=t,l=1-Math.abs(m),u=ry(e,3,8))}}r.tint=+(c>0),r.h=c*.7+l*.2;let d=.66+u*.5+(l>.9?.16:0);cy(r,d*(.9+u*.3),d,d*.74),r.rough=.48+s[n]*.16,r.sss=1,r.ao=.6+.4*oy(c*1.3)}},frond:{k:2.4,fn:(t,n,r,a)=>{let o=t/e,c=n*i+o*46,l=c/16%1,u=c/16|0,d=.44*(1-o*.75),f=Math.abs(l-.5),p=ry(u%16,2,4),m=.82+p*.18,h=+(o<.06);a.tint=h||f<d&&o<m?1:0,a.h=(1-f*2)*.6+h*.4;let g=.72+p*.34+(f<.06?.18:0);cy(a,g*(.95+o*.35),g,g*.72),a.rough=.44+s[r]*.14,a.sss=1}}},T=(e,t,n,r)=>{let l=e*i,u=t*i,d=J(26,23,Math.min(l,u,255-l,255-u)),f=J(7,5,Math.hypot(Math.min(l,255-l)-12,Math.min(u,255-u)-12));r.h=d*.5+f*.3+c[n]*.05;let p=sy(.16,.9,d)+(o[n]-.5)*.12;cy(r,p,p,p),r.rough=sy(.5,.32,d)+s[n]*.12,r.metal=d*.5,ly(r,.35,.3,.25,.5,J(.6,.8,a[n])*.4*d)};w.crate={k:3,fn:T};for(let[e,t]of Object.entries(uy))w[e]={k:3,fn:(e,n,r,a)=>{T(e,n,r,a);let o=Math.floor((e*i-40)/16),s=10-Math.floor((n*i-40)/16);t[s]?.[o]===`#`&&(cy(a,1,1,1),a.glow=.9,a.h+=.25,a.rough=.3,a.metal=0,a.tint=.35)}};let E=new Uint8Array(e*e*4*ay),D=new Uint8Array(E.length),ee=new Uint8Array(E.length),O=new Float32Array(e*e),k=new Float32Array(e*e),A={h:0,r:1,g:1,b:1,tint:1,rough:.6,metal:0,sss:0,glow:0,ao:1},te=e=>{let t=oy(e);return(t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055)*255},ne=new Uint8Array(1025);for(let e=0;e<=1024;e++)ne[e]=te(e/1024*1.35)|0;let re=e=>ne[Math.min(1024,Math.max(0,e/1.35*1024))|0],j=0;for(let[t,r]of Object.entries(w)){let i=iy[t]*e*e*4;for(let t=0;t<e;t++)for(let n=0;n<e;n++){let a=t*e+n,o=i+a*4;A.h=0,A.r=A.g=A.b=A.tint=1,A.rough=.6,A.metal=A.sss=A.glow=0,A.ao=1,r.fn(n,t,a,A),O[a]=A.h,k[a]=A.ao,E[o]=re(A.r),E[o+1]=re(A.g),E[o+2]=re(A.b),E[o+3]=oy(A.tint)*255,D[o+2]=oy(A.sss)*255,D[o+3]=oy(A.glow)*255,ee[o+1]=oy(A.rough)*255,ee[o+2]=oy(A.metal)*255,ee[o+3]=oy(A.h)*255}let a=r.k*(e/128);for(let t=0;t<e;t++){let n=(t+e-1)%e*e,o=(t+1)%e*e,s=t*e,c=(t+e-3)%e*e,l=(t+3)%e*e;for(let t=0;t<e;t++){let u=(t+e-1)%e,d=(t+1)%e,f=i+(s+t)*4,p=O[s+t],m=(O[s+u]-O[s+d])*a,h=(O[n+t]-O[o+t])*a,g=1/Math.sqrt(m*m+h*h+1);D[f]=(m*g*.5+.5)*255,D[f+1]=(h*g*.5+.5)*255;let _=(O[s+(t+e-3)%e]+O[s+(t+3)%e]+O[c+t]+O[l+t])/4;ee[f]=oy(k[s+t]*(1-Math.max(0,_-p)*Math.min(1.5,r.k*.5)))*255}}n(++j/ay),j%4==0&&await fy()}let ie=(n,r)=>{let i=new br(n,e,e,ay);return i.wrapS=i.wrapT=m,i.magFilter=b,i.minFilter=S,i.generateMipmaps=!0,i.anisotropy=t,r&&(i.colorSpace=tn),i.needsUpdate=!0,i},ae=new Uint8Array(e*e*4),oe=r.fbm(4,4,7,41),se=r.fbm(8,8,6,42),ce=r.fbm(16,16,5,43);for(let t=0;t<e*e;t++)ae[t*4]=oe[t]*255,ae[t*4+1]=se[t]*255,ae[t*4+2]=ce[t]*255,ae[t*4+3]=p[t]*255;let le=new Ts(ae,e,e);return le.wrapS=le.wrapT=m,le.magFilter=b,le.minFilter=S,le.generateMipmaps=!0,le.needsUpdate=!0,{albedo:ie(E,!0),normal:ie(D,!1),orm:ie(ee,!1),noise:le}}var fy=()=>new Promise(e=>setTimeout(e,0)),py=2048,my=1024,hy={},gy=null,_y={warung:{text:`WARUNG BU TINI`,w:512,h:96,bg:`#d7263d`,fg:`#ffffff`,sub:`nasi rames - es teh - kopi`,edge:`#ffc914`},warung2:{text:`PECEL LELE`,w:512,h:96,bg:`#ffc914`,fg:`#b3152b`,sub:`ayam - bebek - sambal gila`,edge:`#17a05e`},warung3:{text:`TAMBAL BAN`,w:512,h:96,bg:`#1b1b24`,fg:`#ffc914`,sub:`24 jam - tubles - isi angin`,edge:`#d7263d`},spbu:{text:`POM BENSIN`,w:512,h:96,bg:`#1f4e9e`,fg:`#ffffff`,sub:`mulai dari nol ya`,edge:`#ffc914`},toko:{text:`TOKO SUMBER REJO`,w:512,h:96,bg:`#17a05e`,fg:`#fff6c9`,sub:`sembako - pulsa - petasan`,edge:`#ffc914`},pasar:{text:`PASAR SIMPANG 4`,w:512,h:96,bg:`#1f4e9e`,fg:`#ffc914`,edge:`#ffffff`},terminal:{text:`TERMINAL`,w:512,h:96,bg:`#17a05e`,fg:`#ffffff`,sub:`hati-hati calo`,edge:`#ffffff`},kampung:{text:`KAMPUNG RUKUN`,w:512,h:96,bg:`#d7263d`,fg:`#ffffff`,sub:`ngebut benjol`,edge:`#ffffff`},angkot:{text:`08`,w:128,h:64,bg:`#ffffff`,fg:`#b3152b`,sub:`PASAR-PP`},angkotBack:{text:`DOA IBU`,w:256,h:64,bg:`#101018`,fg:`#ffc914`},truk1:{text:`PULANG MALU`,w:512,h:96,bg:`#1f4e9e`,fg:`#ffc914`,sub:`tak pulang rindu`,edge:`#d7263d`,style:`stripe`},truk2:{text:`UTAMAKAN SELAMAT`,w:512,h:64,bg:`#d7263d`,fg:`#ffffff`},bus:{text:`MALAM JAYA`,w:512,h:96,bg:`#00000000`,fg:`#ffc914`},busTop:{text:`LINTAS MALAM`,w:256,h:48,bg:`#0c0c12`,fg:`#ff9f1c`},pikap:{text:`SAYUR SEGAR`,w:256,h:64,bg:`#17a05e`,fg:`#ffffff`},plate:{text:`B 1945 VG`,w:128,h:48,bg:`#f4f4f0`,fg:`#14141a`},bentor:{text:`PELAN ASAL SAMPAI`,w:256,h:64,bg:`#17a05e`,fg:`#ffffff`},odong:{text:`ODONG CERIA`,w:512,h:96,bg:`#d7263d`,fg:`#ffc914`,edge:`#ffffff`},taksi:{text:`TAKSI`,w:128,h:48,bg:`#fff3c4`,fg:`#14141a`},box0:{text:`PAKET KILAT`,w:512,h:96,bg:`#d7263d`,fg:`#ffffff`,sub:`sampainya minggu depan`,edge:`#ffc914`},box1:{text:`ROTI HANGAT`,w:512,h:96,bg:`#ffc914`,fg:`#8a2b12`,sub:`hangat waktu berangkat`,edge:`#ffffff`},tangki:{text:`AWAS MELEDAK`,w:512,h:96,bg:`#d7263d`,fg:`#ffffff`,sub:`jaga jarak, kayak sama mantan`,edge:`#ffffff`},kaki5:{text:`BAKSO`,w:256,h:64,bg:`#1f4e9e`,fg:`#ffffff`},ad0:{text:`JAMU KUAT`,w:512,h:256,bg:`#17a05e`,fg:`#ffc914`,sub:`sekali teguk, turbo!`,edge:`#ffffff`,style:`stripe`},ad1:{text:`KERUPUK RAJA`,w:512,h:256,bg:`#d7263d`,fg:`#ffffff`,sub:`kriuknya sampai tetangga`,edge:`#ffc914`,style:`stripe`},ad2:{text:`SERVIS TV`,w:512,h:256,bg:`#1f4e9e`,fg:`#ffffff`,sub:`rusak dikit jadi rusak banget`,edge:`#ffc914`},zebra:{text:``,w:128,h:128,bg:`#00000000`,fg:`#e9e7dc`,style:`check`}},vy=1,yy=e=>e<=4?e:Math.round(e*vy),by=new Map([[0xc9ccd2,`chrome`],[0xb9bcc4,`chrome`],[2434347,`rubber`],[3026485,`trim`],[1710624,`trim`],[1052692,`trim`],[921106,`trim`],[2369067,`trim`],[3882822,`trim`],[0xfff3c4,`lampW`],[0xe0263a,`lampR`],[0xff9f1c,`lampW`],[0xfff8dc,`lampW`],[7208842,`lampW`],[3561067,`glass`],[3493982,`glass`],[1581096,`glass`]]),xy=new H,Sy=new z,Cy=new z,wy=new z,Ty=new z,Ey=new z,e2=new z,t2=class{pos=[];nor=[];col=[];uv=[];lay=[];win=[];sway=0;sPos=[];sNor=[];sUv=[];parts=[];part(e,t,n,r,i,a){let o=this.pos.length/3,s=this.sPos.length/3;a(),Sy.set(...n).applyMatrix4(this.m),this.parts.push({name:e,zone:t,hinge:[Sy.x,Sy.y,Sy.z],axis:r,droop:i,v0:o,v1:this.pos.length/3,s0:s,s1:this.sPos.length/3})}tessellate(e){let t=(t,n,r)=>{let i=t.map(()=>[]),a=t[0].length/9,o=this.parts.map(e=>(r===`v`?e.v0:e.s0)/3),s=this.parts.map(e=>(r===`v`?e.v1:e.s1)/3),c=(e,t)=>e.map((e,n)=>e.map((e,r)=>(e+t[n][r])/2)),l=(t,n)=>Math.hypot(t[0][0]-n[0][0],t[0][1]-n[0][1],t[0][2]-n[0][2])>e,u=(...e)=>{for(let t of e)t.forEach((e,t)=>i[t].push(...e))},d=(e,t,n,r)=>{let i=r<6&&l(e,t),a=r<6&&l(t,n),o=r<6&&l(n,e),s=r+1;if(i&&a&&o){let r=c(e,t),i=c(t,n),a=c(n,e);d(e,r,a,s),d(r,t,i,s),d(a,i,n,s),d(r,i,a,s)}else if(i&&a){let r=c(e,t),i=c(t,n);d(r,t,i,s),d(e,r,i,s),d(e,i,n,s)}else if(a&&o){let r=c(t,n),i=c(n,e);d(i,r,n,s),d(e,t,r,s),d(e,r,i,s)}else if(o&&i){let r=c(e,t),i=c(n,e);d(e,r,i,s),d(r,t,n,s),d(r,n,i,s)}else if(i){let r=c(e,t);d(e,r,n,s),d(r,t,n,s)}else if(a){let r=c(t,n);d(e,t,r,s),d(e,r,n,s)}else if(o){let r=c(n,e);d(e,t,r,s),d(r,t,n,s)}else u(e,t,n)};for(let e=0;e<a;e++){this.parts.forEach((t,n)=>{o[n]===e&&(r===`v`?t.v0=i[0].length/3:t.s0=i[0].length/3)});let a=[0,1,2].map(r=>t.map((t,i)=>t.slice((e*3+r)*n[i],(e*3+r+1)*n[i])));d(a[0],a[1],a[2],0),this.parts.forEach((t,n)=>{s[n]===e+1&&(r===`v`?t.v1=i[0].length/3:t.s1=i[0].length/3)})}return this.parts.forEach((e,t)=>{o[t]===s[t]&&(r===`v`?e.v1=e.v0=0:e.s1=e.s0=0)}),i};if([this.pos,this.nor,this.col,this.uv,this.lay,this.win]=t([this.pos,this.nor,this.col,this.uv,this.lay,this.win],[3,3,3,2,1,1],`v`),this.sPos.length)[this.sPos,this.sNor,this.sUv]=t([this.sPos,this.sNor,this.sUv],[3,3,2],`s`);else for(let e of this.parts)e.s0=e.s1=0}m=new V;stack=[];push(e,t,n,r=0,i=0,a=0,o=1){this.stack.push(this.m.clone());let s=new V().compose(new z(e,t,n),new er().setFromEuler(new ii(i,r,a,`YXZ`)),new z(o,o,o));return this.m.multiply(s),this}pop(){return this.m=this.stack.pop()??new V,this}quad(e,t,n,r,i,a={}){this.sway=a.wind??0,Sy.set(...e).applyMatrix4(this.m),Cy.set(...t).applyMatrix4(this.m),wy.set(...n).applyMatrix4(this.m),Ty.set(...r).applyMatrix4(this.m);let o=1/(a.scale??2),s=Math.max(Sy.distanceTo(Cy),Ty.distanceTo(wy))*o,c=Math.max(Sy.distanceTo(Ty),Cy.distanceTo(wy))*o,l=a.uv??[0,0,s,0,s,c,0,c],u=a.shade??[1,1,1,1],d=iy[a.tex??by.get(i)??`plain`];a.nrm&&(this.smooth=[a.nrm[0],a.nrm[1],a.nrm[2]]),this.tri(Sy,Cy,wy,i,d,l[0],l[1],l[2],l[3],l[4],l[5],u[0],u[1],u[2]),a.nrm&&(this.smooth=[a.nrm[0],a.nrm[2],a.nrm[3]]),this.tri(Sy,wy,Ty,i,d,l[0],l[1],l[4],l[5],l[6],l[7],u[0],u[2],u[3]),this.smooth=null,this.sway=0}smooth=null;tri(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(Ey.subVectors(t,e),e2.subVectors(n,e),Ey.cross(e2),!(Ey.lengthSq()<1e-12)){Ey.normalize(),xy.setHex(r,tn),this.pos.push(e.x,e.y,e.z,t.x,t.y,t.z,n.x,n.y,n.z);for(let e=0;e<3;e++)this.smooth?(e2.set(...this.smooth[e]).transformDirection(this.m),this.nor.push(e2.x,e2.y,e2.z)):this.nor.push(Ey.x,Ey.y,Ey.z);this.win.push(this.sway,this.sway,this.sway);for(let e of[d,f,p])this.col.push(xy.r*e,xy.g*e,xy.b*e);this.uv.push(a,o,s,c,l,u),this.lay.push(i,i,i)}}triangle(e,t,n,r,i=by.get(r)??`plain`,a=2,o=null){Sy.set(...e).applyMatrix4(this.m),Cy.set(...t).applyMatrix4(this.m),wy.set(...n).applyMatrix4(this.m);let s=Sy.distanceTo(Cy)/a,c=Sy.distanceTo(wy)/a;this.tri(Sy,Cy,wy,r,iy[i],0,0,s,0,s/2,c,1,1,1),o&&this.win.splice(-3,3,...o)}box(e,t,n,r,i,a,o,s={}){let c=r/2,l=i/2,u=a/2,d=c*(s.tx??1),f=u*(s.tz??1),p=s.shear??0,m=s.ao??.8,h=[[e-c,t-l,n-u],[e+c,t-l,n-u],[e+c,t-l,n+u],[e-c,t-l,n+u],[e-d,t+l,n-f+p],[e+d,t+l,n-f+p],[e+d,t+l,n+f+p],[e-d,t+l,n+f+p]],g=[m,m,1,1],_=s.skip??``,v=s.top??o;return _.includes(`n`)||this.quad(h[3],h[2],h[6],h[7],o,{...s,shade:g}),_.includes(`s`)||this.quad(h[1],h[0],h[4],h[5],o,{...s,shade:g}),_.includes(`e`)||this.quad(h[2],h[1],h[5],h[6],o,{...s,shade:g}),_.includes(`w`)||this.quad(h[0],h[3],h[7],h[4],o,{...s,shade:g}),_.includes(`t`)||this.quad(h[7],h[6],h[5],h[4],v,s),_.includes(`b`)||this.quad(h[0],h[1],h[2],h[3],o,{...s,shade:[m*.8,m*.8,m*.8,m*.8]}),this}cyl(e,t,n,r,i,a,o,s,c={}){this.push(e,t,n,0,c.axis===`z`?Math.PI/2:0,c.axis===`x`?-Math.PI/2:0);let l=c.ao??.85;o=yy(o);let u=Math.hypot(a,r-i)||1,d=(r-i)/u,f=a/u,p=1/(c.scale??2),m=Math.max(1,Math.round(Math.PI*(r+i)*p))/o,h=Math.max(a,Math.abs(r-i))*p;for(let e=0;e<o;e++){let t=e/o*Math.PI*2,n=(e+1)/o*Math.PI*2,u=Math.sin(t),p=Math.cos(t),g=Math.sin(n),_=Math.cos(n);this.quad([u*r,-a/2,p*r],[g*r,-a/2,_*r],[g*i,a/2,_*i],[u*i,a/2,p*i],s,{...c,shade:[l,l,1,1],uv:o<5?void 0:[e*m,0,(e+1)*m,0,(e+1)*m,h,e*m,h],nrm:o<5?void 0:[[u*f,d,p*f],[g*f,d,_*f],[g*f,d,_*f],[u*f,d,p*f]]}),c.caps!==!1&&(i>.01&&this.triangle([0,a/2,0],[u*i,a/2,p*i],[g*i,a/2,_*i],c.top??s,c.tex,c.scale),r>.01&&this.triangle([0,-a/2,0],[g*r,-a/2,_*r],[u*r,-a/2,p*r],s,c.tex,c.scale))}return this.pop()}ball(e,t,n,r,i,a={}){let o=yy(a.seg??6),s=Math.max(3,o/2|0),c=a.sy??1,l=(i,l)=>{let u=i/s*Math.PI,d=l%o/o*Math.PI*2+(i&1)*(Math.PI/o),f=1+(a.rough??0)*Math.sin(l%o*12.9+i*78.2+(a.seed??0)*3.1);return[e+Math.sin(u)*Math.sin(d)*r*f,t+Math.cos(u)*r*c*f,n+Math.sin(u)*Math.cos(d)*r*f]};for(let r=0;r<s;r++)for(let u=0;u<o;u++){let o=.72+.28*(1-r/s),d=.72+.28*(1-(r+1)/s),f=[l(r+1,u),l(r+1,u+1),l(r,u+1),l(r,u)],p=f.map(r=>{let i=r[0]-e,a=(r[1]-t)/(c*c),o=r[2]-n,s=Math.hypot(i,a,o)||1;return[i/s,a/s,o/s]});this.quad(...f,i,{tex:a.tex,wind:a.wind,shade:[d,d,o,o],nrm:a.rough&&a.rough>.2?void 0:[p[0],p[1],p[2],p[3]]})}}hull(e,t,n={}){let r=e.length,i=Sl.triangulateShape(e.map(e=>new R(e[0],e[1])),[]),a=Math.min(...e.map(e=>e[1])),o=Math.max(...e.map(e=>e[1])),s=n.ao??.72,c=e=>s+(1-s)*((e-a)/Math.max(.01,o-a)),l=iy[n.tex??`paint`],u=1/(n.scale??2),d=n.bevel??.05,f=e.map((t,n)=>{let i=e[(n+1)%r],a=Math.hypot(i[0]-t[0],i[1]-t[1])||1;return[(i[1]-t[1])/a,-(i[0]-t[0])/a]}),p=(e,t)=>{let n=f[(e+r-1)%r],i=f[e];if(n[0]*i[0]+n[1]*i[1]<.55)return f[t];let a=Math.hypot(n[0]+i[0],n[1]+i[1])||1;return[(n[0]+i[0])/a,(n[1]+i[1])/a]},m=e.map((e,t)=>{let n=f[(t+r-1)%r],i=f[t],a=Math.max(.35,1+n[0]*i[0]+n[1]*i[1]);return[e[0]-(n[0]+i[0])/a*d,e[1]-(n[1]+i[1])/a*d,e[2]]});for(let e of i)for(let n of[1,-1]){let[r,i,a]=(n>0?[e[0],e[2],e[1]]:[e[0],e[1],e[2]]).map(e=>m[e]);Sy.set(r[2]*n,r[1],r[0]).applyMatrix4(this.m),Cy.set(i[2]*n,i[1],i[0]).applyMatrix4(this.m),wy.set(a[2]*n,a[1],a[0]).applyMatrix4(this.m),this.tri(Sy,Cy,wy,t,l,r[0]*u,r[1]*u,i[0]*u,i[1]*u,a[0]*u,a[1]*u,c(r[1]),c(i[1]),c(a[1]))}for(let i=0;i<r;i++){let a=(i+1)%r,o=e[i],s=e[a],l=n.colors?.[i],u=c(o[1]),f=c(s[1]),h=p(i,i),g=p(a,i),_=o[2]-d,v=s[2]-d,y=[0,h[1],h[0]],b=[0,g[1],g[0]],x=n.tex??`paint`;l!==null&&this.quad([-_,o[1],o[0]],[_,o[1],o[0]],[v,s[1],s[0]],[-v,s[1],s[0]],l??t,{...n,tex:x,shade:[u,u,f,f],nrm:[y,y,b,b]});let S=m[i],C=m[a],w=[1,0,0],T=[-1,0,0],E=l??t;this.quad([_,o[1],o[0]],[S[2],S[1],S[0]],[C[2],C[1],C[0]],[v,s[1],s[0]],E,{...n,tex:x,shade:[u,u,f,f],nrm:[y,w,w,b]}),this.quad([-S[2],S[1],S[0]],[-_,o[1],o[0]],[-v,s[1],s[0]],[-C[2],C[1],C[0]],E,{...n,tex:x,shade:[u,u,f,f],nrm:[T,y,b,T]})}}sign(e,t,n,r,i,a,o=0,s=0){let c=hy[e];if(!c)return;this.push(t,n,r,o,s);let l=[[-i/2,-a/2,0],[i/2,-a/2,0],[i/2,a/2,0],[-i/2,a/2,0]],u=[[c.u0,c.v0],[c.u1,c.v0],[c.u1,c.v1],[c.u0,c.v1]];Sy.set(0,0,1).transformDirection(this.m);for(let e of[0,1,2,0,2,3])Cy.set(...l[e]).applyMatrix4(this.m),this.sPos.push(Cy.x,Cy.y,Cy.z),this.sNor.push(Sy.x,Sy.y,Sy.z),this.sUv.push(u[e][0],u[e][1]);this.pop()}get triangles(){return this.pos.length/9+this.sPos.length/9}geometry(){let e=new es;return e.setAttribute(`position`,new ho(this.pos,3)),e.setAttribute(`normal`,new ho(this.nor,3)),e.setAttribute(`tint`,new ho(this.col,3)),e.setAttribute(`tuv`,new ho(this.uv,2)),e.setAttribute(`layer`,new ho(this.lay,1)),e.setAttribute(`wind`,new ho(this.win,1)),e}signGeometry(){if(!this.sPos.length)return null;let e=new es;return e.setAttribute(`position`,new ho(this.sPos,3)),e.setAttribute(`normal`,new ho(this.sNor,3)),e.setAttribute(`uv`,new ho(this.sUv,2)),e}},n2=new od(-1,1,1,-1,0,1),r2=new es;r2.setAttribute(`position`,new ho([-1,-1,0,3,-1,0,-1,3,0],3)),r2.setAttribute(`uv`,new ho([0,0,2,0,0,2],2));var i2=new Cs(r2,new ds);i2.frustumCulled=!1;var a2=new ra;a2.add(i2);function o2(e,t,n){i2.material=t;let r=e.autoClear;e.autoClear=!1,e.setRenderTarget(n),e.render(a2,n2),e.autoClear=r}var s2=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,c2=new z(-.2,.43,.9).normalize(),l2=[.0058,.0135,.0331],u2=[65e-5,.001881,85e-6],d2=20,f2=`
  const float PI = 3.14159265;
  const float RE = 6360., RA = 6420.;
  const vec3 BR = vec3(${l2.join(`,`)}); const float BM = 0.0052; const vec3 OZ = vec3(${u2.join(`,`)});
  float top(vec3 o, vec3 d, float R) { float b = dot(o, d), c = dot(o, o) - R * R, h = b * b - c; return h < 0. ? -1. : -b + sqrt(h); }
  float bottom(vec3 o, vec3 d) { float b = dot(o, d), c = dot(o, o) - RE * RE, h = b * b - c; return h < 0. || b > 0. ? -1. : -b - sqrt(h); }
  vec3 dens(float h) { return vec3(exp(-h / 8.), exp(-h / 1.2), max(0., 1. - abs(h - 25.) / 15.)); }
  vec3 atten(vec3 od) { return exp(-(BR * od.x + BM * 1.1 * od.y + OZ * od.z)); }
  // Hamburan Rayleigh + Mie satu kali, ditambah pendekatan hamburan berulang supaya biru langit tidak terlalu gelap
  vec3 scatter(vec3 d, vec3 sun) {
    vec3 o = vec3(0., RE + .05, 0.);
    float g = bottom(o, d), len = g > 0. ? g : top(o, d, RA);
    const int N = 28;
    float mu = dot(d, sun), dt = len / float(N);
    float pr = 3. / (16. * PI) * (1. + mu * mu);
    const float G = .78;
    float pm = 3. / (8. * PI) * ((1. - G * G) * (1. + mu * mu)) / ((2. + G * G) * pow(max(1e-4, 1. + G * G - 2. * G * mu), 1.5));
    vec3 od = vec3(0.), sum = vec3(0.);
    for (int i = 0; i < N; i++) {
      vec3 p = o + d * (float(i) + .5) * dt; float h = length(p) - RE;
      vec3 de = dens(h) * dt; od += de;
      float l = top(p, sun, RA); vec3 os = vec3(0.);
      for (int j = 0; j < 6; j++) { vec3 q = p + sun * (float(j) + .5) * l / 6.; os += dens(length(q) - RE) * l / 6.; }
      vec3 a = atten(od + os), ms = atten(od * .6 + os * .35);
      sum += a * (BR * de.x * pr + vec3(BM) * de.y * pm) + ms * (BR * de.x + BM * de.y * .7) * .055;
    }
    return sum * ${d2.toFixed(1)};
  }
`,p2=`
  vec2 skyUv(vec3 d) { float e = asin(clamp(d.y, -1., 1.)) / 1.5707963; return vec2(atan(d.x, d.z) / 6.2831853 + .5, .5 + .5 * sign(e) * sqrt(abs(e))); }
`,m2=(e,t,n)=>[16,8,0].reduce((r,i)=>r|Math.round((e>>i&255)*(1-n)+(t>>i&255)*n)<<i,0),h2=class{group=new Si;lut;env;envSize;sun=function(){let e=c2.y,t=6360.05,n=-6360.05*e+Math.sqrt(t*t*(e*e-1)+41216400),r=0,i=0,a=0;for(let o=0;o<40;o++){let s=(o+.5)/40*n,c=Math.sqrt(t*t+s*s+2*t*s*e)-6360;r+=Math.exp(-c/8),i+=Math.exp(-c/1.2),a+=Math.max(0,1-Math.abs(c-25)/15)}let o=n/40,s=[0,1,2].map(e=>Math.exp(-(l2[e]*r+.00572*i+u2[e]*a)*o));return new H().setRGB(s[0]*1.06,s[1]*.93,s[2]*.78,nn).multiplyScalar(d2/Math.PI)}();dome;constructor(e,t,n,r){this.lut=new yr(512,256,{type:k,depthBuffer:!1,generateMipmaps:!1,minFilter:b}),this.lut.texture.wrapS=m,o2(e,new su({depthTest:!1,depthWrite:!1,uniforms:{uSun:{value:c2}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`varying vec2 vUv; uniform vec3 uSun; ${f2}
        void main(){ float a = (vUv.x - .5) * 2. * PI, k = vUv.y * 2. - 1., e = sign(k) * k * k * PI * .5;
          vec3 d = vec3(sin(a) * cos(e), sin(e), cos(a) * cos(e)); vec3 c = scatter(normalize(vec3(d.x, max(d.y, .004), d.z)), uSun);
          if (e < 0.) { // tanah kabur di bawah cakrawala: dipakai sebagai pantulan cahaya dari bawah
            vec3 g = vec3(.22, .2, .12) * (uSun.y * ${(d2/Math.PI).toFixed(3)} * vec3(.82, .62, .38) + vec3(.5, .62, .8)); c = mix(c, g, smoothstep(0., -.12, e)); }
          gl_FragColor = vec4(c, 1.); }`}),this.lut);let i=e=>new su({side:1,depthWrite:!1,uniforms:{uSky:{value:this.lut.texture},uNoise:{value:t},uSun:{value:c2},uSunCol:{value:this.sun},uTime:n},vertexShader:`varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vD; uniform sampler2D uSky, uNoise; uniform vec3 uSun, uSunCol; uniform float uTime; ${p2}
        float cloud(vec2 p) { float a = texture2D(uNoise, p * .055 + uTime * .0006).r, b = texture2D(uNoise, p * .17 + uTime * .0011).g, c = texture2D(uNoise, p * .61).b; return smoothstep(.5, .82, a * .68 + b * .28 + c * .13); }
        void main(){ vec3 d = normalize(vD); vec3 c = texture2D(uSky, skyUv(d)).rgb; float mu = dot(d, uSun);
          if (d.y > .015) { // lapisan awan datar; diterangi matahari dengan bayangan sendiri
            vec2 p = d.xz / (d.y + .09) * 2.2; float k = cloud(p);
            if (k > .002) { vec2 s = uSun.xz / (uSun.y + .2) * .22; float thick = cloud(p + s) * .6 + cloud(p + s * 2.4) * .4;
              float lit = exp(-thick * 2.6), edge = pow(max(mu, 0.), 9.) * exp(-k * 3.2);
              vec3 cc = uSunCol * (lit * .27 + edge * .9) + texture2D(uSky, vec2(.25, .93)).rgb * 1.25 + c * .25;
              c = mix(c, cc, k * .92 * smoothstep(.015, .16, d.y)); } }
          ${e?`c += uSunCol * (smoothstep(.99955, .9998, mu) * 30. + pow(max(mu, 0.), 900.) * 2.5) * exp(-max(0., cloud(d.xz / (d.y + .09) * 2.2)) * 5.);`:``}
          gl_FragColor = vec4(c, 1.); }`}),a=new El(500,40,20);this.dome=new Cs(a,i(!0)),this.dome.renderOrder=50,this.dome.frustumCulled=!1,this.group.add(this.dome);let o=new ra;o.add(new Cs(a,i(!1)));let s=new vf(e),c=s.fromScene(o,0,1,1e3,{size:128});this.env=c.texture,this.envSize=c.height,s.dispose();let l=new t2,u=(e,t,n,r,i)=>{let a=(a,o)=>{let s=a/22,c=(o%96+96)%96/96*Math.PI*2,l=Math.sin(c*5+i)*.4+Math.sin(c*13+i*2.3+s*2)*.32+Math.sin(c*29+i*1.7+s*5)*.1,u=n*(1-s)**1.3*(1+.16*l*(1-s*.5))+n*.03*(1+l*.3);return[e+Math.sin(c)*u,r*s-14+l*r*.05*(1-s),t+Math.cos(c)*u]},o=(e,t)=>{let n=a(Math.max(0,e-1),t),r=a(Math.min(22,e+1),t),i=a(e,t-1),o=a(e,t+1),s=new z(o[0]-i[0],o[1]-i[1],o[2]-i[2]),c=new z(r[0]-n[0],r[1]-n[1],r[2]-n[2]);return s.cross(c).normalize(),[s.x,s.y,s.z]};for(let e=0;e<22;e++)for(let t=0;t<96;t++){let n=e/22,r=m2(m2(3101732,4612410,Math.min(1,n/.6)),6972500,Math.max(0,Math.min(1,(n-.72+.08*Math.sin(t*1.7))/.2)));l.quad(a(e,t),a(e,t+1),a(e+1,t+1),a(e+1,t),r,{tex:`dirt`,uv:[t/16,n*4,(t+1)/16,n*4,(t+1)/16,(n+1/22)*4,t/16,(n+1/22)*4],shade:[.95,.95,.95,.95],nrm:[o(e,t),o(e,t+1),o(e+1,t+1),o(e+1,t)]})}};u(-128,400,165,142,1),u(118,395,175,150,2),u(-360,250,150,62,3),u(370,215,160,68,4);for(let e=0;e<9;e++){let t=Math.PI*(.62+e/8*.76);u(Math.sin(t)*400,Math.cos(t)*400,120,36+e%3*12,e+5)}let d=new Cs(l.geometry(),r);d.frustumCulled=!1,this.group.add(d)}},g2=`
  uniform vec4 uLp[2];
  uniform vec3 uLc[2];
  vec3 blastLight(vec3 p, vec3 n) {
    vec3 s = vec3(0.);
    #ifdef LIGHTS
      for (int i = 0; i < 2; i++) { if (uLp[i].w <= 0.) continue; vec3 d = uLp[i].xyz - p; float l2 = dot(d, d), q = clamp(1. - l2 / (uLp[i].w * uLp[i].w), 0., 1.);
        s += uLc[i] * q * q / (1. + l2 * .09) * clamp(dot(n, d) / sqrt(l2 + .01) * .8 + .2, 0., 1.); }
    #endif
    return s;
  }
`,_2=`
  uniform mat4 uShSM;
  uniform sampler2D uSky;
  uniform vec3 uSun, uSunCol;
  ${g2}
`,v2=`
  float partShadow(vec3 q) { return textureLod(uShS, vec3(q.xy, q.z - .002), 0.); }
`,y2=`
  precision highp sampler2DShadow;
  uniform sampler2DShadow uShS, uShD;
  uniform mat4 uShSM, uShDM;
  uniform vec2 uShTexel;
  uniform sampler2D uOcc, uSky, uEnv;
  uniform vec3 uSun, uSunCol;
  ${p2}

  float tap(sampler2DShadow m, vec3 c, float t) {
    #ifdef SH_SOFT
      float s = 0.;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) s += textureLod(m, vec3(c.xy + vec2(x, y) * t * 1.25, c.z), 0.);
      return s / 9.;
    #else
      return (textureLod(m, vec3(c.xy + vec2(-.5, -.5) * t, c.z), 0.) + textureLod(m, vec3(c.xy + vec2(.5, -.5) * t, c.z), 0.) + textureLod(m, vec3(c.xy + vec2(-.5, .5) * t, c.z), 0.) + textureLod(m, vec3(c.xy + vec2(.5, .5) * t, c.z), 0.)) * .25;
    #endif
  }
  float inside(vec3 c) { vec3 q = abs(c - .5); return step(max(q.x, max(q.y, q.z)), .498); }
  /** Cahaya matahari yang sampai: 0 = bayangan penuh. n menggeser titik supaya permukaan tidak membayangi dirinya. */
  float sunShadow(vec3 p, vec3 n) {
    float k = 1. - clamp(dot(n, uSun), 0., 1.);
    vec3 a = (uShSM * vec4(p + n * (.05 + .12 * k), 1.)).xyz; a.z -= .00035;
    vec3 b = (uShDM * vec4(p + n * (.03 + .07 * k), 1.)).xyz; b.z -= .0004;
    float s = inside(a) > 0. ? tap(uShS, a, uShTexel.x) : 1.;
    if (inside(b) > 0.) s = min(s, tap(uShD, b, uShTexel.y));
    return s;
  }
  float skyOpen(vec3 p) {
    vec2 uv = p.xz / ${240 .toFixed(1)} + .5;
    if (uv.x < 0. || uv.y < 0. || uv.x > 1. || uv.y > 1.) return 1.;
    vec4 o = textureLod(uOcc, uv, 0.); float h = p.y - o.b;
    return h > 3.2 ? mix(o.g, 1., clamp((h - 3.2) / 2.4, 0., 1.)) : mix(o.r, o.g, clamp(h / 3.2, 0., 1.));
  }
  /** Perspektif udara: benda jauh memudar ke warna langit di arah yang sama. */
  vec3 aerial(vec3 c, vec3 p, vec3 cam) {
    vec3 d = p - cam; float l = length(d); d /= max(l, 1e-4);
    vec3 T = exp(-vec3(.0005, .0007, .00105) * max(0., l - 20.) * exp(-max(0., min(p.y, cam.y)) * .006));
    vec3 s = textureLod(uSky, skyUv(normalize(vec3(d.x, max(d.y, .03), d.z))), 0.).rgb; s /= 1. + max(s.r, max(s.g, s.b)) * .16; // silau dekat matahari diredam supaya lawan tetap terlihat
    return c * T + s * (1. - T) * .82;
  }
${g2}`,b2=`
  #define ENVMAP_TYPE_CUBE_UV
  #include <common>
  #include <cube_uv_reflection_fragment>
  vec3 envAt(vec3 d, float rough) { return textureCubeUV(uEnv, d, rough).rgb; }
  vec3 envBrdf(vec3 f0, float rough, float nv) {
    vec4 r = rough * vec4(-1., -.0275, -.572, .022) + vec4(1., .0425, 1.04, -.04);
    float a = min(r.x * r.x, exp2(-9.28 * nv)) * r.x + r.y; vec2 ab = vec2(-1.04, 1.04) * a + r.zw; return f0 * ab.x + ab.y; }
  float ggx(float nh, float nl, float nv, float rough) {
    float a = rough * rough, a2 = a * a, d = nh * nh * (a2 - 1.) + 1., k = a * .5;
    return a2 / (3.14159 * d * d + 1e-6) * .25 / ((nl * (1. - k) + k) * (nv * (1. - k) + k)); }
  vec3 bounceAo(float ao, vec3 alb) { vec3 a = 2.0404 * alb - .3324, b = -4.7951 * alb + .6417, c = 2.7552 * alb + .6903; return max(vec3(ao), ((ao * a + b) * ao + c) * ao); }
`,Y={uTime:{value:0},uRes:{value:new R(1,1)},uAo:{value:null},uDebug:{value:0},uAlb:{value:null},uNor:{value:null},uOrm:{value:null},uNoise:{value:null},uSun:{value:new z},uSunCol:{value:new H},uSky:{value:null},uEnv:{value:null},uShS:{value:null},uShD:{value:null},uShSM:{value:new V},uShDM:{value:new V},uShTexel:{value:new R},uOcc:{value:null},uDepth:{value:null},uScene:{value:null},uLp:{value:[new _r,new _r]},uLc:{value:[new z,new z]},uCars:{value:Array.from({length:6},()=>new _r(0,-99,0,0))}},x2=(()=>{let e=new Ts(new Uint8Array([255,255,255,255]),1,1);return e.needsUpdate=!0,e})(),S2={h:256};function C2(e){S2.h=e}function w2(){let e=Math.log2(S2.h)-2;return{CUBEUV_TEXEL_WIDTH:(1/(3*Math.max(2**e,112))).toFixed(10),CUBEUV_TEXEL_HEIGHT:(1/S2.h).toFixed(10),CUBEUV_MAX_MIP:`${e.toFixed(1)}`}}var T2=`
  uniform float uTime;
  vec3 sway(vec3 w, float k) { float a = uTime * 1.7 + w.x * .22 + w.z * .17; return w + k * vec3(sin(a) * .16 + sin(a * 2.7 + w.y) * .05, sin(a * 1.9 + w.x) * .05, cos(a * .83) * .12); }
`,E2=`
  attribute vec3 tint; attribute vec2 tuv; attribute float layer; attribute float wind;
  varying vec3 vP, vN, vC; varying vec2 vT; flat varying float vL;
  ${T2}
  void main() {
    mat4 m = modelMatrix;
    #ifdef USE_INSTANCING
      m = m * instanceMatrix;
    #endif
    vec4 w = m * vec4(position, 1.);
    if (wind > 0.) w.xyz = sway(w.xyz, wind);
    vP = w.xyz; vN = mat3(m) * normal; vC = tint; vL = layer;
    #ifdef USE_INSTANCING_COLOR
      vC *= instanceColor;
    #endif
    #ifdef SIGN
      vT = uv;
    #else
      vT = tuv;
    #endif
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,e4=`
  precision highp sampler2DArray;
  uniform sampler2DArray uAlb, uNor, uOrm;
  uniform sampler2D uNoise, uAo, uMap, uSplA, uSplB;
  uniform vec2 uRes; uniform int uDebug; uniform float uTime;
  uniform vec3 uFlash; uniform float uHurt, uBrake, uShade;
  varying vec3 vP, vN, vC; varying vec2 vT; flat varying float vL;
  ${y2}
  ${b2}
  struct Surf { vec3 alb; vec3 n; float rough, metal, ao, sss, glow, coat; };

  vec3 bump(vec3 n, vec2 uv, vec2 t) {
    vec3 q0 = dFdx(vP), q1 = dFdy(vP); vec2 a = dFdx(uv), b = dFdy(uv);
    vec3 p0 = cross(q1, n), p1 = cross(n, q0); vec3 T = p0 * a.x + p1 * b.x, B = p0 * a.y + p1 * b.y;
    float d = max(dot(T, T), dot(B, B)); if (d < 1e-20) return n;
    float s = inversesqrt(d); return normalize(T * (t.x * s) + B * (t.y * s) + n * sqrt(max(.05, 1. - dot(t, t)))); }

  #ifdef GROUND
  const float LY[7] = float[7](${[iy.grass,iy.asphalt,iy.dirt,iy.paving,iy.rice,iy.mud,iy.concrete].map(e=>`${e}.`).join(`,`)});
  const float SC[7] = float[7](.36, .52, .31, .42, .25, .3, .25);
  const vec3 CO[7] = vec3[7](vec3(.12,.19,.035), vec3(.1,.099,.108), vec3(.175,.108,.06), vec3(.42,.2,.115), vec3(.12,.08,.04), vec3(.15,.088,.042), vec3(.33,.315,.28));
  void ground(inout Surf s) {
    vec2 g = vP.xz, dx = dFdx(g), dy = dFdy(g);
    vec3 n1 = texture(uNoise, g * .021).rgb, n2 = texture(uNoise, g * .17).rgb;
    vec2 j = (n2.rg - .5) * 2.2 + (texture(uNoise, g * .9).gb - .5) * .7;
    vec2 uv = (g + j) / 240. + .5; vec4 A = texture(uSplA, uv), B = texture(uSplB, uv);
    float w[7]; w[0] = A.r; w[1] = A.g; w[2] = A.b; w[3] = A.a; w[4] = B.r; w[5] = B.g; w[6] = B.b;
    vec3 alb = vec3(0.); vec2 nt = vec2(0.); vec3 orm = vec3(0.); float sum = 0., hh = 0., sss = 0.;
    for (int i = 0; i < 7; i++) {
      if (w[i] < .02) continue;
      vec3 q = vec3(g * SC[i], LY[i]); vec2 ddx = dx * SC[i], ddy = dy * SC[i];
      vec4 o = textureGrad(uOrm, q, ddx, ddy);
      float k = w[i] * w[i] * (.15 + o.a * o.a * 1.6); // campur menurut tinggi: kerikil menyembul, rumput menyelip
      vec3 a = textureGrad(uAlb, q, ddx, ddy).rgb * 1.72 * CO[i];
      vec2 t = textureGrad(uNor, q, ddx, ddy).rg * 2. - 1.;
      alb += a * k; nt += t * k; orm += o.rgb * k; hh += o.a * k; sss += (i == 0 ? .3 : 0.) * k; sum += k;
    }
    sum = 1. / max(sum, 1e-4); alb *= sum; nt *= sum; orm *= sum; hh *= sum; sss *= sum;
    alb *= mix(vec3(.74, .78, .8), vec3(1.24, 1.16, 1.04), n1.r) * (.82 + .36 * n2.g);
    // genangan: tempat rendah terisi air, sekitarnya lembap
    float wet = texture(uSplB, g / 240. + .5).a;
    float damp = smoothstep(.1, .55, wet), pool = smoothstep(.53, .6, wet + (.5 - hh) * .34 + (n2.b - .5) * .5 + (n2.r - .5) * .3);
    alb *= mix(1., .42, damp); alb = mix(alb, alb * .45, pool);
    orm.g = mix(orm.g, orm.g * .8, damp); orm.g = mix(orm.g, .035, pool); nt *= 1. - pool * .96;
    nt += pool * (texture(uNoise, g * .5 + uTime * .02).rg - texture(uNoise, g * .5 - uTime * .017 + .3).rg) * .05;
    s.alb = alb; s.n = normalize(s.n + vec3(nt.x, 0., nt.y)); s.ao = mix(orm.r, 1., pool); s.rough = orm.g; s.sss = sss * (1. - pool);
  }
  #endif

  void main() {
    Surf s; s.n = normalize(vN); s.metal = 0.; s.ao = 1.; s.sss = 0.; s.glow = 0.; s.coat = 0.; s.rough = .5;
    #ifdef DOUBLE
      if (!gl_FrontFacing) s.n = -s.n;
    #endif
    vec3 gn = s.n; float alpha = 1.;
    #if defined(GROUND)
      ground(s);
    #elif defined(SIGN)
      vec4 t = texture(uMap, vT); if (t.a < .4) discard; s.alb = t.rgb * .68; s.rough = .6;
    #else
      vec3 q = vec3(vT, floor(vL + .5)); vec4 a = texture(uAlb, q), nn = texture(uNor, q), o = texture(uOrm, q);
      a.rgb *= 1.72; // kebalikan skala penyimpanan
      #ifdef CUT
        bool cut = vL > ${iy.leafs-.5} && vL < ${iy.roadpaint+.5};
        if (cut) {
          vec2 ts = vT * float(textureSize(uAlb, 0).x); float mip = max(0., .5 * log2(max(dot(dFdx(ts), dFdx(ts)), dot(dFdy(ts), dFdy(ts)))));
          alpha = a.a * (1. + mip * .22); // daun jauh tidak menipis
          #ifdef A2C
            alpha = clamp((alpha - .5) / max(fwidth(alpha), 1e-4) + .5, 0., 1.); if (alpha < .02) discard;
          #else
            if (alpha < .5) discard;
          #endif
          a.a = 1.;
        }
      #endif
      s.alb = a.rgb * mix(vec3(1.), vC, a.a); s.n = bump(s.n, vT, nn.rg * 2. - 1.); s.sss = nn.b; s.glow = nn.a; s.ao = o.r; s.rough = o.g; s.metal = o.b;
      #ifdef FAR
        // hutan di lereng gunung: gumpalan tajuk pohon, makin halus makin jauh
        vec4 f1 = texture(uNoise, vT * .5), f2 = texture(uNoise, vT * 1.7 + .3); float cr = f2.b * .6 + f1.b * .4;
        s.alb = vC * (.55 + .5 * cr + .35 * f1.r); s.n = normalize(vN); s.ao = .55 + .45 * smoothstep(.2, .7, cr); s.sss = 0.; s.glow = 0.; s.metal = 0.;
      #endif
      #ifdef VEHICLE
        s.coat = abs(vL - ${iy.paint}.) < .5 || abs(vL - ${iy.glass}.) < .5 ? 1. : 0.;
        float soot = smoothstep(.62 - uHurt * .5, .78 - uHurt * .42, texture(uNoise, vT * .31 + vL * .13).r + (.5 - o.a) * .15) * step(.01, uHurt);
        s.alb = mix(s.alb, vec3(.018, .016, .015), soot * .9); s.rough = mix(s.rough, .95, soot); s.coat *= 1. - soot; s.glow *= 1. - soot;
        if (abs(vL - ${iy.lampR}.) < .5) s.glow *= .5 + uBrake * 5.;
      #endif
    #endif
    vec3 N = s.n, V = normalize(cameraPosition - vP); float nv = clamp(abs(dot(N, V)), 1e-3, 1.);
    #ifdef FAR
      float sh = 1., open = 1., ssao = 1.;
    #else
      float sh = sunShadow(vP, gn), open = skyOpen(vP + gn * .15), ssao = textureLod(uAo, gl_FragCoord.xy / uRes, 0.).r;
    #endif
    float ao = s.ao * ssao * open;
    vec3 f0 = mix(vec3(.04), s.alb, s.metal), dif = s.alb * (1. - s.metal); s.rough = clamp(s.rough, .03, 1.);
    #ifdef FAR
      f0 = vec3(0.); s.rough = 1.;
    #endif
    // matahari
    vec3 L = uSun, Hv = normalize(L + V); float nl = clamp(dot(N, L), 0., 1.), nh = clamp(dot(N, Hv), 0., 1.), vh = clamp(dot(V, Hv), 0., 1.);
    vec3 F = f0 + (1. - f0) * pow(1. - vh, 5.);
    vec3 col = uSunCol * sh * nl * (dif + F * min(ggx(nh, nl, nv, max(s.rough, .07)), 40.) * 3.14159 * min(1., s.ao * 1.4));
    // subsurface: cahaya menembus daun, terpal, dan bendera dari belakang
    if (s.sss > .01) {
      float back = pow(clamp(dot(V, -normalize(L + N * .35)), 0., 1.), 3.) * .95 + clamp((-dot(N, L) + .45) / 1.45, 0., 1.) * .5;
      vec3 through = dif * (.55 + .75 * dif / max(max(dif.r, max(dif.g, dif.b)), .02));
      col += uSunCol * through * back * s.sss * mix(sh, 1., .22) * mix(.5, 1., s.ao);
    }
    // langit
    vec3 R = reflect(-V, N); R = normalize(mix(R, N, s.rough * s.rough * .6));
    vec3 irr = envAt(N, 1.), spc = envAt(R, s.rough);
    col += irr * dif * bounceAo(ao, dif);
    float so = clamp(pow(nv + ao, exp2(-16. * s.rough - 1.)) - 1. + ao, 0., 1.) * mix(1., smoothstep(-.5, .25, dot(R, gn)), .8) * mix(open, 1., .25);
    col += spc * envBrdf(f0, s.rough, nv) * so;
    #ifdef VEHICLE
      if (s.coat > .01) { // pernis bening di atas cat
        float fc = (.04 + .96 * pow(1. - nv, 5.)) * s.coat; vec3 Rc = reflect(-V, gn);
        col = col * (1. - fc) + envAt(Rc, .05) * fc * mix(open, 1., .3) * ssao + uSunCol * sh * min(ggx(clamp(dot(gn, Hv), 0., 1.), clamp(dot(gn, L), 0., 1.), nv, .1), 60.) * .04 * 3.14159 * s.coat * clamp(dot(gn, L), 0., 1.);
      }
    #endif
    col += dif * blastLight(vP, N);
    #if !defined(GROUND) && !defined(SIGN)
      col += s.glow * s.alb * 4.2;
    #endif
    #ifdef VEHICLE
      col = (col + uFlash) * uShade;
    #endif
    vec3 pre = col; col = aerial(col, vP, cameraPosition);
    if (uDebug > 0) {
      if (uDebug == 1) col = s.alb; else if (uDebug == 2) col = pow(N * .5 + .5, vec3(2.2)); else if (uDebug == 3) col = vec3(s.rough * s.rough); else if (uDebug == 4) col = vec3(ao * ao); else if (uDebug == 5) col = vec3(sh);
      else if (uDebug == 6) col = vec3(.02) + (s.sss > .01 ? uSunCol * s.alb * s.sss * .5 * clamp((-dot(N, L) + .45) / 1.45 + pow(clamp(dot(V, -L), 0., 1.), 3.), 0., 1.) : vec3(0.)); }
    gl_FragColor = vec4(min(col, vec3(90.)), alpha);
  }
`,t4=null,n4=[],r4=(e,t)=>({...w2(),...t.shadowStatic>2048?{SH_SOFT:``}:{},...t.lights?{LIGHTS:``}:{},...e===`cut`?{CUT:``,DOUBLE:``,...t.msaa?{A2C:``}:{}}:{},...e===`ground`?{GROUND:``}:{},...e===`sign`?{SIGN:``}:{},...e===`vehicle`?{VEHICLE:``}:{},...e===`far`?{FAR:``}:{}});function i4(e,t={}){let n=t4,r=new su({name:`lit-${e}`,defines:r4(e,n),uniforms:{...Y,...t},vertexShader:E2,fragmentShader:e4,side:e===`cut`?2:0,alphaToCoverage:e===`cut`&&n.msaa>0});return r.userData.kind=e,e===`sign`&&(r.polygonOffset=!0,r.polygonOffsetFactor=-2,r.polygonOffsetUnits=-2),n4.push(r),r}function a4(e){t4=e;for(let t of n4)t.defines=r4(t.userData.kind,e),t.alphaToCoverage=t.userData.kind===`cut`&&e.msaa>0,t.needsUpdate=!0;for(let t of s4)l4(t,e)}function o4(e){let t=n4.indexOf(e);t>=0&&n4.splice(t,1),e.dispose()}var s4=[];function c4(e){return s4.push(e),l4(e,t4),e}function l4(e,t){let n={...e.defines},r=u4(t);r?n.SOFT=``:delete n.SOFT,t.lights?n.LIGHTS=``:delete n.LIGHTS,e.defines=n,e.depthTest=!r,e.needsUpdate=!0}var u4=e=>e.aoSlices>0||e.fogSteps>0,d4=`
  #ifdef SOFT
    uniform sampler2D uDepth;
    float sceneZ() { float z = textureLod(uDepth, gl_FragCoord.xy / uRes, 0.).r; return .3 * 1200. / (1200. - z * 1199.7); }
  #endif
`,f4=[{name:`Ringan`,dpr:1,msaa:0,fxaa:!1,tex:128,shadowStatic:2048,shadowDynamic:512,aoSlices:0,aoSteps:0,fogSteps:0,fogDiv:4,shafts:!1,bloom:0,grass:.7,grassRange:26,particles:.5,lights:0,detail:1},{name:`Sedang`,dpr:1.25,msaa:0,fxaa:!0,tex:256,shadowStatic:3072,shadowDynamic:1024,aoSlices:1,aoSteps:5,fogSteps:10,fogDiv:4,shafts:!0,bloom:4,grass:2,grassRange:42,particles:.75,lights:2,detail:1.3},{name:`Tinggi`,dpr:1.5,msaa:4,fxaa:!1,tex:256,shadowStatic:4096,shadowDynamic:2048,aoSlices:2,aoSteps:5,fogSteps:18,fogDiv:2,shafts:!0,bloom:5,grass:4.2,grassRange:62,particles:1,lights:2,detail:1.6}],p4=class{target=-1;goalX=0;goalZ=0;pickup=-1;thinkT=0;steerT=0;steerYaw=0;stuckT=0;reverseT=0;reverseDir=1;burstT=0;reactT=0;lastX=0;lastZ=0;moveT=0;weapon=0;offset=0},m4=new o,h4=new o,g4=[0,.3,-.3,.62,-.62,1,-1,1.5,-1.5];function _4(e,t,n,r,i){let o=f0[e.difficulty];n.thinkT-=i,n.steerT-=i,n.burstT-=i,n.thinkT<=0&&(n.thinkT=e.rng.range(.5,.9),function(e,t,n){n.offset===0&&(n.offset=e.rng.next()<.5?1:-1);let r=t.hp/t.def.hp,i=t.ammo[0]+t.ammo[1]+t.ammo[2],a=-1,o=1/0,s=e.ranking()[0];for(let r of e.vehicles){if(r.team===t.team||!r.active||!r.alive)continue;let i=t.p.flatDist(r.p);i*=.65+.35*(r.hp/r.def.hp),r.id===t.lastHitBy&&t.lastHitT>2&&(i*=.7),r===s&&r.kills>2&&(i*=.85),r.id===n.target&&(i*=.85);for(let n of e.vehicles)n!==t&&n.isBot&&n.active&&e.brains[n.id].target===r.id&&(i+=14);r.shieldT>.5&&(i+=40),i<o&&(o=i,a=r.id)}if(n.target=a,n.pickup=-1,t.boss)return;let c=r<.45?95:i<3?60:16;for(let i=0;i<e.pickupType.length;i++){if(e.pickupT[i]>0)continue;let a=e.arena.pickups[i];if(a.y>e.arena.terrain(a.x,a.z)+1.2)continue;let o=e.pickupType[i],s=Math.hypot(a.x-t.p.x,a.z-t.p.z);if(o===E1.repair){if(r>.85)continue;s*=.35+r}else o===E1.turbo?s*=1.6:t.ammo[o]>6&&(s*=2);s<c&&(c=s,n.pickup=i)}n.pickup>=0?(n.goalX=e.arena.pickups[n.pickup].x,n.goalZ=e.arena.pickups[n.pickup].z):n.target<0&&(n.goalX=e.rng.range(-60,60),n.goalZ=e.rng.range(-40,60))}(e,t,n));let s=n.target>=0?e.vehicles[n.target]:null;if(s&&n.pickup<0){let e=t.p.flatDist(s.p),r=xr(e/45,0,.9);if(n.goalX=s.p.x+s.v.x*r,n.goalZ=s.p.z+s.v.z*r,e<9){let e=Math.atan2(t.p.x-s.p.x,t.p.z-s.p.z)+1.1*(n.offset>0?1:-1);n.goalX=s.p.x+Math.sin(e)*22,n.goalZ=s.p.z+Math.cos(e)*22}}let c=t.q.yaw(),l=Math.hypot(t.v.x,t.v.z),u=Math.atan2(n.goalX-t.p.x,n.goalZ-t.p.z),d=Math.hypot(n.goalX-t.p.x,n.goalZ-t.p.z);n.steerT<=0&&(n.steerT=.11,n.steerYaw=function(e,t,n,r,i,o){let s=xr(i*.95,9,26),c=a(r-n),l=r,u=1/0,d=t.def.hw+.5;for(let r of g4){let f=n+xr(c,-1.7,1.7)+r,p=Math.sin(f),m=Math.cos(f),h=1,g=Math.min(s,Math.max(6,o));for(let n of[-d,d]){m4.set(t.p.x+m*n,t.p.y+.1,t.p.z-p*n),h4.set(m4.x+p*g,0,m4.z+m*g),h4.y=Math.max(e.arena.terrain(h4.x,h4.z)+t.def.ride*.8,t.p.y-g*.3);let r=e.arena.raycast(m4,h4,e.propAlive,!0),i=e.arena.hitProp;r<1&&!(i>=0&&e.arena.props[i].kind===`ramp`&&v4(e,i,f))&&(h=Math.min(h,r))}let _=t.p.x+p*g,v=t.p.z+m*g,y=(1-h)*4.5+Math.abs(r)*.9+Math.abs(a(f-n))*.12;(Math.abs(_)>99||Math.abs(v)>99)&&(y+=2);for(let n of e.projectiles){if(n.type!==2&&n.type!==4)continue;let e=n.p.x-t.p.x,r=n.p.z-t.p.z,i=e*p+r*m;i>0&&i<g+4&&Math.abs(e*m-r*p)<d+1&&(y+=1.4)}for(let n of e.traffic.list){if(!n.on)continue;let e=Math.min(.7,g/Math.max(8,i)*.5),r=n.v.p.x+n.v.v.x*e-t.p.x,a=n.v.p.z+n.v.v.z*e-t.p.z,o=r*p+a*m;o>0&&o<g+n.v.def.hl&&Math.abs(r*m-a*p)<d+n.v.def.hw+.5&&(y+=n.kind===2?.5:1.5)}y<u&&(u=y,l=f)}return l}(e,t,c,u,l,d)),r.btn=0;let f=a(n.steerYaw-c);r.steer=xr(-f*2.1,-1,1),r.throttle=1,Math.abs(f)>1.3&&l>9&&(r.throttle=.35),Math.abs(f)>1.9&&l>14&&(r.btn|=c0.handbrake),Math.abs(f)<.18&&d>45&&t.turbo>55&&(r.btn|=c0.turbo),n.moveT+=i,n.moveT>.9&&(Math.hypot(t.p.x-n.lastX,t.p.z-n.lastZ)<1.6&&n.reverseT<=0&&(n.reverseT=e.rng.range(.8,1.4),n.reverseDir=e.rng.next()<.5?1:-1,n.offset=-n.offset||1),n.moveT=0,n.lastX=t.p.x,n.lastZ=t.p.z),n.reverseT>0&&(n.reverseT-=i,n.moveT=0,r.throttle=-1,r.steer=n.reverseDir,r.btn&=~(c0.turbo|c0.handbrake)),function(e,t,n,r,i,o,s){let c=t.lockId>=0?e.vehicles[t.lockId]:null;if(c&&c.alive?n.reactT+=o:n.reactT=0,n.reactT>i.react&&c&&(n.burstT<-.9/i.fireRate&&(n.burstT=e.rng.range(.6,1.3)),n.burstT>0&&t.heat<.85&&(r.btn|=c0.gun)),t.cdFire<=0&&e.rng.next()<o*2.6*i.fireRate){let r=n.target>=0?e.vehicles[n.target]:null;if(r&&r.alive&&r.shieldT<=0){let e=t.p.flatDist(r.p),o=Math.abs(a(Math.atan2(r.p.x-t.p.x,r.p.z-t.p.z)-s));t.ammo[w1.rocket]>0&&o<.1&&e<60&&e>6&&n.reactT>i.react?l(w1.rocket):t.ammo[w1.homing]>0&&o<.5&&e<70&&e>12?l(w1.homing):t.ammo[w1.mine]>0&&o>2.3&&e<24&&l(w1.mine)}}function l(e){n.weapon=e,r.btn|=c0.fire}if(t.special>=100&&e.rng.next()<o*2){let n=999,i=999,o=999;for(let r of e.vehicles){if(r.team===t.team||!r.active||!r.alive)continue;let e=t.p.flatDist(r.p),c=Math.abs(a(Math.atan2(r.p.x-t.p.x,r.p.z-t.p.z)-s));n=Math.min(n,e),c<1&&(i=Math.min(i,e)),c>2&&(o=Math.min(o,e))}let c=t.def.special;(c===`telolet`?n<15:c===`tire`?i<60:c===`durian`?i<50&&i>8:c===`barrels`?o<25:c===`vortex`?n<13:c===`rooster`?n<55:o<18||n<8)&&(r.btn|=c0.special)}}(e,t,n,r,o,i,c),r.weapon=n.weapon}function v4(e,t,n){let r=e.arena.props[t];return Math.cos(n-r.yaw)>.8}var y4=e=>e%s0.boss===0,b4=new o,x4=class{w;n=0;restT=s0.first;lives=s0.lives;queue=[];total=0;spawnT=0;endT=0;constructor(e){this.w=e}reset(){this.n=0,this.restT=s0.first,this.lives=s0.lives,this.queue=[],this.endT=0;for(let e of this.w.vehicles)e.isBot&&e.id&&(e.active=!1)}get alive(){let e=0;for(let t of this.w.vehicles)t.team===1&&t.active&&t.alive&&e++;return e}get left(){return this.alive+this.queue.length}get boss(){return this.w.vehicles.find(e=>e.boss&&e.active&&e.alive)??null}mayRespawn(e){return!e.isBot||e.team===0?this.lives>0:!1}plan(e){let t=this.w.rng,n=[],r=Math.min(1.25,.32+e*.05),i=Math.min(1.25,.34+e*.05),a=e<4?5:n0.length,o=[...p0],s=s=>{if(s){let t=(e/s0.boss-1)%m0.length;n.push({def:[2,3,6,0,4][t],hp:1.7+e*.1,dmg:i*1.25,scale:1.3,boss:s,name:m0[t]})}else o.length||o.push(...p0),n.push({def:t.int(a),hp:r,dmg:i,scale:1,boss:s,name:o.splice(t.int(o.length),1)[0]})};y4(e)&&s(!0);let c=y4(e)?Math.min(8,Math.floor(e*.5)):Math.min(14,3+Math.floor((e-1)*.75));for(let e=0;e<c;e++)s(!1);return n}begin(){this.n++,this.queue=this.plan(this.n),this.total=this.queue.length,this.restT=0,this.spawnT=0,this.w.emit(q.wave,this.n,y4(this.n)?2:0,Math.min(60,this.total),b4)}enter(e){let t=this.w.vehicles.find(e=>e.id>0&&!e.active);t&&(this.queue.shift(),this.w.addPlayer(t.id,e.name,e.def,!0),t.team=1,t.boss=e.boss,t.setDef(e.def,a0(n0[e.def],{hp:e.hp,dmg:e.dmg,scale:e.scale})),t.special=e.boss?60:10,t.hp=t.def.hp,this.w.respawn(t),t.shieldT=1)}onDeath(e){e.team===1?e.respawnT=1:(e.respawnT=s0.respawn,this.lives--,this.lives<=0&&(this.endT=2.2))}step(e){this.endT>0?(this.endT-=e,this.endT<=0&&this.w.finish()):this.restT>0?(this.restT-=e,this.restT<=0&&this.begin()):(this.spawnT-=e,this.queue.length&&this.spawnT<=0&&this.alive<(e=>Math.min(s0.maxFoes,2+Math.floor((e-1)/3)))(this.n)&&(this.spawnT=1.1,this.enter(this.queue[0])),this.left===0&&this.clear())}clear(){let e=this.w;this.restT=s0.rest;for(let t of e.vehicles)t.active&&t.team!==1&&t.alive&&(t.hp=Math.min(t.def.hp,t.hp+t.def.hp*.45),t.turbo=100,t.ammo[0]+=2,t.ammo[1]+=1);y4(this.n)&&(this.lives=Math.min(s0.lives,this.lives+1)),e.emit(q.wave,this.n,1,0,b4)}},S4={[K.rocket]:{dmg:17,radius:4.5,push:8},[K.homing]:{dmg:14,radius:4,push:7},[K.mine]:{dmg:24,radius:5.5,push:12},[K.tire]:{dmg:36,radius:4.5,push:14},[K.barrel]:{dmg:22,radius:6,push:11},[K.durian]:{dmg:22,radius:5.4,push:8},[K.rooster]:{dmg:14,radius:3.6,push:8}},C4={[K.rocket]:t0.rocket,[K.homing]:t0.homing,[K.mine]:t0.mine},X=new o,w4=new o,Z=new o,T4=new o,E4=class{arena;vehicles=[];projectiles=[];propAlive;propHp;propT;pickupType;pickupT;brains=[];events=[];tick=0;phase=0;phaseT=G.countdown;winner=-1;difficulty=1;waves=null;rng;traffic=new Ev(this);nextId=1;cmds=[];constructor(e=1,t){this.arena=t??new d,this.rng=new c(e);let n=this.arena.props.length;this.propAlive=new Uint8Array(n),this.propHp=new Float32Array(n),this.propT=new Float32Array(n),this.pickupType=new Uint8Array(this.arena.pickups.length),this.pickupT=new Float32Array(this.arena.pickups.length);for(let e=0;e<6;e++)this.vehicles.push(new y0(e)),this.brains.push(new p4),this.cmds.push(l0());this.resetProps()}addPlayer(e,t,n,r,i){let a=this.vehicles[e];return a.active=!0,a.isBot=r,a.name=t,a.team=e,a.boss=!1,i?a.setDef(n,a0(n0[n],{kit:i}),i):a.setDef(n),a.kills=a.deaths=0,a.special=35,this.respawn(a,!0),a}fillBots(e){let t=new Set(this.vehicles.filter(e=>e.active).map(e=>e.defIdx)),n=[...p0];for(let e of this.vehicles){let t=n.indexOf(e.name);e.active&&t>=0&&n.splice(t,1)}let r=this.vehicles.filter(e=>e.active).length;for(let i of this.vehicles){if(r>=e)break;if(i.active)continue;let a=n0.map((e,t)=>t).filter(e=>e<5&&!t.has(e)),o=a.length?this.rng.pick(a):this.rng.int(5);t.add(o);let s=n.splice(this.rng.int(n.length),1)[0]??`Bot`;this.addPlayer(i.id,s,o,!0),r++}}removePlayer(e){this.vehicles[e].active=!1}startMatch(){this.resetProps(),this.projectiles=[],this.phase=0,this.phaseT=G.countdown,this.winner=-1;for(let e of this.vehicles)e.active&&(e.kills=e.deaths=0,e.special=35,e.alive=!1);for(let e of this.vehicles)e.active&&this.respawn(e,!0);this.traffic.reset(),this.waves?.reset()}startWaves(){this.waves=new x4(this);for(let e of this.vehicles)e.id&&(e.active=!1);this.startMatch()}resetProps(){this.arena.props.forEach((e,t)=>{this.propAlive[t]=1,this.propHp[t]=e.hp});let e=[0,1,2,3,0,3,4,1];for(let t=0;t<this.pickupType.length;t++)this.pickupType[t]=e[t%e.length],this.pickupT[t]=0}ranking(){return this.vehicles.filter(e=>e.active).sort((e,t)=>t.kills-e.kills||e.deaths-t.deaths||e.id-t.id)}respawn(e,t=!1){let n=-1,r=-1;this.arena.spawns.forEach((t,i)=>{let a=200;for(let n of this.vehicles)n!==e&&n.active&&n.alive&&(a=Math.min(a,Math.hypot(n.p.x-t.x,n.p.z-t.z)));let o=a+this.rng.range(0,25);o>r&&(r=o,n=i)});let i=this.arena.spawns[n];e.spawn(i.x,i.z,i.yaw,this.arena),t||this.emit(q.respawn,e.id,0,0,e.p)}emit(e,t,n,r,i,a){this.events.push({t:e,a:t,b:n,v:r,x:i.x,y:i.y,z:i.z,x2:a?.x??0,y2:a?.y??0,z2:a?.z??0})}step(e){let t=C1;this.tick++,this.phaseT-=t,this.phase===0&&this.phaseT<=0?(this.phase=1,this.phaseT=this.waves?1e6:G.matchTime,this.emit(q.start,0,0,0,X.set(0,0,0))):this.phase===1&&this.phaseT<=0&&this.finish();let n=this.phase===1;for(let r of this.vehicles){if(!r.active)continue;let i=e[r.id]??null;if(r.isBot&&(i=this.cmds[r.id],n&&r.alive&&_4(this,r,this.brains[r.id],i,t)),!i||!n){let e=this.cmds[r.id];r.isBot&&n||(e.steer=n?0:i?.steer??0,e.throttle=0,e.btn=this.phase===0?0:c0.handbrake,e.weapon=i?.weapon??0,i=e)}i&&(this.tickTimers(r,t),r.alive?(av(r,i,this.arena,this.propAlive,t,this.hooks),n&&this.stepWeapons(r,i,t)):(r.respawnT-=t,r.respawnT<=0&&this.phase===1&&(!this.waves||this.waves.mayRespawn(r)?this.respawn(r):r.team===1&&(r.active=!1))))}for(let e=0;e<6;e++){let t=this.vehicles[e];if(t.active&&t.alive)for(let n=e+1;n<6;n++){let e=this.vehicles[n];e.active&&e.alive&&ov(t,e,this.onRam)}}this.traffic.step(t),this.stepProjectiles(t),this.stepPickups(t),this.tick%30==0&&this.rebuild(.5),n&&this.waves?.step(t)}finish(){this.phase!==2&&(this.phase=2,this.phaseT=G.endTime,this.winner=this.waves?-1:this.ranking()[0]?.id??-1,this.emit(q.end,Math.max(0,this.winner),0,0,X.set(0,0,0)))}tickTimers(e,t){e.cdGun=Math.max(0,e.cdGun-t),e.cdFire=Math.max(0,e.cdFire-t),e.cdSpecial=Math.max(0,e.cdSpecial-t),e.shieldT=Math.max(0,e.shieldT-t),e.slowT=Math.max(0,e.slowT-t),e.hornT=Math.max(0,e.hornT-t),e.lastHitT=Math.max(0,e.lastHitT-t),e.heat=us(e.heat-G.gunCool*t),e.overheated&&e.heat<.25&&(e.overheated=!1),this.phase===1&&(e.special=Math.min(100,e.special+G.specialPerSec*e.def.charge*t))}hooks={smash:(e,t,n)=>this.breakProp(e,t.id,n),bump:(e,t,n,r,i)=>{this.emit(q.clang,e.id,0,t,X.set(n,r,i)),t>17&&this.damage(e,(t-17)*.35,-1,X,t0.crash)},land:(e,t)=>{t>5&&this.emit(q.land,e.id,0,t,e.p)}};onRam=(e,t,n,r,i,a)=>{if(this.emit(q.clang,e.id,t.id,n,X.set(r,i,a)),n<10||e.team===t.team)return;let o=(n-8)*.75,s=Math.sqrt(e.def.mass),c=Math.sqrt(t.def.mass),l=s+c,u=w4.copy(t.p).sub(e.p).norm(),d=Math.max(0,e.v.dot(u)),f=Math.max(0,-t.v.dot(u)),p=(d+1)/(d+f+2);this.damage(t,o*2*(s/l)*(.35+p)*e.def.dmg,e.id,e.p,t0.ram),this.damage(e,o*2*(c/l)*(1.35-p)*t.def.dmg,t.id,t.p,t0.ram)};findTarget(e,t,n,r){e.q.fwd(T4);let i=Math.atan2(T4.x,T4.z),o=-1,s=1/0;for(let c of this.vehicles){if(c.team===e.team||!c.active||!c.alive)continue;let l=c.p.x-e.p.x,u=c.p.z-e.p.z,d=Math.hypot(l,u);if(d>n)continue;let f=t+Math.atan2(c.def.hw+.6,Math.max(d,2)),p=Math.abs(a(Math.atan2(l,u)-i));if(p>f||Math.abs(c.p.y-e.p.y)>4+d*.35)continue;let m=d*(1+p*2.5);m>=s||(!r||this.sight(e.p,c.p))&&(s=m,o=c.id)}return o}sight(e,t){return X.copy(e),w4.copy(t),X.y+=.7,w4.y+=.5,this.arena.raycast(X,w4,this.propAlive,!0)>=1}stepWeapons(e,t,n){if((this.tick+e.id)%4==0&&(e.lockId=this.findTarget(e,G.gunCone,G.gunRange,!0)),t.weapon!==e.weapon&&t.weapon<T1.length&&(e.weapon=t.weapon),t.btn&(c0.gun|c0.fire|c0.special)&&e.shieldT>0&&e.shieldT<G.spawnShield-.5&&(e.shieldT=0),t.btn&c0.horn&&e.hornT<=0&&(e.hornT=.7,this.emit(q.horn,e.id,e.defIdx,0,e.p)),t.btn&c0.gun&&e.cdGun<=0&&!e.overheated&&this.fireGun(e),t.btn&c0.fire&&e.cdFire<=0){let t=e.weapon;e.ammo[t]>0?(e.ammo[t]--,e.cdFire=T1[t].cooldown,this.launch(e,t===w1.rocket?K.rocket:t===w1.homing?K.homing:K.mine)):(e.cdFire=.4,this.emit(q.empty,e.id,t,0,e.p))}t.btn&c0.special&&e.special>=100&&e.cdSpecial<=0&&(e.special=0,e.cdSpecial=1,this.fireSpecial(e)),e.smokeT>0&&(e.smokeT-=n,e.smokeTick-=n,e.smokeTick<=0&&(e.smokeTick=.16,e.q.fwd(T4),X.copy(e.p).addS(T4,-e.def.hl-.8),this.spawnProj(K.smoke,e.id,X,Z.set(0,.25,0),5))),e.vortexT>0&&this.stepVortex(e,n)}stepVortex(e,t){e.vortexT-=t;let n=e.vortexT<=0;n&&(this.emit(q.fling,e.id,0,12,e.p),this.traffic.shove(e.p,12,17,8));for(let r of this.vehicles){if(r.team===e.team||!r.active||!r.alive)continue;Z.copy(e.p).sub(r.p),Z.y=0;let i=Z.len();if(i>20)continue;Z.norm();let a=1/Math.sqrt(r.def.mass);if(n){if(i>12)continue;r.v.addS(Z,-19*a),r.v.y+=7.5*a,r.w.y+=this.rng.range(-4,4),this.damage(r,15*e.def.dmg*this.botDamage(e.id),e.id,e.p,t0.special);continue}let o=62*a*us((i-4)/9);r.v.addS(Z,o*t);let s=us(1-i/14);r.v.x+=Z.z*46*s*a*t,r.v.z-=Z.x*46*s*a*t,r.w.y+=9*s*t,r.slowT=Math.max(r.slowT,.25),i<11&&(this.tick+r.id)%15==0&&this.damage(r,4.2*e.def.dmg*this.botDamage(e.id),e.id,e.p,t0.special)}}botDamage(e){return e>=0&&this.vehicles[e].isBot?f0[this.difficulty].damage:1}fireGun(e){e.cdGun=G.gunInterval,e.heat+=G.gunHeat,e.heat>=1&&(e.overheated=!0),e.q.fwd(T4),X.copy(e.p).addS(T4,e.def.hl),X.y+=e.def.hh*.55;let t=X.clone(),n=e.isBot?f0[this.difficulty]:null,r=n?n.aim:.012,i=e.lockId>=0?this.vehicles[e.lockId]:null;if(i&&i.alive){Z.copy(i.p).sub(t);let a=Z.len();Z.norm(),Z.x+=this.rng.range(-r,r),Z.y+=this.rng.range(-r,r)*.5,Z.z+=this.rng.range(-r,r),Z.norm();let o=t.clone().addS(Z,a),s=o.dist(i.p)<Math.max(i.def.hw,i.def.hh)+.35;if(s||o.addS(Z,20),this.emit(q.shot,e.id,s?i.id:255,+!!s,t,o),s){let t=1-.45*us((a-25)/50);this.damage(i,G.gunDamage*t*(n?n.damage:1)*e.def.dmg,e.id,e.p,t0.gun),i.v.addS(Z,.25/i.def.mass)}return}Z.copy(T4),Z.x+=this.rng.range(-.015,.015),Z.z+=this.rng.range(-.015,.015),Z.norm();let a=t.clone().addS(Z,G.gunRange),o=this.arena.raycast(t,a,this.propAlive),s=this.arena.hitProp,c=this.civHit(t,a,.1,o);c&&(o=this.civAt),a.copy(t).addS(Z,G.gunRange*o),this.emit(q.shot,e.id,255,+(o<1),t,a),c?this.traffic.hurt(c,G.gunDamage*e.def.dmg,e.id,t):s>=0&&this.hitProp(s,G.gunDamage*1.6*e.def.dmg,e.id)}civAt=1;civHit(e,t,n,r=1){let i=null;this.civAt=r;for(let r of this.traffic.list){if(!r.on)continue;let a=n3(r.v,e,t,n,e.dist(t));a>=0&&a<this.civAt&&(this.civAt=a,i=r)}return i}spawnProj(e,t,n,r,i,a=-1){let o={id:this.nextId,type:e,owner:t,p:n.clone(),v:r.clone(),ttl:i,age:0,target:a,grounded:!1};return this.nextId=this.nextId%65e3+1,this.projectiles.push(o),o}launch(e,t){if(e.q.fwd(T4),t===K.mine){X.copy(e.p).addS(T4,-e.def.hl-1),this.spawnProj(t,e.id,X,Z.copy(e.v).mul(.25).addS(T4,-2),45),this.emit(q.launch,e.id,t,0,X);return}X.copy(e.p).addS(T4,e.def.hl+.4),X.y+=e.def.hh*.5,Z.copy(T4);let n=Math.max(0,e.v.dot(T4));if(t===K.rocket){let r=this.findTarget(e,.11,90,!1);if(r>=0){let t=this.vehicles[r],i=62+n*.6,a=X.dist(t.p)/i;if(Z.copy(t.p).addS(t.v,a*.85).sub(X).norm(),e.isBot){let e=f0[this.difficulty].aim*.7;Z.x+=this.rng.range(-e,e),Z.z+=this.rng.range(-e,e),Z.norm()}}else Z.y=Math.max(Z.y,0);this.spawnProj(t,e.id,X,Z.mul(62+n*.6),2.2)}else{let r=this.findTarget(e,.75,95,!1);Z.y+=.12,this.spawnProj(t,e.id,X,Z.norm().mul(40+n*.4),4,r)}this.emit(q.launch,e.id,t,0,X)}fireSpecial(e){e.q.fwd(T4);let t=e.def.special;if(this.emit(q.special,e.id,e.defIdx,0,e.p),t===`tire`){let t=this.findTarget(e,1.3,110,!1);X.copy(e.p).addS(T4,e.def.hl+1),this.spawnProj(K.tire,e.id,X,Z.copy(T4).mul(20+Math.max(0,e.v.dot(T4))),7,t)}else if(t===`smoke`)e.smokeT=3.2,e.smokeTick=0;else if(t===`barrels`)for(let t=0;t<5;t++){X.copy(e.p).addS(T4,-e.def.hl-.9),X.y+=.9;let n=(t-2)*2.6+this.rng.range(-.6,.6);Z.copy(e.v).mul(.35).addS(T4,-7-t%2*3),Z.x+=T4.z*n,Z.z-=T4.x*n,Z.y=4+this.rng.range(0,2),this.spawnProj(K.barrel,e.id,X,Z,7+t*.2)}else if(t===`telolet`){this.emit(q.telolet,e.id,0,22,e.p);for(let t of this.vehicles){if(t.team===e.team||!t.active||!t.alive)continue;let n=t.p.dist(e.p);if(n>22)continue;let r=1-n/22*.6;Z.copy(t.p).sub(e.p),Z.y=0,Z.norm(),t.v.addS(Z,22*r/Math.sqrt(t.def.mass)),t.v.y+=7*r,t.w.y+=this.rng.range(-3,3),t.slowT=Math.max(t.slowT,1.2),this.damage(t,25*r*e.def.dmg*this.botDamage(e.id),e.id,e.p,t0.special)}this.traffic.shove(e.p,20,20,8);for(let t=0;t<this.arena.props.length;t++){let n=this.arena.props[t];n.smash&&this.propAlive[t]&&Math.hypot(n.x-e.p.x,n.z-e.p.z)<15&&this.breakProp(t,e.id,14)}}else if(t===`vortex`)e.vortexT=2.6;else if(t===`rooster`){let t=this.vehicles.filter(t=>t.team!==e.team&&t.active&&t.alive).sort((t,n)=>t.p.dist(e.p)-n.p.dist(e.p));for(let n=0;n<3;n++){let r=(n-1)*.55;Z.set(T4.x*Math.cos(r)+T4.z*Math.sin(r),0,T4.z*Math.cos(r)-T4.x*Math.sin(r)),X.copy(e.p).addS(Z,e.def.hl+.5),X.y+=.5,Z.mul(17+Math.max(0,e.v.dot(T4))*.7),Z.y=6,this.spawnProj(K.rooster,e.id,X,Z,6.5+n*.3,t.length?t[n%t.length].id:-1)}}else{let t=this.findTarget(e,1.6,75,!1),n=t>=0?this.vehicles[t]:null;for(let t=0;t<5;t++){let r=1.05+t*.13;X.copy(e.p),X.y+=e.def.hh+.6,n?w4.copy(n.p).addS(n.v,r*.75):w4.copy(e.p).addS(T4,34);let i=t===0?0:4.5;w4.x+=this.rng.range(-i,i),w4.z+=this.rng.range(-i,i),w4.y=this.arena.ground(w4.x,w4.z,50),Z.set((w4.x-X.x)/r,(w4.y-X.y)/r+.5*G.gravity*r,(w4.z-X.z)/r),this.spawnProj(K.durian,e.id,X,Z,5)}}}stepProjectiles(e){let t=[],n=this.projectiles;this.projectiles=[];for(let r of n)this.stepProj(r,e)&&t.push(r);this.projectiles=t.concat(this.projectiles),this.projectiles.length>90&&this.projectiles.splice(0,this.projectiles.length-90)}stepProj(e,t){if(e.age+=t,e.ttl-=t,e.type===K.smoke){if(e.p.addS(e.v,t),e.age>.25)for(let t of this.vehicles)t.active&&t.alive&&!this.sameTeam(e.owner,t)&&t.p.dist(e.p)<3.2+t.def.hw&&(t.slowT=Math.max(t.slowT,.5),(this.tick+e.id)%12==0&&this.damage(t,3.6*this.vehicles[e.owner].def.dmg*this.botDamage(e.owner),e.owner,e.p,t0.special));return e.ttl>0}if(e.type===K.scrap)return this.stepScrap(e,t);let n=e.age>(e.type===K.mine?.7:e.type===K.barrel?.35:0),r=this.arena.ground(e.p.x,e.p.z,e.p.y+1),i=e.target>=0?this.vehicles[e.target]:null;if(e.type===K.homing&&i?.alive&&i.active){let n=e.v.len();X.copy(i.p).sub(e.p).norm(),Z.copy(e.v).mul(1/n);let r=2.9*t,a=Math.acos(xr(Z.dot(X),-1,1));if(a>.001){let e=Math.min(1,r/a);Z.mul(1-e).addS(X,e).norm()}e.v.copy(Z).mul(n)}else if(e.type===K.tire||e.type===K.rooster){let n=e.type===K.rooster;if(i?.alive&&i.active){let r=Math.atan2(i.p.x-e.p.x,i.p.z-e.p.z),o=Math.atan2(e.v.x,e.v.z),s=o+xr(a(r-o),n?-5*t:-3.2*t,n?5*t:3.2*t),c=Math.min(n?33:36,Math.hypot(e.v.x,e.v.z)+16*t);e.v.x=Math.sin(s)*c,e.v.z=Math.cos(s)*c}e.v.y-=G.gravity*t,e.p.y<r+.5&&(e.p.y=r+.5,e.v.y=n?3.6:Math.max(e.v.y*-.35,0))}else if(e.type===K.mine||e.type===K.barrel){e.v.y-=G.gravity*t;let n=e.type===K.mine?.35:.45;if(e.p.y<=r+n){e.p.y=r+n,e.v.y<0&&(e.v.y=e.type===K.barrel&&e.v.y<-2?-e.v.y*.4:0);let i=Math.exp(-(e.type===K.mine?6:.9)*t);e.v.x*=i,e.v.z*=i,e.grounded=!0}}else e.type===K.durian&&(e.v.y-=G.gravity*t);X.copy(e.p),w4.copy(e.p).addS(e.v,t);for(let t of this.vehicles)if(!(!t.active||!t.alive||t.id!==e.owner&&this.sameTeam(e.owner,t)||t.id===e.owner&&(!n||e.age<(e.type===K.mine?1.6:.8)||e.type===K.homing||e.type===K.tire||e.type===K.rooster||e.type===K.rocket)||!n)&&n3(t,X,w4,e.type===K.mine?.9:e.type===K.tire||e.type===K.barrel?.55:.3,3)>=0)return this.explode(e,t.id),!1;if(n&&e.type!==K.mine&&this.civHit(X,w4,.3))return e.p.copy(X).addS(e.v,t*this.civAt),this.explode(e,-1),!1;if(e.type!==K.mine||!e.grounded){let n=this.arena.raycast(X,w4,this.propAlive);if(n<1){let r=this.arena.hitProp;if(e.type===K.tire||e.type===K.rooster||e.type===K.barrel||e.type===K.mine){if(r>=0){if(this.arena.props[r].smash)this.breakProp(r,e.owner,10);else if(e.type===K.rooster){let t=this.rng.next()<.5?1:-1,n=e.v.x;e.v.x=n*-.35+e.v.z*.7*t,e.v.z=e.v.z*-.35-n*.7*t,e.v.y=9,w4.copy(X)}else if(e.type===K.tire)return e.p.copy(X).addS(e.v,t*n),this.explode(e,-1),!1;else e.v.x*=-.5,e.v.z*=-.5,w4.copy(X)}}else return e.p.copy(X).addS(e.v,t*n),r>=0&&this.hitProp(r,30,e.owner),this.explode(e,-1),!1}}return e.p.copy(w4),e.type===K.durian&&e.p.y<r+.3?(this.explode(e,-1),!1):e.ttl<=0?(e.type!==K.mine&&this.explode(e,-1),!1):!0}explode(e,t){let n=S4[e.type];this.emit(q.explode,e.owner,e.type,n.radius,e.p),this.blast(e.p,n.radius,n.dmg,n.push,e.owner,t,C4[e.type]??t0.special)}sameTeam(e,t){return e>=0&&this.vehicles[e].team===t.team}stepScrap(e,t){let n=this.arena.ground(e.p.x,e.p.z,e.p.y+1),r=null,i=o0.pull;if(e.age>.7)for(let t of this.vehicles){if(!t.active||!t.alive||this.waves&&t.team===1)continue;let n=t.p.dist(e.p)-t.def.hl*.5;n<i&&(i=n,r=t)}if(r){if(i<1.5)return this.emit(q.scrap,r.id,0,o0.value,e.p),!1;X.copy(r.p).sub(e.p).norm();let a=1-Math.exp(-9*t);return e.v.mul(1-a).addS(X,a*(14+Math.hypot(r.v.x,r.v.z))),e.p.addS(e.v,t),e.p.y=Math.max(e.p.y,n+.3),!0}if(e.v.y-=G.gravity*t,e.p.addS(e.v,t),e.p.y<=n+.3){e.p.y=n+.3,e.v.y=e.v.y<-2?-e.v.y*.42:0;let r=Math.exp(-3.2*t);e.v.x*=r,e.v.z*=r}return e.ttl>0}dropScrap(e){this.scatter(e,e.boss?o0.bossDrop:this.waves?o0.drop-1:o0.drop)}civDown(e,t){let n=e.v,r=n.p.clone(),i=e.kind===cv.tangki;this.emit(q.civ,e.id,sv.dead,e.kind+(t+1)*8,r,n.v),t>=0&&(this.vehicles[t].special=Math.min(100,this.vehicles[t].special+8)),this.scatter(n,uv[e.kind].scrap),e.kind!==cv.motor&&(this.emit(q.explode,Math.max(0,t),100,i?9.5:4.5,r),i&&this.blast(r,9.5,40,17,t,-1,t0.boom))}scatter(e,t){for(let n=0;n<t;n++){let r=n/t*Math.PI*2+this.rng.range(0,1),i=this.rng.range(3,7);X.copy(e.p),X.y+=.6,this.spawnProj(K.scrap,-1,X,Z.set(Math.sin(r)*i+e.v.x*.25,this.rng.range(6,11),Math.cos(r)*i+e.v.z*.25),o0.ttl+n*.3)}}blast(e,t,n,r,i,a,o){let s=e.clone(),c=this.botDamage(i)*(i>=0?this.vehicles[i].def.dmg:1);for(let e of this.vehicles){if(!e.active||!e.alive||e.id!==i&&this.sameTeam(i,e))continue;let l=Math.max(0,e.p.dist(s)-e.def.hw),u=t+e.def.hl*.4;if(e.id!==a&&l>u)continue;let d=e.id===a?1:1-l/u*.75,f=e.id===i?.35:1;Z.copy(e.p).sub(s),Z.y=Math.max(Z.y,0)+1.2,Z.norm();let p=r*d/Math.sqrt(e.def.mass);e.v.addS(Z,p),e.w.x+=this.rng.range(-1,1)*p*.18,e.w.z+=this.rng.range(-1,1)*p*.18,this.damage(e,n*d*f*c,i,s,o)}this.traffic.blast(s,t,n*c,r,i);for(let e=0;e<this.arena.props.length;e++){let r=this.arena.props[e];r.hp<=0||!this.propAlive[e]||Math.hypot(r.x-s.x,r.z-s.z)-Math.min(r.hx,r.hz)<t&&Math.abs(r.y-s.y)<7&&this.hitProp(e,n*.9,i)}}hitProp(e,t,n){this.arena.props[e].hp<=0||!this.propAlive[e]||(this.propHp[e]-=t,this.propHp[e]<=0&&this.breakProp(e,n,8))}rebuild(e){for(let t=0;t<this.propAlive.length;t++){if(this.propAlive[t]||(this.propT[t]-=e)>0)continue;let n=this.arena.props[t],r=Math.hypot(n.hx,n.hz)+7;this.vehicles.some(e=>e.active&&e.alive&&Math.hypot(e.p.x-n.x,e.p.z-n.z)<r)||this.traffic.list.some(e=>e.on&&Math.hypot(e.v.p.x-n.x,e.v.p.z-n.z)<r)||(this.propAlive[t]=1,this.propHp[t]=n.hp)}}breakProp(e,t,n){if(!this.propAlive[e])return;this.propAlive[e]=0;let r=this.arena.props[e];this.propT[e]=(r.h>5?75:r.explosive?50:40)+this.rng.range(0,20);let i=new o(r.x,r.y+.6,r.z),a=t>=0?this.vehicles[t].v:i;if(this.emit(q.smash,e&255,e>>8,n,i,a),r.explosive){let e=r.kind===`pump`;this.emit(q.explode,Math.max(0,t),100,e?9:6,i),this.blast(i,e?9:6,e?42:24,e?17:11,t,-1,t0.boom)}}damage(e,t,n,r,i=t0.none){if(!e.alive||t<=0||this.phase!==1)return;if(e.shieldT>0&&(t*=.1),e.hp-=t,n>=0&&n!==e.id){e.lastHitBy=n,e.lastHitT=6;let r=this.vehicles[n];r.special=Math.min(100,r.special+t*G.specialPerDamage*r.def.charge)}if(this.emit(q.hit,e.id,n<0?255:n,t,e.p,r),e.hp>0)return;e.hp=0,e.alive=!1,e.respawnT=G.respawn,e.deaths++;let a=n>=0&&n!==e.id?n:e.lastHitT>0?e.lastHitBy:-1;a>=0?this.vehicles[a].kills++:e.kills=Math.max(0,e.kills-1),this.emit(q.kill,a<0?255:a,e.id,i,e.p,e.v),this.dropScrap(e),this.waves?this.waves.onDeath(e):a>=0&&this.vehicles[a].kills>=G.killGoal&&this.finish()}stepPickups(e){for(let t=0;t<this.pickupType.length;t++){if(this.pickupT[t]>0){if(this.pickupT[t]-=e,this.pickupT[t]<=0){this.pickupT[t]=0;let e=this.rng.next();this.pickupType[t]=e<.28?0:e<.48?1:e<.66?2:e<.88?3:4}continue}let n=this.arena.pickups[t];for(let e of this.vehicles){if(!e.active||!e.alive||e.boss||Math.hypot(e.p.x-n.x,e.p.z-n.z)>1.6+e.def.hl*.55||Math.abs(e.p.y-e.def.ride-n.y)>2.2)continue;let r=this.pickupType[t];if(r===E1.repair){if(e.hp>=e.def.hp)continue;e.hp=Math.min(e.def.hp,e.hp+G.repair)}else if(r===E1.turbo)e.turbo=100,e.special=Math.min(100,e.special+30);else{if(e.ammo[r]>=T1[r].max)continue;e.ammo[r]=Math.min(T1[r].max+e.def.ammo,e.ammo[r]+T1[r].pickup)}this.pickupT[t]=G.pickupRespawn,this.emit(q.pickup,e.id,r,0,e.p);break}}}},e3=new o,t3=new o;function n3(e,t,n,r,i){let a=e.def.hl+r+2+i;if(Math.abs(e.p.x-n.x)>a||Math.abs(e.p.z-n.z)>a)return-1;e.q.invRot(e3.copy(t).sub(e.p),e3),e.q.invRot(t3.copy(n).sub(e.p),t3);let o=e.def.hw+r,s=e.def.hh+r+.25,c=e.def.hl+r,l=0,u=1,d=[[e3.x,t3.x-e3.x,o],[e3.y,t3.y-e3.y,s],[e3.z,t3.z-e3.z,c]];for(let[e,t,n]of d){if(Math.abs(t)<1e-7){if(Math.abs(e)>n)return-1;continue}let r=(-n-e)/t,i=(n-e)/t;if(l=Math.max(l,Math.min(r,i)),u=Math.min(u,Math.max(r,i)),l>u)return-1}return l}var r3=[{key:`engine`,name:`Mesin`,gain:`laju dan tarikan`},{key:`body`,name:`Bodi`,gain:`ketahanan`},{key:`gun`,name:`Senjata`,gain:`kerusakan dan peluru`},{key:`jurus`,name:`Jurus`,gain:`isi meter lebih cepat`}],i3=[120,300,650],a3=i3.length,o3=[{id:`penumpang`,name:`Penumpang pertama`,what:`Hancurkan 10 musuh`,stat:`kills`,goal:10,prize:100},{id:`setoran`,name:`Setoran penuh`,what:`Menang 1 kali`,stat:`wins`,goal:1,prize:150},{id:`banting`,name:`Tahan banting`,what:`Capai gelombang 5 di Bertahan`,stat:`wave`,goal:5,prize:150,unlock:5},{id:`seruduk`,name:`Tukang seruduk`,what:`Hancurkan 8 musuh dengan menabrak`,stat:`ram`,goal:8,prize:200},{id:`rokok`,name:`Dilarang merokok`,what:`Hancurkan 5 musuh lewat pompa, drum, atau tangki`,stat:`boom`,goal:5,prize:200},{id:`gantirugi`,name:`Ganti rugi`,what:`Tabrak 25 lapak, warung, atau gerobak`,stat:`lapak`,goal:25,prize:150},{id:`langganan`,name:`Langganan juara`,what:`Menang 3 kali`,stat:`wins`,goal:3,prize:250,unlock:6},{id:`pamungkas`,name:`Jurus pamungkas`,what:`Hancurkan 20 musuh dengan jurus`,stat:`jurus`,goal:20,prize:250},{id:`bajak`,name:`Paket nyasar`,what:`Jebol 6 mobil box`,stat:`box`,goal:6,prize:250},{id:`pemulung`,name:`Raja pemulung`,what:`Pungut 800 rongsokan di jalan`,stat:`scrap`,goal:800,prize:300},{id:`bos`,name:`Pembasmi juragan`,what:`Kalahkan 3 bos di Bertahan`,stat:`bosses`,goal:3,prize:400},{id:`begadang`,name:`Begadang`,what:`Capai gelombang 10 di Bertahan`,stat:`wave`,goal:10,prize:500},{id:`rajatrayek`,name:`Raja trayek`,what:`Menang di tingkat Ganas`,stat:`winsHard`,goal:1,prize:500},{id:`veteran`,name:`Veteran aspal`,what:`Hancurkan 200 musuh`,stat:`kills`,goal:200,prize:800}],s3=`vigilate-simpan`,c3=()=>({v:1,scrap:0,kits:{},done:[],stats:{kills:0,matches:0,wins:0,winsHard:0,ram:0,boom:0,jurus:0,scrap:0,bosses:0,wave:0,lapak:0,box:0}}),l3=(e,t=1e7)=>typeof e==`number`&&Number.isFinite(e)?Math.max(0,Math.min(t,Math.floor(e))):0,u3=class{save;picked=0;onDone=null;news=[];constructor(){let e=null;try{e=localStorage.getItem(s3)}catch{}this.save=function(e){let t=c3();try{let n=JSON.parse(e??`{}`);t.scrap=l3(n.scrap);for(let e of Object.keys(t.stats))t.stats[e]=l3(n.stats?.[e]);for(let e of n0.keys()){let r=n.kits?.[e];r&&(t.kits[e]={engine:l3(r.engine,a3),body:l3(r.body,a3),gun:l3(r.gun,a3),jurus:l3(r.jurus,a3)})}Array.isArray(n.done)&&(t.done=o3.map(e=>e.id).filter(e=>n.done.includes(e)))}catch{}return t}(e)}store(){try{localStorage.setItem(s3,JSON.stringify(this.save))}catch{}}kit(e){return this.save.kits[e]??r0}locked(e){return e>=5&&!this.save.done.some(t=>o3.find(e=>e.id===t)?.unlock===e)}keyOf(e){return o3.find(t=>t.unlock===e)}price(e,t){return i3[this.kit(e)[t]]??null}canBuy(e){return!this.locked(e)&&r3.some(t=>{let n=this.price(e,t.key);return n!==null&&n<=this.save.scrap})}buy(e,t){let n=this.price(e,t);return n===null||n>this.save.scrap||this.locked(e)?!1:(this.save.scrap-=n,this.save.kits[e]={...this.kit(e),[t]:this.kit(e)[t]+1},this.store(),!0)}begin(){this.picked=0,this.news=[]}pick(e){this.picked+=e,this.save.scrap+=e,this.bump(`scrap`,e)}kill(e,t){this.bump(`kills`,1),e===t0.ram?this.bump(`ram`,1):e===t0.boom?this.bump(`boom`,1):e===t0.special&&this.bump(`jurus`,1),t&&this.bump(`bosses`,1)}lapak(){this.bump(`lapak`,1)}box(){this.bump(`box`,1)}wave(e){e>this.save.stats.wave&&this.bump(`wave`,e-this.save.stats.wave)}bump(e,t){let n=this.save;n.stats[e]+=t;for(let t of o3)t.stat!==e||n.stats[e]<t.goal||n.done.includes(t.id)||(n.done.push(t.id),n.scrap+=t.prize,this.news.push(t),this.store(),this.onDone?.(t))}endDuel(e){let t=e.online?1.5:[1,1.5,2][e.level],n=Math.round([80,45,25,10,5,0][e.rank-1]*t),r=Math.round(e.kills*8*t);return this.bump(`matches`,1),e.rank===1&&(this.bump(`wins`,1),e.level===2&&!e.online&&this.bump(`winsHard`,1)),this.close([{label:e.rank===1?`Juara`:`Peringkat ${e.rank}`,n},{label:`${e.kills} poin`,n:r}],!1)}endWaves(e){let t=[1,1.5,2][e.level],n=Math.round(e.wave*(e.wave+1)/2*7*t),r=Math.round(e.kills*4*t);return this.bump(`matches`,1),this.close([{label:`Gelombang ${e.wave}`,n},{label:`${e.kills} musuh`,n:r}],e.wave>e.best)}close(e,t){let n=e.reduce((e,t)=>e+t.n,0);return this.save.scrap+=n,this.store(),{picked:this.picked,bonus:n,lines:[...this.picked?[{label:`Dipungut`,n:this.picked}]:[],...e],fresh:this.news,record:t}}},d3=class{b=new DataView(new ArrayBuffer(8192));o=0;u8(e){this.b.setUint8(this.o++,e)}i8(e){this.b.setInt8(this.o++,e)}u16(e){this.b.setUint16(this.o,e,!0),this.o+=2}i16(e){this.b.setInt16(this.o,xr(Math.round(e),-32767,32767),!0),this.o+=2}u32(e){this.b.setUint32(this.o,e>>>0,!0),this.o+=4}f32(e){this.b.setFloat32(this.o,e,!0),this.o+=4}bytes(){return new Uint8Array(this.b.buffer,0,this.o).slice()}},f3=class{b;o=0;constructor(e){this.b=e}u8(){return this.b.getUint8(this.o++)}i8(){return this.b.getInt8(this.o++)}u16(){let e=this.b.getUint16(this.o,!0);return this.o+=2,e}i16(){let e=this.b.getInt16(this.o,!0);return this.o+=2,e}u32(){let e=this.b.getUint32(this.o,!0);return this.o+=4,e}f32(){let e=this.b.getFloat32(this.o,!0);return this.o+=4,e}get left(){return this.b.byteLength-this.o}},p3={alive:1,bot:2,over:4,turbo:8,smoke:16,ground:32,vortex:64};function m3(e,t=0,n=e.byteLength){let r=new f3(new DataView(e,t,n));if(r.u8()!==2)return null;let i=r.u32(),a=r.u32(),c=r.u8(),l=r.f32(),u=r.u8(),d=[],f=Math.min(r.u8(),6);for(let e=0;e<f;e++)d.push({id:r.u8(),flags:r.u8(),def:r.u8(),p:new o(r.f32(),r.f32(),r.f32()),v:new o(r.i16()/200,r.i16()/200,r.i16()/200),q:new s().set(r.i16()/32767,r.i16()/32767,r.i16()/32767,r.i16()/32767).norm(),w:new o(r.i16()/2e3,r.i16()/2e3,r.i16()/2e3),steer:r.i8()/127,throttle:r.i8()/127,hp:r.u16()/20,turbo:r.u16()/200,special:r.u8()/2,heat:r.u8()/255,ammo:[r.u8(),r.u8(),r.u8()],weapon:r.u8(),respawnT:r.u8()/40,shieldT:r.u8()/40,slowT:r.u8()/60,flipT:r.u8()/100,kills:r.u8(),deaths:r.u8(),lockId:r.u8(),fwdSpeed:r.i16()/200,slip:r.i16()/200});let p=[],m=r.u8();for(let e=0;e<m;e++)p.push({id:r.u16(),type:r.u8(),owner:r.u8(),p:new o(r.i16()/100,r.i16()/100,r.i16()/100),v:new o(r.i16()/200,r.i16()/200,r.i16()/200)});let h=[],g=Math.min(r.u8(),10);for(let e=0;e<g;e++){let e=r.u8();h.push({id:e&15,kind:e>>4,life:r.u8(),p:new o(r.i16()/100,r.i16()/100,r.i16()/100),q:new s().set(r.i16()/32767,r.i16()/32767,r.i16()/32767,r.i16()/32767).norm(),vx:r.i8()/3,vz:r.i8()/3,steer:r.i8()/127})}let _=r.u16(),v=new Uint8Array(_);for(let e=0;e<_;e+=8){let t=r.u8();for(let n=0;n<8&&e+n<_;n++)v[e+n]=t>>n&1}let y=new Uint8Array(r.u8());for(let e=0;e<y.length;e++)y[e]=r.u8();let b=[],x=r.u8();for(let e=0;e<x;e++)b.push({t:r.u8(),a:r.u8(),b:r.u8(),v:r.u8()/4,x:r.i16()/100,y:r.i16()/100,z:r.i16()/100,x2:r.i16()/100,y2:r.i16()/100,z2:r.i16()/100});return{tick:a,ack:i,phase:c,phaseT:l,winner:u===255?-1:u,vehicles:d,projectiles:p,civs:h,props:v,pickups:y,events:b}}function h3(e,t){e.active=!0,(e.defIdx!==t.def||e.def===void 0)&&e.setDef(t.def),e.alive=(t.flags&p3.alive)!==0,e.isBot=(t.flags&p3.bot)!==0,e.overheated=(t.flags&p3.over)!==0,e.smokeT=t.flags&p3.smoke?1:0,e.vortexT=t.flags&p3.vortex?1:0,e.hp=t.hp,e.special=t.special,e.heat=t.heat,e.ammo=t.ammo,e.respawnT=t.respawnT,e.shieldT=t.shieldT,e.kills=t.kills,e.deaths=t.deaths,e.lockId=t.lockId===255?-1:t.lockId}function g3(e,t){e.p.copy(t.p),e.v.copy(t.v),e.q.copy(t.q),e.w.copy(t.w),e.steer=t.steer,e.throttle=t.throttle,e.turbo=t.turbo,e.slowT=t.slowT,e.flipT=t.flipT,e.fwdSpeed=t.fwdSpeed,e.slip=t.slip,e.turboOn=(t.flags&p3.turbo)!==0,e.grounded=t.flags&p3.ground?4:0,e.airT=t.flags&p3.ground?0:e.airT}var _3=e=>({p:e.p.clone(),q:new s().copy(e.q)}),v3=e=>e.vehicles.map(_3),y3=e=>e.traffic.list.map(e=>_3(e.v)),b3=class{online=!1;world;localId;poses;civPoses;prev;prevCiv;acc=0;inputs;constructor(e){this.world=new E4(e.seed,e.arena),this.world.difficulty=e.difficulty,this.localId=0,this.world.addPlayer(0,e.name,e.def,e.spectate===!0,e.kit),e.waves?this.world.startWaves():(this.world.fillBots(e.bots+1),this.world.startMatch()),this.poses=v3(this.world),this.prev=v3(this.world),this.civPoses=y3(this.world),this.prevCiv=y3(this.world),this.inputs=this.world.vehicles.map(()=>null)}update(e,t){for(this.acc+=Math.min(e,.1),this.inputs[this.localId]=t;this.acc>=C1;)this.acc-=C1,this.world.vehicles.forEach((e,t)=>{this.prev[t].p.copy(e.p),this.prev[t].q.copy(e.q)}),this.world.traffic.list.forEach((e,t)=>{this.prevCiv[t].p.copy(e.v.p),this.prevCiv[t].q.copy(e.v.q)}),this.world.step(this.inputs);let n=this.acc/C1;this.world.vehicles.forEach((e,t)=>x3(this.poses[t],this.prev[t],e,n)),this.world.traffic.list.forEach((e,t)=>x3(this.civPoses[t],this.prevCiv[t],e.v,n))}takeEvents(){let e=this.world.events;return this.world.events=[],e}dispose(){}};function x3(e,t,n,r){t.p.dist(n.p)>6?(e.p.copy(n.p),e.q.copy(n.q)):(e.p.set(t.p.x+(n.p.x-t.p.x)*r,t.p.y+(n.p.y-t.p.y)*r,t.p.z+(n.p.z-t.p.z)*r),e.q.copy(t.q).nlerp(n.q,r))}var S3={min:.1,max:.28},C3=3e4,w3=class{open;name;def;join;online=!0;world;localId=-1;code=``;ping=0;closed=!1;poses;civPoses;onReady=null;onClose=null;onLost=null;lost=!1;delay=S3.min;lastError=0;ready=!1;snaps=[];events=[];pending=[];outbox=[];batch=1;seq=0;acc=0;clock=0;offset=NaN;prev={p:new o,q:new s};err=new o;errMsg=``;pingT=0;lastSnapAt=0;wasAlive=!1;names=new Map;ws;token=``;lostAt=0;jitter=0;timer=null;constructor(e,t,n,r,i){this.open=e,this.name=n,this.def=r,this.join=i,this.world=new E4(1,t),this.poses=v3(this.world),this.civPoses=y3(this.world),this.connect()}connect(){let e=this.open(),{name:t,def:n,join:r}=this;this.ws=e,e.binaryType=`arraybuffer`,e.onopen=()=>{let e={v:3,name:t,def:n};this.token?this.send({t:`join`,...e,code:this.code,token:this.token}):r.mode===`create`?this.send({t:`create`,...e,level:r.level}):r.mode===`join`?this.send({t:`join`,...e,code:r.code}):this.send({t:`quick`,...e})},e.onmessage=t=>{this.ws===e&&this.receive(t.data)},e.onclose=()=>{this.ws===e&&this.drop()},e.onerror=()=>void 0}drop(){if(!(this.closed||this.timer)){if(this.errMsg||!this.token)return this.end(this.errMsg||`Server tidak bisa dihubungi.`);if(this.lost||(this.lost=!0,this.lostAt=Date.now(),this.onLost?.(!0)),Date.now()-this.lostAt>C3)return this.end(`Sambungan ke server terputus.`);this.timer=setTimeout(()=>{this.timer=null,this.closed||this.connect()},900)}}send(e){this.ws.readyState===1&&this.ws.send(JSON.stringify(e))}end(e){this.closed||(this.closed=!0,this.onClose?.(e))}dispose(){this.send({t:`bye`}),this.onClose=null,this.closed=!0,this.timer&&clearTimeout(this.timer),this.ws.close()}receive(e){if(typeof e==`string`){let t=JSON.parse(e);if(t.t===`welcome`)this.localId=t.id,this.code=t.code,this.token=t.token,this.batch=Math.min(4,Math.max(1,t.batch??1)),this.snaps=[],this.pending=[],this.outbox=[],this.seq=this.acc=0,this.offset=NaN,this.wasAlive=!1,this.lost&&(this.lost=!1,this.onLost?.(!1));else if(t.t===`roster`){this.names=new Map(t.players.map(e=>[e.id,e.name]));for(let e of this.world.vehicles)e.name=this.names.get(e.id)??e.name}else t.t===`err`?this.errMsg=t.msg:t.t===`pong`&&(this.ping=Math.round((this.clock-t.n)*1e3));return}if(!(e instanceof ArrayBuffer))return;let t=m3(e);if(!t||this.localId<0)return;let n=!this.ready;this.ready=!0,this.lastSnapAt=this.clock;let r=t.tick*C1-this.clock;Number.isNaN(this.offset)||(this.jitter=Math.max(Math.min(.4,Math.abs(r-this.offset)),this.jitter*.985)),this.offset=Number.isNaN(this.offset)||Math.abs(r-this.offset)>.5?r:this.offset+(r-this.offset)*.06,this.snaps.push(t),this.snaps.length>20&&this.snaps.shift();for(let e of t.events)this.events.push(e);this.applyWorld(t),this.reconcile(t),n&&this.onReady?.()}applyWorld(e){let t=this.world;t.tick=e.tick,t.phase=e.phase,t.phaseT=e.phaseT,t.winner=e.winner;let n=new Set;for(let r of e.vehicles){let e=t.vehicles[r.id];e&&(n.add(r.id),h3(e,r),e.name=this.names.get(e.id)??e.name,r.id!==this.localId&&(g3(e,r),e.weapon=r.weapon))}for(let e of t.vehicles)n.has(e.id)||(e.active=!1);t.projectiles=e.projectiles.map(e=>({id:e.id,type:e.type,owner:e.owner===255?-1:e.owner,p:e.p,v:e.v,ttl:1,age:1,target:-1,grounded:!1}));for(let n of t.traffic.list){let t=e.civs.find(e=>e.id===n.id);if(n.mode=+!!t,!t)continue;n.kind=t.kind,n.life=t.life;let r=n.v;r.def=uv[t.kind]??uv[0],r.p.copy(t.p),r.q.copy(t.q),r.v.set(t.vx,0,t.vz),r.steer=t.steer,r.fwdSpeed=Math.hypot(t.vx,t.vz)}t.propAlive.set(e.props.subarray(0,t.propAlive.length));for(let n=0;n<t.pickupType.length&&n<e.pickups.length;n++)t.pickupType[n]=e.pickups[n]&127,t.pickupT[n]=e.pickups[n]&128?0:1}reconcile(e){let t=e.vehicles.find(e=>e.id===this.localId),n=this.world.vehicles[this.localId];if(!t||!n)return;let r=n.p.clone();for(g3(n,t);this.pending.length&&this.pending[0].seq<=e.ack;)this.pending.shift();if(n.alive&&e.phase===1)for(let e of this.pending)av(n,e.cmd,this.world.arena,this.world.propAlive,C1,null);let i=r.dist(n.p);this.lastError=i,i>8||!this.wasAlive?(this.err.set(0,0,0),this.prev.p.copy(n.p),this.prev.q.copy(n.q)):(this.err.add(r).sub(n.p),this.prev.p.add(n.p).sub(r)),this.wasAlive=n.alive}update(e,t){if(this.clock+=e,this.localId<0||!this.snaps.length||this.lost)return;let n=Math.min(S3.max,Math.max(S3.min,.06+this.jitter*1.2));this.delay+=(n-this.delay)*Math.min(1,e*(n>this.delay?4:.5));let r=this.world.vehicles[this.localId];for(this.acc+=Math.min(e,.1);this.acc>=C1;){this.acc-=C1;let e=d0(t);this.seq++,this.outbox.push(e),this.pending.push({seq:this.seq,cmd:e}),this.pending.length>180&&this.pending.shift(),r.weapon=e.weapon,this.prev.p.copy(r.p),this.prev.q.copy(r.q),r.alive&&this.world.phase===1&&av(r,e,this.world.arena,this.world.propAlive,C1,null)}this.outbox.length>=this.batch&&this.ws.readyState===1&&(this.ws.send(function(e,t){let n=new d3;n.u8(1),n.u32(e),n.u8(t.length);for(let e of t)n.i8(u0(e.steer)),n.i8(u0(e.throttle)),n.u8(e.btn&255),n.u8(e.weapon&255);return n.bytes()}(this.seq-this.outbox.length+1,this.outbox)),this.outbox.length=0),this.err.mul(Math.exp(-11*e));let i=this.poses[this.localId];x3(i,this.prev,r,this.acc/C1),i.p.add(this.err);let a=this.clock+this.offset-this.delay,o=this.snaps[0],s=this.snaps[this.snaps.length-1];for(let e=this.snaps.length-1;e>0;e--)if(this.snaps[e-1].tick*.016666666666666666<=a){o=this.snaps[e-1],s=this.snaps[e];break}let c=Math.max(C1,(s.tick-o.tick)*C1),l=Math.max(0,Math.min(1.5,(a-o.tick*C1)/c));for(let e of s.vehicles){if(e.id===this.localId)continue;let t=o.vehicles.find(t=>t.id===e.id)??e;x3(this.poses[e.id],t,e,l)}for(let e of s.civs){let t=o.civs.find(t=>t.id===e.id&&t.life===e.life)??e;x3(this.civPoses[e.id],t,e,l)}for(let t of this.world.projectiles)t.p.addS(t.v,e);if(this.world.phaseT-=e,this.pingT-=e,this.pingT<=0&&(this.pingT=1,this.send({t:`ping`,n:this.clock})),this.clock-this.lastSnapAt>5){this.lastSnapAt=this.clock;let e=this.ws;this.drop(),e.close()}}changeVehicle(e){this.send({t:`def`,def:e})}takeEvents(){let e=this.events;return this.events=[],e}},T3=[[{body:2258134,second:0xffc914,accent:0xf4f4f0},{body:0xd7263d,second:0xf4f4f0,accent:0xffc914},{body:1548382,second:0xffffff,accent:0xffc914}],[{body:0xf2701d,second:2302764,accent:0xffc914},{body:2060241,second:2302764,accent:0xffffff},{body:0x9b2fae,second:2302764,accent:0xffc914}],[{body:0xe0b012,second:0xb3152b,accent:2051742},{body:1541466,second:0xd98e1f,accent:0xffc914},{body:0xc8324a,second:2842544,accent:0xffffff}],[{body:7024563,second:0xff7a1a,accent:0xffc914},{body:0xe8e8ea,second:0xd7263d,accent:2051742},{body:0xf7f86,second:0xffc914,accent:0xffffff}],[{body:0xe9e4d4,second:1548382,accent:0xd7263d},{body:2664376,second:0xffc914,accent:0xffffff},{body:2829107,second:0xd7263d,accent:0xffc914}],[{body:1541466,second:0xd7263d,accent:0xffc914},{body:2051742,second:0xffc914,accent:0xffffff},{body:9184307,second:1548382,accent:0xffc914}],[{body:0xff5a8a,second:0xffc914,accent:2664416},{body:2664416,second:0xff7a1a,accent:0xffffff},{body:7324218,second:0xd7263d,accent:0xffc914}]],Q=1710624,E3=2434347,e6=3561067,t6=0xc9ccd2,n6=0xd6b45a,r6=(e,t,n,r,i,a=e6)=>e.quad(t,n,r,i,a,{shade:[.55,.7,1.75,1.35]});function i6(e,t,n,r,i,a,o,s=0){r6(e,[t,a,i],[t,a,r],[n,o,r],[n,o,i-s]),r6(e,[-t,a,r],[-t,a,i],[-n,o,i-s],[-n,o,r])}function a6(e,t,n,r,i,a,o,s=0){e.quad([t,i,r],[t,i,n],[t,a,n+s],[t,a,r+s],o,{tex:`paint`}),e.quad([-t,i,n],[-t,i,r],[-t,a,r+s],[-t,a,n+s],o,{tex:`paint`})}function o6(e,t,n,r,i,a,o){for(let s of[-1,1])e.box(t*s,n,r,i*1.25,a*1.25,.06,o?t6:Q,{ao:1}),e.box(t*s,n,r+(o?.05:-.05),i,a,.05,o?0xfff3c4:0xe0263a,{ao:1})}function s6(e,t,n){let r=t.wheelR;for(let i of[t.wheelF,t.wheelB])for(let t of[-1,1]){e.push(n*t,r,i);for(let n=0;n<6;n++){let i=-.25+n/6*(Math.PI+.5),a=-.25+(n+1)/6*(Math.PI+.5),o=r*1.32,s=.03*t,c=[s,0,0],l=[s,Math.sin(i)*o,Math.cos(i)*o],u=[s,Math.sin(a)*o,Math.cos(a)*o];t>0?e.triangle(c,u,l,921106):e.triangle(c,l,u,921106)}e.pop()}}function c6(e,t,n,r,i,a,o,s,c){let l=(r+.006)*n,u=(i+a)/2,d=(o+s)/2,f=[l,o+.05,a-.05],p=[l,o+.05,i+.05],m=[l,s-.05,i+.05],h=[l,s-.05,a-.05];n>0?e.quad(f,p,m,h,1052692):e.quad(p,f,h,m,1052692),e.part(t,n>0?`l`:`r`,[(r+.02)*n,d,a],`y`,n*1.15,()=>{e.box((r+.022)*n,d,u,.04,s-o,a-i,c,{tex:`paint`}),e.box((r+.055)*n,s-.12,i+.14,.03,.05,.16,t6)})}function l6(e,t,n,r,i,a,o){let s=Math.hypot(a-r,i-n),c=(a-r)/s,l=-(i-n)/s,u=(e,o)=>[[-t+o,i+c*e,a+l*e-o],[t-o,i+c*e,a+l*e-o],[t-o,n+c*e,r+l*e+o],[-t+o,n+c*e,r+l*e+o]];e.quad(...u(.008,.04),1052692),e.box(0,(n+i)/2+.03,(r+a)/2,t*.8,.07,s*.4,6975094),e.part(`kap`,`f`,[0,n+.03,r],`x`,-1.05,()=>{let t=u(.05,0),n=u(.02,0);e.quad(...t,o,{tex:`paint`}),e.quad(n[0],n[1],t[1],t[0],o,{tex:`paint`}),e.quad(n[1],n[2],t[2],t[1],o,{tex:`paint`}),e.quad(n[3],n[0],t[0],t[3],o,{tex:`paint`}),e.quad(n[3],n[2],n[1],n[0],1052692)})}var u6=e=>e.hw-.05;function d6(e,t,n,r,i){e.box(r,t+.08,n,.5,.16,.5,3882822),e.cyl(r,t+.25,n,.1,.1,.22,6,5659492),e.box(r,t+.42,n-.05,.2,.22,.62,3882822),e.box(r+.19,t+.36,n-.05,.16,.26,.26,6187834);for(let i of[-.055,.055])e.cyl(r+i,t+.45,n+.62,.035,.035,.8,5,2369067,{axis:`z`});e.cyl(r,t+.45,n+.95,.09,.09,.1,6,2369067,{axis:`z`});for(let r of[-1,1]){e.cyl(i*r,t+.16,n+.1,.12,.12,1.5,6,n6,{axis:`z`,top:1708040});for(let a of[-.5,0,.5])e.cyl(i*r,t+.16,n+.1+a,.135,.135,.05,6,9071142,{axis:`z`});e.box(i*r,t+.03,n-.3,.3,.06,.1,0xb3152b)}}function f6(e,t,n,r,i,a,o=!0){e.push(t,n,r,a,0,0,i),e.ball(0,.3,0,.2,0xb3441c,{seg:7,sy:.95}),e.ball(0,.36,-.12,.15,8004626,{seg:6}),e.cyl(0,.5,.15,.1,.06,.28,6,0xe08a1e,{ao:1}),e.ball(0,.68,.17,.085,0xe08a1e,{seg:6}),e.box(0,.79,.17,.03,.12,.16,0xd7263d,{ao:1,tz:.6}),e.box(0,.6,.27,.03,.09,.05,0xd7263d,{ao:1}),e.cyl(0,.68,.29,.03,.004,.1,4,0xffc914,{ao:1,axis:`z`});for(let t=-2;t<=2;t++)e.push(0,.38,-.2,t*.16,.55).box(0,.2,-.05,.05,.46,.09,t&1?1192735:2059066,{ao:1,tz:.5,shear:-.14}).pop();for(let t of[-1,1])e.box(.19*t,.32,-.03,.05,.2,.3,9056276,{ao:1,tz:.5}),o&&(e.box(.07*t,.07,.02,.025,.16,.025,0xe0b012),e.box(.07*t,0,.05,.08,.02,.13,0xe0b012));e.pop()}function p6(e,t){let n=t.wheelR*.95,r=t.hw*1.7,i=t.hw;for(let i of[t.wheelF,t.wheelB])e.cyl(0,n,i,.07,.07,r,6,3882822,{axis:`x`}),e.ball(0,n,i,.16,5659492,{seg:6});e.cyl(0,n,(t.wheelF+t.wheelB)/2,.05,.05,t.wheelF-t.wheelB,6,6975094,{axis:`z`});for(let r of[-1,1])e.box(i*.45*r,n+.03,(t.wheelF+t.wheelB)/2,.1,.1,t.hl*1.5,2369067);e.cyl(i*.7,n,t.wheelB*.4,.05,.05,t.hl*.9,6,9067066,{axis:`z`,tex:`metal`}),e.cyl(i*.7,n,t.wheelB*.7,.11,.11,t.hl*.34,8,9067066,{axis:`z`,tex:`metal`}),e.box(-i*.68,n,t.wheelB*.35,.34,.18,t.hl*.36,5659492,{tex:`metal`})}var m6=[function(e,t,n){e.hull([[-2.02,.36,.93],[1.9,.36,.93],[2.08,.62,.9021],[2.03,1.02,.8835],[1.74,1.14,.8835],[1.12,1.9,.7812],[.9,1.97,.7626],[-1.92,1.99,.7626],[-2.08,1.12,.93]],n.body,{colors:[Q,n.accent,null,null,null,null,n.accent,null,null]}),e.quad([-.9021,.62,2.08],[.9021,.62,2.08],[.8835,1.02,2.03],[-.8835,1.02,2.03],n.body,{tex:`paint`}),e.quad([-.8835,1.02,2.03],[.8835,1.02,2.03],[.8835,1.14,1.74],[-.8835,1.14,1.74],n.body,{tex:`paint`}),r6(e,[-.93*.93,1.15,1.745],[.93*.93,1.15,1.745],[.7626,1.88,1.15],[-.7626,1.88,1.15]),e.quad([-.7812,1.88,1.15],[.7812,1.88,1.15],[.7626,1.97,.9],[-.7626,1.97,.9],n.accent,{tex:`paint`}),e.quad([.93,.36,-2.02],[-.93,.36,-2.02],[-.93,1.12,-2.08],[.93,1.12,-2.08],n.body,{tex:`paint`}),r6(e,[.8835,1.16,-2.09],[-.8835,1.16,-2.09],[-.93*.8,1.93,-1.95],[.93*.8,1.93,-1.95]),a6(e,.9420000000000001,-2.03,2,.62,.84,n.second),a6(e,.9440000000000001,-2.03,2,.84,.89,n.accent),i6(e,.91605,.7905,.5,1.68,1.16,1.84,.52),i6(e,.91605,.78585,-.55,.4,1.16,1.86),i6(e,.91605,.78585,-1.9,-.65,1.16,1.86),e.box(.91,1.08,-.1,.09,1.36,.94,1381659,{ao:1}),e.box(.92,.72,-.1,.09,.14,.84,0xb3152b,{ao:1}),e.box(1.03,.42,-.1,.24,.07,1,t6),e.part(`pintu geser`,`l`,[1,1.7,-.65],`x`,.5,()=>e.box(1,1.12,-1.1,.06,1.3,.95,n.body,{tex:`paint`})),c6(e,`pintu sopir`,-1,.92,.52,1.5,.45,1.12,n.body),l6(e,.78,1.15,1.72,1.03,2.03,n.body),e.part(`bumper depan`,`f`,[.9,.46,2.06],`z`,-.3,()=>{e.box(0,.46,2.08,1.84,.2,.16,Q),e.box(0,.58,2.1,1.7,.05,.1,t6),e.sign(`plate`,0,.48,2.17,.46,.17)}),e.part(`bumper belakang`,`b`,[-.9,.46,-2.1],`z`,.3,()=>{e.box(0,.46,-2.12,1.84,.2,.14,Q),e.sign(`plate`,0,.48,-2.2,.46,.17,Math.PI)}),e.box(0,.82,2.08,.8,.14,.05,Q),o6(e,.68,.8,2.07,.3,.2,!0),o6(e,.76,.86,-2.07,.16,.34,!1),s6(e,t,.93),e.part(`rak atap`,`t`,[.7,2.05,-1.15],`z`,-.35,()=>{for(let t of[-1.6,-.7])e.box(0,2.1,t,1.5,.05,.06,Q);for(let t of[-1,1])e.box(.72*t,2.1,-1.15,.05,.05,1.1,Q);e.cyl(0,2.2,-1.15,.38,.38,.2,9,E3,{top:3816002}),e.cyl(0,2.31,-1.15,.17,.17,.03,7,t6)}),d6(e,1.98,.15,0,.62),e.sign(`angkot`,-.36,1.32,1.66,.62,.31,0,-.68),e.sign(`angkotBack`,0,1.36,-2.14,1.2,.3,Math.PI,-.17)},function(e,t,n){e.hull([[-1.3,.3,.68],[.35,.3,.68],[.35,.95,.68],[-1.1,.98,.68],[-1.36,.7,.68]],n.body,{}),e.hull([[.3,.3,.68],[1.1,.34,.36],[1.32,.52,.26],[1.24,.86,.27],[.92,1.06,.48],[.34,1.06,.68]],n.body,{}),r6(e,[-.5,1.07,.93],[.5,1.07,.93],[.52,1.64,.62],[-.52,1.64,.62]);for(let t of[-1,1])e.box(.54*t,1.35,.77,.07,.62,.08,n.body,{shear:-.3});e.box(0,1.35,.79,.05,.56,.05,n.body,{shear:-.28}),e.part(`atap terpal`,`t`,[0,1.1,-1.3],`x`,-.9,()=>e.hull([[-1.34,.98,.6732],[-1.22,.98,.6732],[-1.08,1.56,.646],[.7,1.6,.646],[.78,1.7,.5848],[.3,1.84,.5032],[-.95,1.82,.5032],[-1.28,1.62,.68*.9]],n.second,{tex:`thatch`,scale:1.4}));for(let t of[-1,1])e.box(.64*t,1.28,-.02,.06,.66,.06,n.second);e.box(0,1,-.72,1.2,.2,.5,8003371),e.box(0,1.25,-1,1.2,.42,.14,9184307),e.box(0,1.02,.14,.5,.18,.34,2302764),e.box(0,1.28,.1,.4,.42,.24,n.accent),e.ball(0,1.6,.12,.15,0xa8714a,{seg:6}),e.box(0,1.69,.13,.32,.08,.34,0xd7263d),e.box(0,1.16,.62,.72,.05,.05,Q),a6(e,.6900000000000001,-1.28,.3,.56,.66,n.accent),e.part(`lampu depan`,`f`,[0,.9,1.3],`x`,.8,()=>{e.box(0,.78,1.3,.24,.2,.08,t6),e.box(0,.78,1.35,.18,.15,.04,0xfff3c4,{ao:1})}),e.part(`spatbor depan`,`f`,[.2,.42,1.2],`z`,-.5,()=>{e.box(0,.42,1.24,.42,.1,.3,Q),e.sign(`plate`,0,.58,1.34,.46,.17)}),c6(e,`pintu kiri`,1,.68,-.5,.26,.36,.9,n.body),c6(e,`pintu kanan`,-1,.68,-.5,.26,.36,.9,n.body),o6(e,.52,.62,-1.35,.14,.14,!1),e.part(`bumper belakang`,`b`,[.6,.42,-1.34],`z`,-.4,()=>{e.box(0,.42,-1.36,1.3,.1,.1,t6),e.sign(`plate`,0,.52,-1.42,.46,.17,Math.PI)});for(let t of[-1,1])e.box(.68*t,.38,-.85,.1,.5,.74,1052692,{tz:.6,ao:1});e.part(`knalpot`,`b`,[0,.34,-1.3],`x`,.5,()=>{for(let t of[-1,1])e.cyl(.34*t,.34,-1.5,.09,.12,.5,6,6975094,{axis:`z`,top:657932})}),d6(e,1.82,-.2,0,.46)},function(e,t,n){let r=1.14;e.box(0,.66,-.3,.9,.24,6.3,2368554),e.hull([[1.5,.55,r],[3.35,.55,r],[3.46,.9,r],[3.42,1.6,r],[3.1,2.44,r*.92],[2.9,2.56,r*.9],[1.55,2.56,r*.9],[1.5,1.6,r]],n.body,{}),r6(e,[-1.083,1.66,3.415],[r*.95,1.66,3.415],[r*.88,2.4,3.13],[-1.14*.88,2.4,3.13]),i6(e,r*1.005,r*.935,1.95,3.25,1.62,2.36,.22),a6(e,1.152,1.52,3.42,1.2,1.4,n.second),e.box(0,1.16,3.462,1.5,.5,.05,1052692),e.part(`gril`,`f`,[0,.92,3.48],`x`,.9,()=>{e.box(0,1.16,3.5,1.5,.5,.05,Q);for(let t of[1.02,1.16,1.3])e.box(0,t,3.54,1.4,.05,.04,t6)}),e.part(`bumper depan`,`f`,[1.1,.6,3.5],`z`,-.28,()=>{e.box(0,.6,3.5,2.36,.34,.2,n.second),e.box(0,.84,3.52,2.36,.07,.16,t6),e.sign(`plate`,0,.6,3.62,.46,.17)}),c6(e,`pintu kiri`,1,r,1.9,3.1,.62,1.58,n.body),c6(e,`pintu kanan`,-1,r,1.9,3.1,.62,1.58,n.body),o6(e,.94,1.14,3.47,.26,.26,!0);for(let t of[-1,1])e.box(1.3099999999999998*t,1.9,3.2,.1,.42,.24,Q);for(let t=-2;t<=2;t++)e.box(t*.36,2.64,2.95,.16,.1,.12,0xff9f1c,{ao:1});e.box(0,1.02,-1.1,2.4,.14,4.9,8016432,{tex:`wood`});for(let t of[-1,1])for(let r of[1,-1])e.part(`papan ${t>0?`kiri`:`kanan`} ${r>0?`depan`:`belakang`}`,t>0?`l`:`r`,[1.17*t,1.1,-1.1+r*1.22],`z`,t*-1.25,()=>{let i=-1.1+r*1.225;e.box(1.17*t,1.72,i,.1,1.3,2.43,n.second,{tex:`wood`,scale:2.4}),e.box(1.2*t,2.42,i,.16,.12,2.43,n.accent,{tex:`paint`}),e.box(1.2*t,1.12,i,.16,.12,2.43,n.accent,{tex:`paint`});for(let r of[-.95,0,.95])e.box(1.21*t,1.75,i+r,.16,1.44,.12,n.accent,{tex:`paint`})});e.box(0,1.72,1.3199999999999998,2.4,1.5,.1,n.second,{tex:`wood`}),e.part(`bak belakang`,`b`,[0,1.08,-3.52],`x`,-1.5,()=>{e.box(0,1.72,-3.52,2.4,1.34,.1,n.second,{tex:`wood`}),e.sign(`truk1`,0,1.78,-3.5900000000000003,2.2,1,Math.PI)}),e.part(`bumper belakang`,`b`,[1.05,.78,-3.44],`z`,-.3,()=>{e.box(0,.78,-3.44,2.2,.3,.12,n.accent),e.sign(`truk2`,0,.78,-3.52,1.9,.26,Math.PI)});let i=[0xc8324a,2060241,0xe0b012,1541466];for(let t=0;t<6;t++)e.cyl(-.62+t%3*.62,1.78,-2.7+Math.floor(t/3)*.72,.28,.28,1.35,7,i[t%4],{tex:`metal`,top:5264476});e.part(`terpal`,`t`,[0,2.35,1.1],`x`,-.35,()=>e.hull([[-1.55,2.3,1.1],[1.2,2.3,1.1],[1.1,2.72,.9],[-.1,2.92,.7],[-1.4,2.7,.9]],3108767,{tex:`tarp`})),o6(e,.98,1.02,-3.5,.2,.2,!1);for(let n of[t.wheelF,t.wheelB])for(let t of[-1,1])e.box(1.06*t,.98,n,.34,.1,1.3,Q);for(let t of[-1,1])e.box(+t,.5,-2.75,.5,.56,.05,1052692);d6(e,2.58,2.2,0,.78)},function(e,t,n){let r=1.24;e.hull([[-4.35,.42,r],[4.3,.42,r],[4.5,.8,r],[4.46,1.5,r],[4.1,2.78,r*.95],[3.8,2.94,r*.9],[-4.2,2.94,r*.9],[-4.44,2.7,r*.95],[-4.46,.9,r]],n.body,{colors:[Q,null,null,null,null,0xf0f0f2,null,null,null]}),e.quad([-1.24,.42,4.3],[r,.42,4.3],[r,.8,4.5],[-1.24,.8,4.5],n.second,{tex:`paint`}),e.quad([-1.24,.8,4.5],[r,.8,4.5],[r,1.5,4.46],[-1.24,1.5,4.46],n.body,{tex:`paint`}),e.quad([-1.24,1.5,4.46],[r,1.5,4.46],[r*.95,2.78,4.1],[-1.178,2.78,4.1],Q),r6(e,[-1.1904,1.54,4.47],[-.04,1.54,4.47],[-.04,2.5,4.2],[-1.1408,2.5,4.2]),r6(e,[.04,1.54,4.47],[r*.96,1.54,4.47],[r*.92,2.5,4.2],[.04,2.5,4.2]),e.quad([-1.178,2.78,4.1],[r*.95,2.78,4.1],[r*.9,2.94,3.8],[-1.116,2.94,3.8],n.body,{tex:`paint`}),e.quad([r,.42,-4.35],[-1.24,.42,-4.35],[-1.24,.9,-4.46],[r,.9,-4.46],Q),e.quad([r,.9,-4.46],[-1.24,.9,-4.46],[-1.178,2.7,-4.44],[r*.95,2.7,-4.44],n.second,{tex:`paint`}),e.quad([r*.95,2.7,-4.44],[-1.178,2.7,-4.44],[-1.116,2.94,-4.2],[r*.9,2.94,-4.2],n.body,{tex:`paint`}),r6(e,[r*.86,1.9,-4.47],[-1.0664,1.9,-4.47],[-1.0168,2.56,-4.46],[r*.82,2.56,-4.46]);for(let t=0;t<4;t++)e.box(0,1+t*.1,-4.48,1.4,.05,.04,Q);i6(e,r*1.004,r*.965,-4.1,3.95,1.66,2.5,.2);for(let t=0;t<7;t++)a6(e,1.2458,-3.3+t*1.06,-3.2+t*1.06,1.64,2.5,Q);a6(e,1.252,-4.4,-.4,.5,1.6,n.second,1.6),a6(e,1.256,-.2,.25,.5,1.6,n.accent,1.6),a6(e,1.254,.5,.75,.5,1.6,n.second,1.6),e.sign(`bus`,1.27,1.2,-2.5,3,.62,Math.PI/2),e.sign(`bus`,-1.27,1.2,-2.5,3,.62,-Math.PI/2),e.sign(`busTop`,0,2.64,4.19,1.5,.24,0,-.27);for(let t of[1])e.box(1.2449999999999999*t,1.45,3.35,.04,1.8,.86,1381659,{ao:1}),r6(e,[1.27,.8,3.72],[1.27,.8,2.98],[1.26,2.25,2.98],[1.26,2.25,3.72]);o6(e,.88,.98,4.5,.46,.22,!0),e.part(`gril`,`f`,[.4,.98,4.51],`z`,-.7,()=>e.box(0,.98,4.51,.9,.16,.05,t6)),e.part(`bumper depan`,`f`,[1.2,.52,4.44],`z`,-.24,()=>{e.box(0,.52,4.44,2.5,.2,.2,Q),e.box(0,.65,4.47,2.4,.05,.16,t6),e.sign(`plate`,0,.5,4.56,.46,.17)});for(let t of[-1,1])for(let r of[1.5,-.2])e.part(`panel ${t>0?`kiri`:`kanan`} ${r>0?`depan`:`belakang`}`,t>0?`l`:`r`,[1.27*t,1.3,r],`z`,t*.9,()=>{e.box(1.275*t,.94,r,.05,.72,1.62,n.accent,{tex:`paint`}),e.box(1.306*t,1.18,r,.03,.05,1.56,t6)});o6(e,1.02,1.2,-4.47,.2,.7,!1),e.part(`bumper belakang`,`b`,[-1.2,.54,-4.46],`z`,.24,()=>{e.box(0,.54,-4.46,2.5,.22,.16,Q),e.sign(`plate`,0,.56,-4.55,.46,.17,Math.PI)}),e.part(`tutup mesin`,`b`,[0,1.5,-4.48],`x`,-.9,()=>{e.box(0,1.16,-4.49,1.6,.62,.05,n.body,{tex:`paint`});for(let t=0;t<4;t++)e.box(0,1+t*.1,-4.53,1.4,.05,.04,Q)});for(let t of[-1,1])e.box(1.46*t,2.3,4.42,.16,.5,.12,Q),e.box(1.34*t,2.58,4.3,.26,.06,.06,Q);s6(e,t,1.23),e.part(`corong telolet`,`t`,[.7,2.98,3.2],`z`,-.5,()=>{for(let t=-2;t<=2;t++)e.cyl(t*.3,3.1,3.35-Math.abs(t)*.08,.05,.15,.7,7,0xe0b012,{axis:`z`,top:3811845});e.box(0,3,3.1,1.6,.1,.2,Q)}),e.part(`AC atap`,`t`,[-.7,2.96,-2.2],`z`,.4,()=>e.box(0,3.06,-2.2,1.5,.24,1.6,0xdcdde2,{tx:.9,tz:.9})),d6(e,2.95,1.5,0,.84)},function(e,t,n){e.hull([[.15,.4,.92],[2.12,.4,.92],[2.3,.62,.8924],[2.28,1,.8832],[1.5,1.14,.874],[1,1.8,.7544],[.8,1.86,.92*.8],[.2,1.86,.92*.8],[.12,1.1,.8924]],n.body,{}),r6(e,[-.8464,1.16,1.5],[.8464,1.16,1.5],[.92*.8,1.78,1.03],[-.92*.8,1.78,1.03]),i6(e,.8924,.7636,.28,1.42,1.14,1.76,.42),a6(e,.932,.14,2.24,.72,.82,n.accent),a6(e,.932,.14,2.24,.6,.7,n.second),r6(e,[.644,1.2,.13],[-.644,1.2,.13],[-.644,1.76,.17],[.644,1.76,.17]),e.box(0,.66,-1.12,1.86,.12,2.5,4868690,{tex:`metal`});for(let t of[-1,1])e.part(t>0?`bak kiri`:`bak kanan`,t>0?`l`:`r`,[.9*t,.66,-1.12],`z`,t*-1.3,()=>{e.box(.9*t,.88,-1.12,.08,.5,2.5,n.body,{tex:`metal`,scale:1.4}),e.sign(`pikap`,.955*t,.9,-1.12,1.5,.36,t*Math.PI/2)}),e.part(t>0?`pagar kiri`:`pagar kanan`,t>0?`l`:`r`,[.9*t,1.12,-.1],`y`,t*.7,()=>{for(let r of[-2.2,-1.12,-.05])e.box(.9*t,1.42,r,.06,.66,.06,n.second);for(let r of[1.36,1.72])e.box(.9*t,r,-1.12,.05,.06,2.3,n.second)});e.part(`pintu bak`,`b`,[0,.66,-2.35],`x`,-1.5,()=>{e.box(0,.88,-2.35,1.86,.5,.08,n.body,{tex:`metal`,scale:1.4});for(let t of[1.36,1.72])e.box(0,t,-2.24,1.8,.06,.05,n.second);e.sign(`pikap`,0,.9,-2.41,1.1,.3,Math.PI)}),e.part(`muatan sayur`,`t`,[0,.8,-.9],`x`,-.3,()=>{let t=0;for(let n=-2;n<=-.9;n+=.42)for(let r=-.62;r<=.63;r+=.41)e.ball(r+t%2*.06,1.1+t%3*.06,n,.25,t++%4==1?0xcfe3a0:8829002,{tex:`leaf`,seg:6,rough:.06,seed:t});for(let t=0;t<5;t++)e.ball(-.5+t*.27,1.5+t%2*.05,-1.5+t%3*.25,.22,0xa89a2e,{seg:7,rough:.28,seed:t,sy:1.15})});for(let t of[-.55,0,.55])e.box(t,1.12,-.36,.48,.66,.46,0xd9c79a,{tex:`thatch`,tx:.8,tz:.7});for(let t=0;t<6;t++)e.cyl(-.6+t*.1,1.52,-.36+t%2*.1,.05,.02,.34,4,0xf2701d);e.part(`bumper depan`,`f`,[-.9,.46,2.26],`z`,.3,()=>{e.box(0,.46,2.28,1.86,.2,.18,Q),e.sign(`plate`,0,.48,2.38,.46,.17)}),l6(e,.78,1.15,1.56,1.01,2.27,n.body),c6(e,`pintu kiri`,1,.91,.3,1.34,.46,1.08,n.body),c6(e,`pintu kanan`,-1,.91,.3,1.34,.46,1.08,n.body),e.box(0,.8,2.3,.9,.2,.05,Q),e.box(0,.8,2.33,.86,.04,.04,t6),o6(e,.7,.8,2.28,.28,.22,!0),o6(e,.8,.86,-2.4,.16,.26,!1),e.part(`bumper belakang`,`b`,[.8,.48,-2.38],`z`,-.35,()=>{e.box(0,.48,-2.38,1.7,.14,.12,Q),e.sign(`plate`,0,.5,-2.45,.46,.17,Math.PI)}),s6(e,t,.91),d6(e,1.87,.45,0,.6)},function(e,t,n){e.hull([[.15,.36,.74],[1.35,.36,.74*.96],[1.66,.5,.666],[1.58,.78,.74*.92],[1.16,.86,.74*.96],[1.06,.62,.74*.96],[.72,.62,.74],[.58,.98,.74],[.12,1.02,.74]],n.body,{}),a6(e,.752,.18,1.3,.5,.6,n.accent),e.box(0,.98,.42,1.32,.14,.5,0xb3152b,{tex:`cloth`}),e.box(0,1.28,.16,1.32,.56,.13,0xb3152b,{tex:`cloth`,tx:.94}),e.part(`pijakan depan`,`f`,[.6,.44,1.66],`z`,-.5,()=>{e.box(0,.44,1.7,1.24,.1,.16,t6),e.sign(`plate`,0,.58,1.68,.46,.17,0,-.2)}),e.part(`lampu depan`,`f`,[0,.9,1.5],`x`,.9,()=>{for(let t of[-1,1])e.cyl(.46*t,.92,1.5,.12,.1,.14,8,t6,{axis:`z`}),e.cyl(.46*t,.92,1.58,.09,.09,.04,8,0xfff3c4,{axis:`z`})}),c6(e,`spatbor kiri`,1,.74,.2,.98,.4,.94,n.second),c6(e,`spatbor kanan`,-1,.74,.2,.98,.4,.94,n.second);for(let t of[-1,1])e.cyl(.68*t,1.36,1,.03,.03,1.02,5,t6),e.cyl(.68*t,1.4,.16,.03,.03,.9,5,t6);e.part(`tudung`,`t`,[0,1.84,.1],`x`,-.9,()=>{e.hull([[.02,1.82,.78],[1.22,1.78,.78],[1.28,1.86,.76],[.66,2.02,.6],[0,1.96,.7]],n.second,{tex:`tarp`,scale:1.1});for(let t=0;t<9;t++)e.box(-.68+t*.17,1.74,1.25,.1,.14,.02,t&1?n.accent:0xffffff,{ao:1,tx:.4});e.sign(`bentor`,0,1.5,.02,1.2,.3,Math.PI)}),e.part(`kandang ayam`,`t`,[.5,2,.55],`z`,-.6,()=>{e.box(0,2.04,.5,1,.05,.66,n6,{tex:`wood`}),e.box(0,2.42,.5,1,.05,.66,n6,{tex:`wood`});for(let t=0;t<7;t++)for(let n of[.18,.82])e.box(-.48+t*.16,2.23,n,.035,.36,.035,n6);for(let t=0;t<3;t++)for(let n of[-1,1])e.box(.48*n,2.23,.34+t*.16,.035,.36,.035,n6);f6(e,-.24,2.05,.5,.5,.4,!1),f6(e,.24,2.05,.46,.5,-.5,!1)}),e.box(0,.5,-.55,.16,.14,1.5,3882822),e.box(0,.52,-.5,.4,.36,.44,6975094,{tex:`metal`}),e.part(`tangki`,`r`,[0,.9,-.3],`z`,.5,()=>e.hull([[-.5,.82,.17],[-.05,.84,.17],[0,1.02,.15],[-.18,1.1,.12],[-.5,1.02,.14]],n.body,{bevel:.03})),e.hull([[-1.3,.9,.16],[-.5,.9,.17],[-.5,1.02,.16],[-1.34,1.06,.13]],1710624,{tex:`cloth`,bevel:.03}),e.box(0,1.24,-.1,.9,.05,.05,t6),e.box(0,1.06,-.06,.06,.4,.06,t6),e.part(`spatbor belakang`,`b`,[0,.95,-1.3],`x`,-.8,()=>{e.hull([[-1.66,.62,.12],[-1.2,.86,.12],[-1.2,.92,.12],[-1.72,.72,.12]],n.body,{bevel:.02}),e.box(0,.76,-1.68,.2,.1,.05,0xe0263a),e.sign(`plate`,0,.6,-1.72,.46,.17,Math.PI)}),e.part(`knalpot`,`b`,[-.22,.44,-.8],`x`,.5,()=>e.cyl(-.24,.42,-1.15,.06,.09,.9,6,0x9a9ea6,{axis:`z`,top:657932})),e.box(0,1.3,-.72,.4,.5,.26,2832999,{tex:`cloth`,shear:.05});for(let t of[-1,1])e.push(.25*t,1.42,-.55,0,-.9).box(0,0,.2,.1,.1,.5,2832999,{tex:`cloth`}).pop(),e.box(.17*t,.94,-.52,.13,.14,.46,2763312,{tex:`cloth`}),e.box(.22*t,.66,-.34,.12,.5,.13,2763312,{tex:`cloth`});e.ball(0,1.68,-.68,.15,0xa8714a,{seg:6}),e.cyl(0,1.84,-.68,.34,.02,.2,9,0xd9b06a,{tex:`thatch`,caps:!1}),d6(e,1,-.15,.56,.62)},function(e,t,n){let r=1.02;e.hull([[.95,.44,r],[2.42,.44,r*.96],[2.66,.72,r*.9],[2.62,1.22,r*.9],[2.2,1.44,r*.92],[1.94,2.12,r*.84],[1.7,2.24,r*.8],[1,2.24,r*.8],[.92,1.4,r]],n.body,{}),r6(e,[-.8772,1.48,2.2],[r*.86,1.48,2.2],[r*.8,2.08,1.97],[-1.02*.8,2.08,1.97]),i6(e,r*.96,r*.86,1.1,2.05,1.46,2.1,.22);for(let t of[-1,1])e.cyl(.58*t,1.42,2.42,.3,.27,.3,11,0xffffff,{axis:`z`,ao:1}),e.cyl(.58*t,1.42,2.59,.24,.22,.05,11,0xfff3c4,{axis:`z`,ao:1}),e.cyl(.53*t,1.4,2.63,.1,.1,.03,9,1315866,{axis:`z`,ao:1});e.part(`gril senyum`,`f`,[.5,.92,2.66],`z`,-.6,()=>{for(let t=-4;t<=4;t++)e.box(t*.14,.84+Math.abs(t)*Math.abs(t)*.012,2.68,.11,.2,.05,t&1?0xffffff:0xf4f4f0,{ao:1});e.box(0,.74,2.67,1,.05,.05,0xd7263d)}),e.part(`bumper depan`,`f`,[.95,.5,2.6],`z`,-.3,()=>{e.box(0,.5,2.62,1.96,.2,.2,n.second,{tex:`paint`}),e.sign(`plate`,0,.5,2.73,.46,.17)}),c6(e,`pintu kiri`,1,1.0150000000000001,1.08,1.98,.5,1.4,n.body),c6(e,`pintu kanan`,-1,1.0150000000000001,1.08,1.98,.5,1.4,n.body),e.box(0,.66,-.9,2.06,.22,3.6,n.accent,{tex:`paint`}),e.box(0,.79,-.9,2,.05,3.5,0xe9c48a,{tex:`wood`});for(let t of[-1,1])e.part(t>0?`lis kiri`:`lis kanan`,t>0?`l`:`r`,[1.05*t,.62,.7],`y`,t*.5,()=>{e.box(1.05*t,.66,-.9,.06,.34,3.5,n.second,{tex:`paint`});for(let n=0;n<9;n++)e.ball(1.09*t,.66,.7-n*.4,.06,n&1?0xfff3c4:0xff9f1c,{seg:5})});e.part(`papan belakang`,`b`,[0,.8,-2.7],`x`,-1.4,()=>{e.box(0,1.12,-2.68,2,.6,.06,n.second,{tex:`paint`}),e.sign(`odong`,0,1.12,-2.72,1.8,.44,Math.PI)}),e.part(`bumper belakang`,`b`,[-.9,.5,-2.66],`z`,.3,()=>{e.box(0,.5,-2.68,1.9,.16,.12,Q),e.sign(`plate`,0,.5,-2.75,.46,.17,Math.PI)}),o6(e,.86,.72,-2.7,.18,.16,!1),e.cyl(0,1.66,-.9,.1,.1,1.7,8,0xffc914);for(let t=0;t<4;t++){let n=Math.PI/4+t*Math.PI/2;e.cyl(Math.sin(n)*1.18,1.62,-.9+Math.cos(n)*1.5,.035,.035,1.66,6,t6)}e.part(`atap komidi`,`t`,[0,2.45,.6],`x`,-.35,()=>{for(let t=0;t<12;t++){let r=t/12*6.2832,i=(t+1)/12*6.2832,a=t&1?n.second:0xfff6e0,o=[Math.sin(r)*1.3,2.44,-.9+Math.cos(r)*1.72],s=[Math.sin(i)*1.3,2.44,-.9+Math.cos(i)*1.72];e.triangle(o,s,[0,3,-.9],a,`tarp`),e.triangle(s,o,[0,2.5,-.9],9184307,`tarp`),e.quad([o[0],2.28,o[2]],[s[0],2.28,s[2]],s,o,t&1?n.body:n.accent,{tex:`paint`}),e.quad([s[0],2.28,s[2]],[o[0],2.28,o[2]],o,s,9184307),e.ball(o[0],2.44,o[2],.07,t&1?0xfff3c4:0xff9f1c,{seg:5})}e.ball(0,3.08,-.9,.13,0xffc914,{seg:8})});for(let t=0;t<4;t++){let n=t*Math.PI/2+.5,r=Math.sin(n)*.66,i=-.9+Math.cos(n)*1,a=[0xffc914,0xff7a1a,7201023,0xffffff][t];e.part(`bebek ${t+1}`,t===0?`l`:t===2?`r`:t===1?`t`:`b`,[r,1,i],`z`,t&1?.7:-.7,()=>{e.cyl(r,1.62,i,.022,.022,1.6,5,t6),e.push(r,1.16+(t&1)*.16,i,n+Math.PI/2),e.ball(0,0,0,.25,a,{seg:8,sy:.85}),e.ball(0,.3,.17,.15,a,{seg:7}),e.box(0,.28,.34,.13,.05,.14,0xff7a1a,{ao:1}),e.box(0,.06,-.26,.16,.14,.16,a,{ao:1,tz:.4,shear:-.1});for(let t of[-1,1])e.ball(.09*t,.34,.27,.03,1315866,{seg:5});e.pop()})}s6(e,t,1.03),d6(e,2.25,1.3,0,.7)}],h6={1:`front`,5:`back`};function g6(e,t,n=r0,r=.5){let i=n0[e],a=new t2;return a.push(0,-i.ride,0),m6[e](a,i,T3[e][t%T3[e].length]),p6(a,i),function(e,t,n){let r=5659492,i=t.hw,a=t.hl,o=t.ride*.62;if(n.body>=1&&e.part(`pagar depan`,`f`,[i*.9,o,a+.1],`z`,-.35,()=>{for(let t of[.3,.62])e.cyl(0,o+t-.2,a+.16,.05,.05,i*1.8,7,t6,{axis:`x`});for(let t of[-1,0,1])e.box(i*.55*t,o+.2,a+.12,.08,.7,.08,r)}),n.body>=2)for(let n of[-1,1])e.part(n>0?`pelat kiri`:`pelat kanan`,n>0?`l`:`r`,[(i+.06)*n,o+.3,(t.wheelF+t.wheelB)/2],`z`,n*.9,()=>{let a=(t.wheelF+t.wheelB)/2,o=t.wheelF-t.wheelB-t.wheelR*2.6;e.box((i+.07)*n,t.ride*.5,a,.05,.36,o,r,{tex:`chrome`});for(let r of[-1,1])for(let s of[-1,1])e.ball((i+.1)*n,t.ride*.5+s*.12,a+r*o*.42,.045,t6,{seg:5})});if(n.body>=3&&e.part(`tanduk`,`f`,[0,o+.1,a+.2],`x`,.8,()=>{for(let t of[-1,-.33,.33,1])e.cyl(i*.7*t,o-.05,a+.42,.09,.005,.5,6,0xd9d2c0,{axis:`z`})}),n.engine>=2)for(let n of[-1,1]){let r=t.hh*1.5;e.cyl((i+.08)*n,t.ride*.5+r/2,-a*.78,.07,.07,r,7,t6),e.cyl((i+.08)*n,t.ride*.5+r,-a*.78,.09,.07,.12,7,921106)}n.engine>=3&&e.part(`turbin`,`b`,[0,t.ride*.8,-a],`x`,.7,()=>{e.cyl(0,t.ride*.85,-a-.16,.26,.2,.5,10,r,{axis:`z`,top:1052692}),e.cyl(0,t.ride*.85,-a-.42,.2,.17,.06,10,0xff9f1c,{axis:`z`})}),n.jurus>=2&&e.part(`antena`,`t`,[-i*.7,t.ride+t.hh*.8,-a*.5],`x`,-.8,()=>{e.cyl(-i*.7,t.ride+t.hh+.5,-a*.5,.02,.01,1.3,4,2369067),e.box(-i*.7+.16,t.ride+t.hh+1,-a*.5,.32,.2,.02,n.jurus>=3?0xffc914:0xd7263d,{ao:1})})}(a,i,n),a.pop(),a.tessellate(r),a}function _6(){let e=new t2;e.cyl(0,0,0,1,1,.86,15,E3,{axis:`x`,top:3026485,ao:1});for(let t of[-1,1])e.cyl(.46*t,0,0,t>0?1:.86,t>0?.86:1,.08,15,3026485,{axis:`x`,ao:1});for(let t of[-1,1]){e.cyl(.5*t,0,0,.58,.58,.08,8,0xb9bcc4,{axis:`x`,ao:1}),e.cyl(.55*t,0,0,.2,.2,.1,5,0xffc914,{axis:`x`,ao:1});for(let n=0;n<4;n++){let r=n/4*Math.PI*2+.4;e.box(.56*t,Math.cos(r)*.38,Math.sin(r)*.38,.03,.14,.14,3816002,{ao:1})}}return e}var v6=[0xff5a3c,4164863,5820762,0xffffff,0xffc914],y6=e=>`<svg viewBox="0 0 24 24" aria-hidden="true">${e}</svg>`,b6={rocket:y6(`<path d="M12 2c3 3 4 6 4 10v4H8v-4c0-4 1-7 4-10z"/><path d="M8 12l-4 4v4l4-3M16 12l4 4v4l-4-3M11 17h2v5h-2z"/>`),homing:y6(`<path fill-rule="evenodd" d="M11 1h2v3.1A8 8 0 0 1 19.900 11H23v2h-3.100A8 8 0 0 1 13 19.900V23h-2v-3.100A8 8 0 0 1 4.100 13H1v-2h3.100A8 8 0 0 1 11 4.100zM12 6.200a5.800 5.800 0 1 0 0 11.600 5.800 5.800 0 0 0 0-11.600z"/><circle cx="12" cy="12" r="2.600"/>`),mine:y6(`<path fill-rule="evenodd" d="M8 2h8v4h-1.500v1.200C18 8 19.500 10 19.500 13v4c0 3-2 5-4.500 5H9c-2.500 0-4.500-2-4.500-5v-4c0-3 1.500-5 5-5.800V6H8zm2 1.600V5h4V3.600z"/>`),gun:y6(`<path d="M2 8h13V6h3v2h4v3h-4v2h-5l-1 3H9l-.500 4H4l1-7H2z"/>`),special:y6(`<path d="M12 1l2.800 6.800L22 8.500l-5.500 4.800L18.200 21 12 17l-6.200 4 1.700-7.700L2 8.500l7.200-.700z"/>`),turbo:y6(`<path d="M14 1L4 14h6l-2 9L19 9h-6.500z"/>`),brake:y6(`<path fill-rule="evenodd" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 2.600a6.400 6.400 0 1 1 0 12.800 6.400 6.400 0 0 1 0-12.800z"/><path d="M10.800 7.500h2.400v6h-2.400zM10.800 14.800h2.400v2.200h-2.400z"/>`),next:y6(`<path d="M4 5l8 7-8 7zM12 5l8 7-8 7z"/>`),prev:y6(`<path d="M20 5l-8 7 8 7zM12 5l-8 7 8 7z"/>`),gear:y6(`<path fill-rule="evenodd" d="M10 1h4l.6 2.800 1.900.800L19 3l2.800 2.800-1.500 2.500.800 1.900L24 10.800v3l-2.900.700-.800 1.900 1.500 2.500L19 21.700l-2.500-1.500-1.900.800L14 23h-4l-.600-2.800-1.900-.800L5 21l-2.800-2.800 1.500-2.500-.800-1.900L0 13.200v-3l2.900-.700.800-1.900L2.200 5.100 5 2.300l2.500 1.500 1.900-.800zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/>`),lock:y6(`<path fill-rule="evenodd" d="M7 10V7a5 5 0 0 1 10 0v3h2v12H5V10zm2.500 0h5V7a2.500 2.500 0 0 0-5 0zM11 14v4h2v-4z"/>`),tick:y6(`<path d="M9 20L2 13l3-3 4 4L19 4l3 3z"/>`),wheel:y6(`<path fill-rule="evenodd" d="M12 1a11 11 0 1 1 0 22 11 11 0 0 1 0-22zm0 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 3a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"/>`),pause:y6(`<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>`),full:y6(`<path d="M3 3h7v3H6v4H3zM14 3h7v7h-3V6h-4zM3 14h3v4h4v3H3zM18 14h3v7h-7v-3h4z"/>`)},x6=[b6.rocket,b6.homing,b6.mine],S6=`
<div class="hurt"></div>
<div class="tags"></div>
<div class="reticle" hidden><i></i><i></i><i></i><i></i></div>
<ol class="board"></ol>
<div class="lives" hidden>${b6.wheel.repeat(s0.lives)}</div>
<div class="boss" hidden><b></b><i><u></u></i></div>
<div class="toast"></div>
<div class="clock"><b>5:00</b><span>Poin <em>0</em> dari ${G.killGoal}</span></div>
<div class="corner"><canvas class="radar" width="176" height="176"></canvas><button class="ico pause" type="button" aria-label="Jeda">${b6.pause}</button></div>
<ul class="feed"></ul>
<div class="banner"><b></b><span></span></div>
<div class="count"></div>
<div class="vitals">
  <div class="plate"><strong></strong><span class="loot">${b6.gear}<b>0</b></span><span class="hpn"></span></div>
  <div class="bar hp"><i></i><u></u></div>
  <div class="bar turbo"><i></i></div>
</div>
<div class="arms">
  <div class="slots">${T1.map((e,t)=>`<div class="slot" data-w="${t}">${x6[t]}<b>0</b><small>${e.short}</small></div>`).join(``)}</div>
  <div class="bar jurus"><i></i><span></span></div>
  <div class="bar heat"><i></i></div>
</div>
<div class="touch">
  <div class="stick-zone"><div class="stick"><div class="knob"></div></div></div>
  <div class="pad">
    <button type="button" class="t gun" data-btn="gun" aria-label="Tembak senapan">${b6.gun}</button>
    <button type="button" class="t fire" data-btn="fire" aria-label="Tembak senjata"><span class="wi">${x6[0]}</span><b>0</b></button>
    <button type="button" class="t special" data-btn="special" aria-label="Jurus">${b6.special}</button>
    <button type="button" class="t turbo" data-btn="turbo" aria-label="Turbo">${b6.turbo}</button>
    <button type="button" class="t hand" data-btn="handbrake" aria-label="Rem tangan">${b6.brake}</button>
    <button type="button" class="t next" data-btn="next" aria-label="Ganti senjata">${b6.next}</button>
  </div>
</div>`,C6=new z,w6=[`melibas`,`bikin mogok`,`menggilas`],T6={[t0.gun]:`memberondong`,[t0.ram]:`menyeruduk`,[t0.rocket]:`memetasani`,[t0.homing]:`mengejar habis`,[t0.mine]:`menjebak`,[t0.special]:`menjurusi`,[t0.boom]:`membakar`},E6=class{root;q;tags=[];map;radar;bannerT=0;hurtT=0;boardT=0;radarT=0;lastCount=-1;cache=new Map;specialReady=!1;warned=!1;onCount=null;constructor(e,t){this.root=document.createElement(`div`),this.root.id=`hud`,this.root.hidden=!0,this.root.innerHTML=S6,e.append(this.root),this.q=e=>this.root.querySelector(e);let n=this.q(`.tags`);for(let e=0;e<6;e++){let e=document.createElement(`div`);e.className=`tag`,e.innerHTML=`<b></b><i><u></u></i>`,e.hidden=!0,n.append(e),this.tags.push(e)}this.radar=this.q(`.radar`).getContext(`2d`),this.map=function(e){let t=document.createElement(`canvas`);t.width=t.height=240;let n=t.getContext(`2d`),r={grass:`#5c7a38`,road:`#8d8c97`,dirt:`#8c6a42`,paving:`#9a6a50`,sawah:`#86a832`,river:`#3f6f7a`,concrete:`#77746c`};for(let t=-120;t<120;t+=2)for(let i=-120;i<120;i+=2)n.fillStyle=Math.max(Math.abs(i),Math.abs(t))>107?`#33432a`:r[e.zone(i+1,t+1)],n.fillRect(i+120,t+120,2,2);for(let t of e.props)t.ghost||t.smash||t.kind===`column`||(n.save(),n.translate(t.x+120,t.z+120),n.rotate(-t.yaw),n.fillStyle=t.kind===`bridge`?`#a9a8b2`:t.kind===`ramp`?`#ffc914`:t.kind===`house`?`#b5563a`:`#3a3742`,n.fillRect(-t.hx,-t.hz,t.hx*2,t.hz*2),n.restore());return t}(t)}set(e,t,n){this.cache.get(e)!==t&&(this.cache.set(e,t),n(t))}reset(e,t){this.cache.clear(),this.q(`.feed`).textContent=``,this.bannerT=this.hurtT=0,this.q(`.banner`).classList.remove(`on`),this.lastCount=-1,this.specialReady=this.warned=!1;let n=e.vehicles[t];this.q(`.plate strong`).textContent=n.def.name,this.wave=e.waves!==null,this.q(`.board`).hidden=this.wave,this.q(`.lives`).hidden=!this.wave,this.q(`.clock`).classList.toggle(`wave`,this.wave),this.q(`.boss`).hidden=!0,this.q(`.toast`).classList.remove(`on`),this.loot(0)}wave=!1;loot(e){this.set(`loot`,String(e),t=>{let n=this.q(`.loot`);n.querySelector(`b`).textContent=t,n.classList.remove(`up`),n.offsetWidth,e&&n.classList.add(`up`)})}toast(e,t){let n=this.q(`.toast`);n.innerHTML=b6.tick;for(let[r,i]of[[`b`,e],[`span`,t]]){let e=document.createElement(r);e.textContent=i,n.append(e)}n.classList.add(`on`),clearTimeout(this.toastT),this.toastT=window.setTimeout(()=>n.classList.remove(`on`),4200)}toastT=0;banner(e,t=``,n=`yellow`,r=1.6){let i=this.q(`.banner`);i.dataset.tone=n,i.querySelector(`b`).textContent=e,i.querySelector(`span`).textContent=t,i.classList.remove(`on`),i.offsetWidth,i.classList.add(`on`),this.bannerT=r}feed(e,t,n,r){let i=document.createElement(`li`);r&&(i.className=`mine`);for(let[r,a]of[[`b`,e],[`span`,t],[`b`,n]]){let e=document.createElement(r);e.textContent=a,i.append(e)}let a=this.q(`.feed`);for(a.append(i);a.children.length>4;)a.firstChild.remove();setTimeout(()=>i.remove(),5200)}handle(e,t,n){if(e.t===q.kill){let r=t.vehicles[e.a]?.name,i=t.vehicles[e.b]?.name??`?`;r?this.feed(r,T6[Math.round(e.v)]??w6[(e.a*7+e.b*3+t.tick)%w6.length],i,e.a===n||e.b===n):this.feed(i,`celaka sendiri`,``,e.b===n),e.b===n?this.banner(`Ringsek!`,r&&e.a!==n?`oleh ${r}`:`ulah sendiri`,`red`,2.6):e.a===n&&(t.vehicles[e.b]?.boss?this.banner(`Bos tumbang!`,i,`yellow`,2.4):this.wave||this.banner(`+1 poin`,`${i} tamat`,`yellow`,1.5))}else if(e.t===q.hit&&e.a===n)this.hurtT=Math.min(.5,Math.max(this.hurtT,.12+e.v/50));else if(e.t===q.pickup&&e.a===n){let t=e.b<T1.length?` +${T1[e.b].pickup}`:e.b===3?` +${G.repair}`:``;this.banner(e0[e.b]+t,``,`green`,.9)}else e.t===q.start?this.banner(this.wave?`Siap-siap!`:`Tancap gas!`,``,`yellow`,1.1):e.t===q.wave&&(e.b===1?this.banner(`Gelombang ${e.a} beres`,`bodi diperbaiki, peluru ditambah`,`green`,2.6):e.b===2?this.banner(`Bos datang!`,t.waves?.queue[0]?.name??t.waves?.boss?.name??``,`red`,2.8):this.banner(`Gelombang ${e.a}`,`${Math.round(e.v)} musuh`,`yellow`,1.9))}update(e,t,n,r,i,a,o){let s=e.vehicles[t];if(!s)return;this.bannerT-=a,this.bannerT<=0&&this.q(`.banner`).classList.remove(`on`),this.hurtT=Math.max(0,this.hurtT-a),this.set(`hurt`,(this.hurtT*1.8).toFixed(2),e=>this.q(`.hurt`).style.opacity=e);let c=e.waves,l=Math.max(0,Math.ceil(e.phase===1?e.phaseT:e.phase===0?G.matchTime:0));if(c){let e=c.restT>0,t=Math.max(1,e?c.n+1:c.n);this.set(`time`,e&&c.n>0?`${Math.ceil(c.restT)}`:`Gelombang ${t}`,e=>this.q(`.clock b`).textContent=e),this.set(`sub`,e?c.n>0?`Istirahat, lalu gelombang ${t}`:`Bersiap`:`Sisa ${c.left} musuh`,e=>this.q(`.clock span`).textContent=e),this.set(`lives`,String(c.lives),e=>this.q(`.lives`).querySelectorAll(`svg`).forEach((t,n)=>t.classList.toggle(`off`,n>=Number(e))));let n=c.boss;this.set(`boss`,n?n.name:``,e=>{this.q(`.boss`).hidden=!e,this.q(`.boss b`).textContent=e}),n&&this.set(`bosshp`,(n.hp/n.def.hp).toFixed(3),e=>this.q(`.boss u`).style.transform=`scaleX(${e})`)}else this.set(`time`,`${Math.floor(l/60)}:${String(l%60).padStart(2,`0`)}`,e=>this.q(`.clock b`).textContent=e),this.set(`sub`,String(s.kills),e=>{this.q(`.clock span`).innerHTML=`Poin <em>${e}</em> dari ${G.killGoal}`});this.set(`late`,String(!c&&e.phase===1&&l<=30),e=>this.q(`.clock`).classList.toggle(`late`,e===`true`)),!c&&e.phase===1&&l===60&&!this.warned&&(this.warned=!0,this.banner(`Tinggal 1 menit`,``,`yellow`,1.5));let u=e.phase===0?Math.ceil(e.phaseT):0;if(u!==this.lastCount){this.lastCount=u;let e=this.q(`.count`);e.textContent=u>0&&u<=3?String(u):``,e.classList.remove(`pop`),e.offsetWidth,e.classList.add(`pop`),u>0&&u<=3&&this.onCount?.(u)}let d=Math.max(0,s.hp/s.def.hp);this.set(`hp`,d.toFixed(3),e=>{this.q(`.hp i`).style.transform=`scaleX(${e})`,this.q(`.hp u`).style.transform=`scaleX(${e})`,this.q(`.hpn`).textContent=String(Math.ceil(s.hp)),this.q(`.vitals`).classList.toggle(`low`,d<.3)}),this.set(`turbo`,(s.turbo/100).toFixed(2),e=>{this.q(`.turbo i`).style.transform=`scaleX(${e})`,this.q(`.t.turbo`).style.setProperty(`--k`,e)}),this.set(`heat`,`${s.heat.toFixed(2)}${s.overheated}`,()=>{this.q(`.heat i`).style.transform=`scaleX(${s.heat.toFixed(2)})`,this.q(`.heat`).classList.toggle(`over`,s.overheated),this.q(`.t.gun`).style.setProperty(`--k`,s.heat.toFixed(2)),this.q(`.t.gun`).classList.toggle(`over`,s.overheated)});let f=s.special>=100;this.set(`special`,`${Math.floor(s.special)}`,()=>{this.q(`.jurus i`).style.transform=`scaleX(${(s.special/100).toFixed(2)})`,this.q(`.jurus span`).textContent=s.def.specialName;for(let e of[`.jurus`,`.t.special`])this.q(e).classList.toggle(`ready`,f);this.q(`.t.special`).style.setProperty(`--k`,(s.special/100).toFixed(2))}),f&&!this.specialReady&&s.alive&&e.phase===1&&this.banner(`Jurus siap`,s.def.specialName,`blue`,1.3),this.specialReady=f,this.set(`arms`,`${s.ammo.join()}-${i}`,()=>{this.root.querySelectorAll(`.slot`).forEach((e,t)=>{e.classList.toggle(`sel`,t===i),e.classList.toggle(`empty`,s.ammo[t]===0),e.querySelector(`b`).textContent=String(s.ammo[t])});let e=this.q(`.t.fire`);e.querySelector(`.wi`).innerHTML=x6[i],e.querySelector(`b`).textContent=String(s.ammo[i]),e.classList.toggle(`empty`,s.ammo[i]===0)}),this.boardT-=a,this.boardT<=0&&!this.wave&&(this.boardT=.3,this.board(e,t)),this.radarT-=a,this.radarT<=0&&(this.radarT=.045,this.drawRadar(e,t,n,r)),this.placeTags(e,t,n,r,o)}board(e,t){let n=e.ranking(),r=n.map(e=>`${e.id}:${e.kills}:${e.name}`).join();this.set(`board`,r,()=>{let e=this.q(`.board`);e.textContent=``,n.forEach((n,r)=>{if(r>2&&n.id!==t)return;let i=document.createElement(`li`);i.className=n.id===t?`me`:``;let a=document.createElement(`i`),o=document.createElement(`span`),s=document.createElement(`b`);a.textContent=String(r+1),o.textContent=n.name,s.textContent=String(n.kills),i.append(a,o,s),e.append(i)})})}placeTags(e,t,n,r,i){let a=innerWidth,o=innerHeight,s=e.vehicles[t],c=this.q(`.reticle`),l=!1;for(let i of e.vehicles){let u=this.tags[i.id],d=i.active&&i.alive&&i.id!==t&&e.phase===1,f=n[i.id].p,p=Math.hypot(f.x-r.position.x,f.z-r.position.z);if(!d||p>95||(C6.set(f.x,f.y+i.def.hh+1.5,f.z).project(r),C6.z>1||Math.abs(C6.x)>1.1||Math.abs(C6.y)>1.1)){u.hidden||=!0;continue}u.hidden=!1;let m=Math.max(.62,1-p/190);if(u.style.transform=`translate(${(C6.x+1)*a/2}px, ${(1-C6.y)*o/2}px) translate(-50%, -100%) scale(${m.toFixed(2)})`,this.set(`n${i.id}`,i.name,e=>u.querySelector(`b`).textContent=e),this.set(`h${i.id}`,(i.hp/i.def.hp).toFixed(2),e=>u.querySelector(`u`).style.transform=`scaleX(${e})`),s?.alive&&s.lockId===i.id){l=!0,C6.set(f.x,f.y,f.z).project(r);let e=Math.max(34,Math.min(150,(i.def.hl+i.def.hw)*(o/2.2/Math.max(6,p))*1.7));c.style.transform=`translate(${(C6.x+1)*a/2}px, ${(1-C6.y)*o/2}px) translate(-50%, -50%)`,c.style.width=c.style.height=`${e}px`}}c.hidden=!l,this.set(`fire`,String((i&c0.gun)!==0),e=>c.classList.toggle(`hot`,e===`true`))}drawRadar(e,t,n,r){let i=this.radar,a=88/62,o=n[t].p,s=r.getWorldDirection(C6),c=Math.hypot(s.x,s.z)||1,l=s.x/c,u=s.z/c;i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,176,176),i.save(),i.beginPath(),i.arc(88,88,85,0,7),i.clip(),i.fillStyle=`#3f5230`,i.fillRect(0,0,176,176);let d=240/this.map.width;i.setTransform(-u*a,-l*a,l*a,-u*a,88,88),i.translate(-o.x,-o.z),i.scale(d,d),i.imageSmoothingEnabled=!1,i.drawImage(this.map,-this.map.width/2,-this.map.height/2),i.setTransform(1,0,0,1,0,0);let f=(e,t)=>{let n=e-o.x,r=t-o.z,i=(-n*u+r*l)*a,s=-(n*l+r*u)*a,c=Math.hypot(i,s);return c>76&&(i*=76/c,s*=76/c),[88+i,88+s,c]};for(let t=0;t<e.pickupType.length;t++){if(e.pickupT[t]>0)continue;let n=e.arena.pickups[t],[r,a,o]=f(n.x,n.z);o>76||(i.fillStyle=`#${v6[e.pickupType[t]].toString(16).padStart(6,`0`)}`,i.fillRect(r-3,a-3,6,6))}for(let t of e.traffic.list){if(!t.on)continue;let[e,n,r]=f(t.v.p.x,t.v.p.z);if(r>76)continue;let a=t.kind===cv.box||t.kind===cv.tangki;i.fillStyle=`#15131c`,i.beginPath(),i.arc(e,n,a?5.5:4,0,7),i.fill(),i.fillStyle=t.kind===cv.box?`#ffe27a`:t.kind===cv.tangki?`#ff8a1e`:`#aeb4bd`,i.beginPath(),i.arc(e,n,a?4:2.6,0,7),i.fill()}for(let r of e.vehicles){if(!r.active||!r.alive||r.id===t)continue;let[a,o]=f(n[r.id].p.x,n[r.id].p.z);i.fillStyle=`#15131c`,i.beginPath(),i.arc(a,o,7,0,7),i.fill(),i.fillStyle=r.id===e.vehicles[t].lockId?`#ffc914`:`#ff3b4e`,i.beginPath(),i.arc(a,o,5,0,7),i.fill()}i.restore(),i.translate(88,88),i.fillStyle=`#ffffff`,i.strokeStyle=`#15131c`,i.lineWidth=2.5,i.beginPath(),i.moveTo(0,-10),i.lineTo(7,8),i.lineTo(0,4),i.lineTo(-7,8),i.closePath(),i.stroke(),i.fill(),i.setTransform(1,0,0,1,0,0),i.strokeStyle=`#15131c`,i.lineWidth=6,i.beginPath(),i.arc(88,88,85,0,7),i.stroke(),i.strokeStyle=`#ffc914`,i.lineWidth=2.5,i.beginPath(),i.arc(88,88,85,0,7),i.stroke()}},eb={KeyW:`up`,ArrowUp:`up`,KeyS:`down`,ArrowDown:`down`,KeyA:`left`,ArrowLeft:`left`,KeyD:`right`,ArrowRight:`right`,KeyJ:`gun`,KeyK:`fire`,KeyL:`special`,KeyE:`special`,KeyF:`fire`,ShiftLeft:`turbo`,ShiftRight:`turbo`,Space:`hand`,KeyH:`horn`,KeyC:`back`},tb=class{cmd={steer:0,throttle:0,btn:0,weapon:0};lookBack=!1;enabled=!1;touchUsed=!1;onPause=null;onWeapon=null;down=new Set;touch={steer:0,throttle:0,btn:0};padPrev=[];constructor(e){window.addEventListener(`keydown`,e=>{if(e.target?.tagName===`INPUT`)return;if(e.code===`Escape`||e.code===`KeyP`){e.repeat||this.onPause?.();return}if(!this.enabled)return;let t=eb[e.code];if(t&&(this.down.add(t),e.preventDefault()),e.repeat)return;(e.code===`KeyQ`||e.code===`Tab`)&&(this.cycle(1),e.preventDefault());let n=[`Digit1`,`Digit2`,`Digit3`].indexOf(e.code);n>=0&&(this.cmd.weapon=n,this.onWeapon?.())}),window.addEventListener(`keyup`,e=>{let t=eb[e.code];t&&this.down.delete(t)}),window.addEventListener(`blur`,()=>this.reset()),document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.reset()}),e.addEventListener(`pointerdown`,e=>{e.pointerType===`touch`?this.touchUsed=!0:this.enabled&&this.down.add(e.button===2?`fire`:e.button===1?`special`:`gun`)}),window.addEventListener(`pointerup`,e=>{e.pointerType!==`touch`&&this.down.delete(e.button===2?`fire`:e.button===1?`special`:`gun`)}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`wheel`,e=>{this.enabled&&this.cycle(e.deltaY>0?1:-1)},{passive:!0})}reset(){this.down.clear(),this.touch.steer=this.touch.throttle=this.touch.btn=0}cycle(e){this.cmd.weapon=(this.cmd.weapon+e+T1.length)%T1.length,this.onWeapon?.()}poll(){let e=e=>+!!this.down.has(e),t=e(`right`)-e(`left`)+this.touch.steer,n=e(`up`)-e(`down`)+this.touch.throttle,r=this.touch.btn;e(`gun`)&&(r|=c0.gun),e(`fire`)&&(r|=c0.fire),e(`special`)&&(r|=c0.special),e(`turbo`)&&(r|=c0.turbo),e(`hand`)&&(r|=c0.handbrake),e(`horn`)&&(r|=c0.horn),this.lookBack=e(`back`)>0;let i=navigator.getGamepads?.().find(e=>e?.connected&&e.mapping===`standard`);if(i){let e=i.axes[0]??0;Math.abs(e)>.14&&(t+=e);let a=i.buttons.map(e=>e.pressed);n+=(i.buttons[7]?.value??0)-(i.buttons[6]?.value??0),(a[5]||a[0])&&(r|=c0.gun),a[2]&&(r|=c0.fire),a[3]&&(r|=c0.special),a[4]&&(r|=c0.turbo),a[1]&&(r|=c0.handbrake),a[10]&&(r|=c0.horn),a[11]&&(this.lookBack=!0),this.enabled&&a[15]&&!this.padPrev[15]&&this.cycle(1),this.enabled&&a[14]&&!this.padPrev[14]&&this.cycle(-1),a[9]&&!this.padPrev[9]&&this.onPause?.(),this.padPrev=a}return this.enabled||(t=n=r=0),this.cmd.steer=xr(t,-1,1),this.cmd.throttle=xr(n,-1,1),this.cmd.btn=r,this.cmd}},nb=class{constructor(e,t,n){let r=e.querySelector(`.stick-zone`),i=e.querySelector(`.stick`),a=e.querySelector(`.knob`),o=-1,s=0,c=0,l=(e,n)=>{let r=e-s,i=n-c,o=Math.hypot(r,i);o>54&&(r*=54/o,i*=54/o),a.style.transform=`translate(${r}px, ${i}px)`;let l=r/54,u=-i/54;t.touch.steer=Math.abs(l)<.12?0:Math.sign(l)*Math.min(1,((Math.abs(l)-.12)/.7)**1.15),t.touch.throttle=u>-.35?o<8?0:1:-1},u=e=>{e.pointerId===o&&(o=-1,i.classList.remove(`on`),i.style.left=i.style.top=``,a.style.transform=``,t.touch.steer=t.touch.throttle=0)};r.addEventListener(`pointerdown`,e=>{if(o>=0)return;e.preventDefault(),t.touchUsed=!0,o=e.pointerId,r.setPointerCapture(o);let n=r.getBoundingClientRect();s=e.clientX,c=e.clientY,i.style.left=`${s-n.left}px`,i.style.top=`${c-n.top}px`,i.classList.add(`on`),l(s,c-.01)}),r.addEventListener(`pointermove`,e=>{e.pointerId===o&&l(e.clientX,e.clientY)});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])r.addEventListener(e,u);e.querySelectorAll(`[data-btn]`).forEach(e=>{let r=e.dataset.btn,i=r===`next`?0:c0[r],a=new Set;e.addEventListener(`pointerdown`,o=>{o.preventDefault(),t.touchUsed=!0,a.add(o.pointerId);try{e.setPointerCapture(o.pointerId)}catch{}e.classList.add(`on`),r===`next`?t.cycle(1):t.touch.btn|=i,n()&&navigator.vibrate?.(8)});let o=n=>{a.delete(n.pointerId),a.size||(e.classList.remove(`on`),t.touch.btn&=~i)};for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,o);e.addEventListener(`contextmenu`,e=>e.preventDefault())})}},rb=function(e,t){let n=e,r=ab[t],i=null,a=0,o=null,s=[],c={},l=function(e,t){a=n*4+17,i=function(e){let t=Array(e);for(let n=0;n<e;n+=1){t[n]=Array(e);for(let r=0;r<e;r+=1)t[n][r]=null}return t}(a),u(0,0),u(a-7,0),u(0,a-7),p(),f(),h(e,t),n>=7&&m(e),o??=v(n,r,s),g(o,t)},u=function(e,t){for(let n=-1;n<=7;n+=1)if(!(e+n<=-1||a<=e+n))for(let r=-1;r<=7;r+=1)t+r<=-1||a<=t+r||(0<=n&&n<=6&&(r==0||r==6)||0<=r&&r<=6&&(n==0||n==6)||2<=n&&n<=4&&2<=r&&r<=4?i[e+n][t+r]=!0:i[e+n][t+r]=!1)},d=function(){let e=0,t=0;for(let n=0;n<8;n+=1){l(!0,n);let r=sb.getLostPoint(c);(n==0||e>r)&&(e=r,t=n)}return t},f=function(){for(let e=8;e<a-8;e+=1)i[e][6]??(i[e][6]=e%2==0);for(let e=8;e<a-8;e+=1)i[6][e]??(i[6][e]=e%2==0)},p=function(){let e=sb.getPatternPosition(n);for(let t=0;t<e.length;t+=1)for(let n=0;n<e.length;n+=1){let r=e[t],a=e[n];if(i[r][a]==null)for(let e=-2;e<=2;e+=1)for(let t=-2;t<=2;t+=1)e==-2||e==2||t==-2||t==2||e==0&&t==0?i[r+e][a+t]=!0:i[r+e][a+t]=!1}},m=function(e){let t=sb.getBCHTypeNumber(n);for(let n=0;n<18;n+=1){let r=!e&&(t>>n&1)==1;i[Math.floor(n/3)][n%3+a-8-3]=r}for(let n=0;n<18;n+=1){let r=!e&&(t>>n&1)==1;i[n%3+a-8-3][Math.floor(n/3)]=r}},h=function(e,t){let n=r<<3|t,o=sb.getBCHTypeInfo(n);for(let t=0;t<15;t+=1){let n=!e&&(o>>t&1)==1;t<6?i[t][8]=n:t<8?i[t+1][8]=n:i[a-15+t][8]=n}for(let t=0;t<15;t+=1){let n=!e&&(o>>t&1)==1;t<8?i[8][a-t-1]=n:t<9?i[8][15-t-1+1]=n:i[8][15-t-1]=n}i[a-8][8]=!e},g=function(e,t){let n=-1,r=a-1,o=7,s=0,c=sb.getMaskFunction(t);for(let t=a-1;t>0;t-=2)for(t==6&&--t;;){for(let n=0;n<2;n+=1)if(i[r][t-n]==null){let a=!1;s<e.length&&(a=(e[s]>>>o&1)==1),c(r,t-n)&&(a=!a),i[r][t-n]=a,--o==-1&&(s+=1,o=7)}if((r+=n)<0||a<=r){r-=n,n=-n;break}}},_=function(e,t){let n=0,r=0,i=0,a=Array(t.length),o=Array(t.length);for(let s=0;s<t.length;s+=1){let c=t[s].dataCount,l=t[s].totalCount-c;r=Math.max(r,c),i=Math.max(i,l),a[s]=Array(c);for(let t=0;t<a[s].length;t+=1)a[s][t]=255&e.getBuffer()[t+n];n+=c;let u=sb.getErrorCorrectPolynomial(l),d=lb(a[s],u.getLength()-1).mod(u);o[s]=Array(u.getLength()-1);for(let e=0;e<o[s].length;e+=1){let t=e+d.getLength()-o[s].length;o[s][e]=t>=0?d.getAt(t):0}}let s=0;for(let e=0;e<t.length;e+=1)s+=t[e].totalCount;let c=Array(s),l=0;for(let e=0;e<r;e+=1)for(let n=0;n<t.length;n+=1)e<a[n].length&&(c[l]=a[n][e],l+=1);for(let e=0;e<i;e+=1)for(let n=0;n<t.length;n+=1)e<o[n].length&&(c[l]=o[n][e],l+=1);return c},v=function(e,t,n){let r=ub.getRSBlocks(e,t),i=db();for(let t=0;t<n.length;t+=1){let r=n[t];i.put(r.getMode(),4),i.put(r.getLength(),sb.getLengthInBits(r.getMode(),e)),r.write(i)}let a=0;for(let e=0;e<r.length;e+=1)a+=r[e].dataCount;if(i.getLengthInBits()>a*8)throw`code length overflow. (`+i.getLengthInBits()+`>`+a*8+`)`;for(i.getLengthInBits()+4<=a*8&&i.put(0,4);i.getLengthInBits()%8!=0;)i.putBit(!1);for(;!(i.getLengthInBits()>=a*8||(i.put(236,8),i.getLengthInBits()>=a*8));)i.put(17,8);return _(i,r)};c.addData=function(e,t){t||=`Byte`;let n=null;switch(t){case`Numeric`:n=fb(e);break;case`Alphanumeric`:n=pb(e);break;case`Byte`:n=mb(e);break;case`Kanji`:n=hb(e);break;default:throw`mode:`+t}s.push(n),o=null},c.isDark=function(e,t){if(e<0||a<=e||t<0||a<=t)throw e+`,`+t;return i[e][t]},c.getModuleCount=function(){return a},c.make=function(){if(n<1){let e=1;for(;e<40;e++){let t=ub.getRSBlocks(e,r),n=db();for(let t=0;t<s.length;t++){let r=s[t];n.put(r.getMode(),4),n.put(r.getLength(),sb.getLengthInBits(r.getMode(),e)),r.write(n)}let i=0;for(let e=0;e<t.length;e++)i+=t[e].dataCount;if(n.getLengthInBits()<=i*8)break}n=e}l(!1,d())},c.createTableTag=function(e,t){e||=2,t=t===void 0?e*4:t;let n=``;n+=`<table style="`,n+=` border-width: 0px; border-style: none;`,n+=` border-collapse: collapse;`,n+=` padding: 0px; margin: `+t+`px;`,n+=`">`,n+=`<tbody>`;for(let t=0;t<c.getModuleCount();t+=1){n+=`<tr>`;for(let r=0;r<c.getModuleCount();r+=1)n+=`<td style="`,n+=` border-width: 0px; border-style: none;`,n+=` border-collapse: collapse;`,n+=` padding: 0px; margin: 0px;`,n+=` width: `+e+`px;`,n+=` height: `+e+`px;`,n+=` background-color: `,n+=c.isDark(t,r)?`#000000`:`#ffffff`,n+=`;`,n+=`"/>`;n+=`</tr>`}return n+=`</tbody>`,n+=`</table>`},c.createSvgTag=function(e,t,n,r){let i={};typeof arguments[0]==`object`&&(i=arguments[0],e=i.cellSize,t=i.margin,n=i.alt,r=i.title),e||=2,t=t===void 0?e*4:t,n=typeof n==`string`?{text:n}:n||{},n.text=n.text||null,n.id=n.text?n.id||`qrcode-description`:null,r=typeof r==`string`?{text:r}:r||{},r.text=r.text||null,r.id=r.text?r.id||`qrcode-title`:null;let a=c.getModuleCount()*e+t*2,o,s,l,u,d=``,f;for(f=`l`+e+`,0 0,`+e+` -`+e+`,0 0,-`+e+`z `,d+=`<svg version="1.1" xmlns="http://www.w3.org/2000/svg"`,d+=i.scalable?``:` width="`+a+`px" height="`+a+`px"`,d+=` viewBox="0 0 `+a+` `+a+`" `,d+=` preserveAspectRatio="xMinYMin meet"`,d+=r.text||n.text?` role="img" aria-labelledby="`+y([r.id,n.id].join(` `).trim())+`"`:``,d+=`>`,d+=r.text?`<title id="`+y(r.id)+`">`+y(r.text)+`</title>`:``,d+=n.text?`<description id="`+y(n.id)+`">`+y(n.text)+`</description>`:``,d+=`<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>`,d+=`<path d="`,l=0;l<c.getModuleCount();l+=1)for(u=l*e+t,o=0;o<c.getModuleCount();o+=1)c.isDark(l,o)&&(s=o*e+t,d+=`M`+s+`,`+u+f);return d+=`" stroke="transparent" fill="black"/>`,d+=`</svg>`},c.createDataURL=function(e,t){e||=2,t=t===void 0?e*4:t;let n=c.getModuleCount()*e+t*2,r=t,i=n-t;return bb(n,n,function(t,n){if(r<=t&&t<i&&r<=n&&n<i){let i=Math.floor((t-r)/e),a=Math.floor((n-r)/e);return+!c.isDark(a,i)}return 1})},c.createImgTag=function(e,t,n){e||=2,t=t===void 0?e*4:t;let r=c.getModuleCount()*e+t*2,i=``;return i+=`<img`,i+=` src="`,i+=c.createDataURL(e,t),i+=`"`,i+=` width="`,i+=r,i+=`"`,i+=` height="`,i+=r,i+=`"`,n&&(i+=` alt="`,i+=y(n),i+=`"`),i+=`/>`};let y=function(e){let t=``;for(let n=0;n<e.length;n+=1){let r=e.charAt(n);switch(r){case`<`:t+=`&lt;`;break;case`>`:t+=`&gt;`;break;case`&`:t+=`&amp;`;break;case`"`:t+=`&quot;`;break;default:t+=r}}return t},b=function(e){e=e===void 0?2:e;let t=+c.getModuleCount()+e*2,n=e,r=t-e,i,a,o,s,l,u={"██":`█`,"█ ":`▀`," █":`▄`,"  ":` `},d={"██":`▀`,"█ ":`▀`," █":` `,"  ":` `},f=``;for(i=0;i<t;i+=2){for(o=Math.floor((i-n)/1),s=Math.floor((i+1-n)/1),a=0;a<t;a+=1)l=`█`,n<=a&&a<r&&n<=i&&i<r&&c.isDark(o,Math.floor((a-n)/1))&&(l=` `),n<=a&&a<r&&n<=i+1&&i+1<r&&c.isDark(s,Math.floor((a-n)/1))?l+=` `:l+=`█`,f+=e<1&&i+1>=r?d[l]:u[l];f+=`
`}return t%2&&e>0?f.substring(0,f.length-t-1)+Array(t+1).join(`▀`):f.substring(0,f.length-1)};return c.createASCII=function(e,t){if((e||=1)<2)return b(t);--e,t=t===void 0?e*2:t;let n=c.getModuleCount()*e+t*2,r=t,i=n-t,a,o,s,l,u=Array(e+1).join(`██`),d=Array(e+1).join(`  `),f=``,p=``;for(a=0;a<n;a+=1){for(s=Math.floor((a-r)/e),p=``,o=0;o<n;o+=1)l=1,r<=o&&o<i&&r<=a&&a<i&&c.isDark(s,Math.floor((o-r)/e))&&(l=0),p+=l?u:d;for(s=0;s<e;s+=1)f+=p+`
`}return f.substring(0,f.length-1)},c.renderTo2dContext=function(e,t){t||=2;let n=c.getModuleCount();for(let r=0;r<n;r++)for(let i=0;i<n;i++)e.fillStyle=c.isDark(r,i)?`black`:`white`,e.fillRect(i*t,r*t,t,t)},c};rb.stringToBytes=function(e){let t=[];for(let n=0;n<e.length;n+=1){let r=e.charCodeAt(n);t.push(r&255)}return t},rb.createStringToBytes=function(e,t){let n=function(){let n=vb(e),r=function(){let e=n.read();if(e==-1)throw`eof`;return e},i=0,a={};for(;;){let e=n.read();if(e==-1)break;let t=r(),o=r(),s=r(),c=String.fromCharCode(e<<8|t);a[c]=o<<8|s,i+=1}if(i!=t)throw i+` != `+t;return a}();return function(e){let t=[];for(let r=0;r<e.length;r+=1){let i=e.charCodeAt(r);if(i<128)t.push(i);else{let i=n[e.charAt(r)];typeof i==`number`?(i&255)==i?t.push(i):(t.push(i>>>8),t.push(i&255)):t.push(63)}}return t}};var ib={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},ab={L:1,M:0,Q:3,H:2},ob={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},sb=function(){let e=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t={},n=function(e){let t=0;for(;e!=0;)t+=1,e>>>=1;return t};return t.getBCHTypeInfo=function(e){let t=e<<10;for(;n(t)-n(1335)>=0;)t^=1335<<n(t)-n(1335);return(e<<10|t)^21522},t.getBCHTypeNumber=function(e){let t=e<<12;for(;n(t)-n(7973)>=0;)t^=7973<<n(t)-n(7973);return e<<12|t},t.getPatternPosition=function(t){return e[t-1]},t.getMaskFunction=function(e){switch(e){case ob.PATTERN000:return function(e,t){return(e+t)%2==0};case ob.PATTERN001:return function(e,t){return e%2==0};case ob.PATTERN010:return function(e,t){return t%3==0};case ob.PATTERN011:return function(e,t){return(e+t)%3==0};case ob.PATTERN100:return function(e,t){return(Math.floor(e/2)+Math.floor(t/3))%2==0};case ob.PATTERN101:return function(e,t){return e*t%2+e*t%3==0};case ob.PATTERN110:return function(e,t){return(e*t%2+e*t%3)%2==0};case ob.PATTERN111:return function(e,t){return(e*t%3+(e+t)%2)%2==0};default:throw`bad maskPattern:`+e}},t.getErrorCorrectPolynomial=function(e){let t=lb([1],0);for(let n=0;n<e;n+=1)t=t.multiply(lb([1,cb.gexp(n)],0));return t},t.getLengthInBits=function(e,t){if(1<=t&&t<10)switch(e){case ib.MODE_NUMBER:return 10;case ib.MODE_ALPHA_NUM:return 9;case ib.MODE_8BIT_BYTE:case ib.MODE_KANJI:return 8;default:throw`mode:`+e}else if(t<27)switch(e){case ib.MODE_NUMBER:return 12;case ib.MODE_ALPHA_NUM:return 11;case ib.MODE_8BIT_BYTE:return 16;case ib.MODE_KANJI:return 10;default:throw`mode:`+e}else if(t<41)switch(e){case ib.MODE_NUMBER:return 14;case ib.MODE_ALPHA_NUM:return 13;case ib.MODE_8BIT_BYTE:return 16;case ib.MODE_KANJI:return 12;default:throw`mode:`+e}else throw`type:`+t},t.getLostPoint=function(e){let t=e.getModuleCount(),n=0;for(let r=0;r<t;r+=1)for(let i=0;i<t;i+=1){let a=0,o=e.isDark(r,i);for(let n=-1;n<=1;n+=1)if(!(r+n<0||t<=r+n))for(let s=-1;s<=1;s+=1)i+s<0||t<=i+s||(n!=0||s!=0)&&o==e.isDark(r+n,i+s)&&(a+=1);a>5&&(n+=3+a-5)}for(let r=0;r<t-1;r+=1)for(let i=0;i<t-1;i+=1){let t=0;e.isDark(r,i)&&(t+=1),e.isDark(r+1,i)&&(t+=1),e.isDark(r,i+1)&&(t+=1),e.isDark(r+1,i+1)&&(t+=1),(t==0||t==4)&&(n+=3)}for(let r=0;r<t;r+=1)for(let i=0;i<t-6;i+=1)e.isDark(r,i)&&!e.isDark(r,i+1)&&e.isDark(r,i+2)&&e.isDark(r,i+3)&&e.isDark(r,i+4)&&!e.isDark(r,i+5)&&e.isDark(r,i+6)&&(n+=40);for(let r=0;r<t;r+=1)for(let i=0;i<t-6;i+=1)e.isDark(i,r)&&!e.isDark(i+1,r)&&e.isDark(i+2,r)&&e.isDark(i+3,r)&&e.isDark(i+4,r)&&!e.isDark(i+5,r)&&e.isDark(i+6,r)&&(n+=40);let r=0;for(let n=0;n<t;n+=1)for(let i=0;i<t;i+=1)e.isDark(i,n)&&(r+=1);let i=Math.abs(100*r/t/t-50)/5;return n+=i*10},t}(),cb=function(){let e=Array(256),t=Array(256);for(let t=0;t<8;t+=1)e[t]=1<<t;for(let t=8;t<256;t+=1)e[t]=e[t-4]^e[t-5]^e[t-6]^e[t-8];for(let n=0;n<255;n+=1)t[e[n]]=n;let n={};return n.glog=function(e){if(e<1)throw`glog(`+e+`)`;return t[e]},n.gexp=function(t){for(;t<0;)t+=255;for(;t>=256;)t-=255;return e[t]},n}(),lb=function(e,t){if(e.length===void 0)throw e.length+`/`+t;let n=function(){let n=0;for(;n<e.length&&e[n]==0;)n+=1;let r=Array(e.length-n+t);for(let t=0;t<e.length-n;t+=1)r[t]=e[t+n];return r}(),r={};return r.getAt=function(e){return n[e]},r.getLength=function(){return n.length},r.multiply=function(e){let t=Array(r.getLength()+e.getLength()-1);for(let n=0;n<r.getLength();n+=1)for(let i=0;i<e.getLength();i+=1)t[n+i]^=cb.gexp(cb.glog(r.getAt(n))+cb.glog(e.getAt(i)));return lb(t,0)},r.mod=function(e){if(r.getLength()-e.getLength()<0)return r;let t=cb.glog(r.getAt(0))-cb.glog(e.getAt(0)),n=Array(r.getLength());for(let e=0;e<r.getLength();e+=1)n[e]=r.getAt(e);for(let r=0;r<e.getLength();r+=1)n[r]^=cb.gexp(cb.glog(e.getAt(r))+t);return lb(n,0).mod(e)},r},ub=function(){let e=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(e,t){let n={};return n.totalCount=e,n.dataCount=t,n},n={},r=function(t,n){switch(n){case ab.L:return e[(t-1)*4+0];case ab.M:return e[(t-1)*4+1];case ab.Q:return e[(t-1)*4+2];case ab.H:return e[(t-1)*4+3]}};return n.getRSBlocks=function(e,n){let i=r(e,n);if(i===void 0)throw`bad rs block @ typeNumber:`+e+`/errorCorrectionLevel:`+n;let a=i.length/3,o=[];for(let e=0;e<a;e+=1){let n=i[e*3+0],r=i[e*3+1],a=i[e*3+2];for(let e=0;e<n;e+=1)o.push(t(r,a))}return o},n}(),db=function(){let e=[],t=0,n={};return n.getBuffer=function(){return e},n.getAt=function(t){let n=Math.floor(t/8);return(e[n]>>>7-t%8&1)==1},n.put=function(e,t){for(let r=0;r<t;r+=1)n.putBit((e>>>t-r-1&1)==1)},n.getLengthInBits=function(){return t},n.putBit=function(n){let r=Math.floor(t/8);e.length<=r&&e.push(0),n&&(e[r]|=128>>>t%8),t+=1},n},fb=function(e){let t=ib.MODE_NUMBER,n=e,r={};r.getMode=function(){return t},r.getLength=function(e){return n.length},r.write=function(e){let t=n,r=0;for(;r+2<t.length;)e.put(i(t.substring(r,r+3)),10),r+=3;r<t.length&&(t.length-r==1?e.put(i(t.substring(r,r+1)),4):t.length-r==2&&e.put(i(t.substring(r,r+2)),7))};let i=function(e){let t=0;for(let n=0;n<e.length;n+=1)t=t*10+a(e.charAt(n));return t},a=function(e){if(`0`<=e&&e<=`9`)return e.charCodeAt(0)-48;throw`illegal char :`+e};return r},pb=function(e){let t=ib.MODE_ALPHA_NUM,n=e,r={};r.getMode=function(){return t},r.getLength=function(e){return n.length},r.write=function(e){let t=n,r=0;for(;r+1<t.length;)e.put(i(t.charAt(r))*45+i(t.charAt(r+1)),11),r+=2;r<t.length&&e.put(i(t.charAt(r)),6)};let i=function(e){if(`0`<=e&&e<=`9`)return e.charCodeAt(0)-48;if(`A`<=e&&e<=`Z`)return e.charCodeAt(0)-65+10;switch(e){case` `:return 36;case`$`:return 37;case`%`:return 38;case`*`:return 39;case`+`:return 40;case`-`:return 41;case`.`:return 42;case`/`:return 43;case`:`:return 44;default:throw`illegal char :`+e}};return r},mb=function(e){let t=ib.MODE_8BIT_BYTE,n=rb.stringToBytes(e),r={};return r.getMode=function(){return t},r.getLength=function(e){return n.length},r.write=function(e){for(let t=0;t<n.length;t+=1)e.put(n[t],8)},r},hb=function(e){let t=ib.MODE_KANJI,n=rb.stringToBytes;{let e=n(`友`);if(e.length!=2||(e[0]<<8|e[1])!=38726)throw`sjis not supported.`}let r=n(e),i={};return i.getMode=function(){return t},i.getLength=function(e){return~~(r.length/2)},i.write=function(e){let t=r,n=0;for(;n+1<t.length;){let r=(255&t[n])<<8|255&t[n+1];if(33088<=r&&r<=40956)r-=33088;else if(57408<=r&&r<=60351)r-=49472;else throw`illegal char at `+(n+1)+`/`+r;r=(r>>>8&255)*192+(r&255),e.put(r,13),n+=2}if(n<t.length)throw`illegal char at `+(n+1)},i},gb=function(){let e=[],t={};return t.writeByte=function(t){e.push(t&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,r){n||=0,r||=e.length;for(let i=0;i<r;i+=1)t.writeByte(e[i+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return e},t.toString=function(){let t=``;t+=`[`;for(let n=0;n<e.length;n+=1)n>0&&(t+=`,`),t+=e[n];return t+=`]`},t},_b=function(){let e=0,t=0,n=0,r=``,i={},a=function(e){r+=String.fromCharCode(o(e&63))},o=function(e){if(e<0)throw`n:`+e;if(e<26)return 65+e;if(e<52)return 97+(e-26);if(e<62)return 48+(e-52);if(e==62)return 43;if(e==63)return 47;throw`n:`+e};return i.writeByte=function(r){for(e=e<<8|r&255,t+=8,n+=1;t>=6;)a(e>>>t-6),t-=6},i.flush=function(){if(t>0&&(a(e<<6-t),e=0,t=0),n%3!=0){let e=3-n%3;for(let t=0;t<e;t+=1)r+=`=`}},i.toString=function(){return r},i},vb=function(e){let t=e,n=0,r=0,i=0,a={};a.read=function(){for(;i<8;){if(n>=t.length){if(i==0)return-1;throw`unexpected end of file./`+i}let e=t.charAt(n);if(n+=1,e==`=`)return i=0,-1;e.match(/^\s$/)||(r=r<<6|o(e.charCodeAt(0)),i+=6)}let e=r>>>i-8&255;return i-=8,e};let o=function(e){if(65<=e&&e<=90)return e-65;if(97<=e&&e<=122)return e-97+26;if(48<=e&&e<=57)return e-48+52;if(e==43)return 62;if(e==47)return 63;throw`c:`+e};return a},yb=function(e,t){let n=e,r=t,i=Array(e*t),a={};a.setPixel=function(e,t,r){i[t*n+e]=r},a.write=function(e){e.writeString(`GIF87a`),e.writeShort(n),e.writeShort(r),e.writeByte(128),e.writeByte(0),e.writeByte(0),e.writeByte(0),e.writeByte(0),e.writeByte(0),e.writeByte(255),e.writeByte(255),e.writeByte(255),e.writeString(`,`),e.writeShort(0),e.writeShort(0),e.writeShort(n),e.writeShort(r),e.writeByte(0);let t=s(2);e.writeByte(2);let i=0;for(;t.length-i>255;)e.writeByte(255),e.writeBytes(t,i,255),i+=255;e.writeByte(t.length-i),e.writeBytes(t,i,t.length-i),e.writeByte(0),e.writeString(`;`)};let o=function(e){let t=e,n=0,r=0,i={};return i.write=function(e,i){if(e>>>i)throw`length over`;for(;n+i>=8;)t.writeByte(255&(e<<n|r)),i-=8-n,e>>>=8-n,r=0,n=0;r=e<<n|r,n+=i},i.flush=function(){n>0&&t.writeByte(r)},i},s=function(e){let t=1<<e,n=(1<<e)+1,r=e+1,a=c();for(let e=0;e<t;e+=1)a.add(String.fromCharCode(e));a.add(String.fromCharCode(t)),a.add(String.fromCharCode(n));let s=gb(),l=o(s);l.write(t,r);let u=0,d=String.fromCharCode(i[u]);for(u+=1;u<i.length;){let e=String.fromCharCode(i[u]);u+=1,a.contains(d+e)?d+=e:(l.write(a.indexOf(d),r),a.size()<4095&&(a.size()==1<<r&&(r+=1),a.add(d+e)),d=e)}return l.write(a.indexOf(d),r),l.write(n,r),l.flush(),s.toByteArray()},c=function(){let e={},t=0,n={};return n.add=function(r){if(n.contains(r))throw`dup key:`+r;e[r]=t,t+=1},n.size=function(){return t},n.indexOf=function(t){return e[t]},n.contains=function(t){return e[t]!==void 0},n};return a},bb=function(e,t,n){let r=yb(e,t);for(let i=0;i<t;i+=1)for(let t=0;t<e;t+=1)r.setPixel(t,i,n(t,i));let i=gb();r.write(i);let a=_b(),o=i.toByteArray();for(let e=0;e<o.length;e+=1)a.writeByte(o[e]);return a.flush(),`data:image/gif;base64,`+a};rb.stringToBytes;var xb=`vigilate-1`;function Sb(e){let t={name:``,def:0,level:1,quality:e?1:2,style:0,volume:.8,music:.6,vibrate:!0,server:``};try{let e=JSON.parse(localStorage.getItem(xb)??`{}`);for(let n of Object.keys(t))typeof e[n]==typeof t[n]&&(t[n]=e[n])}catch{}return t.def=Math.max(0,Math.min(n0.length-1,t.def|0)),t.level=Math.max(0,Math.min(f0.length-1,t.level|0)),t.quality=Math.max(0,Math.min(2,t.quality|0)),t}function Cb(e){try{localStorage.setItem(xb,JSON.stringify(e))}catch{}}var wb=e=>{let t=document.createElement(`template`);return t.innerHTML=e.trim(),t.content.firstElementChild},Tb=e=>e.toLocaleString(`id-ID`),Eb=(e,t)=>`<div class="seg" role="group" data-seg="${e}">${t.map((e,t)=>`<button type="button" data-i="${t}">${e}</button>`).join(``)}</div>`,e8=class{root;set;act;prog;current=null;back=`menu`;s;info=null;constructor(e,t,n,r){this.root=e,this.set=t,this.act=n,this.prog=r,this.s={menu:wb(`<section class="screen menu" hidden>
        <div class="logo"><h1>Vigilate</h1><p>Rebutan trayek, rebutan nyawa.</p></div>
        <div class="purse" title="Rongsokan">${b6.gear}<b></b></div>
        <div class="acts">
          ${Eb(`level`,f0.map(e=>e.name))}
          <button type="button" class="btn main" data-a="play">Lawan bot</button>
          <div class="row"><button type="button" class="btn small" data-a="waves">Bertahan</button><button type="button" class="btn small" data-a="online">Main online</button></div>
          <div class="row"><button type="button" class="btn small" data-a="garage">Garasi<i class="dot" hidden></i></button><button type="button" class="btn small" data-a="goals">Tantangan</button></div>
          <div class="row"><button type="button" class="btn small" data-a="help">Cara main</button><button type="button" class="btn small" data-a="settings">Setelan</button></div>
        </div>
        <div class="card">
          <div class="head"><button type="button" class="ico" data-a="prev" aria-label="Kendaraan sebelumnya">${b6.prev}</button><div><h2></h2><div class="driver"></div></div><button type="button" class="ico" data-a="nextv" aria-label="Kendaraan berikutnya">${b6.next}</button></div>
          <p class="blurb"></p>
          ${[`Laju`,`Bodi`,`Jurus`].map(e=>`<div class="stat"><span>${e}</span><i>${`<u></u>`.repeat(5)}</i></div>`).join(``)}
          <div class="jr">${b6.special}<div><b></b><span></span></div></div>
          <div class="lockbox" hidden>${b6.lock}<div><b></b><span></span><i class="meter"><u></u></i></div></div>
        </div></section>`),garage:wb(`<section class="screen garage" hidden><div class="bench">
        <header><h2>Garasi</h2><div class="purse">${b6.gear}<b></b></div></header>
        <div class="head"><button type="button" class="ico" data-a="prev" aria-label="Kendaraan sebelumnya">${b6.prev}</button><div><h3></h3><div class="driver"></div></div><button type="button" class="ico" data-a="nextv" aria-label="Kendaraan berikutnya">${b6.next}</button></div>
        <div class="ups">${r3.map(e=>`<div class="up" data-k="${e.key}"><div><b>${e.name}</b><span>${e.gain}</span></div><i class="pips">${`<u></u>`.repeat(a3)}</i><button type="button" class="buy" data-a="buy" data-k="${e.key}"></button></div>`).join(``)}</div>
        <div class="lockbox" hidden>${b6.lock}<div><b></b><span></span><i class="meter"><u></u></i></div></div>
        <p class="note">Upgrade berlaku lawan bot dan di Bertahan. Di online semua mobil standar, biar adil.</p>
        <button type="button" class="btn" data-a="back">Kembali</button>
        </div></section>`),goals:wb(`<section class="screen panel" hidden><div class="box wide">
        <header><h2>Tantangan</h2><button type="button" class="btn small" style="width:auto" data-a="back">Kembali</button></header>
        <ul class="goals"></ul></div></section>`),online:wb(`<section class="screen panel" hidden><div class="box">
        <header><h2>Main online</h2><button type="button" class="btn small" style="width:auto" data-a="back">Kembali</button></header>
        <div class="two">
          <div class="stack">
            <input type="text" data-f="name" maxlength="14" placeholder="Nama kamu" autocomplete="off" spellcheck="false" aria-label="Nama kamu" />
            <button type="button" class="btn main" data-a="quick">Main cepat</button>
            <button type="button" class="btn" data-a="create">Bikin room</button>
            <div class="join"><input type="text" data-f="code" maxlength="4" placeholder="Kode" autocomplete="off" spellcheck="false" autocapitalize="characters" aria-label="Kode room" /><button type="button" class="btn small" data-a="join">Gabung</button></div>
            <p class="err" role="status"></p>
          </div>
          <div class="stack side"></div>
        </div></div></section>`),help:wb(`<section class="screen panel" hidden><div class="box">
        <header><h2>Cara main</h2><button type="button" class="btn small" style="width:auto" data-a="back">Kembali</button></header>
        <p><b>Lawan bot:</b> yang pertama dapat 10 poin menang, atau yang poinnya terbanyak saat 5 menit habis. <b>Bertahan:</b> tiga nyawa lawan gelombang musuh, tiap gelombang kelima ada bosnya.</p>
        <div class="two">
          <dl class="keys">
            <dt>W A S D / panah</dt><dd>Gas, rem, belok</dd>
            <dt>J / klik kiri</dt><dd>Senapan, otomatis membidik</dd>
            <dt>K / klik kanan</dt><dd>Tembak senjata</dd>
            <dt>L atau E</dt><dd>Jurus khas kendaraan</dd>
            <dt>Shift</dt><dd>Turbo</dd>
            <dt>Spasi</dt><dd>Rem tangan, buat drift</dd>
            <dt>Q / 1 2 3</dt><dd>Ganti senjata</dd>
            <dt>C, H, Esc</dt><dd>Lihat belakang, klakson, jeda</dd>
          </dl>
          <div class="stack note">
            <p><b>Di HP:</b> jempol kiri menyetir, gas jalan sendiri selama disentuh. Tarik ke bawah untuk mundur.</p>
            <p><b>Kotak putih</b> memperbaiki bodi. <b>Kotak kuning</b> mengisi turbo dan jurus.</p>
            <p><b>Pompa bensin, drum merah, dan truk tangki</b> meledak. Pancing musuh ke dekatnya.</p>
            <p><b>Mobil box</b> (titik kuning di peta) penuh rongsokan. Jebol, lalu pungut isinya.</p>
            <p><b>Meter jurus</b> terisi pelan-pelan, lebih cepat kalau kamu melukai musuh.</p>
            <p><b>Gir emas</b> dari mobil hancur adalah rongsokan. Lewati untuk memungut, lalu pakai di Garasi.</p>
            <p>Gamepad juga bisa: RT gas, LT rem, A senapan, X senjata, Y jurus, LB turbo.</p>
          </div>
        </div></div></section>`),settings:wb(`<section class="screen panel" hidden><div class="box narrow">
        <header><h2>Setelan</h2><button type="button" class="btn small" style="width:auto" data-a="back">Kembali</button></header>
        <label class="opt"><span>Nama</span><input type="text" data-f="name" maxlength="14" placeholder="Nama kamu" autocomplete="off" spellcheck="false" /></label>
        <div class="opt"><span>Grafis</span>${Eb(`quality`,f4.map(e=>e.name))}</div>
        <div class="opt"><span>Gaya</span>${Eb(`style`,[`Modern`,`Retro PS1`])}</div>
        <div class="opt"><span>Getar HP</span>${Eb(`vibrate`,[`Mati`,`Nyala`])}</div>
        <label class="opt"><span>Suara</span><input type="range" min="0" max="1" step="0.05" data-f="volume" /></label>
        <label class="opt"><span>Musik</span><input type="range" min="0" max="1" step="0.05" data-f="music" /></label>
        </div></section>`),pause:wb(`<section class="screen panel" hidden><div class="box narrow">
        <header><h2>Ngopi dulu</h2></header><p class="note room"></p>
        <div class="stack"><button type="button" class="btn main" data-a="resume">Lanjut</button><button type="button" class="btn" data-a="share" hidden>Ajak teman</button><button type="button" class="btn" data-a="settings">Setelan</button><button type="button" class="btn" data-a="help">Cara main</button><button type="button" class="btn" data-a="quit">Keluar ke menu</button></div>
        </div></section>`),result:wb(`<section class="screen panel" hidden><div class="box">
        <header><h2></h2></header><table><thead><tr><th></th><th>Sopir</th><th>Poin</th><th>Ringsek</th></tr></thead><tbody></tbody></table>
        <div class="pay"></div>
        <p class="note next"></p>
        <div class="three"><button type="button" class="btn main" data-a="again">Main lagi</button><button type="button" class="btn small" data-a="garage">Garasi<i class="dot" hidden></i></button><button type="button" class="btn small" data-a="quit">Ke menu</button></div>
        </div></section>`),wait:wb(`<section class="screen panel" hidden><div class="box narrow"><header><h2>Menyambung...</h2></header><p class="note">Mencari room di server.</p><button type="button" class="btn" data-a="quit">Batal</button></div></section>`)};for(let t of Object.values(this.s))e.append(t);e.addEventListener(`click`,e=>this.click(e)),e.addEventListener(`input`,e=>this.input(e)),e.addEventListener(`keydown`,e=>{e.key===`Enter`&&e.target.dataset?.f===`code`&&this.tryJoin()}),window.addEventListener(`keydown`,e=>{this.current!==`menu`&&this.current!==`garage`||e.target.tagName===`INPUT`||(e.code===`ArrowLeft`||e.code===`KeyA`?this.cycle(-1):e.code===`ArrowRight`||e.code===`KeyD`?this.cycle(1):e.code===`Enter`&&this.current===`menu`&&e.target.tagName!==`BUTTON`&&this.start(`play`))}),this.refresh(),this.probe()}show(e){this.current&&(this.s[this.current].hidden=!0);let t=e=>e===`settings`||e===`help`||e===`online`||e===`garage`||e===`goals`;t(e)&&this.current&&!t(this.current)?this.back=this.current:t(e)&&!this.current&&(this.back=`menu`),this.current=e,e&&(this.s[e].hidden=!1),e===`online`&&(this.error(``),this.side()),e===`goals`&&this.goals(),this.refresh()}error(e,t=!1){let n=this.s.online.querySelector(`.err`);n.textContent=e,n.classList.toggle(`info`,t)}async probe(){try{let e=await(await fetch(`./info`,{cache:`no-store`})).json();e.game===`vigilate`&&(this.info={port:e.port,lan:e.lan})}catch{this.info=null}this.current===`online`&&this.side()}get serverUrl(){return this.info?location.host:this.set.server.trim().replace(/^(wss?|https?):\/\//,``).replace(/\/.*$/,``)}side(){let e=this.s.online.querySelector(`.side`);if(e.textContent=``,!this.info){e.append(wb(`<p class="note"><b>Butuh server.</b> Jalankan <b>Main Vigilate.bat</b> di PC, lalu buka alamat yang muncul. Atau isi alamat servernya di sini:</p>`));let t=wb(`<input type="text" data-f="server" placeholder="192.168.1.5:8080" autocomplete="off" spellcheck="false" aria-label="Alamat server" />`);t.value=this.set.server,e.append(t);return}let t=/^(localhost|127\.|\[?::1)/.test(location.hostname),n=t&&this.info.lan[0]?`${this.info.lan[0]}:${this.info.port}`:location.host,r=`${t?`http:`:location.protocol}//${n}`,i=this.info.lan.length>0;e.append(wb(i?`<p class="note"><b>Ajak teman:</b> sambungkan HP ke WiFi yang sama, lalu pindai kode ini.</p>`:`<p class="note"><b>Ajak teman dari mana saja:</b> pindai kode ini, atau bikin room lalu bagikan linknya dari menu jeda.</p>`));let a=rb(0,`M`);a.addData(r),a.make();let o=wb(`<div class="qr"></div>`);o.innerHTML=a.createSvgTag({cellSize:4,margin:0,scalable:!0}),e.append(o);let s=wb(`<div class="lan"></div>`);if(s.textContent=n,e.append(s),t&&this.info.lan.length>1){let t=wb(`<p class="note"></p>`);t.textContent=`Kalau tidak bisa dibuka, coba ${this.info.lan.slice(1,3).map(e=>`${e}:${this.info.port}`).join(` atau `)}.`,e.append(t)}}click(e){let t=e.target.closest(`button`);if(!t)return;let n=t.closest(`[data-seg]`);if(n){let e=Number(t.dataset.i),r=n.dataset.seg;r===`vibrate`?this.set.vibrate=e===1:this.set[r]=e,this.act.tap(`tap`),this.commit();return}let r=t.dataset.a;if(r)switch(this.act.tap(r===`back`||r===`quit`?`back`:r===`play`||r===`waves`||r===`again`||r===`quick`||r===`create`||r===`buy`?`go`:`tap`),r){case`play`:case`waves`:this.start(r);break;case`garage`:this.current===`result`&&this.act.quit(),this.show(r);break;case`online`:if(this.prog.locked(this.set.def))return this.nope();this.show(r);break;case`help`:case`settings`:case`goals`:this.show(r);break;case`buy`:this.prog.buy(this.set.def,t.dataset.k)&&(this.act.upgraded(),this.refresh());break;case`back`:this.show(this.back);break;case`prev`:this.cycle(-1);break;case`nextv`:this.cycle(1);break;case`quick`:this.go({mode:`quick`});break;case`create`:this.go({mode:`create`,level:this.set.level});break;case`join`:this.tryJoin();break;case`resume`:this.act.resume();break;case`share`:this.share();break;case`quit`:this.act.quit();break;case`again`:this.act.again()}}start(e){if(this.prog.locked(this.set.def))return this.nope();e===`play`?this.act.play():this.act.waves()}nope(){let e=this.s.menu.querySelector(`.lockbox`);e.classList.remove(`shake`),e.offsetWidth,e.classList.add(`shake`)}goals(){let e=this.s.goals.querySelector(`.goals`),t=this.prog.save;e.textContent=``;for(let n of o3){let r=t.done.includes(n.id),i=Math.min(n.goal,t.stats[n.stat]),a=n.unlock===void 0?Tb(n.prize):`${Tb(n.prize)} + ${r?n0[n.unlock].name:`kendaraan rahasia`}`;e.append(wb(`<li class="${r?`done`:``}"><div><b>${n.name}</b><span>${n.what}</span></div><em>${b6.gear}${a}</em><i class="meter"><u style="transform:scaleX(${r?1:i/n.goal})"></u></i><small>${r?b6.tick:`${Tb(i)}/${Tb(n.goal)}`}</small></li>`))}}tryJoin(){let e=this.s.online.querySelector(`[data-f="code"]`).value.trim().toUpperCase();if(!/^[A-Z]{4}$/.test(e))return this.error(`Kode room terdiri dari 4 huruf.`);this.go({mode:`join`,code:e})}go(e){if(!this.serverUrl)return this.error(`Isi dulu alamat servernya.`);this.act.online(e,this.serverUrl)}input(e){let t=e.target,n=t.dataset.f;if(n===`name`)this.set.name=t.value.slice(0,14);else if(n===`server`)this.set.server=t.value;else if(n===`volume`)this.set.volume=Number(t.value);else if(n===`music`)this.set.music=Number(t.value);else return;this.commit(t)}cycle(e){this.set.def=(this.set.def+e+n0.length)%n0.length,this.act.pick(this.set.def),this.commit()}commit(e){Cb(this.set),this.refresh(e),this.act.changed()}refresh(e){let t=n0[this.set.def],n=this.prog,r=n.locked(this.set.def),i=n.keyOf(this.set.def),a=this.s.menu.querySelector(`.card`),o=this.s.garage;this.root.querySelectorAll(`.purse b`).forEach(e=>e.textContent=Tb(n.save.scrap)),this.root.querySelectorAll(`.dot`).forEach(e=>e.hidden=!n0.some((e,t)=>n.canBuy(t))),a.classList.toggle(`locked`,r),o.classList.toggle(`locked`,r);for(let e of this.root.querySelectorAll(`.lockbox`)){if(e.hidden=!r,!r||!i)continue;let t=Math.min(i.goal,n.save.stats[i.stat]);e.querySelector(`b`).textContent=i.what,e.querySelector(`span`).textContent=`${t} dari ${i.goal}`,e.querySelector(`.meter u`).style.transform=`scaleX(${t/i.goal})`}o.querySelector(`h3`).textContent=r?`Rahasia`:t.name,o.querySelector(`.driver`).textContent=r?`belum terbuka`:t.driver;let s=n.kit(this.set.def);for(let e of o.querySelectorAll(`.up`)){let t=e.dataset.k,r=n.price(this.set.def,t),i=e.querySelector(`button`);e.querySelectorAll(`.pips u`).forEach((e,n)=>e.classList.toggle(`on`,n<s[t])),i.innerHTML=r===null?`Penuh`:`${b6.gear}${Tb(r)}`,i.disabled=r===null||r>n.save.scrap,i.setAttribute(`aria-label`,r===null?`Sudah penuh`:`Naikkan seharga ${r} rongsokan`)}a.querySelector(`h2`).textContent=r?`Rahasia`:t.name,a.querySelector(`.driver`).textContent=r?`belum terbuka`:t.driver,a.querySelector(`.blurb`).textContent=r?`Katanya ada di garasi ujung gang. Selesaikan tantangannya dulu.`:t.blurb,a.querySelector(`.jr b`).textContent=t.specialName,a.querySelector(`.jr span`).textContent=t.specialHint,[t.stats.speed,t.stats.armor,t.stats.power].forEach((e,t)=>a.querySelectorAll(`.stat`)[t].querySelectorAll(`u`).forEach((t,n)=>t.classList.toggle(`on`,n<e)));let c={level:this.set.level,quality:this.set.quality,style:this.set.style,vibrate:Number(this.set.vibrate)};this.root.querySelectorAll(`[data-seg]`).forEach(e=>e.querySelectorAll(`button`).forEach((t,n)=>t.setAttribute(`aria-pressed`,String(n===c[e.dataset.seg])))),this.root.querySelectorAll(`[data-f]`).forEach(t=>{t!==e&&(t.dataset.f===`name`&&(t.value=this.set.name),t.dataset.f===`volume`&&(t.value=String(this.set.volume)),t.dataset.f===`music`&&(t.value=String(this.set.music)))})}link(e){let t=/^(localhost|127\.|\[?::1)/.test(location.hostname)?this.info?.lan[0]:void 0;return`${t?`http://${t}:${this.info.port}/`:location.origin+location.pathname}?room=${e}`}async share(){let e=this.link(this.room),t=this.s.pause.querySelector(`.room`);try{navigator.share?await navigator.share({title:`Vigilate`,text:`Ayo ribut di jalan. Kode room: ${this.room}`,url:e}):(await navigator.clipboard.writeText(e),t.textContent=`Link disalin: ${e}`)}catch(n){n.name!==`AbortError`&&(t.textContent=`Kirim link ini ke temanmu: ${e}`)}}invite(e){let t=e.toUpperCase().replace(/[^A-Z]/g,``).slice(0,4),n=this.s.online.querySelector(`[data-f="code"]`);n.value=t,t.length===4&&this.error(`Kamu diajak ke room ${t}. Isi nama, lalu tekan Gabung.`,!0)}room=``;pause(e,t=0){this.room=e,this.s.pause.querySelector(`[data-a="share"]`).hidden=!e,this.s.pause.querySelector(`.room`).textContent=e?`Room ${e}${t?`, ping ${t} ms`:``}. Game online tetap jalan selama kamu di sini.`:``,this.show(`pause`)}pay(e){let t=this.s.result.querySelector(`.pay`);t.textContent=``,t.append(wb(`<div class="sum">${e.lines.map(e=>`<span>${e.label}<b>+${Tb(e.n)}</b></span>`).join(``)}<em>${b6.gear}${Tb(this.prog.save.scrap)}</em></div>`));for(let n of e.fresh)t.append(wb(`<div class="won">${b6.tick}<b>${n.name}</b><span>+${Tb(n.prize)}${n.unlock===void 0?``:`, ${n0[n.unlock].name} terbuka!`}</span></div>`))}waveResult(e,t,n,r){let i=this.s.result;i.querySelector(`h2`).textContent=`Tumbang di gelombang ${e}`,i.querySelector(`table`).hidden=!0,i.querySelector(`.next`).textContent=`${t} musuh hancur. ${r.record?`Rekor baru!`:`Rekormu gelombang ${Math.max(n,e)}.`}`,i.querySelector(`[data-a="again"]`).hidden=!1,this.pay(r),this.show(`result`)}result(e,t,n,r){let i=e.ranking(),a=i.findIndex(e=>e.id===t)+1,o=this.s.result;o.querySelector(`table`).hidden=!1,this.pay(r),o.querySelector(`h2`).textContent=a===1?`Kamu juaranya!`:a===2?`Nyaris juara`:`Peringkat ${a}`;let s=o.querySelector(`tbody`);s.textContent=``,i.forEach((e,n)=>{let r=document.createElement(`tr`);e.id===t&&(r.className=`me`);let i=[String(n+1),e.name,String(e.kills),String(e.deaths)].map(e=>{let t=document.createElement(`td`);return t.textContent=e,t}),a=document.createElement(`small`);a.textContent=e.def.name,i[1].append(a),r.append(...i),s.append(r)}),o.querySelector(`[data-a="again"]`).hidden=n,o.querySelector(`.next`).textContent=n?`Ronde berikutnya mulai otomatis.`:``,this.show(`result`)}},t8=new o,n8=new o,r8=(e,t)=>{let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return(n-Math.floor(n))*2-1},i8=class{cam;yaw=0;shakeScale=1;trauma=0;fov=62;t=0;y=0;near=1;deadT=0;look=new z;constructor(e){this.cam=e}snap(e,t){this.yaw=t.q.yaw(),this.y=t.p.y,this.near=1,this.deadT=0}addTrauma(e){this.trauma=Math.min(1,Math.max(this.trauma,e))}update(e,t,n,r,i,o){this.t+=i;let s=t.p,c=e.def,l=Math.hypot(e.v.x,e.v.z);if(!e.alive)this.deadT+=i,this.yaw+=i*.5;else{this.deadT=0;let n=t.q.yaw();l>8&&e.fwdSpeed>4&&(n+=a(Math.atan2(e.v.x,e.v.z)-n)*.35),this.yaw+=a(n-this.yaw)*(1-Math.exp(-5.2*i))}let u=this.cam.aspect<1,d=us(l/40),f=(5+c.hl*1.35+d*1.6)*(u?1.3:1)+Math.min(3,this.deadT*2),p=2.1+c.hh*1.15+(u?1.6:0);this.y+=(s.y-this.y)*(1-Math.exp(-9*i));let m=this.yaw+(o?Math.PI:0),h=Math.sin(m),g=Math.cos(m);t8.set(s.x,this.y+c.hh+.7,s.z),n8.set(s.x-h*f,this.y+p,s.z-g*f),n8.y=Math.max(n8.y,n.terrain(n8.x,n8.z)+1);let _=n.raycast(t8,n8,r,!0),v=_<1?Math.max(.42,_-.06):1;this.near=v<this.near?v:this.near+(v-this.near)*(1-Math.exp(-3*i));let y=this.near,b=this.cam;b.position.set(t8.x+(n8.x-t8.x)*y,t8.y+(n8.y-t8.y)*y+(1-y)*2.6,t8.z+(n8.z-t8.z)*y);let x=7+d*5;this.look.set(s.x+h*x,this.y+.55+c.hh*.35,s.z+g*x),b.lookAt(this.look);let S=(u?74:60)+d*9+(e.turboOn&&e.alive?9:0);this.fov+=(S-this.fov)*(1-Math.exp(-5*i)),Math.abs(b.fov-this.fov)>.02&&(b.fov=this.fov,b.updateProjectionMatrix()),this.trauma=Math.max(0,this.trauma-1.5*i);let C=this.trauma*this.trauma*this.shakeScale;if(C>0){let e=this.t*31;b.position.x+=.55*C*r8(e,1),b.position.y+=.55*C*r8(e,2),b.rotateZ(.09*C*r8(e,3))}}};function a8(e,t,n){let r=0;for(let i of e){let e=t-i.x,a=n-i.z;if(e*e+a*a>40)continue;let o=Math.cos(i.a),s=Math.sin(i.a),c=(e*o+a*s)/i.rx,l=(-e*s+a*o)/i.rz;r=Math.max(r,1-Math.hypot(c,l))}return r}var o8={},s8={static:0,dynamic:1,glass:2,sky:3,grass:4},c8=(e,t)=>{let n=new yr(e,t,{depthBuffer:!0,generateMipmaps:!1,minFilter:_,magFilter:_}),r=new vc(e,t,ee);return r.compareFunction=515,r.minFilter=r.magFilter=b,n.depthTexture=r,n},l8=class{caster;sky;staticRT;dynRT;uniforms;dirty=!0;sCam=new od;dCam=new od;half=42;up=new z(0,1,0);constructor(e,t,n,r){this.caster=n,this.sky=r,this.staticRT=c8(e,e),this.dynRT=c8(t,t),this.frame(this.sCam,new z(0,4,0),142,92,190),this.uniforms={uShS:{value:this.staticRT.depthTexture},uShD:{value:this.dynRT.depthTexture},uShSM:{value:new V},uShDM:{value:new V},uShTexel:{value:new R(1/e,1/t)},uOcc:{value:this.sky}},this.matrix(this.sCam,this.uniforms.uShSM.value)}frame(e,t,n,r,i){e.position.copy(t).addScaledVector(c2,i),e.up.copy(this.up),e.lookAt(t),e.left=-n,e.right=n,e.top=r,e.bottom=-r,e.near=1,e.far=i*2,e.updateProjectionMatrix(),e.updateMatrixWorld()}matrix(e,t){t.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(e.projectionMatrix).multiply(e.matrixWorldInverse)}update(e,t,n,r,i){let a=t.overrideMaterial,o=e.autoClear;t.overrideMaterial=this.caster,e.autoClear=!0,this.dirty&&(this.dirty=!1,this.sCam.layers.set(s8.static),e.setRenderTarget(this.staticRT),e.render(t,this.sCam));let s=this.half*2/this.dynRT.width*4;this.frame(this.dCam,new z(Math.round(n/s)*s,Math.round(r),Math.round(i/s)*s),this.half,this.half*.72,90),this.matrix(this.dCam,this.uniforms.uShDM.value),this.dCam.layers.set(s8.dynamic),e.setRenderTarget(this.dynRT),e.render(t,this.dCam),t.overrideMaterial=a,e.autoClear=o}},u8={drop:{id:0,size:.085,grow:0,drag:.5,grav:15,life:.95,alpha:.85,color:0xdfe6e2},mist:{id:1,size:.55,grow:2.2,drag:2.4,grav:3.2,life:.85,alpha:.2,color:0xd6dcd6},mud:{id:2,size:.085,grow:0,drag:.35,grav:19,life:1.1,alpha:1,color:5913890},spark:{id:3,size:.028,grow:0,drag:1.1,grav:16,life:.55,alpha:1,color:0xffb347},dust:{id:1,size:.5,grow:2.6,drag:1.9,grav:-.35,life:1.3,alpha:.3,color:0xc4a171}},d8=class{max;mesh;head=0;time=0;dirtyFrom=-1;dirtyTo=-1;P;V;A;C;attr;col=new H;uT={value:0};constructor(e){this.max=e,this.P=new Float32Array(e*4).fill(-999),this.V=new Float32Array(e*4).fill(.001),this.A=new Float32Array(e*4),this.C=new Float32Array(e*4);let t=new sd;t.setAttribute(`position`,new ho([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),t.setIndex([0,1,2,0,2,3]),this.attr=[this.P,this.V,this.A,this.C].map((e,n)=>{let r=new Es(e,4);return r.setUsage(cn),t.setAttribute([`sP`,`sV`,`sA`,`sC`][n],r),r}),t.instanceCount=e;let n=new su({name:`semburan`,transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205,uniforms:{...Y,uT:this.uT},vertexShader:`attribute vec4 sP, sV, sA, sC; varying vec2 vUv; varying vec4 vC; varying float vK, vD; varying vec3 vL, vS, vQ; uniform float uT; ${_2}
        void main(){
          float t = uT - sP.w, k = t / sV.w; vUv = position.xy + .5; vK = sA.w; vC = vec4(0.); vD = 0.; vL = vS = vQ = vec3(0.);
          if (t < 0. || k >= 1.) { gl_Position = vec4(2., 2., 2., 1.); return; }
          float dr = max(sA.y, .01), e = exp(-dr * t); vec3 w = sP.xyz + sV.xyz * (1. - e) / dr, v = sV.xyz * e; w.y -= .5 * sA.z * t * t; v.y -= sA.z * t;
          bool puff = sA.w > .5 && sA.w < 1.5; float s = puff ? mix(sA.x, sA.x * 4.2, 1. - (1. - k) * (1. - k)) : sA.x;
          if (puff) { float a = sP.x * 37. + k * 1.5, c = cos(a), n = sin(a); vec2 q = mat2(c, -n, n, c) * position.xy * s; w += vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]) * q.x + vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]) * q.y; }
          else { vec3 dir = v * (sA.w > 2.5 ? .035 : .022); float l = length(dir); dir = l < s ? normalize(v + 1e-5) * s : dir; vec3 side = normalize(cross(dir, cameraPosition - w) + 1e-5); w += dir * position.x + side * position.y * s; }
          float fade = puff ? smoothstep(0., .12, k) * (1. - k) * (1. - k) : 1. - smoothstep(.75, 1., k); vC = vec4(sC.rgb, sC.a * fade);
          vQ = (uShSM * vec4(sP.xyz + vec3(0., .3, 0.), 1.)).xyz;
          vec3 rd = normalize(w - cameraPosition); float mu = max(dot(rd, uSun), 0.);
          vS = uSunCol * (.42 + pow(mu, 6.) * (puff ? 2.2 : 3.4)); vL = textureLod(uSky, vec2(.5, .88), 0.).rgb * 1.5;
          if (sA.w > 2.5) { vL = vec3(26., 15., 6.) * mix(1., .25, k); vS = vec3(0.); }
          vec4 vv = viewMatrix * vec4(w, 1.); vD = -vv.z; gl_Position = projectionMatrix * vv; }`,fragmentShader:`precision highp sampler2DShadow; varying vec2 vUv; varying vec4 vC; varying float vK, vD; varying vec3 vL, vS, vQ; uniform sampler2D uNoise; uniform vec2 uRes; uniform sampler2DShadow uShS;
        ${v2}
        ${d4}
        void main(){ vec2 q = vUv * 2. - 1.; float r = length(q), a; vec3 c = vC.rgb * (vL + vS * partShadow(vQ));
          if (vK > .5 && vK < 1.5) { a = smoothstep(1., .1, r) * smoothstep(.38, .78, texture2D(uNoise, vUv * .3 + vC.rg * .7 + vC.a).b + (1. - r) * .34);
            #ifdef SOFT
              a *= clamp((sceneZ() - vD) * 1.4, 0., 1.);
            #endif
            a *= smoothstep(.6, 3., vD); }
          else {
            #ifdef SOFT
              if (vD > sceneZ()) discard;
            #endif
            a = smoothstep(1., .35, r); if (vK < .5) c *= .75 + smoothstep(.5, .1, length(q - vec2(-.2, .35))) * 1.6; }
          a *= vC.a; if (a < .01) discard; gl_FragColor = vec4(c * a, vK > 2.5 ? 0. : a); }`});this.mesh=new Cs(t,c4(n)),this.mesh.frustumCulled=!1,this.mesh.layers.set(s8.glass),this.mesh.renderOrder=6}emit(e,t,n,r,i,a,o,s={}){let c=u8[e],l=this.head,u=l*4;this.head=(l+1)%this.max,this.P[u]=t,this.P[u+1]=n,this.P[u+2]=r,this.P[u+3]=this.time,this.V[u]=i,this.V[u+1]=a,this.V[u+2]=o,this.V[u+3]=c.life*(s.life??1),this.A[u]=c.size*(s.size??1),this.A[u+1]=c.drag,this.A[u+2]=c.grav,this.A[u+3]=c.id,this.col.setHex(s.color??c.color,tn),this.C[u]=this.col.r,this.C[u+1]=this.col.g,this.C[u+2]=this.col.b,this.C[u+3]=s.alpha??c.alpha,this.dirtyFrom<0&&(this.dirtyFrom=l),this.dirtyTo=l}update(e){if(this.time+=e,this.uT.value=this.time,!(this.dirtyFrom<0)){for(let e of this.attr)e.clearUpdateRanges(),this.dirtyTo>=this.dirtyFrom&&e.addUpdateRange(this.dirtyFrom*4,(this.dirtyTo-this.dirtyFrom+1)*4),e.needsUpdate=!0;this.dirtyFrom=-1}}clear(){this.P.fill(-999);for(let e of this.attr)e.clearUpdateRanges(),e.needsUpdate=!0;this.dirtyFrom=-1}},f8=-1.75,$={puff:0,puff2:1,puff3:2,flame:3,star:4,ring:5,soft:6,note:7,streak:8,crack:9,dot:10,skid:11},p8=1e3,m8=190,h8=new Map,g8=e=>{let t=h8.get(e);return t||h8.set(e,t=new H().setHex(e,tn)),t},_8=class{arena;puddles;group=new Si;trauma=0;density=1;spray;parts=[];flats=[];chunks=[];geo;pos=new Float32Array(p8*4);axis=new Float32Array(p8*4);col=new Float32Array(p8*4);ext=new Float32Array(p8*4);attrs;debrisMesh;blasts=[0,1].map(()=>({x:0,y:0,z:0,t:0,d:1,i:0,r:1,c:new H}));rng=new c(8);tick=0;wet=new Map;skid=new Map;count=0;constructor(e,t,n){this.arena=e,this.puddles=t,this.density=n.particles;let r=new sd;r.setAttribute(`position`,new ho([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]),this.attrs=[this.pos,this.axis,this.col,this.ext].map((e,t)=>{let n=new Es(e,4);return n.setUsage(cn),r.setAttribute([`iPos`,`iAxis`,`iCol`,`iExt`][t],n),n}),r.instanceCount=0,this.geo=r;let i=new Cs(r,c4(new su({name:`partikel`,transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205,uniforms:{...Y,map:{value:function(){let e=new Uint8Array(1048576),t=new ny(128),n=t.fbm(4,4,5,90),r=t.fbm(6,6,5,91),i=t.fbm(12,12,4,92),[a]=t.cells(5,93),[o]=t.cells(9,94),s=[`...#######`,`...#.....#`,`...#######`,`...#.....#`,`...#.....#`,`...#.....#`,`.###...###`,`####..####`,`####..####`,`.##....##.`],c=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},l=new Float32Array(16384);for(let t=0;t<12;t++){let u=t%4*128,d=Math.floor(t/4)*128,f=t<=3;if(f)for(let e=0;e<128;e++)for(let n=0;n<128;n++){let i=n/128*2-1,s=e/128*2-1,c=Math.hypot(i,s),u=(e+t*31)%128*128+(n+t*47)%128,d=(1-a[u])*.55+(1-o[u])*.3+r[u]*.4;l[e*128+n]=Math.max(0,1-c*1.06)**.7*(.35+d)}for(let r=0;r<128;r++)for(let a=0;a<128;a++){let o=a/128*2-1,p=r/128*2-1,m=Math.hypot(o,p),h=Math.atan2(p,o),g=r*128+a,_=((d+r)*512+u+a)*4,v=255,y=255,b=255,x=0;if(f){let e=l[g],n=l[r*128+Math.max(0,a-2)]-l[r*128+Math.min(127,a+2)],i=l[Math.max(0,r-2)*128+a]-l[Math.min(127,r+2)*128+a];v=(n*2.4*.5+.5+o*.16)*255,y=(i*2.4*.5+.5+p*.16)*255,b=Math.min(1,e*.95)*255,x=c(.16,t===$.flame?.5:.72,e)*c(1,.8,m)}else t===$.star?x=Math.min(1,c(1,0,m)**3*1.3+c(.9,0,m)*Math.abs(Math.cos(h*3+.4))**26*.9+c(.7,0,m)*Math.abs(Math.cos(h*4+1))**40*.6):t===$.ring?x=c(.55,.86,m)*c(1,.9,m)*(.65+i[g]*.6):t===$.soft?x=c(1,0,m):t===$.note?x=+(s[9-Math.floor((r-24)/8)]?.[Math.floor((a-24)/8)]===`#`):t===$.streak?x=c(1,.1,Math.abs(o))*c(1,0,Math.abs(p)):t===$.crack?x=c(1,.15,m+(n[g]-.5)*.9)*(.72+i[g]*.4):t===$.dot?x=c(1,.5,m):t===$.skid&&(x=c(1,.72,Math.abs(o))*c(1,.86,Math.abs(p))*(.5+i[g]*.8));e[_]=Math.max(0,Math.min(255,v)),e[_+1]=Math.max(0,Math.min(255,y)),e[_+2]=b,e[_+3]=Math.min(255,x*255)}}let u=new Ts(e,512,512);return u.minFilter=S,u.magFilter=b,u.generateMipmaps=!0,u.needsUpdate=!0,u}()}},vertexShader:`attribute vec4 iPos, iAxis, iCol, iExt; varying vec2 vUv; varying vec4 vC; varying float vAdd, vD, vLit, vSoft; varying vec3 vQ, vAmb, vR, vU, vW; ${_2}
        void main(){
          vec2 q = position.xy; vec3 w = iPos.xyz; float s = iPos.w, c = cos(iExt.y), n = sin(iExt.y); vec3 cr = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), cu = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
          vLit = iExt.x < 2.5 && iAxis.w < .5 ? 1. : 0.; vSoft = iAxis.w < .5 ? clamp(s * .55, .15, 1.6) : 0.;
          if (iAxis.w > 1.5) { vec3 a = normalize(iAxis.xyz), t = normalize(cross(a, abs(a.z) > .9 ? vec3(1., 0., 0.) : vec3(0., 0., 1.))), b = cross(t, a); q = vec2(q.x * c - q.y * n, q.x * n + q.y * c); w += (t * q.x + b * q.y) * s + a * .05; }
          else if (iAxis.w > .5) { vec3 side = normalize(cross(iAxis.xyz, cameraPosition - w) + vec3(1e-5)); w += iAxis.xyz * q.x + side * q.y * s; }
          else { q = vec2(q.x * c - q.y * n, q.x * n + q.y * c) * s; w += cr * q.x + cu * q.y; }
          vR = cr * c + cu * n; vU = -cr * n + cu * c; // sumbu sprite setelah diputar
          vec3 p0 = iPos.xyz + vec3(0., s * .2, 0.); vQ = (uShSM * vec4(p0, 1.)).xyz;
          vAmb = textureLod(uSky, vec2(.5, .88), 0.).rgb * 1.7 + blastLight(p0, vec3(0., 1., 0.)) * .8; vW = w;
          vec4 v = viewMatrix * vec4(w, 1.); vD = -v.z; gl_Position = projectionMatrix * v;
          float t = iExt.x; vec2 cell = vec2(mod(t, 4.), floor(t / 4. + .001)); vUv = (cell + position.xy * .98 + .5) / 4.; vC = iCol; vAdd = iExt.z; if (vAdd > .01) vC.rgb *= iExt.w; }`,fragmentShader:`uniform sampler2D map; uniform vec2 uRes; varying vec2 vUv; varying vec4 vC; varying float vAdd, vD, vLit, vSoft; varying vec3 vQ, vAmb, vR, vU, vW; ${y2} ${v2}
        ${d4}
        void main(){
          vec4 t = texture2D(map, vUv); float a = t.a * vC.a; if (a < .008) discard; vec3 c = vC.rgb, vSun = uSunCol * partShadow(vQ);
          if (vLit > .5) {
            vec2 nx = t.rg * 2. - 1.; vec3 back = normalize(cameraPosition - vW), N = normalize(vR * nx.x + vU * nx.y + back * sqrt(max(.05, 1. - dot(nx, nx)))); float mu = max(dot(-back, uSun), 0.);
            vec3 li = vSun * (clamp(dot(N, uSun) * .62 + .38, 0., 1.) * .8 + pow(mu, 5.) * (1. - t.b) * 1.8) + vAmb * (.62 + .38 * N.y) * (.55 + .45 * t.b);
            float h = smoothstep(.25, .95, t.b); vec3 fire = vC.rgb * mix(vec3(.05, .025, .02), vec3(1.5, 1.9, 2.6), h * h * h); c = mix(c * li, fire, vAdd); // inti api lebih panas
          } else if (vAdd < .5) c *= vSun * .55 + vAmb * .6;
          #ifdef SOFT
            float dz = sceneZ() - vD; if (vSoft > 0.) a *= clamp(dz / vSoft, 0., 1.); else if (dz < -.25 - vD * .012) discard;
          #endif
          if (vSoft > .4) a *= smoothstep(.8, 7., vD);
          c = mix(aerial(c, vW, cameraPosition), c, vAdd); gl_FragColor = vec4(c * a, a * (1. - vAdd)); }`})));i.frustumCulled=!1,i.renderOrder=5,i.layers.set(s8.glass),this.group.add(i);let a=new t2;a.box(0,0,0,1,.5,.75,0xffffff,{ao:1,tx:.8,tz:.9,shear:.1,tex:`plain`}),this.debrisMesh=new sc(a.geometry(),o8.solid,m8),this.debrisMesh.setColorAt(0,new H(1,1,1)),this.debrisMesh.count=0,this.debrisMesh.frustumCulled=!1,this.debrisMesh.layers.set(s8.dynamic),this.group.add(this.debrisMesh),this.spray=new d8(Math.round(5200*n.particles)),this.group.add(this.spray.mesh)}r(e,t){return this.rng.range(e,t)}n(e){return Math.round(e*this.density)}spawn(e){let t={vx:0,vy:0,vz:0,life:.5,age:0,s0:1,s1:e.s0??1,a:1,add:0,hot:5,grav:0,drag:0,rot:0,vr:0,tile:this.rng.int(3),mode:0,ax:0,ay:1,az:0,delay:0,...e,c0:g8(e.c0),c1:g8(e.c1??e.c0)};t.mode===2&&t.life>2?(this.flats.push(t),this.flats.length>170&&this.flats.shift()):(this.parts.length>760&&this.parts.splice(0,20),this.parts.push(t))}light(e,t,n,r,i,a,o=30){let s=this.blasts[0].t<=this.blasts[1].t?this.blasts[0]:this.blasts[1];Object.assign(s,{x:e,y:t+1.5,z:n,t:i,d:i,i:r,r:o}),s.c.copy(g8(a))}splash(e,t,n,r,i,a,o=0){let s=this.n(10+r*26);for(let c=0;c<s;c++){let s=this.r(0,6.28),c=this.r(.25,1)*r*5.5;this.spray.emit(this.rng.next()<o?`mud`:`drop`,e+Math.cos(s)*.5,t,n+Math.sin(s)*.5,Math.cos(s)*c*.7+i*this.r(.1,.5),this.r(.5,1.25)*(2.4+r*5.5),Math.sin(s)*c*.7+a*this.r(.1,.5),{size:this.r(.6,1.7)})}for(let o=0;o<this.n(3+r*6);o++){let o=this.r(0,6.28),s=this.r(.3,1)*r*3;this.spray.emit(`mist`,e,t+.1,n,Math.cos(o)*s+i*.2,this.r(1,2.6)*(.6+r),Math.sin(o)*s+a*.2,{size:.7+r*.8})}}sparks(e,t,n,r,i,a=0,o=0,s=0){for(let c=0;c<this.n(r);c++)this.spray.emit(`spark`,e,t,n,this.r(-1,1)*i+a,this.r(-.1,1)*i+o,this.r(-1,1)*i+s,{life:this.r(.5,1.5),size:this.r(.7,1.5)})}explosion(e,t,n,r,i=0xff8a1e){let a=r/5,o=this.arena.terrain(e,n),s=Math.abs(n+58.5)<7.5&&t<-1.75+1.6&&Math.abs(e)<102;this.light(e,t,n,34*a,.42,i,26*a),s&&this.splash(e,f8,n,2.2*a,0,0),this.spawn({x:e,y:t+.4,z:n,s0:4*a,s1:7*a,life:.07,c0:0xffe2b0,tile:$.star,add:1,hot:12,rot:this.r(0,6)}),this.spawn({x:e,y:t+.4,z:n,s0:6*a,s1:2*a,life:.18,c0:0xffa040,c1:0xff4a10,tile:$.soft,add:1,hot:2.4});for(let r=0;r<this.n(14);r++){let o=this.r(0,6.28),s=this.r(0,1),c=this.r(2,8)*a;this.spawn({x:e+Math.sin(o)*.5*a,y:t+this.r(0,.9)*a,z:n+Math.cos(o)*.5*a,vx:Math.sin(o)*c,vy:s*6.5*a,vz:Math.cos(o)*c,drag:3.4,s0:this.r(1,1.9)*a,s1:this.r(2.4,3.4)*a,life:this.r(.28,.62),c0:r%3?i:0xffb040,c1:5902852,add:.82,hot:2.6,tile:$.flame,rot:this.r(0,6),vr:this.r(-2.4,2.4)})}for(let r=0;r<this.n(17);r++){let r=this.r(0,6.28),i=this.r(.8,4.6)*a;this.spawn({x:e,y:t+.5*a,z:n,vx:Math.sin(r)*i,vy:this.r(1.6,5.4)*a,vz:Math.cos(r)*i,drag:1.7,grav:-.5,s0:1.3*a,s1:this.r(3.6,6)*a,life:this.r(1.5,2.45),a:.82,c0:4866620,c1:9998212,rot:this.r(0,6),vr:this.r(-.7,.7),delay:this.r(.04,.2)})}if(this.sparks(e,t+.4,n,34*a,15*a,0,4),!s&&t-o<3)for(let t=0;t<this.n(18*a);t++){let t=this.r(0,6.28),r=this.r(2,9)*a;this.spray.emit(`mud`,e,o+.2,n,Math.cos(t)*r,this.r(4,12)*a,Math.sin(t)*r,{size:this.r(.8,2.2)})}for(let r=0;r<this.n(8);r++)this.debris(e,t+.5,n,[3816e3,7031342,9079440][r%3],10*a);if(t-o<3&&!s){for(let t=0;t<this.n(10);t++){let r=t/10*6.28;this.spray.emit(`dust`,e+Math.cos(r),o+.3,n+Math.sin(r),Math.cos(r)*11*a,.8,Math.sin(r)*11*a,{size:1.5*a})}this.spawn({x:e,y:o,z:n,mode:2,tile:$.ring,s0:1,s1:r*2.6,life:.3,c0:0xffe0b0,a:.6,add:.8,hot:2}),this.spawn({x:e,y:o,z:n,mode:2,tile:$.crack,s0:r*1.5,life:16,c0:657414,a:.88,rot:this.r(0,6),...this.normal(e,n)})}}shards(e,t,n,r,i,a){for(let o=0;o<this.n(r);o++)this.debris(e+this.r(-.3,.3),t+this.r(-.2,.2),n+this.r(-.3,.3),o&1?0xcfeef5:9418436,4,i*.5,a*.5,.2);for(let o=0;o<this.n(r*.8);o++)this.spray.emit(`drop`,e,t,n,this.r(-3,3)+i*.5,this.r(1,5),this.r(-3,3)+a*.5,{size:.6,color:0xe8fbff})}burn(e,t,n,r,i,a){let o=e=>this.rng.next()<e*a*this.density*(.3+i*.7);o(22)&&this.spawn({x:e+this.r(-.5,.5)*r,y:t+this.r(-.1,.5),z:n+this.r(-.5,.5)*r,vx:this.r(-.3,.3),vy:this.r(1.6,3.2),vz:this.r(-.3,.3),s0:this.r(.6,1.1)*r*(.4+i*.6),s1:.25,life:this.r(.35,.6),c0:0xffa030,c1:0xff3a10,add:.95,hot:2.8,tile:$.flame,rot:this.r(0,6),vr:this.r(-2,2)}),o(13)&&this.spawn({x:e+this.r(-.3,.3)*r,y:t+.7,z:n+this.r(-.3,.3)*r,vx:this.r(.2,1),vy:this.r(2.4,3.8),vz:this.r(-.3,.3),drag:.25,s0:.6*r,s1:this.r(2.2,3.4)*r,life:this.r(1.8,2.8),a:.66,c0:1775638,c1:6972252,rot:this.r(0,6),vr:this.r(-.6,.6)}),o(9)&&this.sparks(e,t+.4,n,2,2.2,0,3)}feathers(e,t,n,r){for(let i=0;i<this.n(r);i++)this.spawn({x:e+this.r(-.3,.3),y:t+this.r(0,.4),z:n+this.r(-.3,.3),vx:this.r(-2,2),vy:this.r(1.5,4),vz:this.r(-2,2),drag:2.6,grav:1.6,s0:.2,s1:.14,life:1.3,c0:i&1?0xf4efe0:0xb3441c,a:.95,tile:$.streak,rot:this.r(0,6),vr:this.r(-5,5)})}normal(e,t){let n=this.arena;return{ax:n.terrain(e-1,t)-n.terrain(e+1,t),ay:2,az:n.terrain(e,t-1)-n.terrain(e,t+1)}}debris(e,t,n,r,i,a=0,o=0,s=1){let c=this.r(0,6.28),l=this.r(.3,1)*i;this.chunks.length>=m8&&this.chunks.shift(),this.chunks.push({x:e,y:t,z:n,vx:Math.sin(c)*l+a,vy:this.r(.4,1.1)*i,vz:Math.cos(c)*l+o,rx:this.r(0,6),ry:this.r(0,6),wx:this.r(-14,14),wy:this.r(-9,9),s:this.r(.09,.3)*s,life:this.r(1.6,3),c:g8(r)})}handle(e,t,n,r,i){let a=Math.max(0,1-Math.hypot(e.x-r,e.z-i)/55),o=e.a===n;if(e.t===q.shot){let t=e.x2-e.x,n=e.y2-e.y,r=e.z2-e.z,i=Math.hypot(t,n,r)||1,a=Math.min(i,16),s=(this.r(.1,.6)*Math.max(0,i-a)+a/2)/i;this.spawn({x:e.x+t*s,y:e.y+n*s,z:e.z+r*s,mode:1,ax:t/i*a,ay:n/i*a,az:r/i*a,s0:.085,life:.05,c0:0xffc860,tile:$.streak,add:1,hot:12}),this.spawn({x:e.x,y:e.y,z:e.z,s0:1,s1:.5,life:.045,c0:0xffc060,tile:$.star,add:1,hot:12,rot:this.r(0,6)}),o&&this.light(e.x,e.y-1,e.z,5,.06,0xffc060,12),e.v>0&&(this.sparks(e.x2,e.y2,e.z2,5,5,0,2),this.rng.next()<.3&&this.spray.emit(`dust`,e.x2,e.y2,e.z2,0,1,0,{size:.6}))}else if(e.t===q.launch){for(let t=0;t<6;t++)this.spawn({x:e.x,y:e.y,z:e.z,vx:this.r(-2,2),vy:this.r(0,2),vz:this.r(-2,2),drag:2,s0:.5,s1:1.7,life:.8,a:.6,c0:0xd8d2c8,c1:0xb8b0a6,rot:this.r(0,6)});e.b!==K.mine&&(this.spawn({x:e.x,y:e.y,z:e.z,s0:2.4,s1:1,life:.08,c0:0xffb850,tile:$.star,add:1,hot:14,rot:this.r(0,6)}),this.sparks(e.x,e.y,e.z,8,5))}else if(e.t===q.explode){if(this.explosion(e.x,e.y,e.z,e.v,e.b===K.durian?0xc8d02a:e.b===K.mine?8378442:0xff8a1e),e.b===K.rooster)for(let t=0;t<this.n(26);t++){let n=this.r(0,6.28),r=this.r(1,6);this.spawn({x:e.x,y:e.y+.5,z:e.z,vx:Math.sin(n)*r,vy:this.r(2,7),vz:Math.cos(n)*r,drag:2.2,grav:1.6,s0:this.r(.14,.34),life:this.r(1.2,2.4),a:1,c0:[0xb3441c,0xe08a1e,0xfff2dc,2059066][t%4],tile:$.streak,rot:this.r(0,6),vr:this.r(-7,7)})}if(e.b===K.durian)for(let t=0;t<10;t++)this.debris(e.x,e.y+.4,e.z,t&1?0xa89a2e:0xffe68a,9);this.trauma=Math.max(this.trauma,a*Math.min(.75,e.v/9))}else if(e.t===q.hit){if(o&&(this.trauma=Math.max(this.trauma,Math.min(.5,e.v/40))),e.v>4){this.sparks(e.x,e.y+.5,e.z,10,7,0,3);for(let t=0;t<4;t++)this.debris(e.x,e.y+.5,e.z,0x9a9aa2,6)}}else if(e.t===q.kill){this.explosion(e.x,e.y,e.z,9);for(let t=0;t<this.n(16);t++){let n=this.r(0,6.28),r=this.r(3,9);this.spawn({x:e.x+Math.sin(n)*1.4,y:e.y+this.r(0,1.2),z:e.z+Math.cos(n)*1.4,vx:Math.sin(n)*r,vy:this.r(2,8),vz:Math.cos(n)*r,drag:2.6,s0:this.r(1.6,2.6),s1:this.r(3.4,5),life:this.r(.4,.85),c0:t%3?0xff8a1e:0xffc050,c1:5902852,add:.88,hot:3,tile:$.flame,rot:this.r(0,6),vr:this.r(-2,2),delay:this.r(0,.09)})}this.spawn({x:e.x,y:e.y+1,z:e.z,s0:9,s1:4,life:.3,c0:0xffb050,c1:0xff4a10,tile:$.soft,add:1,hot:5,delay:.06});for(let t=0;t<20;t++)this.debris(e.x,e.y+.6,e.z,[0xd7263d,0xffc914,2763312,0xc9ccd2][t%4],13,e.x2*.3,e.z2*.3);this.trauma=e.b===n?1:Math.max(this.trauma,a*.7)}else if(e.t===q.smash){let t=this.arena.props[e.a|e.b<<8];if(!t)return;let n={stall:[0xd7263d,0xa8743e,0xffc914,8829002],warung:[0x9a6a3c,2051742,0xd9b06a],cart:[1548382,0xf4efe0,2060241],pole:[0xa9a59c,6242342],palm:[7185212,9203015],cone:[0xff6a1a,0xffffff],motor:[0xc8202f,2369067,0xc9ccd2],pagar:[0xd6b45a,0xb8953f],kursi:[0xd7263d,2060241,0xf4f4f0],tong:[1541466,9079440,0xe9e6dc],jemuran:[0xf4f4f0,0xd7263d,2060241],umbul:[0xd7263d,0xffc914],drum:[0xd7263d],pump:[0xf0f2f4,0xd7263d]}[t.kind]??[9079440],r=t.kind===`stall`||t.kind===`warung`,i=this.n(r?16:8);for(let r=0;r<i;r++)this.debris(e.x+this.r(-t.hx,t.hx),e.y+this.r(0,1.6),e.z+this.r(-t.hz,t.hz),n[r%n.length],5+e.v*.3,e.x2*.45,e.z2*.45);for(let n=0;n<this.n(r?12:5);n++)this.spray.emit(`dust`,e.x+this.r(-1,1)*t.hx,e.y,e.z+this.r(-1,1)*t.hz,e.x2*.3+this.r(-2,2),1.6,e.z2*.3+this.r(-2,2),{size:1.4});if(r)for(let t=0;t<this.n(26);t++)this.spray.emit(`mud`,e.x+this.r(-2,2),e.y+.6,e.z+this.r(-1,1),e.x2*.5+this.r(-4,4),this.r(3,9),e.z2*.5+this.r(-4,4),{color:n[2]??n[0],size:1.5});this.trauma=Math.max(this.trauma,a*a*.28)}else if(e.t===q.civ){if(e.b===1)this.sparks(e.x,e.y,e.z,this.n(3+e.v*.4),4,(e.x2-e.x)*.5,1,(e.z2-e.z)*.5);else if(e.b===0&&Math.round(e.v)%8==2){this.sparks(e.x,e.y,e.z,this.n(14),6,e.x2*.4,2,e.z2*.4);for(let t=0;t<this.n(8);t++)this.spray.emit(`dust`,e.x+this.r(-1,1),e.y-.4,e.z+this.r(-1,1),e.x2*.3+this.r(-2,2),1.4,e.z2*.3+this.r(-2,2),{size:1.3})}}else if(e.t===q.telolet){for(let t=0;t<4;t++)this.spawn({x:e.x,y:e.y-.6,z:e.z,mode:2,tile:$.ring,s0:3,s1:e.v*2,life:.55,c0:t&1?0xffc914:0xffffff,add:1,hot:3,a:.9,delay:t*.09});for(let t=0;t<14;t++){let n=t/14*6.28;this.spawn({x:e.x,y:e.y+2,z:e.z,vx:Math.sin(n)*15,vy:this.r(2,6),vz:Math.cos(n)*15,drag:1.5,grav:3,s0:1.3,s1:.8,life:1.1,c0:[0xffc914,0xff5a8a,7201023][t%3],tile:$.note,add:.8,hot:2,rot:this.r(-.4,.4),vr:this.r(-2,2)})}for(let t=0;t<this.n(40);t++){let t=this.r(0,6.28);this.spray.emit(`dust`,e.x+Math.cos(t)*3,e.y-1,e.z+Math.sin(t)*3,Math.cos(t)*20,.6,Math.sin(t)*20,{size:1.3})}this.trauma=Math.max(this.trauma,a*.7)}else if(e.t===q.pickup){let t=v6[e.b]??0xffffff;this.spawn({x:e.x,y:e.y-.5,z:e.z,mode:2,tile:$.ring,s0:5,s1:1,life:.3,c0:t,add:1,hot:3});for(let n=0;n<12;n++){let r=n/12*6.28;this.spawn({x:e.x+Math.sin(r)*1.4,y:e.y,z:e.z+Math.cos(r)*1.4,vy:this.r(3,7),grav:6,s0:.3,s1:.08,life:.6,c0:t,tile:$.star,add:1,hot:5,vr:5})}}else if(e.t===q.scrap)for(let t=0;t<7;t++){let t=this.r(0,6.28);this.spawn({x:e.x,y:e.y+.4,z:e.z,vx:Math.sin(t)*2.5,vy:this.r(2,5),vz:Math.cos(t)*2.5,grav:7,s0:.26,s1:.05,life:.45,c0:0xffd34a,tile:$.star,add:1,hot:6,vr:6})}else if(e.t===q.fling){for(let t=0;t<3;t++)this.spawn({x:e.x,y:e.y-.6,z:e.z,mode:2,tile:$.ring,s0:2,s1:e.v*2.2,life:.45,c0:[0xff5a8a,0xffc914,7201023][t],add:1,hot:4,a:.9,delay:t*.07});for(let t=0;t<this.n(60);t++){let t=this.r(0,6.28);this.spray.emit(`dust`,e.x+Math.cos(t)*2,e.y-.8,e.z+Math.sin(t)*2,Math.cos(t)*18,1,Math.sin(t)*18,{size:1.4})}this.trauma=Math.max(this.trauma,a*.6)}else if(e.t===q.respawn)for(let t=0;t<3;t++)this.spawn({x:e.x,y:e.y-.6,z:e.z,mode:2,tile:$.ring,s0:8,s1:1.5,life:.5,c0:9431551,add:1,hot:3,delay:t*.12});else if(e.t===q.land){let t=this.n(4+e.v*.8);for(let n=0;n<t;n++){let r=n/t*6.28;this.spray.emit(`dust`,e.x+Math.sin(r)*1.3,e.y-.9,e.z+Math.cos(r)*1.3,Math.sin(r)*5,.8,Math.cos(r)*5,{size:1.1})}o&&(this.trauma=Math.max(this.trauma,Math.min(.5,e.v/30)))}else e.t===q.clang&&(this.sparks(e.x,e.y,e.z,8+e.v*1.4,8,0,2),o||e.b===n)&&(this.trauma=Math.max(this.trauma,Math.min(.55,e.v/32)))}ambient(e,t,n,r,i){this.tick+=i;let a=e=>this.rng.next()<e*i*this.density,o=e=>{let t=e*i*this.density;return Math.floor(t)+ +(this.rng.next()<t%1)};for(let i of e.vehicles){if(!i.active||!i.alive)continue;let e=t[i.id].p;if(Math.hypot(e.x-n,e.z-r)>85)continue;let s=i.def,c=Math.hypot(i.v.x,i.v.z),l=i.q.x*i.q.z*2+i.q.w*i.q.y*2,u=1-2*(i.q.x*i.q.x+i.q.y*i.q.y),d=-u,f=e.y-s.ride,p=this.arena.zone(e.x,e.z),m=i.grounded>1,h=p===`river`&&f<-1.6&&Math.abs(e.x)<102;if(h&&!this.wet.get(i.id)&&c>3){this.splash(e.x+l*s.hl,f8,e.z+u*s.hl,Math.min(2,.6+c/14),i.v.x,i.v.z);for(let t of[-1,1])this.splash(e.x+d*t*s.hw,f8,e.z+l*t*s.hw,Math.min(1.5,c/14),i.v.x+d*t*6,i.v.z+l*t*6)}this.wet.set(i.id,h);for(let t of[s.wheelF,s.wheelB])for(let n of[-1,1]){let r=e.x+l*t+d*n*s.hw,g=e.z+u*t+l*n*s.hw,_=0,v=f+.1,y=0;if(h)_=Math.min(1.6,c/15),v=f8+.05;else if(m&&c>3.5){if(this.arena.zone(r,g)===`sawah`)_=Math.min(1.1,c/20),y=.55;else{let e=a8(this.puddles,r,g);e>.42&&(_=Math.min(1.5,c/15)*Math.min(1,e*1.3))}}for(let e=o(_*260);e>0;e--){let e=this.r(.35,1)*(2.5+c*.3),t=this.r(-.15,.55);this.spray.emit(this.rng.next()<y?`mud`:`drop`,r+this.r(-.15,.15),v,g+this.r(-.15,.15),d*n*e+i.v.x*t,this.r(.35,1)*(1.6+c*.26),l*n*e+i.v.z*t,{size:this.r(.5,1.8)})}for(let e=o(_*26);e>0;e--)this.spray.emit(`mist`,r,v+.15,g,d*n*(1.5+c*.14)+i.v.x*.35,.8+c*.09,l*n*(1.5+c*.14)+i.v.z*.35,{size:.75+_*.5,color:y?0xb9a98a:void 0});if(_>0||t===s.wheelF||!m)continue;let b=p===`dirt`||p===`grass`||p===`sawah`||p===`river`,x=i.slip>4;if(b&&c>5){let e=p===`grass`?0xa08a5c:0xc4a171;for(let t=o((c>9?9:4)+i.slip*1.5);t>0;t--)this.spray.emit(`dust`,r,f+.2,g,i.v.x*.22+this.r(-1,1),this.r(.5,1.6),i.v.z*.22+this.r(-1,1),{size:this.r(.8,1.5),color:e});for(let e=o(8+i.slip*5+(i.turboOn?26:0));e>0;e--)this.spray.emit(`mud`,r,f+.1,g,i.v.x*.5-l*this.r(1,5)+this.r(-1.5,1.5),this.r(1.5,5.5),i.v.z*.5-u*this.r(1,5)+this.r(-1.5,1.5),{size:this.r(.5,1.4),color:p===`grass`&&this.rng.next()<.5?6060588:5913890})}else x&&a(20)&&this.spawn({x:r,y:f+.2,z:g,vx:i.v.x*.15,vy:.8,vz:i.v.z*.15,drag:1.4,s0:.5,s1:this.r(1.8,3),life:1.1,a:.42,c0:0xdad6d0,rot:this.r(0,6),vr:this.r(-1,1)});if(x&&!b&&c>5){let e=i.id*2+ +(n>0),t=this.skid.get(e);(!t||Math.hypot(t[0]-r,t[1]-g)>.55)&&(this.skid.set(e,[r,g]),this.spawn({x:r,y:f+.01,z:g,mode:2,tile:$.skid,s0:.72,life:12,a:.6,c0:526346,rot:-Math.atan2(i.v.x,i.v.z),...this.normal(r,g)}))}}let g=i.hp/s.hp,_=e.x+l*s.hl*.6,v=e.z+u*s.hl*.6;if(g<.5&&a(g<.25?26:11)&&(this.spawn({x:_,y:e.y+s.hh*.6,z:v,vy:2.6,vx:i.v.x*.35+this.r(-.6,.6),vz:i.v.z*.35+this.r(-.6,.6),s0:.45,s1:2.3,life:1.5,a:.62,drag:.6,c0:g<.25?1446931:7170148,c1:9077888,rot:this.r(0,6),vr:this.r(-1,1)}),g<.25&&(this.spawn({x:_,y:e.y+s.hh*.5,z:v,vx:i.v.x*.7,vz:i.v.z*.7,vy:2.2,s0:.9,s1:.3,life:.32,c0:0xffa030,c1:0xff3a10,add:.95,hot:3,tile:$.flame,rot:this.r(0,6)}),a(300)&&this.sparks(_,e.y+s.hh*.5,v,2,3))),i.turboOn)for(let t of[-.4,.4]){let n=e.x-l*s.hl,r=e.z-u*s.hl;this.spawn({x:n+u*t,y:f+.5,z:r-l*t,vx:-l*5+i.v.x*.7,vy:this.r(0,.6),vz:-u*5+i.v.z*.7,s0:.8,s1:.12,life:.15,c0:0xffd070,c1:0xff4a10,add:1,hot:9,tile:$.flame,rot:this.r(0,6)}),a(70)&&this.spray.emit(`spark`,n+u*t,f+.45,r-l*t,i.v.x*.5-l*4+this.r(-1,1),this.r(0,2),i.v.z*.5-u*4+this.r(-1,1))}if(i.vortexT>0){for(let t=o(34);t>0;t--){let n=this.tick*5+this.r(0,6.28),r=this.r(4,13),i=9+r*.9;this.spawn({x:e.x+Math.sin(n)*r,y:f+this.r(.3,3.4),z:e.z+Math.cos(n)*r,vx:-Math.sin(n)*7+Math.cos(n)*i,vy:this.r(0,1.4),vz:-Math.cos(n)*7-Math.sin(n)*i,drag:.4,s0:this.r(.5,1),s1:.2,life:.6,c0:[0xffc914,0xff5a8a,7201023,0xffffff][t&3],tile:t%3?$.star:$.note,add:.9,hot:3,vr:6})}for(let t=o(60);t>0;t--){let t=this.r(0,6.28),n=this.r(5,14);this.spray.emit(`dust`,e.x+Math.sin(t)*n,f+.2,e.z+Math.cos(t)*n,-Math.sin(t)*6+Math.cos(t)*9,.6,-Math.cos(t)*6-Math.sin(t)*9,{size:1.1})}a(7)&&this.spawn({x:e.x,y:f+.1,z:e.z,mode:2,tile:$.ring,s0:26,s1:3,life:.5,c0:[0xffc914,0xff5a8a,7201023][this.rng.int(3)],add:1,hot:2.5,a:.7})}i.slowT>0&&a(8)&&this.spawn({x:e.x,y:e.y+s.hh+.6,z:e.z,vy:1.2,s0:.5,life:.6,c0:0xffffff,tile:$.star,add:1,hot:3,vr:6})}for(let t of e.projectiles){let e=t.p.x,i=t.p.y,s=t.p.z;if(!(Math.hypot(e-n,s-r)>120)){if(t.type===K.rocket||t.type===K.homing){let n=t.v.len()||1,r=e-t.v.x/n,c=s-t.v.z/n,l=i-t.v.y/n;this.spawn({x:r,y:l,z:c,s0:.95,s1:.2,life:.08,c0:0xffd880,c1:0xff6a10,add:1,hot:12,tile:$.flame,rot:this.r(0,6)}),a(90)&&this.spawn({x:r,y:l,z:c,vx:this.r(-.5,.5),vy:this.r(0,.8),vz:this.r(-.5,.5),s0:.35,s1:1.5,life:1.2,a:.55,c0:0xe8e2d8,c1:0xbab2a8,rot:this.r(0,6),vr:this.r(-1,1)});for(let e=o(110);e>0;e--)this.spray.emit(`spark`,r,l,c,-t.v.x*.12+this.r(-2,2),this.r(-1,2),-t.v.z*.12+this.r(-2,2))}else if(t.type===K.smoke)a(9)&&this.spawn({x:e+this.r(-1.5,1.5),y:i+this.r(-.2,1),z:s+this.r(-1.5,1.5),vy:.6,s0:1.5,s1:4.2,life:1.7,a:.55,c0:2368287,c1:5789002,rot:this.r(0,6),vr:this.r(-.6,.6)});else if(t.type===K.tire){a(40)&&this.spawn({x:e,y:i,z:s,s0:1,s1:.2,life:.35,c0:0xffa030,c1:0xff3a10,add:1,hot:6,tile:$.flame});for(let n=o(60);n>0;n--)this.spray.emit(`spark`,e,i-.4,s,-t.v.x*.2+this.r(-2,2),this.r(1,5),-t.v.z*.2+this.r(-2,2))}else t.type===K.mine&&Math.sin(this.tick*9+t.id)>.75?this.immediate(e,i+.75,s,.9,0xff2020,.9,$.soft,0,1,8):t.type===K.durian&&this.immediate(e,this.arena.terrain(e,s),s,2.4,1052688,.5,$.soft,2,0)}}}now=[];immediate(e,t,n,r,i,a,o,s,c,l=3,u){this.now.push({x:e,y:t,z:n,vx:0,vy:0,vz:0,life:1,age:0,s0:r,s1:r,c0:g8(i),c1:g8(i),a,add:c,hot:l,grav:0,drag:0,rot:0,vr:0,tile:o,mode:s,ax:u?.ax??0,ay:u?.ay??1,az:u?.az??0,delay:0})}shadow(e,t,n,r){let i=this.arena.ground(e,t,n+.5),a={ax:this.arena.gn.x,ay:this.arena.gn.y,az:this.arena.gn.z};this.immediate(e,i,t,r,0,Math.max(0,.5-(n-i)*.05),$.soft,2,0,1,a)}glow(e,t,n,r,i){this.immediate(e,t,n,r,i,.55,$.ring,2,1,2.2)}update(e){let t=Y.uLp.value,n=Y.uLc.value;this.blasts.forEach((r,i)=>{r.t=Math.max(0,r.t-e);let a=r.i*(r.t/r.d)**2;t[i].set(r.x,r.y,r.z,r.t>0?r.r:0),n[i].set(r.c.r*a,r.c.g*a,r.c.b*a)}),this.spray.update(e);let r=0,i=e=>{if(r>=p8)return;let t=Math.min(1,e.age/e.life),n=r*4;this.pos[n]=e.x,this.pos[n+1]=e.y,this.pos[n+2]=e.z,this.pos[n+3]=e.s0+(e.s1-e.s0)*(1-(1-t)*(1-t)),this.axis[n]=e.ax,this.axis[n+1]=e.ay,this.axis[n+2]=e.az,this.axis[n+3]=e.mode,this.col[n]=e.c0.r+(e.c1.r-e.c0.r)*t,this.col[n+1]=e.c0.g+(e.c1.g-e.c0.g)*t,this.col[n+2]=e.c0.b+(e.c1.b-e.c0.b)*t,this.col[n+3]=e.a*(e.life>2.5?Math.min(1,(1-t)*3):Math.min(1,t*9+(e.add>.5?1:.2))*(t<.4?1:((1-t)/.6)**1.2)),this.ext[n]=e.tile,this.ext[n+1]=e.rot,this.ext[n+2]=e.add,this.ext[n+3]=e.hot*(e.add>.5?1-.6*t:1),r++},a=t=>{if(t.delay>0)return t.delay-=e,!0;if(t.age+=e,t.age>=t.life)return!1;t.vy-=t.grav*e;let n=t.drag?Math.exp(-t.drag*e):1;return t.vx*=n,t.vy*=n,t.vz*=n,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.rot+=t.vr*e,!0};this.flats=this.flats.filter(a),this.parts=this.parts.filter(a);for(let e of this.flats)i(e);for(let e of this.now)e.mode===2&&i(e);for(let e of this.parts)e.delay<=0&&e.add<.5&&i(e);for(let e of this.now)e.mode!==2&&i(e);for(let e of this.parts)e.delay<=0&&e.add>=.5&&i(e);this.now.length=0,this.count=r,this.geo.instanceCount=r;for(let e of this.attrs)e.clearUpdateRanges(),e.addUpdateRange(0,r*4),e.needsUpdate=!0;let o=new V,s=new er,c=new ii,l=new z,u=new z;this.chunks=this.chunks.filter(t=>{t.life-=e,t.vy-=22*e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.rx+=t.wx*e,t.ry+=t.wy*e;let n=this.arena.terrain(t.x,t.z)+t.s*.22;return t.y<n&&(t.y=n,t.vy*=-.38,t.vx*=.6,t.vz*=.6,t.wx*=.5,t.wy*=.5,Math.abs(t.vy)<.8&&(t.vy=0,t.wx=t.wy=0,t.rx=Math.round(t.rx/Math.PI)*Math.PI)),t.life>0}),this.chunks.forEach((e,t)=>{let n=e.s*Math.min(1,e.life*3);o.compose(l.set(e.x,e.y,e.z),s.setFromEuler(c.set(e.rx,e.ry,0)),u.set(n,n,n)),this.debrisMesh.setMatrixAt(t,o),this.debrisMesh.setColorAt(t,e.c)}),this.debrisMesh.count=this.chunks.length,this.chunks.length&&(this.debrisMesh.instanceMatrix.needsUpdate=!0,this.debrisMesh.instanceColor.needsUpdate=!0)}clear(){this.parts.length=this.flats.length=this.now.length=this.chunks.length=0,this.spray.clear(),this.wet.clear(),this.skid.clear()}},v8=[[0xaab2ba,2573919,0xe9e6dc,8201264],[3117008,0xe8e6de,3117008,0xd9a514],[0xc8202f,2051742,2829107,1541466],[0xeeeae0,0xf0d9a8,0xeeeae0,0xf0d9a8],[0xe9e4d4,0xc8324a,0xe9e4d4,2060241]];function y8(e,t){e.box(0,.56,-.02,.17,.15,.74,t,{tex:`paint`,tx:.8}),e.hull([[-.95,.72,.09],[-.1,.5,.12],[.02,.62,.12],[-.1,.76,.12],[-.92,.84,.08]],t,{}),e.box(0,.83,-.36,.25,.09,.82,1710624,{tz:.94,tex:`rubber`}),e.push(0,.74,.44,0,-.42).box(0,0,0,.4,.62,.06,t,{tex:`paint`,tx:.66}).pop(),e.box(0,.42,-.05,.26,.22,.34,6975094,{tex:`metal`}),e.push(0,.66,.6,0,-.4).cyl(0,0,0,.035,.035,.78,6,t6).pop(),e.box(0,1.03,.43,.3,.19,.2,t,{tex:`paint`,tz:.7}),e.box(0,1.03,.545,.17,.11,.04,0xfff3c4,{ao:1}),e.cyl(0,1.1,.36,.022,.022,.66,6,2369067,{axis:`x`});for(let t of[-1,1])e.cyl(.24*t,1.27,.38,.012,.012,.24,4,2369067),e.box(.27*t,1.38,.37,.12,.08,.02,t6),e.cyl(.34*t,1.1,.36,.03,.03,.12,6,1052692,{axis:`x`});e.cyl(.15,.34,-.42,.045,.055,.74,7,t6,{axis:`z`}),e.box(0,.76,-.95,.15,.07,.05,0xe0263a,{ao:1}),e.box(0,.58,-.98,.16,.16,.02,Q),e.sign(`plate`,0,.58,-1,.2,.09,Math.PI);for(let t of[-1,1])e.box(.07*t,.38,-.5,.03,.07,.42,3882822);e.box(0,.62,.64,.14,.03,.4,t,{tex:`paint`})}var b8=(e,t,n)=>{e.cyl(0,n,t,n,n,.1,12,2434347,{axis:`x`}),e.cyl(0,n,t,n*.55,n*.55,.12,8,0xb9bcc4,{axis:`x`})},x8=(e,t)=>{for(let n of[-.17,.17])for(let r of[-.17,.17])e.box(n,.21,r,.05,.42,.05,t,{ao:1});e.box(0,.44,0,.42,.05,.42,t,{ao:1}),e.box(0,.7,-.19,.42,.46,.05,t,{ao:1,shear:-.06})},S8=[0xd7263d,2060241,1548382],C8={motor:(e,t)=>{e.push(0,0,0,0,0,.13),y8(e,[0xc8202f,2051742,2829107,0xe9e6dc][t%4]),b8(e,.64,.3),b8(e,-.6,.3),e.box(.16,.2,-.1,.03,.4,.03,3882822),e.pop()},pagar:(e,t)=>{for(let t of[-1.9,0,1.9])e.cyl(t,.6,0,.06,.06,1.24,6,0xa98a4a,{tex:`bark`,scale:.8});for(let t of[.34,.86])e.cyl(0,t,.05,.035,.035,3.96,5,0xc0a050,{axis:`x`});for(let n=0;n<17;n++)e.cyl(-1.84+n*.23,.53+(n*7+t)%3*.03,-.03,.04,.034,1.02,5,[0xd6b45a,0xc7a44c,0xb8953f][(n+t)%3])},kursi:(e,t)=>{e.cyl(0,.68,0,.5,.5,.05,12,0xf4f4f0),e.cyl(0,.34,0,.05,.05,.66,6,0xe0e0dc),e.cyl(0,.03,0,.26,.26,.05,8,0xe0e0dc),e.cyl(.14,.78,.1,.05,.05,.15,6,0xb5652f),e.cyl(-.16,.74,-.08,.11,.07,.07,8,0xf4f4f0);for(let n=0;n<3;n++){let r=n*2.1+t;e.push(Math.sin(r)*.86,0,Math.cos(r)*.86,r+Math.PI+.2),x8(e,S8[(t+ +(n===2))%3]),e.pop()}},tong:(e,t)=>{let n=[1541466,2060241,0xffb400][t%3];e.cyl(0,.42,0,.27,.33,.84,10,n,{tex:`trim`}),e.cyl(0,.88,0,.35,.3,.1,10,n,{tex:`trim`}),e.ball(.1,.92,.05,.18,2302764,{seg:6,rough:.2})},jemuran:(e,t)=>{for(let t of[-1.8,1.8])for(let n of[-1,1])e.push(t,.92,.17*n,0,.18*-n).cyl(0,0,0,.035,.035,1.9,5,0xc0a050).pop();e.cyl(0,1.84,0,.03,.03,3.8,5,0xc0a050,{axis:`x`});let n=[0xd7263d,0xf4f4f0,2060241,0xffc914,1548382,0xe88ab0];for(let r=0;r<6;r++){let i=-1.5+r*.6,a=.62+(r*5+t)%3*.16;for(let o of[-1,1]){let s=[i-.24,1.82-a,.03*o],c=[i+.24,1.82-a,.03*o],l=[i+.24,1.84,.02*o],u=[i-.24,1.84,.02*o];o>0?e.quad(s,c,l,u,n[(r+t)%6],{tex:`cloth`,wind:.25}):e.quad(c,s,u,l,n[(r+t)%6],{tex:`cloth`,wind:.25})}}},umbul:(e,t)=>{let n=[[0xd7263d,0xffc914],[2060241,0xf4f4f0],[1548382,0xffc914]][t%3],r=e=>[e*e*e*1.1,e*5.3];for(let t=0;t<6;t++){let n=r(t/6),i=r((t+1)/6),a=Math.hypot(i[0]-n[0],i[1]-n[1]);e.push((n[0]+i[0])/2,(n[1]+i[1])/2,0,0,0,-Math.atan2(i[0]-n[0],i[1]-n[1])).cyl(0,0,0,.05-t*.005,.045-t*.005,a,5,0xc7a44c).pop()}for(let t=0;t<9;t++){let i=.24+t*.083,a=i+.083,o=r(i),s=r(a),c=e=>.62*(1-((e-.24)/.76)**2*.75)+(t&1?.05:0);e.quad([o[0]+.05,o[1],0],[o[0]+.05+c(i),o[1]-.06,0],[s[0]+.05+c(a),s[1]-.06,0],[s[0]+.05,s[1],0],n[t&1],{tex:`cloth`,wind:.5+t*.08})}}},w8=(e,t,n,r,i,a=`wood`)=>({at:e,half:[t/2,n/2,r/2],make:e=>e.box(0,0,0,t,n,r,i,{tex:a,ao:1})}),T8=(e,t,n,r)=>({at:e,half:[t/2,.06,n/2],make:e=>{let i=[-t/2,-.05,n/2],a=[t/2,.06,n/2],o=[t/2,-.04,-n/2],s=[-t/2,.07,-n/2];e.quad(i,a,o,s,r,{tex:`tarp`,scale:2.4}),e.quad(a,i,s,o,r,{tex:`tarp`,scale:2.4})}}),E8=[0xd7263d,2051742,1548382],ex=[0xd7263d,2060241,0xffb400,1548382];function tx(e){let t=e.variant;switch(e.kind){case`warung`:return[T8([-1.3,2.7,.3],2.7,3.8,E8[t%3]),T8([1.3,2.7,.3],2.7,3.8,E8[t%3]),{at:[0,2.1,2.2],half:[2.3,.36,.04],make:e=>{e.box(0,0,-.02,4.6,.72,.05,6242342,{tex:`wood`}),e.sign([`warung`,`warung2`,`warung3`][t%3],0,0,.012,4.6,.72)}},w8([0,1.05,.95],4.8,.1,.7,0xd9b06a),w8([-1.2,1.7,-1.5],2.3,2.4,.1,9067316),w8([1.2,1.7,-1.5],2.3,2.4,.1,9067316),w8([0,.45,1.75],3.8,.1,.36,0xb98a50)];case`stall`:return[T8([-1.4,2.7,1],2.7,2,ex[t%4]),T8([1.4,2.7,1],2.7,2,ex[t%4]),T8([0,2.7,-1],3,2,ex[t%4]),w8([0,.93,0],4.9,.08,2.2,0xd9b06a),w8([-1.6,1.1,.1],1.3,.24,1.6,8016432),w8([1.6,1.1,.1],1.3,.24,1.6,8016432),w8([2.4,1.3,-1.4],.12,2.5,.12,0xa98a4a)];case`cart`:return[{at:[0,.95,0],half:[.66,.46,1],make:e=>{let n=t&1?2060241:1548382;e.box(0,0,0,1.3,.9,2,n,{tex:`paint`});for(let t of[-1,1])e.sign(`kaki5`,.66*t,.02,0,1.6,.4,Math.PI/2*t)}},w8([0,2.1,0],1.5,.1,2.3,0xf4efe0,`paint`),{at:[-.3,1.9,-.7],half:[.26,.22,.26],make:e=>e.cyl(0,0,0,.26,.26,.4,9,0xc9ccd2,{tex:`metal`})}];case`motor`:return[{at:[0,.6,0],half:[.3,.56,.95],make:e=>{e.push(0,-.6,0),y8(e,[0xc8202f,2051742,2829107,0xe9e6dc][t%4]),b8(e,.64,.3),b8(e,-.6,.3),e.pop()}}];case`pagar`:return[-1,1].map(e=>({at:[e,.6,0],half:[.98,.55,.07],make:e=>{for(let t of[-.26,.26])e.cyl(0,t,.05,.035,.035,1.94,5,0xc0a050,{axis:`x`});for(let t=0;t<8;t++)e.cyl(-.84+t*.24,-.05,-.03,.04,.034,1.02,5,[0xd6b45a,0xc7a44c,0xb8953f][t%3])}}));case`kursi`:return[...[0,1,2].map(e=>{let n=e*2.1+t;return{at:[Math.sin(n)*.86,.46,Math.cos(n)*.86],half:[.22,.46,.22],make:r=>{r.push(0,-.46,0,n+Math.PI),x8(r,S8[(t+ +(e===2))%3]),r.pop()}}}),{at:[0,.5,0],half:[.48,.34,.48],make:e=>{e.cyl(0,.2,0,.5,.5,.05,12,0xf4f4f0),e.cyl(0,-.14,0,.05,.05,.66,6,0xe0e0dc)}}];case`tong`:return[{at:[0,.46,0],half:[.3,.45,.3],make:e=>{e.push(0,-.46,0),C8.tong(e,t),e.pop()}}];case`jemuran`:return[{at:[0,1.5,0],half:[1.85,.05,.08],make:e=>e.cyl(0,0,0,.03,.03,3.8,5,0xc0a050,{axis:`x`})},...[0,1,2].map(e=>T8([-1.1+e*1.1,1.5,0],.5,.7,[0xd7263d,0xf4f4f0,2060241,0xffc914][(e+t)%4]))];case`cone`:return[{at:[0,.4,0],half:[.24,.38,.24],make:e=>{e.box(0,-.36,0,.6,.08,.6,2302764),e.cyl(0,.04,0,.24,.04,.76,9,0xff6a1a),e.cyl(0,.06,0,.18,.13,.18,9,0xffffff,{caps:!1})}}];default:return[]}}var nx=[[0xff7a1a,0xffc914,8829002],[0xd7263d,0xf4f4f0,8011680],[8829002,0xd9c79a,0xd7263d],[0xffc914,8829002,0xff7a1a]],rx=0xa9714b,ix=1511951,ax=[0xd7263d,2060241,0xffc914,1548382,0xf4f4f0,0xe07a2a,8015779,2795448,0xb5526a,5925690],ox=[2831430,4864556,2302764,6969924,3824234,8007482],sx=[12,22,32],cx=6,lx=[3,6,9],ux=1548382,dx=new V,fx=new V,px=new V,mx=new z,hx=new er,gx=new z,_x=new ii(0,0,0,`YXZ`),vx=new z(1,1,1),yx=.82,bx=e=>new H().setHex(e,tn),xx=class{arena;group=new Si;men=[];hens=[];parts;henMesh;rng=new c(9119);t=0;yellT=0;onYell=()=>void 0;onPuff=()=>void 0;constructor(e,t){this.arena=e;let n=function(){let e=new t2,t=new t2,n=new t2,r=new t2;return e.cyl(0,.12,0,.155,.15,.26,8,0xffffff,{tex:`cloth`}),e.cyl(0,.37,0,.15,.185,.28,8,0xffffff,{tex:`cloth`}),e.ball(0,.49,0,.185,0xffffff,{tex:`cloth`,seg:8,sy:.42}),t.cyl(0,-.12,0,.062,.078,.28,7,0xffffff,{tex:`cloth`}),t.ball(0,0,0,.08,0xffffff,{tex:`cloth`,seg:7}),n.cyl(0,-.36,0,.034,.045,.3,6,rx),n.ball(0,-.54,0,.055,rx,{seg:6}),r.cyl(0,-.34,0,.062,.088,.72,7,0xffffff,{tex:`cloth`}),r.box(0,-.76,.05,.11,.09,.26,2761760,{tz:.85}),{torso:e,sleeve:t,arm:n,leg:r,heads:[0,1,2,3,4].map(e=>{let t=new t2;t.cyl(0,.04,0,.055,.055,.12,6,rx),t.ball(0,.2,0,.128,rx,{seg:8,sy:1.12});for(let e of[-1,1])t.box(.046*e,.215,.118,.026,.03,.02,1052692,{ao:1});if(t.box(0,.15,.122,.05,.012,.02,5909024,{ao:1}),e===0)t.cyl(0,.32,-.005,.128,.118,.13,9,1381659,{tex:`cloth`});else if(e===1)t.ball(0,.245,-.022,.134,ix,{seg:8,sy:.95}),t.box(0,.33,.07,.2,.05,.1,ix);else if(e===2){t.ball(0,.22,-.03,.155,0xd8608a,{seg:9,sy:1.1,tex:`cloth`}),t.cyl(0,.03,-.01,.2,.1,.18,9,0xd8608a,{tex:`cloth`}),t.cyl(0,.2,.06,.098,.098,.15,9,rx,{axis:`z`});for(let e of[-1,1])t.box(.046*e,.215,.138,.026,.03,.02,1052692,{ao:1});t.box(0,.15,.138,.05,.012,.015,8006186,{ao:1})}else e===3?(t.ball(0,.24,-.02,.13,ix,{seg:8,sy:.9}),t.cyl(0,.36,0,.34,.015,.2,12,0xd9b878,{tex:`thatch`,scale:.8})):(t.ball(0,.235,-.012,.172,2071114,{seg:9,tex:`paint`}),t.box(0,.21,.13,.22,.12,.08,3561067,{ao:1}));return t})}}(),r=sx[t]+cx+4,i=(e,t,n)=>{let r=new sc(e.geometry(),o8.solid,t);return n&&r.setColorAt(0,new H(1,1,1)),r.frustumCulled=!1,r.count=0,r.layers.set(s8.dynamic),this.group.add(r),r};this.parts={torso:i(n.torso,r,!0),sleeve:i(n.sleeve,r*2,!0),arm:i(n.arm,r*2,!1),leg:i(n.leg,r*2,!0),heads:n.heads.map(e=>i(e,r,!1))};let a=new t2;f6(a,0,0,0,1,0),this.henMesh=i(a,lx[t],!1);let o=this.spots();for(let e=0;e<sx[t]&&e<o.length;e++)this.men.push(this.person(o[e]));for(let e=0;e<cx;e++)this.men.push({...this.person(null),mode:`hilang`});let s=[[-60,64],[-56.5,66],[-38,68.5],[-32,65],[-66,60],[27,66],[-48,63],[12,40],[-20,62]];for(let n=0;n<lx[t];n++){let[t,r]=s[n%s.length];this.hens.push({hx:t,hz:r,x:t,z:r,y:e.terrain(t,r),vx:0,vy:0,vz:0,yaw:this.rng.range(0,6),t:this.rng.range(0,3),fear:0,peck:0})}}person(e){let t=this.rng,n=e&&e.look>=0?e.look:t.int(4);return{spot:e,mode:e?.to?`jalan`:`rumah`,t:t.range(0,4),x:e?.x??0,y:e?.y??0,z:e?.z??0,vx:0,vy:0,vz:0,yaw:e?.yaw??0,phase:t.range(0,6),arms:0,tip:0,sit:+!!e?.sit,cheer:0,wave:0,head:n,size:t.range(.94,1.08)*(t.next()<.12?.72:1),shirt:bx(t.pick(ax)),pants:bx(t.pick(ox)),fast:t.range(.85,1.15),leg:0,fade:1,age:0}}spots(){let e=this.arena,t=[],n=[],r=this.rng,i=(t,n,r,i,a,o={})=>{let s=t.x+r*t.cos+i*t.sin,c=t.z-r*t.sin+i*t.cos;return{x:s,z:c,yaw:t.yaw+a,y:e.terrain(s,c)+(o.sit??0),sit:o.sit!==void 0,to:null,prop:n,look:o.look??-1}};e.props.forEach((e,a)=>{e.kind===`warung`?n.push(i(e,a,-.8,1.8,Math.PI,{sit:.49}),i(e,a,.9,1.8,Math.PI,{sit:.49}),i(e,a,2.1,2.9,Math.PI+.5)):e.kind===`stall`?(t.push(i(e,a,.6,-2.05,0,{look:[0,2,3][a%3]})),a%2&&t.push(i(e,a,r.range(-1.4,1.4),2.35,Math.PI,{look:a%4==1?2:-1}))):e.kind===`cart`?t.push(i(e,a,1.3,.2,-Math.PI/2,{look:1})):e.kind===`halte`?n.push(i(e,a,-3.2,1.05,Math.PI,{sit:.67}),i(e,a,1.4,1.05,Math.PI,{sit:.67}),i(e,a,4,-2.5,Math.PI)):e.kind===`house`&&e.variant%2==0?t.push(i(e,a,e.variant%4?1.8:-2,5.1,r.range(-.6,.6))):e.kind===`pos`?n.push(i(e,a,.4,2.3,.3,{look:0})):e.kind===`shop`&&t.push(i(e,a,-1.8,5.4,.2),i(e,a,2.4,5.6,-.4,{look:2}))});for(let r of[...n,...t])r.prop>=0&&!e.props[r.prop].smash&&(r.prop=-1);let a=(t,n,r,i)=>({x:t,z:n,yaw:Math.atan2(r-t,i-n),y:e.terrain(t,n),sit:!1,to:{x:r,z:i},prop:-1,look:-1}),o=[a(-10.4,25,-10.4,44),a(10.6,50,10.6,78),a(-22,10.4,-56,10.4),a(24,9.6,78,9.6),a(22,-9.8,44,-9.8),a(-10.4,78,-10.4,54),a(20,-23,74,-23.6),a(74,-35,22,-35.4),a(-20,-10.6,-60,-10.6),a(-78,48.4,-30,48.4)],s=[];for(let e=0;e<40;e++)for(let r of[o,n,t]){let n=r===t?e*7%Math.max(1,t.length):e;e<r.length&&r[n]&&s.push(r[n])}return[...new Set(s)]}clear(){for(let e of this.men)e.spot?Object.assign(e,{x:e.spot.x,y:e.spot.y,z:e.spot.z,yaw:e.spot.yaw,mode:e.spot.to?`jalan`:`rumah`,vx:0,vy:0,vz:0,tip:0,arms:0,cheer:0,sit:+!!e.spot.sit}):e.mode=`hilang`;for(let e of this.hens)Object.assign(e,{x:e.hx,z:e.hz,fear:0})}eject(e,t,n,r,i,a){let o=a===cv.mpv?2:1,s=Math.random()*6.28;for(let c=0;c<o;c++){let o=this.men.find(e=>!e.spot&&e.mode===`hilang`);if(!o)return;let l=s+c*2.6;Object.assign(o,{mode:`lompat`,t:.75,x:e+Math.sin(l)*1.2,y:t+.4,z:n+Math.cos(l)*1.2,vx:Math.sin(l)*6.5+r*.25,vy:8.5,vz:Math.cos(l)*6.5+i*.25,yaw:l,tip:0,sit:0,cheer:0,arms:1,fade:1,age:0,head:a===cv.motor?4:Math.floor(Math.random()*4),shirt:bx(a===cv.motor?ux:ax[Math.floor(Math.random()*ax.length)])})}this.yell(e,n,0,!0)}yell(e,t,n,r=!1){this.yellT>0&&!r||(this.yellT=.35,this.onYell(e,t,n))}onEvent(e,t){let n=e.t===q.explode?7+e.v*1.4:e.t===q.telolet?24:e.t===q.kill?14:e.t===q.smash?5:e.t===q.clang&&e.v>9?8:e.t===q.civ&&e.b!==sv.horn?9:e.t===q.horn?4:0;if(n)for(let t of this.men){if(t.mode===`hilang`||t.mode===`lompat`||t.mode===`jatuh`)continue;let r=t.x-e.x,i=t.z-e.z,a=Math.hypot(r,i);a>n||(a<n*.45&&e.t!==q.horn?this.dive(t,r/(a||1),i/(a||1),1):this.flee(t,r/(a||1),i/(a||1)))}if(n)for(let t of this.hens)Math.hypot(t.x-e.x,t.z-e.z)<n+3&&this.flap(t,t.x-e.x,t.z-e.z);if(e.t===q.kill&&e.a===t&&e.b!==t||e.t===q.wave&&e.b===1)for(let t of this.men)(t.mode===`rumah`||t.mode===`jalan`)&&(e.t===q.wave||Math.hypot(t.x-e.x,t.z-e.z)<60)&&(t.cheer=1.6+Math.random())}flee(e,t,n){let r=5.4*e.fast,i=(Math.random()-.5)*.8,a=Math.cos(i),o=Math.sin(i);e.vx=(t*a-n*o)*r,e.vz=(n*a+t*o)*r,e.mode!==`lari`&&this.yell(e.x,e.z,Math.random()<.5?0:1),e.mode=`lari`,e.t=2+Math.random()*1.8,e.cheer=0}dive(e,t,n,r=1){this.solid(e.x+t*2.6,e.z+n*2.6,.3)&&!this.solid(e.x-t*2.6,e.z-n*2.6,.3)&&(t=-t,n=-n),e.mode=`lompat`,e.t=.5,e.cheer=0,e.vx=t*7.4*r,e.vz=n*7.4*r,e.vy=4.6,e.yaw=Math.atan2(t,n),this.yell(e.x,e.z,0)}solid(e,t,n){for(let r of this.arena.near(e,t)){let i=this.arena.props[r];if(i.walk&&i.h<1||i.kind===`canopy`||i.kind===`slab`||i.kind===`bridge`||i.smash)continue;let a=e-i.x,o=t-i.z;if(i.round?Math.hypot(a,o)<i.hx+n:Math.abs(a*i.cos-o*i.sin)<i.hx+n&&Math.abs(a*i.sin+o*i.cos)<i.hz+n)return!0}return!1}slide(e,t){for(let n of this.arena.near(e.x,e.z)){let r=this.arena.props[n];if(!t[n]||r.kind===`canopy`||r.kind===`slab`||r.kind===`bridge`||r.kind===`ramp`)continue;let i=e.x-r.x,a=e.z-r.z;if(r.round){let t=Math.hypot(i,a),n=r.hx+.24-t;n>0&&t>.001&&(e.x+=i/t*n,e.z+=a/t*n);continue}let o=i*r.cos-a*r.sin,s=i*r.sin+a*r.cos,c=r.hx+.24-Math.abs(o),l=r.hz+.24-Math.abs(s);if(c<=0||l<=0)continue;let u=c<l?Math.sign(o)*c:0,d=c<l?0:Math.sign(s)*l;e.x+=u*r.cos+d*r.sin,e.z+=-u*r.sin+d*r.cos}}danger(e,t,n,r,i,a,o){let s=Math.hypot(r,i),c=e.x-t,l=e.z-n,u=Math.hypot(c,l);if(s<3)return!1;let d=r/s,f=i/s,p=c*d+l*f,m=c*f-l*d;if(p<-o||p>o+2+s*.62||Math.abs(m)>a+.95||u>40)return!1;let h=m>=0?1:-1;if(e.mode!==`lompat`&&e.mode!==`jatuh`)this.dive(e,f*h,-d*h,1+Math.max(0,a+.9-Math.abs(m))*.22);else{let t=a+.5-Math.abs(m);t>0&&p<o+1.2&&(e.x+=f*h*t,e.z-=d*h*t)}return!0}clear1(e,t,n,r,i){let a=e.x-t.p.x,o=e.z-t.p.z,s=n+r+1;if(Math.abs(a)>s||Math.abs(o)>s||Math.abs(e.y+.8-t.p.y)>i+1.6)return;let c=t.q.yaw(),l=Math.cos(c),u=Math.sin(c),d=a*l-o*u,f=a*u+o*l,p=n+.32,m=r+.32;if(Math.abs(d)>=p||Math.abs(f)>=m)return;let h=(n,r)=>{e.x=t.p.x+n*l+r*u,e.z=t.p.z-n*u+r*l},g=(e,n)=>!this.solid(t.p.x+e*l+n*u,t.p.z-e*u+n*l,.15),_=d>=0?p:-p;g(_,f)?h(_,f):g(-_,f)?h(-_,f):h(d,-m),(e.mode===`rumah`||e.mode===`jalan`||e.mode===`pulang`)&&this.flee(e,(_>0?1:-1)*l,(_>0?-1:1)*u)}flap(e,t,n){let r=Math.hypot(t,n)||1,i=(Math.random()-.5)*1.2,a=(t*Math.cos(i)-n*Math.sin(i))/r,o=(n*Math.cos(i)+t*Math.sin(i))/r;e.fear<=0&&(this.onPuff(e.x,e.y+.4,e.z,5),this.yell(e.x,e.z,2)),e.vx=a*6,e.vz=o*6,e.vy=4.5,e.fear=1.8,e.yaw=Math.atan2(a,o)}update(e,t,n,r,i){this.t+=r,this.yellT-=r;let a=i>=0&&e.vehicles[i]?.alive?e.vehicles[i]:null;if(r>0){for(let o of this.men)o.mode!==`hilang`&&this.stepMan(o,e,t,n,r,a?t[i]:null,a?Math.hypot(a.v.x,a.v.z):99);for(let n of this.hens)this.stepHen(n,e,t,r)}this.draw(e,n)}stepMan(e,t,n,r,i,a,o){let s=this.arena,c=e.spot;for(let r of t.vehicles)if(r.active&&r.alive){let t=n[r.id].p;Math.abs(t.y-e.y)<4&&this.danger(e,t.x,t.z,r.v.x,r.v.z,r.def.hw,r.def.hl)}for(let n of t.traffic.list)if(n.on){let t=r[n.id].p;Math.abs(t.y-e.y)<4&&this.danger(e,t.x,t.z,n.v.v.x,n.v.v.z,n.v.def.hw,n.v.def.hl)}e.t-=i,e.cheer=Math.max(0,e.cheer-i);let l=0,u=0,d=0,f=0,p=NaN,m=c!==null&&c.prop>=0&&!t.propAlive[c.prop];if(e.mode===`lompat`){e.vy-=G.gravity*.75*i,e.x+=e.vx*i,e.y+=e.vy*i,e.z+=e.vz*i,u=1,d=1.15;let t=s.ground(e.x,e.z,e.y+.8);e.y<=t&&e.vy<0&&(e.y=t,e.mode=`jatuh`,e.t=.45+Math.random()*.3)}else if(e.mode===`jatuh`){let t=Math.exp(-5*i);if(e.vx*=t,e.vz*=t,e.x+=e.vx*i,e.z+=e.vz*i,d=e.t>.18?1.5:.5,u=.6,e.t<=0){let t=Math.hypot(e.vx,e.vz)||1;this.flee(e,e.vx/t,e.vz/t)}}else if(e.mode===`lari`)e.x+=e.vx*i,e.z+=e.vz*i,l=Math.hypot(e.vx,e.vz),u=1,p=Math.atan2(e.vx,e.vz),e.age+=i,e.t<=0&&c&&(e.mode=`pulang`),!c&&e.age>7&&(e.fade-=i*2.5,e.fade<=0&&(e.mode=`hilang`));else if(e.mode===`pulang`||e.mode===`jalan`){let t=e.mode===`jalan`&&c?.to&&e.leg===0?c.to:c,n=t.x-e.x,r=t.z-e.z,a=Math.hypot(n,r);l=(e.mode===`pulang`?2.3:1.25)*e.fast,m&&a<5&&(l=0),a<.35?e.mode===`jalan`?e.leg=+!e.leg:(e.mode=c.to?`jalan`:`rumah`,e.leg=0):l>0&&(p=Math.atan2(n,r),e.x+=n/a*l*i,e.z+=r/a*l*i),e.cheer>0&&(l=0,u=1)}else{if(m){this.flee(e,Math.sin(e.yaw+Math.PI),Math.cos(e.yaw+Math.PI));return}if(f=c?.sit&&e.cheer<=0?1:0,p=c?.yaw??e.yaw,a){let t=a.p.x-e.x,n=a.p.z-e.z,r=Math.hypot(t,n);e.wave=Math.max(0,Math.min(1,e.wave+(r<13&&o<5?i*3:-i*3))),r<15&&!f&&(p=Math.atan2(t,n))}e.cheer>0&&(u=1)}if(e.mode!==`lompat`){e.mode!==`rumah`&&this.slide(e,t.propAlive);let n=e.mode===`rumah`&&c?c.y:s.ground(e.x,e.z,e.y+.8);e.y+=(n-e.y)*Math.min(1,i*14)}for(let r of t.vehicles)r.active&&r.alive&&this.clear1(e,n[r.id],r.def.hw,r.def.hl,r.def.hh);for(let n of t.traffic.list)n.on&&this.clear1(e,r[n.id],n.v.def.hw,n.v.def.hl,n.v.def.hh);if(e.x=Math.max(-107,Math.min(107,e.x)),e.z=Math.max(-107,Math.min(107,e.z)),!Number.isNaN(p)){let t=p-e.yaw;t=Math.atan2(Math.sin(t),Math.cos(t)),e.yaw+=t*Math.min(1,i*8)}let h=(e,t,n)=>e+(t-e)*Math.min(1,i*n);e.phase+=i*(l>0?3+l*1.9:1.4),e.arms=h(e.arms,u,12),e.tip=h(e.tip,d,14),e.sit=h(e.sit,f,9),e.vx=e.mode===`rumah`?0:e.vx,this.gait.set(e,l)}gait=new WeakMap;stepHen(e,t,n,r){for(let i of t.vehicles){if(!i.active||!i.alive)continue;let t=n[i.id].p,a=e.x-t.x,o=e.z-t.z,s=Math.hypot(i.v.x,i.v.z);if(Math.hypot(a,o)<i.def.hl+2+s*.35&&s>2){let t=a*i.v.z-o*i.v.x>=0?1:-1;this.flap(e,i.v.z*t+a*.3,-i.v.x*t+o*.3),e.x+=i.v.z/s*t*r*5,e.z-=i.v.x/s*t*r*5}}e.fear-=r,e.t-=r;let i=this.arena.ground(e.x,e.z,e.y+.8);if(e.fear>0)e.vy-=9*r,e.y=Math.max(i,e.y+e.vy*r),e.y<=i&&e.vy<0&&(e.vy=2.2);else if(e.y+=(i-e.y)*Math.min(1,r*10),e.vy=0,e.t<=0){if(e.t=this.rng.range(.8,3),this.rng.next()<.5){let t=Math.hypot(e.x-e.hx,e.z-e.hz)>3.5?Math.atan2(e.hx-e.x,e.hz-e.z):this.rng.range(0,6.28);e.vx=Math.sin(t)*.8,e.vz=Math.cos(t)*.8,e.yaw=t,e.peck=0}else e.vx=e.vz=0,e.peck=1}e.x+=e.vx*r,e.z+=e.vz*r}draw(e,t){let{torso:n,sleeve:r,arm:i,leg:a,heads:o}=this.parts,s={t:0,s:0,a:0,l:0},c=o.map(()=>0),l=(e,t,n,r,i,a,o)=>{px.compose(mx.set(n,r,i),hx.setFromEuler(_x.set(a,0,o)),vx),e.setMatrixAt(t,px.premultiply(fx))},u=(e,t,u,d,f,p,m,h,g)=>{let _=s.t++,v=yx-d*.78;n.setMatrixAt(_,px.compose(mx.set(0,v,0),hx.setFromEuler(_x.set(h*.22+g*.5,0,0)),vx).premultiply(fx)),n.setColorAt(_,t),o[e].setMatrixAt(c[e]++,px.compose(mx.set(0,v+.53,h*.12),hx.setFromEuler(_x.set(g,0,0)),vx).premultiply(fx));for(let e of[-1,1]){let n=p*(2.7+Math.sin(this.t*13+e+f)*.3),o=e>0?m*(2.5+Math.sin(this.t*9)*.35):0,c=h*1.15+d*(1-h)*.7,g=-Math.max(n,c)+(p>.5?0:-Math.sin(f)*.55*e*(1-d)),_=e*(.1+p*.2)+(o||0);l(r,s.s,.215*e,v+.47,h*.1,g,_),r.setColorAt(s.s++,t),l(i,s.a++,.215*e,v+.47,h*.1,g,_),l(a,s.l,.095*e,v+.02,0,Math.sin(f)*.62*e*(1-d)-d*(h>0?1:1.35),h*e*.16),a.setColorAt(s.l++,u)}};for(let e of this.men){if(e.mode===`hilang`)continue;let t=this.gait.get(e)??0,n=(e.cheer>0&&e.mode!==`lompat`?Math.abs(Math.sin(this.t*9+e.phase))*.22:0)+(t>3?Math.abs(Math.sin(e.phase))*.06:0);fx.compose(mx.set(e.x,e.y+n+e.tip*.1,e.z),hx.setFromEuler(_x.set(e.tip,e.yaw,0)),gx.setScalar(e.size*e.fade)),u(e.head,e.shirt,e.pants,e.sit,t>0?e.phase:0,e.arms,e.mode===`rumah`?e.wave:0,0,t>0?.06:Math.sin(e.phase)*.05)}for(let r of e.traffic.list){if(!r.on||r.kind!==cv.motor||s.t>=n.instanceMatrix.count)continue;let e=t[r.id];dx.compose(mx.set(e.p.x,e.p.y,e.p.z),hx.set(e.q.x,e.q.y,e.q.z,e.q.w),vx),fx.makeTranslation(0,.14000000000000007,-.32).premultiply(dx),u(4,Sx,Cx,1,0,0,0,1,.1)}for(let[e,t]of[[n,s.t],[r,s.s],[i,s.a],[a,s.l],...o.map((e,t)=>[e,c[t]])])e.count=t,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0);this.hens.forEach((e,t)=>this.henMesh.setMatrixAt(t,dx.compose(mx.set(e.x,e.y,e.z),hx.setFromEuler(_x.set(e.fear>0?-.2:e.peck?Math.max(0,Math.sin(this.t*7+t*2))*.9:0,e.yaw,e.fear>0?Math.sin(this.t*34+t)*.3:0)),gx.setScalar(.78)))),this.henMesh.count=this.hens.length,this.henMesh.instanceMatrix.needsUpdate=!0}},Sx=bx(ux),Cx=bx(2304058),wx=new z,Tx=new z,Ex=new z,e5=new z,t5=new z,n5=new er,r5={x:new z(1,0,0),y:new z(0,1,0),z:new z(0,0,1)},i5=.34,a5=(e,t)=>e.getAttribute(t).array,o5=(e,t)=>{let n=new es;for(let r of Object.keys(e.attributes)){let i=e.getAttribute(r),a=new fo(i.array.slice(),i.itemSize);t.includes(r)&&a.setUsage(cn),n.setAttribute(r,a)}return n},s5=class{base;def;onDrop;onGlass;body;sign;zone={f:0,b:0,l:0,r:0,t:0};parts;dent;gun=0;gunAt=new z;touched=!1;frac=1;constructor(e,t,n,r){this.base=e,this.def=t,this.onDrop=n,this.onGlass=r,this.body=o5(e.body,[`position`,`normal`,`tint`,`layer`]),this.sign=e.sign?o5(e.sign,[`position`]):null,this.dent=new Float32Array(a5(e.body,`position`).length),this.parts=e.parts.map(e=>({r:e,stage:0,ang:0,vel:0,t:0,shown:0}))}dispose(){for(let e of[this.body,this.sign])e?.dispose()}reset(){if(this.touched){for(let e of[`position`,`normal`,`tint`,`layer`])this.copy(this.body,this.base.body,e);this.sign&&this.copy(this.sign,this.base.sign,`position`),this.dent.fill(0)}this.zone={f:0,b:0,l:0,r:0,t:0};for(let e of this.parts)e.stage=0,e.ang=e.vel=e.shown=0;this.gun=0,this.frac=1,this.touched=!1}copy(e,t,n){a5(e,n).set(a5(t,n)),e.getAttribute(n).needsUpdate=!0}hit(e,t,n,r){let i=this.def,a=i.scale;this.frac=Math.min(this.frac,n),wx.copy(e).divideScalar(a);let o=i.hw/a,s=i.hh/a,c=i.hl/a,l=Math.min(o/Math.max(Math.abs(wx.x),.001),s/Math.max(Math.abs(wx.y),.001),c/Math.max(Math.abs(wx.z),.001));wx.multiplyScalar(l);let u=Math.abs(wx.x)/o,d=Math.abs(wx.y)/s,f=Math.abs(wx.z)/c,p=d>u&&d>f&&wx.y>0?`t`:f>=u?wx.z>0?`f`:`b`:wx.x>0?`l`:`r`,m=e=>(r()-.5)*e*1.1;if(p===`f`||p===`b`?(wx.x=En.clamp(wx.x+m(o),-o,o),wx.y=En.clamp(wx.y*.3-s*.15+m(s),-s*.7,s*.5),wx.z=p===`f`?c:-c):p===`t`?(wx.x+=m(o),wx.z+=m(c),wx.y=s):(wx.z=En.clamp(wx.z+m(c*.8),-c,c),wx.y=En.clamp(wx.y*.3+m(s),-s*.6,s*.6),wx.x=p===`l`?o:-o),this.zone[p]+=t/i.hp,t<3.5){if(this.gun+=t,this.gunAt.copy(wx),this.gun<7){this.loosen(p,r);return}this.bend(this.gunAt,.42,.075,r),this.gun=0}else this.bend(wx,En.clamp(.5+t*.028,.5,1.5),En.clamp(.05+t*.0095,.06,.3),r);this.loosen(p,r)}bend(e,t,n,r){this.touched=!0;let i=this.body,a=this.base.body,o=a5(i,`position`),s=a5(a,`position`),c=a5(i,`normal`),l=a5(a,`normal`),u=a5(i,`tint`),d=a5(i,`layer`),f=this.dent;t5.copy(e).multiplyScalar(-1),t5.y*=.35,t5.normalize();let p=6+r()*5,m=7+r()*5,h=r()*6,g=t*t,_=0,v=0,y=0,b=0;for(let t=0;t<o.length;t+=9){let r=!1;for(let i=t;i<t+9;i+=3){let t=s[i]-e.x,a=s[i+1]-e.y,c=s[i+2]-e.z,l=t*t+a*a+c*c;if(l>g)continue;let d=(1-l/g)**1.5,_=.62+.38*Math.sin(s[i]*p+s[i+1]*5+h)*Math.sin(s[i+2]*m-s[i+1]*7),v=n*d*_,y=f[i]+t5.x*v+Math.sin(s[i+2]*11+h)*v*.22,b=f[i+1]+t5.y*v+Math.sin(s[i]*9+h)*v*.22,x=f[i+2]+t5.z*v+Math.sin(s[i+1]*12+h)*v*.22,S=Math.hypot(y,b,x);S>i5&&(y*=i5/S,b*=i5/S,x*=i5/S),f[i]=y,f[i+1]=b,f[i+2]=x,o[i]=s[i]+y,o[i+1]=s[i+1]+b,o[i+2]=s[i+2]+x;let C=Math.min(.55,d*n*3.2),w=(u[i]+u[i+1]+u[i+2])/3*.4+.17;for(let e=0;e<3;e++)u[i+e]+=(w-u[i+e])*C;r=!0}if(!r)continue;this.reface(o,s,c,l,t);let i=d[t/3];if(i===iy.glass||i===iy.cracked){let e=i===iy.glass&&n<.2?iy.cracked:iy.trim;for(let n=0;n<3;n++)d[t/3+n]=e;if(e===iy.trim){for(let e=0;e<9;e++)u[t+e]=.012;_+=o[t],v+=o[t+1],y+=o[t+2],b++}}else if((i===iy.lampW||i===iy.lampR)&&n>.07){for(let e=0;e<3;e++)d[t/3+e]=iy.trim;for(let e=0;e<9;e++)u[t+e]*=.12}}b&&this.onGlass(Tx.set(_/b,v/b,y/b),Math.min(16,4+b));for(let e of[`position`,`normal`,`tint`,`layer`])i.getAttribute(e).needsUpdate=!0;if(this.sign){let t=a5(this.sign,`position`),r=a5(this.base.sign,`position`);for(let i=0;i<t.length;i+=3){let a=(r[i]-e.x)**2+(r[i+1]-e.y)**2+(r[i+2]-e.z)**2;if(a>g)continue;let o=n*(1-a/g)**1.5*.62;t[i]+=t5.x*o,t[i+1]+=t5.y*o,t[i+2]+=t5.z*o}this.sign.getAttribute(`position`).needsUpdate=!0}for(let e of this.parts)e.stage===1&&(e.shown=NaN)}reface(e,t,n,r,i){if(c5(t,i,Ex),c5(e,i,e5),!(e5.lengthSq()<1e-14||Ex.lengthSq()<1e-14)){n5.setFromUnitVectors(Ex.normalize(),e5.normalize());for(let e=i;e<i+9;e+=3)Tx.set(r[e],r[e+1],r[e+2]).applyQuaternion(n5),n[e]=Tx.x,n[e+1]=Tx.y,n[e+2]=Tx.z}}loosen(e,t){let n=0;for(let r of this.parts){if(r.r.zone!==e)continue;let i=.1+n++*.1;r.stage===0&&this.zone[e]>i&&(r.stage=1,r.vel=(r.r.droop>0?1:-1)*3,r.t=2.5+t()*7),r.stage===1&&this.zone[e]>i+.13&&this.drop(r)}if(this.frac<.55&&t()<.3){let e=this.parts[t()*this.parts.length|0];e?.stage===0&&(e.stage=1,e.t=2+t()*6)}}drop(e){if(e.stage===2)return;e.stage=2,this.touched=!0;let t=e.r,n=this.slice(t);n&&this.onDrop(n),a5(this.body,`position`).fill(0,t.v0*3,t.v1*3),this.body.getAttribute(`position`).needsUpdate=!0,this.sign&&t.s1>t.s0&&(a5(this.sign,`position`).fill(0,t.s0*3,t.s1*3),this.sign.getAttribute(`position`).needsUpdate=!0)}slice(e){if(e.v1<=e.v0)return null;let t=(e,t,n)=>{let r=new es;for(let i of Object.keys(e.attributes)){let a=e.getAttribute(i);r.setAttribute(i,new fo(a.array.slice(t*a.itemSize,n*a.itemSize),a.itemSize))}return r},n=t(this.body,e.v0,e.v1);n.computeBoundingBox();let r=n.boundingBox.getCenter(new z),i=n.boundingBox.getSize(new z).multiplyScalar(.5);n.translate(-r.x,-r.y,-r.z);let a=null;return this.sign&&e.s1>e.s0&&(a=t(this.sign,e.s0,e.s1)).translate(-r.x,-r.y,-r.z),{part:e,body:n,sign:a,center:r,half:i}}update(e,t,n,r){for(let i of this.parts){if(i.stage!==1)continue;if(i.t-=e*(n>10?1.6:n>3?.7:.15),i.t<=0){this.drop(i);continue}let a=i.r.droop;i.vel+=((a-i.ang)*70-i.vel*5+t*9*Math.sign(a||1))*e,i.ang+=i.vel*e;let o=Math.abs(a)*1.35;Math.abs(i.ang)>o&&(i.ang=Math.sign(i.ang)*o,i.vel*=-.3),Math.sign(i.ang)===-Math.sign(a)&&(i.ang=0,i.vel=Math.abs(i.vel)*Math.sign(a)*.4),Math.abs(i.ang-i.shown)<.012||(i.shown=i.ang,this.swing(i.r,i.ang),i.r.axis===`z`&&(i.r.zone===`f`||i.r.zone===`b`)&&n>6&&(t5.set(-i.r.hinge[0],i.r.hinge[1]-.25,i.r.hinge[2]).multiplyScalar(this.def.scale),r(t5)))}}swing(e,t){this.touched=!0,n5.setFromAxisAngle(r5[e.axis],t);let n=(t,n,r,i,a)=>{let o=a5(t,`position`),s=a5(n,`position`),c=a5(t,`normal`),l=a5(n,`normal`);for(let t=r*3;t<i*3;t+=3)Tx.set(s[t]+(a?.[t]??0)-e.hinge[0],s[t+1]+(a?.[t+1]??0)-e.hinge[1],s[t+2]+(a?.[t+2]??0)-e.hinge[2]).applyQuaternion(n5),o[t]=Tx.x+e.hinge[0],o[t+1]=Tx.y+e.hinge[1],o[t+2]=Tx.z+e.hinge[2],a&&(Tx.set(l[t],l[t+1],l[t+2]).applyQuaternion(n5),c[t]=Tx.x,c[t+1]=Tx.y,c[t+2]=Tx.z);t.getAttribute(`position`).needsUpdate=!0,a&&(t.getAttribute(`normal`).needsUpdate=!0)};n(this.body,this.base.body,e.v0,e.v1,this.dent),this.sign&&e.s1>e.s0&&n(this.sign,this.base.sign,e.s0,e.s1,null)}repair(e){if(e>.9){this.reset();return}this.frac=e;for(let e of Object.keys(this.zone))this.zone[e]*=.45;for(let e of this.parts)e.stage===1&&(e.stage=0,e.ang=e.vel=e.shown=0);this.touched=!0;let t=this.body,n=this.base.body,r=a5(t,`position`),i=a5(n,`position`),a=a5(t,`normal`),o=a5(n,`normal`),s=a5(t,`tint`),c=a5(n,`tint`),l=this.parts.filter(e=>e.stage===2).map(e=>[e.r.v0*3,e.r.v1*3]);for(let e=0;e<r.length;e+=9)if(!l.some(([t,n])=>e>=t&&e<n)){for(let t=e;t<e+9;t++)this.dent[t]*=.4,r[t]=i[t]+this.dent[t],s[t]+=(c[t]-s[t])*.5;this.reface(r,i,a,o,e)}for(let e of[`position`,`normal`,`tint`])t.getAttribute(e).needsUpdate=!0}wreck(e){for(let t=0;t<4;t++)t5.set(e()-.5,e()*.6,e()-.5),wx.set(t5.x*2*this.def.hw,t5.y*this.def.hh,t5.z*2*this.def.hl).divideScalar(this.def.scale),this.bend(wx.clone(),1.5,.26,e);for(let t of this.parts)(t.stage===1||t.stage===0&&e()<.72)&&this.drop(t)}};function c5(e,t,n){let r=e[t+3]-e[t],i=e[t+4]-e[t+1],a=e[t+5]-e[t+2],o=e[t+6]-e[t],s=e[t+7]-e[t+1],c=e[t+8]-e[t+2];n.set(i*c-a*s,a*o-r*c,r*s-i*o)}var l5=new z,u5=new z,d5=new z,f5=new er,p5=new V,m5=new z,h5=new o,g5=28,_5=56,v5=class{arena;group=new Si;list=[];wheels;cap=14;balls=[];ballMesh;constructor(e,t,n){this.arena=e,this.wheels=new sc(t,n,g5),this.wheels.frustumCulled=!1,this.wheels.layers.set(s8.dynamic),this.wheels.count=0,this.group.add(this.wheels);let r=new t2;r.ball(0,0,0,1,0xffffff,{seg:8,tex:`paint`}),r.cyl(0,1,0,.1,.06,.3,4,3820058),this.ballMesh=new sc(r.geometry(),n,_5),this.ballMesh.setColorAt(0,new H(1,1,1)),this.ballMesh.frustumCulled=!1,this.ballMesh.layers.set(s8.dynamic),this.ballMesh.count=0,this.group.add(this.ballMesh)}ball(e,t,n,r,i,a,o,s){this.balls.length>=_5&&this.balls.shift(),this.balls.push({p:new z(e,t,n),v:new z(r,i,a),r:o,age:0,life:9+Math.random()*5,spin:Math.random()*6,c:new H().setHex(s,tn)})}rollBalls(e,t,n){let r=0;for(let i of this.balls){if(i.age+=e,e>0&&i.age<i.life){i.v.y-=G.gravity*e,i.p.addScaledVector(i.v,e);let r=this.arena.ground(i.p.x,i.p.z,i.p.y+.4)+i.r,a=this.arena.gn;if(i.p.y<r){i.p.y=r,i.v.y<0&&(i.v.y=i.v.y<-1.6?-i.v.y*.42:0),i.v.x+=a.x*9*e,i.v.z+=a.z*9*e;let t=Math.exp(-.75*e);i.v.x*=t,i.v.z*=t}i.spin+=Math.hypot(i.v.x,i.v.z)*e/i.r;for(let e of t){if(!e.active||!e.alive)continue;let t=n[e.id].p,r=Math.hypot(e.v.x,e.v.z);r<2||Math.hypot(i.p.x-t.x,i.p.z-t.z)>e.def.hw+.5||Math.abs(i.p.y-t.y)>e.def.ride+.6||i.v.set(e.v.x*1.1+(i.p.x-t.x)*3,2+r*.15,e.v.z*1.1+(i.p.z-t.z)*3)}}let a=i.r*Math.max(0,Math.min(1,(i.life+.5-i.age)*2));f5.setFromAxisAngle(l5.set(i.v.z,0,-i.v.x).lengthSq()>1e-4?l5.normalize():l5.set(1,0,0),i.spin),this.ballMesh.setMatrixAt(r,p5.compose(i.p,f5,m5.set(a,a,a))),this.ballMesh.setColorAt(r++,i.c)}this.balls=this.balls.filter(e=>e.age<e.life+.5),this.ballMesh.count=r,r&&(this.ballMesh.instanceMatrix.needsUpdate=!0,this.ballMesh.instanceColor.needsUpdate=!0)}get count(){return this.list.length}add(e){let t={onTick:null,onEnd:()=>void 0,street:!1,...e,age:0,rest:0},n=this.list.filter(e=>e.wheel!==null==(t.wheel!==null)&&e.street===t.street&&e.heavy<.5);return t.heavy<.5&&n.length>=(t.wheel?27:t.street?Math.round(this.cap*1.3):this.cap)&&this.end(n[0]),this.list.push(t),t.wheel||this.group.add(t.obj),t}end(e){let t=this.list.indexOf(e);t>=0&&this.list.splice(t,1),this.group.remove(e.obj),e.onEnd()}clear(){for(let e of[...this.list])this.end(e);this.wheels.count=this.ballMesh.count=0,this.balls=[]}update(e,t,n){let r=0;this.rollBalls(e,t,n);for(let i of[...this.list])i.age+=e,i.age>i.life+1.4?this.end(i):(Math.max(0,i.age-i.life)/1.4>0?i.p.y-=e*(i.half.y*2+.3):e>0&&(this.kick(i,t,n),i.rest<.5&&this.step(i,Math.min(e,.034))),i.onTick?.(i,e),i.wheel?r<g5&&this.wheels.setMatrixAt(r++,p5.compose(i.p,i.q,m5.copy(i.wheel))):(i.obj.position.copy(i.p),i.obj.quaternion.copy(i.q),i.obj.scale.setScalar(i.scale)));this.wheels.count=r,this.wheels.instanceMatrix.needsUpdate=!0}step(e,t){e.v.y-=G.gravity*t,e.p.addScaledVector(e.v,t);let n=e.w.length();n>1e-4&&(f5.setFromAxisAngle(l5.copy(e.w).divideScalar(n),n*t),e.q.premultiply(f5).normalize());let r=e.half,i=(r.x*r.x+r.y*r.y+r.z*r.z)*.42+.02,a=0;for(let t=0;t<8;t++){u5.set(t&1?r.x:-r.x,t&2?r.y:-r.y,t&4?r.z:-r.z).applyQuaternion(e.q);let n=this.arena.ground(e.p.x+u5.x,e.p.z+u5.z,e.p.y+u5.y+.5)-(e.p.y+u5.y);if(!(n<=0)&&(a++,e.p.y+=Math.min(n,.3)*.5,l5.crossVectors(e.w,u5).add(e.v),l5.y<0)){let t=u5.x*u5.x+u5.z*u5.z,n=-(l5.y<-3?1.32:1)*l5.y/(1+t/i);e.v.y+=n,d5.set(-l5.x,0,-l5.z).multiplyScalar(.16),e.v.add(d5),e.w.x+=(-u5.z*n+u5.y*d5.z)/i,e.w.z+=(u5.x*n-u5.y*d5.x)/i,e.w.y+=(u5.z*d5.x-u5.x*d5.z)/i}}if(a){let n=Math.exp(-(a>2?3:1.2)*t);e.w.multiplyScalar(n),e.v.x*=n,e.v.z*=n}let o=e.w.length();o>16&&e.w.multiplyScalar(16/o),e.rest=a>2&&e.v.lengthSq()<.12&&e.w.lengthSq()<.16?e.rest+t:0}kick(e,t,n){for(let r of t){if(!r.active||!r.alive)continue;let t=Math.hypot(r.v.x,r.v.z);if(t<2.5)continue;let i=n[r.id].p,a=r.def,o=Math.max(e.half.x,e.half.z)*.7;if(h5.set(e.p.x-i.x,e.p.y-i.y,e.p.z-i.z),h5.len()>a.hl+o+1.5||(n[r.id].q.invRot(h5,h5),Math.abs(h5.x)>a.hw+o||Math.abs(h5.z)>a.hl+o||Math.abs(h5.y)>a.hh+e.half.y+.4))continue;let s=1-e.heavy*.45,c=1.5+t*.16;e.v.x*r.v.x+e.v.z*r.v.z>t*t*.8||(e.v.set(r.v.x*1.12*s+(e.p.x-i.x)*1.2,c*s,r.v.z*1.12*s+(e.p.z-i.z)*1.2),e.w.set((Math.random()-.5)*9*s,(Math.random()-.5)*9*s,(Math.random()-.5)*9*s),e.rest=0)}}},y5=new Map,b5=[1.6,1,.7];function x5(e,t,n){let r=`${e}-${t}-${n}`,i=y5.get(r);if(!i){let a=function(e,t,n){let r=uv[e],i=new t2,a=v8[e][t%v8[e].length];return i.push(0,-r.ride,0),e===0?function(e,t,n){e.hull([[-2.05,.34,.88],[1.98,.34,.88],[2.13,.56,.8536],[2.09,.88,.836],[1.34,1.06,.836],[.66,1.66,.88*.83],[.44,1.75,.88*.81],[-1.72,1.77,.88*.81],[-1.98,1.68,.88*.83],[-2.12,1.08,.8536]],n,{colors:[Q,null,null,null,null,null,null,null,null,null].map((e,t)=>t?n:e)}),r6(e,[-.792,1.1,1.315],[.792,1.1,1.315],[.88*.8,1.64,.7],[-.88*.8,1.64,.7]),r6(e,[.7568,1.14,-2.125],[-.7568,1.14,-2.125],[-.88*.76,1.62,-2.01],[.88*.76,1.62,-2.01]),i6(e,.8668,.748,.28,1.2,1.1,1.62,.5),i6(e,.8668,.748,-.78,.2,1.1,1.64),i6(e,.8668,.748,-1.78,-.86,1.1,1.64),a6(e,.89,-2,1.98,.42,.5,Q);for(let t of[-1,1])c6(e,t>0?`pintu kiri`:`pintu kanan`,t,.87,.22,1.2,.5,1.04,n);l6(e,.74,1.08,1.36,.9,2.08,n),e.part(`bumper depan`,`f`,[.84,.46,2.1],`z`,-.3,()=>{e.box(0,.46,2.12,1.76,.22,.14,n,{tex:`paint`}),e.sign(`plate`,0,.5,2.2,.42,.15)}),e.part(`bumper belakang`,`b`,[-.84,.46,-2.1],`z`,.3,()=>{e.box(0,.46,-2.12,1.76,.22,.14,n,{tex:`paint`}),e.sign(`plate`,0,.5,-2.2,.42,.15,Math.PI)}),e.box(0,.72,2.12,.8,.13,.05,Q),e.box(0,.72,2.15,.76,.03,.03,t6),o6(e,.66,.76,2.09,.26,.17,!0),o6(e,.76,.98,-2.1,.14,.34,!1);for(let t of[-1,1])e.box(.98*t,1.14,1.02,.16,.12,.1,n,{tex:`paint`}),e.box(.62*t,1.8,-.7,.04,.05,1.7,Q);s6(e,t,.88)}(i,r,a):e===1?function(e,t,n){e.hull([[-2.12,.32,.87],[2.08,.32,.87],[2.24,.52,.8439],[2.2,.8,.8265],[1.18,.97,.8265],[.5,1.44,.7047],[.28,1.51,.6873],[-.85,1.5,.6873],[-1.05,1.44,.7047],[-1.58,1,.8178],[-2.2,.94,.8178],[-2.24,.6,.8439]],n,{}),r6(e,[-.783,1,1.15],[.783,1,1.15],[.6786,1.43,.54],[-.6786,1.43,.54]),r6(e,[.7656,1.03,-1.565],[-.7656,1.03,-1.565],[-.6699,1.43,-1.09],[.6699,1.43,-1.09]),i6(e,.84825,.87*.835,.02,1.04,1.01,1.42,.52),i6(e,.84825,.87*.835,-1.25,-.06,1.01,1.42),a6(e,.88,-2.1,2.05,.56,.66,0xffc914);for(let t of[-1,1])c6(e,t>0?`pintu kiri`:`pintu kanan`,t,.86,0,1.02,.46,.96,n);l6(e,.74,.98,1.2,.83,2.18,n),e.part(`lampu taksi`,`t`,[.2,1.52,-.2],`z`,-.5,()=>{e.box(0,1.6,-.25,.62,.19,.2,0xfff3c4,{ao:1}),e.sign(`taksi`,0,1.6,-.145,.5,.18),e.sign(`taksi`,0,1.6,-.355,.5,.18,Math.PI)}),e.part(`bumper depan`,`f`,[.84,.42,2.2],`z`,-.3,()=>{e.box(0,.42,2.22,1.74,.2,.14,Q),e.sign(`plate`,0,.44,2.3,.42,.15)}),e.part(`bumper belakang`,`b`,[-.84,.42,-2.2],`z`,.3,()=>{e.box(0,.42,-2.22,1.74,.2,.14,Q),e.sign(`plate`,0,.44,-2.3,.42,.15,Math.PI)}),e.box(0,.66,2.24,.84,.14,.05,t6),o6(e,.66,.68,2.21,.28,.17,!0),o6(e,.66,.8,-2.22,.3,.14,!1),s6(e,t,.87)}(i,r,a):e===2?y8(i,a):e===3?function(e,t,n,r){e.box(0,.58,-.2,.8,.2,5,2368554),e.hull([[1.12,.46,.98],[2.6,.46,.98],[2.74,.74,.98],[2.7,1.28,.98],[2.36,2.02,.882],[2.18,2.1,.98*.88],[1.16,2.1,.98*.88],[1.12,1.3,.98]],n,{}),r6(e,[-.98*.94,1.34,2.69],[.98*.94,1.34,2.69],[.8428,1.98,2.4],[-.8428,1.98,2.4]),i6(e,.98,.8918,1.42,2.52,1.32,1.94,.24);for(let t of[-1,1])c6(e,t>0?`pintu kiri`:`pintu kanan`,t,.98,1.38,2.4,.54,1.26,n);e.part(`bumper depan`,`f`,[.9,.5,2.74],`z`,-.3,()=>{e.box(0,.5,2.76,2,.26,.16,Q),e.sign(`plate`,0,.5,2.85,.44,.16)}),e.box(0,.94,2.75,1.1,.24,.05,Q),o6(e,.8,.92,2.74,.24,.2,!0);for(let t of[-1,1])e.box(1.13*t,1.56,2.46,.08,.34,.2,Q);e.box(0,.8,-1,1.96,.12,3.5,6975094,{tex:`metal`}),e.box(0,1.66,-1,1.84,1.64,3.38,3816002,{ao:1});let i=r&1?0xf6efe0:0xe6e8ea;for(let t of[-1,1])e.part(t>0?`dinding kiri`:`dinding kanan`,t>0?`l`:`r`,[+t,.84,-1],`z`,t*-1.2,()=>{e.box(.97*t,1.68,-1,.07,1.7,3.46,i,{tex:`paint`});for(let n=0;n<8;n++)e.box(1.01*t,1.68,-2.6+n*.457,.03,1.62,.05,0xc9ccd2,{ao:1});e.sign(`box${r&1}`,1.032*t,1.76,-1,3.1,.86,t*Math.PI/2)});e.part(`atap muatan`,`t`,[0,2.5,.7],`x`,-.3,()=>e.box(0,2.53,-1,2.02,.07,3.5,i,{tex:`paint`})),e.part(`pintu belakang`,`b`,[.94,1.66,-2.75],`y`,1.3,()=>{e.box(0,1.66,-2.75,1.96,1.7,.07,i,{tex:`paint`}),e.box(.06,1.6,-2.8,.05,1.3,.04,t6),e.sign(`plate`,-.5,.96,-2.795,.44,.16,Math.PI)}),e.box(0,1.66,.73,1.96,1.7,.05,i,{tex:`paint`}),e.box(0,.6,-2.7,1.9,.18,.1,Q),o6(e,.84,.74,-2.72,.16,.14,!1);for(let n of[-1,1])e.box(.9*n,.84,t.wheelB,.3,.08,1.05,Q);s6(e,{...t,wheelB:t.wheelF},.98)}(i,r,a,t):function(e,t,n){let r=1.08;e.box(0,.64,-.3,.86,.22,6.2,2368554),e.hull([[1.7,.52,r],[3.2,.52,r],[3.34,.84,r],[3.3,1.5,r],[3,2.32,r*.92],[2.8,2.42,r*.9],[1.74,2.42,r*.9],[1.7,1.5,r]],n,{}),r6(e,[-1.0152,1.56,3.295],[r*.94,1.56,3.295],[r*.87,2.26,3.04],[-1.08*.87,2.26,3.04]),i6(e,r,r*.93,2.05,3.12,1.54,2.24,.22),a6(e,1.092,1.72,3.28,1.18,1.32,0xd7263d);for(let t of[-1,1])c6(e,t>0?`pintu kiri`:`pintu kanan`,t,r,2,2.98,.6,1.5,n);e.part(`bumper depan`,`f`,[1,.56,3.36],`z`,-.28,()=>{e.box(0,.56,3.38,2.2,.3,.18,0xd7263d),e.sign(`plate`,0,.56,3.48,.44,.16)}),e.box(0,1.06,3.34,1.3,.36,.05,Q),o6(e,.88,1.02,3.34,.24,.24,!0),e.cyl(0,1.72,-.95,.86,.86,4.5,14,0xd4d9df,{axis:`z`,tex:`paint`});for(let t of[1.3,-3.2])e.ball(0,1.72,t,.8471,0xd4d9df,{tex:`paint`,seg:14,sy:1});for(let t of[.9,-.95,-2.8])e.cyl(0,1.72,t,.885,.885,.12,14,0xd7263d,{axis:`z`,caps:!1});for(let t of[-1,1])e.sign(`tangki`,.89*t,1.76,-.95,3.1,.66,t*Math.PI/2),e.box(.72*t,.94,-.95,.24,.3,4.2,3882822);for(let t of[.3,-1,-2.3])e.cyl(0,2.62,t,.24,.24,.14,9,9080984,{tex:`metal`});e.part(`tangga`,`b`,[.36,2.3,-3.42],`x`,-.4,()=>{for(let t of[-1,1])e.cyl(.36+.14*t,1.5,-3.86,.02,.02,1.6,5,t6);for(let t=0;t<5;t++)e.box(.36,.85+t*.32,-3.86,.28,.03,.03,t6)}),e.box(0,.68,-3.3,2,.22,.12,0xd7263d),e.sign(`plate`,0,.9,-3.38,.44,.16,Math.PI),o6(e,.9,.9,-3.34,.18,.16,!1);for(let n of[-1,1])e.box(.94*n,.98,t.wheelB,.36,.08,1.3,Q)}(i,r,a),e!==2&&p6(i,r),i.pop(),i.tessellate(n),i}(e,t,b5[n]);(i={body:a.geometry(),sign:a.signGeometry(),parts:a.parts}).body.computeBoundingSphere(),i.sign?.computeBoundingSphere(),y5.set(r,i)}return i}var S5=new z,C5=new er,w5=new z,T5=new V,E5=new z(1,1,1),e7=new z(1,0,0),t7=new z(0,1,0),n7=new o,r7=new o,i7=()=>i4(`vehicle`,{uFlash:{value:new z},uHurt:{value:0},uBrake:{value:0},uShade:{value:1}}),a7=class{junk;fx;group=new Si;bodies=Array.from({length:10},()=>null);wheels;intact=i7();burnt=i7();tier=2;warm=uv.flatMap((e,t)=>[0,1,2,3].map(e=>[t,e]));onEject=()=>void 0;constructor(e,t){this.junk=e,this.fx=t,this.wheels=new sc(_6().geometry(),o8.solid,40),this.wheels.frustumCulled=!1,this.wheels.layers.set(s8.dynamic),this.wheels.count=0,this.group.add(this.wheels),this.burnt.uniforms.uHurt.value=.95}warmUp(){let e=this.warm.pop();return e&&x5(e[0],e[1],this.tier),!!e}make(e){let t=(e.id+e.life)%4,n=x5(e.kind,t,this.tier),r=new Si,i=new Cs(n.body,this.intact);i.layers.set(s8.dynamic),r.add(i);let a=null;n.sign&&((a=new Cs(n.sign,o8.sign)).layers.set(s8.dynamic),r.add(a)),this.group.add(r);let o={key:`${e.kind}`,life:e.life,kind:e.kind,group:r,body:i,sign:a,geo:n,dmg:null,mat:this.intact,own:!1,spin:0,hurt:0,flash:0};return this.bodies[e.id]=o,o}free(e){e.group.removeFromParent(),e.dmg?.dispose(),e.own&&o4(e.mat)}clear(){this.bodies.forEach((e,t)=>{e&&this.free(e),this.bodies[t]=null}),this.wheels.count=0}vel=new z;fire=!1;loosen(e,t){let n=e.group,r=new Si,i=new Cs(t.body,this.fire?this.burnt:this.intact),a=e=>(Math.random()-.5)*e,o=+!!this.fire,s=this.vel;if(i.frustumCulled=!1,i.layers.set(s8.dynamic),r.add(i),t.sign){let e=new Cs(t.sign,o8.sign);e.frustumCulled=!1,e.layers.set(s8.dynamic),r.add(e)}let c=t.center.clone().setY(0).normalize().applyQuaternion(n.quaternion),l=t.center.clone().applyQuaternion(n.quaternion).add(n.position);this.junk.add({obj:r,wheel:null,p:l,q:n.quaternion.clone(),half:t.half.clone().max(c7),scale:1,heavy:.1,life:8+Math.random()*4,v:new z(s.x*.75+c.x*(2.5+o*5)+a(2),s.y+3+o*5+Math.random()*3,s.z*.75+c.z*(2.5+o*5)+a(2)),w:new z(a(12),a(8),a(12)),onEnd:()=>{t.body.dispose(),t.sign?.dispose()}})}damaged(e){if(e.dmg)return e.dmg;let t=uv[e.kind],n=new s5(e.geo,t,t=>this.loosen(e,t),(t,n)=>{t.applyQuaternion(e.group.quaternion).add(e.group.position),this.fx.shards(t.x,t.y,t.z,n,this.vel.x,this.vel.z)});return e.dmg=n,e.mat=i7(),e.own=!0,e.body.geometry=n.body,e.body.material=e.mat,e.body.frustumCulled=!1,e.sign&&n.sign&&(e.sign.geometry=n.sign,e.sign.frustumCulled=!1),n}onEvent(e,t,n){let r=this.bodies[e.a];if(!r||e.b===sv.horn)return;let i=uv[r.kind],a=t[e.a]?.q,o=n[e.a]?.v.v;if(!a)return;if(e.b===sv.hit){let t=this.damaged(r);a.invRot(n7.set(e.x2-e.x,e.y2-e.y,e.z2-e.z),r7),r7.len()<.05&&r7.set(0,0,1),this.vel.set(o?.x??0,0,o?.z??0),r.hurt=Math.min(1,r.hurt+e.v/i.hp),r.flash=Math.min(1,.35+e.v/12),t.hit(S5.set(r7.x,r7.y,r7.z),Math.max(e.v,3),Math.max(0,1-r.hurt),Math.random);return}let s=r.group,c=e=>(Math.random()-.5)*e,l=r.kind===cv.motor;if(this.bodies[e.a]=null,this.onEject(s.position.x,s.position.y,s.position.z,e.x2,e.z2,r.kind),this.vel.set(e.x2,e.y2,e.z2),!l){let e=this.damaged(r);this.fire=!0,e.wreck(Math.random),this.fire=!1,r.mat.uniforms.uFlash.value.set(0,0,0),r.mat.uniforms.uHurt.value=1}for(let t=0;t<4;t++){let n=t<2;if(l&&t&1)continue;let r=new z(l?0:(t&1?1:-1)*u6(i),i.wheelR-i.ride,n?i.wheelF:i.wheelB);if(l){let e=new Cs(this.wheels.geometry,o8.solid);e.position.copy(r),e.scale.set(.1,i.wheelR,i.wheelR),e.layers.set(s8.dynamic),e.frustumCulled=!1,s.add(e);continue}let a=r.applyQuaternion(s.quaternion).clone().setY(0).normalize();this.junk.add({obj:s,wheel:new z(.16+i.wheelR*.3,i.wheelR,i.wheelR),p:r.add(s.position),q:s.quaternion.clone(),half:new z(i.wheelR*.3,i.wheelR*.72,i.wheelR*.72),scale:1,heavy:.15,life:6+Math.random()*4,v:new z(e.x2*.6+a.x*6+c(3),4+Math.random()*5,e.z2*.6+a.z*6+c(3)),w:new z(c(20),c(12),c(20))})}r.body.frustumCulled=!1,r.sign&&(r.sign.frustumCulled=!1);let u=Math.sqrt(i.hw*i.hl),d=Math.hypot(e.x2,e.z2);this.junk.add({obj:s,wheel:null,p:s.position.clone(),q:s.quaternion.clone(),half:new z(i.hw*.96,i.hh*.9,i.hl*.96),scale:1,heavy:l?.45:.8,life:l?7:8,street:l,v:new z(e.x2*(l?.95:.5)+c(3),l?3+d*.12:6.5+Math.random()*2,e.z2*(l?.95:.5)+c(3)),w:new z(c(l?9:5),c(l?12:3),c(l?9:6)),onTick:l?void 0:(e,t)=>this.fx.burn(e.p.x,e.p.y+i.hh*.3,e.p.z,u,Math.max(0,1-e.age/(e.life+1)),t),onEnd:()=>this.free(r)})}update(e,t,n,r,i){let a=0;for(let o of e.traffic.list){let e=this.bodies[o.id];if(!o.on){e&&(this.free(e),this.bodies[o.id]=null);continue}e&&(e.life!==o.life||e.kind!==o.kind)&&(this.free(e),e=null),e??=this.make(o);let{p:s,q:c}=t[o.id],l=uv[o.kind],u=e.group;u.position.set(s.x,s.y,s.z),u.quaternion.set(c.x,c.y,c.z,c.w),e.own&&(e.flash=Math.max(0,e.flash-n*7),e.mat.uniforms.uFlash.value.set(e.flash*1.5,e.flash*.8,e.flash*.4),e.mat.uniforms.uHurt.value=e.hurt*.3,e.mat.uniforms.uBrake.value=+(o.v.throttle<0),e.dmg.update(n,0,o.v.fwdSpeed,()=>void 0)),Math.hypot(s.x-r,s.z-i)>34&&this.fx.shadow(s.x,s.z,s.y-l.ride,(l.hw+l.hl)*1.9),e.spin=(e.spin+o.v.fwdSpeed*n/l.wheelR)%(Math.PI*2);let d=o.kind===cv.motor;T5.compose(u.position,u.quaternion,E5);for(let t=0;t<4;t++){if(d&&t&1)continue;let n=t<2,r=n?l.wheelF:l.wheelB,i=d?0:u6(l)*(t&1?1:-1);C5.identity(),n&&C5.setFromAxisAngle(t7,-o.v.steer*.45),C5.multiply(o7.setFromAxisAngle(e7,e.spin)),this.wheels.setMatrixAt(a++,s7.compose(S5.set(i,l.wheelR-l.ride,r),C5,w5.set(d?.1:.14+l.wheelR*.28,l.wheelR,l.wheelR)).premultiply(T5))}}this.wheels.count=a,this.wheels.instanceMatrix.needsUpdate=!0}},o7=new er,s7=new V,c7=new z(.06,.06,.06),l7=[.95,.62,.46],u7=(e,t,n,r)=>`${e}-${t}-${n.engine}${n.body}${n.gun}${n.jurus}-${r}`,d7=new Map;function f7(e,t,n,r,i){let a=d7.get(e);if(!a){let o=g6(t,n,r,l7[i]);a={body:o.geometry(),sign:o.signGeometry(),parts:o.parts},d7.set(e,a)}return a}var p7=new V,m7=new z,h7=new er,g7=new z(1,1,1),_7=new z(1,0,0),v7=new o,y7=new o,b7=36,x7={warung:3,stall:4,cart:2,motor:4,kursi:3,tong:3,jemuran:4},S7=class{arena;arenaView;fx;tier;group=new Si;bodies=Array.from({length:6},()=>null);wheels;projs;picks;t=0;junk;traffic;crowd;civPoses=[];civs=[];junkMat;burntMat;poses=[];secret=!1;constructor(e,t,n,r){this.arena=e,this.arenaView=t,this.fx=n,this.tier=r;let i=_6().geometry();this.wheels=new sc(i,o8.solid,24),this.junk=new v5(e,i,o8.solid),this.traffic=new a7(this.junk,n),this.traffic.tier=r,this.crowd=new xx(e,r),this.traffic.onEject=(e,t,n,r,i,a)=>this.crowd.eject(e,t,n,r,i,a),this.crowd.onPuff=(e,t,r,i)=>n.feathers(e,t,r,i),this.group.add(this.junk.group,this.traffic.group,this.crowd.group),this.junkMat=i4(`vehicle`,{uFlash:{value:new z},uHurt:{value:.12},uBrake:{value:0},uShade:{value:1}}),this.burntMat=i4(`vehicle`,{uFlash:{value:new z},uHurt:{value:.95},uBrake:{value:0},uShade:{value:1}}),this.projs=function(){let e=new t2;e.cyl(0,0,0,.13,.13,.8,6,0xd7263d,{axis:`z`,ao:1}),e.cyl(0,0,.55,.14,.01,.34,6,0xffc914,{axis:`z`,ao:1}),e.cyl(0,0,-.1,.14,.14,.12,6,0xffffff,{axis:`z`,ao:1}),e.cyl(.13,0,-.55,.025,.025,1.3,4,0xd6b45a,{axis:`z`,ao:1});let t=new t2;t.cyl(0,0,0,.15,.15,.7,7,2051742,{axis:`z`,ao:1}),t.cyl(0,0,.5,.16,.02,.36,7,0xffffff,{axis:`z`,ao:1});for(let e=0;e<4;e++)t.push(0,0,0,0,0,e*Math.PI/2).box(0,.24,-.3,.03,.26,.26,0xffc914,{ao:1,tz:.4});for(let e=0;e<4;e++)t.pop();let n=new t2;n.cyl(0,-.02,0,.3,.38,.2,9,5221946,{ao:.7}),n.cyl(0,.18,0,.38,.38,.22,9,6078531),n.cyl(0,.38,0,.38,.2,.18,9,7065936),n.cyl(0,.52,0,.07,.07,.14,6,0xd9b23a);for(let e of[-1,1])n.box(.18*e,.56,0,.05,.22,.24,5221946);n.box(0,.68,0,.42,.05,.26,5221946);let r=new t2;r.cyl(0,0,0,.55,.55,.34,11,E3,{axis:`x`,top:3421244,ao:1});for(let e of[-1,1])r.cyl(.17*e,0,0,.3,.3,.05,8,0xffc914,{axis:`x`,ao:1});for(let e=0;e<8;e++){let t=e/8*Math.PI*2;r.box(0,Math.cos(t)*.56,Math.sin(t)*.56,.38,.09,.09,0xd7263d,{ao:1})}let i=new t2;i.cyl(0,0,0,.42,.42,1.1,9,0xd7263d,{axis:`x`,tex:`metal`,scale:1,top:8000802,ao:1});for(let e of[-.3,.3])i.cyl(e,0,0,.45,.45,.07,9,0xffc914,{axis:`x`,ao:1});let a=new t2;a.ball(0,0,0,.42,0xa8a031,{seg:8,rough:.05,sy:1.15});for(let e=0;e<20;e++){let t=1-e/19*2,n=Math.sqrt(1-t*t),r=e*2.4;a.push(Math.sin(r)*n*.42,t*.48,Math.cos(r)*n*.42,r,Math.acos(t)),a.cyl(0,.07,0,.1,0,.2,4,0xc2b83c,{ao:1,caps:!1}),a.pop()}a.cyl(0,.56,0,.05,.06,.2,5,7031330);let o=new t2;o.cyl(0,0,0,.3,.3,.14,10,0xffc914,{axis:`z`,ao:1,tex:`chrome`});for(let e=0;e<8;e++){let t=e/8*Math.PI*2;o.push(Math.sin(t)*.33,Math.cos(t)*.33,0,0,0,-t).box(0,0,0,.13,.16,.14,0xffc914,{ao:1,tex:`chrome`,tx:.7}).pop()}o.cyl(0,0,0,.12,.12,.17,8,3882822,{axis:`z`,ao:1});let s=new t2;return f6(s,0,-.45,0,1.5,0),[e,t,n,r,i,a,new t2,o,s]}().map(e=>new sc(e.geometry(),o8.solid,b7)),this.picks=[`iRocket`,`iHoming`,`iMine`,`iRepair`,`iTurbo`].map((e,t)=>{let n=new t2,r=[0,0,1,0,1,1,0,1];for(let i=0;i<4;i++)n.push(0,0,0,i*Math.PI/2),n.quad([-.62,-.62,.62],[.62,-.62,.62],[.62,.62,.62],[-.62,.62,.62],v6[t],{tex:e,uv:r}),n.pop();n.quad([-.62,.62,.62],[.62,.62,.62],[.62,.62,-.62],[-.62,.62,-.62],v6[t],{tex:`crate`,uv:r}),n.quad([-.62,-.62,-.62],[.62,-.62,-.62],[.62,-.62,.62],[-.62,-.62,.62],v6[t],{tex:`crate`,uv:r});for(let e of[-.62,.62])for(let r of[-.62,.62])n.box(e,0,r,.1,1.302,.1,v6[t],{ao:1});return n}).map(t=>new sc(t.geometry(),o8.solid,e.pickups.length));for(let e of[this.wheels,...this.projs,...this.picks])e.frustumCulled=!1,e.layers.set(s8.dynamic),e.count=0,this.group.add(e)}warm=n0.flatMap((e,t)=>[[t,0],[t,1]]);warmUp(){if((this.warmTurn=!this.warmTurn)&&(this.traffic.warmUp()||this.warmPieces()))return;let e=this.warm.pop();e&&f7(u7(e[0],e[1],r0,this.tier),e[0],e[1],r0,this.tier)}body(e,t){let n=e.kit,r=u7(e.defIdx,t,n,this.tier),i=this.bodies[e.id];if(i?.key===r&&i.def===e.def)return i;i&&this.free(i);let a=f7(r,e.defIdx,t,n,this.tier),o=i4(`vehicle`,{uFlash:{value:new z},uHurt:{value:0},uBrake:{value:0},uShade:{value:1}}),s=new Si,c=new s5(a,e.def,e=>this.loosen(u,e),(t,n)=>{t.multiplyScalar(e.def.scale).applyQuaternion(s.quaternion).add(s.position),this.fx.shards(t.x,t.y,t.z,n,e.v.x,e.v.z)}),l=new Cs(c.body,o);if(l.frustumCulled=!1,l.layers.set(s8.dynamic),s.add(l),c.sign){let e=new Cs(c.sign,o8.sign);e.frustumCulled=!1,e.layers.set(s8.dynamic),s.add(e)}s.scale.setScalar(e.def.scale),this.group.add(s);let u={key:r,def:e.def,group:s,mat:o,dmg:c,flash:0,spin:0,hp:e.hp,alive:e.alive,steer:0};return this.bodies[e.id]=u,u}free(e){e.group.removeFromParent(),e.dmg.dispose(),o4(e.mat)}clear(){this.junk.clear(),this.traffic.clear(),this.crowd.clear(),this.bodies.forEach((e,t)=>{e&&this.free(e),this.bodies[t]=null})}burning=!1;loosen(e,t){let n=e.group,r=e.def.scale,i=this.burning?this.burntMat:this.junkMat,a=new Si,o=new Cs(t.body,i);if(o.frustumCulled=!1,o.layers.set(s8.dynamic),a.add(o),t.sign){let e=new Cs(t.sign,o8.sign);e.frustumCulled=!1,e.layers.set(s8.dynamic),a.add(e)}let s=t.center.clone().setY(0).normalize().applyQuaternion(n.quaternion),c=t.center.clone().multiplyScalar(r).applyQuaternion(n.quaternion).add(n.position),l=+!!this.burning,u=e=>(Math.random()-.5)*e,d=this.vel;this.junk.add({obj:a,wheel:null,p:c,q:n.quaternion.clone(),half:t.half.clone().max(w7).multiplyScalar(r),scale:r,heavy:.1,life:11+Math.random()*6,v:new z(d.x*.75+s.x*(2.5+l*5)+u(2),d.y+3+l*5+Math.random()*3,d.z*.75+s.z*(2.5+l*5)+u(2)),w:new z(u(12),u(8),u(12)),onEnd:()=>{t.body.dispose(),t.sign?.dispose()}}),this.fx.sparks(c.x,c.y,c.z,8,5,d.x*.4,1,d.z*.4)}vel=new z;wreck(e,t){let n=this.bodies[e];if(!n||!n.group.visible)return;let r=n.def,i=n.group,a=e=>(Math.random()-.5)*e;this.vel.set(t.x2,t.y2,t.z2),this.burning=!0,n.dmg.wreck(Math.random),this.burning=!1,n.mat.uniforms.uFlash.value.set(0,0,0),n.mat.uniforms.uHurt.value=1,n.mat.uniforms.uBrake.value=0;let o=h6[this.defOf(n)];for(let e=0;e<4;e++){let n=e<2,s=o===(n?`front`:`back`);if(s&&e&1)continue;let c=new z(s?0:(e&1?1:-1)*u6(r),r.wheelR-r.ride,n?r.wheelF:r.wheelB).applyQuaternion(i.quaternion),l=c.clone().setY(0).normalize();this.junk.add({obj:i,wheel:new z(.16+r.wheelR*.32,r.wheelR,r.wheelR),p:c.add(i.position),q:i.quaternion.clone(),half:new z(r.wheelR*.3,r.wheelR*.72,r.wheelR*.72),scale:1,heavy:.15,life:8+Math.random()*4,v:new z(t.x2*.6+l.x*7+a(3),5+Math.random()*6,t.z2*.6+l.z*7+a(3)),w:new z(a(20),a(12),a(20))})}this.bodies[e]=null;let s=Math.sqrt(r.hw*r.hl);this.junk.add({obj:i,wheel:null,p:i.position.clone(),q:i.quaternion.clone(),half:new z(r.hw*.96,r.hh*.9,r.hl*.96),scale:r.scale,heavy:.85,life:9,v:new z(t.x2*.45+a(3),7.5+Math.random()*2,t.z2*.45+a(3)),w:new z(a(5),a(3),a(6)),onTick:(e,t)=>this.fx.burn(e.p.x,e.p.y+r.hh*.3,e.p.z,s,Math.max(0,1-e.age/(e.life+1)),t),onEnd:()=>this.free(n)})}defOf(e){return Number(e.key.slice(0,e.key.indexOf(`-`)))}warmTurn=!1;bits=new Map;toWarm=null;bit(e,t){let n=`${e.kind}-${e.variant%(x7[e.kind]??1)}-${t}`,r=this.bits.get(n);if(!r){let i=new t2;tx(e)[t].make(i),r={body:i.geometry(),sign:i.signGeometry()},this.bits.set(n,r)}return r}warmPieces(){this.toWarm??=this.arena.props.map((e,t)=>t).filter(e=>tx(this.arena.props[e]).length>0);let e=this.toWarm.pop();return e!==void 0&&(tx(this.arena.props[e]).forEach((t,n)=>this.bit(this.arena.props[e],n)),!0)}shatter(e,t){let n=this.arena.props[e],r=tx(n),i=e=>(Math.random()-.5)*e,a=new er().setFromAxisAngle(new z(0,1,0),n.yaw),o=Math.hypot(t.x2,t.z2),s=r.length<3?1.05:.7;r.forEach((e,r)=>{let c=this.bit(n,r),l=new Si,u=new z(e.at[0],e.at[1],e.at[2]).applyQuaternion(a),d=new Cs(c.body,o8.solid);if(d.layers.set(s8.dynamic),l.add(d),c.sign){let e=new Cs(c.sign,o8.sign);e.layers.set(s8.dynamic),l.add(e)}let f=e.half[1]<.08&&e.half[0]>1.2;this.junk.add({obj:l,wheel:null,p:u.clone().add(new z(n.x,n.y,n.z)),q:a.clone(),half:new z(...e.half).max(w7),scale:1,heavy:.1,street:!0,life:7+Math.random()*5,v:new z(t.x2*s*(.6+Math.random()*.5)+u.x*1.4+i(3),2.5+o*.12+Math.random()*3+(f?1.2:0),t.z2*s*(.6+Math.random()*.5)+u.z*1.4+i(3)),w:new z(i(f?5:13),i(7),i(f?5:13))})});let c=n.kind===`stall`?[8,14,20][this.tier]:n.kind===`warung`?5:0,l=nx[n.variant%nx.length];for(let e=0;e<c;e++){let r=Math.random()*6.28,a=Math.random()*1.8;this.junk.ball(n.x+Math.sin(r)*a,n.y+1.3,n.z+Math.cos(r)*a*.5,t.x2*(.3+Math.random()*.7)+i(6),2+Math.random()*5,t.z2*(.3+Math.random()*.7)+i(6),.12+Math.random()*.1,l[e%3])}}onEvent(e,t=-1){if(this.crowd.onEvent(e,t),e.t===q.civ)this.traffic.onEvent(e,this.civPoses,this.civs);else if(e.t===q.hit){let t=this.bodies[e.a],n=this.poses[e.a]?.q;t&&n&&(t.flash=Math.max(t.flash,Math.min(1,.35+e.v/12)),n.invRot(v7.set(e.x2-e.x,e.y2-e.y,e.z2-e.z),y7),y7.len()<.05&&y7.set(0,0,1),this.vel.set(t.group.userData.vx??0,0,t.group.userData.vz??0),t.alive&&t.dmg.hit(m7.set(y7.x,y7.y,y7.z),e.v,Math.max(0,(t.hp-e.v)/t.def.hp),Math.random))}else if(e.t===q.kill)this.wreck(e.b,e);else if(e.t===q.smash){let t=e.a|e.b<<8;this.arenaView.setFallDir(t,Math.atan2(e.x2,e.z2)),this.arena.props[t]&&this.shatter(t,e)}}cx=0;cz=0;focus(e,t){this.cx=e,this.cz=t}update(e,t,n,r=e.traffic.list.map(e=>e.v),i=-1,a=-1){this.t+=n,this.poses=t,this.civPoses=r,this.civs=e.traffic.list,this.traffic.update(e,r,n,this.cx,this.cz),this.crowd.update(e,t,r,n,i);let o=Y.uCars.value;e.vehicles.forEach((e,n)=>{let r=t[n].p;e.active&&e.alive?o[n].set(r.x,r.y-e.def.ride,r.z,Math.hypot(e.v.x,e.v.z)):o[n].set(0,-99,0,-1)}),this.arenaView.sync(e.propAlive,n);let s=new Map,c=0;for(let r of e.vehicles){let i=s.get(r.defIdx)??0;if(r.active&&s.set(r.defIdx,i+1),!r.active){let e=this.bodies[r.id];e&&(e.group.visible=!1);continue}if(!r.alive){let e=this.bodies[r.id];e&&(e.group.visible=!1,e.alive=!1);continue}let o=this.body(r,i);o.alive?r.hp>o.hp+8&&o.dmg.repair(r.hp/r.def.hp):(o.dmg.reset(),o.alive=!0),o.hp=r.hp,o.group.userData.vx=r.v.x,o.group.userData.vz=r.v.z;let l=r.shieldT>0&&e.phase===1&&Math.sin(this.t*32)>.2;o.group.visible=!l&&r.id!==a;let{p:u,q:d}=t[r.id];o.group.position.set(u.x,u.y,u.z),o.group.quaternion.set(d.x,d.y,d.z,d.w),o.flash=Math.max(0,o.flash-n*7);let f=o.mat.uniforms;f.uHurt.value=Math.max(0,.36-r.hp/r.def.hp*.44),f.uFlash.value.set(o.flash*1.5,o.flash*.8,o.flash*.4),f.uShade.value=this.secret?.012:1,o.group.children[1]&&(o.group.children[1].visible=!this.secret),f.uBrake.value=+(r.throttle<0&&r.fwdSpeed>1||Math.abs(r.throttle)<.05&&Math.abs(r.fwdSpeed)<.5),this.vel.set(r.v.x,r.v.y,r.v.z),o.steer+=(r.steer*Math.min(1,Math.abs(r.fwdSpeed)/12)-o.steer)*Math.min(1,n*6),o.dmg.update(n,o.steer,Math.abs(r.fwdSpeed),e=>{e.applyQuaternion(o.group.quaternion).add(o.group.position),Math.random()<n*40&&this.fx.sparks(e.x,e.y,e.z,2,2.5,r.v.x*.35,1,r.v.z*.35)});let p=r.def;if(Math.hypot(u.x-this.cx,u.z-this.cz)>34&&this.fx.shadow(u.x,u.z,u.y-p.ride,(p.hw+p.hl)*1.9),!o.group.visible)continue;o.spin=(o.spin+r.fwdSpeed*n/p.wheelR)%(Math.PI*2);let m=h6[r.defIdx];for(let e=0;e<4;e++){let t=e<2,n=m===(t?`front`:`back`);if(n&&e&1)continue;let i=n?0:e&1?1:-1,a=t?p.wheelF:p.wheelB,s=u6(p)*i;d.rot(v7.set(s,0,a),y7).add(u);let l=this.arena.ground(y7.x,y7.z,y7.y-p.ride+.9),f=Math.max(-.32,Math.min(.24,l+p.wheelR-(y7.y-p.ride+p.wheelR)));m7.set(s,p.wheelR-p.ride+f,a),h7.set(0,0,0,1),t&&h7.setFromAxisAngle(g7.set(0,1,0),-r.steer*.5),h7.multiply(new er().setFromAxisAngle(_7,o.spin)),g7.set(m?.18:.16+p.wheelR*.32,p.wheelR,p.wheelR),p7.compose(m7,h7,g7).premultiply(o.group.matrix.compose(o.group.position,o.group.quaternion,C7)),this.wheels.setMatrixAt(c++,p7)}}this.wheels.count=c,this.wheels.instanceMatrix.needsUpdate=!0,this.junk.update(n,e.vehicles,t);let l=this.projs.map(()=>0);for(let t of e.projectiles){if(t.type===K.smoke)continue;let e=this.projs[t.type],n=l[t.type];if(!e||n>=b7)continue;m7.set(t.p.x,t.p.y,t.p.z);let r=Math.atan2(t.v.x,t.v.z);t.type===K.rocket||t.type===K.homing?h7.setFromEuler(new ii(-Math.atan2(t.v.y,Math.hypot(t.v.x,t.v.z)),r,this.t*9,`YXZ`)):t.type===K.mine?h7.identity():t.type===K.scrap?h7.setFromEuler(new ii(0,this.t*4+t.id,0,`YXZ`)):t.type===K.rooster?h7.setFromEuler(new ii(Math.max(-.5,Math.min(.5,-t.v.y*.08)),r,Math.sin(this.t*22+t.id)*.16,`YXZ`)):h7.setFromEuler(new ii(this.t*(t.type===K.barrel?5+Math.hypot(t.v.x,t.v.z):16)+t.id,r,0,`YXZ`));let i=t.type===K.rocket||t.type===K.homing?1.35:1;t.type===K.scrap&&(m7.y+=.35+Math.sin(this.t*5+t.id)*.1,this.fx.glow(t.p.x,t.p.y-.25,t.p.z,1.5,0xffc914)),p7.compose(m7,h7,g7.set(i,i,i)),e.setMatrixAt(n,p7),l[t.type]++}this.projs.forEach((e,t)=>{e.count=l[t],e.instanceMatrix.needsUpdate=!0});let u=this.picks.map(()=>0);for(let t=0;t<e.pickupType.length;t++){if(e.pickupT[t]>0)continue;let n=this.arena.pickups[t],r=e.pickupType[t];m7.set(n.x,n.y+1.15+Math.sin(this.t*2.4+t)*.16,n.z),h7.setFromAxisAngle(g7.set(0,1,0),this.t*1.5+t),p7.compose(m7,h7,C7),this.picks[r].setMatrixAt(u[r]++,p7),this.fx.glow(n.x,n.y+.02,n.z,2.6+Math.sin(this.t*3+t)*.3,v6[r])}this.picks.forEach((e,t)=>{e.count=u[t],e.instanceMatrix.needsUpdate=!0})}},C7=new z(1,1,1),w7=new z(.06,.06,.06),T7=matchMedia(`(pointer: coarse)`).matches,E7=34.3,e9=[``,`Albedo`,`Normal map`,`Roughness`,`Ambient occlusion`,`Bayangan`,`Subsurface scattering`,`Kabut volumetrik + berkas sinar`],t9=class{canvas;gfx;set;cam;arena;arenaView;view;fx;chase;sfx=new ey;music=new S1;progress=new u3;mode=`duel`;bestWave=0;heat=0;input;hud;menu;ui;session=null;stage;stagePose;paused=!1;shownResult=!1;hitstop=0;stageT=0;stageAcc=0;stageShift=.25;frame=0;elapsed=0;last=0;avg=16;slowT=0;frozen=!1;testSeed=0;wake=null;constructor(e,t,n,r){this.canvas=e,this.gfx=n,this.set=r,this.ui=t,this.cam=n.cam,this.arena=n.arena,this.arenaView=n.arenaView,this.fx=new _8(this.arena,this.arenaView.puddles,n.q),this.view=new S7(this.arena,this.arenaView,this.fx,f4.indexOf(n.q)),this.view.crowd.onYell=(e,t,n)=>this.sfx.yell(e,t,n),this.view.junk.cap=[5,9,16][this.view.tier],n.scene.add(this.view.group,this.fx.group),this.chase=new i8(this.cam),matchMedia(`(prefers-reduced-motion: reduce)`).matches&&(this.chase.shakeScale=0),this.input=new tb(e),this.hud=new E6(t,this.arena),new nb(this.hud.root,this.input,()=>this.set.vibrate),this.hud.onCount=()=>this.sfx.ui(`count`),this.input.onPause=()=>this.togglePause(),this.input.onWeapon=()=>this.sfx.ui(`tap`),this.hud.root.querySelector(`.pause`).addEventListener(`click`,()=>this.togglePause()),this.stage=new E4(3,this.arena),this.stage.pickupT.fill(1),this.stage.traffic.closed=[0,1],this.stage.traffic.reset(),this.stagePose=this.stage.vehicles.map(()=>({p:new o,q:new s})),this.setStage(this.set.def),this.sfx.onReady=e=>void this.music.start(e),this.progress.onDone=e=>{this.hud.toast(e.name,`+${e.prize}${e.unlock===void 0?``:`, kendaraan baru!`}`),this.sfx.ui(`goal`)},this.menu=new e8(t,this.set,{play:()=>this.startLocal(),waves:()=>this.startLocal(!1,`waves`),upgraded:()=>{this.setStage(this.set.def),this.sfx.ui(`goal`)},online:(e,t)=>this.startOnline(e,t),pick:e=>this.setStage(e),changed:()=>this.applySettings(),resume:()=>this.togglePause(),quit:()=>this.toMenu(),again:()=>this.startLocal(!1,this.mode),tap:e=>{this.sfx.unlock(),this.sfx.ui(e)},askPause:()=>this.togglePause()},this.progress),window.addEventListener(`keydown`,e=>{e.code===`F2`&&(e.preventDefault(),this.debugView(e.shiftKey?-1:1))});for(let e of[`pointerdown`,`keydown`,`touchend`])window.addEventListener(e,()=>this.sfx.unlock(),{passive:!0});window.addEventListener(`resize`,()=>this.resize()),window.addEventListener(`pointerdown`,e=>{e.pointerType===`touch`&&this.ui.classList.add(`touching`)}),window.addEventListener(`keydown`,()=>{T7||this.ui.classList.remove(`touching`)}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(this.session&&!this.session.online&&!this.paused&&!this.shownResult&&this.togglePause(),this.sfx.suspend(!0)):this.sfx.suspend(!1)}),this.ui.classList.toggle(`touching`,T7),this.applySettings(),this.menu.show(`menu`);let i=new URLSearchParams(location.search);i.has(`room`)&&(this.menu.show(`online`),this.menu.invite(i.get(`room`)??``)),i.has(`test`)&&this.installHooks()}start(){this.last=performance.now();let e=t=>{requestAnimationFrame(e);let n=Math.min(.1,Math.max(0,(t-this.last)/1e3));this.last=t,this.tick(n)};requestAnimationFrame(e)}applySettings(){this.sfx.setVolume(this.set.volume),this.music.setVolume(this.set.music),this.canvas.classList.toggle(`retro`,this.set.style===1),this.gfx.q!==f4[this.set.quality]&&(this.gfx.scale=1,this.slowT=0,this.gfx.setQuality(this.set.quality)),this.fx.density=this.gfx.q.particles,this.resize()}setStage(e,t=this.progress.kit(e)){this.view.secret=this.progress.locked(e);let n=this.stage;n.phase=1,n.phaseT=1e9;for(let e of n.vehicles)e.active=!1;let r=n.addPlayer(0,``,e,!1,t);r.shieldT=0,r.p.set(0,this.arena.terrain(0,E7)+r.def.ride,E7),r.grounded=4,this.stagePose[0].p.copy(r.p)}get playerName(){return this.set.name.trim()||`Kamu`}begin(e){this.session=e,this.progress.begin(),this.bestWave=this.progress.save.stats.wave,this.heat=0,this.view.secret=!1,this.paused=this.shownResult=!1,this.hitstop=0,this.fx.clear(),this.view.clear(),this.menu.show(null),this.input.reset(),this.input.cmd.weapon=0,this.input.enabled=!0,this.hud.root.hidden=!1,this.hud.reset(e.world,e.localId),this.chase.snap(e.world.vehicles[e.localId],e.poses[e.localId]),this.immerse()}startLocal(e=!1,t=`duel`){this.session?.dispose(),this.mode=t;let n=this.testSeed||Date.now()&0x7fffffff;this.begin(new b3({seed:n,arena:this.arena,def:this.set.def,name:this.playerName,difficulty:this.set.level,bots:5,spectate:e,kit:this.progress.kit(this.set.def),waves:t===`waves`}))}startOnline(e,t){this.session?.dispose(),this.session=null,this.menu.show(`wait`);let n;try{n=new w3(()=>new WebSocket(`${location.protocol===`https:`?`wss`:`ws`}://${t}/ws`),this.arena,this.set.name.trim()||`Pemain`,this.set.def,e)}catch{this.menu.show(`online`),this.menu.error(`Alamat server tidak valid.`);return}n.onLost=e=>{this.session===n&&(e?this.hud.banner(`Sinyal putus`,`menyambung lagi, mobilmu dijaga bot`,`red`,40):(this.hud.banner(`Tersambung lagi`,``,`green`,1.4),this.view.clear()))},n.onReady=()=>{this.pendingNet===n&&(this.pendingNet=null,this.begin(n),this.hud.banner(`Room ${n.code}`,`kasih kode ini ke temanmu`,`blue`,3.5))},n.onClose=e=>{(this.pendingNet===n||this.session===n)&&(this.pendingNet=null,this.toMenu(),this.menu.show(`online`),this.menu.error(e))},this.pendingNet=n}pendingNet=null;toMenu(){this.pendingNet?.dispose(),this.pendingNet=null,this.session?.dispose(),this.session=null,this.paused=this.shownResult=!1,this.input.enabled=!1,this.hud.root.hidden=!0,this.fx.clear(),this.view.clear(),this.arenaView.sync(this.stage.propAlive,0),this.setStage(this.set.def),this.menu.show(`menu`),this.wake?.release().catch(()=>void 0),this.wake=null}togglePause(){let e=this.session;if(e&&!this.shownResult){if(this.menu.current===`settings`||this.menu.current===`help`)return this.menu.show(`pause`);this.paused=!this.paused,this.input.enabled=!this.paused,this.input.reset(),this.paused?this.menu.pause(e.online?e.code:``,e.online?e.ping:0):this.menu.show(null)}}immerse(){T7&&!document.fullscreenElement&&document.documentElement.requestFullscreen?.({navigationUI:`hide`}).then(()=>screen.orientation.lock?.(`landscape`)).catch(()=>void 0),navigator.wakeLock?.request(`screen`).then(e=>this.wake=e).catch(()=>void 0)}resize(){this.gfx.resize(Math.max(1,this.canvas.clientWidth),Math.max(1,this.canvas.clientHeight),this.set.style===1,T7)}autoQuality(e){this.avg+=(e*1e3-this.avg)*.03,this.frozen||document.hidden||!this.session||this.paused||(this.avg>26?this.slowT+=e:this.slowT=Math.max(0,this.slowT-e*.5),this.slowT<2.5||(this.slowT=0,this.avg=17,this.gfx.scale>.66?(this.gfx.scale-=.12,this.resize()):this.set.quality>0&&(this.gfx.scale=.9,this.lighter(),this.hud.banner(`Grafis diringankan`,`supaya game tetap lancar`,`blue`,1.8))))}lighter(){this.set.quality--,this.gfx.setQuality(this.set.quality),this.fx.density=this.gfx.q.particles,this.resize()}debugView(e){let t=(Y.uDebug.value+e+e9.length)%e9.length;Y.uDebug.value=t;let n=this.ui.querySelector(`.dbg`);n||(n=document.createElement(`div`),n.className=`dbg`,this.ui.append(n)),n.textContent=t?`${e9[t]}  (F2: lapisan berikutnya)`:``,n.hidden=t===0}tally(e,t){let n=t.localId,r=this.progress,i=t.world;if(e.t===q.scrap&&e.a===n)r.pick(Math.round(e.v)),this.hud.loot(r.picked);else if(e.t===q.kill&&e.a===n&&e.b!==n)r.kill(Math.round(e.v),i.vehicles[e.b]?.boss===!0);else if(e.t===q.wave&&e.b!==1)r.wave(e.a);else if(e.t===q.civ&&e.b===sv.dead){let t=Math.round(e.v);t>>3===n+1&&(t&7)===cv.box&&r.box()}else if(e.t===q.smash){let a=i.arena.props[e.a|e.b<<8],o=t.poses[n].p;a&&(a.kind===`stall`||a.kind===`warung`||a.kind===`cart`)&&i.vehicles[n].alive&&Math.hypot(o.x-a.x,o.z-a.z)<6.5&&r.lapak()}let a=t.poses[n].p,o=Math.hypot(e.x-a.x,e.z-a.z);e.t===q.explode||e.t===q.kill||e.t===q.telolet||e.t===q.fling?o<45&&(this.heat=Math.min(1,this.heat+.13),this.music.duck((1-o/45)*Math.min(1,e.v/7+(e.t===q.kill?1:.2)))):e.t===q.hit&&(e.a===n||e.b===n)&&(this.heat=Math.min(1,this.heat+.018+e.v*.004))}score(e){let t=this.session,n=this.music;if(this.heat=Math.max(0,this.heat-e*.055),!t){(!this.pendingNet||n.playing)&&n.play(`menu`),n.level=1,n.rush=!1,n.dim(!1);return}if(this.shownResult)return;let r=t.world,i=r.vehicles[t.localId],a=r.waves;n.play(a?.boss?`bos`:`tempur`);let o=!a&&r.phase===1&&r.phaseT<60,s=r.phase===0||a!==null&&a.restT>0;n.rush=o,n.level=s?0:Math.min(3,Math.max(o||i.hp<i.def.hp*.3?2:1,1+Math.round(this.heat*2.4))),n.dim(this.paused)}onEvent(e,t){if(this.tally(e,t),this.fx.handle(e,t.world,t.localId,this.cam.position.x,this.cam.position.z),this.view.onEvent(e,t.localId),this.hud.handle(e,t.world,t.localId),this.sfx.handle(e,t.localId),e.t===q.start&&this.sfx.ui(`start`),e.t===q.kill)t.online||e.a!==t.localId&&e.b!==t.localId||(this.hitstop=.085),this.set.vibrate&&T7&&(e.a===t.localId||e.b===t.localId)&&navigator.vibrate?.(e.b===t.localId?[90,40,120]:45);else if(e.t===q.hit&&e.a===t.localId&&e.v>6&&this.set.vibrate&&T7)navigator.vibrate?.(Math.min(60,12+e.v));else if(e.t===q.respawn&&e.a===t.localId)this.chase.snap(t.world.vehicles[t.localId],t.poses[t.localId]);else if(e.t===q.end){this.shownResult=!0,this.input.enabled=!1,this.input.reset();let e=t.world,n=e.ranking().findIndex(e=>e.id===t.localId)+1,r=e.vehicles[t.localId],i=e.waves,a=i?i.n>this.bestWave:n===1;this.music.ready&&this.set.music>0?this.music.sting(a):this.sfx.ui(a?`win`:`lose`);let o=i?this.progress.endWaves({wave:i.n,kills:r.kills,level:e.difficulty,best:this.bestWave}):this.progress.endDuel({rank:n,kills:r.kills,level:this.set.level,online:t.online});setTimeout(()=>{this.session===t&&this.shownResult&&(i?this.menu.waveResult(i.n,r.kills,this.bestWave,o):this.menu.result(e,t.localId,t.online,o))},this.testSeed?0:1500)}}tick(e){let t=this.frozen?0:e;this.frame++,this.elapsed+=t,Y.uTime.value=this.elapsed,this.autoQuality(e),this.score(e),this.frame%5!=0||this.session&&this.session.world.phase===1||this.view.warmUp(),this.gfx.broken&&(this.gfx.broken=!1,this.set.quality>0&&this.lighter());let n=this.session,r=t;if(n){let e=this.input.poll(),i=t;this.paused&&!n.online&&(i=r=0),this.hitstop>0&&(this.hitstop-=t,i*=.06),(i>0||n.online)&&n.update(i,e);for(let e of n.takeEvents())this.onEvent(e,n);if(this.session!==n)return;n.online&&this.shownResult&&n.world.phase===0&&(this.shownResult=!1,this.progress.begin(),this.view.clear(),this.menu.show(null),this.input.enabled=!0,this.hud.reset(n.world,n.localId),this.chase.snap(n.world.vehicles[n.localId],n.poses[n.localId]));let a=n.world.vehicles[n.localId];r>0&&(this.chase.addTrauma(this.fx.trauma),this.fx.trauma=0,this.chase.update(a,n.poses[n.localId],this.arena,n.world.propAlive,r,this.input.lookBack&&a.alive),this.fx.ambient(n.world,n.poses,this.cam.position.x,this.cam.position.z,r)),this.sfx.listener(n.poses[n.localId].p.x,n.poses[n.localId].p.z,this.chase.yaw),this.sfx.engineTick(n.world,n.poses,n.localId,!(this.paused&&!n.online)&&!this.shownResult),this.view.update(n.world,n.poses,r,n.civPoses,n.localId),this.cam.updateMatrixWorld(),this.hud.update(n.world,n.localId,n.poses,this.cam,this.input.cmd.weapon,r,e.btn),this.follow(n.poses[n.localId].p)}else{this.input.poll(),this.stageT+=t,this.sfx.engineTick(this.stage,this.stagePose,0,!1);let e=this.stage.vehicles[0],n=this.stagePose[0];for(n.q.setYaw(Math.PI-.62+Math.sin(this.stageT*.32)*.5),e.p.copy(n.p),e.q.copy(n.q),e.fwdSpeed=0,this.stageAcc=Math.min(.1,this.stageAcc+t);this.stageAcc>=C1;this.stageAcc-=C1)this.stage.traffic.step(C1);this.stage.events.length=0,this.view.update(this.stage,this.stagePose,t);let r=this.cam.aspect,i=(r<1?14:8.6)+e.def.hl*1.1,a=r<1?50:40;this.cam.fov!==a&&(this.cam.fov=a,this.cam.updateProjectionMatrix());let o=Math.sin(this.stageT*.18)*.5;this.cam.position.set(.6+o,1.5+e.def.hh*.45,E7-i);let s=r<1?0:this.menu.current===`garage`?2.1+e.def.hl*.25:.25;this.stageShift+=(s-this.stageShift)*(1-Math.exp(-7*t));let c=this.stageShift;this.cam.lookAt(c,e.def.ride+(r<1?-3.1:.55),E7),this.follow(n.p)}if(this.fx.update(r),this.freeCam){let e=this.freeCam;this.cam.position.set(e[0],e[1],e[2]),this.cam.lookAt(e[3],e[4],e[5]),this.cam.fov!==(e[6]??55)&&(this.cam.fov=e[6]??55,this.cam.updateProjectionMatrix()),this.focusAt.set(e[3],e[4],e[5])}let i=this.focusAt;this.view.focus(i.x,i.z),this.gfx.render(i.x,i.y,i.z),this.diag()}focusAt=new z;follow(e){let t=this.session?15:0;this.focusAt.set(e.x+Math.sin(this.chase.yaw)*t,e.y,e.z+Math.cos(this.chase.yaw)*t)}diagOn=!1;freeCam=null;diag(){if(!this.diagOn)return;let e=this.gfx.r.info,t=this.gfx.pipe,n=this.session,r=n?n.world.vehicles[n.localId]:this.stage.vehicles[0];window.__THREE_GAME_DIAGNOSTICS__={frame:this.frame,elapsed:this.elapsed,score:r.kills,targetScore:10,complete:n?.world.phase===2,player:{position:{x:r.p.x,y:r.p.y,z:r.p.z},speed:r.v.len()},renderer:{calls:t.calls,triangles:t.triangles,geometries:e.memory.geometries,textures:e.memory.textures},canvas:{clientWidth:this.canvas.clientWidth,clientHeight:this.canvas.clientHeight,width:this.canvas.width,height:this.canvas.height,dpr:devicePixelRatio},particles:this.fx.count,grass:this.gfx.grass.drawn,tier:this.gfx.q.name,frameMs:this.avg}}installHooks(){this.diagOn=!0,window.__VIGILATE__=this;let e=(e,t=!0)=>{this.startLocal(t);let n=this.session,r=Math.round(e*60);for(let e=0;e<r;e++){n.update(1/60,this.input.cmd);let t=e>r-200;for(let e of n.takeEvents())t&&e.t!==q.end&&(this.fx.handle(e,n.world,0,n.poses[0].p.x,n.poses[0].p.z),this.view.onEvent(e),this.hud.handle(e,n.world,0));t&&(this.chase.update(n.world.vehicles[0],n.poses[0],this.arena,n.world.propAlive,1/60,!1),this.fx.ambient(n.world,n.poses,this.cam.position.x,this.cam.position.z,1/60),this.fx.update(1/60),this.view.update(n.world,n.poses,1/60,n.civPoses,0))}return n};window.__THREE_GAME_TEST_HOOKS__={seed:e=>{this.testSeed=e||1},setState:t=>{if(this.testSeed||=42,t.startsWith(`cam:`))return this.freeCam=t.slice(4).split(`,`).map(Number),{state:t};if(t.startsWith(`ui:`))return this.ui.style.visibility=t===`ui:0`?`hidden`:``,{state:t};if(t.startsWith(`debug:`))return Y.uDebug.value=Number(t.slice(6)),{state:t};if(t.startsWith(`blast:`)){let[e,n,r,i,a]=t.slice(6).split(`,`).map(Number);this.fx.clear(),this.fx.explosion(e,this.arena.terrain(e,r)+n,r,i);for(let e=0;e<a;e++)this.fx.update(1/60);return{state:t}}if(t.startsWith(`mobil:`)){let[e,n,r,i]=t.slice(6).split(`,`).map(Number);this.session&&this.toMenu(),this.view.clear(),this.setStage(e,{engine:n,body:n,gun:n,jurus:n});let a=this.stage.vehicles[0];this.view.update(this.stage,this.stagePose,1/60);for(let e=0;e<(r||0);e++){let t=e*2.4,n={t:q.hit,a:0,b:1,v:i,x:a.p.x,y:a.p.y,z:a.p.z,x2:a.p.x+Math.sin(t)*9,y2:a.p.y+e%3*1.5,z2:a.p.z+Math.cos(t)*9};a.hp=Math.max(1,a.hp-i),this.view.onEvent(n);for(let e=0;e<20;e++)this.view.update(this.stage,this.stagePose,1/60)}return{state:t}}if(t.startsWith(`hancur:`)){let[e,n,r]=t.slice(7).split(`,`).map(Number);this.freeCam=null,this.startLocal();let i=this.session,a=i.world,s=a.vehicles[0];a.phase=1,a.phaseT=200;for(let e of a.vehicles)e.id>1&&(e.active=!1);let c=a.addPlayer(1,`Ucok`,e,!0);r&&c.setDef(e,a0(c.def,{scale:r})),s.spawn(0,14,Math.PI,this.arena),c.spawn(-1.5,1,Math.PI-.5,this.arena),s.shieldT=c.shieldT=0,c.isBot=!1,c.v.set(-2,0,-7),this.chase.snap(s,{p:s.p,q:s.q});let l=e=>{for(let t=0;t<e;t++){i.update(1/60,{steer:0,throttle:0,btn:0,weapon:0});for(let e of i.takeEvents())this.fx.handle(e,a,0,s.p.x,s.p.z),this.view.onEvent(e),this.hud.handle(e,a,0);this.chase.update(s,i.poses[0],this.arena,a.propAlive,1/60,!1),this.fx.ambient(a,i.poses,this.cam.position.x,this.cam.position.z,1/60),this.fx.update(1/60),this.view.update(a,i.poses,1/60,i.civPoses,0)}};l(20);for(let e=0;e<4;e++)a.damage(c,c.def.hp*.2,0,new o(c.p.x+Math.sin(e*2)*5,c.p.y,c.p.z+Math.cos(e*2)*5)),l(6);return n>0&&(a.damage(c,999,0,s.p),l(n)),{state:t}}if(t.startsWith(`jurus:`)){let[e,n]=t.slice(6).split(`,`).map(Number);this.freeCam=null,this.startLocal();let r=this.session,i=r.world,a=i.addPlayer(0,`Kamu`,e,!1);i.phase=1,i.phaseT=200;for(let e of i.vehicles)e.id>3?e.active=!1:e.id&&(e.isBot=!1,e.spawn([0,-22,-30,-26][e.id],[0,31,38,34][e.id],.4*e.id,this.arena),e.shieldT=0);a.spawn(4,34.5,-Math.PI/2,this.arena),a.shieldT=0,a.special=100,a.v.set(-9,0,0),this.chase.snap(a,{p:a.p,q:a.q});for(let e=0;e<n;e++){r.update(1/60,{steer:0,throttle:+(e<30),btn:e>20&&e<30?4:0,weapon:0});for(let e of r.takeEvents())this.fx.handle(e,i,0,a.p.x,a.p.z),this.view.onEvent(e),this.hud.handle(e,i,0);this.chase.update(a,r.poses[0],this.arena,i.propAlive,1/60,!1),this.fx.ambient(i,r.poses,this.cam.position.x,this.cam.position.z,1/60),this.fx.update(1/60),this.view.update(i,r.poses,1/60,r.civPoses,0)}return{state:t}}if(t.startsWith(`put:`)){let[e,n,r,i,a,o]=t.slice(4).split(`,`).map(Number);this.freeCam=null,this.startLocal();let s=this.session,c=s.world.vehicles[0];s.world.phase=1,s.world.phaseT=200;for(let e of s.world.vehicles)e.id&&(e.active=!1);c.spawn(e,n,r,this.arena),c.shieldT=0,c.v.set(Math.sin(r)*i,0,Math.cos(r)*i),this.chase.snap(c,{p:c.p,q:c.q});for(let e=0;e<a;e++)s.update(1/60,{steer:o||0,throttle:1,btn:0,weapon:0}),s.takeEvents(),this.chase.update(c,s.poses[0],this.arena,s.world.propAlive,1/60,!1),this.fx.ambient(s.world,s.poses,this.cam.position.x,this.cam.position.z,1/60),this.fx.update(1/60);return{state:t}}if(this.freeCam=null,t===`menu`)this.toMenu();else if(t===`active-play`)e(21);else if(t===`start`)e(1,!1);else if(t.startsWith(`play-`))e(Number(t.slice(5))||20);else if(t.startsWith(`boom-`)){let n=e(8+parseInt(t.slice(5),10)*7),r=Number(t.split(`,`)[1]??0);for(let e=0,t=-1;e<5400&&t!==0;e++){n.update(1/60,this.input.cmd);for(let e of n.takeEvents()){this.fx.handle(e,n.world,0,n.poses[0].p.x,n.poses[0].p.z),this.view.onEvent(e),this.hud.handle(e,n.world,0);let i=Math.hypot(e.x-n.poses[0].p.x,e.z-n.poses[0].p.z),a=(e.x-n.poses[0].p.x)*Math.sin(this.chase.yaw)+(e.z-n.poses[0].p.z)*Math.cos(this.chase.yaw);t<0&&n.world.vehicles[0].alive&&(e.t===q.kill&&e.b!==0||e.t===q.explode&&e.v>4.9||e.t===q.telolet)&&i<34&&a>i*.8&&(!r||e.t===q.kill)&&(t=r||7)}t>0&&t--,this.chase.update(n.world.vehicles[0],n.poses[0],this.arena,n.world.propAlive,1/60,!1),this.fx.ambient(n.world,n.poses,this.cam.position.x,this.cam.position.z,1/60),this.fx.update(1/60),this.view.update(n.world,n.poses,1/60,n.civPoses,0)}}else if(t===`result`){let t=e(60);this.shownResult=!0,this.menu.result(t.world,0,!1,this.progress.endDuel({rank:2,kills:6,level:1,online:!1}))}else if(t.startsWith(`gelombang-`)){this.startLocal(!0,`waves`);let e=this.session,n=e.world.waves,[r,i]=t.slice(10).split(`,`).map(Number);e.world.phase=1,n.n=r-1,n.restT=.01,e.world.vehicles[0].def={...e.world.vehicles[0].def,hp:900},e.world.vehicles[0].hp=900;for(let t=0;t<(i||8)*60;t++){e.update(1/60,this.input.cmd);for(let t of e.takeEvents())this.fx.handle(t,e.world,0,e.poses[0].p.x,e.poses[0].p.z),this.view.onEvent(t),this.hud.handle(t,e.world,0);this.chase.update(e.world.vehicles[0],e.poses[0],this.arena,e.world.propAlive,1/60,!1),this.fx.ambient(e.world,e.poses,this.cam.position.x,this.cam.position.z,1/60),this.fx.update(1/60),this.view.update(e.world,e.poses,1/60,e.civPoses,0)}}else if(t===`tumbang`)this.startLocal(!0,`waves`),this.shownResult=!0,this.menu.waveResult(7,31,5,this.progress.endWaves({wave:7,kills:31,level:1,best:5}));else if(t===`online`||t===`help`||t===`settings`||t===`garage`||t===`goals`)this.toMenu(),this.menu.show(t);else if(t===`pause`)e(12),this.togglePause();else throw Error(`state tidak dikenal: ${t}`);return{state:t}},setPausedForScreenshot:e=>{this.frozen=e},setReducedMotion:e=>{this.chase.shakeScale=+!e},hideDebugUi:()=>{Y.uDebug.value=0}}}},n9=[0xf1e3c2,0x9fd0c4,0xf0b8a0,0xbcd3ea,0xf3d98b,0xd9c6e6],r9=[0xc4532f,0xa94428,0xb8603a,9387820],i9=class{arena;group=new Si;smash=new Map;alive;falling=[];rising=[];puddles;onChange=()=>void 0;constructor(e){this.arena=e,this.alive=new Uint8Array(e.props.length).fill(1),this.puddles=function(e){let t=new c(2024),n=[];for(let r=0;r<900&&n.length<46;r++){let r=t.range(-98,98),i=t.range(-98,98),a=e.zone(r,i);(a===`road`||a===`concrete`||a===`paving`&&t.next()<.4||a===`dirt`&&t.next()<.5)&&(Math.hypot(r,i)<8||Math.abs(i+58.5)<14||Math.abs(e.terrain(r,i))>.3||e.near(r,i).some(t=>{let n=e.props[t];return Math.hypot(n.x-r,n.z-i)<Math.max(n.hx,n.hz)+2&&!n.round})||n.some(e=>Math.hypot(e.x-r,e.z-i)<11)||n.push({x:r,z:i,rx:t.range(2.4,5.2),rz:t.range(1.8,3.4),a:t.range(0,3.14)}))}return n}(e),this.group.add(function(e,t){let n=new Float32Array(19683),r=new Float32Array(19683),i=[],a=(t,n)=>e.heights[Math.min(80,Math.max(0,n))*81+Math.min(80,Math.max(0,t))],o=new z;for(let e=0;e<81;e++)for(let t=0;t<81;t++){let s=(e*81+t)*3;if(n.set([-120+t*3,a(t,e),-120+e*3],s),o.set(a(t-1,e)-a(t+1,e),6,a(t,e-1)-a(t,e+1)).normalize(),r.set([o.x,o.y,o.z],s),t<80&&e<80){let n=e*81+t;i.push(n,n+81,n+1,n+81+1,n+1,n+81)}}let s=new es;s.setAttribute(`position`,new fo(n,3)),s.setAttribute(`normal`,new fo(r,3)),s.setIndex(i);let[c,l]=function(e,t){let n=new Float32Array(2097152);for(let r=0;r<512;r++)for(let i=0;i<512;i++){let a=-120+(i+.5)*.46875,o=-120+(r+.5)*.46875,s=(r*512+i)*8,c=e.zone(a,o),l=e.terrain(a,o),u=(e,t)=>{n[s+e]+=t};if(c===`road`)u(1,1);else if(c===`dirt`)u(2,.8),u(0,.2);else if(c===`paving`)u(3,1);else if(c===`concrete`)u(6,1);else if(c===`river`)l<-.35?u(5,1):(u(0,.75),u(2,.25)),l<-1.1&&(n[s+7]=.42);else if(c===`sawah`)(a-36)%9<1.5||(o-30)%15<1.5?(u(0,.7),u(2,.3)):(u(4,1),n[s+7]=.58);else{let t=0;for(let[n,r]of[[1.7,0],[-1.7,0],[0,1.7],[0,-1.7]]){let i=e.zone(a+n,o+r);i!==`grass`&&i!==`sawah`&&(t=1)}u(2,t?.6:.04),u(0,t?.4:.96)}let d=a8(t,a,o);d>0&&(n[s+7]=Math.max(n[s+7],Math.min(1,d*1.25)))}let r=e=>{let t=new Uint8Array(1048576);for(let r=0;r<512;r++)for(let i=0;i<512;i++)for(let a=0;a<4;a++){let o=0;for(let t=-1;t<=1;t++)for(let s=-1;s<=1;s++)o+=n[(Math.min(511,Math.max(0,r+t))*512+Math.min(511,Math.max(0,i+s)))*8+e+a];t[(r*512+i)*4+a]=Math.min(255,o/9*255)}let r=new Ts(t,512,512);return r.minFilter=r.magFilter=b,r.needsUpdate=!0,r};return[r(0),r(4)]}(e,t),u=new Cs(s,i4(`ground`,{uSplA:{value:c},uSplB:{value:l}}));return u.name=`tanah`,u}(e,this.puddles),function(e){let t=new Tl(206,15,206,24);t.rotateX(-Math.PI/2);let n=t.attributes.position,r=new Float32Array(n.count);for(let t=0;t<n.count;t++)r[t]=f8-e.terrain(n.getX(t),n.getZ(t)-58.5);t.setAttribute(`depth`,new fo(r,1));let i=new Cs(t,c4(new su({name:`air`,transparent:!0,depthWrite:!1,defines:{...w2()},uniforms:Y,vertexShader:`attribute float depth; varying float vDp; varying vec3 vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vDp = depth; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying float vDp; varying vec3 vP; uniform sampler2D uNoise; uniform float uTime; uniform vec4 uCars[6]; uniform vec2 uRes; uniform sampler2D uScene;
      ${y2} ${b2} ${d4}
      float hgt(vec2 p) { return texture(uNoise, p * vec2(.07, .13) + vec2(uTime * .045, 0.)).g * .55 + texture(uNoise, p * vec2(.19, .27) + vec2(uTime * .07, uTime * .02)).b * .3 + texture(uNoise, p * .55 - vec2(uTime * .05, uTime * .04)).b * .15; }
      void main(){
        if (vDp < 0.) discard; float vz = -(viewMatrix * vec4(vP, 1.)).z;
        #ifdef SOFT
          float sz = sceneZ(); if (vz > sz + .02) discard;
        #endif
        vec2 p = vP.xz; float e = .12, h = hgt(p); vec2 gr = vec2(hgt(p + vec2(e, 0.)) - h, hgt(p + vec2(0., e)) - h) / e;
        float foam = smoothstep(.1, .0, vDp + (h - .5) * .16) * .6;
        for (int i = 0; i < 6; i++) { vec2 d = p - uCars[i].xz; float l = length(d), on = step(uCars[i].y, ${.6499999999999999.toFixed(2)}) * step(-20., uCars[i].y); if (l > 9. || on < .5) continue;
          float sp = clamp(uCars[i].w / 14., .12, 1.), w = sin(l * 4.2 - uTime * 9.) * exp(-l * .42) * sp; gr += d / max(l, .1) * w * .55; foam = max(foam, smoothstep(3.1, 1.2, l) * sp * (.25 + h * .8)); }
        vec3 N = normalize(vec3(-gr.x * .42, 1., -gr.y * .42)), V = normalize(cameraPosition - vP); float nv = clamp(dot(N, V), .02, 1.);
        float sh = sunShadow(vP, vec3(0., 1., 0.)), op = skyOpen(vP + vec3(0., .2, 0.));
        vec3 deep = vec3(.05, .075, .035), shal = vec3(.2, .17, .075), body = mix(shal, deep, smoothstep(0., 1.1, vDp));
        vec3 c = body * (uSunCol * sh * (.3 + .7 * uSun.y) + envAt(vec3(0., 1., 0.), 1.) * op);
        #ifdef SOFT
          // pembiasan: dasar kali dan roda terlihat bergoyang lewat air keruh
          vec2 su = gl_FragCoord.xy / uRes, of = gr * vec2(.05, .05) / (1. + vz * .12); float z2 = textureLod(uDepth, su + of, 0.).r; z2 = .3 * 1200. / (1200. - z2 * 1199.7); if (z2 < vz) { of = vec2(0.); z2 = sz; }
          float path = max(0., z2 - vz); vec3 bed = textureLod(uScene, su + of, 0.).rgb; c = mix(c, bed * vec3(.62, .66, .5), exp(-path * 1.15));
        #endif
        vec3 R = reflect(-V, N); R.y = abs(R.y); float F = .02 + .98 * pow(1. - nv, 5.);
        c = mix(c, envAt(R, .05) * mix(.35, 1., op), F);
        vec3 H = normalize(uSun + V); c += uSunCol * sh * min(ggx(clamp(dot(N, H), 0., 1.), clamp(dot(N, uSun), 0., 1.), nv, .13), 60.) * .06 * 3.14159;
        foam *= smoothstep(.42, .7, texture(uNoise, p * .45 + uTime * .03).b * .6 + texture(uNoise, p * 1.3 - uTime * .05).b * .4 + foam * .22);
        c = mix(c, vec3(.78, .76, .68) * (uSunCol * sh * .6 + envAt(vec3(0., 1., 0.), 1.)), foam * .8);
        float al = max(foam, smoothstep(0., .5, vDp) * .5 + .42 + F * .4);
        #ifdef SOFT
          al = 1.;
        #endif
        gl_FragColor = vec4(aerial(c, vP, cameraPosition), al); }`})));return i.position.set(0,f8,-58.5),i.layers.set(s8.glass),i.renderOrder=1,i.name=`kali`,i}(e)),this.statics(),this.greenery(),this.smashables()}statics(){let e=new t2,t=new t2;this.markings(t,e);for(let t of this.arena.props)t.smash||t.kind===`pump`||t.kind===`tree`||t.kind===`palm`||(e.push(t.x,t.y,t.z,t.yaw),m9(e,t,this.arena),e.pop());this.extras(e);let n=new Cs(e.geometry(),o8.solid);n.name=`bangunan`;let r=new Cs(t.geometry(),o8.cut);r.name=`marka`,r.layers.set(s8.grass),this.group.add(n,r);let i=e.signGeometry();if(i){let e=new Cs(i,o8.sign);e.name=`papan`,this.group.add(e)}}markings(e,t){let n=.035,r=0xe6e2d3,i=0xe7b93a,a=(t,r,i,a,o,s)=>{let c=i-t,l=a-r,u=Math.hypot(c,l),d=l/u*o*.5,f=-c/u*o*.5;e.quad([t-d,n,r-f],[t+d,n,r+f],[i+d,n,a+f],[i-d,n,a-f],s,{tex:`roadpaint`,scale:1.7})};for(let e=22;e<83;e+=7)a(0,e,0,e+3.5,.28,r),a(e,0,e+3.5,0,.28,r),a(-e,0,-e-3.5,0,.28,r),(e<46||e>68)&&a(0,-e,0,-e-3.5,.28,r);for(let e of[-1,1]){a(5.6*e,20,5.6*e,84,.18,i),a(5.6*e,-20,5.6*e,-50,.18,i),a(20,5.6*e,84,5.6*e,.18,i),a(-20,5.6*e,-84,5.6*e,.18,i);for(let t=-80;t<82;t+=8)Math.abs(t)>9&&a(88.5*e,t>-69&&t<-46?-44:t,88.5*e,(t>-69&&t<-46?-44:t)+3.5,.25,r),Math.abs(t)>9&&a(t,88.5*e,t+3.5,88.5*e,.25,r)}for(let e=-5;e<=5;e++)a(e,20,e,23.2,.52,r),a(e,-20,e,-23.2,.52,r),a(20,e,23.2,e,.52,r),a(-20,e,-23.2,e,.52,r);for(let e=0;e<40;e++){let n=e/40*Math.PI*2;t.push(Math.sin(n)*6.1,.12,Math.cos(n)*6.1,n).box(0,0,0,.98,.26,.4,e&1?2236970:0xf0ede2,{tex:`concrete`}).pop()}}extras(e){let t=this.arena.props.filter(e=>e.kind===`pole`),n=(t,n)=>{let r=Math.hypot(t.x-n.x,t.z-n.z);if(r>30||r<3)return;let i=Math.atan2(n.x-t.x,n.z-t.z);for(let r of[-.7,.7])for(let a=0;a<4;a++){let o=a/4,s=(a+1)/4,c=e=>7.5-Math.sin(e*Math.PI)*.9,l=Math.cos(i)*r,u=-Math.sin(i)*r,d=t.x+(n.x-t.x)*o+l,f=t.z+(n.z-t.z)*o+u,p=t.x+(n.x-t.x)*s+l,m=t.z+(n.z-t.z)*s+u;e.quad([d,c(o)-.03,f],[p,c(s)-.03,m],[p,c(s)+.03,m],[d,c(o)+.03,f],1513244),e.quad([p,c(s)-.03,m],[d,c(o)-.03,f],[d,c(o)+.03,f],[p,c(s)+.03,m],1513244)}};for(let e=0;e<t.length;e++)for(let r=e+1;r<t.length;r++){let i=t[e],a=t[r];(i.x===a.x&&Math.abs(i.z-a.z)<=21||i.z===a.z&&Math.abs(i.x-a.x)<=21)&&n(i,a)}let r=[0xd7263d,0xffc914,1548382,2051742,0xffffff],i=(t,n,i,a,o)=>{let s=Math.round(Math.hypot(i-t,a-n)/1.3);for(let c=0;c<s;c++){let l=(c+.5)/s,u=t+(i-t)*l,d=n+(a-n)*l,f=o-Math.sin(l*Math.PI)*1.1,p=(i-t)/s*.36,m=(a-n)/s*.36;e.triangle([u-p,f,d-m],[u,f-.6,d],[u+p,f,d+m],r[c%5],`cloth`,2,[.02,1.1,.02]),e.triangle([u+p,f,d+m],[u,f-.6,d],[u-p,f,d-m],r[c%5],`cloth`,2,[.02,1.1,.02])}};i(19,-23,78,-23,6.4),i(19,-35,78,-35,6.4),i(-7.6,52,7.6,52,6.5),i(-7.6,60,7.6,60,6.5),i(-52,50,-36,66,6.2);for(let t=-102;t<102;t+=6)for(let[n,r,i]of[[t+3,108.4,0],[t+3,-108.4,0],[108.4,t+3,Math.PI/2],[-108.4,t+3,Math.PI/2]]){if(Math.abs(n)>107&&Math.abs(r+58.5)<10)continue;let t=this.arena.terrain(n,r);e.push(n,t,r,i).box(0,.5,0,6.05,1.7,.35,0xe9e0c9,{tex:`plaster`}).box(0,1.4,0,6.1,.16,.5,0xb3152b).pop()}}greenery(){let e=new c(5),t=(e,t,n)=>{if(!n.length)return;let r=new t2;t(r);let i=new sc(r.geometry(),o8.cut,n.length);n.forEach((e,t)=>i.setMatrixAt(t,e)),i.computeBoundingSphere(),i.name=e,this.group.add(i)},n=(e,t,n,r,i)=>new V().compose(new z(e,t,n),new er().setFromAxisAngle(new z(0,1,0),r),new z(i,i,i));for(let r of[`tree`,`palm`])for(let i=0;i<3;i++)t(r,e=>r===`tree`?l9(e,i):d9(e,i),this.arena.props.filter(e=>e.kind===r&&!e.smash&&e.variant===i).map(t=>n(t.x,t.y-.1,t.z,t.yaw,t.ghost?e.range(.9,1.35):1)));for(let r=0;r<2;r++){let i=[];for(let t=0;t<90;t++){let t=e.range(-106,106),r=e.range(-106,106);this.arena.zone(t,r)!==`grass`||Math.hypot(t,r)<9||this.arena.near(t,r).some(e=>{let n=this.arena.props[e];return Math.hypot(n.x-t,n.z-r)<Math.hypot(n.hx,n.hz)+.8})||i.push(n(t,this.arena.terrain(t,r)-.1,r,e.range(0,6),e.range(.6,1.25)))}t(`semak`,e=>u9(e,r),i)}}smashables(){let e=new Map;this.arena.props.forEach((t,n)=>{if(!t.smash&&t.kind!==`pump`)return;let r=`${t.kind}-${t.kind===`stall`?t.variant%4:t.kind===`warung`?t.variant%3:t.kind===`palm`?t.variant%2:t.kind===`motor`?t.variant%4:t.kind===`cart`?t.variant%2:C8[t.kind]?t.variant%3:0}`;(e.get(r)??e.set(r,[]).get(r)).push(n)});for(let t of e.values()){let e=new t2;m9(e,this.arena.props[t[0]],this.arena);let n=[new sc(e.geometry(),s9.has(this.arena.props[t[0]].kind)?o8.cut:o8.solid,t.length)],r=e.signGeometry();r&&n.push(new sc(r,o8.sign,t.length)),t.forEach((e,t)=>{let r=this.arena.props[e],i=new V().makeRotationY(r.yaw).setPosition(r.x,r.y,r.z);for(let e of n)e.setMatrixAt(t,i);this.smash.set(e,{mesh:n,slot:t,base:i})});for(let e of n)e.computeBoundingSphere(),e.name=this.arena.props[t[0]].kind,this.group.add(e)}}setMatrix(e,t){let n=this.smash.get(e);if(n)for(let e of n.mesh)e.setMatrixAt(n.slot,t),e.instanceMatrix.needsUpdate=!0}sync(e,t){for(let n of this.smash.keys()){if(e[n]===this.alive[n])continue;this.alive[n]=e[n],this.onChange();let r=this.smash.get(n);if(e[n])this.falling=this.falling.filter(e=>e.i!==n),t>0?this.rising.push({i:n,t:0}):this.setMatrix(n,r.base);else{let e=this.arena.props[n];this.rising=this.rising.filter(e=>e.i!==n),e.h>5?this.falling.push({i:n,t:0,dir:this.fallDir.get(n)??0}):this.setMatrix(n,a9)}}for(let e of this.falling){e.t+=t,(e.t<1.1||e.t>4.4)&&this.onChange();let n=Math.min(1,e.t/.85),r=Math.max(0,e.t-3)*.6,i=new V().makeRotationAxis(new z(Math.cos(e.dir),0,-Math.sin(e.dir)),n*n*1.5),a=this.arena.props[e.i],o=new V().makeRotationY(a.yaw);i.multiply(o).setPosition(a.x,a.y+.1-r,a.z),this.setMatrix(e.i,e.t>4.5?a9:i)}this.falling=this.falling.filter(e=>e.t<=4.5);for(let e of this.rising){e.t+=t,this.onChange();let n=Math.min(1,e.t/.5),r=1-(1-n)**3+Math.sin(n*Math.PI)*.12;this.setMatrix(e.i,n>=1?this.smash.get(e.i).base:this.smash.get(e.i).base.clone().scale(o9.set(r,r,r)))}this.rising=this.rising.filter(e=>e.t<.5)}fallDir=new Map;setFallDir(e,t){this.fallDir.set(e,t)}},a9=new V().makeScale(0,0,0),o9=new z,s9=new Set([`palm`,`umbul`,`jemuran`]);function c9(e,t,n,r,i,a,o,s,c,l,u){for(let d=0;d<s;d++){let f=1-2*(d+.5)/s,p=d*2.39996+t.range(-.3,.3),m=Math.sqrt(1-f*f),h=t.range(.62,1),g=Math.cos(p)*m,_=Math.sin(p)*m,v=n+g*a*h,y=r+f*o*h,b=i+_*a*h,x=c*t.range(.8,1.2),S=new z(g+t.range(-.6,.6),f*.7+t.range(-.3,.6),_+t.range(-.6,.6)).normalize(),C=new z(t.range(-1,1),t.range(-1,1),t.range(-1,1)).cross(S).normalize().multiplyScalar(x),w=new z().crossVectors(S,C),T=(e,t)=>[v+C.x*e+w.x*t,y+C.y*e+w.y*t,b+C.z*e+w.z*t],E=(e,t)=>{let s=new z((v+(C.x*e+w.x*t)*.6-n)/a,(y+(C.y*e+w.y*t)*.6-r)/o+.15,(b+(C.z*e+w.z*t)*.6-i)/a).normalize();return[s.x,s.y,s.z]},D=.42+.58*Math.max(0,h-.45)/.55*(.62+.38*(f*.5+.5));e.quad(T(-.5,-.5),T(.5,-.5),T(.5,.5),T(-.5,.5),l[d%l.length],{tex:`leafs`,uv:[0,0,1,0,1,1,0,1],shade:[D,D,D,D],wind:u,nrm:[E(-.5,-.5),E(.5,-.5),E(.5,.5),E(-.5,.5)]})}}function l9(e,t){let n=new c(300+t*7),r=[[5009452,5996080,4219946],[6717232,7572024,5599024],[4088882,5009976,5863996]][t%3];e.cyl(0,1.3,0,.44,.27,2.8,8,8018494,{tex:`bark`,scale:1.4,caps:!1});for(let r=0;r<5;r++){let i=r*1.26+t,a=n.range(1.3,1.9);e.push(Math.cos(i)*.12,2.5+r*.08,Math.sin(i)*.12,-i,0,-n.range(.45,.85)).cyl(0,a/2,0,.16,.06,a,5,7295288,{tex:`bark`,scale:1.2,caps:!1}).pop()}c9(e,n,0,4.75,0,2.15,1.75,46,1.9,r,.8),c9(e,n,1.45,4,.7,1.45,1.15,26,1.6,r,.7),c9(e,n,-1.3,4.15,-.7,1.55,1.2,28,1.65,r,.7),c9(e,n,-.1,3.9,1.5,1.3,1,20,1.5,r,.7)}function u9(e,t){let n=new c(40+t);c9(e,n,0,.5,0,.75,.6,20,.95,t?[5666350,6586426]:[4153900,4943412],.35),c9(e,n,.6,.35,.3,.5,.42,12,.75,t?[6586426,5666350]:[4943412,4153900],.3)}function d9(e,t){let n=new c(90+t),r=(t%2-.5)*1.1,i=e=>[r*e*e*1.15,7.7*e,0];for(let t=0;t<9;t++){let n=i(t/9),r=i((t+1)/9),a=Math.hypot(r[0]-n[0],r[1]-n[1]),o=t/9;e.push((n[0]+r[0])/2,(n[1]+r[1])/2,0,0,0,-Math.atan2(r[0]-n[0],r[1]-n[1])).cyl(0,0,0,.3-o*.13+(t===0?.1:0),.29-o*.13,a*1.02,8,0x9c8160,{tex:`palmbark`,scale:1.1,caps:!1,ao:1}).pop()}let[a,o]=i(1);for(let t=0;t<15;t++){let r=t/15*Math.PI*2+n.range(-.12,.12),i=t%3==0?1:t%3==1?.62:.2,s=n.range(3.5,4.3),c=[4679978,5403180,6714927][t%3];e.push(a,o,0,r);let l=e=>[0,Math.sin(i)*s*e*.95-(1.5+(1-i)*.9)*s*.34*e*e*1.55,Math.cos(i*.85)*s*(e-.14*e*e)];for(let t=0;t<7;t++){let n=t/7,r=(t+1)/7,i=l(n),a=l(r),o=e=>.92*Math.sin(Math.min(1,e*1.15+.16)*Math.PI*.93)**.6+.06;for(let t of[-1,1]){let l=(e,n)=>[o(n)*t*.9,e[1]-o(n)*.46,e[2]+o(n)*.22],u=[t*.42,.86,-.2],d=[t*.12,.97,-.1],f=.6+.4*Math.min(1,n*2),p=.6+.4*Math.min(1,r*2),m=t>0?[i,l(i,n),l(a,r),a]:[l(i,n),i,a,l(a,r)],h=n*s*.55,g=r*s*.55;e.quad(...m,c,{tex:`frond`,wind:.35+r*1.5,uv:t>0?[0,h,1,h,1,g,0,g]:[1,h,0,h,0,g,1,g],shade:[f,f,p,p],nrm:t>0?[d,u,u,d]:[u,d,d,u]})}}e.pop()}for(let t=0;t<6;t++)e.ball(a+Math.sin(t*1.05)*.34,o-.28-t%2*.16,Math.cos(t*1.05)*.34,.2,t&1?0xc08a34:8823354,{seg:6,tex:`paint`})}function f9(e,t,n,r,i,a,o,s=`roof`){let c=t/2+a,l=n/2+a;e.quad([-c,r,l],[c,r,l],[c*.92,r+i,0],[-c*.92,r+i,0],o,{tex:s,scale:2.4}),e.quad([c,r,-l],[-c,r,-l],[-c*.92,r+i,0],[c*.92,r+i,0],o,{tex:s,scale:2.4}),e.quad([-c,r-.14,l],[-c,r-.14,-l],[c,r-.14,-l],[c,r-.14,l],5914672,{tex:`wood`}),e.quad([-c,r-.14,l],[c,r-.14,l],[c,r,l],[-c,r,l],0xe9e0c9),e.quad([c,r-.14,-l],[-c,r-.14,-l],[-c,r,-l],[c,r,-l],0xe9e0c9);for(let t of[1,-1]){let n=[c*t*.92,r,l*t*.86],a=[c*t*.92,r,-l*t*.86],o=[c*.9*t,r+i*.96,0];e.triangle(n,a,o,0xe9d9b4,`plaster`)}e.box(0,r+i,0,c*1.86,.2,.3,o)}function p9(e,t,n,r,i,a,o=0xf4efe0){e.box(t,n,r,i+.2,a+.2,.1,o,{ao:1}),e.quad([t-i/2,n-a/2,r+.06],[t+i/2,n-a/2,r+.06],[t+i/2,n+a/2,r+.06],[t-i/2,n+a/2,r+.06],3493982,{shade:[.6,.7,1.6,1.3]}),e.box(t,n,r+.07,.07,a,.04,o,{ao:1})}function m9(e,t,n){({house:()=>{let n=n9[t.variant%n9.length],r=r9[t.variant%r9.length];e.box(0,.2,0,10,.5,8.4,0x9a938a,{tex:`concrete`}),e.box(0,1.85,-.5,9.2,3.1,7,n,{tex:`plaster`,scale:3}),e.box(0,.75,-.5,9.26,.7,7.06,9067324,{tex:`brick`}),f9(e,9.2,7,3.4,2.3,.7,r);for(let t of[-4.2,-1.4,1.4,4.2])e.box(t,1.7,3.75,.22,2.9,.22,0xf4efe0);e.quad([-4.8,2.85,4.3],[4.8,2.85,4.3],[4.6,3.45,2.9],[-4.6,3.45,2.9],r,{tex:`roof`}),e.quad([-4.8,2.83,4.3],[-4.6,3.43,2.9],[4.6,3.43,2.9],[4.8,2.83,4.3],5914672),e.box(t.variant&1?-1.5:1.5,1.5,3.03,1.1,2.2,.12,[8014376,2056010,2312062][t.variant%3],{tex:`wood`,ao:1}),p9(e,t.variant&1?1.6:-1.6,1.95,3.02,1.5,1.2),p9(e,t.variant&1?-3.6:3.6,1.95,3.02,.9,1.2);for(let t of[-1,1])e.push(4.62*t,0,-.6,Math.PI/2*t),p9(e,-1.3,2,0,1.3,1.1),p9(e,1.5,2,0,1.3,1.1),e.pop();if(t.variant%3==0)e.box(-3.2,1.5,4,2.2,.04,.04,2236968),[0xd7263d,0xffffff,4164863,0xffc914].forEach((t,n)=>e.box(-4+n*.55,1.15,4,.42,.62,.04,t,{ao:1,tx:.8}));else for(let t of[-3.4,-2.7])e.cyl(t,.65,3.9,.16,.24,.36,6,0xb5552f),e.ball(t,1.05,3.9,.34,6265402,{tex:`leaf`,seg:5,rough:.2,seed:t});e.cyl(3.2,6.1,-.4,.03,.03,2.2,4,3816002);for(let t of[0,.3,.6])e.box(3.2,6.4+t,-.4,1.1-t*.6,.04,.04,3816002)},warung:()=>{let n=[0xd7263d,2051742,1548382][t.variant%3];e.box(0,.5,-.2,4.8,1,2.6,0x9a6a3c,{tex:`wood`}),e.box(0,1.05,.95,5,.1,.7,0xd9b06a,{tex:`wood`}),e.box(0,1.7,-1.55,4.8,2.6,.12,9067316,{tex:`wood`});for(let t of[-2.4,2.4])for(let n of[-1.5,1.4])e.box(t,1.4,n,.1,2.8,.1,6242342);e.quad([-2.9,2.35,2.2],[2.9,2.35,2.2],[2.7,3,-1.7],[-2.7,3,-1.7],n,{tex:`tarp`,scale:2.6}),e.quad([-2.9,2.33,2.2],[-2.7,2.98,-1.7],[2.7,2.98,-1.7],[2.9,2.33,2.2],n,{tex:`tarp`,scale:2.6});for(let t=0;t<6;t++)e.cyl(-1.8+t*.7,1.28,.9,.1,.1,.34,5,[0xff7a1a,5820762,0xf4d35e,0xd7263d][t%4]);for(let t=0;t<9;t++)e.box(-2+t*.5,2.05,1.1,.16,.3,.06,[0xffc914,0xd7263d,4164863][t%3],{ao:1});e.sign([`warung`,`warung2`,`warung3`][t.variant%3],0,2.1,2.24,4.6,.72),e.box(0,.45,1.75,3.8,.08,.36,0xb98a50,{tex:`wood`});for(let t of[-1.6,1.6])e.box(t,.2,1.75,.08,.44,.3,6242342)},shop:()=>{e.box(0,1.8,0,18,3.6,9,0xe7ecee,{tex:`plaster`,scale:3,top:0xb9b5ac}),e.box(0,3.2,4.56,18.1,.9,.2,1548382,{ao:1}),e.sign(`toko`,0,3.2,4.68,6.6,.86),e.box(0,.35,4.55,18.05,.7,.08,2051742,{ao:1});for(let t of[-7,-3.6,3.6,7])p9(e,t,1.75,4.52,2.7,1.7,0xd7dde0);e.box(0,1.35,4.54,2.2,2.6,.1,2306106,{ao:1});for(let t of[-1,1])e.box(8.85*t,3.66,0,.3,.12,9,0xffc914);e.box(0,3.66,-4.35,18,.12,.3,0xffc914),e.box(5.5,4.05,-2.6,1.6,.9,1.2,0xcfd3d6,{tex:`metal`})},canopy:()=>{e.box(0,.45,0,22,.9,12,0xf0f2f4,{tex:`plain`,top:0xc2c6ca}),e.box(0,.45,0,22.1,.36,12.1,0xd7263d,{ao:1}),e.box(0,.17,0,22.08,.14,12.08,2051742,{ao:1});for(let t of[1,-1])e.sign(`spbu`,0,.46,6.1*t,6.5,.8,t>0?0:Math.PI);for(let t of[-7,0,7])e.box(t,-.04,0,2.6,.06,1.2,0xfff8dc,{ao:1})},column:()=>{e.box(0,t.h/2,0,t.hx*2,t.h,t.hz*2,0xd9d6cc,{tex:`concrete`}),e.box(0,.5,0,t.hx*2+.06,.9,t.hz*2+.06,0xffc914,{tex:`tarp`,scale:.8})},pump:()=>{e.box(0,.12,0,1.9,.24,3.4,0xbfbbb2,{tex:`concrete`}),e.box(0,1.1,0,.8,1.8,1.5,0xf0f2f4,{tx:.92}),e.box(0,1.9,0,.9,.34,1.6,0xd7263d,{ao:1});for(let t of[-1,1])e.box(.42*t,1.42,0,.06,.4,.9,1581096,{ao:1}),e.box(.44*t,1.42,0,.05,.16,.7,7208842,{ao:1}),e.box(.44*t,.9,.4,.14,.42,.14,1710624),e.box(.44*t,.9,-.4,.14,.42,.14,1710624)},monument:()=>{e.cyl(0,.35,0,3.4,3.2,.7,8,0xd9d3c4,{tex:`concrete`}),e.cyl(0,1,0,2.5,2.2,.7,8,0xc9532f,{tex:`brick`}),e.cyl(0,1.6,0,1.8,1.5,.6,8,0xd9d3c4,{tex:`concrete`}),e.cyl(0,3.3,0,.9,.7,3,6,0xb78a4a),e.cyl(0,4.9,0,.95,1.15,.5,6,0xc79a55);for(let t=0;t<4;t++)e.box(-.66+t*.44,5.75,.78,.38,1.3,.6,0xc79a55);e.box(.95,5.5,.35,.44,.9,.7,0xc79a55),e.cyl(0,6.6,0,.62,.62,3.2,8,0xf4f4f0);for(let t of[7.3,7.6,7.9])e.cyl(0,t,0,.72,.72,.12,8,0xe0e0dc);e.cyl(0,8.5,0,.9,.9,.8,6,0xb9bcc4,{tex:`metal`}),e.cyl(0,9.5,0,.55,.5,1.3,8,0xa9acb4,{tex:`metal`,scale:.8}),e.cyl(0,10.35,0,.12,.12,.5,5,0xffc914),e.box(.35,10.5,0,.1,.9,.24,0xb9bcc4),e.box(.12,10.9,0,.56,.1,.24,0xb9bcc4);for(let t=0;t<8;t++){let n=t/8*Math.PI*2;e.ball(Math.sin(n)*4.7,.3,Math.cos(n)*4.7,.6,t&1?0xd7487a:6265402,{tex:`leaf`,seg:5,rough:.2,seed:t})}},ramp:()=>{let{hx:n,hz:r,s0:i,s1:a}=t,o=t.variant===1,s=o?0xb98a50:0xb9b5ac,c={tex:o?`wood`:`concrete`};e.quad([-n,a,r],[n,a,r],[n,i,-r],[-n,i,-r],s,c),e.quad([-n,0,r],[n,0,r],[n,a,r],[-n,a,r],s,{...c,shade:[.6,.6,.9,.9]});for(let t of[1,-1]){let o=n*t;t>0?e.triangle([o,0,r],[o,i,-r],[o,a,r],s,c.tex):e.triangle([o,i,-r],[o,0,r],[o,a,r],s,c.tex)}let l=e=>i+(a-i)*e+.03;for(let t of[.22,.5,.78]){let i=e=>-r+2*r*e;for(let r of[-1,1]){let a=[[0,l(t+.09),i(t+.09)],[n*.55*r,l(t-.06),i(t-.06)],[n*.55*r,l(t-.13),i(t-.13)],[0,l(t+.02),i(t+.02)]];r>0?e.quad(a[3],a[0],a[1],a[2],0xffc914):e.quad(a[3],a[2],a[1],a[0],0xffc914)}}},container:()=>{let n=[0xc8324a,2060241,0xe08a1e,1541466][t.variant%4];e.box(0,1.4,0,12.4,2.8,3.2,n,{tex:`metal`,scale:1.6});for(let t of[-6.15,6.15])for(let n of[-1.55,1.55])e.box(t,1.4,n,.2,2.84,.2,2763312);for(let t of[-1,1]){e.box(6.22*t,1.4,0,.06,2.5,.1,2763312);for(let n of[-.7,.7])e.cyl(6.28*t,1.4,n,.05,.05,2.4,5,0xc9ccd2)}},bridge:()=>{let{hx:n,hz:r}=t;e.box(0,.3,0,n*2,.6,r*2,0xa9a59c,{tex:`concrete`,top:8026499});for(let t=-r+1;t<r;t+=4)e.box(0,.62,t,.28,.03,2,0xe6e2d3,{ao:1});for(let t of[-1,1]){e.box((n-.15)*t,.72,0,.3,.24,r*2,0xd9d6cc);for(let i=0;i<=8;i++)e.box((n-.15)*t,1.1,-r+.2+i*(r*2-.4)/8,.16,.8,.16,i&1?0xd7263d:0xffffff);e.box((n-.15)*t,1.46,0,.12,.12,r*2,0xffffff)}for(let t of[-3,3])e.box(0,-1.6,t,n*1.7,3.2,.7,0x9a968d,{tex:`concrete`})},stall:()=>{let n=[0xd7263d,2060241,0xffb400,1548382][t.variant%4];for(let t of[-2.4,2.4])for(let n of[-1.4,1.4])e.cyl(t,1.35,n,.06,.06,2.7,5,0xa98a4a);e.box(0,.45,0,4.9,.9,2.2,0xa8743e,{tex:`wood`}),e.box(0,.93,0,5.1,.08,2.4,0xd9b06a,{tex:`wood`}),e.quad([-2.9,2.4,2],[2.9,2.4,2],[2.9,3.05,0],[-2.9,3.05,0],n,{tex:`tarp`,scale:2.4}),e.quad([2.9,2.4,-2],[-2.9,2.4,-2],[-2.9,3.05,0],[2.9,3.05,0],n,{tex:`tarp`,scale:2.4}),e.quad([-2.9,2.38,2],[-2.9,3.03,0],[2.9,3.03,0],[2.9,2.38,2],n,{tex:`tarp`,scale:2.4}),e.quad([2.9,2.38,-2],[2.9,3.03,0],[-2.9,3.03,0],[-2.9,2.38,-2],n,{tex:`tarp`,scale:2.4});let r=[[0xff7a1a,0xffc914,8829002],[0xd7263d,0xf4f4f0,8011680],[8829002,0xd9c79a,0xd7263d],[0xffc914,8829002,0xff7a1a]][t.variant%4];for(let t=0;t<3;t++){let n=-1.6+t*1.6;e.box(n,1.05,.1,1.3,.2,1.7,8016432,{tex:`wood`,tx:1.08});for(let i=0;i<6;i++)e.ball(n-.4+i%3*.4,1.24,-.3+Math.floor(i/3)*.7,.24,r[t],{seg:5})}},cart:()=>{let n=t.variant&1?2060241:1548382;e.box(0,.95,0,1.3,.9,2,n,{tex:`paint`}),e.box(0,1.55,.15,1.2,.34,1.5,0xbfe0ea,{ao:1}),e.box(0,2.1,0,1.5,.1,2.3,0xf4efe0);for(let t of[-.6,.6])for(let n of[-.95,.95])e.box(t,1.75,n,.06,.74,.06,9067316);for(let t of[-1,1])e.cyl(.72*t,.42,-.2,.42,.42,.1,9,2434347,{axis:`x`}),e.sign(`kaki5`,.66*t,.98,0,1.6,.4,Math.PI/2*t);e.cyl(-.3,1.85,-.7,.26,.26,.4,7,0xc9ccd2,{tex:`metal`}),e.box(0,.8,-1.3,.9,.06,.6,9067316)},palm:()=>d9(e,t.variant),tree:()=>l9(e,t.variant),motor:()=>C8.motor(e,t.variant),pagar:()=>C8.pagar(e,t.variant),kursi:()=>C8.kursi(e,t.variant),tong:()=>C8.tong(e,t.variant),jemuran:()=>C8.jemuran(e,t.variant),umbul:()=>C8.umbul(e,t.variant),pole:()=>{e.cyl(0,4,0,.19,.13,8,6,0xa9a59c,{tex:`concrete`}),e.box(0,7.4,0,1.9,.12,.12,6242342),e.box(0,6.8,0,1.3,.1,.1,6242342);for(let t of[-.7,0,.7])e.cyl(t,7.55,0,.05,.05,.2,5,0xe9e9e4);e.box(.26,5.9,0,.34,.7,.34,8357518,{tex:`metal`,scale:.8}),e.box(0,1.5,0,.44,.5,.44,0xffc914)},drum:()=>{e.cyl(0,.65,0,.45,.45,1.3,9,0xd7263d,{tex:`metal`,scale:1,top:9051179});for(let t of[.4,.9])e.cyl(0,t,0,.48,.48,.07,9,0xffc914,{caps:!1})},cone:()=>{e.box(0,.04,0,.6,.08,.6,2302764),e.cyl(0,.44,0,.24,.04,.76,7,0xff6a1a),e.cyl(0,.46,0,.18,.13,.18,7,0xffffff,{caps:!1})},halte:()=>{e.box(0,.1,0,14,.2,3.6,0xb9b5ac,{tex:`concrete`}),e.box(0,3.3,0,14.4,.24,4,1548382,{tex:`metal`,top:3119720});for(let t of[-6.6,-2.2,2.2,6.6])e.box(t,1.7,1.5,.16,3.1,.16,0xe9e9e4);e.box(0,1.8,1.68,13.6,2.2,.08,0x9fc6cf),e.box(0,.62,1.1,12,.1,.5,0xb98a50,{tex:`wood`}),e.sign(`terminal`,0,3.34,-2.06,4.4,.7,Math.PI),e.sign(`terminal`,0,3.34,2.06,4.4,.7)},wreck:()=>{let n=t.variant?9071178:7307144;e.hull([[-4.5,.3,1.3],[4.4,.2,1.3],[4.5,1.4,1.3],[4.1,2.7,1.2],[-4.3,2.9,1.2],[-4.55,1,1.3]],n,{tex:`paint`});for(let t of[-1,1])for(let n=0;n<6;n++){let r=-3.4+n*1.3;e.quad([1.285*t,1.5,r+ +(t>0)],[1.285*t,1.5,r+(t>0?0:1)],[1.24*t,2.4,r+(t>0?0:1)],[1.24*t,2.4,r+ +(t>0)],n===2?9416888:1381659)}e.quad([-1.1,1.4,4.51],[1.1,1.4,4.51],[1.05,2.4,4.22],[-1.05,2.4,4.22],1381659);for(let t of[-1,1])for(let n of[-2.8,2.9])e.cyl(1.18*t,.34,n,.46,.46,.24,8,3813160,{axis:`x`});for(let t=0;t<5;t++)e.box(Math.sin(t*7)*1.31,.8,-3+t*1.5,.02,.5,.6,0x9a4f28,{ao:1})},slab:()=>{e.box(0,.25,0,20,.5,12,0xa9a59c,{tex:`concrete`});for(let t=0;t<9;t++)for(let n of[-5.6,5.6])e.cyl(-9+t*2.25,.95,n,.04,.04,.9,4,9062954)},crane:()=>{for(let t=0;t<26;t+=2.6){for(let n of[-.8,.8])for(let r of[-.8,.8])e.box(n,t+1.3,r,.16,2.6,.16,0xffb400);for(let n of[-1,1])e.push(0,t+1.3,.8*n,0,0,.55*n).box(0,0,0,.1,2.9,.1,0xe09a00).pop(),e.push(.8*n,t+1.3,0,0,.55*n).box(0,0,0,.1,2.9,.1,0xe09a00).pop()}e.box(0,.4,0,3.4,.8,3.4,0xa9a59c,{tex:`concrete`}),e.box(1.5,25.4,.4,1.3,1.5,1.3,0xe9e9e4),e.push(0,26.6,0,-.7);for(let t=-4;t<14;t++)e.box(0,0,t*2,.9,.14,2,0xffb400),t>=0&&e.push(0,.5,t*2,0,t&1?.7:-.7).box(0,0,0,.1,.1,2.2,0xe09a00).pop(),e.box(0,.95,t*2,.14,.14,2,0xffb400);e.box(0,-.9,-7,1.6,1.8,2,9407363,{tex:`concrete`}),e.box(0,-4,21,.06,8,.06,1513244),e.box(0,-8.4,21,1.6,.8,1.6,0xa9683e,{tex:`wood`}),e.pop()},sandpile:()=>{e.cyl(0,1.1,0,3.2,.3,2.2,9,0xd9b677,{tex:`dirt`}),e.cyl(2.2,.5,1.4,1.6,.2,1,7,0xcfa968,{tex:`dirt`})},gapura:()=>{let n=t.variant===2?2051742:0xd7263d,r=t.hx;e.box(0,.4,0,r*2.3,.8,r*2.3,0xd9d3c4,{tex:`concrete`}),e.box(0,2.9,0,r*1.7,4.4,r*1.7,0xf4f4f0,{tex:`brick`});for(let t of[1.3,2.9,4.5])e.box(0,t,0,r*1.9,.5,r*1.9,n);if(e.box(0,5.3,0,r*2.2,.3,r*2.2,n),e.box(0,5.7,0,r*1.5,.6,r*1.5,0xffc914,{tx:.6,tz:.6}),e.cyl(0,6.3,0,.22,.02,.8,5,0xffc914),t.variant===0){let n=Math.abs(t.x)*2;e.box(n/2,5.4,0,n,.9,.5,0xd7263d);for(let t of[1,-1])e.sign(`kampung`,n/2,5.45,.28*t,6.4,1.1,t>0?0:Math.PI)}if(t.variant===2&&t.z>-20){e.box(0,5.6,-4,.5,.9,8,2051742);for(let t of[1,-1])e.sign(`pasar`,.28*t,5.65,-4,5.6,1.05,Math.PI/2*t)}},watertower:()=>{for(let t of[-1.8,1.8])for(let n of[-1.8,1.8])e.box(t,3.6,n,.28,7.2,.28,8357518);for(let t of[2,4.6])e.box(0,t,1.8,3.8,.14,.14,8357518),e.box(0,t,-1.8,3.8,.14,.14,8357518),e.box(1.8,t,0,.14,.14,3.8,8357518),e.box(-1.8,t,0,.14,.14,3.8,8357518);e.cyl(0,7.3,0,2.6,2.6,.24,10,6975608),e.cyl(0,9,0,2.1,2.1,3.2,10,0xff8a1e,{tex:`metal`}),e.cyl(0,11,0,2.2,.3,.9,10,0xd96a10)},saung:()=>{for(let t of[-2.1,2.1])for(let n of[-2.1,2.1])e.cyl(t,1.3,n,.12,.1,2.6,5,9203015);e.box(0,.9,0,4.8,.16,4.8,0xb98a50,{tex:`wood`}),e.cyl(0,3.3,0,4,.2,1.9,4,0xb79a58,{tex:`thatch`,scale:1.6}),e.push(6.5,-.2,3,.4),e.box(0,1.1,0,.1,2.2,.1,9203015),e.box(0,1.5,0,1.7,.1,.1,9203015),e.box(0,1.35,0,.7,.8,.3,0xd7263d),e.ball(0,2,0,.24,0xd9c79a,{seg:6}),e.cyl(0,2.25,0,.55,.03,.34,8,0xc9a24a,{tex:`thatch`}),e.pop()},billboard:()=>{for(let t of[-2.4,2.4])e.cyl(t,2.9,0,.14,.14,6,6,8357518);e.box(0,7.2,0,7.2,3.7,.24,3817286,{ao:1}),e.sign(`ad${t.variant%3}`,0,7.2,.15,6.9,3.4),e.sign(`ad${(t.variant+1)%3}`,0,7.2,-.15,6.9,3.4,Math.PI);for(let t of[-2,0,2])e.box(t,9.2,.5,.3,.14,.5,0xfff3c4)},pos:()=>{for(let t of[-1.4,1.4])for(let n of[-1.4,1.4])e.box(t,1.4,n,.14,2.8,.14,6242342);e.box(0,.5,0,3.2,.2,3.2,0xb98a50,{tex:`wood`}),e.box(0,1.3,-1.5,3.1,1.5,.1,1548382,{tex:`wood`});for(let t of[-1,1])e.box(1.5*t,.95,0,.1,.8,3,1548382,{tex:`wood`});f9(e,3.2,3.2,2.8,1,.5,0xa94428),e.cyl(1,1.9,1.45,.13,.13,.9,6,9203015)}})[t.kind]()}var h9=18,g9=117;function _9(e,t,n,r,i){let a=new c(i),o=[],s=[],l=[],u=[];for(let i=0;i<e;i++){let e=a.range(0,6.28),i=Math.sqrt(a.next())*n,c=Math.cos(e)*i,d=Math.sin(e)*i,f=a.range(0,6.28),p=a.range(.15,.6),m=t*a.range(.6,1.1),h=r*a.range(.7,1.2),g=Math.cos(f),_=Math.sin(f),v=-_,y=o.length/3;for(let[e,t]of[[0,1],[.5,.72],[1,0]]){let n=e*e*p*m,r=m*(e-.12*e*e);for(let i of t>0?[-1,1]:[0])o.push(c+g*i*h*t+v*n,r,d+_*i*h*t+g*n),s.push(-v*.8+g*i*.5,.55+e*.3,-g*.8+_*i*.5),l.push(e)}u.push(y,y+1,y+2,y+1,y+3,y+2,y+2,y+3,y+4)}let d=new es;return d.setAttribute(`position`,new ho(o,3)),d.setAttribute(`normal`,new ho(s,3)),d.setAttribute(`h`,new ho(l,1)),d.setIndex(u),d}var v9=class{arena;q;group=new Si;drawn=0;chunks=[];mats=[];constructor(e,t){this.arena=e,this.q=t;let n=e=>{let n=new su({name:e?`padi`:`rumput`,side:2,defines:{...w2(),...e?{RICE:``}:{},...t.lights?{LIGHTS:``}:{}},uniforms:{...Y,uRange:{value:t.grassRange*(e?1.35:1)}},vertexShader:`attribute vec4 iA, iB; attribute float h; varying vec3 vP, vN, vC; varying float vH; uniform float uTime, uRange; uniform vec4 uCars[6]; uniform sampler2D uNoise;
          void main(){
            float c = cos(iA.w), s = sin(iA.w); mat2 R = mat2(c, -s, s, c); vec3 p = position; p.xz = R * p.xz; vec3 n = normal; n.xz = R * n.xz;
            float d = distance(iA.xyz, cameraPosition), k = iB.x * (1. - smoothstep(uRange * .72, uRange, d)); p *= vec3(mix(1., 1.9, smoothstep(12., uRange, d)), 1., mix(1., 1.9, smoothstep(12., uRange, d))) * k;
            vec3 w = iA.xyz + p; float q = h * h * k;
            float g1 = textureLod(uNoise, iA.xz * .012 - uTime * vec2(.021, .013), 0.).r; // hembusan angin yang berjalan
            float a = uTime * 2.3 + iA.x * .4 + iA.z * .3; w.xz += vec2(.9, .45) * q * (g1 * 1.5 - .5 + sin(a) * .12) * .55;
            for (int i = 0; i < 6; i++) { vec2 v = iA.xz - uCars[i].xz; float l = length(v), r = uCars[i].w < 0. ? 0. : 2.3; if (l > r || abs(uCars[i].y - iA.y) > 3.) continue;
              float f = smoothstep(r, r * .45, l); w.xz += v / max(l, .05) * f * h * .5 * k; w.y -= p.y * f * .82; } // rebah dilindas
            vP = w; vH = h; vN = normalize(mix(n, vec3(0., 1., 0.), .55)); vC = iB.yzw; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,fragmentShader:`varying vec3 vP, vN, vC; varying float vH; ${y2} ${b2}
          void main(){ vec3 V = normalize(cameraPosition - vP), N = normalize(vN); if (dot(N, V) < -.2) N = normalize(N + V * .6);
            vec3 alb = vC * mix(.42, 1.12, vH);
            #ifdef RICE
              alb = mix(alb, vec3(.42, .3, .07), smoothstep(.7, 1., vH) * .6);
            #endif
            float sh = sunShadow(vP, vec3(0., 1., 0.)), op = skyOpen(vP + vec3(0., .3, 0.)), ao = mix(.3, 1., vH) * op;
            vec3 c = alb * uSunCol * sh * clamp(dot(N, uSun) * .75 + .25, 0., 1.) * mix(.45, 1., vH);
            float back = pow(clamp(dot(V, -normalize(uSun + N * .3)), 0., 1.), 3.) * 1.7 + .2; c += alb * vec3(1.5, 1.35, .55) * uSunCol * sh * back * vH * .62;
            c += alb * envAt(N, 1.) * ao + alb * blastLight(vP, N);
            vec3 H = normalize(uSun + V); c += uSunCol * sh * pow(clamp(dot(N, H), 0., 1.), 26.) * .05 * vH;
            if (uDebugG == 1) c = alb; else if (uDebugG == 2) c = N * .25 + .25; else if (uDebugG == 3) c = vec3(.6); else if (uDebugG == 4) c = vec3(ao * ao); else if (uDebugG == 5) c = vec3(sh); else if (uDebugG == 6) c = alb * vec3(1.5, 1.35, .55) * uSunCol * sh * back * vH * .62; else c = aerial(c, vP, cameraPosition);
            gl_FragColor = vec4(c, 1.); }`.replace(`void main(){ vec3 V`,`uniform int uDebug;
#define uDebugG uDebug
void main(){ vec3 V`)});return this.mats.push(n),n},r=n(!1),i=n(!0),a=t.grass<1;this.fill(_9(a?6:10,.46,.44,.036,3),r,t.grass,!1),this.fill(_9(a?7:11,.82,.16,.026,9),i,Math.min(4.4,1.6+t.grass*.7),!0)}fill(e,t,n,r){let i=this.arena,a=new c(r?71:70),o=(e,t)=>i.near(e,t).some(n=>{let r=i.props[n];if(r.ghost||r.y>i.terrain(e,t)+1||r.kind===`tree`||r.kind===`palm`)return!1;let a=e-r.x,o=t-r.z;return Math.abs(a*r.cos-o*r.sin)<r.hx+.1&&Math.abs(a*r.sin+o*r.cos)<r.hz+.1});for(let s=-117;s<g9;s+=h9)for(let c=-117;c<g9;c+=h9){let l=[],u=[],d=Math.round(324*n);for(let e=0;e<d;e++){let e=c+a.next()*h9,t=s+a.next()*h9,n=i.zone(e,t);if(Math.max(Math.abs(e),Math.abs(t))>g9)continue;let d=n===`sawah`&&((e-36)%9<1.6||(t-30)%15<1.6),f=1;if(r){if(n!==`sawah`||d)continue}else{if(n===`sawah`?!d:n===`river`?i.terrain(e,t)<-.7:n===`dirt`?a.next()>.16:n!==`grass`)continue;(n===`dirt`||n===`river`)&&(f=.75);for(let[n,r]of[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]]){let a=i.zone(e+n,t+r);(a===`road`||a===`paving`||a===`concrete`)&&(f*=.62)}f*=.62+.75*(.5+.5*Math.sin(e*.11+2)*Math.cos(t*.093))+a.range(-.12,.2)}if(o(e,t))continue;let p=r?Math.round(e/.42)*.42+a.range(-.05,.05):e,m=r?Math.round(t/.34)*.34+a.range(-.05,.05):t;l.push(p,i.terrain(p,m)-.03,m,a.range(0,6.28));let h=Math.max(0,Math.sin(e*.043+1)*Math.sin(t*.051))*.7+a.range(0,.25),g=a.range(.82,1.18);r?u.push(a.range(.85,1.12),(.15+h*.1)*g,(.27+h*.04)*g,.035*g):u.push(f,(.088+h*.13)*g,(.178+h*.05)*g,(.03+h*.018)*g)}if(!l.length)continue;let f=new sd;for(let[t,n]of Object.entries(e.attributes))f.setAttribute(t,n);f.setIndex(e.index),f.setAttribute(`iA`,new Es(new Float32Array(l),4)),f.setAttribute(`iB`,new Es(new Float32Array(u),4));let p=l.length/4,m=c+h9/2,h=s+h9/2,g=0;for(let e=1;e<l.length;e+=4)g+=l[e]/p;f.boundingSphere=new yo(new z(m,g,h),h9*.85),f.instanceCount=p;let _=new Cs(f,t);_.layers.set(s8.grass),_.name=r?`padi`:`rumput`,this.group.add(_),this.chunks.push({mesh:_,geo:f,x:m,z:h,n:p,range:this.q.grassRange*(r?1.35:1)})}}update(e,t){this.drawn=0;for(let n of this.chunks){let r=Math.hypot(n.x-e,n.z-t)-h9*.7;if(n.mesh.visible=r<n.range,!n.mesh.visible)continue;let i=r<12?1:Math.max(.34,1-(r-12)/(n.range-12)*.8);n.geo.instanceCount=Math.ceil(n.n*i),this.drawn+=n.geo.instanceCount}}dispose(){for(let e of this.chunks)e.geo.dispose();for(let e of this.mats)e.dispose();this.group.removeFromParent()}},y9=`
  uniform sampler2D uDepth; uniform mat4 uInvP; uniform vec2 uNF;
  float lin(float d) { return uNF.x * uNF.y / (uNF.y - d * (uNF.y - uNF.x)); }
  vec3 viewPos(vec2 uv) { float d = texture2D(uDepth, uv).r; vec4 p = uInvP * vec4(uv * 2. - 1., d * 2. - 1., 1.); return p.xyz / p.w; }
  // pola acak 4x4 yang hilang setelah dihaluskan 4x4
  float dither4(vec2 p) { ivec2 i = ivec2(p) & 3; int k = i.x + i.y * 4; float m[16] = float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.); return (m[k] + .5) / 16.; }
`,b9=(e,t,n={})=>new su({depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:s2,fragmentShader:`#define TEX(s, u) textureLod(s, u, 0.)
${e.replace(/\btexture2D\(/g,`TEX(`)}`,uniforms:t,defines:n}),x9=class{r;q;shadow;depthMat;retro=!1;w=0;h=0;main;pre;ao;aoB;fog;fogB;shaft;shaftB;ldr;mid;mips=[];ups=[];m={};d={uDepth:{value:null},uInvP:{value:new V},uNF:{value:new R(.3,1200)}};invV={value:new V};sunUv={value:new z};type;grade={uExposure:{value:.6},uHurt:{value:0},uFade:{value:1}};calls=0;triangles=0;constructor(e,t,n,r){this.r=e,this.q=t,this.shadow=n,this.depthMat=r;let i=e.extensions.has(`EXT_color_buffer_float`)||e.extensions.has(`EXT_color_buffer_half_float`);this.type=i?k:C,this.build()}setQuality(e){this.q=e;for(let e of Object.values(this.m))e.dispose();this.build();let{w:t,h:n}=this;this.w=0,t&&this.resize(t,n)}build(){let e=this.q,t=this.d,n=()=>({value:null});this.m={},this.m.ao=b9(`varying vec2 vUv; uniform vec2 uPx; uniform float uProj; ${y9}
      vec3 nrm(vec2 uv, vec3 p) { vec3 l = p - viewPos(uv - vec2(uPx.x, 0.)), r = viewPos(uv + vec2(uPx.x, 0.)) - p, b = p - viewPos(uv - vec2(0., uPx.y)), t = viewPos(uv + vec2(0., uPx.y)) - p;
        vec3 dx = abs(l.z) < abs(r.z) ? l : r, dy = abs(b.z) < abs(t.z) ? b : t; return normalize(cross(dx, dy) + vec3(0., 0., 1e-6)); }
      void main(){
        float dz = texture2D(uDepth, vUv).r; if (dz >= 1.) { gl_FragColor = vec4(1.); return; }
        vec3 P = viewPos(vUv), N = nrm(vUv, P), Vd = normalize(-P); float R = 1.9, rad = clamp(R * uProj / -P.z, 3., 110.);
        float n0 = dither4(gl_FragCoord.xy), n1 = fract(n0 * 7.31 + .37), vis = 0.;
        for (int s = 0; s < SLICES; s++) {
          float ph = (float(s) + n0) * 3.14159 / float(SLICES); vec2 om = vec2(cos(ph), sin(ph)); vec3 D = vec3(om, 0.), O = D - dot(D, Vd) * Vd, ax = normalize(cross(D, Vd) + vec3(1e-6));
          vec3 pn = N - ax * dot(N, ax); float ln = max(length(pn), 1e-4), sg = sign(dot(O, pn)), cn = clamp(dot(pn, Vd) / ln, 0., 1.), n = sg * acos(cn), hz[2];
          for (int k = 0; k < 2; k++) { float side = float(k) * 2. - 1., lo = cos(side * 1.5708 + n), ch = lo;
            for (int j = 0; j < STEPS; j++) { float t = (float(j) + n1) / float(STEPS); t = t * t + .5 / rad; vec3 S = viewPos(vUv + side * t * rad * om * uPx) - P; float l2 = dot(S, S), fall = clamp(1.15 - l2 / (R * R), 0., 1.);
              ch = max(ch, mix(lo, dot(S, Vd) * inversesqrt(l2 + 1e-6), fall)); }
            hz[k] = n + clamp(side * acos(clamp(ch, -1., 1.)) - n, -1.5708, 1.5708); }
          vis += ln * (cn + 2. * hz[0] * sin(n) - cos(2. * hz[0] - n) + cn + 2. * hz[1] * sin(n) - cos(2. * hz[1] - n)) * .25; }
        vis = clamp(vis / float(SLICES), 0., 1.); vis = mix(vis, 1., smoothstep(70., 120., -P.z));
        gl_FragColor = vec4(pow(vis, 1.35), 0., 0., 1.); }`,{...t,uPx:{value:new R},uProj:{value:1}},{SLICES:Math.max(1,e.aoSlices),STEPS:Math.max(1,e.aoSteps)});let r=`varying vec2 vUv; uniform sampler2D uSrc; uniform vec2 uTx; uniform float uTol; ${y9}
      void main(){ float z = lin(texture2D(uDepth, vUv).r), w = 0.; vec4 s = vec4(0.);
        for (int y = -2; y < 2; y++) for (int x = -2; x < 2; x++) { vec2 u = vUv + (vec2(x, y) + .5) * uTx; float k = exp(-abs(lin(texture2D(uDepth, u).r) - z) / (z * uTol + .05)) + 1e-4; s += texture2D(uSrc, u) * k; w += k; }
        gl_FragColor = s / w; }`;this.m.aoBlur=b9(r,{...t,uSrc:n(),uTx:{value:new R},uTol:{value:.03}}),this.m.fogBlur=b9(r,{...t,uSrc:n(),uTx:{value:new R},uTol:{value:.12}}),this.m.fog=b9(`varying vec2 vUv; precision highp sampler2DShadow; uniform sampler2DShadow uShS, uShD; uniform mat4 uShSM, uShDM, uInvV; uniform sampler2D uNoise, uSky; uniform vec3 uSun, uSunCol; uniform float uTime; uniform vec4 uLp[2]; uniform vec3 uLc[2]; ${y9} ${p2}
      // kepadatan: tipis di mana-mana, tebal di kali dan sawah, bergerak bersama angin
      float dens(vec3 p) {
        float n = texture2D(uNoise, p.xz * .0125 + vec2(uTime * .006, p.y * .03)).r * .65 + texture2D(uNoise, p.xz * .043 - vec2(uTime * .011, p.y * .07)).g * .35; n = smoothstep(.36, .72, n);
        float river = exp(-pow((p.z + 58.5) / 11., 2.)) * exp(-max(0., p.y + 1.7) * .55), rice = smoothstep(28., 40., p.x) * smoothstep(90., 78., p.x) * smoothstep(22., 34., p.z) * smoothstep(90., 78., p.z) * exp(-max(0., p.y - .6) * .6);
        return (.0009 + .0024 * n) * exp(-max(0., p.y) * .06) + (river * .03 + rice * .016) * (.25 + n); }
      void main(){
        vec3 P = viewPos(vUv); float L = min(length(P), 150.); vec3 o = uInvV[3].xyz, rd = normalize(mat3(uInvV) * P);
        float j = dither4(gl_FragCoord.xy), T = 1., mu = dot(rd, uSun), prev = 0.; vec3 s = vec3(0.);
        const float g = .72; float ph = .25 * (1. - g * g) / pow(max(1e-3, 1. + g * g - 2. * g * mu), 1.5) * .62 + .25 * .38 * 1.4;
        vec3 amb = texture2D(uSky, vec2(.5, .86)).rgb * .26 + texture2D(uSky, skyUv(normalize(vec3(rd.x, .12, rd.z)))).rgb * .08;
        for (int i = 0; i < STEPS; i++) {
          float t = (float(i) + j) / float(STEPS); t = t * t * L; float dt = (float(i) + 1.) / float(STEPS); dt = dt * dt * L - prev; prev += dt; vec3 p = o + rd * t;
          float d = dens(p); vec3 a = (uShSM * vec4(p, 1.)).xyz, b = (uShDM * vec4(p, 1.)).xyz; float sh = textureLod(uShS, vec3(a.xy, a.z - .0005), 0.); vec3 q = abs(b - .5); if (max(q.x, max(q.y, q.z)) < .498) sh *= textureLod(uShD, vec3(b.xy, b.z - .0005), 0.);
          vec3 li = uSunCol * sh * ph * 1.35 + amb;
          for (int k = 0; k < 2; k++) { if (uLp[k].w > 0.) { vec3 v = uLp[k].xyz - p; li += uLc[k] * .5 / (1. + dot(v, v) * .16); } }
          float e = exp(-d * dt); s += T * li * (1. - e); T *= e; }
        gl_FragColor = vec4(s, T); }`,{...t,uInvV:this.invV,uNoise:Y.uNoise,uSky:Y.uSky,uSun:Y.uSun,uSunCol:Y.uSunCol,uTime:Y.uTime,uShS:Y.uShS,uShD:Y.uShD,uShSM:Y.uShSM,uShDM:Y.uShDM,uLp:Y.uLp,uLc:Y.uLc},{STEPS:Math.max(1,e.fogSteps)}),this.m.mid=b9(`varying vec2 vUv; uniform sampler2D uSrc, uFog; uniform vec2 uFogTx; uniform int uDebug; ${y9}
      vec4 fogUp(vec2 uv) { // pembesaran yang menghormati tepi: kabut tidak bocor melewati siluet
        float z = lin(texture2D(uDepth, uv).r), w = 0.; vec4 s = vec4(0.); vec2 b = floor(uv / uFogTx - .5), f = uv / uFogTx - .5 - b;
        for (int i = 0; i < 4; i++) { vec2 o = vec2(i & 1, i >> 1), u = (b + o + .5) * uFogTx, k2 = mix(1. - f, f, o); float k = (k2.x * k2.y + .001) / (abs(lin(texture2D(uDepth, u).r) - z) / (z * .08 + .1) + .05); s += texture2D(uFog, u) * k; w += k; } return s / w; }
      void main(){ vec3 c = texture2D(uSrc, vUv).rgb;
        #ifdef FOG
          vec4 f = fogUp(vUv); if (uDebug == 0) c = c * f.a + f.rgb; else if (uDebug == 7) c = f.rgb;
        #endif
        gl_FragColor = vec4(c, 1.); }`,{...t,uSrc:n(),uFog:n(),uFogTx:{value:new R(1,1)},uDebug:Y.uDebug},e.fogSteps?{FOG:``}:{}),this.m.mask=b9(`varying vec2 vUv; uniform sampler2D uSrc; uniform vec3 uSunUv; uniform float uAspect; ${y9}
      void main(){ float sky = step(1., texture2D(uDepth, vUv).r); vec2 d = (vUv - uSunUv.xy) * vec2(uAspect, 1.); vec3 c = min(texture2D(uSrc, vUv).rgb, vec3(14.)); gl_FragColor = vec4(c * sky * smoothstep(.62, .0, length(d)), 1.); }`,{...t,uSrc:n(),uSunUv:this.sunUv,uAspect:{value:1}}),this.m.shaft=b9(`varying vec2 vUv; uniform sampler2D uSrc; uniform vec3 uSunUv; uniform float uLen;
      void main(){ vec2 d = (uSunUv.xy - vUv) * uLen; vec3 s = vec3(0.); float w = 1., t = 0.; ivec2 i = ivec2(gl_FragCoord.xy) & 3; float j = float((i.x * 5 + i.y * 7) & 15) / 16.;
        for (int k = 0; k < 12; k++) { s += texture2D(uSrc, vUv + d * (float(k) + j) / 12.).rgb * w; t += w; w *= .9; } gl_FragColor = vec4(s / t, 1.); }`,{uSrc:n(),uSunUv:this.sunUv,uLen:{value:.9}}),this.m.down=b9(`varying vec2 vUv; uniform sampler2D uSrc; uniform vec2 uTx; uniform float uFirst;
      vec3 s(vec2 o) { vec3 c = texture2D(uSrc, vUv + o * uTx).rgb; if (uFirst > .5) { c = min(c, vec3(40.)); c /= 1. + max(c.r, max(c.g, c.b)) * .12; } return c; }
      void main(){ vec3 c = s(vec2(0.)) * .25 + (s(vec2(-1., -1.)) + s(vec2(1., -1.)) + s(vec2(-1., 1.)) + s(vec2(1., 1.))) * .125 + (s(vec2(-2., 0.)) + s(vec2(2., 0.)) + s(vec2(0., -2.)) + s(vec2(0., 2.))) * .0625;
        if (uFirst > .5) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(1.3, 4.2, l) * .92 + .03; } gl_FragColor = vec4(c, 1.); }`,{uSrc:n(),uTx:{value:new R},uFirst:{value:0}}),this.m.up=b9(`varying vec2 vUv; uniform sampler2D uSrc, uAdd; uniform vec2 uTx; uniform float uK;
      void main(){ vec3 c = vec3(0.); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) c += texture2D(uSrc, vUv + vec2(x, y) * uTx).rgb * float((2 - abs(x)) * (2 - abs(y))); gl_FragColor = vec4(c / 16. * uK + texture2D(uAdd, vUv).rgb, 1.); }`,{uSrc:n(),uAdd:n(),uTx:{value:new R},uK:{value:1}}),this.m.out=b9(`varying vec2 vUv; uniform sampler2D uSrc, uShaft, uBloom; uniform float uExposure, uHurt, uFade, uShaftK, uTime, uRetro; uniform int uDebug;
      // kurva filmik ACES (penyesuaian Stephen Hill): bayangan padat, sorotan lembut seperti film
      vec3 filmic(vec3 c) {
        c = mat3(.59719, .07600, .02840, .35458, .90834, .13383, .04823, .01566, .83777) * c;
        c = (c * (c + .0245786) - .000090537) / (c * (.983729 * c + .4329510) + .238081);
        return clamp(mat3(1.60475, -.10208, -.00327, -.53108, 1.10813, -.07276, -.07367, -.00605, 1.07602) * c, 0., 1.); }
      float g(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){
        vec2 uv = vUv; vec3 c = texture2D(uSrc, uv).rgb;
        if (uDebug == 7) c += texture2D(uShaft, uv).rgb * uShaftK;
        if (uDebug == 0) { c += texture2D(uShaft, uv).rgb * uShaftK; c = c + texture2D(uBloom, uv).rgb * .042; }
        if (uDebug == 0 || uDebug == 6 || uDebug == 7) { c *= uExposure;
          vec2 v = uv - .5; c *= 1. - dot(v, v) * .62; c = filmic(c * 1.55); c = mix(c, c * c * (3. - 2. * c), .22); // kontras film
          float l = dot(c, vec3(.2126, .7152, .0722)); c = mix(vec3(l), c, 1.14); c = mix(c, c * vec3(1.05, 1., .9), .8) ; c += vec3(-.004, .0, .008) * (1. - l); // bayangan sedikit kebiruan, sorotan hangat
          c = mix(c, vec3(l) * vec3(1.1, .5, .45), uHurt * .45); }
        c *= uFade; c = clamp(c, 0., 1.); c = mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1. / 2.4)) - .055, step(.0031308, c));
        if (uRetro > .5) { ivec2 p = ivec2(gl_FragCoord.xy) & 3; float m[16] = float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.); c = floor(c * 31. + (m[p.x + p.y * 4] + .5) / 16.) / 31.; }
        else c += (g(gl_FragCoord.xy + fract(uTime) * 61.) - .5) * .018;
        gl_FragColor = vec4(c, 1.); }`,{uSrc:n(),uShaft:{value:x2},uBloom:n(),uShaftK:{value:0},uTime:Y.uTime,uRetro:{value:0},uDebug:Y.uDebug,...this.grade}),this.m.fxaa=b9(`varying vec2 vUv; uniform sampler2D uSrc; uniform vec2 uTx;
      float L(vec3 c) { return dot(c, vec3(.299, .587, .114)); }
      void main(){ vec3 m = texture2D(uSrc, vUv).rgb; float a = L(texture2D(uSrc, vUv + vec2(-1., -1.) * uTx).rgb), b = L(texture2D(uSrc, vUv + vec2(1., -1.) * uTx).rgb), c = L(texture2D(uSrc, vUv + vec2(-1., 1.) * uTx).rgb), d = L(texture2D(uSrc, vUv + vec2(1., 1.) * uTx).rgb), e = L(m);
        float lo = min(e, min(min(a, b), min(c, d))), hi = max(e, max(max(a, b), max(c, d))); if (hi - lo < max(.035, hi * .11)) { gl_FragColor = vec4(m, 1.); return; }
        vec2 g = vec2(-((a + b) - (c + d)), (a + c) - (b + d)); float r = max((a + b + c + d) * .03125, .0078); g = clamp(g / (min(abs(g.x), abs(g.y)) + r), -8., 8.) * uTx;
        vec3 A = .5 * (texture2D(uSrc, vUv + g * (1. / 3. - .5)).rgb + texture2D(uSrc, vUv + g * (2. / 3. - .5)).rgb), B = A * .5 + .25 * (texture2D(uSrc, vUv - g * .5).rgb + texture2D(uSrc, vUv + g * .5).rgb); float l = L(B);
        gl_FragColor = vec4(l < lo || l > hi ? A : B, 1.); }`,{uSrc:n(),uTx:{value:new R}})}resize(e,t){if(e=Math.max(8,Math.round(e)),t=Math.max(8,Math.round(t)),e===this.w&&t===this.h)return;this.w=e,this.h=t;let n=this.q,r=this.type;for(let e of[this.main,this.pre,this.ao,this.aoB,this.fog,this.fogB,this.shaft,this.shaftB,this.ldr,this.mid,...this.mips,...this.ups])e?.depthTexture?.dispose(),e?.dispose();let i=(e,t,n={})=>new yr(Math.max(2,Math.round(e)),Math.max(2,Math.round(t)),{type:r,depthBuffer:!1,minFilter:b,magFilter:b,generateMipmaps:!1,...n});this.main=i(e,t,{depthBuffer:!0,samples:this.retro?0:n.msaa}),this.pre=i(e,t,{type:C,depthBuffer:!0}),this.pre.depthTexture=new vc(e,t,ee),this.d.uDepth.value=this.pre.depthTexture;let a=e*t>1e6||n.aoSlices<2?2:1;this.ao=i(e/a,t/a,{type:C}),this.aoB=i(e/a,t/a,{type:C}),this.fog=i(e/n.fogDiv,t/n.fogDiv),this.fogB=i(e/n.fogDiv,t/n.fogDiv),this.shaft=i(e/4,t/4),this.shaftB=i(e/4,t/4),this.ldr=i(e,t,{type:C}),this.mid=i(e,t),this.mips=[],this.ups=[];for(let r=0;r<n.bloom;r++){let n=2**(r+1);if(Math.min(e,t)/n<6)break;this.mips.push(i(e/n,t/n)),this.ups.push(i(e/n,t/n))}Y.uRes.value.set(e,t)}render(e,t){let{r:n,q:r,m:i}=this,a=t.layers.mask;this.calls=this.triangles=0;let o=()=>{this.calls+=n.info.render.calls,this.triangles+=n.info.render.triangles};this.d.uInvP.value.copy(t.projectionMatrixInverse),this.d.uNF.value.set(t.near,t.far),this.invV.value.copy(t.matrixWorld),n.autoClear=!0,u4(r)&&(t.layers.set(s8.static),t.layers.enable(s8.dynamic),e.overrideMaterial=this.depthMat,n.setRenderTarget(this.pre),n.render(e,t),o(),e.overrideMaterial=null),Y.uAo.value=x2,r.aoSlices>0&&(i.ao.uniforms.uPx.value.set(1/this.w,1/this.h),i.ao.uniforms.uProj.value=this.h/2*t.projectionMatrix.elements[5],o2(n,i.ao,this.ao),i.aoBlur.uniforms.uSrc.value=this.ao.texture,i.aoBlur.uniforms.uTx.value.set(1/this.ao.width,1/this.ao.height),o2(n,i.aoBlur,this.aoB),Y.uAo.value=this.aoB.texture);let s=u4(r),c=i.out.uniforms;t.layers.enableAll(),s&&t.layers.disable(s8.glass),n.setRenderTarget(this.main),n.render(e,t),o();let l=this.main;if(s){let a=i.mid.uniforms;r.fogSteps>0&&(o2(n,i.fog,this.fog),i.fogBlur.uniforms.uSrc.value=this.fog.texture,i.fogBlur.uniforms.uTx.value.set(1/this.fog.width,1/this.fog.height),o2(n,i.fogBlur,this.fogB),a.uFog.value=this.fogB.texture,a.uFogTx.value.set(1/this.fogB.width,1/this.fogB.height)),a.uSrc.value=this.main.texture,o2(n,i.mid,this.mid),Y.uScene.value=this.main.texture,t.layers.set(s8.glass),n.autoClear=!1,Y.uDebug.value===0&&(n.setRenderTarget(this.mid),n.render(e,t),o()),n.autoClear=!0,l=this.mid}if(t.layers.mask=a,c.uShaftK.value=0,r.shafts){let e=this.sunUv.value.copy(Y.uSun.value).multiplyScalar(400).add(t.position).project(t),r=t.getWorldDirection(new z).dot(Y.uSun.value),a=En.smoothstep(r,.25,.75);e.x=e.x*.5+.5,e.y=e.y*.5+.5,a>.01&&(i.mask.uniforms.uSrc.value=l.texture,i.mask.uniforms.uAspect.value=t.aspect,o2(n,i.mask,this.shaft),i.shaft.uniforms.uSrc.value=this.shaft.texture,i.shaft.uniforms.uLen.value=.92,o2(n,i.shaft,this.shaftB),i.shaft.uniforms.uSrc.value=this.shaftB.texture,i.shaft.uniforms.uLen.value=.14,o2(n,i.shaft,this.shaft),c.uShaft.value=this.shaft.texture,c.uShaftK.value=a*.02)}if(c.uBloom.value=S9,this.mips.length){let e=l.texture,t=this.w,r=this.h;this.mips.forEach((a,o)=>{i.down.uniforms.uSrc.value=e,i.down.uniforms.uFirst.value=+(o===0),i.down.uniforms.uTx.value.set(1/t,1/r),o2(n,i.down,a),e=a.texture,t=a.width,r=a.height});let a=this.mips[this.mips.length-1];for(let e=this.mips.length-2;e>=0;e--)i.up.uniforms.uSrc.value=a.texture,i.up.uniforms.uAdd.value=this.mips[e].texture,i.up.uniforms.uK.value=.85,i.up.uniforms.uTx.value.set(1/a.width,1/a.height),o2(n,i.up,this.ups[e]),a=this.ups[e];c.uBloom.value=a.texture}c.uSrc.value=l.texture,c.uRetro.value=+!!this.retro,r.fxaa&&!this.retro?(o2(n,i.out,this.ldr),i.fxaa.uniforms.uSrc.value=this.ldr.texture,i.fxaa.uniforms.uTx.value.set(1/this.w,1/this.h),o2(n,i.fxaa,null)):o2(n,i.out,null),this.shadow}get depth(){return u4(this.q)?this.d.uDepth.value:null}},S9=(()=>{let e=new Ts(new Uint8Array([0,0,0,255]),1,1);return e.needsUpdate=!0,e})(),C9=class e{r;arena;scene=new ra;cam=new ad(60,1,.3,1200);q;arenaView;pipe;sky;shadow;grass;scale=1;ratio=1;broken=!1;constructor(e,t,n){this.r=e,this.arena=t,this.q=f4[n]}static async create(t,n,r,i){let a=new __({canvas:t,antialias:!1,powerPreference:`high-performance`,stencil:!1});a.toneMapping=0,a.setPixelRatio(1);let o=new e(a,n,r),s=o.q;a.debug.onShaderError=(e,t,n,r)=>{o.broken=!0,console.error(`Shader gagal:`,e.getProgramInfoLog(t),e.getShaderInfoLog(n),e.getShaderInfoLog(r))},function(e){vy=e}(s.detail);let c=await dy(s.tex,Math.min(r===2?8:4,a.capabilities.getMaxAnisotropy()),e=>i(e*.72,`Mengecat angkot...`));(function(e){Y.uAlb.value=e.albedo,Y.uNor.value=e.normal,Y.uOrm.value=e.orm,Y.uNoise.value=e.noise})(c),C2(512),a4(s),Y.uAo.value=x2,function(e){o8.solid=i4(`solid`),o8.cut=i4(`cut`),o8.sign=i4(`sign`,{uMap:{value:e}}),o8.far=i4(`far`)}(function(){let e=document.createElement(`canvas`);e.width=py,e.height=my;let t=e.getContext(`2d`);t.clearRect(0,0,py,my),t.textAlign=`center`,t.textBaseline=`middle`;let n=0,r=0,i=0,a=Object.entries(_y).sort((e,t)=>t[1].h-e[1].h);for(let[e,o]of a){if(n+o.w>py&&(n=0,r+=i,i=0),i=Math.max(i,o.h),t.save(),t.beginPath(),t.rect(n,r,o.w,o.h),t.clip(),t.fillStyle=o.bg,t.fillRect(n,r,o.w,o.h),o.style===`stripe`){t.fillStyle=`rgba(255,255,255,0.10)`;for(let e=-o.h;e<o.w;e+=48)t.beginPath(),t.moveTo(n+e,r+o.h),t.lineTo(n+e+24,r+o.h),t.lineTo(n+e+24+o.h,r),t.lineTo(n+e+o.h,r),t.fill()}if(o.style===`check`){t.fillStyle=o.fg;for(let e=0;e<o.w;e+=32)t.fillRect(n+e,r,18,o.h)}if(o.edge&&(t.strokeStyle=o.edge,t.lineWidth=o.h*.1,t.strokeRect(n+o.h*.03,r+o.h*.03,o.w-o.h*.06,o.h-o.h*.06)),o.text){let e=o.h*(o.sub?.5:.66);t.font=`${e}px Bungee, Impact, sans-serif`;let i=t.measureText(o.text).width,a=o.w*.88;i>a&&(e*=a/i,t.font=`${e}px Bungee, Impact, sans-serif`);let s=r+o.h*(o.sub?.4:.54);t.fillStyle=`rgba(0,0,0,0.45)`,t.fillText(o.text,n+o.w/2+e*.06,s+e*.07),t.fillStyle=o.fg,t.fillText(o.text,n+o.w/2,s)}o.sub&&(t.font=`700 ${o.h*.2}px "Barlow Condensed", Arial, sans-serif`,t.fillStyle=o.fg,t.fillText(o.sub,n+o.w/2,r+o.h*.78)),t.restore(),hy[e]={u0:(n+.5)/py,u1:(n+o.w-.5)/py,v0:1-(r+o.h-.5)/my,v1:1-(r+.5)/my},n+=o.w}return gy||(gy=new _c(e),gy.colorSpace=tn,gy.minFilter=S,gy.anisotropy=8),gy}()),i(.76,`Menunggu matahari sore...`),await new Promise(e=>setTimeout(e,0)),o.sky=new h2(a,c.noise,Y.uTime,o8.far),o.sky.envSize!==512&&(C2(o.sky.envSize),a4(s)),Y.uSun.value.copy(c2),Y.uSunCol.value.copy(o.sky.sun),Y.uSky.value=o.sky.lut.texture,Y.uEnv.value=o.sky.env,o.sky.group.traverse(e=>e.layers.set(s8.sky)),o.scene.add(o.sky.group),i(.82,`Mendirikan kampung...`),await new Promise(e=>setTimeout(e,0)),o.arenaView=new i9(n),o.scene.add(o.arenaView.group);let l=new su({name:`kedalaman`,side:2,uniforms:{uAlb:Y.uAlb,uTime:Y.uTime},vertexShader:`attribute vec2 tuv; attribute float layer; attribute float wind; varying vec2 vT; flat varying float vL; ${T2}
      void main(){ mat4 m = modelMatrix;
        #ifdef USE_INSTANCING
          m = m * instanceMatrix;
        #endif
        vec4 w = m * vec4(position, 1.); if (wind > 0.) w.xyz = sway(w.xyz, wind); vT = tuv; vL = layer; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`precision highp sampler2DArray; uniform sampler2DArray uAlb; varying vec2 vT; flat varying float vL;
      void main(){ if (vL > ${iy.leafs-.5} && vL < ${iy.roadpaint+.5} && texture(uAlb, vec3(vT, vL)).a < .4) discard; gl_FragColor = vec4(1.); }`});o.shadow=new l8(s.shadowStatic,s.shadowDynamic,l,x2);for(let[e,t]of Object.entries(o.shadow.uniforms))e!==`uOcc`&&(Y[e].value=t.value);return o.arenaView.onChange=()=>{o.shadow.dirty=!0},Y.uOcc.value=function(e,t,n){let r=k,i=new yr(512,512,{type:r,minFilter:b,magFilter:b}),a=new yr(256,256,{type:r,depthBuffer:!1,minFilter:b,magFilter:b}),o=new od(-120,120,120,-120,1,80);o.position.set(0,50,0),o.up.set(0,0,-1),o.lookAt(0,0,0),o.layers.set(s8.static);let s=t.overrideMaterial;t.overrideMaterial=new su({vertexShader:`varying float vY; void main(){ vec4 w = vec4(position, 1.);
      #ifdef USE_INSTANCING
        w = instanceMatrix * w;
      #endif
      w = modelMatrix * w; vY = w.y; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying float vY; void main(){ gl_FragColor = vec4(vY, 0., 0., 1.); }`}),e.setRenderTarget(i),e.setClearColor(0,1),e.clear(),e.render(t,o),t.overrideMaterial=s;let c=new Float32Array(16384);for(let e=0;e<128;e++)for(let t=0;t<128;t++)c[e*128+t]=n.terrain(-120+(t+.5)/128*120*2,-120+(e+.5)/128*120*2);let l=new Uint16Array(65536);for(let e=0;e<16384;e++)l[e*4]=so.toHalfFloat(c[e]),l[e*4+3]=so.toHalfFloat(1);let u=new Ts(l,128,128,oe,k);return u.minFilter=u.magFilter=b,u.needsUpdate=!0,o2(e,new su({depthTest:!1,depthWrite:!1,uniforms:{uH:{value:i.texture},uG:{value:u}},vertexShader:s2,fragmentShader:`varying vec2 vUv; uniform sampler2D uH, uG;
      // kamera atas: u searah x, v berlawanan z
      float H(vec2 p) { return texture2D(uH, vec2(p.x, 1. - p.y)).r; }
      float vis(vec2 p, float y) {
        float s = 0.;
        for (int i = 0; i < 16; i++) { float a = float(i) * .3927; vec2 d = vec2(cos(a), sin(a)); float h = 0.;
          for (int j = 1; j <= 7; j++) { float t = float(j * j) * .32; h = max(h, (H(p + d * t / ${240 .toFixed(1)}) - y) / t); }
          h = h / sqrt(1. + h * h); s += 1. - h * h; }
        float cover = smoothstep(.4, 1.6, H(p) - y); // ada atap tepat di atas
        return mix(s / 16., .3 + .25 * s / 16., cover); }
      void main(){ float g = texture2D(uG, vUv).r; gl_FragColor = vec4(vis(vUv, g + .25), vis(vUv, g + 3.2), g, 1.); }`}),a),i.dispose(),u.dispose(),a.texture}(a,o.scene,n),i(.9,`Menanam padi...`),await new Promise(e=>setTimeout(e,0)),o.grass=new v9(n,s),o.scene.add(o.grass.group),o.pipe=new x9(a,s,o.shadow,l),i(.96,`Memanaskan mesin...`),o}setQuality(e){let t=f4[e];t!==this.q&&(this.q=t,a4(t),this.grass.dispose(),this.grass=new v9(this.arena,t),this.scene.add(this.grass.group),this.pipe.setQuality(t))}resize(e,t,n,r){let i=window.devicePixelRatio||1,a=e*t,o=Math.min(i,this.q.dpr)*this.scale;o=Math.min(o,Math.sqrt((this.q.msaa?32e5:r?95e4:17e5)/a)),n&&(o=Math.min(i,(r?380:440)/Math.min(e,t))),this.ratio=o,this.pipe.retro=n,this.r.setSize(Math.round(e*o),Math.round(t*o),!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.pipe.resize(Math.round(e*o),Math.round(t*o)),Y.uDepth.value=this.pipe.depth}get pixelRatio(){return this.ratio}render(e,t,n){let r=this.cam;this.sky.group.position.set(r.position.x,0,r.position.z),r.updateMatrixWorld(),this.grass.update(r.position.x,r.position.z),this.shadow.update(this.r,this.scene,e,t,n),this.pipe.render(this.scene,r)}};function w9(e,t){let n=0;try{n=Number(sessionStorage.getItem(`vigilate-gpu`)??0)}catch{}e.addEventListener(`webglcontextlost`,()=>{let e=document.visibilityState===`visible`;e&&t.quality>0&&(t.quality--,Cb(t));try{sessionStorage.setItem(`vigilate-gpu`,String(e?n+1:n))}catch{}if(document.querySelector(`.gpu`))return;let r=document.createElement(`div`);r.className=`gpu`,r.innerHTML=`<strong>Gambar berhenti</strong><p>Kartu grafis perangkat ini berhenti menggambar. Grafis sekarang ${f4[t.quality].name}. Muat ulang untuk main lagi.</p><button class="btn main">Muat ulang</button>`,r.querySelector(`button`).addEventListener(`click`,()=>location.reload()),document.body.append(r)}),e.addEventListener(`webglcontextrestored`,()=>{n<2&&location.reload()})}(async function(){let e=document.getElementById(`boot`),t=e.querySelector(`span`),n=e.querySelector(`u`),r=(e,r)=>{t.textContent=r,n.style.transform=`scaleX(${e.toFixed(3)})`};try{await Promise.race([Promise.all([document.fonts.load(`40px Bungee`),document.fonts.load(`700 20px "Barlow Condensed"`)]),new Promise(e=>setTimeout(e,2500))]);let t=document.querySelector(`#game-canvas`),n=Sb(T7);w9(t,n);let i=new URLSearchParams(location.search).get(`grafis`);i!==null&&/^[0-2]$/.test(i)&&(n.quality=Number(i));let a=await C9.create(t,new d,n.quality,r);new t9(t,document.getElementById(`ui`),a,n).start(),r(1,`Siap!`),e.classList.add(`gone`),setTimeout(()=>e.remove(),500)}catch(e){console.error(e),t.textContent=`Perangkat ini belum bisa menampilkan game 3D. Coba perbarui browser, atau buka di Chrome.`}})();