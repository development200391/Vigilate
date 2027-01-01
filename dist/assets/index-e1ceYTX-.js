(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ci=1e3,hl=1001,gp=1002,gm=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,ee=1030,k=1031,te=1033,ne=33776,A=33777,j=33778,re=33779,ie=35840,ae=35841,M=35842,oe=35843,se=36196,ce=37492,le=37496,N=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,et=37813,tt=37814,nt=37815,rt=37816,it=37817,at=37818,ot=37819,st=37820,ct=37821,lt=36492,ut=36494,dt=36495,ft=36283,pt=36284,mt=36285,ht=36286,P=2300,gt=2301,_t=2302,en=2303,F=2400,tn=2401,I=2402,L=3200,nn=`srgb`,rn=`srgb-linear`,an=`linear`,on=`srgb`,sn=7680,cn=35044,ln=35048,un=2e3;function dn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var fn={};function pn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function mn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=mn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=mn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function hn(...e){let t=e.join(` `);t in fn||(fn[t]=!0,R(...e))}var gn={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},_n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},er=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),tr=Math.PI/180,nr=180/Math.PI;function rr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(er[e&255]+er[e>>8&255]+er[e>>16&255]+er[e>>24&255]+`-`+er[t&255]+er[t>>8&255]+`-`+er[t>>16&15|64]+er[t>>24&255]+`-`+er[n&63|128]+er[n>>8&255]+`-`+er[n>>16&255]+er[n>>24&255]+er[r&255]+er[r>>8&255]+er[r>>16&255]+er[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function ir(e,t,n){return(1-n)*e+n*t}function ar(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function V(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var H=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},or=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sr.copy(this).projectOnVector(e),this.sub(sr)}reflect(e){return this.sub(sr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sr=new U,cr=new or,W=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(lr.makeScale(e,t)),this}rotate(e){return this.premultiply(lr.makeRotation(-e)),this}translate(e,t){return this.premultiply(lr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lr=new W,ur=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dr=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),G=function(){let e={enabled:!0,workingColorSpace:rn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=fr(e.r),e.g=fr(e.g),e.b=fr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=pr(e.r),e.g=pr(e.g),e.b=pr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?an:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return hn(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return hn(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[rn]:{primaries:t,whitePoint:r,transfer:an,toXYZ:ur,fromXYZ:dr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:r,transfer:on,toXYZ:ur,fromXYZ:dr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),e}();function fr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function pr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var mr,hr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mr===void 0&&(mr=dn(`canvas`)),mr.width=e.width,mr.height=e.height;let t=mr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=dn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=fr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(fr(t[e]/255)*255):t[e]=fr(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},gr=0,_r=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gr++}),this.uuid=rr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ei(r[t].image)):e.push(ei(r[t]))}else e=ei(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ei(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?hr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var ti=0,ni=new U,ri=class e extends _n{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=hl,i=hl,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ti++}),this.uuid=rr(),this.name=``,this.source=new _r(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ni).x}get height(){return this.source.getSize(ni).y}get depth(){return this.source.getSize(ni).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ci:e.x-=Math.floor(e.x);break;case hl:e.x=e.x<0?0:1;break;case gp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ci:e.y-=Math.floor(e.y);break;case hl:e.y=e.y<0?0:1;break;case gp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ri.DEFAULT_IMAGE=null,ri.DEFAULT_MAPPING=300,ri.DEFAULT_ANISOTROPY=1;var ii=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ai=class extends _n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ii(0,0,e,t),this.scissorTest=!1,this.viewport=new ii(0,0,e,t),this.textures=[];let r=new ri({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new _r(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:`dispose`})}},oi=class extends ai{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},si=class extends ri{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=gm,this.minFilter=gm,this.wrapR=hl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ri{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=gm,this.minFilter=gm,this.wrapR=hl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},li=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ui.setFromMatrixColumn(e,0).length(),i=1/ui.setFromMatrixColumn(e,1).length(),a=1/ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fi,e,pi)}lookAt(e,t,n){let r=this.elements;return gi.subVectors(e,t),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),mi.crossVectors(n,gi),mi.lengthSq()===0&&(Math.abs(n.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),mi.crossVectors(n,gi)),mi.normalize(),hi.crossVectors(gi,mi),r[0]=mi.x,r[4]=hi.x,r[8]=gi.x,r[1]=mi.y,r[5]=hi.y,r[9]=gi.y,r[2]=mi.z,r[6]=hi.z,r[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],A=r[3],j=r[7],re=r[11],ie=r[15];return i[0]=a*x+o*T+s*ee+c*A,i[4]=a*S+o*E+s*k+c*j,i[8]=a*C+o*D+s*te+c*re,i[12]=a*w+o*O+s*ne+c*ie,i[1]=l*x+u*T+d*ee+f*A,i[5]=l*S+u*E+d*k+f*j,i[9]=l*C+u*D+d*te+f*re,i[13]=l*w+u*O+d*ne+f*ie,i[2]=p*x+m*T+h*ee+g*A,i[6]=p*S+m*E+h*k+g*j,i[10]=p*C+m*D+h*te+g*re,i[14]=p*w+m*O+h*ne+g*ie,i[3]=_*x+v*T+y*ee+b*A,i[7]=_*S+v*E+y*k+b*j,i[11]=_*C+v*D+y*te+b*re,i[15]=_*w+v*O+y*ne+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinant();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ui.set(r[0],r[1],r[2]).length(),o=ui.set(r[4],r[5],r[6]).length(),s=ui.set(r[8],r[9],r[10]).length();i<0&&(a=-a),di.copy(this);let c=1/a,l=1/o,u=1/s;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=l,di.elements[5]*=l,di.elements[6]*=l,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,t.setFromRotationMatrix(di),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=un,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=un,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ui=new U,di=new li,fi=new U(0,0,0),pi=new U(1,1,1),mi=new U,hi=new U,gi=new U,_i=new li,ea=new or,ta=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _i.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_i,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ea.setFromEuler(this),this.setFromQuaternion(ea,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ta.DEFAULT_ORDER=`XYZ`;var na=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ra=0,ia=new U,aa=new or,oa=new li,sa=new U,ca=new U,la=new U,ua=new or,da=new U(1,0,0),fa=new U(0,1,0),pa=new U(0,0,1),ma={type:`added`},ha={type:`removed`},ga={type:`childadded`,child:null},_a={type:`childremoved`,child:null},eo=class e extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ra++}),this.uuid=rr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new ta,r=new or,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new li},normalMatrix:{value:new W}}),this.matrix=new li,this.matrixWorld=new li,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.multiply(aa),this}rotateOnWorldAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.premultiply(aa),this}rotateX(e){return this.rotateOnAxis(da,e)}rotateY(e){return this.rotateOnAxis(fa,e)}rotateZ(e){return this.rotateOnAxis(pa,e)}translateOnAxis(e,t){return ia.copy(e).applyQuaternion(this.quaternion),this.position.add(ia.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(da,e)}translateY(e){return this.translateOnAxis(fa,e)}translateZ(e){return this.translateOnAxis(pa,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oa.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sa.copy(e):sa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oa.lookAt(ca,sa,this.up):oa.lookAt(sa,ca,this.up),this.quaternion.setFromRotationMatrix(oa),r&&(oa.extractRotation(r.matrixWorld),aa.setFromRotationMatrix(oa),this.quaternion.premultiply(aa.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ma),ga.child=e,this.dispatchEvent(ga),ga.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ha),_a.child=e,this.dispatchEvent(_a),_a.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oa.multiply(e.parent.matrixWorld)),e.applyMatrix4(oa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ma),ga.child=e,this.dispatchEvent(ga),ga.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,e,la),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,ua,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};eo.DEFAULT_UP=new U(0,1,0),eo.DEFAULT_MATRIX_AUTO_UPDATE=!0,eo.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var to=class extends eo{constructor(){super(),this.isGroup=!0,this.type=`Group`}},no={type:`move`},ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new to,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new to,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new to,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(no)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new to;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},io={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ao={h:0,s:0,l:0},oo={h:0,s:0,l:0};function so(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,G.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=G.workingColorSpace){return this.r=e,this.g=t,this.b=n,G.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=G.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=so(i,r,e+1/3),this.g=so(i,r,e),this.b=so(i,r,e-1/3)}return G.colorSpaceToWorking(this,r),this}setStyle(e,t=nn){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=io[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return G.workingToColorSpace(co.copy(this),e),Math.round(B(co.r*255,0,255))*65536+Math.round(B(co.g*255,0,255))*256+Math.round(B(co.b*255,0,255))}getHexString(e=nn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=G.workingColorSpace){G.workingToColorSpace(co.copy(this),t);let n=co.r,r=co.g,i=co.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=G.workingColorSpace){return G.workingToColorSpace(co.copy(this),t),e.r=co.r,e.g=co.g,e.b=co.b,e}getStyle(e=nn){G.workingToColorSpace(co.copy(this),e);let t=co.r,n=co.g,r=co.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ao),this.setHSL(ao.h+e,ao.s+t,ao.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ao),e.getHSL(oo);let n=ir(ao.h,oo.h,t),r=ir(ao.s,oo.s,t),i=ir(ao.l,oo.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},co=new K;K.NAMES=io;var lo=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new K(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},uo=class extends eo{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ta,this.environmentIntensity=1,this.environmentRotation=new ta,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},fo=new U,po=new U,mo=new U,ho=new U,go=new U,_o=new U,es=new U,ts=new U,ns=new U,rs=new U,is=new ii,as=new ii,os=new ii,ss=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),fo.subVectors(e,t),r.cross(fo);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){fo.subVectors(r,t),po.subVectors(n,t),mo.subVectors(e,t);let a=fo.dot(fo),o=fo.dot(po),s=fo.dot(mo),c=po.dot(po),l=po.dot(mo),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ho)!==null&&ho.x>=0&&ho.y>=0&&ho.x+ho.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ho)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ho.x),s.addScaledVector(a,ho.y),s.addScaledVector(o,ho.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return is.setScalar(0),as.setScalar(0),os.setScalar(0),is.fromBufferAttribute(e,t),as.fromBufferAttribute(e,n),os.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(is,i.x),a.addScaledVector(as,i.y),a.addScaledVector(os,i.z),a}static isFrontFacing(e,t,n,r){return fo.subVectors(n,t),po.subVectors(e,t),fo.cross(po).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fo.subVectors(this.c,this.b),po.subVectors(this.a,this.b),fo.cross(po).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;go.subVectors(r,n),_o.subVectors(i,n),ts.subVectors(e,n);let s=go.dot(ts),c=_o.dot(ts);if(s<=0&&c<=0)return t.copy(n);ns.subVectors(e,r);let l=go.dot(ns),u=_o.dot(ns);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(go,a);rs.subVectors(e,i);let f=go.dot(rs),p=_o.dot(rs);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(_o,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return es.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(es,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(go,a).addScaledVector(_o,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cs=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(us.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(us.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=us.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,us):us.fromBufferAttribute(r,t),us.applyMatrix4(e.matrixWorld),this.expandByPoint(us);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ds.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ds.copy(e.boundingBox)),ds.applyMatrix4(e.matrixWorld),this.union(ds)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,us),us.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ec),tc.subVectors(this.max,ec),fs.subVectors(e.a,ec),ps.subVectors(e.b,ec),ms.subVectors(e.c,ec),hs.subVectors(ps,fs),gs.subVectors(ms,ps),_s.subVectors(fs,ms);let t=[0,-hs.z,hs.y,0,-gs.z,gs.y,0,-_s.z,_s.y,hs.z,0,-hs.x,gs.z,0,-gs.x,_s.z,0,-_s.x,-hs.y,hs.x,0,-gs.y,gs.x,0,-_s.y,_s.x,0];return!ic(t,fs,ps,ms,tc)||(t=[1,0,0,0,1,0,0,0,1],!ic(t,fs,ps,ms,tc))?!1:(nc.crossVectors(hs,gs),t=[nc.x,nc.y,nc.z],ic(t,fs,ps,ms,tc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,us).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(us).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ls=[new U,new U,new U,new U,new U,new U,new U,new U],us=new U,ds=new cs,fs=new U,ps=new U,ms=new U,hs=new U,gs=new U,_s=new U,ec=new U,tc=new U,nc=new U,rc=new U;function ic(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){rc.fromArray(e,a);let o=i.x*Math.abs(rc.x)+i.y*Math.abs(rc.y)+i.z*Math.abs(rc.z),s=t.dot(rc),c=n.dot(rc),l=r.dot(rc);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ac=new U,oc=new H,sc=0,cc=class extends _n{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sc++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=cn,this.updateRanges=[],this.gpuType=h,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oc.fromBufferAttribute(this,t),oc.applyMatrix3(e),this.setXY(t,oc.x,oc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ac.fromBufferAttribute(this,t),ac.applyMatrix3(e),this.setXYZ(t,ac.x,ac.y,ac.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ac.fromBufferAttribute(this,t),ac.applyMatrix4(e),this.setXYZ(t,ac.x,ac.y,ac.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ac.fromBufferAttribute(this,t),ac.applyNormalMatrix(e),this.setXYZ(t,ac.x,ac.y,ac.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ac.fromBufferAttribute(this,t),ac.transformDirection(e),this.setXYZ(t,ac.x,ac.y,ac.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ar(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=V(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ar(t,this.array)),t}setX(e,t){return this.normalized&&(t=V(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ar(t,this.array)),t}setY(e,t){return this.normalized&&(t=V(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ar(t,this.array)),t}setZ(e,t){return this.normalized&&(t=V(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ar(t,this.array)),t}setW(e,t){return this.normalized&&(t=V(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=V(t,this.array),n=V(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=V(t,this.array),n=V(n,this.array),r=V(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=V(t,this.array),n=V(n,this.array),r=V(r,this.array),i=V(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:`dispose`})}},lc=class extends cc{constructor(e,t,n){super(new Uint16Array(e),t,n)}},uc=class extends cc{constructor(e,t,n){super(new Uint32Array(e),t,n)}},dc=class extends cc{constructor(e,t,n){super(new Float32Array(e),t,n)}},fc=new cs,pc=new U,mc=new U,hc=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?fc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pc.subVectors(e,this.center);let t=pc.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(pc,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pc.copy(e.center).add(mc)),this.expandByPoint(pc.copy(e.center).sub(mc)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gc=0,_c=new li,el=new eo,tl=new U,nl=new cs,rl=new cs,il=new U,al=class e extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gc++}),this.uuid=rr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?uc:lc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _c.makeRotationFromQuaternion(e),this.applyMatrix4(_c),this}rotateX(e){return _c.makeRotationX(e),this.applyMatrix4(_c),this}rotateY(e){return _c.makeRotationY(e),this.applyMatrix4(_c),this}rotateZ(e){return _c.makeRotationZ(e),this.applyMatrix4(_c),this}translate(e,t,n){return _c.makeTranslation(e,t,n),this.applyMatrix4(_c),this}scale(e,t,n){return _c.makeScale(e,t,n),this.applyMatrix4(_c),this}lookAt(e){return el.lookAt(e),el.updateMatrix(),this.applyMatrix4(el.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tl).negate(),this.translate(tl.x,tl.y,tl.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new dc(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];nl.setFromBufferAttribute(n),this.morphTargetsRelative?(il.addVectors(this.boundingBox.min,nl.min),this.boundingBox.expandByPoint(il),il.addVectors(this.boundingBox.max,nl.max),this.boundingBox.expandByPoint(il)):(this.boundingBox.expandByPoint(nl.min),this.boundingBox.expandByPoint(nl.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(nl.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];rl.setFromBufferAttribute(n),this.morphTargetsRelative?(il.addVectors(nl.min,rl.min),nl.expandByPoint(il),il.addVectors(nl.max,rl.max),nl.expandByPoint(il)):(nl.expandByPoint(rl.min),nl.expandByPoint(rl.max))}nl.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)il.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(il));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)il.fromBufferAttribute(a,t),o&&(tl.fromBufferAttribute(e,t),il.add(tl)),r=Math.max(r,n.distanceToSquared(il))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new cc(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let c=new U,l=new U,u=new U,d=new H,f=new H,p=new H,m=new U,h=new U;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new U,y=new U,b=new U,x=new U;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new cc(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)il.fromBufferAttribute(e,t),il.normalize(),e.setXYZ(t,il.x,il.y,il.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new cc(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},ol=0,sl=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ol++}),this.uuid=rr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sn,this.stencilZFail=sn,this.stencilZPass=sn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},cl=new U,ll=new U,ul=new U,dl=new U,fl=new U,pl=new U,ml=new U,t=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cl)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cl.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cl.copy(this.origin).addScaledVector(this.direction,t),cl.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ll.copy(e).add(t).multiplyScalar(.5),ul.copy(t).sub(e).normalize(),dl.copy(this.origin).sub(ll);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ul),o=dl.dot(this.direction),s=-dl.dot(ul),c=dl.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ll).addScaledVector(ul,d),f}intersectSphere(e,t){cl.subVectors(e.center,this.origin);let n=cl.dot(this.direction),r=cl.dot(cl)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,cl)!==null}intersectTriangle(e,t,n,r,i){fl.subVectors(t,e),pl.subVectors(n,e),ml.crossVectors(fl,pl);let a=this.direction.dot(ml),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;dl.subVectors(this.origin,e);let s=o*this.direction.dot(pl.crossVectors(dl,pl));if(s<0)return null;let c=o*this.direction.dot(fl.cross(dl));if(c<0||s+c>a)return null;let l=-o*dl.dot(ml);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gl=class extends sl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_l=new li,eu=new t,tu=new hc,nu=new U,ru=new U,iu=new U,au=new U,ou=new U,su=new U,cu=new U,lu=new U,uu=class extends eo{constructor(e=new al,t=new gl){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){su.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ou.fromBufferAttribute(s,e),a?su.addScaledVector(ou,r):su.addScaledVector(ou.sub(t),r))}t.add(su)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tu.copy(n.boundingSphere),tu.applyMatrix4(i),eu.copy(e.ray).recast(e.near),tu.containsPoint(eu.origin)===!1&&(eu.intersectSphere(tu,nu)===null||eu.origin.distanceToSquared(nu)>(e.far-e.near)**2)||(_l.copy(i).invert(),eu.copy(e.ray).applyMatrix4(_l),(n.boundingBox===null||eu.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,eu)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=du(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=du(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=du(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=du(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function du(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ru),e.getVertexPosition(c,iu),e.getVertexPosition(l,au);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;lu.copy(s),lu.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(lu);return c<n.near||c>n.far?null:{distance:c,point:lu.clone(),object:e}}(e,t,n,r,ru,iu,au,cu);if(u){let e=new U;ss.getBarycoord(cu,ru,iu,au,e),i&&(u.uv=ss.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=ss.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=ss.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};ss.getNormal(ru,iu,au,t.normal),u.face=t,u.barycoord=e}return u}var fu=class extends ri{constructor(e=null,t=1,n=1,r,i,a,o,s,c=gm,l=gm,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pu=class extends cc{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mu=new li,hu=new li,gu=[],_u=new cs,ed=new li,td=new uu,nd=new hc,rd=class extends uu{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pu(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ed)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mu),_u.copy(e.boundingBox).applyMatrix4(mu),this.boundingBox.union(_u)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mu),nd.copy(e.boundingSphere).applyMatrix4(mu),this.boundingSphere.union(nd)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(td.geometry=this.geometry,td.material=this.material,td.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nd.copy(this.boundingSphere),nd.applyMatrix4(n),e.ray.intersectsSphere(nd)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,mu),hu.multiplyMatrices(n,mu),td.matrixWorld=hu,td.raycast(e,gu);for(let e=0,n=gu.length;e<n;e++){let n=gu[e];n.instanceId=i,n.object=this,t.push(n)}gu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new pu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new fu(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},id=new U,ad=new U,od=new W,sd=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=id.subVectors(n,t).cross(ad.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(id),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||od.getNormalMatrix(e),r=this.coplanarPoint(id).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},cd=new hc,ld=new H(.5,.5),ud=new U,dd=class{constructor(e=new sd,t=new sd,n=new sd,r=new sd,i=new sd,a=new sd){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=un,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cd.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cd.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cd)}intersectsSprite(e){return cd.center.set(0,0,0),cd.radius=.7071067811865476+ld.distanceTo(e.center),cd.applyMatrix4(e.matrixWorld),this.intersectsSphere(cd)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ud.x=r.normal.x>0?e.max.x:e.min.x,ud.y=r.normal.y>0?e.max.y:e.min.y,ud.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ud)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fd=class extends ri{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pd=class extends ri{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},md=class extends ri{constructor(e,t,n=m,r,i,a,o=gm,s=gm,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _r(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},hd=class extends md{constructor(e,t=m,n=301,r,i,a=gm,o=gm,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},gd=class extends ri{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_d=class e extends al{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new dc(c,3)),this.setAttribute(`normal`,new dc(l,3)),this.setAttribute(`uv`,new dc(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ef(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=tf(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=tf(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(pf(o))}i.sort(lf);for(let e=0;e<i.length;e++)n=uf(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return rf(a,o,n,s,c,l,0),o}function tf(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=op(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=op(i/r|0,e[i],e[i+1],a);return a&&ep(a,a.next)&&(sp(a),a=a.next),a}function nf(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(ep(n,n.next)||_f(n.prev,n,n.next)===0)){if(sp(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function rf(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=ff(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?of(e,r,i,a):af(e))t.push(c.i,e.i,l.i),sp(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=sf(nf(e),t),rf(e,t,n,r,i,a,2)):o===2&&cf(e,t,n,r,i,a):rf(nf(e),t,n,r,i,a,1);break}}}function af(e){let t=e.prev,n=e.next;if(_f(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&hf(r,o,i,s,a,c,p.x,p.y)&&_f(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function of(e,t,n,r){let i=e.prev,a=e.next;if(_f(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=ff(f,p,t,n,r),_=ff(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&hf(o,l,s,u,c,d,v.x,v.y)&&_f(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&hf(o,l,s,u,c,d,y.x,y.y)&&_f(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&hf(o,l,s,u,c,d,v.x,v.y)&&_f(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&hf(o,l,s,u,c,d,y.x,y.y)&&_f(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function sf(e,t){let n=e;do{let r=n.prev,i=n.next.next;!ep(r,i)&&tp(r,n,n.next,i)&&ip(r,i)&&ip(i,r)&&(t.push(r.i,n.i,i.i),sp(n),sp(n.next),n=e=i),n=n.next}while(n!==e);return nf(n)}function cf(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&gf(o,e)){let s=ap(o,e);o=nf(o,o.next),s=nf(s,s.next),rf(o,t,n,r,i,a,0),rf(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function lf(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function uf(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(ep(e,n))return n;do{if(ep(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&mf(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);ip(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&df(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=ap(n,e);return nf(r,r.next),nf(n,n.next)}function df(e,t){return _f(e.prev,e,t.prev)<0&&_f(t.next,e,e.next)<0}function ff(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function pf(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function mf(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function hf(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&mf(e,t,n,r,i,a,o,s)}function gf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&tp(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(ip(e,t)&&ip(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(_f(e.prev,e,t.prev)||_f(e,t.prev,t))||ep(e,t)&&_f(e.prev,e,e.next)>0&&_f(t.prev,t,t.next)>0)}function _f(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ep(e,t){return e.x===t.x&&e.y===t.y}function tp(e,t,n,r){let i=rp(_f(e,t,n)),a=rp(_f(e,t,r)),o=rp(_f(n,r,e)),s=rp(_f(n,r,t));return!!(i!==a&&o!==s||i===0&&np(e,n,t)||a===0&&np(e,r,t)||o===0&&np(n,e,r)||s===0&&np(n,t,r))}function np(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function rp(e){return e>0?1:e<0?-1:0}function ip(e,t){return _f(e.prev,e,e.next)<0?_f(e,t,e.next)>=0&&_f(e,e.prev,t)>=0:_f(e,t,e.prev)<0||_f(e,e.next,t)<0}function ap(e,t){let n=cp(e.i,e.x,e.y),r=cp(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function op(e,t,n,r){let i=cp(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function sp(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function cp(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var lp=class{static triangulate(e,t,n=2){return ef(e,t,n)}},up=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];dp(e),fp(n,e);let a=e.length;t.forEach(dp);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,fp(n,t[e]);let o=lp.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function dp(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function fp(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var pp=class e extends al{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new dc(p,3)),this.setAttribute(`normal`,new dc(m,3)),this.setAttribute(`uv`,new dc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},mp=class e extends al{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new dc(p,3)),this.setAttribute(`normal`,new dc(m,3)),this.setAttribute(`uv`,new dc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function hp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(_p(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(_p(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=hp(e[n]);for(let e in r)t[e]=r[e]}return t}function _p(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function em(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:G.workingColorSpace}var tm={clone:hp,merge:n},nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,im=class extends sl{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nm,this.fragmentShader=rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hp(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},am=class extends im{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},om=class extends sl{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sm=class extends sl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=L,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cm=class extends sl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lm(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}var um=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},dm=class extends um{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:F,endingEnd:F}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case tn:i=e,o=2*t-n;break;case I:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case tn:a=e,s=2*n-t;break;case I:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},fm=class extends um{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},pm=class extends um{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},mm=class extends um{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.settings||this.DefaultSettings_,u=l.inTangents,d=l.outTangents;if(!u||!d){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let f=o*2,p=e-1;for(let l=0;l!==o;++l){let o=a[c+l],m=a[s+l],h=p*f+l*2,g=d[h],_=d[h+1],v=e*f+l*2,y=u[v],b=u[v+1],x=(n-t)/(r-t),S,C,w,T,E;for(let e=0;e<8;e++){S=x*x,C=S*x,w=1-x,T=w*w,E=T*w;let e=E*t+3*T*x*g+3*w*S*y+C*r-n;if(Math.abs(e)<1e-10)break;let i=3*T*(g-t)+6*w*x*(y-g)+3*S*(r-y);if(Math.abs(i)<1e-10)break;x-=e/i,x=Math.max(0,Math.min(1,x))}i[l]=E*o+3*T*x*_+3*w*S*b+C*m}return i}},hm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=lm(t,this.TimeBufferType),this.values=lm(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lm(e.times,Array),values:lm(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new mm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case P:t=this.InterpolantFactoryMethodDiscrete;break;case gt:t=this.InterpolantFactoryMethodLinear;break;case _t:t=this.InterpolantFactoryMethodSmooth;break;case en:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return P;case this.InterpolantFactoryMethodLinear:return gt;case this.InterpolantFactoryMethodSmooth:return _t;case this.InterpolantFactoryMethodBezier:return en}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===_t,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};hm.prototype.ValueTypeName=``,hm.prototype.TimeBufferType=Float32Array,hm.prototype.ValueBufferType=Float32Array,hm.prototype.DefaultInterpolation=gt;var r=class extends hm{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=P,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var _m=class extends hm{constructor(e,t,n,r){super(e,t,n,r)}};_m.prototype.ValueTypeName=`color`;var eh=class extends hm{constructor(e,t,n,r){super(e,t,n,r)}};eh.prototype.ValueTypeName=`number`;var th=class extends um{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)or.slerpFlat(i,0,a,c-o,a,c,s);return i}},nh=class extends hm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new th(this.times,this.values,this.getValueSize(),e)}};nh.prototype.ValueTypeName=`quaternion`,nh.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends hm{constructor(e,t,n){super(e,t,n)}};rh.prototype.ValueTypeName=`string`,rh.prototype.ValueBufferType=Array,rh.prototype.DefaultInterpolation=P,rh.prototype.InterpolantFactoryMethodLinear=void 0,rh.prototype.InterpolantFactoryMethodSmooth=void 0;var ih=class extends hm{constructor(e,t,n,r){super(e,t,n,r)}};ih.prototype.ValueTypeName=`vector`;var ah=class extends eo{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}dispose(){this.dispatchEvent({type:`dispose`})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},oh=class extends ah{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(eo.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},sh=new li,ch=new U,lh=new U,uh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new li,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dd,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new ii(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ch.setFromMatrixPosition(e.matrixWorld),t.position.copy(ch),lh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lh),t.updateMatrixWorld(),sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sh,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===2001||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},dh=new U,fh=new or,ph=new U,mh=class extends eo{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new li,this.projectionMatrix=new li,this.projectionMatrixInverse=new li,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(dh,fh,ph),ph.x===1&&ph.y===1&&ph.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dh,fh,ph.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(dh,fh,ph),ph.x===1&&ph.y===1&&ph.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dh,fh,ph.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hh=new U,gh=new H,_h=new H,eg=class extends mh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hh.x,hh.y).multiplyScalar(-e/hh.z),hh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hh.x,hh.y).multiplyScalar(-e/hh.z)}getViewSize(e,t){return this.getViewBounds(e,gh,_h),t.subVectors(_h,gh)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tg=class extends uh{constructor(){super(new eg(90,1,.5,500)),this.isPointLightShadow=!0}},ng=class extends ah{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new tg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},rg=class extends mh{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ig=class extends uh{constructor(){super(new rg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ag=class extends ah{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(eo.DEFAULT_UP),this.updateMatrix(),this.target=new eo,this.shadow=new ig}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},og=class extends al{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},sg=-90,cg=1,lg=class extends eo{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new eg(sg,cg,e,t);r.layers=this.layers,this.add(r);let i=new eg(sg,cg,e,t);i.layers=this.layers,this.add(i);let a=new eg(sg,cg,e,t);a.layers=this.layers,this.add(a);let o=new eg(sg,cg,e,t);o.layers=this.layers,this.add(o);let s=new eg(sg,cg,e,t);s.layers=this.layers,this.add(s);let c=new eg(sg,cg,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ug=class extends eg{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},dg=RegExp(`[\\[\\]\\.:\\/]`,`g`),fg=`[^\\[\\]\\.:\\/]`,pg=`((?:WC+[\\/:])*)`.replace(`WC`,fg),mg=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,fg),hg=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,fg),gg=RegExp(`^`+pg+`([^\\[\\]:\\/]+)?`+mg+hg+`$`),_g=[`material`,`materials`,`bones`,`map`],e_=class{constructor(e,t,n){let r=n||t_.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},t_=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(dg,``)}static parseTrackName(e){let t=gg.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_g.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function n_(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case ee:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case te:return e*t*4/i.components*i.byteLength;case ne:case A:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case j:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ae:case oe:return Math.max(e,16)*Math.max(t,8)/4;case ie:case M:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case N:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case tt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case nt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case rt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case it:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case at:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ot:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case st:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ct:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case lt:case ut:case dt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ft:case pt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case mt:case ht:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}t_.Composite=e_,t_.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},t_.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},t_.prototype.GetterByBindingType=[t_.prototype._getValue_direct,t_.prototype._getValue_array,t_.prototype._getValue_arrayElement,t_.prototype._getValue_toArray],t_.prototype.SetterByBindingTypeAndVersioning=[[t_.prototype._setValue_direct,t_.prototype._setValue_direct_setNeedsUpdate,t_.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[t_.prototype._setValue_array,t_.prototype._setValue_array_setNeedsUpdate,t_.prototype._setValue_array_setMatrixWorldNeedsUpdate],[t_.prototype._setValue_arrayElement,t_.prototype._setValue_arrayElement_setNeedsUpdate,t_.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[t_.prototype._setValue_fromArray,t_.prototype._setValue_fromArray_setNeedsUpdate,t_.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`184`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`184`);function r_(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function i_(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},J={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},a_={basic:{uniforms:n([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:n([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:n([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:n([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:n([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new K(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:n([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:n([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:n([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:n([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:n([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:n([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:n([J.common,J.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:n([J.lights,J.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};a_.physical={uniforms:n([a_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var o_={r:0,b:0,g:0},s_=new li,c_=new W;c_.set(-1,0,0,0,1,0,0,0,1);function l_(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(o_,em(e)),n.buffers.color.setClear(o_.r,o_.g,o_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new uu(new _d(1,1,1),new im({name:`BackgroundCubeMaterial`,uniforms:hp(a_.backgroundCube.uniforms),vertexShader:a_.backgroundCube.vertexShader,fragmentShader:a_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(s_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(c_),l.material.toneMapped=G.getTransfer(i.colorSpace)!==on,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new uu(new pp(2,2),new im({name:`BackgroundMaterial`,uniforms:hp(a_.background.uniforms),vertexShader:a_.background.vertexShader,fragmentShader:a_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=G.getTransfer(i.colorSpace)!==on,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function u_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,g=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function d_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function f_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&l===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function p_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new sd,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var m_=4,h_=[.125,.215,.35,.446,.526,.582],g_=20,__=256,e1=new rg,t1=new K,n1=null,r1=0,i1=0,a1=!1,o1=new U,s1=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=o1}=i;n1=this._renderer.getRenderTarget(),r1=this._renderer.getActiveCubeFace(),i1=this._renderer.getActiveMipmapLevel(),a1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=d1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=u1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(n1,r1,i1),this._renderer.xr.enabled=a1,e.scissorTest=!1,l1(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),n1=this._renderer.getRenderTarget(),r1=this._renderer.getActiveCubeFace(),i1=this._renderer.getActiveMipmapLevel(),a1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:o,minFilter:o,generateMipmaps:!1,type:g,format:w,colorSpace:rn,depthBuffer:!1},r=c1(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=c1(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=function(e){let t=[],n=[],r=[],i=e,a=e-m_+1+h_.length;for(let o=0;o<a;o++){let a=2**i;t.push(a);let s=1/a;o>e-m_?s=h_[o-e+m_-1]:o===0&&(s=0),n.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new al;h.setAttribute(`position`,new cc(f,3)),h.setAttribute(`uv`,new cc(p,2)),h.setAttribute(`faceIndex`,new cc(m,1)),r.push(new uu(h,null)),i>m_&&i--}return{lodMeshes:r,sizeLods:t,sigmas:n}}(r)),this._blurMaterial=function(e,t,n){let r=new Float32Array(g_),i=new U(0,1,0);return new im({name:`SphericalGaussianBlur`,defines:{n:g_,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:f1(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t),this._ggxMaterial=function(e,t,n){return new im({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:__,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:f1(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return r}_compileMaterial(e){let t=new uu(new al,e);this._renderer.compile(t,e1)}_sceneToCubeUV(e,t,n,r,i){let a=new eg(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(t1),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new uu(new _d,new gl({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(t1),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;l1(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=d1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=u1());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;l1(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,e1)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(0+c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-m_?n-d+m_:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,l1(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,e1),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,l1(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,e1)}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&z(`blur direction must be either latitudinal or longitudinal!`);let l=this._lodMeshes[r];l.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):g_;m>g_&&R(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${g_}`);let h=[],g=0;for(let e=0;e<g_;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];l1(t,3*v*(r>_-m_?r-_+m_:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,e1)}};function c1(e,t,n){let r=new oi(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function l1(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function u1(){return new im({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:f1(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function d1(){return new im({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:f1(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function f1(){return`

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
	`}var p1=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new fd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _d(5,5,5),i=new im({name:`CubemapFromEquirect`,uniforms:hp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new uu(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new lg(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function m1(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new s1(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new s1(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new p1(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function h1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&hn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function g1(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?uc:lc)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function _1(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function e0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function t0(e,t,n){let r=new WeakMap,i=new ii;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new si(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new H(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function n0(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var r0={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function i0(e,t,n,r,i){let a=new oi(t,n,{type:e,depthBuffer:r,stencilBuffer:i,depthTexture:r?new md(t,n):void 0}),o=new oi(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),s=new al;s.setAttribute(`position`,new dc([-1,3,0,-1,-1,0,3,-1,0],3)),s.setAttribute(`uv`,new dc([0,2,0,0,2,0],2));let c=new am({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new uu(s,c),u=new rg(-1,1,1,-1,0,1),d=null,f=null,p=!1,m,h=null,_=[],v=!1;this.setSize=function(e,t){a.setSize(e,t),o.setSize(e,t);for(let n=0;n<_.length;n++){let r=_[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){_=e,v=_.length>0&&_[0].isRenderPass===!0;let t=a.width,n=a.height;for(let e=0;e<_.length;e++){let r=_[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(p||e.toneMapping===0&&_.length===0)return!1;if(h=t,t!==null){let e=t.width,n=t.height;(a.width!==e||a.height!==n)&&this.setSize(e,n)}return v===!1&&e.setRenderTarget(a),m=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return v},this.end=function(e,t){e.toneMapping=m,p=!0;let n=a,r=o;for(let i=0;i<_.length;i++){let a=_[i];if(a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1)){let e=n;n=r,r=e}}if(d!==e.outputColorSpace||f!==e.toneMapping){d=e.outputColorSpace,f=e.toneMapping,c.defines={},G.getTransfer(d)===`srgb`&&(c.defines.SRGB_TRANSFER=``);let t=r0[f];t&&(c.defines[t]=``),c.needsUpdate=!0}c.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(h),e.render(l,u),h=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),s.dispose(),c.dispose()}}var a0=new ri,o0=new md(1,1),s0=new si,c0=new e,l0=new fd,u0=[],d0=[],f0=new Float32Array(16),p0=new Float32Array(9),m0=new Float32Array(4);function h0(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=u0[i];if(a===void 0&&(a=new Float32Array(i),u0[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function g0(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function _0(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ev(e,t){let n=d0[t];n===void 0&&(n=new Int32Array(t),d0[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function tv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function nv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g0(n,t))return;e.uniform2fv(this.addr,t),_0(n,t)}}function rv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(g0(n,t))return;e.uniform3fv(this.addr,t),_0(n,t)}}function iv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g0(n,t))return;e.uniform4fv(this.addr,t),_0(n,t)}}function av(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(g0(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),_0(n,t)}else{if(g0(n,r))return;m0.set(r),e.uniformMatrix2fv(this.addr,!1,m0),_0(n,r)}}function ov(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(g0(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),_0(n,t)}else{if(g0(n,r))return;p0.set(r),e.uniformMatrix3fv(this.addr,!1,p0),_0(n,r)}}function sv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(g0(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),_0(n,t)}else{if(g0(n,r))return;f0.set(r),e.uniformMatrix4fv(this.addr,!1,f0),_0(n,r)}}function cv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function lv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g0(n,t))return;e.uniform2iv(this.addr,t),_0(n,t)}}function uv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(g0(n,t))return;e.uniform3iv(this.addr,t),_0(n,t)}}function dv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g0(n,t))return;e.uniform4iv(this.addr,t),_0(n,t)}}function fv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function pv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g0(n,t))return;e.uniform2uiv(this.addr,t),_0(n,t)}}function mv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(g0(n,t))return;e.uniform3uiv(this.addr,t),_0(n,t)}}function hv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g0(n,t))return;e.uniform4uiv(this.addr,t),_0(n,t)}}function gv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(o0.compareFunction=n.isReversedDepthBuffer()?518:515,a=o0):a=a0,n.setTexture2D(t||a,i)}function _v(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||c0,i)}function ey(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||l0,i)}function ty(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||s0,i)}function ny(e,t){e.uniform1fv(this.addr,t)}function ry(e,t){let n=h0(t,this.size,2);e.uniform2fv(this.addr,n)}function iy(e,t){let n=h0(t,this.size,3);e.uniform3fv(this.addr,n)}function ay(e,t){let n=h0(t,this.size,4);e.uniform4fv(this.addr,n)}function oy(e,t){let n=h0(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function sy(e,t){let n=h0(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function cy(e,t){let n=h0(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ly(e,t){e.uniform1iv(this.addr,t)}function uy(e,t){e.uniform2iv(this.addr,t)}function dy(e,t){e.uniform3iv(this.addr,t)}function fy(e,t){e.uniform4iv(this.addr,t)}function py(e,t){e.uniform1uiv(this.addr,t)}function my(e,t){e.uniform2uiv(this.addr,t)}function hy(e,t){e.uniform3uiv(this.addr,t)}function gy(e,t){e.uniform4uiv(this.addr,t)}function _y(e,t,n){let r=this.cache,i=t.length,a=ev(n,i),o;g0(r,a)||(e.uniform1iv(this.addr,a),_0(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?o0:a0;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function e2(e,t,n){let r=this.cache,i=t.length,a=ev(n,i);g0(r,a)||(e.uniform1iv(this.addr,a),_0(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||c0,a[e])}function t2(e,t,n){let r=this.cache,i=t.length,a=ev(n,i);g0(r,a)||(e.uniform1iv(this.addr,a),_0(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||l0,a[e])}function n2(e,t,n){let r=this.cache,i=t.length,a=ev(n,i);g0(r,a)||(e.uniform1iv(this.addr,a),_0(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||s0,a[e])}var r2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return tv;case 35664:return nv;case 35665:return rv;case 35666:return iv;case 35674:return av;case 35675:return ov;case 35676:return sv;case 5124:case 35670:return cv;case 35667:case 35671:return lv;case 35668:case 35672:return uv;case 35669:case 35673:return dv;case 5125:return fv;case 36294:return pv;case 36295:return mv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return gv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return ey;case 36289:case 36303:case 36311:case 36292:return ty}}(t.type)}},i2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return ny;case 35664:return ry;case 35665:return iy;case 35666:return ay;case 35674:return oy;case 35675:return sy;case 35676:return cy;case 5124:case 35670:return ly;case 35667:case 35671:return uy;case 35668:case 35672:return dy;case 35669:case 35673:return fy;case 5125:return py;case 36294:return my;case 36295:return hy;case 36296:return gy;case 35678:case 36198:case 36298:case 36306:case 35682:return _y;case 35679:case 36299:case 36307:return e2;case 35680:case 36300:case 36308:case 36293:return t2;case 36289:case 36303:case 36311:case 36292:return n2}}(t.type)}},a2=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},o2=/(\w+)(\])?(\[|\.)?/g;function s2(e,t){e.seq.push(t),e.map[t.id]=t}function c2(e,t,n){let r=e.name,i=r.length;for(o2.lastIndex=0;;){let a=o2.exec(r),o=o2.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){s2(n,l===void 0?new r2(s,e,t):new i2(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new a2(s),s2(n,e)),n=e}}}var l2=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);c2(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function u2(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var d2=37297,f2=0,p2=new W;function m2(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var h2={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},g2=new U;function _2(e){return e!==``}function e4(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function t4(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var n4=/^[ \t]*#include +<([\w\d./]+)>/gm;function r4(e){return e.replace(n4,a4)}var i4=new Map;function a4(e,t){let n=q[t];if(n===void 0){let e=i4.get(t);if(e!==void 0)n=q[e],R(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return r4(n)}var o4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s4(e){return e.replace(o4,c4)}function c4(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function l4(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var u4={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},d4={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`},f4={302:`ENVMAP_MODE_REFRACTION`},p4={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function m4(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return u4[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMap===!1?`ENVMAP_TYPE_CUBE`:d4[n.envMapMode]||`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:f4[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:p4[n.combine]||`ENVMAP_BLENDING_NONE`,f=function(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}(n),p=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(_2).join(`
`),m=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(_2).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(_2).join(`
`)).length>0&&(_+=`
`)):(g=[l4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(_2).join(`
`),_=[l4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=h2[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=function(e){G._getMatrix(p2,G.workingColorSpace,e);let t=`mat3( ${p2.elements.map(e=>e.toFixed(4))} )`;switch(G.getTransfer(e)){case an:return[t,`LinearTransferOETF`];case on:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(G.getLuminanceCoefficients(g2),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${g2.x.toFixed(4)}, ${g2.y.toFixed(4)}, ${g2.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(_2).join(`
`)),o=r4(o),o=e4(o,n),o=t4(o,n),s=r4(s),s=e4(s,n),s=t4(s,n),o=s4(o),s=s4(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=u2(i,i.VERTEX_SHADER,y),S=u2(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=m2(i,x,`vertex`),n=m2(i,S,`fragment`);z(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new l2(i,h),T=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,d2)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=f2++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var h4=0,g4=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _4(e),t.set(e,n)),n}},_4=class{constructor(e){this.id=h4++,this.code=e,this.usedTimes=0}};function e3(e,t,n,r,i,a){let o=new na,s=new g4,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,h,g){var _;let v=u.fog,y=h.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=S&&S.mapping===306?S.image.height:null,w=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,ee,k,te;if(y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3),w){let e=a_[w];O=e.vertexShader,ee=e.fragmentShader}else O=i.vertexShader,ee=i.fragmentShader,s.update(i),k=s.getVertexShaderID(i),te=s.getFragmentShaderID(i);let ne=e.getRenderTarget(),A=e.state.buffers.depth.getReversed(),j=h.isInstancedMesh===!0,re=h.isBatchedMesh===!0,ie=!!i.map,ae=!!i.matcap,M=!!S,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap,le=!!i.normalMap,N=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.dispersion>0,ge=i.iridescence>0,_e=i.sheen>0,et=i.transmission>0,tt=pe&&!!i.anisotropyMap,nt=me&&!!i.clearcoatMap,rt=me&&!!i.clearcoatNormalMap,it=me&&!!i.clearcoatRoughnessMap,at=ge&&!!i.iridescenceMap,ot=ge&&!!i.iridescenceThicknessMap,st=_e&&!!i.sheenColorMap,ct=_e&&!!i.sheenRoughnessMap,lt=!!i.specularMap,ut=!!i.specularColorMap,dt=!!i.specularIntensityMap,ft=et&&!!i.transmissionMap,pt=et&&!!i.thicknessMap,mt=!!i.gradientMap,ht=!!i.alphaMap,P=i.alphaTest>0,gt=!!i.alphaHash,_t=!!i.extensions,en=0;i.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(en=e.toneMapping);let F={shaderID:w,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:ee,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:te,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:re,batchingColor:re&&h._colorsTexture!==null,instancing:j,instancingColor:j&&h.instanceColor!==null,instancingMorph:j&&h.morphTexture!==null,outputColorSpace:ne===null?e.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:G.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ie,matcap:ae,envMap:M,envMapMode:M&&S.mapping,envMapCubeUVHeight:C,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:N,emissiveMap:ue,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:tt,clearcoat:me,clearcoatMap:nt,clearcoatNormalMap:rt,clearcoatRoughnessMap:it,dispersion:he,iridescence:ge,iridescenceMap:at,iridescenceThicknessMap:ot,sheen:_e,sheenColorMap:st,sheenRoughnessMap:ct,specularMap:lt,specularColorMap:ut,specularIntensityMap:dt,transmission:et,transmissionMap:ft,thicknessMap:pt,gradientMap:mt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ht,alphaTest:P,alphaHash:gt,combine:i.combine,mapUv:ie&&m(i.map.channel),aoMapUv:oe&&m(i.aoMap.channel),lightMapUv:se&&m(i.lightMap.channel),bumpMapUv:ce&&m(i.bumpMap.channel),normalMapUv:le&&m(i.normalMap.channel),displacementMapUv:N&&m(i.displacementMap.channel),emissiveMapUv:ue&&m(i.emissiveMap.channel),metalnessMapUv:de&&m(i.metalnessMap.channel),roughnessMapUv:fe&&m(i.roughnessMap.channel),anisotropyMapUv:tt&&m(i.anisotropyMap.channel),clearcoatMapUv:nt&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:rt&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:st&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:ct&&m(i.sheenRoughnessMap.channel),specularMapUv:lt&&m(i.specularMap.channel),specularColorMapUv:ut&&m(i.specularColorMap.channel),specularIntensityMapUv:dt&&m(i.specularIntensityMap.channel),transmissionMapUv:ft&&m(i.transmissionMap.channel),thicknessMapUv:pt&&m(i.thicknessMap.channel),alphaMapUv:ht&&m(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(le||pe),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!y.attributes.uv&&(ie||ht),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:A,skinning:h.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:en,decodeVideoTexture:ie&&i.map.isVideoTexture===!0&&G.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&G.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:_t&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(_t&&i.extensions.multiDraw===!0||re)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return F.vertexUv1s=c.has(1),F.vertexUv2s=c.has(2),F.vertexUv3s=c.has(3),c.clear(),F},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapCubeUVHeight),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.morphAttributeCount),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=a_[t];n=tm.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new m4(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function t3(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function n3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function r3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function i3(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||n3),r.length>1&&r.sort(t||r3),i.length>1&&i.sort(t||r3)}}}function a3(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new i3,e.set(t,[i])):n>=r.length?(i=new i3,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function o3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new U,color:new K};break;case`SpotLight`:n={position:new U,direction:new U,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var s3=0;function c3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function l3(e){let t=new o3,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new li,o=new li;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(c3);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=null;if(y.shadow&&y.shadow.map&&(C=y.shadow.map.texture.format===1030?y.shadow.map.texture:y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=s3++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:r}}function u3(e){let t=new l3(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)},pushLightProbeGrid:function(e){i.push(e)}}}function d3(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new u3(e),t.set(n,[a])):r>=i.length?(a=new u3(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var f3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p3=`uniform sampler2D shadow_pass;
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
}`,m3=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],h3=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],g3=new li,_3=new U,e6=new U;function t6(e,t,n){let r=new dd,i=new H,a=new H,s=new ii,c=new sm,l=new cm,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new im({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:f3,fragmentShader:p3}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new al;v.setAttribute(`position`,new cc(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new uu(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){R(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new oi(i.x,i.y,{format:ee,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new md(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=gm,f.map.depthTexture.magFilter=gm}else u.isPointLight?(f.map=new p1(i.x),f.map.depthTexture=new hd(i.x,m)):(f.map=new oi(i.x,i.y),f.map.depthTexture=new md(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=gm,f.map.depthTexture.magFilter=gm);f.camera.updateProjectionMatrix()}let b=f.map.isWebGLCubeRenderTarget?6:1;for(let t=0;t<b;t++){if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),_3.setFromMatrixPosition(u.matrixWorld),e.position.copy(_3),e6.copy(e.position),e6.add(m3[t]),e.up.copy(h3[t]),e.lookAt(e6),e.updateMatrixWorld(),n.makeTranslation(-_3.x,-_3.y,-_3.z),g3.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(g3,e.coordinateSystem,e.reversedDepth)}else f.updateMatrices(u);r=f.getFrustum(),w(n,c,f.camera,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new oi(i.x,i.y,{format:ee,type:g})),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value=n.mapSize,_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=C(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)w(c[e],i,a,o,s)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function n6(e,t){let n=new function(){let t=!1,n=new ii,r=null,i=new ii(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=gn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=te>=1);let A=null,j={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new ii().fromArray(re),M=new ii().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),ce(e.CULL_FACE),de(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let N={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};N[103]=e.MIN,N[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(N[n],N[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),A!==t&&(e.activeTexture(t),A=t)},bindTexture:function(t,n,r){r===void 0&&(r=A===null?e.TEXTURE0+ee-1:A);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(A!==r&&(e.activeTexture(r),A=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[A];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){M.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),M.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},A=null,j={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ae.set(0,0,e.canvas.width,e.canvas.height),M.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function r6(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new H,h=new WeakMap,g=new Set,_,v=new WeakMap,y=!1;try{y=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function b(e,t){return y?new OffscreenCanvas(e,t):dn(`canvas`)}function x(e,t,n){let r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=b(n,a));let o=t?b(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function S(e){return e.generateMipmaps}function C(t){e.generateMipmap(t)}function w(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?an:G.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function D(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function O(e,t){return S(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=e.target;t.removeEventListener(`dispose`,ee),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&te(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(t),t.isVideoTexture&&h.delete(t),t.isHTMLTexture&&g.delete(t)}function k(t){let n=t.target;n.removeEventListener(`dispose`,k),function(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(i[t])}r.remove(t)}(n)}function te(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let ne=0;function A(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let j={[ci]:e.REPEAT,[hl]:e.CLAMP_TO_EDGE,[gp]:e.MIRRORED_REPEAT},re={[gm]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,j[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,j[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,j[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,l.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function M(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ee));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&te(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function oe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=M(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=G.getPrimaries(G.workingColorSpace),r=i.colorSpace===``?null:G.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let t=x(i.image,!1,l.maxTextureSize);t=he(i,t);let r=u.convert(i.format,i.colorSpace),f=u.convert(i.type),p=T(i.internalFormat,r,f,i.normalized,i.colorSpace,i.isVideoTexture);ae(o,i);let m,h=i.mipmaps,_=i.isVideoTexture!==!0,v=d.__version===void 0||s===!0,y=c.dataReady,b=O(i,t);if(i.isDepthTexture)p=D(i.format===E,i.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(i.isDataTexture){if(h.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);i.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=oe(n.start,r.width,4),c=oe(t.start,r.width,4);n.start<=i+1&&a===c&&oe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,h[0].width,h[0].height,t.depth);for(let a=0,o=h.length;a<o;a++)if(m=h[a],i.format!==1023){if(r!==null){if(_){if(y){if(i.layerUpdates.size>0){let t=n_(m.width,m.height,i.format,i.type);for(let o of i.layerUpdates){let i=m.data.subarray(o*t/m.data.BYTES_PER_ELEMENT,(o+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,m.width,m.height,1,r,i)}i.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,m.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,r,f,m.data)}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,a=h.length;t<a;t++)m=h[t],i.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(i.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,t.width,t.height,t.depth),y){if(i.layerUpdates.size>0){let a=n_(t.width,t.height,i.format,i.type);for(let o of i.layerUpdates){let i=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,f,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(i.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,b,p,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(i.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(i.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),g.add(i),n.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}let r=e.RGBA,a=e.RGBA,o=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,r,a,o,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(_&&v){let t=ge(h[0]);n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);i.generateMipmaps=!1}else if(_){if(v){let r=ge(t);n.texStorage2D(e.TEXTURE_2D,b,p,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);S(i)&&C(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ce(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=T(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),me(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,pe(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=D(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;me(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=T(a.internalFormat,o,s,a.normalized,a.colorSpace);me(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function N(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let s=r.get(i.depthTexture);if(s.__renderTarget=i,s.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),o){if(s.__webglInit===void 0&&(s.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,ee)),s.__webglTexture===void 0){s.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=u.convert(i.depthTexture.format),r=u.convert(i.depthTexture.type),a;i.depthTexture.format===1026?a=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(a=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,a,i.width,i.height,0,t,r,null)}}else A(i.depthTexture,0);let c=s.__webglTexture,l=pe(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)me(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,c,0);else if(i.depthTexture.format===1027)me(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,c,0);else throw Error(`Unknown depthTexture format`)}function ue(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)N(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?N(i.__webglFramebuffer[0],t,0):N(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let de=[],fe=[];function pe(e){return Math.min(l.maxSamples,e.samples)}function me(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function he(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(G.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=ne;return e>=l.maxTextures&&R(`WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+l.maxTextures),ne+=1,e},this.resetTextureUnits=function(){ne=0},this.getTextureUnits=function(){return ne},this.setTextureUnits=function(e){ne=e},this.setTexture2D=A,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,i){let a=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=M(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=G.getPrimaries(G.workingColorSpace),r=i.colorSpace===``?null:G.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=x(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=he(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=T(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,w=s.dataReady,E=O(i,h),D;if(ae(e.TEXTURE_CUBE_MAP,i),f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,E,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?w&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&E++;let t=ge(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,E,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}S(i)&&C(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ue(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,k);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&me(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=T(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),le(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ce(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ce(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);S(i)&&C(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ae(l,o),ce(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),S(o)&&C(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ae(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ce(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ce(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);S(i)&&C(r),n.unbindTexture()}t.depthBuffer&&ue(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(S(a)){let t=w(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),C(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(me(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer);let d=t.texture.mipmaps;d&&d.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(de.length=0,fe.length=0,de.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(de.push(c),fe.push(c),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,fe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,de))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=me,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function i6(e,t){return{convert:function(n,r=``){let i,a=G.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var a6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o6=`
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

}`,s6=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new gd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new im({vertexShader:a6,fragmentShader:o6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new uu(new pp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},c6=class extends _n{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new s6,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new H,ee=null,k=new eg;k.viewport=new ii;let te=new eg;te.viewport=new ii;let ne=[k,te],A=new ug,j=null,re=null;function ie(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}j=null,re=null,_.reset();for(let e in v)delete v[e];e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,N.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:`sessionend`})}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ro,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ro,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ro,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,M),b.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new oi(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new md(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new oi(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),N.setContext(r),N.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let oe=new U,se=new U;function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=te.near=k.near=t,A.far=te.far=k.far=n,(j!==A.near||re!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),j=A.near,re=A.far),A.layers.mask=e.layers.mask|6,k.layers.mask=A.layers.mask&-5,te.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ce(A,i);for(let e=0;e<a.length;e++)ce(a[e],i);a.length===2?function(e,t,n){oe.setFromMatrixPosition(t.matrixWorld),se.setFromMatrixPosition(n.matrixWorld);let r=oe.distanceTo(se),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}(A,k,te):A.projectionMatrix.copy(k.projectionMatrix),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,A,i)},this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let le=null,N=new r_;N.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ne[n];o===void 0&&(o=new eg,o.layers.enable(n),o.viewport=new ii,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new gd,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},l6=new li,u6=new W;u6.set(-1,0,0,0,1,0,0,0,1);function d6(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(l6.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(u6),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,em(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function f6(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function l(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t}function u(t){let n=t.target;n.removeEventListener(`dispose`,u);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(n,d){let f=i[n.id];f===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=l(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),f=function(t){let n=function(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return z(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}(n),i[n.id]=f,n.addEventListener(`dispose`,u));let p=d.program;r.updateUBOMapping(n,p);let m=t.render.frame;a[n.id]!==m&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(c(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=l(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):ArrayBuffer.isView(o)?i.__data.set(new o.constructor(o.buffer,o.byteOffset,i.__data.length)):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=m)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var p6=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),m6=null,h6=class{constructor(e={}){let{canvas:t=function(){let e=dn(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,k,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),ne=new U,A=null,j=null,re=[],ie=[],ae=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,oe=!1,se=null;this._outputColorSpace=nn;let ce=0,le=0,N=null,ue=-1,de=null,fe=new ii,pe=new ii,me=null,he=new K(0),ge=0,_e=t.width,et=t.height,tt=1,nt=null,rt=null,it=new ii(0,0,_e,et),at=new ii(0,0,_e,et),ot=!1,st=new dd,ct=!1,lt=!1,ut=new li,dt=new U,ft=new ii,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function ht(){return N===null?tt:1}let P=n;function gt(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r184`),t.addEventListener(`webglcontextlost`,H,!1),t.addEventListener(`webglcontextrestored`,or,!1),t.addEventListener(`webglcontextcreationerror`,sr,!1),P===null){let t=`webgl2`;if((P=gt(t,e))===null)throw gt(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw z(`WebGLRenderer: `+e.message),e}let _t,en,F,tn,I,L,rn,an,on,sn,cn,ln,fn,mn,hn,gn,_n,er,tr,nr,rr,B,ir;function ar(){_t=new h1(P),_t.init(),rr=new i6(P,_t),en=new f_(P,_t,e,rr),F=new n6(P,_t),en.reversedDepthBuffer&&b&&F.buffers.depth.setReversed(!0),tn=new e0(P),I=new t3,L=new r6(P,_t,F,I,en,rr,tn),rn=new m1(M),an=new i_(P),B=new u_(P,an),on=new g1(P,an,tn,B),sn=new n0(P,on,an,B,tn),er=new t0(P,en,L),hn=new p_(I),cn=new e3(M,rn,_t,en,B,hn),ln=new d6(M,I),fn=new a3,mn=new d3(_t),_n=new l_(M,rn,F,sn,S,u),gn=new t6(M,sn,en),ir=new f6(P,tn,en,F),tr=new d_(P,_t,tn),nr=new _1(P,_t,tn),tn.programs=cn.programs,M.capabilities=en,M.extensions=_t,M.properties=I,M.renderLists=fn,M.shadowMap=gn,M.state=F,M.info=tn}ar(),C!==1009&&(ae=new i0(C,t.width,t.height,r,i));let V=new c6(M,P);function H(e){e.preventDefault(),pn(`WebGLRenderer: Context Lost.`),oe=!0}function or(){pn(`WebGLRenderer: Context Restored.`),oe=!1;let e=tn.autoReset,t=gn.enabled,n=gn.autoUpdate,r=gn.needsUpdate,i=gn.type;ar(),tn.autoReset=e,gn.enabled=t,gn.autoUpdate=n,gn.needsUpdate=r,gn.type=i}function sr(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function cr(e){let t=e.target;t.removeEventListener(`dispose`,cr),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){cn.releaseProgram(e)}),e.isShaderMaterial&&cn.releaseShaderCache(e))})(e),I.remove(e)}(t)}function W(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ei(e,t,n),e.side=0,e.needsUpdate=!0,ei(e,t,n),e.side=2):ei(e,t,n)}this.xr=V,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=_t.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=_t.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(e){e!==void 0&&(tt=e,this.setSize(_e,et,!1))},this.getSize=function(e){return e.set(_e,et)},this.setSize=function(e,n,r=!0){V.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,et=n,t.width=Math.floor(e*tt),t.height=Math.floor(n*tt),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*tt,et*tt).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,et=n,tt=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)z(`THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ae.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(it)},this.setViewport=function(e,t,n,r){e.isVector4?it.set(e.x,e.y,e.z,e.w):it.set(e,t,n,r),F.viewport(fe.copy(it).multiplyScalar(tt).round())},this.getScissor=function(e){return e.copy(at)},this.setScissor=function(e,t,n,r){e.isVector4?at.set(e.x,e.y,e.z,e.w):at.set(e,t,n,r),F.scissor(pe.copy(at).multiplyScalar(tt).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(e){F.setScissorTest(ot=e)},this.setOpaqueSort=function(e){nt=e},this.setTransparentSort=function(e){rt=e},this.getClearColor=function(e){return e.copy(_n.getClearColor())},this.setClearColor=function(){_n.setClearColor(...arguments)},this.getClearAlpha=function(){return _n.getClearAlpha()},this.setClearAlpha=function(){_n.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=w.has(t)}if(e){let e=N.texture.type,t=T.has(e),n=_n.getClearColor(),r=_n.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferuiv(P.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,P.clearBufferiv(P.COLOR,0,D))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),se=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,H,!1),t.removeEventListener(`webglcontextrestored`,or,!1),t.removeEventListener(`webglcontextcreationerror`,sr,!1),_n.dispose(),fn.dispose(),mn.dispose(),I.dispose(),rn.dispose(),sn.dispose(),B.dispose(),ir.dispose(),cn.dispose(),V.dispose(),V.removeEventListener(`sessionstart`,ur),V.removeEventListener(`sessionend`,dr),fr.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=pt);let s=i.isMesh&&i.matrixWorld.determinant()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=pt),L.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:G.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=rn.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(_=M.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=I.get(r),x=j.state.lights;if(ct===!0&&(lt===!0||e!==de)){let t=e===de&&r.id===ue;hn.setState(r,e,t)}let S=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version?S=!0:b.outputColorSpace===c?i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==hn.numPlanes||b.numIntersection!==hn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.toneMapping===_&&b.morphTargetsCount===y?!!b.lightProbeGrid!=j.state.lightProbeGridArray.length>0&&(S=!0):S=!0:S=!0:S=!0:(S=!0,b.__version=r.version);let C=b.currentProgram;S===!0&&(C=ei(r,t,i),se&&r.isNodeMaterial&&se.onUpdateProgram(r,C,b));let w=!1,T=!1,E=!1,D=C.getUniforms(),O=b.uniforms;if(F.useProgram(C.program)&&(E=T=w=!0),r.id!==ue&&(ue=r.id,T=!0),b.needsLights){let e=function(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];ne.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(ne))return n}return null}(j.state.lightProbeGridArray,i);b.lightProbeGrid!==e&&(b.lightProbeGrid=e,T=!0)}if(w||de!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(P,`projectionMatrix`,e.projectionMatrix),D.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(P,dt.setFromMatrixPosition(e.matrixWorld)),en.logarithmicDepthBuffer&&D.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,E=T=!0)}if(b.needsLights&&(x.state.directionalShadowMap.length>0&&D.setValue(P,`directionalShadowMap`,x.state.directionalShadowMap,L),x.state.spotShadowMap.length>0&&D.setValue(P,`spotShadowMap`,x.state.spotShadowMap,L),x.state.pointShadowMap.length>0&&D.setValue(P,`pointShadowMap`,x.state.pointShadowMap,L)),i.isSkinnedMesh){D.setOptional(P,i,`bindMatrix`),D.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(D.setOptional(P,i,`batchingTexture`),D.setValue(P,`batchingTexture`,i._matricesTexture,L),D.setOptional(P,i,`batchingIdTexture`),D.setValue(P,`batchingIdTexture`,i._indirectTexture,L),D.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&er.update(i,n,C),(T||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,D.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=(m6===null&&(m6=new fu(p6,16,16,ee,g),m6.name=`DFG_LUT`,m6.minFilter=o,m6.magFilter=o,m6.wrapS=hl,m6.wrapT=hl,m6.generateMipmaps=!1,m6.needsUpdate=!0),m6)),T){if(D.setValue(P,`toneMappingExposure`,M.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(O,E),a&&r.fog===!0&&ln.refreshFogUniforms(O,a),ln.refreshMaterialUniforms(O,r,tt,et,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.lightProbeGrid){let e=b.lightProbeGrid;O.probesSH.value=e.texture,O.probesMin.value.copy(e.boundingBox.min),O.probesMax.value.copy(e.boundingBox.max),O.probesResolution.value.copy(e.resolution)}l2.upload(P,ti(b),O,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(l2.upload(P,ti(b),O,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(P,`center`,i.center),D.setValue(P,`modelViewMatrix`,i.modelViewMatrix),D.setValue(P,`normalMatrix`,i.normalMatrix),D.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ir.update(n,C),ir.bind(n,C)}}return C}(e,t,n,r,i);F.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=on.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;B.setup(i,r,c,n,l);let _,v=tr;if(l!==null&&(_=an.get(l),(v=nr).setIndex(_)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ht()),v.setMode(P.LINES)):v.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ht()),i.isLineSegments?v.setMode(P.LINES):i.isLineLoop?v.setMode(P.LINE_LOOP):v.setMode(P.LINE_STRIP)}else i.isPoints?v.setMode(P.POINTS):i.isSprite&&v.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(_t.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?an.get(l).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),j=mn.get(n),j.init(t),ie.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];W(a,n,e),r.add(a)}else W(t,n,e),r.add(t)}}),j=ie.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){I.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}_t.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let lr=null;function ur(){fr.stop()}function dr(){fr.start()}let fr=new r_;function pr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)j.pushLightProbeGrid(e);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||st.intersectsSprite(e)){r&&ft.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ut);let t=sn.update(e),i=e.material;i.visible&&A.push(e,t,i,n,ft.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||st.intersectsObject(e))){let t=sn.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),ft.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ft.copy(e.boundingSphere.center)),ft.applyMatrix4(e.matrixWorld).applyMatrix4(ut)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&A.push(e,t,s,n,ft.z,o)}}else i.visible&&A.push(e,t,i,n,ft.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)pr(i[e],t,n,r)}function mr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),ct===!0&&hn.setGlobalState(M.clippingPlanes,n),r&&F.viewport(fe.copy(r)),i.length>0&&gr(i,t,n),a.length>0&&gr(a,t,n),o.length>0&&gr(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function hr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=_t.has(`EXT_color_buffer_half_float`)||_t.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new oi(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,en.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:G.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),u=M.getActiveCubeFace(),d=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(he),(ge=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),mt&&_n.render(n);let f=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),ct===!0&&hn.setGlobalState(M.clippingPlanes,r),gr(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),_t.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_r(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}M.setRenderTarget(s,u,d),M.setClearColor(he,ge),p!==void 0&&(r.viewport=p),M.toneMapping=f}function gr(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_r(o,t,n,s,l,c)}}function _r(e,t,n,r,i,a){e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function ei(e,t,n){t.isScene!==!0&&(t=pt);let r=I.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=cn.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=cn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=rn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,cr),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ni(e,s),d}else s.uniforms=cn.getUniforms(e),se!==null&&e.isNodeMaterial&&se.build(e,n,s),e.onBeforeCompile(s,M),d=cn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=hn.uniform),ni(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=j.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function ti(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=l2.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ni(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}fr.setAnimationLoop(function(e){lr&&lr(e)}),typeof self<`u`&&fr.setContext(self),this.setAnimationLoop=function(e){lr=e,V.setAnimationLoop(e),e===null?fr.stop():fr.start()},V.addEventListener(`sessionstart`,ur),V.addEventListener(`sessionend`,dr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(oe===!0)return;se!==null&&se.renderStart(e,t);let n=V.enabled===!0&&V.isPresenting===!0,r=ae!==null&&(N===null||n)&&ae.begin(M,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(ae===null||ae.isCompositing()===!1)&&(V.cameraAutoUpdate===!0&&V.updateCamera(t),t=V.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,N),j=mn.get(e,ie.length),j.init(t),j.state.textureUnits=L.getTextureUnits(),ie.push(j),ut.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),st.setFromProjectionMatrix(ut,un,t.reversedDepth),lt=this.localClippingEnabled,ct=hn.init(this.clippingPlanes,lt),A=fn.get(e,re.length),A.init(),re.push(A),V.enabled===!0&&V.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&pr(e,t,-1/0,M.sortObjects)}pr(e,t,0,M.sortObjects),A.finish(),M.sortObjects===!0&&A.sort(nt,rt),(mt=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1)&&_n.addToRenderList(A,e),this.info.render.frame++,ct===!0&&hn.beginShadows();let i=j.state.shadowsArray;if(gn.render(i,e,t),ct===!0&&hn.endShadows(),this.info.autoReset===!0&&this.info.reset(),(r&&ae.hasRenderPass())===!1){let n=A.opaque,r=A.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)hr(n,r,e,i[t]);mt&&_n.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];mr(A,e,n,n.viewport)}}else r.length>0&&hr(n,r,e,t),mt&&_n.render(e),mr(A,e,t)}N!==null&&le===0&&(L.updateMultisampleRenderTarget(N),L.updateRenderTargetMipmap(N)),r&&ae.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),B.resetDefaultState(),ue=-1,de=null,ie.pop(),ie.length>0?(j=ie[ie.length-1],L.setTextureUnits(j.state.textureUnits),ct===!0&&hn.setGlobalState(M.clippingPlanes,j.state.camera)):j=null,re.pop(),A=re.length>0?re[re.length-1]:null,se!==null&&se.renderEnd()},this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let ri=P.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){N=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,F.viewport(fe),F.scissor(pe),F.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(it).multiplyScalar(tt).floor(),pe.copy(at).multiplyScalar(tt).floor(),me=ot;if(n!==0&&(r=ri),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(fe),F.scissor(pe),F.setScissorTest(me),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}ue=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s),!en.textureFormatReadable(c)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!en.textureTypeReadable(l)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,rr.convert(c),rr.convert(l),a)}finally{let e=N===null?null:I.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s),!en.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!en.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,d),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,rr.convert(l),rr.convert(u),0);let f=N===null?null:I.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,f);let p=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,p,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,d),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.deleteBuffer(d),P.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()};let ai=P.createFramebuffer(),si=P.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rr.convert(t.format),_=rr.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,o,s,f,p,o,s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,ai),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,si);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,o,s,f,p,o,s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ce=0,le=0,N=null,F.reset(),B.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=G._getDrawingBufferColorSpace(e),t.unpackColorSpace=G._getUnpackColorSpace()}},g6=1/60,_6={gravity:20,countdown:3.5,matchTime:300,killGoal:10,endTime:12,respawn:3,spawnShield:2.5,gunRange:75,gunDamage:1.7,gunInterval:.1,gunCone:.24,gunHeat:.042,gunCool:.24,pickupRespawn:12,repair:35,specialPerSec:3.2,specialPerDamage:.7,turboDrain:30,turboRegen:11},eb={rocket:0,homing:1,mine:2},tb=[{name:`Roket petasan`,short:`Roket`,pickup:5,max:15,start:3,cooldown:.45},{name:`Petasan kejar`,short:`Kejar`,pickup:3,max:9,start:1,cooldown:.7},{name:`Tabung melon`,short:`Ranjau`,pickup:3,max:9,start:1,cooldown:.6}],nb={rocket:0,homing:1,mine:2,repair:3,turbo:4},rb=[`Roket petasan`,`Petasan kejar`,`Tabung melon`,`Servis bengkel`,`Jamu kuat`],Y={rocket:0,homing:1,mine:2,tire:3,barrel:4,durian:5,smoke:6},ib=[{name:`Angkot`,driver:`Bang Jali`,blurb:`Serba bisa. Ngetem di mana saja, nyerang dari mana saja.`,special:`tire`,specialName:`Ban serep`,specialHint:`Ban menggelinding mengejar musuh`,mass:1.5,hp:118,accel:19,maxSpeed:31,turn:2.35,grip:6.5,hw:.95,hh:.95,hl:2.1,ride:1.05,wheelR:.38,wheelX:.82,wheelF:1.3,wheelB:-1.3,pitch:1,stats:{speed:3,armor:3,power:3}},{name:`Bajaj`,driver:`Mpok Siti`,blurb:`Kecil dan lincah. Beloknya cuma dia dan Tuhan yang tahu.`,special:`smoke`,specialName:`Asap knalpot`,specialHint:`Jejak asap yang melukai dan memperlambat`,mass:.8,hp:98,accel:25,maxSpeed:36,turn:3,grip:7.5,hw:.72,hh:.88,hl:1.4,ride:.98,wheelR:.3,wheelX:.6,wheelF:.95,wheelB:-.85,pitch:1.55,stats:{speed:5,armor:1,power:3}},{name:`Truk oleng`,driver:`Cak Ndut`,blurb:`Berat dan bandel. Muatannya sering jatuh ke muka orang.`,special:`barrels`,specialName:`Muatan tumpah`,specialHint:`Menjatuhkan drum peledak ke belakang`,mass:3.1,hp:134,accel:15,maxSpeed:27.5,turn:1.95,grip:5.2,hw:1.25,hh:1.45,hl:3.5,ride:1.5,wheelR:.52,wheelX:1.06,wheelF:2.25,wheelB:-2,pitch:.68,stats:{speed:2,armor:4,power:5}},{name:`Bus malam`,driver:`Uda Rizal`,blurb:`Raja jalur lintas. Sekali klakson, satu kampung minggir.`,special:`telolet`,specialName:`Klakson telolet`,specialHint:`Gelombang suara yang melempar musuh di sekitar`,mass:3.6,hp:140,accel:14,maxSpeed:29,turn:1.75,grip:5.6,hw:1.3,hh:1.5,hl:4.5,ride:1.55,wheelR:.52,wheelX:1.1,wheelF:3,wheelB:-2.6,pitch:.6,stats:{speed:2,armor:5,power:3}},{name:`Pikap sayur`,driver:`Kang Dadang`,blurb:`Berangkat subuh bawa durian, pulang bawa kemenangan.`,special:`durian`,specialName:`Hujan durian`,specialHint:`Lima durian jatuh di sekitar target`,mass:1.8,hp:134,accel:20,maxSpeed:32.5,turn:2.25,grip:5.9,hw:.95,hh:.9,hl:2.35,ride:1,wheelR:.4,wheelX:.84,wheelF:1.5,wheelB:-1.4,pitch:.9,stats:{speed:4,armor:3,power:4}}],ab={gun:1,fire:2,special:4,turbo:8,handbrake:16,horn:32},ob=()=>({steer:0,throttle:0,btn:0,weapon:0}),sb=e=>Number.isFinite(e)?Math.round(Math.max(-1,Math.min(1,e))*127):0,cb=e=>({steer:sb(e.steer)/127,throttle:sb(e.throttle)/127,btn:e.btn&255,weapon:e.weapon>=0&&e.weapon<tb.length?e.weapon|0:0}),X={shot:0,launch:1,explode:2,hit:3,kill:4,pickup:5,smash:6,telolet:7,respawn:8,land:9,clang:10,special:11,horn:12,empty:13,start:14,end:15},lb=[{name:`Santai`,aim:.16,react:.9,damage:.55,fireRate:.45},{name:`Jago`,aim:.09,react:.5,damage:.8,fireRate:.75},{name:`Ganas`,aim:.04,react:.25,damage:1,fireRate:1}],ub=[`Mas Bro`,`Pakde Kumis`,`Neng Ayu`,`Ucok`,`Daeng`,`Mbah Gas`,`Aa Gondrong`,`Cik Lela`],db=class{ctx=null;master;noise;engines=new Map;skid=null;lastShot=0;volume=.8;lx=0;lz=0;rx=1;rz=0;unlock(){if(this.ctx)this.ctx.state===`suspended`&&this.ctx.resume();else try{let e=new AudioContext;this.ctx=e;let t=e.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=6,this.master=e.createGain(),this.master.gain.value=this.volume,this.master.connect(t).connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate,e.sampleRate);let n=this.noise.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1}catch{this.ctx=null}}setVolume(e){this.volume=e,this.ctx&&this.master.gain.setTargetAtTime(e,this.ctx.currentTime,.05)}suspend(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}out(e,t){let n=this.ctx,r=n.createGain();r.gain.value=e;let i=n.createStereoPanner();return i.pan.value=Math.max(-.85,Math.min(.85,t)),r.connect(i).connect(this.master),r}burst(e,t,n,r,i,a=`lowpass`,o=.8,s=0){let c=this.ctx,l=c.currentTime+s,u=c.createBufferSource();u.buffer=this.noise,u.loop=!0;let d=c.createBiquadFilter();d.type=a,d.Q.value=o,d.frequency.setValueAtTime(t,l),d.frequency.exponentialRampToValueAtTime(Math.max(30,n),l+e);let f=c.createGain();f.gain.setValueAtTime(1,l),f.gain.exponentialRampToValueAtTime(.001,l+e),u.connect(d).connect(f).connect(this.out(r,i)),u.start(l,Math.random()*.8),u.stop(l+e+.02)}tone(e,t,n,r,i,a=0,o=0,s=.005){let c=this.ctx,l=c.currentTime+o,u=c.createOscillator();u.type=e,u.frequency.setValueAtTime(t,l),u.frequency.exponentialRampToValueAtTime(Math.max(20,n),l+r);let d=c.createGain();d.gain.setValueAtTime(1e-4,l),d.gain.linearRampToValueAtTime(1,l+s),d.gain.setValueAtTime(1,l+Math.max(s,r*.55)),d.gain.exponentialRampToValueAtTime(.001,l+r),u.connect(d).connect(this.out(i,a)),u.start(l),u.stop(l+r+.02)}listener(e,t,n){this.lx=e,this.lz=t,this.rx=-Math.cos(n),this.rz=Math.sin(n)}place(e,t,n){let r=e-this.lx,i=t-this.lz,a=Math.hypot(r,i);return{v:Math.max(0,1-a/n)**1.7,p:a<3?0:(r*this.rx+i*this.rz)/a}}ui(e){this.ctx&&(e===`tap`?this.tone(`square`,520,620,.06,.12):e===`back`?this.tone(`square`,420,300,.07,.12):e===`go`?[392,523,659].forEach((e,t)=>this.tone(`square`,e,e,.1,.12,0,t*.06)):e===`count`?this.tone(`square`,440,440,.16,.2):e===`start`?this.tone(`square`,880,880,.42,.22):e===`win`?[523,659,784,1047,784,1047].forEach((e,t)=>this.tone(`square`,e,e,.15,.16,0,t*.13)):[392,370,349,311].forEach((e,t)=>this.tone(`triangle`,e,e*.98,.26,.25,0,t*.2)))}handle(e,t){if(!this.ctx||this.ctx.state!==`running`)return;let n=this.ctx.currentTime,{v:r,p:i}=this.place(e.x,e.z,e.t===X.explode||e.t===X.kill||e.t===X.telolet?130:75);if(r<.015&&e.t!==X.start&&e.t!==X.end)return;let a=.92+Math.random()*.16;switch(e.t){case X.shot:if(n-this.lastShot<.03)return;this.lastShot=n,this.burst(.07,3800*a,700,.34*r,i,`bandpass`,.7),this.tone(`square`,190*a,70,.05,.16*r,i);break;case X.launch:e.b===Y.mine?(this.tone(`triangle`,620,380,.1,.35*r,i),this.tone(`triangle`,540,330,.12,.3*r,i,.09)):(this.burst(.5,900*a,3600,.4*r,i,`bandpass`,1.6),this.tone(`sawtooth`,240,760*a,.35,.09*r,i));break;case X.explode:{let t=Math.min(1.5,e.v/5);this.burst(.75*t,2400*a,70,.85*r*t,i),this.tone(`sine`,120*a,34,.5*t,.8*r,i),this.burst(.14,6e3,1800,.3*r,i,`highpass`);break}case X.kill:this.burst(1.5,1800,50,+r,i),this.tone(`sine`,90,26,1.1,.9*r,i),e.a===t&&e.b!==t&&[659,880,1319].forEach((e,t)=>this.tone(`square`,e,e,.11,.14,0,.12+t*.08));break;case X.hit:e.a===t&&e.v>1?this.burst(.09,1500*a,400,Math.min(.4,.14+e.v*.02),0,`bandpass`,2):e.b===t&&this.tone(`triangle`,1350*a,1100,.035,.12);break;case X.clang:this.burst(.2,1500*a,260,Math.min(.75,e.v/22)*r,i,`bandpass`,1.3),this.tone(`triangle`,240*a,110,.15,Math.min(.5,e.v/30)*r,i);break;case X.smash:this.burst(.3,2600*a,500,.5*r,i,`bandpass`,.8),this.burst(.18,900,220,.5*r,i,`lowpass`,1,.06);break;case X.pickup:e.a===t&&[523,784,1047].forEach((t,n)=>this.tone(`square`,t*(e.b===3?.84:1),t,.08,.14,0,n*.055));break;case X.land:this.burst(.18,420,90,Math.min(.7,e.v/16)*r,i);break;case X.horn:{let t=[420,620,260,230,380][Math.round(e.b)]??400;for(let e of[t,t*1.26])this.tone(`sawtooth`,e,e,.34,.13*r,i,0,.02);break}case X.telolet:[587,740,880,740,587,880,988,740].forEach((e,t)=>{for(let n of[e,e*1.498])this.tone(`sawtooth`,n,n*1.01,.13,.17*r,i,t*.12,.012)}),this.tone(`sine`,70,40,.6,.8*r,i);break;case X.special:e.b===1?this.burst(1.1,500,1800,.45*r,i,`lowpass`,2):e.b!==3&&(this.tone(`sawtooth`,180,520,.3,.2*r,i),this.burst(.3,600,2e3,.35*r,i,`bandpass`,1));break;case X.empty:e.a===t&&(this.tone(`square`,210,190,.04,.14),this.tone(`square`,190,170,.04,.12,0,.07));break;case X.respawn:e.a===t&&[330,494,659].forEach((e,t)=>this.tone(`triangle`,e,e*1.02,.14,.24,0,t*.08))}}engineTick(e,t,n,r){let i=this.ctx;if(!i||i.state!==`running`)return;let a=new Map;if(r){let r=t[n]?.p;if(r){let i=e.vehicles.filter(e=>e.active&&e.alive).map(e=>({id:e.id,d:e.id===n?-1:Math.hypot(t[e.id].p.x-r.x,t[e.id].p.z-r.z)})).sort((e,t)=>e.d-t.d).slice(0,3);for(let e of i)e.d<50&&a.set(e.id,e.d)}}for(let[e,t]of this.engines)a.has(e)||(t.g.gain.setTargetAtTime(0,i.currentTime,.06),t.o1.stop(i.currentTime+.4),t.o2.stop(i.currentTime+.4),this.engines.delete(e));for(let[n,r]of a){let a=this.engines.get(n);if(!a){let e=i.createOscillator(),t=i.createOscillator(),r=i.createBiquadFilter(),o=i.createGain(),s=i.createStereoPanner();e.type=`sawtooth`,t.type=`square`,r.type=`lowpass`,o.gain.value=0,e.connect(r),t.connect(r),r.connect(o).connect(s).connect(this.master),e.start(),t.start(),a={o1:e,o2:t,f:r,g:o,pan:s},this.engines.set(n,a)}let o=e.vehicles[n],s=Math.abs(o.fwdSpeed),c=Math.min(3,Math.floor(s/11)),l=o.grounded>1?.35+((s-c*11)/11*.65+c*.12):1.05,u=(34+l*62)*ib[o.defIdx].pitch*(o.turboOn?1.25:1),d=r<0?{v:1,p:0}:this.place(t[n].p.x,t[n].p.z,50),f=i.currentTime;a.o1.frequency.setTargetAtTime(u,f,.05),a.o2.frequency.setTargetAtTime(u*.502,f,.05),a.f.frequency.setTargetAtTime(260+l*620+Math.abs(o.throttle)*420,f,.06),a.g.gain.setTargetAtTime((r<0?.13:.1*d.v)*(.55+.45*Math.abs(o.throttle)),f,.06),a.pan.pan.setTargetAtTime(d.p*.7,f,.08)}if(!this.skid){let e=i.createBufferSource();e.buffer=this.noise,e.loop=!0;let t=i.createBiquadFilter();t.type=`bandpass`,t.frequency.value=1700,t.Q.value=5;let n=i.createGain();n.gain.value=0,e.connect(t).connect(n).connect(this.master),e.start(),this.skid={g:n}}let o=e.vehicles[n],s=r&&o?.alive&&o.grounded>1?Math.max(0,Math.min(1,(o.slip-4)/9)):0;this.skid.g.gain.setTargetAtTime(s*.2,i.currentTime,.05)}},fb=(e,t,n)=>e<t?t:e>n?n:e,pb=e=>fb(e,0,1),mb=(e,t,n)=>e+(t-e)*n,hb=e=>{let t=pb(e);return t*t*(3-2*t)},gb=(e,t,n)=>e<t?Math.min(e+n,t):Math.max(e-n,t),_b=e=>{let t=e;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t},Z=class e{x;y;z;constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return this.x=e,this.y=t,this.z=n,this}copy(e){return this.set(e.x,e.y,e.z)}clone(){return new e(this.x,this.y,this.z)}add(e){return this.set(this.x+e.x,this.y+e.y,this.z+e.z)}sub(e){return this.set(this.x-e.x,this.y-e.y,this.z-e.z)}addS(e,t){return this.set(this.x+e.x*t,this.y+e.y*t,this.z+e.z*t)}mul(e){return this.set(this.x*e,this.y*e,this.z*e)}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}len(){return Math.hypot(this.x,this.y,this.z)}norm(){let e=this.len();return e>1e-6?this.mul(1/e):this}cross(e,t){return this.set(e.y*t.z-e.z*t.y,e.z*t.x-e.x*t.z,e.x*t.y-e.y*t.x)}dist(e){return Math.hypot(this.x-e.x,this.y-e.y,this.z-e.z)}flatDist(e){return Math.hypot(this.x-e.x,this.z-e.z)}},e8=class{x=0;y=0;z=0;w=1;set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}copy(e){return this.set(e.x,e.y,e.z,e.w)}setYaw(e){return this.set(0,Math.sin(e/2),0,Math.cos(e/2))}norm(){let e=Math.hypot(this.x,this.y,this.z,this.w)||1;return this.set(this.x/e,this.y/e,this.z/e,this.w/e)}integrate(e,t){let n=t*.5,{x:r,y:i,z:a,w:o}=this;return this.x+=n*(e.x*o+e.y*a-e.z*i),this.y+=n*(e.y*o+e.z*r-e.x*a),this.z+=n*(e.z*o+e.x*i-e.y*r),this.w+=n*(-e.x*r-e.y*i-e.z*a),this.norm()}rot(e,t){let{x:n,y:r,z:i,w:a}=this,o=2*(r*e.z-i*e.y),s=2*(i*e.x-n*e.z),c=2*(n*e.y-r*e.x);return t.set(e.x+a*o+r*c-i*s,e.y+a*s+i*o-n*c,e.z+a*c+n*s-r*o)}invRot(e,t){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.rot(e,t),this.x=-this.x,this.y=-this.y,this.z=-this.z,t}fwd(e){let{x:t,y:n,z:r,w:i}=this;return e.set(2*(t*r+i*n),2*(n*r-i*t),1-2*(t*t+n*n))}up(e){let{x:t,y:n,z:r,w:i}=this;return e.set(2*(t*n-i*r),1-2*(t*t+r*r),2*(n*r+i*t))}yaw(){let{x:e,y:t,z:n,w:r}=this;return Math.atan2(2*(e*n+r*t),1-2*(e*e+t*t))}nlerp(e,t){let n=this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w<0?-1:1;return this.set(mb(this.x,e.x*n,t),mb(this.y,e.y*n,t),mb(this.z,e.z*n,t),mb(this.w,e.w*n,t)).norm()}},t8=class{s;constructor(e){this.s=e>>>0||0x9e3779b9}next(){let e=this.s;return e^=e<<13,e^=e>>>17,e^=e<<5,this.s=e>>>0,(this.s&0xffffff)/16777216}range(e,t){return e+(t-e)*this.next()}int(e){return Math.floor(this.next()*e)}pick(e){return e[this.int(e.length)]}},n8=[{x:0,hw:6.5},{x:-88.5,hw:5},{x:88.5,hw:5}],r8=-58.5,i8=class e{heights=new Float32Array(6561);props=[];spawns=[];pickups=[];gn=new Z(0,1,0);groundProp=-1;cells=[];static HASH=12;static HN=20;constructor(){for(let e=0;e<81;e++)for(let t=0;t<81;t++)this.heights[e*81+t]=o8(-120+t*3,-120+e*3);this.layout(),this.buildHash(),this.aimSpawns()}aimSpawns(){let e=new Uint8Array(this.props.length).fill(1),t=new Z,n=new Z;for(let r of this.spawns){let i=r.yaw,a=-1/0;for(let o=-12;o<=12;o++){let s=r.yaw+o/12*Math.PI,c=1;for(let i of[-.35,-.15,0,.15,.35])for(let a of[-1.6,1.6]){let o=s+i;t.set(r.x+Math.cos(s)*a,this.terrain(r.x,r.z)+1.1,r.z-Math.sin(s)*a),n.set(t.x+Math.sin(o)*45,0,t.z+Math.cos(o)*45),n.y=Math.max(t.y,this.terrain(n.x,n.z)+1.1);let l=Math.max(Math.abs(n.x),Math.abs(n.z))>101?.45:1;c=Math.min(c,this.raycast(t,n,e,!0)*l)}let l=c-Math.abs(o)*.035;l>a&&(a=l,i=s)}r.yaw=i}}terrain(e,t){let n=fb((e+120)/3,0,79.999),r=fb((t+120)/3,0,79.999),i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a,c=a*81+i,l=this.heights,u=l[c],d=l[c+1],f=l[c+81],p=l[c+81+1];return o+s<=1?u+(d-u)*o+(f-u)*s:p+(f-p)*(1-o)+(d-p)*(1-s)}ground(e,t,n){let r=this.terrain(e,t);this.groundProp=-1,this.gn.set(this.terrain(e-.9,t)-this.terrain(e+.9,t),1.8,this.terrain(e,t-.9)-this.terrain(e,t+.9)).norm();let i=this.near(e,t);for(let a of i){let i=this.props[a];if(!i.walk)continue;let o=e-i.x,s=t-i.z,c=o*i.cos-s*i.sin,l=o*i.sin+s*i.cos;if(Math.abs(c)>i.hx||Math.abs(l)>i.hz)continue;let u=(l+i.hz)/(2*i.hz),d=i.y+i.s0+(i.s1-i.s0)*u;if(d>n||d<=r)continue;r=d,this.groundProp=a;let f=(i.s1-i.s0)/(2*i.hz);this.gn.set(-f*i.sin,1,-f*i.cos).norm()}return r}zone(e,t){let n=Math.abs(e),r=Math.abs(t),i=Math.hypot(e,t);return i<6?`grass`:n<6||r<6||i<19?`road`:t>-66&&t<-51?`river`:n>84&&n<93&&r<93||r>84&&r<93&&n<93?`road`:e>36&&e<81&&t>30&&t<81?`sawah`:e>-57&&e<-18&&t>6&&t<48?`concrete`:e>9&&e<81&&t>-48&&t<-9?`paving`:e<-9&&e>-81&&t>-48&&t<-9?`concrete`:t<-69&&t>-84||e<-18&&e>-81&&t>48&&t<84?`dirt`:`grass`}near(t,n){let r=fb(Math.floor((t+120)/e.HASH),0,e.HN-1),i=fb(Math.floor((n+120)/e.HASH),0,e.HN-1);return this.cells[i*e.HN+r]}buildHash(){let t=e.HN;for(let e=0;e<t*t;e++)this.cells.push([]);this.props.forEach((n,r)=>{if(n.ghost)return;let i=Math.abs(n.cos)*n.hx+Math.abs(n.sin)*n.hz+3.2,a=Math.abs(n.sin)*n.hx+Math.abs(n.cos)*n.hz+3.2,o=fb(Math.floor((n.x-i+120)/e.HASH),0,t-1),s=fb(Math.floor((n.x+i+120)/e.HASH),0,t-1),c=fb(Math.floor((n.z-a+120)/e.HASH),0,t-1),l=fb(Math.floor((n.z+a+120)/e.HASH),0,t-1);for(let e=c;e<=l;e++)for(let n=o;n<=s;n++)this.cells[e*t+n].push(r)})}hitProp=-2;raycast(e,t,n,r=!1){let i=1;this.hitProp=-2;let a=t.x-e.x,o=t.y-e.y,s=t.z-e.z;for(let t=0;t<this.props.length;t++){let c=this.props[t];if(c.ghost||!n[t]||r&&c.smash)continue;let l=e.x-c.x,u=e.z-c.z,d=l*c.cos-u*c.sin,f=l*c.sin+u*c.cos,p=a*c.cos-s*c.sin,m=a*c.sin+s*c.cos,h=Math.max(c.h,c.s0,c.s1),g=a8(d,e.y-c.y-h/2,f,p,o,m,c.hx,h/2,c.hz);if(g>=0&&g<i){if(c.s0!==c.s1){let t=f+m*g;if(e.y+o*g-c.y>c.s0+(c.s1-c.s0)*(t+c.hz)/(2*c.hz)+.2)continue}i=g,this.hitProp=t}}let c=Math.max(1,Math.ceil(Math.hypot(a,s)/2.5));for(let t=1;t<=c;t++){let n=t/c;if(n>i)break;if(e.y+o*n<this.terrain(e.x+a*n,e.z+s*n)){i=n,this.hitProp=-1;break}}return i}add(e,t,n,r={}){let i=r.yaw??0,a=r.h??2,o={kind:e,x:t,z:n,yaw:i,hx:r.hx??1,hz:r.hz??1,y:r.y??this.terrain(t,n),h:a,s0:r.s0??a,s1:r.s1??a,round:r.round??!1,walk:r.walk??!1,smash:r.smash??!1,hp:r.hp??0,explosive:r.explosive??!1,ghost:r.ghost??!1,variant:r.variant??0,sin:Math.sin(i),cos:Math.cos(i)};return this.props.push(o),o}layout(){let e=new t8(77123),t=Math.PI,n=Math.PI/2;this.add(`monument`,0,0,{hx:3.4,hz:3.4,h:14,round:!0}),n8.forEach((e,t)=>{this.add(`bridge`,e.x,r8,{hx:e.hw,hz:9.5,y:-.55,h:.6,s0:.6,s1:.6,walk:!0,variant:t})}),this.add(`canopy`,-38,22,{hx:11,hz:6,y:5.2,h:.9,walk:!0});for(let[e,t]of[[-47,18],[-29,18],[-47,26],[-29,26]])this.add(`column`,e,t,{hx:.35,hz:.35,h:5.2});for(let e of[-43,-38,-33])this.add(`pump`,e,22,{hx:.8,hz:1.3,h:2,hp:30,explosive:!0});this.add(`shop`,-38,39,{hx:9,hz:4.5,h:3.6,walk:!0,yaw:t}),this.add(`ramp`,-52,39,{hx:3,hz:5.5,h:3.6,s0:0,s1:3.6,walk:!0,yaw:n}),[[-76,57,t],[-60,56,t],[-44,58,t],[-28,57,t],[-70,75,t],[-52,76,t],[-34,75,t],[-74,20,n],[-74,36,n],[26,15.5,t],[44,15.5,t],[63,15.5,t],[22,40,-n],[22,58,-n],[22,75,-n]].forEach(([e,t,n],r)=>this.add(`house`,e,t,{hx:5,hz:4.2,h:4.4,yaw:n,variant:r})),this.add(`pos`,-66,47,{hx:1.6,hz:1.6,h:3,yaw:t});for(let e of[-7.6,7.6])this.add(`gapura`,e,46,{hx:.9,hz:.9,h:6.5,variant:e<0?0:1});this.add(`saung`,58,55,{hx:2.6,hz:2.6,h:3.2,yaw:.3});let r=0;for(let n of[-17,-29,-41])for(let i of[25,37,49,61,73])e.next()<.08||this.add(`stall`,i+e.range(-.8,.8),n,{hx:2.6,hz:1.6,h:2.8,smash:!0,hp:18,variant:r++,yaw:n===-29?0:t});for(let[t,n]of[[31,-23],[44,-35],[56,-23],[67,-35],[14,-35],[79,-23]])this.add(`cart`,t,n,{hx:.8,hz:1.2,h:2.1,smash:!0,hp:8,yaw:e.range(0,6),variant:r++});for(let e of[-19,-27])this.add(`gapura`,13,e,{hx:.7,hz:.7,h:6,variant:2});this.add(`watertower`,79,-44,{hx:2.2,hz:2.2,h:11,hp:0});for(let[e,n]of[[20,21],[35,20],[53,20]])this.add(`warung`,e,n+3.5,{hx:2.6,hz:1.8,h:3,smash:!0,hp:30,yaw:t,variant:r++});this.add(`halte`,-26,-14,{hx:7,hz:1.8,h:3.4,walk:!0,yaw:0}),this.add(`container`,-44,-26,{hx:6.2,hz:1.6,h:2.8,walk:!0,variant:0}),this.add(`container`,-44,-29.3,{hx:6.2,hz:1.6,h:2.8,walk:!0,variant:1}),this.add(`container`,-28,-40,{hx:6.2,hz:1.6,h:2.8,walk:!0,variant:2,yaw:.2}),this.add(`container`,-62,-43,{hx:6.2,hz:1.6,h:2.8,walk:!0,variant:3,yaw:-.1}),this.add(`ramp`,-54.7,-27.6,{hx:3,hz:4.5,h:2.8,s0:0,s1:2.8,walk:!0,yaw:n}),this.add(`ramp`,-33.3,-27.6,{hx:3,hz:4.5,h:2.8,s0:0,s1:2.8,walk:!0,yaw:-n}),this.add(`wreck`,-73,-17,{hx:1.4,hz:4.6,h:3,yaw:.35}),this.add(`wreck`,-18,-30,{hx:1.4,hz:4.6,h:3,yaw:.05,variant:1}),this.add(`ramp`,-40,-46.5,{hx:3.4,hz:4.5,h:2.6,s0:0,s1:2.6,walk:!0,yaw:t,variant:1}),this.add(`ramp`,40,-70.5,{hx:3.4,hz:4.5,h:2.6,s0:0,s1:2.6,walk:!0,yaw:0,variant:1}),this.add(`slab`,46,-97,{hx:10,hz:6,y:2.8,h:.5,walk:!0});for(let[e,t]of[[37,-92],[55,-92],[37,-102],[55,-102]])this.add(`column`,e,t,{hx:.45,hz:.45,h:2.9});this.add(`ramp`,31,-97,{hx:3,hz:5.2,h:3.3,s0:0,s1:3.3,walk:!0,yaw:n,variant:1}),this.add(`crane`,70,-98,{hx:1.6,hz:1.6,h:26}),this.add(`sandpile`,16,-99,{hx:3,hz:3,h:2.2,round:!0});for(let[e,t]of[[62,-80],[64,-81.5],[20,-80],[-22,-96],[-24,-95]])this.add(`drum`,e,t,{hx:.45,hz:.45,h:1.3,round:!0,smash:!0,hp:4,explosive:!0});for(let[e,t]of[[-36,-44],[-37.5,-43],[-64,-30],[-22,30],[-52,28],[30,-46],[76,24]])this.add(`drum`,e,t,{hx:.45,hz:.45,h:1.3,round:!0,smash:!0,hp:4,explosive:!0});for(let e=0;e<9;e++)this.add(`cone`,-8+e*2,-77,{hx:.3,hz:.3,h:.8,round:!0,smash:!0,hp:1});this.add(`billboard`,-24,-72,{hx:.5,hz:.5,h:9,yaw:.25,variant:0}),this.add(`billboard`,30,-8.6,{hx:.5,hz:.5,h:9,yaw:-.5,variant:1}),this.add(`billboard`,-80,7.8,{hx:.5,hz:.5,h:9,yaw:1.2,variant:2});for(let e=-80;e<=80;e+=20)Math.abs(e)<21||(Math.abs(e-r8)>11&&this.add(`pole`,-7.4,e,{hx:.2,hz:.2,h:8,round:!0,smash:!0,hp:12}),this.add(`pole`,e,-7.4,{hx:.2,hz:.2,h:8,round:!0,smash:!0,hp:12,yaw:n}));for(let[t,n]of[[36,28],[46,27.5],[57,27],[70,28],[34,44],[34,60],[34,76],[82,40],[82,62],[60,82.5],[46,82.5],[-14,66],[-14,80],[-84,47],[-16,40],[-60,10],[66,-50],[20,-50],[-14,-50],[-70,-49],[-30,-84],[-64,-84],[8.5,-88],[8.5,-102],[78,-84]])this.add(`palm`,t,n,{hx:.28,hz:.28,h:8,round:!0,smash:!0,hp:25,yaw:e.range(0,6),variant:e.int(3)});for(let[t,n]of[[14,30],[-64,29],[-63,66],[-20,70],[14,84],[-78,-44],[84,-80],[-8.5,-94],[-86,78],[76,84]])this.add(`tree`,t,n,{hx:.5,hz:.5,h:6,round:!0,hp:0,yaw:e.range(0,6),variant:e.int(3)});for(let t=0;t<96;t++){let n=t/96*Math.PI*2+e.range(-.02,.02),r=Math.max(Math.abs(Math.cos(n)),Math.abs(Math.sin(n))),i=e.range(109.5,117)/r;this.add(e.next()<.45?`palm`:`tree`,Math.cos(n)*i,Math.sin(n)*i,{ghost:!0,yaw:e.range(0,6),variant:e.int(3)})}for(let[e,t]of[[0,78],[-88,62],[-88,-30],[-66,-76],[0,-84],[88,-74],[88,-28],[88,52],[-58,6.5],[40,-9]])this.spawns.push({x:e,z:t,yaw:Math.atan2(-e,-t)});for(let[e,t]of[[14,14],[-14,-14],[0,34],[-38,39],[-38,30],[-60,67],[-66,0],[58,66],[44,42],[66,0],[43,-23],[67,-29],[-44,-27.6],[-70,-34],[0,-58.5],[-52,-92],[46,-97],[0,-96],[88,0],[-88,0],[-26,-20],[88,-90]])this.pickups.push({x:e,y:0,z:t});this.buildPickupHeights()}buildPickupHeights(){for(let e of this.pickups){let t=this.terrain(e.x,e.z);for(let n of this.props){if(!n.walk||n.kind===`canopy`)continue;let r=e.x-n.x,i=e.z-n.z,a=r*n.cos-i*n.sin,o=r*n.sin+i*n.cos;Math.abs(a)>n.hx||Math.abs(o)>n.hz||(t=Math.max(t,n.y+n.s0+(n.s1-n.s0)*(o+n.hz)/(2*n.hz)))}e.y=t}}};function a8(e,t,n,r,i,a,o,s,c){let l=0,u=1,d=[e,t,n],f=[r,i,a],p=[o,s,c];for(let e=0;e<3;e++){if(Math.abs(f[e])<1e-7){if(Math.abs(d[e])>p[e])return-1;continue}let t=(-p[e]-d[e])/f[e],n=(p[e]-d[e])/f[e];if(t>n&&([t,n]=[n,t]),l=Math.max(l,t),u=Math.min(u,n),l>u)return-1}return l}function o8(e,t){let n=0,r=Math.abs(e),i=Math.max(r,Math.abs(t));if(n+=hb((i-99)/18)*13,i>100&&(n+=Math.sin(e*.21)*Math.cos(t*.17)*1.6*hb((i-100)/12)),r<102){let e=Math.abs(t-r8);n-=(1-hb((e-2.5)/5))*2.7*(1-hb((r-93)/9))}if(e>36&&e<81&&t>30&&t<81){let r=Math.floor((e-36)/9),i=Math.min(hb((e-36)/3),hb((81-e)/6),hb((t-30)/6),hb((81-t)/6)),a=(e-36)%9<1.5||(t-30)%15<1.5?.42:0;n+=(r*.42+a)*i-.35*i}let a=Math.hypot(e+52,t+92);return n+=(1-hb(a/19))*5.2,n+=(t>12&&t<82&&e>-16&&e<16&&r>9)*.25*Math.sin(e*.5)*Math.sin(t*.35)}var s8=class{target=-1;goalX=0;goalZ=0;pickup=-1;thinkT=0;steerT=0;steerYaw=0;stuckT=0;reverseT=0;reverseDir=1;burstT=0;reactT=0;lastX=0;lastZ=0;moveT=0;weapon=0;offset=0},c8=new Z,l8=new Z,u8=[0,.3,-.3,.62,-.62,1,-1,1.5,-1.5];function d8(e,t,n,r,i){let a=lb[e.difficulty];n.thinkT-=i,n.steerT-=i,n.burstT-=i,n.thinkT<=0&&(n.thinkT=e.rng.range(.5,.9),function(e,t,n){n.offset===0&&(n.offset=e.rng.next()<.5?1:-1);let r=t.hp/t.def.hp,i=t.ammo[0]+t.ammo[1]+t.ammo[2],a=-1,o=1/0,s=e.ranking()[0];for(let r of e.vehicles){if(r===t||!r.active||!r.alive)continue;let i=t.p.flatDist(r.p);i*=.65+.35*(r.hp/r.def.hp),r.id===t.lastHitBy&&t.lastHitT>2&&(i*=.7),r===s&&r.kills>2&&(i*=.85),r.id===n.target&&(i*=.85);for(let n of e.vehicles)n!==t&&n.isBot&&n.active&&e.brains[n.id].target===r.id&&(i+=14);r.shieldT>.5&&(i+=40),i<o&&(o=i,a=r.id)}n.target=a,n.pickup=-1;let c=r<.45?95:i<3?60:16;for(let i=0;i<e.pickupType.length;i++){if(e.pickupT[i]>0)continue;let a=e.arena.pickups[i];if(a.y>e.arena.terrain(a.x,a.z)+1.2)continue;let o=e.pickupType[i],s=Math.hypot(a.x-t.p.x,a.z-t.p.z);if(o===nb.repair){if(r>.85)continue;s*=.35+r}else o===nb.turbo?s*=1.6:t.ammo[o]>6&&(s*=2);s<c&&(c=s,n.pickup=i)}n.pickup>=0?(n.goalX=e.arena.pickups[n.pickup].x,n.goalZ=e.arena.pickups[n.pickup].z):n.target<0&&(n.goalX=e.rng.range(-60,60),n.goalZ=e.rng.range(-40,60))}(e,t,n));let o=n.target>=0?e.vehicles[n.target]:null;if(o&&n.pickup<0){let e=t.p.flatDist(o.p),r=fb(e/45,0,.9);if(n.goalX=o.p.x+o.v.x*r,n.goalZ=o.p.z+o.v.z*r,e<9){let e=Math.atan2(t.p.x-o.p.x,t.p.z-o.p.z)+1.1*(n.offset>0?1:-1);n.goalX=o.p.x+Math.sin(e)*22,n.goalZ=o.p.z+Math.cos(e)*22}}let s=t.q.yaw(),c=Math.hypot(t.v.x,t.v.z),l=Math.atan2(n.goalX-t.p.x,n.goalZ-t.p.z),u=Math.hypot(n.goalX-t.p.x,n.goalZ-t.p.z);n.steerT<=0&&(n.steerT=.11,n.steerYaw=function(e,t,n,r,i,a){let o=fb(i*.95,9,26),s=_b(r-n),c=r,l=1/0,u=t.def.hw+.5;for(let r of u8){let i=n+fb(s,-1.7,1.7)+r,d=Math.sin(i),f=Math.cos(i),p=1,m=Math.min(o,Math.max(6,a));for(let n of[-u,u]){c8.set(t.p.x+f*n,t.p.y+.1,t.p.z-d*n),l8.set(c8.x+d*m,0,c8.z+f*m),l8.y=Math.max(e.arena.terrain(l8.x,l8.z)+t.def.ride*.8,t.p.y-m*.3);let r=e.arena.raycast(c8,l8,e.propAlive,!0),a=e.arena.hitProp;r<1&&!(a>=0&&e.arena.props[a].kind===`ramp`&&f8(e,a,i))&&(p=Math.min(p,r))}let h=t.p.x+d*m,g=t.p.z+f*m,_=(1-p)*4.5+Math.abs(r)*.9+Math.abs(_b(i-n))*.12;(Math.abs(h)>99||Math.abs(g)>99)&&(_+=2);for(let n of e.projectiles){if(n.type!==2&&n.type!==4)continue;let e=n.p.x-t.p.x,r=n.p.z-t.p.z,i=e*d+r*f;i>0&&i<m+4&&Math.abs(e*f-r*d)<u+1&&(_+=1.4)}_<l&&(l=_,c=i)}return c}(e,t,s,l,c,u)),r.btn=0;let d=_b(n.steerYaw-s);r.steer=fb(-d*2.1,-1,1),r.throttle=1,Math.abs(d)>1.3&&c>9&&(r.throttle=.35),Math.abs(d)>1.9&&c>14&&(r.btn|=ab.handbrake),Math.abs(d)<.18&&u>45&&t.turbo>55&&(r.btn|=ab.turbo),n.moveT+=i,n.moveT>.9&&(Math.hypot(t.p.x-n.lastX,t.p.z-n.lastZ)<1.6&&n.reverseT<=0&&(n.reverseT=e.rng.range(.8,1.4),n.reverseDir=e.rng.next()<.5?1:-1,n.offset=-n.offset||1),n.moveT=0,n.lastX=t.p.x,n.lastZ=t.p.z),n.reverseT>0&&(n.reverseT-=i,n.moveT=0,r.throttle=-1,r.steer=n.reverseDir,r.btn&=~(ab.turbo|ab.handbrake)),function(e,t,n,r,i,a,o){let s=t.lockId>=0?e.vehicles[t.lockId]:null;if(s&&s.alive?n.reactT+=a:n.reactT=0,n.reactT>i.react&&s&&(n.burstT<-.9/i.fireRate&&(n.burstT=e.rng.range(.6,1.3)),n.burstT>0&&t.heat<.85&&(r.btn|=ab.gun)),t.cdFire<=0&&e.rng.next()<a*2.6*i.fireRate){let r=n.target>=0?e.vehicles[n.target]:null;if(r&&r.alive&&r.shieldT<=0){let e=t.p.flatDist(r.p),a=Math.abs(_b(Math.atan2(r.p.x-t.p.x,r.p.z-t.p.z)-o));t.ammo[eb.rocket]>0&&a<.1&&e<60&&e>6&&n.reactT>i.react?c(eb.rocket):t.ammo[eb.homing]>0&&a<.5&&e<70&&e>12?c(eb.homing):t.ammo[eb.mine]>0&&a>2.3&&e<24&&c(eb.mine)}}function c(e){n.weapon=e,r.btn|=ab.fire}if(t.special>=100&&e.rng.next()<a*2){let n=999,i=999,a=999;for(let r of e.vehicles){if(r===t||!r.active||!r.alive)continue;let e=t.p.flatDist(r.p),s=Math.abs(_b(Math.atan2(r.p.x-t.p.x,r.p.z-t.p.z)-o));n=Math.min(n,e),s<1&&(i=Math.min(i,e)),s>2&&(a=Math.min(a,e))}let s=t.def.special;(s===`telolet`?n<15:s===`tire`?i<60:s===`durian`?i<50&&i>8:s===`barrels`?a<25:a<18||n<8)&&(r.btn|=ab.special)}}(e,t,n,r,a,i,s),r.weapon=n.weapon}function f8(e,t,n){let r=e.arena.props[t];return Math.cos(n-r.yaw)>.8}var p8=.15,m8=_6.gravity/p8/4,h8=2.75,g8=.75,_8=class{id;def=ib[0];defIdx=0;name=``;isBot=!0;active=!1;p=new Z;v=new Z;q=new e8;w=new Z;hp=100;turbo=100;special=35;heat=0;overheated=!1;ammo=[0,0,0];weapon=0;alive=!0;respawnT=0;shieldT=0;cdGun=0;cdFire=0;cdSpecial=0;smokeT=0;smokeTick=0;slowT=0;hornT=0;flipT=0;kills=0;deaths=0;lastHitBy=-1;lastHitT=0;lockId=-1;grounded=0;airT=0;steer=0;throttle=0;turboOn=!1;slip=0;fwdSpeed=0;comp=[0,0,0,0];constructor(e){this.id=e}setDef(e){this.defIdx=fb(e|0,0,ib.length-1),this.def=ib[this.defIdx]}spawn(e,t,n,r){this.p.set(e,r.ground(e,t,50)+this.def.ride+.4,t),this.v.set(0,0,0),this.w.set(0,0,0),this.q.setYaw(n),this.hp=this.def.hp,this.turbo=100,this.heat=0,this.overheated=!1,this.ammo=tb.map(e=>e.start),this.weapon=0,this.alive=!0,this.respawnT=0,this.shieldT=_6.spawnShield,this.cdGun=this.cdFire=this.cdSpecial=this.smokeT=this.slowT=this.flipT=this.airT=0,this.lastHitBy=-1,this.lockId=-1}radius(){return Math.max(1.3,(this.def.hw+this.def.hl)*.55)}},ex=new Z,tx=new Z,nx=new Z,rx=new Z,ix=new Z,ax=new Z,ox=new Z,sx=new Z,cx=new Z,lx=new Z,ux=ib.map(function(e){let t=e.hw*1.02,n=e.hl-t,r=Math.max(2,Math.ceil(n*2/(t*1.5))+1),i=[];for(let e=0;e<r;e++)i.push(-n+2*n*e/(r-1));return{r:t,off:i}});function dx(e,t,n,r,i,a){let o=e.def,s=fb(t.throttle,-1,1),c=(t.btn&ab.handbrake)!==0;e.steer=gb(e.steer,fb(t.steer,-1,1),i*7),e.throttle=s,e.turboOn=(t.btn&ab.turbo)!==0&&e.turbo>.5&&s>=0,e.turbo=fb(e.turbo+(e.turboOn?-_6.turboDrain:_6.turboRegen)*i,0,100);let l=e.slowT>0?.55:1;e.q.up(ex),e.q.fwd(tx),e.v.y-=_6.gravity*i,ox.set(0,0,0),ix.set(0,0,0);let u=e.airT,d=e.v.y,f=0,p=o.ride+p8;for(let t=0;t<4;t++){cx.set(t&1?o.wheelX:-o.wheelX,0,t<2?o.wheelF:o.wheelB),e.q.rot(cx,ax),lx.copy(e.p).add(ax);let r=n.ground(lx.x,lx.z,lx.y-p+g8+Math.max(0,-e.v.y*i*2)),a=ex.y>.25?p-(lx.y-r):0;if(e.comp[t]=fb(a,-.25,.45),a<=0)continue;f++;let s=n.gn;ix.add(s),sx.cross(e.w,ax).add(e.v);let c=sx.dot(s),l=m8*a-h8*c;a>.4&&(l+=m8*5*(a-.4)),l=fb(l,0,160),e.v.addS(s,l*i),sx.cross(ax,s),ox.addS(sx,l),a>.75&&(e.p.y+=(a-.75)*.5)}if(e.grounded=f,f>0?(u>.35&&a&&a.land(e,-d),e.airT=0):e.airT+=i,f>=2){ix.norm(),nx.copy(tx).addS(ix,-tx.dot(ix)).norm(),rx.cross(nx,ix);let t=e.v.dot(nx),n=e.v.dot(rx),r=o.maxSpeed*(e.turboOn?1.42:1)*l,a=0;e.turboOn?a=o.accel*1.9:s>0?a=t<-.5?32:o.accel*s:s<0&&(a=t>.8?-32*-s:o.accel*.75*s);let u=a>=0?r:r*.42,d=Math.abs(t)/u;a*t>0&&(a*=d<1?1-d*d*d:0);let f=t;t+=a*i,Math.abs(s)<.05&&!e.turboOn&&(t=gb(t,0,5*i)),d>1&&(t=gb(t,Math.sign(t)*u,14*i)),c&&(t=gb(t,0,15*i));let p=o.grip*(c?.28:1)*(e.turboOn?.8:1),m=n*Math.exp(-p*i),h=Math.abs(n)-Math.abs(m);!c&&Math.abs(t)>4&&(t+=Math.sign(t)*h*.45),e.v.addS(nx,t-f).addS(rx,m-n),n=m,e.slip=Math.abs(n),e.fwdSpeed=t;let g=fb(t/7,-1,1)*(1-.34*pb(Math.abs(t)/o.maxSpeed)),_=-e.steer*o.turn*g*(c?1.4:1),v=e.w.dot(ix),y=_+(v-_)*Math.exp(-9*i);e.w.addS(ix,y-v);let b=-y*t;ox.addS(nx,fb(-b*.035,-1.6,1.6)*6),ox.addS(rx,fb((t-f)/Math.max(i,1e-4),-30,30)*.16)}else{e.slip*=.95,e.fwdSpeed=e.v.dot(tx),e.w.y+=(-e.steer*1.1-e.w.y*.6)*i,sx.cross(ex,sx.set(0,1,0));let t=ex.y<.3?26:7;ox.addS(sx,t*((o.hh*o.hh+o.hl*o.hl)/3))}e.q.invRot(ox,cx);let m=(o.hh*o.hh+o.hl*o.hl)/3,h=(o.hw*o.hw+o.hl*o.hl)/3,g=(o.hw*o.hw+o.hh*o.hh)/3;cx.set(cx.x/m,cx.y/h,cx.z/Math.max(g,.35)),e.q.rot(cx,sx),e.w.addS(sx,i);let _=Math.exp(-(f>=2?1.6:1.1)*i),v=e.w.dot(ex);e.w.addS(ex,-v).mul(_).addS(ex,v);let y=e.w.len();y>9&&e.w.mul(9/y),e.p.addS(e.v,i),e.q.integrate(e.w,i),function(e,t,n){let r=e.def,i=(r.hh*r.hh+r.hl*r.hl)/3;for(let a=0;a<8;a++){cx.set(a&1?r.hw:-r.hw,a&2?r.hh:-r.hh*.62,a&4?r.hl:-r.hl),e.q.rot(cx,ax),lx.copy(e.p).add(ax);let o=t.ground(lx.x,lx.z,lx.y+.6+Math.max(0,-e.v.y*n))-lx.y;if(o<=0)continue;let s=t.gn;e.p.addS(s,Math.min(o,.4)*.5),sx.cross(e.w,ax).add(e.v);let c=sx.dot(s);if(c>=0)continue;let l=new Z().cross(ax,s),u=-1.15*c/(1+l.dot(l)/i);e.v.addS(s,u),e.w.addS(l,u/i),e.v.mul(.985),e.w.mul(.97)}}(e,n,i),function(e,t,n,r){let i=e.def,a=ux[e.defIdx];e.q.fwd(tx);let o=e.p.y-i.ride,s=e.p.y+i.hh,c=(i.hw*i.hw+i.hl*i.hl)/3;for(let l of a.off){let u=e.p.x+tx.x*l,d=e.p.z+tx.z*l,f=tx.y*l;for(let p of t.near(u,d)){if(!n[p])continue;let m=t.props[p],h=u-m.x,g=d-m.z,_=0,v=0,y=0;if(m.round){let e=Math.hypot(h,g);if((y=m.hx+a.r-e)<=0||(_=e>1e-4?h/e:1,v=e>1e-4?g/e:0,o+f>m.y+m.h||s+f<m.y))continue}else{let e=h*m.cos-g*m.sin,t=h*m.sin+g*m.cos,n=fb(e,-m.hx,m.hx),r=fb(t,-m.hz,m.hz),i=m.y+m.s0+(m.s1-m.s0)*(r+m.hz)/(2*m.hz);if(m.walk&&i<=o+f+g8||o+f>i||s+f<m.y)continue;let c=e-n,l=t-r,u=Math.hypot(c,l);if(u>a.r)continue;if(u>1e-4)c/=u,l/=u,y=a.r-u;else{let n=m.hx-Math.abs(e),r=m.hz-Math.abs(t);n<r?(c=Math.sign(e)||1,l=0,y=n+a.r):(c=0,l=Math.sign(t)||1,y=r+a.r)}_=c*m.cos+l*m.sin,v=-c*m.sin+l*m.cos}let b=tx.x*l,x=tx.z*l,S=e.v.x+e.w.y*x,C=e.v.z-e.w.y*b,w=S*_+C*v;if(m.smash){let t=Math.hypot(e.v.x,e.v.z);if(t*i.mass>4.5||t>6){r&&r.smash(p,e,t),e.v.mul(.985);continue}}if(e.p.x+=_*Math.min(y,.8),e.p.z+=v*Math.min(y,.8),w>=0)continue;let T=x*_-b*v,E=-1.22*w/(1+T*T/c);e.v.x+=_*E,e.v.z+=v*E,e.w.y+=T*E/c*.7,r&&w<-7&&r.bump(e,-w,u-_*a.r,e.p.y,d-v*a.r)}}}(e,n,r,a);let b=107-o.hw;e.p.x>b&&(e.p.x=b,e.v.x>0&&(e.v.x*=-.4)),e.p.x<-b&&(e.p.x=-b,e.v.x<0&&(e.v.x*=-.4)),e.p.z>b&&(e.p.z=b,e.v.z>0&&(e.v.z*=-.4)),e.p.z<-b&&(e.p.z=-b,e.v.z<0&&(e.v.z*=-.4)),e.q.up(ex),ex.y<.35&&e.v.len()<6?e.flipT+=i:e.flipT=Math.max(0,e.flipT-i*2),e.flipT>1.1&&(e.flipT=0,e.q.setYaw(e.q.yaw()),e.p.y=n.ground(e.p.x,e.p.z,e.p.y+1)+o.ride+.8,e.w.set(0,0,0),e.v.y=2),Number.isFinite(e.p.x+e.p.y+e.p.z+e.v.x+e.v.y+e.v.z+e.q.w)||e.spawn(0,30,Math.PI,n)}function fx(e,t,n){if(Math.abs(e.p.y-t.p.y)>e.def.hh+t.def.hh+.2)return;let r=e.def.hl+t.def.hl+1;if(Math.abs(e.p.x-t.p.x)>r||Math.abs(e.p.z-t.p.z)>r)return;let i=ux[e.defIdx],a=ux[t.defIdx];e.q.fwd(tx),t.q.fwd(nx);let o=0,s=0,c=0,l=0,u=0;for(let n of i.off)for(let r of a.off){let d=e.p.x+tx.x*n-(t.p.x+nx.x*r),f=e.p.z+tx.z*n-(t.p.z+nx.z*r),p=Math.hypot(d,f),m=i.r+a.r-p;m>o&&(o=m,s=p>1e-4?d/p:1,c=p>1e-4?f/p:0,l=n,u=r)}if(o<=0)return;let d=e.def.mass,f=t.def.mass,p=d+f;e.p.x+=s*o*(f/p),e.p.z+=c*o*(f/p),t.p.x-=s*o*(d/p),t.p.z-=c*o*(d/p);let m=tx.x*l,h=tx.z*l,g=nx.x*u,_=nx.z*u,v=e.v.x+e.w.y*h-(t.v.x+t.w.y*_),y=e.v.z-e.w.y*m-(t.v.z-t.w.y*g),b=v*s+y*c;if(b>=0)return;let x=(e.def.hw**2+e.def.hl**2)/3*d,S=(t.def.hw**2+t.def.hl**2)/3*f,C=h*s-m*c,w=_*s-g*c,T=-1.35*b/(1/d+1/f+C*C/x+w*w/S);e.v.x+=s*T/d,e.v.z+=c*T/d,t.v.x-=s*T/f,t.v.z-=c*T/f,e.w.y+=C*T/x*.8,t.w.y-=w*T/S*.8,n&&b<-7&&n(e,t,-b,e.p.x+m-s*i.r,(e.p.y+t.p.y)/2,e.p.z+h-c*i.r)}var px={[Y.rocket]:{dmg:17,radius:4.5,push:8},[Y.homing]:{dmg:14,radius:4,push:7},[Y.mine]:{dmg:24,radius:5.5,push:12},[Y.tire]:{dmg:36,radius:4.5,push:14},[Y.barrel]:{dmg:22,radius:6,push:11},[Y.durian]:{dmg:22,radius:5.4,push:8}},Q=new Z,mx=new Z,$=new Z,hx=new Z,gx=class{arena;vehicles=[];projectiles=[];propAlive;propHp;pickupType;pickupT;brains=[];events=[];tick=0;phase=0;phaseT=_6.countdown;winner=-1;difficulty=1;rng;nextId=1;cmds=[];constructor(e=1,t){this.arena=t??new i8,this.rng=new t8(e);let n=this.arena.props.length;this.propAlive=new Uint8Array(n),this.propHp=new Float32Array(n),this.pickupType=new Uint8Array(this.arena.pickups.length),this.pickupT=new Float32Array(this.arena.pickups.length);for(let e=0;e<6;e++)this.vehicles.push(new _8(e)),this.brains.push(new s8),this.cmds.push(ob());this.resetProps()}addPlayer(e,t,n,r){let i=this.vehicles[e];return i.active=!0,i.isBot=r,i.name=t,i.setDef(n),i.kills=i.deaths=0,i.special=35,this.respawn(i,!0),i}fillBots(e){let t=new Set(this.vehicles.filter(e=>e.active).map(e=>e.defIdx)),n=[...ub];for(let e of this.vehicles){let t=n.indexOf(e.name);e.active&&t>=0&&n.splice(t,1)}let r=this.vehicles.filter(e=>e.active).length;for(let i of this.vehicles){if(r>=e)break;if(i.active)continue;let a=ib.map((e,t)=>t).filter(e=>!t.has(e)),o=a.length?this.rng.pick(a):this.rng.int(ib.length);t.add(o);let s=n.splice(this.rng.int(n.length),1)[0]??`Bot`;this.addPlayer(i.id,s,o,!0),r++}}removePlayer(e){this.vehicles[e].active=!1}startMatch(){this.resetProps(),this.projectiles=[],this.phase=0,this.phaseT=_6.countdown,this.winner=-1;for(let e of this.vehicles)e.active&&(e.kills=e.deaths=0,e.special=35,e.alive=!1);for(let e of this.vehicles)e.active&&this.respawn(e,!0)}resetProps(){this.arena.props.forEach((e,t)=>{this.propAlive[t]=1,this.propHp[t]=e.hp});let e=[0,1,2,3,0,3,4,1];for(let t=0;t<this.pickupType.length;t++)this.pickupType[t]=e[t%e.length],this.pickupT[t]=0}ranking(){return this.vehicles.filter(e=>e.active).sort((e,t)=>t.kills-e.kills||e.deaths-t.deaths||e.id-t.id)}respawn(e,t=!1){let n=-1,r=-1;this.arena.spawns.forEach((t,i)=>{let a=200;for(let n of this.vehicles)n!==e&&n.active&&n.alive&&(a=Math.min(a,Math.hypot(n.p.x-t.x,n.p.z-t.z)));let o=a+this.rng.range(0,25);o>r&&(r=o,n=i)});let i=this.arena.spawns[n];e.spawn(i.x,i.z,i.yaw,this.arena),t||this.emit(X.respawn,e.id,0,0,e.p)}emit(e,t,n,r,i,a){this.events.push({t:e,a:t,b:n,v:r,x:i.x,y:i.y,z:i.z,x2:a?.x??0,y2:a?.y??0,z2:a?.z??0})}step(e){let t=g6;this.tick++,this.phaseT-=t,this.phase===0&&this.phaseT<=0?(this.phase=1,this.phaseT=_6.matchTime,this.emit(X.start,0,0,0,Q.set(0,0,0))):this.phase===1&&this.phaseT<=0&&this.finish();let n=this.phase===1;for(let r of this.vehicles){if(!r.active)continue;let i=e[r.id]??null;if(r.isBot&&(i=this.cmds[r.id],n&&r.alive&&d8(this,r,this.brains[r.id],i,t)),!i||!n){let e=this.cmds[r.id];r.isBot&&n||(e.steer=n?0:i?.steer??0,e.throttle=0,e.btn=this.phase===0?0:ab.handbrake,e.weapon=i?.weapon??0,i=e)}i&&(this.tickTimers(r,t),r.alive?(dx(r,i,this.arena,this.propAlive,t,this.hooks),n&&this.stepWeapons(r,i,t)):(r.respawnT-=t,r.respawnT<=0&&this.phase===1&&this.respawn(r)))}for(let e=0;e<6;e++){let t=this.vehicles[e];if(t.active&&t.alive)for(let n=e+1;n<6;n++){let e=this.vehicles[n];e.active&&e.alive&&fx(t,e,this.onRam)}}this.stepProjectiles(t),this.stepPickups(t)}finish(){this.phase!==2&&(this.phase=2,this.phaseT=_6.endTime,this.winner=this.ranking()[0]?.id??-1,this.emit(X.end,Math.max(0,this.winner),0,0,Q.set(0,0,0)))}tickTimers(e,t){e.cdGun=Math.max(0,e.cdGun-t),e.cdFire=Math.max(0,e.cdFire-t),e.cdSpecial=Math.max(0,e.cdSpecial-t),e.shieldT=Math.max(0,e.shieldT-t),e.slowT=Math.max(0,e.slowT-t),e.hornT=Math.max(0,e.hornT-t),e.lastHitT=Math.max(0,e.lastHitT-t),e.heat=pb(e.heat-_6.gunCool*t),e.overheated&&e.heat<.25&&(e.overheated=!1),this.phase===1&&(e.special=Math.min(100,e.special+_6.specialPerSec*t))}hooks={smash:(e,t,n)=>this.breakProp(e,t.id,n),bump:(e,t,n,r,i)=>{this.emit(X.clang,e.id,0,t,Q.set(n,r,i)),t>17&&this.damage(e,(t-17)*.35,-1,e.p)},land:(e,t)=>{t>5&&this.emit(X.land,e.id,0,t,e.p)}};onRam=(e,t,n,r,i,a)=>{if(this.emit(X.clang,e.id,t.id,n,Q.set(r,i,a)),n<10)return;let o=(n-8)*.75,s=Math.sqrt(e.def.mass),c=Math.sqrt(t.def.mass),l=s+c,u=mx.copy(t.p).sub(e.p).norm(),d=Math.max(0,e.v.dot(u)),f=Math.max(0,-t.v.dot(u)),p=(d+1)/(d+f+2);this.damage(t,o*2*(s/l)*(.35+p),e.id,e.p),this.damage(e,o*2*(c/l)*(1.35-p),t.id,t.p)};findTarget(e,t,n,r){e.q.fwd(hx);let i=Math.atan2(hx.x,hx.z),a=-1,o=1/0;for(let s of this.vehicles){if(s===e||!s.active||!s.alive)continue;let c=s.p.x-e.p.x,l=s.p.z-e.p.z,u=Math.hypot(c,l);if(u>n)continue;let d=t+Math.atan2(s.def.hw+.6,Math.max(u,2)),f=Math.abs(_b(Math.atan2(c,l)-i));if(f>d||Math.abs(s.p.y-e.p.y)>4+u*.35)continue;let p=u*(1+f*2.5);p>=o||(!r||this.sight(e.p,s.p))&&(o=p,a=s.id)}return a}sight(e,t){return Q.copy(e),mx.copy(t),Q.y+=.7,mx.y+=.5,this.arena.raycast(Q,mx,this.propAlive,!0)>=1}stepWeapons(e,t,n){if((this.tick+e.id)%4==0&&(e.lockId=this.findTarget(e,_6.gunCone,_6.gunRange,!0)),t.weapon!==e.weapon&&t.weapon<tb.length&&(e.weapon=t.weapon),t.btn&(ab.gun|ab.fire|ab.special)&&e.shieldT>0&&e.shieldT<_6.spawnShield-.5&&(e.shieldT=0),t.btn&ab.horn&&e.hornT<=0&&(e.hornT=.7,this.emit(X.horn,e.id,0,0,e.p)),t.btn&ab.gun&&e.cdGun<=0&&!e.overheated&&this.fireGun(e),t.btn&ab.fire&&e.cdFire<=0){let t=e.weapon;e.ammo[t]>0?(e.ammo[t]--,e.cdFire=tb[t].cooldown,this.launch(e,t===eb.rocket?Y.rocket:t===eb.homing?Y.homing:Y.mine)):(e.cdFire=.4,this.emit(X.empty,e.id,t,0,e.p))}t.btn&ab.special&&e.special>=100&&e.cdSpecial<=0&&(e.special=0,e.cdSpecial=1,this.fireSpecial(e)),e.smokeT>0&&(e.smokeT-=n,e.smokeTick-=n,e.smokeTick<=0&&(e.smokeTick=.16,e.q.fwd(hx),Q.copy(e.p).addS(hx,-e.def.hl-.8),this.spawnProj(Y.smoke,e.id,Q,$.set(0,.25,0),5)))}fireGun(e){e.cdGun=_6.gunInterval,e.heat+=_6.gunHeat,e.heat>=1&&(e.overheated=!0),e.q.fwd(hx),Q.copy(e.p).addS(hx,e.def.hl),Q.y+=e.def.hh*.55;let t=Q.clone(),n=e.isBot?lb[this.difficulty]:null,r=n?n.aim:.012,i=e.lockId>=0?this.vehicles[e.lockId]:null;if(i&&i.alive){$.copy(i.p).sub(t);let a=$.len();$.norm(),$.x+=this.rng.range(-r,r),$.y+=this.rng.range(-r,r)*.5,$.z+=this.rng.range(-r,r),$.norm();let o=t.clone().addS($,a),s=o.dist(i.p)<Math.max(i.def.hw,i.def.hh)+.35;if(s||o.addS($,20),this.emit(X.shot,e.id,s?i.id:255,+!!s,t,o),s){let t=1-.45*pb((a-25)/50);this.damage(i,_6.gunDamage*t*(n?n.damage:1),e.id,e.p),i.v.addS($,.25/i.def.mass)}return}$.copy(hx),$.x+=this.rng.range(-.015,.015),$.z+=this.rng.range(-.015,.015),$.norm();let a=t.clone().addS($,_6.gunRange),o=this.arena.raycast(t,a,this.propAlive),s=this.arena.hitProp;a.copy(t).addS($,_6.gunRange*o),this.emit(X.shot,e.id,255,+(o<1),t,a),s>=0&&this.hitProp(s,_6.gunDamage*1.6,e.id)}spawnProj(e,t,n,r,i,a=-1){let o={id:this.nextId,type:e,owner:t,p:n.clone(),v:r.clone(),ttl:i,age:0,target:a,grounded:!1};return this.nextId=this.nextId%65e3+1,this.projectiles.push(o),o}launch(e,t){if(e.q.fwd(hx),t===Y.mine){Q.copy(e.p).addS(hx,-e.def.hl-1),this.spawnProj(t,e.id,Q,$.copy(e.v).mul(.25).addS(hx,-2),45),this.emit(X.launch,e.id,t,0,Q);return}Q.copy(e.p).addS(hx,e.def.hl+.4),Q.y+=e.def.hh*.5,$.copy(hx);let n=Math.max(0,e.v.dot(hx));if(t===Y.rocket){let r=this.findTarget(e,.11,90,!1);if(r>=0){let t=this.vehicles[r],i=62+n*.6,a=Q.dist(t.p)/i;if($.copy(t.p).addS(t.v,a*.85).sub(Q).norm(),e.isBot){let e=lb[this.difficulty].aim*.7;$.x+=this.rng.range(-e,e),$.z+=this.rng.range(-e,e),$.norm()}}else $.y=Math.max($.y,0);this.spawnProj(t,e.id,Q,$.mul(62+n*.6),2.2)}else{let r=this.findTarget(e,.75,95,!1);$.y+=.12,this.spawnProj(t,e.id,Q,$.norm().mul(40+n*.4),4,r)}this.emit(X.launch,e.id,t,0,Q)}fireSpecial(e){e.q.fwd(hx);let t=e.def.special;if(this.emit(X.special,e.id,e.defIdx,0,e.p),t===`tire`){let t=this.findTarget(e,1.3,110,!1);Q.copy(e.p).addS(hx,e.def.hl+1),this.spawnProj(Y.tire,e.id,Q,$.copy(hx).mul(20+Math.max(0,e.v.dot(hx))),7,t)}else if(t===`smoke`)e.smokeT=3.2,e.smokeTick=0;else if(t===`barrels`)for(let t=0;t<5;t++){Q.copy(e.p).addS(hx,-e.def.hl-.9),Q.y+=.9;let n=(t-2)*2.6+this.rng.range(-.6,.6);$.copy(e.v).mul(.35).addS(hx,-7-t%2*3),$.x+=hx.z*n,$.z-=hx.x*n,$.y=4+this.rng.range(0,2),this.spawnProj(Y.barrel,e.id,Q,$,7+t*.2)}else if(t===`telolet`){this.emit(X.telolet,e.id,0,22,e.p);for(let t of this.vehicles){if(t===e||!t.active||!t.alive)continue;let n=t.p.dist(e.p);if(n>22)continue;let r=1-n/22*.6;$.copy(t.p).sub(e.p),$.y=0,$.norm(),t.v.addS($,22*r/Math.sqrt(t.def.mass)),t.v.y+=7*r,t.w.y+=this.rng.range(-3,3),t.slowT=Math.max(t.slowT,1.2),this.damage(t,25*r,e.id,e.p)}for(let t=0;t<this.arena.props.length;t++){let n=this.arena.props[t];n.smash&&this.propAlive[t]&&Math.hypot(n.x-e.p.x,n.z-e.p.z)<15&&this.breakProp(t,e.id,14)}}else{let t=this.findTarget(e,1.6,75,!1),n=t>=0?this.vehicles[t]:null;for(let t=0;t<5;t++){let r=1.05+t*.13;Q.copy(e.p),Q.y+=e.def.hh+.6,n?mx.copy(n.p).addS(n.v,r*.75):mx.copy(e.p).addS(hx,34);let i=t===0?0:4.5;mx.x+=this.rng.range(-i,i),mx.z+=this.rng.range(-i,i),mx.y=this.arena.ground(mx.x,mx.z,50),$.set((mx.x-Q.x)/r,(mx.y-Q.y)/r+.5*_6.gravity*r,(mx.z-Q.z)/r),this.spawnProj(Y.durian,e.id,Q,$,5)}}}stepProjectiles(e){let t=[],n=this.projectiles;this.projectiles=[];for(let r of n)this.stepProj(r,e)&&t.push(r);this.projectiles=t.concat(this.projectiles),this.projectiles.length>90&&this.projectiles.splice(0,this.projectiles.length-90)}stepProj(e,t){if(e.age+=t,e.ttl-=t,e.type===Y.smoke){if(e.p.addS(e.v,t),e.age>.25)for(let t of this.vehicles)t.active&&t.alive&&t.id!==e.owner&&t.p.dist(e.p)<3.2+t.def.hw&&(t.slowT=Math.max(t.slowT,.5),(this.tick+e.id)%12==0&&this.damage(t,3.6,e.owner,e.p));return e.ttl>0}let n=e.age>(e.type===Y.mine?.7:e.type===Y.barrel?.35:0),r=this.arena.ground(e.p.x,e.p.z,e.p.y+1),i=e.target>=0?this.vehicles[e.target]:null;if(e.type===Y.homing&&i?.alive&&i.active){let n=e.v.len();Q.copy(i.p).sub(e.p).norm(),$.copy(e.v).mul(1/n);let r=2.9*t,a=Math.acos(fb($.dot(Q),-1,1));if(a>.001){let e=Math.min(1,r/a);$.mul(1-e).addS(Q,e).norm()}e.v.copy($).mul(n)}else if(e.type===Y.tire){if(i?.alive&&i.active){let n=Math.atan2(i.p.x-e.p.x,i.p.z-e.p.z),r=Math.atan2(e.v.x,e.v.z),a=r+fb(_b(n-r),-3.2*t,3.2*t),o=Math.min(36,Math.hypot(e.v.x,e.v.z)+16*t);e.v.x=Math.sin(a)*o,e.v.z=Math.cos(a)*o}e.v.y-=_6.gravity*t,e.p.y<r+.5&&(e.p.y=r+.5,e.v.y=Math.max(e.v.y*-.35,0))}else if(e.type===Y.mine||e.type===Y.barrel){e.v.y-=_6.gravity*t;let n=e.type===Y.mine?.35:.45;if(e.p.y<=r+n){e.p.y=r+n,e.v.y<0&&(e.v.y=e.type===Y.barrel&&e.v.y<-2?-e.v.y*.4:0);let i=Math.exp(-(e.type===Y.mine?6:.9)*t);e.v.x*=i,e.v.z*=i,e.grounded=!0}}else e.type===Y.durian&&(e.v.y-=_6.gravity*t);Q.copy(e.p),mx.copy(e.p).addS(e.v,t);for(let t of this.vehicles)if(!(!t.active||!t.alive||t.id===e.owner&&(!n||e.age<(e.type===Y.mine?1.6:.8)||e.type===Y.homing||e.type===Y.tire||e.type===Y.rocket)||!n)&&t5(t,Q,mx,e.type===Y.mine?.9:e.type===Y.tire||e.type===Y.barrel?.55:.3))return this.explode(e,t.id),!1;if(e.type!==Y.mine||!e.grounded){let n=this.arena.raycast(Q,mx,this.propAlive);if(n<1){let r=this.arena.hitProp;if(e.type===Y.tire||e.type===Y.barrel||e.type===Y.mine){if(r>=0){if(this.arena.props[r].smash)this.breakProp(r,e.owner,10);else if(e.type===Y.tire)return e.p.copy(Q).addS(e.v,t*n),this.explode(e,-1),!1;else e.v.x*=-.5,e.v.z*=-.5,mx.copy(Q)}}else return e.p.copy(Q).addS(e.v,t*n),r>=0&&this.hitProp(r,30,e.owner),this.explode(e,-1),!1}}return e.p.copy(mx),e.type===Y.durian&&e.p.y<r+.3?(this.explode(e,-1),!1):e.ttl<=0?(e.type!==Y.mine&&this.explode(e,-1),!1):!0}explode(e,t){let n=px[e.type];this.emit(X.explode,e.owner,e.type,n.radius,e.p),this.blast(e.p,n.radius,n.dmg,n.push,e.owner,t)}blast(e,t,n,r,i,a){let o=e.clone(),s=i>=0&&this.vehicles[i].isBot?lb[this.difficulty].damage:1;for(let e of this.vehicles){if(!e.active||!e.alive)continue;let c=Math.max(0,e.p.dist(o)-e.def.hw),l=t+e.def.hl*.4;if(e.id!==a&&c>l)continue;let u=e.id===a?1:1-c/l*.75,d=e.id===i?.35:1;$.copy(e.p).sub(o),$.y=Math.max($.y,0)+1.2,$.norm();let f=r*u/Math.sqrt(e.def.mass);e.v.addS($,f),e.w.x+=this.rng.range(-1,1)*f*.18,e.w.z+=this.rng.range(-1,1)*f*.18,this.damage(e,n*u*d*s,i,o)}for(let e=0;e<this.arena.props.length;e++){let r=this.arena.props[e];r.hp<=0||!this.propAlive[e]||Math.hypot(r.x-o.x,r.z-o.z)-Math.min(r.hx,r.hz)<t&&Math.abs(r.y-o.y)<7&&this.hitProp(e,n*.9,i)}}hitProp(e,t,n){this.arena.props[e].hp<=0||!this.propAlive[e]||(this.propHp[e]-=t,this.propHp[e]<=0&&this.breakProp(e,n,8))}breakProp(e,t,n){if(!this.propAlive[e])return;this.propAlive[e]=0;let r=this.arena.props[e],i=new Z(r.x,r.y+.6,r.z),a=t>=0?this.vehicles[t].v:i;if(this.emit(X.smash,e&255,e>>8,n,i,a),r.explosive){let e=r.kind===`pump`;this.emit(X.explode,Math.max(0,t),100,e?9:6,i),this.blast(i,e?9:6,e?42:24,e?17:11,t,-1)}}damage(e,t,n,r){if(!e.alive||t<=0||this.phase!==1)return;if(e.shieldT>0&&(t*=.1),e.hp-=t,n>=0&&n!==e.id){e.lastHitBy=n,e.lastHitT=6;let r=this.vehicles[n];r.special=Math.min(100,r.special+t*_6.specialPerDamage)}if(this.emit(X.hit,e.id,n<0?255:n,t,e.p,r),e.hp>0)return;e.hp=0,e.alive=!1,e.respawnT=_6.respawn,e.deaths++;let i=n>=0&&n!==e.id?n:e.lastHitT>0?e.lastHitBy:-1;i>=0?this.vehicles[i].kills++:e.kills=Math.max(0,e.kills-1),this.emit(X.kill,i<0?255:i,e.id,0,e.p,e.v),i>=0&&this.vehicles[i].kills>=_6.killGoal&&this.finish()}stepPickups(e){for(let t=0;t<this.pickupType.length;t++){if(this.pickupT[t]>0){if(this.pickupT[t]-=e,this.pickupT[t]<=0){this.pickupT[t]=0;let e=this.rng.next();this.pickupType[t]=e<.28?0:e<.48?1:e<.66?2:e<.88?3:4}continue}let n=this.arena.pickups[t];for(let e of this.vehicles){if(!e.active||!e.alive||Math.hypot(e.p.x-n.x,e.p.z-n.z)>1.6+e.def.hl*.55||Math.abs(e.p.y-e.def.ride-n.y)>2.2)continue;let r=this.pickupType[t];if(r===nb.repair){if(e.hp>=e.def.hp)continue;e.hp=Math.min(e.def.hp,e.hp+_6.repair)}else if(r===nb.turbo)e.turbo=100,e.special=Math.min(100,e.special+30);else{if(e.ammo[r]>=tb[r].max)continue;e.ammo[r]=Math.min(tb[r].max,e.ammo[r]+tb[r].pickup)}this.pickupT[t]=_6.pickupRespawn,this.emit(X.pickup,e.id,r,0,e.p);break}}}},_x=new Z,e5=new Z;function t5(e,t,n,r){let i=e.def.hl+r+2;if(Math.abs(e.p.x-n.x)>i+3||Math.abs(e.p.z-n.z)>i+3)return!1;e.q.invRot(_x.copy(t).sub(e.p),_x),e.q.invRot(e5.copy(n).sub(e.p),e5);let a=e.def.hw+r,o=e.def.hh+r+.25,s=e.def.hl+r,c=0,l=1,u=[[_x.x,e5.x-_x.x,a],[_x.y,e5.y-_x.y,o],[_x.z,e5.z-_x.z,s]];for(let[e,t,n]of u){if(Math.abs(t)<1e-7){if(Math.abs(e)>n)return!1;continue}let r=(-n-e)/t,i=(n-e)/t;if(c=Math.max(c,Math.min(r,i)),l=Math.min(l,Math.max(r,i)),c>l)return!1}return!0}var n5=class{b=new DataView(new ArrayBuffer(8192));o=0;u8(e){this.b.setUint8(this.o++,e)}i8(e){this.b.setInt8(this.o++,e)}u16(e){this.b.setUint16(this.o,e,!0),this.o+=2}i16(e){this.b.setInt16(this.o,fb(Math.round(e),-32767,32767),!0),this.o+=2}u32(e){this.b.setUint32(this.o,e>>>0,!0),this.o+=4}f32(e){this.b.setFloat32(this.o,e,!0),this.o+=4}bytes(){return new Uint8Array(this.b.buffer,0,this.o).slice()}},r5=class{b;o=0;constructor(e){this.b=e}u8(){return this.b.getUint8(this.o++)}i8(){return this.b.getInt8(this.o++)}u16(){let e=this.b.getUint16(this.o,!0);return this.o+=2,e}i16(){let e=this.b.getInt16(this.o,!0);return this.o+=2,e}u32(){let e=this.b.getUint32(this.o,!0);return this.o+=4,e}f32(){let e=this.b.getFloat32(this.o,!0);return this.o+=4,e}get left(){return this.b.byteLength-this.o}},i5={alive:1,bot:2,over:4,turbo:8,smoke:16,ground:32};function a5(e,t=0,n=e.byteLength){let r=new r5(new DataView(e,t,n));if(r.u8()!==2)return null;let i=r.u32(),a=r.u32(),o=r.u8(),s=r.f32(),c=r.u8(),l=[],u=Math.min(r.u8(),6);for(let e=0;e<u;e++)l.push({id:r.u8(),flags:r.u8(),def:r.u8(),p:new Z(r.f32(),r.f32(),r.f32()),v:new Z(r.i16()/200,r.i16()/200,r.i16()/200),q:new e8().set(r.i16()/32767,r.i16()/32767,r.i16()/32767,r.i16()/32767).norm(),w:new Z(r.i16()/2e3,r.i16()/2e3,r.i16()/2e3),steer:r.i8()/127,throttle:r.i8()/127,hp:r.u16()/20,turbo:r.u16()/200,special:r.u8()/2,heat:r.u8()/255,ammo:[r.u8(),r.u8(),r.u8()],weapon:r.u8(),respawnT:r.u8()/40,shieldT:r.u8()/40,slowT:r.u8()/60,flipT:r.u8()/100,kills:r.u8(),deaths:r.u8(),lockId:r.u8(),fwdSpeed:r.i16()/200,slip:r.i16()/200});let d=[],f=r.u8();for(let e=0;e<f;e++)d.push({id:r.u16(),type:r.u8(),owner:r.u8(),p:new Z(r.i16()/100,r.i16()/100,r.i16()/100),v:new Z(r.i16()/200,r.i16()/200,r.i16()/200)});let p=r.u8(),m=new Uint8Array(p);for(let e=0;e<p;e+=8){let t=r.u8();for(let n=0;n<8&&e+n<p;n++)m[e+n]=t>>n&1}let h=new Uint8Array(r.u8());for(let e=0;e<h.length;e++)h[e]=r.u8();let g=[],_=r.u8();for(let e=0;e<_;e++)g.push({t:r.u8(),a:r.u8(),b:r.u8(),v:r.u8()/4,x:r.i16()/100,y:r.i16()/100,z:r.i16()/100,x2:r.i16()/100,y2:r.i16()/100,z2:r.i16()/100});return{tick:a,ack:i,phase:o,phaseT:s,winner:c===255?-1:c,vehicles:l,projectiles:d,props:m,pickups:h,events:g}}function o5(e,t){e.active=!0,(e.defIdx!==t.def||e.def===void 0)&&e.setDef(t.def),e.alive=(t.flags&i5.alive)!==0,e.isBot=(t.flags&i5.bot)!==0,e.overheated=(t.flags&i5.over)!==0,e.smokeT=t.flags&i5.smoke?1:0,e.hp=t.hp,e.special=t.special,e.heat=t.heat,e.ammo=t.ammo,e.respawnT=t.respawnT,e.shieldT=t.shieldT,e.kills=t.kills,e.deaths=t.deaths,e.lockId=t.lockId===255?-1:t.lockId}function s5(e,t){e.p.copy(t.p),e.v.copy(t.v),e.q.copy(t.q),e.w.copy(t.w),e.steer=t.steer,e.throttle=t.throttle,e.turbo=t.turbo,e.slowT=t.slowT,e.flipT=t.flipT,e.fwdSpeed=t.fwdSpeed,e.slip=t.slip,e.turboOn=(t.flags&i5.turbo)!==0,e.grounded=t.flags&i5.ground?4:0,e.airT=t.flags&i5.ground?0:e.airT}var c5=e=>e.vehicles.map(e=>({p:e.p.clone(),q:new e8().copy(e.q)})),l5=class{online=!1;world;localId;poses;prev;acc=0;inputs;constructor(e){this.world=new gx(e.seed,e.arena),this.world.difficulty=e.difficulty,this.localId=0,this.world.addPlayer(0,e.name,e.def,e.spectate===!0),this.world.fillBots(e.bots+1),this.world.startMatch(),this.poses=c5(this.world),this.prev=c5(this.world),this.inputs=this.world.vehicles.map(()=>null)}update(e,t){for(this.acc+=Math.min(e,.1),this.inputs[this.localId]=t;this.acc>=g6;)this.acc-=g6,this.world.vehicles.forEach((e,t)=>{this.prev[t].p.copy(e.p),this.prev[t].q.copy(e.q)}),this.world.step(this.inputs);let n=this.acc/g6;this.world.vehicles.forEach((e,t)=>u5(this.poses[t],this.prev[t],e,n))}takeEvents(){let e=this.world.events;return this.world.events=[],e}dispose(){}};function u5(e,t,n,r){t.p.dist(n.p)>6?(e.p.copy(n.p),e.q.copy(n.q)):(e.p.set(t.p.x+(n.p.x-t.p.x)*r,t.p.y+(n.p.y-t.p.y)*r,t.p.z+(n.p.z-t.p.z)*r),e.q.copy(t.q).nlerp(n.q,r))}var d5=.1,f5=class{ws;online=!0;world;localId=-1;code=``;ping=0;closed=!1;poses;onReady=null;onClose=null;lastError=0;snaps=[];events=[];pending=[];outbox=[];seq=0;acc=0;clock=0;offset=NaN;prev={p:new Z,q:new e8};err=new Z;errMsg=``;pingT=0;lastSnapAt=0;wasAlive=!1;names=new Map;constructor(e,t,n,r,i){this.ws=e,this.world=new gx(1,t),this.poses=c5(this.world),e.binaryType=`arraybuffer`,e.onopen=()=>{let e={v:1,name:n,def:r};i.mode===`create`?this.send({t:`create`,...e,level:i.level}):i.mode===`join`?this.send({t:`join`,...e,code:i.code}):this.send({t:`quick`,...e})},e.onmessage=e=>this.receive(e.data),e.onclose=()=>this.end(this.errMsg||(this.localId<0?`Server tidak bisa dihubungi.`:`Sambungan ke server terputus.`)),e.onerror=()=>void 0}send(e){this.ws.readyState===1&&this.ws.send(JSON.stringify(e))}end(e){this.closed||(this.closed=!0,this.onClose?.(e))}dispose(){this.onClose=null,this.closed=!0,this.ws.close()}receive(e){if(typeof e==`string`){let t=JSON.parse(e);if(t.t===`welcome`)this.localId=t.id,this.code=t.code;else if(t.t===`roster`){this.names=new Map(t.players.map(e=>[e.id,e.name]));for(let e of this.world.vehicles)e.name=this.names.get(e.id)??e.name}else t.t===`err`?this.errMsg=t.msg:t.t===`pong`&&(this.ping=Math.round((this.clock-t.n)*1e3));return}if(!(e instanceof ArrayBuffer))return;let t=a5(e);if(!t||this.localId<0)return;let n=this.snaps.length===0;this.lastSnapAt=this.clock;let r=t.tick*g6-this.clock;this.offset=Number.isNaN(this.offset)||Math.abs(r-this.offset)>.5?r:this.offset+(r-this.offset)*.06,this.snaps.push(t),this.snaps.length>20&&this.snaps.shift();for(let e of t.events)this.events.push(e);this.applyWorld(t),this.reconcile(t),n&&this.onReady?.()}applyWorld(e){let t=this.world;t.tick=e.tick,t.phase=e.phase,t.phaseT=e.phaseT,t.winner=e.winner;let n=new Set;for(let r of e.vehicles){let e=t.vehicles[r.id];e&&(n.add(r.id),o5(e,r),e.name=this.names.get(e.id)??e.name,r.id!==this.localId&&(s5(e,r),e.weapon=r.weapon))}for(let e of t.vehicles)n.has(e.id)||(e.active=!1);t.projectiles=e.projectiles.map(e=>({id:e.id,type:e.type,owner:e.owner===255?-1:e.owner,p:e.p,v:e.v,ttl:1,age:1,target:-1,grounded:!1})),t.propAlive.set(e.props.subarray(0,t.propAlive.length));for(let n=0;n<t.pickupType.length&&n<e.pickups.length;n++)t.pickupType[n]=e.pickups[n]&127,t.pickupT[n]=e.pickups[n]&128?0:1}reconcile(e){let t=e.vehicles.find(e=>e.id===this.localId),n=this.world.vehicles[this.localId];if(!t||!n)return;let r=n.p.clone();for(s5(n,t);this.pending.length&&this.pending[0].seq<=e.ack;)this.pending.shift();if(n.alive&&e.phase===1)for(let e of this.pending)dx(n,e.cmd,this.world.arena,this.world.propAlive,g6,null);let i=r.dist(n.p);this.lastError=i,i>8||!this.wasAlive?(this.err.set(0,0,0),this.prev.p.copy(n.p),this.prev.q.copy(n.q)):(this.err.add(r).sub(n.p),this.prev.p.add(n.p).sub(r)),this.wasAlive=n.alive}update(e,t){if(this.clock+=e,this.localId<0||!this.snaps.length)return;let n=this.world.vehicles[this.localId];for(this.acc+=Math.min(e,.1);this.acc>=g6;){this.acc-=g6;let e=cb(t);this.seq++,this.outbox.push(e),this.pending.push({seq:this.seq,cmd:e}),this.pending.length>180&&this.pending.shift(),n.weapon=e.weapon,this.prev.p.copy(n.p),this.prev.q.copy(n.q),n.alive&&this.world.phase===1&&dx(n,e,this.world.arena,this.world.propAlive,g6,null)}this.outbox.length&&this.ws.readyState===1&&(this.ws.send(function(e,t){let n=new n5;n.u8(1),n.u32(e),n.u8(t.length);for(let e of t)n.i8(sb(e.steer)),n.i8(sb(e.throttle)),n.u8(e.btn&255),n.u8(e.weapon&255);return n.bytes()}(this.seq-this.outbox.length+1,this.outbox)),this.outbox.length=0),this.err.mul(Math.exp(-11*e));let r=this.poses[this.localId];u5(r,this.prev,n,this.acc/g6),r.p.add(this.err);let i=this.clock+this.offset-d5,a=this.snaps[0],o=this.snaps[this.snaps.length-1];for(let e=this.snaps.length-1;e>0;e--)if(this.snaps[e-1].tick*.016666666666666666<=i){a=this.snaps[e-1],o=this.snaps[e];break}let s=Math.max(g6,(o.tick-a.tick)*g6),c=Math.max(0,Math.min(1.5,(i-a.tick*g6)/s));for(let e of o.vehicles){if(e.id===this.localId)continue;let t=a.vehicles.find(t=>t.id===e.id)??e;u5(this.poses[e.id],t,e,c)}for(let t of this.world.projectiles)t.p.addS(t.v,e);this.world.phaseT-=e,this.pingT-=e,this.pingT<=0&&(this.pingT=1,this.send({t:`ping`,n:this.clock})),this.clock-this.lastSnapAt>8&&(this.end(`Server tidak merespons. Cek sambungan internet atau WiFi.`),this.ws.close())}changeVehicle(e){this.send({t:`def`,def:e})}takeEvents(){let e=this.events;return this.events=[],e}},p5={plain:0,asphalt:1,grass:2,dirt:3,brick:4,plaster:5,roof:6,wood:7,metal:8,concrete:9,paving:10,leaf:11,tarp:12,paint:13,crate:14,rice:15,iRocket:16,iHoming:17,iMine:18,iRepair:19,iTurbo:20,thatch:21},m5={uRes:{value:new H(640,360)},uRetro:{value:1},uTime:{value:0}},h5=`
  uniform float uRetro;
  vec3 retroColor(vec3 c) {
    if (uRetro < 0.5) return c;
    ivec2 p = ivec2(gl_FragCoord.xy) & 3;
    int i = p.x + p.y * 4;
    float m[16] = float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
    return floor(c * 40.0 + (m[i] + 0.5) / 16.0) / 40.0;
  }
`,g5=`
  uniform vec2 uRes;
  uniform float uRetroV;
  vec4 retroSnap(vec4 p) {
    if (uRetroV < 0.5 || p.w <= 0.0) return p;
    vec2 g = uRes * 0.5;
    p.xy = floor(p.xy / p.w * g + 0.5) / g * p.w;
    return p;
  }
`,_5=function(){let e=new Uint8Array(360448),t=new t8(4242),n=(n,r)=>{let i=n*64*64*4;r((t,n,r)=>{let a=i+((n%64+64)%64*64+(t%64+64)%64)*4,o=Math.max(0,Math.min(255,r*255));e[a]=e[a+1]=e[a+2]=o,e[a+3]=255},()=>t.next())},r=(e,t,n,r,i=2)=>{for(let a=0;a<64;a+=i)for(let o=0;o<64;o+=i){let s=n+(r-n)*t();for(let t=0;t<i;t++)for(let n=0;n<i;n++)e(o+n,a+t,s)}};n(p5.plain,e=>{for(let t=0;t<64;t++)for(let n=0;n<64;n++)e(n,t,1)}),n(p5.asphalt,(e,t)=>{r(e,t,.8,.98);for(let n=0;n<26;n++){let n=t()*64,r=t()*64;e(n|0,r|0,.62),e(n+1|0,r|0,.66)}let n=t()*64;for(let r=0;r<40;r++)n+=t()*2-1,e(n|0,r,.6)}),n(p5.grass,(e,t)=>{r(e,t,.76,.94);for(let n=0;n<130;n++){let n=t()*64|0,r=t()*64|0,i=t()<.5?1:.66;e(n,r,i),e(n,r+1,i),e(n,r+2,i*.95)}}),n(p5.dirt,(e,t)=>{r(e,t,.8,1);for(let n=0;n<40;n++)e(t()*64|0,t()*64|0,.6)}),n(p5.brick,(e,t)=>{for(let n=0;n<64;n++)for(let r=0;r<64;r++){let i=n>>3,a=i&1?8:0,o=!(n&7)||!(r+a&15);e(r,n,o?.62:.84+((r+a>>4)*7+i*13)%5*.035+t()*.03)}}),n(p5.plaster,(e,t)=>{r(e,t,.92,1,4);for(let n=0;n<7;n++){let n=t()*64|0,r=6+t()*16;for(let t=0;t<r;t++)e(n,t,.84)}}),n(p5.roof,e=>{for(let t=0;t<64;t++)for(let n=0;n<64;n++){let r=t>>3,i=n+(r&1)*4&7,a=t&7;e(n,t,(a===0?.55:.78+a*.025)*(i===0?.74:.9+Math.sin(i/7*Math.PI)*.1))}}),n(p5.wood,(e,t)=>{for(let n=0;n<64;n++)for(let r=0;r<64;r++){let i=n>>4;e(n,r,n&15?.82+i*5%3*.06+Math.sin(r*.35+i*9+Math.sin(n))*.04+t()*.03:.5)}}),n(p5.metal,(e,t)=>{for(let n=0;n<64;n++)for(let r=0;r<64;r++)e(n,r,.82+Math.sin(n/8*Math.PI*2)*.16+t()*.02)}),n(p5.concrete,(e,t)=>{r(e,t,.88,1);for(let t=0;t<64;t++)e(t,0,.7),e(0,t,.7)}),n(p5.paving,(e,t)=>{for(let n=0;n<64;n++)for(let r=0;r<64;r++){let i=n>>3,a=!(n&7)||!(r+(i&1)*8&15);e(r,n,a?.66:.88+t()*.1)}}),n(p5.leaf,(e,t)=>{r(e,t,.7,1,4);for(let n=0;n<70;n++)e(t()*64|0,t()*64|0,.55)}),n(p5.tarp,e=>{for(let t=0;t<64;t++)for(let n=0;n<64;n++)e(n,t,n>>4&1?1:.52)}),n(p5.paint,(e,t)=>{r(e,t,.95,1,4);for(let n=0;n<14;n++)e(t()*64|0,t()*64|0,.72)});let i=(e,t)=>{for(let n=0;n<64;n++)for(let r=0;r<64;r++){let i=Math.min(r,n,63-r,63-n);e(r,n,i<5?i===4?.3:.62:.3+(r>>3&1)*.03+t()*.02)}};n(p5.crate,i),n(p5.rice,(e,t)=>{for(let n=0;n<64;n++)for(let r=0;r<64;r++)e(r,n,(r&7)<3?.66+t()*.1:.88+t()*.12)}),n(p5.thatch,(e,t)=>{for(let n=0;n<64;n++){let r=.7+t()*.3;for(let i=0;i<64;i++)t()<.08&&(r=.65+t()*.35),e(n,i,i&15?r:.5)}});let o=[[p5.iRocket,[`.....#.....`,`....###....`,`....###....`,`...#####...`,`...#####...`,`...#####...`,`...#####...`,`..#######..`,`.##.###.##.`,`.#..#.#..#.`,`....#.#....`]],[p5.iHoming,[`....###....`,`..##.#.##..`,`.#...#...#.`,`.#...#...#.`,`#.........#`,`####.#.####`,`#.........#`,`.#...#...#.`,`.#...#...#.`,`..##.#.##..`,`....###....`]],[p5.iMine,[`...#####...`,`...#...#...`,`....###....`,`..#######..`,`.#########.`,`.#########.`,`.#########.`,`.#########.`,`..#######..`,`..#######..`,`...#####...`]],[p5.iRepair,[`.##.....##.`,`.###...###.`,`..###.###..`,`...#####...`,`....###....`,`...#####...`,`..###.###..`,`.###...###.`,`###.....###`,`##.......##`,`...........`]],[p5.iTurbo,[`......##...`,`.....##....`,`....##.....`,`...###.....`,`..#######..`,`.....###...`,`.....##....`,`....##.....`,`...##......`,`..##.......`,`...........`]]];for(let[e,t]of o)n(e,(e,n)=>{i(e,n),t.forEach((t,n)=>[...t].forEach((t,r)=>{if(t===`#`)for(let t=0;t<4;t++)for(let i=0;i<4;i++)e(10+r*4+i,53-n*4-t,1)}))});let s=new si(e,64,64,22);return s.wrapS=s.wrapT=ci,s.magFilter=gm,s.minFilter=a,s.generateMipmaps=!0,s.needsUpdate=!0,s}();function e7(e,t){e.onBeforeCompile=e=>{e.uniforms.uTiles={value:_5},e.uniforms.uRes=m5.uRes,e.uniforms.uRetro=m5.uRetro,e.uniforms.uRetroV=m5.uRetro,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${g5}
${t?`attribute float layer; attribute vec2 tuv; varying vec2 vTuv; flat varying float vLayer;`:``}`).replace(`#include <project_vertex>`,`#include <project_vertex>
 gl_Position = retroSnap(gl_Position);
${t?`vTuv = tuv; vLayer = layer;`:``}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${h5}
${t?`precision mediump sampler2DArray; uniform sampler2DArray uTiles; varying vec2 vTuv; flat varying float vLayer;`:``}`).replace(`#include <dithering_fragment>`,`#include <dithering_fragment>
 gl_FragColor.rgb = retroColor(gl_FragColor.rgb);`),t&&(e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
 diffuseColor.rgb *= texture(uTiles, vec3(vTuv, floor(vLayer + 0.5))).rgb;`))},e.customProgramCacheKey=()=>`vg-${+!!t}`}function t7(){let e=new om({vertexColors:!0});return e7(e,!0),e}var n7=t7(),r7=2048,i7=1024,a7={},o7=null,s7={warung:{text:`WARUNG BU TINI`,w:512,h:96,bg:`#d7263d`,fg:`#ffffff`,sub:`nasi rames - es teh - kopi`,edge:`#ffc914`},warung2:{text:`PECEL LELE`,w:512,h:96,bg:`#ffc914`,fg:`#b3152b`,sub:`ayam - bebek - sambal gila`,edge:`#17a05e`},warung3:{text:`TAMBAL BAN`,w:512,h:96,bg:`#1b1b24`,fg:`#ffc914`,sub:`24 jam - tubles - isi angin`,edge:`#d7263d`},spbu:{text:`POM BENSIN`,w:512,h:96,bg:`#1f4e9e`,fg:`#ffffff`,sub:`mulai dari nol ya`,edge:`#ffc914`},toko:{text:`TOKO SUMBER REJO`,w:512,h:96,bg:`#17a05e`,fg:`#fff6c9`,sub:`sembako - pulsa - petasan`,edge:`#ffc914`},pasar:{text:`PASAR SIMPANG 4`,w:512,h:96,bg:`#1f4e9e`,fg:`#ffc914`,edge:`#ffffff`},terminal:{text:`TERMINAL`,w:512,h:96,bg:`#17a05e`,fg:`#ffffff`,sub:`hati-hati calo`,edge:`#ffffff`},kampung:{text:`KAMPUNG RUKUN`,w:512,h:96,bg:`#d7263d`,fg:`#ffffff`,sub:`ngebut benjol`,edge:`#ffffff`},angkot:{text:`08`,w:128,h:64,bg:`#ffffff`,fg:`#b3152b`,sub:`PASAR-PP`},angkotBack:{text:`DOA IBU`,w:256,h:64,bg:`#101018`,fg:`#ffc914`},truk1:{text:`PULANG MALU`,w:512,h:96,bg:`#1f4e9e`,fg:`#ffc914`,sub:`tak pulang rindu`,edge:`#d7263d`,style:`stripe`},truk2:{text:`UTAMAKAN SELAMAT`,w:512,h:64,bg:`#d7263d`,fg:`#ffffff`},bus:{text:`MALAM JAYA`,w:512,h:96,bg:`#00000000`,fg:`#ffc914`},busTop:{text:`LINTAS MALAM`,w:256,h:48,bg:`#0c0c12`,fg:`#ff9f1c`},pikap:{text:`SAYUR SEGAR`,w:256,h:64,bg:`#17a05e`,fg:`#ffffff`},plate:{text:`B 1945 VG`,w:128,h:48,bg:`#f4f4f0`,fg:`#14141a`},kaki5:{text:`BAKSO`,w:256,h:64,bg:`#1f4e9e`,fg:`#ffffff`},ad0:{text:`JAMU KUAT`,w:512,h:256,bg:`#17a05e`,fg:`#ffc914`,sub:`sekali teguk, turbo!`,edge:`#ffffff`,style:`stripe`},ad1:{text:`KERUPUK RAJA`,w:512,h:256,bg:`#d7263d`,fg:`#ffffff`,sub:`kriuknya sampai tetangga`,edge:`#ffc914`,style:`stripe`},ad2:{text:`SERVIS TV`,w:512,h:256,bg:`#1f4e9e`,fg:`#ffffff`,sub:`rusak dikit jadi rusak banget`,edge:`#ffc914`},zebra:{text:``,w:128,h:128,bg:`#00000000`,fg:`#e9e7dc`,style:`check`}};function c7(){let e=document.createElement(`canvas`);e.width=r7,e.height=i7;let t=e.getContext(`2d`);t.clearRect(0,0,r7,i7),t.textAlign=`center`,t.textBaseline=`middle`;let n=0,r=0,i=0,a=Object.entries(s7).sort((e,t)=>t[1].h-e[1].h);for(let[e,o]of a){if(n+o.w>r7&&(n=0,r+=i,i=0),i=Math.max(i,o.h),t.save(),t.beginPath(),t.rect(n,r,o.w,o.h),t.clip(),t.fillStyle=o.bg,t.fillRect(n,r,o.w,o.h),o.style===`stripe`){t.fillStyle=`rgba(255,255,255,0.10)`;for(let e=-o.h;e<o.w;e+=48)t.beginPath(),t.moveTo(n+e,r+o.h),t.lineTo(n+e+24,r+o.h),t.lineTo(n+e+24+o.h,r),t.lineTo(n+e+o.h,r),t.fill()}if(o.style===`check`){t.fillStyle=o.fg;for(let e=0;e<o.w;e+=32)t.fillRect(n+e,r,18,o.h)}if(o.edge&&(t.strokeStyle=o.edge,t.lineWidth=o.h*.1,t.strokeRect(n+o.h*.03,r+o.h*.03,o.w-o.h*.06,o.h-o.h*.06)),o.text){let e=o.h*(o.sub?.5:.66);t.font=`${e}px Bungee, Impact, sans-serif`;let i=t.measureText(o.text).width,a=o.w*.88;i>a&&(e*=a/i,t.font=`${e}px Bungee, Impact, sans-serif`);let s=r+o.h*(o.sub?.4:.54);t.fillStyle=`rgba(0,0,0,0.45)`,t.fillText(o.text,n+o.w/2+e*.06,s+e*.07),t.fillStyle=o.fg,t.fillText(o.text,n+o.w/2,s)}o.sub&&(t.font=`700 ${o.h*.2}px "Barlow Condensed", Arial, sans-serif`,t.fillStyle=o.fg,t.fillText(o.sub,n+o.w/2,r+o.h*.78)),t.restore(),a7[e]={u0:(n+.5)/r7,u1:(n+o.w-.5)/r7,v0:1-(r+o.h-.5)/i7,v1:1-(r+.5)/i7},n+=o.w}o7||(o7=new pd(e),o7.colorSpace=nn,o7.magFilter=gm,o7.minFilter=c,o7.anisotropy=4,l7.map=o7,l7.needsUpdate=!0)}var l7=new om({alphaTest:.4,side:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});e7(l7,!1);var u7=new K,d7=new U,f7=new U,p7=new U,m7=new U,h7=new U,g7=new U,_7=class{pos=[];nor=[];col=[];uv=[];lay=[];sPos=[];sNor=[];sUv=[];m=new li;stack=[];push(e,t,n,r=0,i=0,a=0,o=1){this.stack.push(this.m.clone());let s=new li().compose(new U(e,t,n),new or().setFromEuler(new ta(i,r,a,`YXZ`)),new U(o,o,o));return this.m.multiply(s),this}pop(){return this.m=this.stack.pop()??new li,this}quad(e,t,n,r,i,a={}){d7.set(...e).applyMatrix4(this.m),f7.set(...t).applyMatrix4(this.m),p7.set(...n).applyMatrix4(this.m),m7.set(...r).applyMatrix4(this.m);let o=1/(a.scale??2),s=Math.max(d7.distanceTo(f7),m7.distanceTo(p7))*o,c=Math.max(d7.distanceTo(m7),f7.distanceTo(p7))*o,l=a.uv??[0,0,s,0,s,c,0,c],u=a.shade??[1,1,1,1],d=p5[a.tex??`plain`];this.tri(d7,f7,p7,i,d,l[0],l[1],l[2],l[3],l[4],l[5],u[0],u[1],u[2]),this.tri(d7,p7,m7,i,d,l[0],l[1],l[4],l[5],l[6],l[7],u[0],u[2],u[3])}tri(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(h7.subVectors(t,e),g7.subVectors(n,e),h7.cross(g7),!(h7.lengthSq()<1e-12)){h7.normalize(),u7.setHex(r,nn),this.pos.push(e.x,e.y,e.z,t.x,t.y,t.z,n.x,n.y,n.z);for(let e=0;e<3;e++)this.nor.push(h7.x,h7.y,h7.z);for(let e of[d,f,p])this.col.push(u7.r*e,u7.g*e,u7.b*e);this.uv.push(a,o,s,c,l,u),this.lay.push(i,i,i)}}triangle(e,t,n,r,i=`plain`,a=2){d7.set(...e).applyMatrix4(this.m),f7.set(...t).applyMatrix4(this.m),p7.set(...n).applyMatrix4(this.m);let o=d7.distanceTo(f7)/a,s=d7.distanceTo(p7)/a;this.tri(d7,f7,p7,r,p5[i],0,0,o,0,o/2,s,1,1,1)}rawTri(e,t,n,r,i){this.pos.push(...e),this.nor.push(...t),this.col.push(...n),this.uv.push(...r),this.lay.push(p5[i],p5[i],p5[i])}box(e,t,n,r,i,a,o,s={}){let c=r/2,l=i/2,u=a/2,d=c*(s.tx??1),f=u*(s.tz??1),p=s.shear??0,m=s.ao??.8,h=[[e-c,t-l,n-u],[e+c,t-l,n-u],[e+c,t-l,n+u],[e-c,t-l,n+u],[e-d,t+l,n-f+p],[e+d,t+l,n-f+p],[e+d,t+l,n+f+p],[e-d,t+l,n+f+p]],g=[m,m,1,1],_=s.skip??``,v=s.top??o;return _.includes(`n`)||this.quad(h[3],h[2],h[6],h[7],o,{...s,shade:g}),_.includes(`s`)||this.quad(h[1],h[0],h[4],h[5],o,{...s,shade:g}),_.includes(`e`)||this.quad(h[2],h[1],h[5],h[6],o,{...s,shade:g}),_.includes(`w`)||this.quad(h[0],h[3],h[7],h[4],o,{...s,shade:g}),_.includes(`t`)||this.quad(h[7],h[6],h[5],h[4],v,s),_.includes(`b`)||this.quad(h[0],h[1],h[2],h[3],o,{...s,shade:[m*.8,m*.8,m*.8,m*.8]}),this}cyl(e,t,n,r,i,a,o,s,c={}){this.push(e,t,n,0,c.axis===`z`?Math.PI/2:0,c.axis===`x`?-Math.PI/2:0);let l=c.ao??.85;for(let e=0;e<o;e++){let t=e/o*Math.PI*2,n=(e+1)/o*Math.PI*2,u=Math.sin(t),d=Math.cos(t),f=Math.sin(n),p=Math.cos(n);this.quad([u*r,-a/2,d*r],[f*r,-a/2,p*r],[f*i,a/2,p*i],[u*i,a/2,d*i],s,{...c,shade:[l,l,1,1]}),c.caps!==!1&&(i>.01&&this.triangle([0,a/2,0],[u*i,a/2,d*i],[f*i,a/2,p*i],c.top??s,c.tex,c.scale),r>.01&&this.triangle([0,-a/2,0],[f*r,-a/2,p*r],[u*r,-a/2,d*r],s,c.tex,c.scale))}return this.pop()}ball(e,t,n,r,i,a={}){let o=a.seg??6,s=Math.max(3,o/2|0),c=a.sy??1,l=(i,l)=>{let u=i/s*Math.PI,d=l%o/o*Math.PI*2+(i&1)*(Math.PI/o),f=1+(a.rough??0)*Math.sin(l%o*12.9+i*78.2+(a.seed??0)*3.1);return[e+Math.sin(u)*Math.sin(d)*r*f,t+Math.cos(u)*r*c*f,n+Math.sin(u)*Math.cos(d)*r*f]};for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=.72+.28*(1-e/s),r=.72+.28*(1-(e+1)/s);this.quad(l(e+1,t),l(e+1,t+1),l(e,t+1),l(e,t),i,{tex:a.tex,shade:[r,r,n,n]})}}hull(e,t,n={}){let r=e.length,i=e.map(e=>new H(e[0],e[1])),a=up.triangulateShape(i,[]),o=Math.min(...e.map(e=>e[1])),s=Math.max(...e.map(e=>e[1])),c=n.ao??.72,l=e=>c+(1-c)*((e-o)/Math.max(.01,s-o)),u=p5[n.tex??`paint`],d=1/(n.scale??2);for(let n of a)for(let r of[1,-1]){let[i,a,o]=(r>0?[n[0],n[2],n[1]]:[n[0],n[1],n[2]]).map(t=>e[t]);d7.set(i[2]*r,i[1],i[0]).applyMatrix4(this.m),f7.set(a[2]*r,a[1],a[0]).applyMatrix4(this.m),p7.set(o[2]*r,o[1],o[0]).applyMatrix4(this.m),this.tri(d7,f7,p7,t,u,i[0]*d,i[1]*d,a[0]*d,a[1]*d,o[0]*d,o[1]*d,l(i[1]),l(a[1]),l(o[1]))}for(let i=0;i<r;i++){let a=e[i],o=e[(i+1)%r],s=n.colors?.[i];if(s===null)continue;let c=l(a[1]),u=l(o[1]);this.quad([-a[2],a[1],a[0]],[a[2],a[1],a[0]],[o[2],o[1],o[0]],[-o[2],o[1],o[0]],s??t,{...n,tex:n.tex??`paint`,shade:[c,c,u,u]})}}sign(e,t,n,r,i,a,o=0,s=0){let c=a7[e];if(!c)return;this.push(t,n,r,o,s);let l=[[-i/2,-a/2,0],[i/2,-a/2,0],[i/2,a/2,0],[-i/2,a/2,0]],u=[[c.u0,c.v0],[c.u1,c.v0],[c.u1,c.v1],[c.u0,c.v1]];d7.set(0,0,1).transformDirection(this.m);for(let e of[0,1,2,0,2,3])f7.set(...l[e]).applyMatrix4(this.m),this.sPos.push(f7.x,f7.y,f7.z),this.sNor.push(d7.x,d7.y,d7.z),this.sUv.push(u[e][0],u[e][1]);this.pop()}get triangles(){return this.pos.length/9+this.sPos.length/9}geometry(){let e=new al;return e.setAttribute(`position`,new dc(this.pos,3)),e.setAttribute(`normal`,new dc(this.nor,3)),e.setAttribute(`color`,new dc(this.col,3)),e.setAttribute(`tuv`,new dc(this.uv,2)),e.setAttribute(`layer`,new dc(this.lay,1)),e}signGeometry(){if(!this.sPos.length)return null;let e=new al;return e.setAttribute(`position`,new dc(this.sPos,3)),e.setAttribute(`normal`,new dc(this.sNor,3)),e.setAttribute(`uv`,new dc(this.sUv,2)),e}},e9=[[{body:2258134,second:0xffc914,accent:0xf4f4f0},{body:0xd7263d,second:0xf4f4f0,accent:0xffc914},{body:1548382,second:0xffffff,accent:0xffc914}],[{body:0xf2701d,second:2302764,accent:0xffc914},{body:2060241,second:2302764,accent:0xffffff},{body:0x9b2fae,second:2302764,accent:0xffc914}],[{body:0xe0b012,second:0xb3152b,accent:2051742},{body:1541466,second:0xd98e1f,accent:0xffc914},{body:0xc8324a,second:2842544,accent:0xffffff}],[{body:7024563,second:0xff7a1a,accent:0xffc914},{body:0xe8e8ea,second:0xd7263d,accent:2051742},{body:0xf7f86,second:0xffc914,accent:0xffffff}],[{body:0xe9e4d4,second:1548382,accent:0xd7263d},{body:2664376,second:0xffc914,accent:0xffffff},{body:2829107,second:0xd7263d,accent:0xffc914}]],t9=1710624,n9=2434347,r9=3561067,i9=0xc9ccd2,a9=(e,t,n,r,i,a=r9)=>e.quad(t,n,r,i,a,{shade:[.55,.7,1.75,1.35]});function o9(e,t,n,r,i,a,o,s=0){a9(e,[t,a,i],[t,a,r],[n,o,r],[n,o,i-s]),a9(e,[-t,a,r],[-t,a,i],[-n,o,i-s],[-n,o,r])}function s9(e,t,n,r,i,a,o,s=0){e.quad([t,i,r],[t,i,n],[t,a,n+s],[t,a,r+s],o,{tex:`paint`}),e.quad([-t,i,n],[-t,i,r],[-t,a,r+s],[-t,a,n+s],o,{tex:`paint`})}function c9(e,t,n,r,i,a,o){for(let s of[-1,1])e.box(t*s,n,r,i*1.25,a*1.25,.06,o?i9:t9,{ao:1}),e.box(t*s,n,r+(o?.05:-.05),i,a,.05,o?0xfff3c4:0xe0263a,{ao:1})}function l9(e,t,n){let r=t.wheelR;for(let i of[t.wheelF,t.wheelB])for(let t of[-1,1]){e.push(n*t,r,i);for(let n=0;n<6;n++){let i=-.25+n/6*(Math.PI+.5),a=-.25+(n+1)/6*(Math.PI+.5),o=r*1.32,s=.03*t,c=[s,0,0],l=[s,Math.sin(i)*o,Math.cos(i)*o],u=[s,Math.sin(a)*o,Math.cos(a)*o];t>0?e.triangle(c,u,l,921106):e.triangle(c,l,u,921106)}e.pop()}}var u9=e=>e.hw-.05;function d9(e,t,n,r,i){e.box(r,t+.08,n,.5,.16,.5,3882822),e.cyl(r,t+.25,n,.1,.1,.22,6,5659492),e.box(r,t+.42,n-.05,.2,.22,.62,3882822),e.box(r+.19,t+.36,n-.05,.16,.26,.26,6187834);for(let i of[-.055,.055])e.cyl(r+i,t+.45,n+.62,.035,.035,.8,5,2369067,{axis:`z`});e.cyl(r,t+.45,n+.95,.09,.09,.1,6,2369067,{axis:`z`});for(let r of[-1,1]){e.cyl(i*r,t+.16,n+.1,.12,.12,1.5,6,0xd6b45a,{axis:`z`,top:1708040});for(let a of[-.5,0,.5])e.cyl(i*r,t+.16,n+.1+a,.135,.135,.05,6,9071142,{axis:`z`});e.box(i*r,t+.03,n-.3,.3,.06,.1,0xb3152b)}}function f9(e,t,n,r,i){e.sign(`plate`,0,t,n,.46,.17),e.sign(`plate`,0,r,i,.46,.17,Math.PI)}var p9=[function(e,t,n){e.hull([[-2.02,.36,.93],[1.9,.36,.93],[2.08,.62,.9021],[2.03,1.02,.8835],[1.74,1.14,.8835],[1.12,1.9,.7812],[.9,1.97,.7626],[-1.92,1.99,.7626],[-2.08,1.12,.93]],n.body,{colors:[t9,n.accent,null,null,null,null,n.accent,null,null]}),e.quad([-.9021,.62,2.08],[.9021,.62,2.08],[.8835,1.02,2.03],[-.8835,1.02,2.03],n.body,{tex:`paint`}),e.quad([-.8835,1.02,2.03],[.8835,1.02,2.03],[.8835,1.14,1.74],[-.8835,1.14,1.74],n.body,{tex:`paint`}),a9(e,[-.93*.93,1.15,1.745],[.93*.93,1.15,1.745],[.7626,1.88,1.15],[-.7626,1.88,1.15]),e.quad([-.7812,1.88,1.15],[.7812,1.88,1.15],[.7626,1.97,.9],[-.7626,1.97,.9],n.accent,{tex:`paint`}),e.quad([.93,.36,-2.02],[-.93,.36,-2.02],[-.93,1.12,-2.08],[.93,1.12,-2.08],n.body,{tex:`paint`}),a9(e,[.8835,1.16,-2.09],[-.8835,1.16,-2.09],[-.93*.8,1.93,-1.95],[.93*.8,1.93,-1.95]),s9(e,.9420000000000001,-2.03,2,.62,.84,n.second),s9(e,.9440000000000001,-2.03,2,.84,.89,n.accent),o9(e,.91605,.7905,.5,1.68,1.16,1.84,.52),o9(e,.91605,.78585,-.55,.4,1.16,1.86),o9(e,.91605,.78585,-1.9,-.65,1.16,1.86),e.box(.91,1.08,-.1,.09,1.36,.94,1381659,{ao:1}),e.box(.92,.72,-.1,.09,.14,.84,0xb3152b,{ao:1}),e.box(1.03,.42,-.1,.24,.07,1,i9),e.box(1,1.12,-1.1,.06,1.3,.95,n.body,{tex:`paint`}),e.box(0,.46,2.06,1.84,.2,.16,t9),e.box(0,.46,-2.1,1.84,.2,.14,t9),e.box(0,.82,2.08,.8,.14,.05,t9),c9(e,.68,.8,2.07,.3,.2,!0),c9(e,.76,.86,-2.07,.16,.34,!1),l9(e,t,.93);for(let t of[-1.6,-.7])e.box(0,2.1,t,1.5,.05,.06,t9);for(let t of[-1,1])e.box(.72*t,2.1,-1.15,.05,.05,1.1,t9);e.cyl(0,2.2,-1.15,.38,.38,.2,9,n9,{top:3816002}),e.cyl(0,2.31,-1.15,.17,.17,.03,7,i9),d9(e,1.98,.15,0,.62),e.sign(`angkot`,-.36,1.32,1.66,.62,.31,0,-.68),e.sign(`angkotBack`,0,1.36,-2.14,1.2,.3,Math.PI,-.17),f9(e,.5,2.15,.56,-2.18)},function(e,t,n){e.hull([[-1.3,.3,.68],[.35,.3,.68],[.35,.95,.68],[-1.1,.98,.68],[-1.36,.7,.68]],n.body,{}),e.hull([[.3,.3,.68],[1.1,.34,.36],[1.32,.52,.26],[1.24,.86,.27],[.92,1.06,.48],[.34,1.06,.68]],n.body,{}),a9(e,[-.5,1.07,.93],[.5,1.07,.93],[.52,1.64,.62],[-.52,1.64,.62]);for(let t of[-1,1])e.box(.54*t,1.35,.77,.07,.62,.08,n.body,{shear:-.3});e.box(0,1.35,.79,.05,.56,.05,n.body,{shear:-.28}),e.hull([[-1.34,.98,.6732],[-1.22,.98,.6732],[-1.08,1.56,.646],[.7,1.6,.646],[.78,1.7,.5848],[.3,1.84,.5032],[-.95,1.82,.5032],[-1.28,1.62,.68*.9]],n.second,{tex:`thatch`,scale:1.4});for(let t of[-1,1])e.box(.64*t,1.28,-.02,.06,.66,.06,n.second);e.box(0,1,-.72,1.2,.2,.5,8003371),e.box(0,1.25,-1,1.2,.42,.14,9184307),e.box(0,1.02,.14,.5,.18,.34,2302764),e.box(0,1.28,.1,.4,.42,.24,n.accent),e.ball(0,1.6,.12,.15,0xa8714a,{seg:6}),e.box(0,1.69,.13,.32,.08,.34,0xd7263d),e.box(0,1.16,.62,.72,.05,.05,t9),s9(e,.6900000000000001,-1.28,.3,.56,.66,n.accent),e.box(0,.78,1.3,.24,.2,.08,i9),e.box(0,.78,1.35,.18,.15,.04,0xfff3c4,{ao:1}),e.box(0,.42,1.24,.42,.1,.3,t9),c9(e,.52,.62,-1.35,.14,.14,!1),e.box(0,.42,-1.34,1.3,.1,.1,i9);for(let t of[-1,1])e.box(.68*t,.38,-.85,.1,.5,.74,1052692,{tz:.6,ao:1});for(let t of[-1,1])e.cyl(.34*t,.34,-1.5,.09,.12,.5,6,6975094,{axis:`z`,top:657932});d9(e,1.82,-.2,0,.46),f9(e,.58,1.34,.52,-1.42)},function(e,t,n){let r=1.14;e.box(0,.66,-.3,.9,.24,6.3,2368554),e.hull([[1.5,.55,r],[3.35,.55,r],[3.46,.9,r],[3.42,1.6,r],[3.1,2.44,r*.92],[2.9,2.56,r*.9],[1.55,2.56,r*.9],[1.5,1.6,r]],n.body,{}),a9(e,[-1.083,1.66,3.415],[r*.95,1.66,3.415],[r*.88,2.4,3.13],[-1.14*.88,2.4,3.13]),o9(e,r*1.005,r*.935,1.95,3.25,1.62,2.36,.22),s9(e,1.152,1.52,3.42,1.2,1.4,n.second),e.box(0,1.16,3.47,1.5,.5,.06,t9);for(let t of[1.02,1.16,1.3])e.box(0,t,3.51,1.4,.05,.04,i9);e.box(0,.6,3.5,2.36,.34,.2,n.second),e.box(0,.84,3.52,2.36,.07,.16,i9),c9(e,.94,1.14,3.47,.26,.26,!0);for(let t of[-1,1])e.box(1.3099999999999998*t,1.9,3.2,.1,.42,.24,t9);for(let t=-2;t<=2;t++)e.box(t*.36,2.64,2.95,.16,.1,.12,0xff9f1c,{ao:1});let i=-1.1;e.box(0,1.02,i,2.4,.14,4.9,8016432,{tex:`wood`});for(let t of[-1,1]){e.box(1.17*t,1.72,i,.1,1.3,4.9,n.second,{tex:`wood`,scale:2.4}),e.box(1.2*t,2.42,i,.16,.12,4.9,n.accent,{tex:`paint`}),e.box(1.2*t,1.12,i,.16,.12,4.9,n.accent,{tex:`paint`});for(let r=-2;r<=2;r++)e.box(1.21*t,1.75,i+r*1.1,.16,1.44,.12,n.accent,{tex:`paint`})}e.box(0,1.72,1.3199999999999998,2.4,1.5,.1,n.second,{tex:`wood`}),e.box(0,1.72,-3.52,2.4,1.34,.1,n.second,{tex:`wood`}),e.sign(`truk1`,0,1.78,-3.5900000000000003,2.2,1,Math.PI),e.sign(`truk2`,0,.78,-3.52,1.9,.26,Math.PI),e.box(0,.78,-3.44,2.2,.3,.12,n.accent);let a=[0xc8324a,2060241,0xe0b012,1541466];for(let t=0;t<6;t++)e.cyl(-.62+t%3*.62,1.78,-2.7+Math.floor(t/3)*.72,.28,.28,1.35,7,a[t%4],{tex:`metal`,top:5264476});e.hull([[-1.55,2.3,1.1],[1.2,2.3,1.1],[1.1,2.72,.9],[-.1,2.92,.7],[-1.4,2.7,.9]],3108767,{tex:`leaf`}),c9(e,.98,1.02,-3.5,.2,.2,!1);for(let n of[t.wheelF,t.wheelB])for(let t of[-1,1])e.box(1.06*t,.98,n,.34,.1,1.3,t9);for(let t of[-1,1])e.box(+t,.5,-2.75,.5,.56,.05,1052692);d9(e,2.58,2.2,0,.78),f9(e,.6,3.62,1.02,-3.56)},function(e,t,n){let r=1.24;e.hull([[-4.35,.42,r],[4.3,.42,r],[4.5,.8,r],[4.46,1.5,r],[4.1,2.78,r*.95],[3.8,2.94,r*.9],[-4.2,2.94,r*.9],[-4.44,2.7,r*.95],[-4.46,.9,r]],n.body,{colors:[t9,null,null,null,null,0xf0f0f2,null,null,null]}),e.quad([-1.24,.42,4.3],[r,.42,4.3],[r,.8,4.5],[-1.24,.8,4.5],n.second,{tex:`paint`}),e.quad([-1.24,.8,4.5],[r,.8,4.5],[r,1.5,4.46],[-1.24,1.5,4.46],n.body,{tex:`paint`}),e.quad([-1.24,1.5,4.46],[r,1.5,4.46],[r*.95,2.78,4.1],[-1.178,2.78,4.1],t9),a9(e,[-1.1904,1.54,4.47],[-.04,1.54,4.47],[-.04,2.5,4.2],[-1.1408,2.5,4.2]),a9(e,[.04,1.54,4.47],[r*.96,1.54,4.47],[r*.92,2.5,4.2],[.04,2.5,4.2]),e.quad([-1.178,2.78,4.1],[r*.95,2.78,4.1],[r*.9,2.94,3.8],[-1.116,2.94,3.8],n.body,{tex:`paint`}),e.quad([r,.42,-4.35],[-1.24,.42,-4.35],[-1.24,.9,-4.46],[r,.9,-4.46],t9),e.quad([r,.9,-4.46],[-1.24,.9,-4.46],[-1.178,2.7,-4.44],[r*.95,2.7,-4.44],n.second,{tex:`paint`}),e.quad([r*.95,2.7,-4.44],[-1.178,2.7,-4.44],[-1.116,2.94,-4.2],[r*.9,2.94,-4.2],n.body,{tex:`paint`}),a9(e,[r*.86,1.9,-4.47],[-1.0664,1.9,-4.47],[-1.0168,2.56,-4.46],[r*.82,2.56,-4.46]);for(let t=0;t<4;t++)e.box(0,1+t*.1,-4.48,1.4,.05,.04,t9);o9(e,r*1.004,r*.965,-4.1,3.95,1.66,2.5,.2);for(let t=0;t<7;t++)s9(e,1.2458,-3.3+t*1.06,-3.2+t*1.06,1.64,2.5,t9);s9(e,1.252,-4.4,-.4,.5,1.6,n.second,1.6),s9(e,1.256,-.2,.25,.5,1.6,n.accent,1.6),s9(e,1.254,.5,.75,.5,1.6,n.second,1.6),e.sign(`bus`,1.27,1.2,-2.5,3,.62,Math.PI/2),e.sign(`bus`,-1.27,1.2,-2.5,3,.62,-Math.PI/2),e.sign(`busTop`,0,2.64,4.19,1.5,.24,0,-.27);for(let t of[1])e.box(1.2449999999999999*t,1.45,3.35,.04,1.8,.86,1381659,{ao:1}),a9(e,[1.27,.8,3.72],[1.27,.8,2.98],[1.26,2.25,2.98],[1.26,2.25,3.72]);c9(e,.88,.98,4.5,.46,.22,!0),e.box(0,.98,4.51,.9,.16,.05,i9),e.box(0,.52,4.44,2.5,.2,.2,t9),c9(e,1.02,1.2,-4.47,.2,.7,!1),e.box(0,.54,-4.46,2.5,.22,.16,t9);for(let t of[-1,1])e.box(1.46*t,2.3,4.42,.16,.5,.12,t9),e.box(1.34*t,2.58,4.3,.26,.06,.06,t9);l9(e,t,1.23);for(let t=-2;t<=2;t++)e.cyl(t*.3,3.1,3.35-Math.abs(t)*.08,.05,.15,.7,7,0xe0b012,{axis:`z`,top:3811845});e.box(0,3,3.1,1.6,.1,.2,t9),e.box(0,3.06,-2.2,1.5,.24,1.6,0xdcdde2,{tx:.9,tz:.9}),d9(e,2.95,1.5,0,.84),f9(e,.66,4.56,.66,-4.56)},function(e,t,n){e.hull([[.15,.4,.92],[2.12,.4,.92],[2.3,.62,.8924],[2.28,1,.8832],[1.5,1.14,.874],[1,1.8,.7544],[.8,1.86,.92*.8],[.2,1.86,.92*.8],[.12,1.1,.8924]],n.body,{}),a9(e,[-.8464,1.16,1.5],[.8464,1.16,1.5],[.92*.8,1.78,1.03],[-.92*.8,1.78,1.03]),o9(e,.8924,.7636,.28,1.42,1.14,1.76,.42),s9(e,.932,.14,2.24,.72,.82,n.accent),s9(e,.932,.14,2.24,.6,.7,n.second),a9(e,[.644,1.2,.13],[-.644,1.2,.13],[-.644,1.76,.17],[.644,1.76,.17]),e.box(0,.66,-1.12,1.86,.12,2.5,4868690,{tex:`metal`});for(let t of[-1,1]){e.box(.9*t,.88,-1.12,.08,.5,2.5,n.body,{tex:`metal`,scale:1.4});for(let r of[-2.2,-1.12,-.05])e.box(.9*t,1.42,r,.06,.66,.06,n.second);for(let r of[1.36,1.72])e.box(.9*t,r,-1.12,.05,.06,2.3,n.second)}e.box(0,.88,-2.35,1.86,.5,.08,n.body,{tex:`metal`,scale:1.4});for(let t of[1.36,1.72])e.box(0,t,-2.24,1.8,.06,.05,n.second);let r=0;for(let t=-2;t<=-.9;t+=.42)for(let n=-.62;n<=.63;n+=.41)e.ball(n+r%2*.06,1.1+r%3*.06,t,.25,r++%4==1?0xcfe3a0:8829002,{tex:`leaf`,seg:6,rough:.06,seed:r});for(let t=0;t<5;t++)e.ball(-.5+t*.27,1.5+t%2*.05,-1.5+t%3*.25,.22,0xa89a2e,{seg:7,rough:.28,seed:t,sy:1.15});for(let t of[-.55,0,.55])e.box(t,1.12,-.36,.48,.66,.46,0xd9c79a,{tex:`thatch`,tx:.8,tz:.7});for(let t=0;t<6;t++)e.cyl(-.6+t*.1,1.52,-.36+t%2*.1,.05,.02,.34,4,0xf2701d);e.box(0,.46,2.26,1.86,.2,.18,t9),e.box(0,.8,2.3,.9,.2,.05,t9),e.box(0,.8,2.33,.86,.04,.04,i9),c9(e,.7,.8,2.28,.28,.22,!0),c9(e,.8,.86,-2.4,.16,.26,!1),e.box(0,.48,-2.38,1.7,.14,.12,t9),l9(e,t,.91),d9(e,1.87,.45,0,.6),e.sign(`pikap`,0,.9,-2.41,1.1,.3,Math.PI),e.sign(`pikap`,.955,.9,-1.12,1.5,.36,Math.PI/2),e.sign(`pikap`,-.955,.9,-1.12,1.5,.36,-Math.PI/2),f9(e,.5,2.36,.6,-2.46)}],m9=[0xff5a3c,4164863,5820762,0xffffff,0xffc914],h9=e=>`<svg viewBox="0 0 24 24" aria-hidden="true">${e}</svg>`,g9={rocket:h9(`<path d="M12 2c3 3 4 6 4 10v4H8v-4c0-4 1-7 4-10z"/><path d="M8 12l-4 4v4l4-3M16 12l4 4v4l-4-3M11 17h2v5h-2z"/>`),homing:h9(`<path fill-rule="evenodd" d="M11 1h2v3.1A8 8 0 0 1 19.900 11H23v2h-3.100A8 8 0 0 1 13 19.900V23h-2v-3.100A8 8 0 0 1 4.100 13H1v-2h3.100A8 8 0 0 1 11 4.100zM12 6.200a5.800 5.800 0 1 0 0 11.600 5.800 5.800 0 0 0 0-11.600z"/><circle cx="12" cy="12" r="2.600"/>`),mine:h9(`<path fill-rule="evenodd" d="M8 2h8v4h-1.500v1.200C18 8 19.500 10 19.500 13v4c0 3-2 5-4.500 5H9c-2.500 0-4.500-2-4.500-5v-4c0-3 1.500-5 5-5.800V6H8zm2 1.600V5h4V3.600z"/>`),gun:h9(`<path d="M2 8h13V6h3v2h4v3h-4v2h-5l-1 3H9l-.500 4H4l1-7H2z"/>`),special:h9(`<path d="M12 1l2.800 6.800L22 8.500l-5.500 4.800L18.200 21 12 17l-6.200 4 1.700-7.700L2 8.500l7.200-.700z"/>`),turbo:h9(`<path d="M14 1L4 14h6l-2 9L19 9h-6.500z"/>`),brake:h9(`<path fill-rule="evenodd" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 2.600a6.400 6.400 0 1 1 0 12.800 6.400 6.400 0 0 1 0-12.800z"/><path d="M10.800 7.500h2.400v6h-2.400zM10.800 14.800h2.400v2.200h-2.400z"/>`),next:h9(`<path d="M4 5l8 7-8 7zM12 5l8 7-8 7z"/>`),prev:h9(`<path d="M20 5l-8 7 8 7zM12 5l-8 7 8 7z"/>`),pause:h9(`<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>`),full:h9(`<path d="M3 3h7v3H6v4H3zM14 3h7v7h-3V6h-4zM3 14h3v4h4v3H3zM18 14h3v7h-7v-3h4z"/>`)},_9=[g9.rocket,g9.homing,g9.mine],eS=`
<div class="hurt"></div>
<div class="tags"></div>
<div class="reticle" hidden><i></i><i></i><i></i><i></i></div>
<ol class="board"></ol>
<div class="clock"><b>5:00</b><span>Poin <em>0</em> dari ${_6.killGoal}</span></div>
<div class="corner"><canvas class="radar" width="176" height="176"></canvas><button class="ico pause" type="button" aria-label="Jeda">${g9.pause}</button></div>
<ul class="feed"></ul>
<div class="banner"><b></b><span></span></div>
<div class="count"></div>
<div class="vitals">
  <div class="plate"><strong></strong><span class="hpn"></span></div>
  <div class="bar hp"><i></i><u></u></div>
  <div class="bar turbo"><i></i></div>
</div>
<div class="arms">
  <div class="slots">${tb.map((e,t)=>`<div class="slot" data-w="${t}">${_9[t]}<b>0</b><small>${e.short}</small></div>`).join(``)}</div>
  <div class="bar jurus"><i></i><span></span></div>
  <div class="bar heat"><i></i></div>
</div>
<div class="touch">
  <div class="stick-zone"><div class="stick"><div class="knob"></div></div></div>
  <div class="pad">
    <button type="button" class="t gun" data-btn="gun" aria-label="Tembak senapan">${g9.gun}</button>
    <button type="button" class="t fire" data-btn="fire" aria-label="Tembak senjata"><span class="wi">${_9[0]}</span><b>0</b></button>
    <button type="button" class="t special" data-btn="special" aria-label="Jurus">${g9.special}</button>
    <button type="button" class="t turbo" data-btn="turbo" aria-label="Turbo">${g9.turbo}</button>
    <button type="button" class="t hand" data-btn="handbrake" aria-label="Rem tangan">${g9.brake}</button>
    <button type="button" class="t next" data-btn="next" aria-label="Ganti senjata">${g9.next}</button>
  </div>
</div>`,tS=new U,nS=[`melibas`,`bikin mogok`,`menyerempet habis`,`menggilas`,`memetasani`],rS=class{root;q;tags=[];map;radar;bannerT=0;hurtT=0;boardT=0;radarT=0;lastCount=-1;cache=new Map;specialReady=!1;warned=!1;onCount=null;constructor(e,t){this.root=document.createElement(`div`),this.root.id=`hud`,this.root.hidden=!0,this.root.innerHTML=eS,e.append(this.root),this.q=e=>this.root.querySelector(e);let n=this.q(`.tags`);for(let e=0;e<6;e++){let e=document.createElement(`div`);e.className=`tag`,e.innerHTML=`<b></b><i><u></u></i>`,e.hidden=!0,n.append(e),this.tags.push(e)}this.radar=this.q(`.radar`).getContext(`2d`),this.map=function(e){let t=document.createElement(`canvas`);t.width=t.height=240;let n=t.getContext(`2d`),r={grass:`#5c7a38`,road:`#8d8c97`,dirt:`#8c6a42`,paving:`#9a6a50`,sawah:`#86a832`,river:`#3f6f7a`,concrete:`#77746c`};for(let t=-120;t<120;t+=2)for(let i=-120;i<120;i+=2)n.fillStyle=Math.max(Math.abs(i),Math.abs(t))>107?`#33432a`:r[e.zone(i+1,t+1)],n.fillRect(i+120,t+120,2,2);for(let t of e.props)t.ghost||t.smash||t.kind===`column`||(n.save(),n.translate(t.x+120,t.z+120),n.rotate(-t.yaw),n.fillStyle=t.kind===`bridge`?`#a9a8b2`:t.kind===`ramp`?`#ffc914`:t.kind===`house`?`#b5563a`:`#3a3742`,n.fillRect(-t.hx,-t.hz,t.hx*2,t.hz*2),n.restore());return t}(t)}set(e,t,n){this.cache.get(e)!==t&&(this.cache.set(e,t),n(t))}reset(e,t){this.cache.clear(),this.q(`.feed`).textContent=``,this.bannerT=this.hurtT=0,this.q(`.banner`).classList.remove(`on`),this.lastCount=-1,this.specialReady=this.warned=!1;let n=e.vehicles[t];this.q(`.plate strong`).textContent=n.def.name}banner(e,t=``,n=`yellow`,r=1.6){let i=this.q(`.banner`);i.dataset.tone=n,i.querySelector(`b`).textContent=e,i.querySelector(`span`).textContent=t,i.classList.remove(`on`),i.offsetWidth,i.classList.add(`on`),this.bannerT=r}feed(e,t,n,r){let i=document.createElement(`li`);r&&(i.className=`mine`);for(let[r,a]of[[`b`,e],[`span`,t],[`b`,n]]){let e=document.createElement(r);e.textContent=a,i.append(e)}let a=this.q(`.feed`);for(a.append(i);a.children.length>4;)a.firstChild.remove();setTimeout(()=>i.remove(),5200)}handle(e,t,n){if(e.t===X.kill){let r=t.vehicles[e.a]?.name,i=t.vehicles[e.b]?.name??`?`;r?this.feed(r,nS[(e.a*7+e.b*3+t.tick)%nS.length],i,e.a===n||e.b===n):this.feed(i,`celaka sendiri`,``,e.b===n),e.b===n?this.banner(`Ringsek!`,r&&e.a!==n?`oleh ${r}`:`ulah sendiri`,`red`,2.6):e.a===n&&this.banner(`+1 poin`,`${i} tamat`,`yellow`,1.5)}else if(e.t===X.hit&&e.a===n)this.hurtT=Math.min(.5,Math.max(this.hurtT,.12+e.v/50));else if(e.t===X.pickup&&e.a===n){let t=e.b<tb.length?` +${tb[e.b].pickup}`:e.b===3?` +${_6.repair}`:``;this.banner(rb[e.b]+t,``,`green`,.9)}else e.t===X.start&&this.banner(`Tancap gas!`,``,`yellow`,1.1)}update(e,t,n,r,i,a,o){let s=e.vehicles[t];if(!s)return;this.bannerT-=a,this.bannerT<=0&&this.q(`.banner`).classList.remove(`on`),this.hurtT=Math.max(0,this.hurtT-a),this.set(`hurt`,(this.hurtT*1.8).toFixed(2),e=>this.q(`.hurt`).style.opacity=e);let c=Math.max(0,Math.ceil(e.phase===1?e.phaseT:e.phase===0?_6.matchTime:0));this.set(`time`,`${Math.floor(c/60)}:${String(c%60).padStart(2,`0`)}`,e=>this.q(`.clock b`).textContent=e),this.set(`late`,String(e.phase===1&&c<=30),e=>this.q(`.clock`).classList.toggle(`late`,e===`true`)),this.set(`kills`,String(s.kills),e=>this.q(`.clock em`).textContent=e),e.phase===1&&c===60&&!this.warned&&(this.warned=!0,this.banner(`Tinggal 1 menit`,``,`yellow`,1.5));let l=e.phase===0?Math.ceil(e.phaseT):0;if(l!==this.lastCount){this.lastCount=l;let e=this.q(`.count`);e.textContent=l>0&&l<=3?String(l):``,e.classList.remove(`pop`),e.offsetWidth,e.classList.add(`pop`),l>0&&l<=3&&this.onCount?.(l)}let u=Math.max(0,s.hp/s.def.hp);this.set(`hp`,u.toFixed(3),e=>{this.q(`.hp i`).style.transform=`scaleX(${e})`,this.q(`.hp u`).style.transform=`scaleX(${e})`,this.q(`.hpn`).textContent=String(Math.ceil(s.hp)),this.q(`.vitals`).classList.toggle(`low`,u<.3)}),this.set(`turbo`,(s.turbo/100).toFixed(2),e=>{this.q(`.turbo i`).style.transform=`scaleX(${e})`,this.q(`.t.turbo`).style.setProperty(`--k`,e)}),this.set(`heat`,`${s.heat.toFixed(2)}${s.overheated}`,()=>{this.q(`.heat i`).style.transform=`scaleX(${s.heat.toFixed(2)})`,this.q(`.heat`).classList.toggle(`over`,s.overheated),this.q(`.t.gun`).style.setProperty(`--k`,s.heat.toFixed(2)),this.q(`.t.gun`).classList.toggle(`over`,s.overheated)});let d=s.special>=100;this.set(`special`,`${Math.floor(s.special)}`,()=>{this.q(`.jurus i`).style.transform=`scaleX(${(s.special/100).toFixed(2)})`,this.q(`.jurus span`).textContent=s.def.specialName;for(let e of[`.jurus`,`.t.special`])this.q(e).classList.toggle(`ready`,d);this.q(`.t.special`).style.setProperty(`--k`,(s.special/100).toFixed(2))}),d&&!this.specialReady&&s.alive&&e.phase===1&&this.banner(`Jurus siap`,s.def.specialName,`blue`,1.3),this.specialReady=d,this.set(`arms`,`${s.ammo.join()}-${i}`,()=>{this.root.querySelectorAll(`.slot`).forEach((e,t)=>{e.classList.toggle(`sel`,t===i),e.classList.toggle(`empty`,s.ammo[t]===0),e.querySelector(`b`).textContent=String(s.ammo[t])});let e=this.q(`.t.fire`);e.querySelector(`.wi`).innerHTML=_9[i],e.querySelector(`b`).textContent=String(s.ammo[i]),e.classList.toggle(`empty`,s.ammo[i]===0)}),this.boardT-=a,this.boardT<=0&&(this.boardT=.3,this.board(e,t)),this.radarT-=a,this.radarT<=0&&(this.radarT=.045,this.drawRadar(e,t,n,r)),this.placeTags(e,t,n,r,o)}board(e,t){let n=e.ranking(),r=n.map(e=>`${e.id}:${e.kills}:${e.name}`).join();this.set(`board`,r,()=>{let e=this.q(`.board`);e.textContent=``,n.forEach((n,r)=>{if(r>2&&n.id!==t)return;let i=document.createElement(`li`);i.className=n.id===t?`me`:``;let a=document.createElement(`i`),o=document.createElement(`span`),s=document.createElement(`b`);a.textContent=String(r+1),o.textContent=n.name,s.textContent=String(n.kills),i.append(a,o,s),e.append(i)})})}placeTags(e,t,n,r,i){let a=innerWidth,o=innerHeight,s=e.vehicles[t],c=this.q(`.reticle`),l=!1;for(let i of e.vehicles){let u=this.tags[i.id],d=i.active&&i.alive&&i.id!==t&&e.phase===1,f=n[i.id].p,p=Math.hypot(f.x-r.position.x,f.z-r.position.z);if(!d||p>95||(tS.set(f.x,f.y+i.def.hh+1.5,f.z).project(r),tS.z>1||Math.abs(tS.x)>1.1||Math.abs(tS.y)>1.1)){u.hidden||=!0;continue}u.hidden=!1;let m=Math.max(.62,1-p/190);if(u.style.transform=`translate(${(tS.x+1)*a/2}px, ${(1-tS.y)*o/2}px) translate(-50%, -100%) scale(${m.toFixed(2)})`,this.set(`n${i.id}`,i.name,e=>u.querySelector(`b`).textContent=e),this.set(`h${i.id}`,(i.hp/i.def.hp).toFixed(2),e=>u.querySelector(`u`).style.transform=`scaleX(${e})`),s?.alive&&s.lockId===i.id){l=!0,tS.set(f.x,f.y,f.z).project(r);let e=Math.max(34,Math.min(150,(i.def.hl+i.def.hw)*(o/2.2/Math.max(6,p))*1.7));c.style.transform=`translate(${(tS.x+1)*a/2}px, ${(1-tS.y)*o/2}px) translate(-50%, -50%)`,c.style.width=c.style.height=`${e}px`}}c.hidden=!l,this.set(`fire`,String((i&ab.gun)!==0),e=>c.classList.toggle(`hot`,e===`true`))}drawRadar(e,t,n,r){let i=this.radar,a=88/62,o=n[t].p,s=r.getWorldDirection(tS),c=Math.hypot(s.x,s.z)||1,l=s.x/c,u=s.z/c;i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,176,176),i.save(),i.beginPath(),i.arc(88,88,85,0,7),i.clip(),i.fillStyle=`#3f5230`,i.fillRect(0,0,176,176);let d=240/this.map.width;i.setTransform(-u*a,-l*a,l*a,-u*a,88,88),i.translate(-o.x,-o.z),i.scale(d,d),i.imageSmoothingEnabled=!1,i.drawImage(this.map,-this.map.width/2,-this.map.height/2),i.setTransform(1,0,0,1,0,0);let f=(e,t)=>{let n=e-o.x,r=t-o.z,i=(-n*u+r*l)*a,s=-(n*l+r*u)*a,c=Math.hypot(i,s);return c>76&&(i*=76/c,s*=76/c),[88+i,88+s,c]};for(let t=0;t<e.pickupType.length;t++){if(e.pickupT[t]>0)continue;let n=e.arena.pickups[t],[r,a,o]=f(n.x,n.z);o>76||(i.fillStyle=`#${m9[e.pickupType[t]].toString(16).padStart(6,`0`)}`,i.fillRect(r-3,a-3,6,6))}for(let r of e.vehicles){if(!r.active||!r.alive||r.id===t)continue;let[a,o]=f(n[r.id].p.x,n[r.id].p.z);i.fillStyle=`#15131c`,i.beginPath(),i.arc(a,o,7,0,7),i.fill(),i.fillStyle=r.id===e.vehicles[t].lockId?`#ffc914`:`#ff3b4e`,i.beginPath(),i.arc(a,o,5,0,7),i.fill()}i.restore(),i.translate(88,88),i.fillStyle=`#ffffff`,i.strokeStyle=`#15131c`,i.lineWidth=2.5,i.beginPath(),i.moveTo(0,-10),i.lineTo(7,8),i.lineTo(0,4),i.lineTo(-7,8),i.closePath(),i.stroke(),i.fill(),i.setTransform(1,0,0,1,0,0),i.strokeStyle=`#15131c`,i.lineWidth=6,i.beginPath(),i.arc(88,88,85,0,7),i.stroke(),i.strokeStyle=`#ffc914`,i.lineWidth=2.5,i.beginPath(),i.arc(88,88,85,0,7),i.stroke()}},iS={KeyW:`up`,ArrowUp:`up`,KeyS:`down`,ArrowDown:`down`,KeyA:`left`,ArrowLeft:`left`,KeyD:`right`,ArrowRight:`right`,KeyJ:`gun`,KeyK:`fire`,KeyL:`special`,KeyE:`special`,KeyF:`fire`,ShiftLeft:`turbo`,ShiftRight:`turbo`,Space:`hand`,KeyH:`horn`,KeyC:`back`},aS=class{cmd={steer:0,throttle:0,btn:0,weapon:0};lookBack=!1;enabled=!1;touchUsed=!1;onPause=null;onWeapon=null;down=new Set;touch={steer:0,throttle:0,btn:0};padPrev=[];constructor(e){window.addEventListener(`keydown`,e=>{if(e.target?.tagName===`INPUT`)return;if(e.code===`Escape`||e.code===`KeyP`){e.repeat||this.onPause?.();return}if(!this.enabled)return;let t=iS[e.code];if(t&&(this.down.add(t),e.preventDefault()),e.repeat)return;(e.code===`KeyQ`||e.code===`Tab`)&&(this.cycle(1),e.preventDefault());let n=[`Digit1`,`Digit2`,`Digit3`].indexOf(e.code);n>=0&&(this.cmd.weapon=n,this.onWeapon?.())}),window.addEventListener(`keyup`,e=>{let t=iS[e.code];t&&this.down.delete(t)}),window.addEventListener(`blur`,()=>this.reset()),document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.reset()}),e.addEventListener(`pointerdown`,e=>{e.pointerType===`touch`?this.touchUsed=!0:this.enabled&&this.down.add(e.button===2?`fire`:e.button===1?`special`:`gun`)}),window.addEventListener(`pointerup`,e=>{e.pointerType!==`touch`&&this.down.delete(e.button===2?`fire`:e.button===1?`special`:`gun`)}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`wheel`,e=>{this.enabled&&this.cycle(e.deltaY>0?1:-1)},{passive:!0})}reset(){this.down.clear(),this.touch.steer=this.touch.throttle=this.touch.btn=0}cycle(e){this.cmd.weapon=(this.cmd.weapon+e+tb.length)%tb.length,this.onWeapon?.()}poll(){let e=e=>+!!this.down.has(e),t=e(`right`)-e(`left`)+this.touch.steer,n=e(`up`)-e(`down`)+this.touch.throttle,r=this.touch.btn;e(`gun`)&&(r|=ab.gun),e(`fire`)&&(r|=ab.fire),e(`special`)&&(r|=ab.special),e(`turbo`)&&(r|=ab.turbo),e(`hand`)&&(r|=ab.handbrake),e(`horn`)&&(r|=ab.horn),this.lookBack=e(`back`)>0;let i=navigator.getGamepads?.().find(e=>e?.connected&&e.mapping===`standard`);if(i){let e=i.axes[0]??0;Math.abs(e)>.14&&(t+=e);let a=i.buttons.map(e=>e.pressed);n+=(i.buttons[7]?.value??0)-(i.buttons[6]?.value??0),(a[5]||a[0])&&(r|=ab.gun),a[2]&&(r|=ab.fire),a[3]&&(r|=ab.special),a[4]&&(r|=ab.turbo),a[1]&&(r|=ab.handbrake),a[10]&&(r|=ab.horn),a[11]&&(this.lookBack=!0),this.enabled&&a[15]&&!this.padPrev[15]&&this.cycle(1),this.enabled&&a[14]&&!this.padPrev[14]&&this.cycle(-1),a[9]&&!this.padPrev[9]&&this.onPause?.(),this.padPrev=a}return this.enabled||(t=n=r=0),this.cmd.steer=fb(t,-1,1),this.cmd.throttle=fb(n,-1,1),this.cmd.btn=r,this.cmd}},oS=class{constructor(e,t,n){let r=e.querySelector(`.stick-zone`),i=e.querySelector(`.stick`),a=e.querySelector(`.knob`),o=-1,s=0,c=0,l=(e,n)=>{let r=e-s,i=n-c,o=Math.hypot(r,i);o>54&&(r*=54/o,i*=54/o),a.style.transform=`translate(${r}px, ${i}px)`;let l=r/54,u=-i/54;t.touch.steer=Math.abs(l)<.12?0:Math.sign(l)*Math.min(1,((Math.abs(l)-.12)/.7)**1.15),t.touch.throttle=u>-.35?o<8?0:1:-1},u=e=>{e.pointerId===o&&(o=-1,i.classList.remove(`on`),i.style.left=i.style.top=``,a.style.transform=``,t.touch.steer=t.touch.throttle=0)};r.addEventListener(`pointerdown`,e=>{if(o>=0)return;e.preventDefault(),t.touchUsed=!0,o=e.pointerId,r.setPointerCapture(o);let n=r.getBoundingClientRect();s=e.clientX,c=e.clientY,i.style.left=`${s-n.left}px`,i.style.top=`${c-n.top}px`,i.classList.add(`on`),l(s,c-.01)}),r.addEventListener(`pointermove`,e=>{e.pointerId===o&&l(e.clientX,e.clientY)});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])r.addEventListener(e,u);e.querySelectorAll(`[data-btn]`).forEach(e=>{let r=e.dataset.btn,i=r===`next`?0:ab[r],a=new Set;e.addEventListener(`pointerdown`,o=>{o.preventDefault(),t.touchUsed=!0,a.add(o.pointerId);try{e.setPointerCapture(o.pointerId)}catch{}e.classList.add(`on`),r===`next`?t.cycle(1):t.touch.btn|=i,n()&&navigator.vibrate?.(8)});let o=n=>{a.delete(n.pointerId),a.size||(e.classList.remove(`on`),t.touch.btn&=~i)};for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,o);e.addEventListener(`contextmenu`,e=>e.preventDefault())})}},sS=function(e,t){let n=e,r=lS[t],i=null,a=0,o=null,s=[],c={},l=function(e,t){a=n*4+17,i=function(e){let t=Array(e);for(let n=0;n<e;n+=1){t[n]=Array(e);for(let r=0;r<e;r+=1)t[n][r]=null}return t}(a),u(0,0),u(a-7,0),u(0,a-7),p(),f(),h(e,t),n>=7&&m(e),o??=v(n,r,s),g(o,t)},u=function(e,t){for(let n=-1;n<=7;n+=1)if(!(e+n<=-1||a<=e+n))for(let r=-1;r<=7;r+=1)t+r<=-1||a<=t+r||(0<=n&&n<=6&&(r==0||r==6)||0<=r&&r<=6&&(n==0||n==6)||2<=n&&n<=4&&2<=r&&r<=4?i[e+n][t+r]=!0:i[e+n][t+r]=!1)},d=function(){let e=0,t=0;for(let n=0;n<8;n+=1){l(!0,n);let r=dS.getLostPoint(c);(n==0||e>r)&&(e=r,t=n)}return t},f=function(){for(let e=8;e<a-8;e+=1)i[e][6]??(i[e][6]=e%2==0);for(let e=8;e<a-8;e+=1)i[6][e]??(i[6][e]=e%2==0)},p=function(){let e=dS.getPatternPosition(n);for(let t=0;t<e.length;t+=1)for(let n=0;n<e.length;n+=1){let r=e[t],a=e[n];if(i[r][a]==null)for(let e=-2;e<=2;e+=1)for(let t=-2;t<=2;t+=1)e==-2||e==2||t==-2||t==2||e==0&&t==0?i[r+e][a+t]=!0:i[r+e][a+t]=!1}},m=function(e){let t=dS.getBCHTypeNumber(n);for(let n=0;n<18;n+=1){let r=!e&&(t>>n&1)==1;i[Math.floor(n/3)][n%3+a-8-3]=r}for(let n=0;n<18;n+=1){let r=!e&&(t>>n&1)==1;i[n%3+a-8-3][Math.floor(n/3)]=r}},h=function(e,t){let n=r<<3|t,o=dS.getBCHTypeInfo(n);for(let t=0;t<15;t+=1){let n=!e&&(o>>t&1)==1;t<6?i[t][8]=n:t<8?i[t+1][8]=n:i[a-15+t][8]=n}for(let t=0;t<15;t+=1){let n=!e&&(o>>t&1)==1;t<8?i[8][a-t-1]=n:t<9?i[8][15-t-1+1]=n:i[8][15-t-1]=n}i[a-8][8]=!e},g=function(e,t){let n=-1,r=a-1,o=7,s=0,c=dS.getMaskFunction(t);for(let t=a-1;t>0;t-=2)for(t==6&&--t;;){for(let n=0;n<2;n+=1)if(i[r][t-n]==null){let a=!1;s<e.length&&(a=(e[s]>>>o&1)==1),c(r,t-n)&&(a=!a),i[r][t-n]=a,--o==-1&&(s+=1,o=7)}if((r+=n)<0||a<=r){r-=n,n=-n;break}}},_=function(e,t){let n=0,r=0,i=0,a=Array(t.length),o=Array(t.length);for(let s=0;s<t.length;s+=1){let c=t[s].dataCount,l=t[s].totalCount-c;r=Math.max(r,c),i=Math.max(i,l),a[s]=Array(c);for(let t=0;t<a[s].length;t+=1)a[s][t]=255&e.getBuffer()[t+n];n+=c;let u=dS.getErrorCorrectPolynomial(l),d=pS(a[s],u.getLength()-1).mod(u);o[s]=Array(u.getLength()-1);for(let e=0;e<o[s].length;e+=1){let t=e+d.getLength()-o[s].length;o[s][e]=t>=0?d.getAt(t):0}}let s=0;for(let e=0;e<t.length;e+=1)s+=t[e].totalCount;let c=Array(s),l=0;for(let e=0;e<r;e+=1)for(let n=0;n<t.length;n+=1)e<a[n].length&&(c[l]=a[n][e],l+=1);for(let e=0;e<i;e+=1)for(let n=0;n<t.length;n+=1)e<o[n].length&&(c[l]=o[n][e],l+=1);return c},v=function(e,t,n){let r=mS.getRSBlocks(e,t),i=hS();for(let t=0;t<n.length;t+=1){let r=n[t];i.put(r.getMode(),4),i.put(r.getLength(),dS.getLengthInBits(r.getMode(),e)),r.write(i)}let a=0;for(let e=0;e<r.length;e+=1)a+=r[e].dataCount;if(i.getLengthInBits()>a*8)throw`code length overflow. (`+i.getLengthInBits()+`>`+a*8+`)`;for(i.getLengthInBits()+4<=a*8&&i.put(0,4);i.getLengthInBits()%8!=0;)i.putBit(!1);for(;!(i.getLengthInBits()>=a*8||(i.put(236,8),i.getLengthInBits()>=a*8));)i.put(17,8);return _(i,r)};c.addData=function(e,t){t||=`Byte`;let n=null;switch(t){case`Numeric`:n=gS(e);break;case`Alphanumeric`:n=_S(e);break;case`Byte`:n=eC(e);break;case`Kanji`:n=tC(e);break;default:throw`mode:`+t}s.push(n),o=null},c.isDark=function(e,t){if(e<0||a<=e||t<0||a<=t)throw e+`,`+t;return i[e][t]},c.getModuleCount=function(){return a},c.make=function(){if(n<1){let e=1;for(;e<40;e++){let t=mS.getRSBlocks(e,r),n=hS();for(let t=0;t<s.length;t++){let r=s[t];n.put(r.getMode(),4),n.put(r.getLength(),dS.getLengthInBits(r.getMode(),e)),r.write(n)}let i=0;for(let e=0;e<t.length;e++)i+=t[e].dataCount;if(n.getLengthInBits()<=i*8)break}n=e}l(!1,d())},c.createTableTag=function(e,t){e||=2,t=t===void 0?e*4:t;let n=``;n+=`<table style="`,n+=` border-width: 0px; border-style: none;`,n+=` border-collapse: collapse;`,n+=` padding: 0px; margin: `+t+`px;`,n+=`">`,n+=`<tbody>`;for(let t=0;t<c.getModuleCount();t+=1){n+=`<tr>`;for(let r=0;r<c.getModuleCount();r+=1)n+=`<td style="`,n+=` border-width: 0px; border-style: none;`,n+=` border-collapse: collapse;`,n+=` padding: 0px; margin: 0px;`,n+=` width: `+e+`px;`,n+=` height: `+e+`px;`,n+=` background-color: `,n+=c.isDark(t,r)?`#000000`:`#ffffff`,n+=`;`,n+=`"/>`;n+=`</tr>`}return n+=`</tbody>`,n+=`</table>`},c.createSvgTag=function(e,t,n,r){let i={};typeof arguments[0]==`object`&&(i=arguments[0],e=i.cellSize,t=i.margin,n=i.alt,r=i.title),e||=2,t=t===void 0?e*4:t,n=typeof n==`string`?{text:n}:n||{},n.text=n.text||null,n.id=n.text?n.id||`qrcode-description`:null,r=typeof r==`string`?{text:r}:r||{},r.text=r.text||null,r.id=r.text?r.id||`qrcode-title`:null;let a=c.getModuleCount()*e+t*2,o,s,l,u,d=``,f;for(f=`l`+e+`,0 0,`+e+` -`+e+`,0 0,-`+e+`z `,d+=`<svg version="1.1" xmlns="http://www.w3.org/2000/svg"`,d+=i.scalable?``:` width="`+a+`px" height="`+a+`px"`,d+=` viewBox="0 0 `+a+` `+a+`" `,d+=` preserveAspectRatio="xMinYMin meet"`,d+=r.text||n.text?` role="img" aria-labelledby="`+y([r.id,n.id].join(` `).trim())+`"`:``,d+=`>`,d+=r.text?`<title id="`+y(r.id)+`">`+y(r.text)+`</title>`:``,d+=n.text?`<description id="`+y(n.id)+`">`+y(n.text)+`</description>`:``,d+=`<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>`,d+=`<path d="`,l=0;l<c.getModuleCount();l+=1)for(u=l*e+t,o=0;o<c.getModuleCount();o+=1)c.isDark(l,o)&&(s=o*e+t,d+=`M`+s+`,`+u+f);return d+=`" stroke="transparent" fill="black"/>`,d+=`</svg>`},c.createDataURL=function(e,t){e||=2,t=t===void 0?e*4:t;let n=c.getModuleCount()*e+t*2,r=t,i=n-t;return oC(n,n,function(t,n){if(r<=t&&t<i&&r<=n&&n<i){let i=Math.floor((t-r)/e),a=Math.floor((n-r)/e);return+!c.isDark(a,i)}return 1})},c.createImgTag=function(e,t,n){e||=2,t=t===void 0?e*4:t;let r=c.getModuleCount()*e+t*2,i=``;return i+=`<img`,i+=` src="`,i+=c.createDataURL(e,t),i+=`"`,i+=` width="`,i+=r,i+=`"`,i+=` height="`,i+=r,i+=`"`,n&&(i+=` alt="`,i+=y(n),i+=`"`),i+=`/>`};let y=function(e){let t=``;for(let n=0;n<e.length;n+=1){let r=e.charAt(n);switch(r){case`<`:t+=`&lt;`;break;case`>`:t+=`&gt;`;break;case`&`:t+=`&amp;`;break;case`"`:t+=`&quot;`;break;default:t+=r}}return t},b=function(e){e=e===void 0?2:e;let t=+c.getModuleCount()+e*2,n=e,r=t-e,i,a,o,s,l,u={"██":`█`,"█ ":`▀`," █":`▄`,"  ":` `},d={"██":`▀`,"█ ":`▀`," █":` `,"  ":` `},f=``;for(i=0;i<t;i+=2){for(o=Math.floor((i-n)/1),s=Math.floor((i+1-n)/1),a=0;a<t;a+=1)l=`█`,n<=a&&a<r&&n<=i&&i<r&&c.isDark(o,Math.floor((a-n)/1))&&(l=` `),n<=a&&a<r&&n<=i+1&&i+1<r&&c.isDark(s,Math.floor((a-n)/1))?l+=` `:l+=`█`,f+=e<1&&i+1>=r?d[l]:u[l];f+=`
`}return t%2&&e>0?f.substring(0,f.length-t-1)+Array(t+1).join(`▀`):f.substring(0,f.length-1)};return c.createASCII=function(e,t){if((e||=1)<2)return b(t);--e,t=t===void 0?e*2:t;let n=c.getModuleCount()*e+t*2,r=t,i=n-t,a,o,s,l,u=Array(e+1).join(`██`),d=Array(e+1).join(`  `),f=``,p=``;for(a=0;a<n;a+=1){for(s=Math.floor((a-r)/e),p=``,o=0;o<n;o+=1)l=1,r<=o&&o<i&&r<=a&&a<i&&c.isDark(s,Math.floor((o-r)/e))&&(l=0),p+=l?u:d;for(s=0;s<e;s+=1)f+=p+`
`}return f.substring(0,f.length-1)},c.renderTo2dContext=function(e,t){t||=2;let n=c.getModuleCount();for(let r=0;r<n;r++)for(let i=0;i<n;i++)e.fillStyle=c.isDark(r,i)?`black`:`white`,e.fillRect(i*t,r*t,t,t)},c};sS.stringToBytes=function(e){let t=[];for(let n=0;n<e.length;n+=1){let r=e.charCodeAt(n);t.push(r&255)}return t},sS.createStringToBytes=function(e,t){let n=function(){let n=iC(e),r=function(){let e=n.read();if(e==-1)throw`eof`;return e},i=0,a={};for(;;){let e=n.read();if(e==-1)break;let t=r(),o=r(),s=r(),c=String.fromCharCode(e<<8|t);a[c]=o<<8|s,i+=1}if(i!=t)throw i+` != `+t;return a}();return function(e){let t=[];for(let r=0;r<e.length;r+=1){let i=e.charCodeAt(r);if(i<128)t.push(i);else{let i=n[e.charAt(r)];typeof i==`number`?(i&255)==i?t.push(i):(t.push(i>>>8),t.push(i&255)):t.push(63)}}return t}};var cS={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},lS={L:1,M:0,Q:3,H:2},uS={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},dS=function(){let e=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t={},n=function(e){let t=0;for(;e!=0;)t+=1,e>>>=1;return t};return t.getBCHTypeInfo=function(e){let t=e<<10;for(;n(t)-n(1335)>=0;)t^=1335<<n(t)-n(1335);return(e<<10|t)^21522},t.getBCHTypeNumber=function(e){let t=e<<12;for(;n(t)-n(7973)>=0;)t^=7973<<n(t)-n(7973);return e<<12|t},t.getPatternPosition=function(t){return e[t-1]},t.getMaskFunction=function(e){switch(e){case uS.PATTERN000:return function(e,t){return(e+t)%2==0};case uS.PATTERN001:return function(e,t){return e%2==0};case uS.PATTERN010:return function(e,t){return t%3==0};case uS.PATTERN011:return function(e,t){return(e+t)%3==0};case uS.PATTERN100:return function(e,t){return(Math.floor(e/2)+Math.floor(t/3))%2==0};case uS.PATTERN101:return function(e,t){return e*t%2+e*t%3==0};case uS.PATTERN110:return function(e,t){return(e*t%2+e*t%3)%2==0};case uS.PATTERN111:return function(e,t){return(e*t%3+(e+t)%2)%2==0};default:throw`bad maskPattern:`+e}},t.getErrorCorrectPolynomial=function(e){let t=pS([1],0);for(let n=0;n<e;n+=1)t=t.multiply(pS([1,fS.gexp(n)],0));return t},t.getLengthInBits=function(e,t){if(1<=t&&t<10)switch(e){case cS.MODE_NUMBER:return 10;case cS.MODE_ALPHA_NUM:return 9;case cS.MODE_8BIT_BYTE:case cS.MODE_KANJI:return 8;default:throw`mode:`+e}else if(t<27)switch(e){case cS.MODE_NUMBER:return 12;case cS.MODE_ALPHA_NUM:return 11;case cS.MODE_8BIT_BYTE:return 16;case cS.MODE_KANJI:return 10;default:throw`mode:`+e}else if(t<41)switch(e){case cS.MODE_NUMBER:return 14;case cS.MODE_ALPHA_NUM:return 13;case cS.MODE_8BIT_BYTE:return 16;case cS.MODE_KANJI:return 12;default:throw`mode:`+e}else throw`type:`+t},t.getLostPoint=function(e){let t=e.getModuleCount(),n=0;for(let r=0;r<t;r+=1)for(let i=0;i<t;i+=1){let a=0,o=e.isDark(r,i);for(let n=-1;n<=1;n+=1)if(!(r+n<0||t<=r+n))for(let s=-1;s<=1;s+=1)i+s<0||t<=i+s||(n!=0||s!=0)&&o==e.isDark(r+n,i+s)&&(a+=1);a>5&&(n+=3+a-5)}for(let r=0;r<t-1;r+=1)for(let i=0;i<t-1;i+=1){let t=0;e.isDark(r,i)&&(t+=1),e.isDark(r+1,i)&&(t+=1),e.isDark(r,i+1)&&(t+=1),e.isDark(r+1,i+1)&&(t+=1),(t==0||t==4)&&(n+=3)}for(let r=0;r<t;r+=1)for(let i=0;i<t-6;i+=1)e.isDark(r,i)&&!e.isDark(r,i+1)&&e.isDark(r,i+2)&&e.isDark(r,i+3)&&e.isDark(r,i+4)&&!e.isDark(r,i+5)&&e.isDark(r,i+6)&&(n+=40);for(let r=0;r<t;r+=1)for(let i=0;i<t-6;i+=1)e.isDark(i,r)&&!e.isDark(i+1,r)&&e.isDark(i+2,r)&&e.isDark(i+3,r)&&e.isDark(i+4,r)&&!e.isDark(i+5,r)&&e.isDark(i+6,r)&&(n+=40);let r=0;for(let n=0;n<t;n+=1)for(let i=0;i<t;i+=1)e.isDark(i,n)&&(r+=1);let i=Math.abs(100*r/t/t-50)/5;return n+=i*10},t}(),fS=function(){let e=Array(256),t=Array(256);for(let t=0;t<8;t+=1)e[t]=1<<t;for(let t=8;t<256;t+=1)e[t]=e[t-4]^e[t-5]^e[t-6]^e[t-8];for(let n=0;n<255;n+=1)t[e[n]]=n;let n={};return n.glog=function(e){if(e<1)throw`glog(`+e+`)`;return t[e]},n.gexp=function(t){for(;t<0;)t+=255;for(;t>=256;)t-=255;return e[t]},n}(),pS=function(e,t){if(e.length===void 0)throw e.length+`/`+t;let n=function(){let n=0;for(;n<e.length&&e[n]==0;)n+=1;let r=Array(e.length-n+t);for(let t=0;t<e.length-n;t+=1)r[t]=e[t+n];return r}(),r={};return r.getAt=function(e){return n[e]},r.getLength=function(){return n.length},r.multiply=function(e){let t=Array(r.getLength()+e.getLength()-1);for(let n=0;n<r.getLength();n+=1)for(let i=0;i<e.getLength();i+=1)t[n+i]^=fS.gexp(fS.glog(r.getAt(n))+fS.glog(e.getAt(i)));return pS(t,0)},r.mod=function(e){if(r.getLength()-e.getLength()<0)return r;let t=fS.glog(r.getAt(0))-fS.glog(e.getAt(0)),n=Array(r.getLength());for(let e=0;e<r.getLength();e+=1)n[e]=r.getAt(e);for(let r=0;r<e.getLength();r+=1)n[r]^=fS.gexp(fS.glog(e.getAt(r))+t);return pS(n,0).mod(e)},r},mS=function(){let e=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(e,t){let n={};return n.totalCount=e,n.dataCount=t,n},n={},r=function(t,n){switch(n){case lS.L:return e[(t-1)*4+0];case lS.M:return e[(t-1)*4+1];case lS.Q:return e[(t-1)*4+2];case lS.H:return e[(t-1)*4+3]}};return n.getRSBlocks=function(e,n){let i=r(e,n);if(i===void 0)throw`bad rs block @ typeNumber:`+e+`/errorCorrectionLevel:`+n;let a=i.length/3,o=[];for(let e=0;e<a;e+=1){let n=i[e*3+0],r=i[e*3+1],a=i[e*3+2];for(let e=0;e<n;e+=1)o.push(t(r,a))}return o},n}(),hS=function(){let e=[],t=0,n={};return n.getBuffer=function(){return e},n.getAt=function(t){let n=Math.floor(t/8);return(e[n]>>>7-t%8&1)==1},n.put=function(e,t){for(let r=0;r<t;r+=1)n.putBit((e>>>t-r-1&1)==1)},n.getLengthInBits=function(){return t},n.putBit=function(n){let r=Math.floor(t/8);e.length<=r&&e.push(0),n&&(e[r]|=128>>>t%8),t+=1},n},gS=function(e){let t=cS.MODE_NUMBER,n=e,r={};r.getMode=function(){return t},r.getLength=function(e){return n.length},r.write=function(e){let t=n,r=0;for(;r+2<t.length;)e.put(i(t.substring(r,r+3)),10),r+=3;r<t.length&&(t.length-r==1?e.put(i(t.substring(r,r+1)),4):t.length-r==2&&e.put(i(t.substring(r,r+2)),7))};let i=function(e){let t=0;for(let n=0;n<e.length;n+=1)t=t*10+a(e.charAt(n));return t},a=function(e){if(`0`<=e&&e<=`9`)return e.charCodeAt(0)-48;throw`illegal char :`+e};return r},_S=function(e){let t=cS.MODE_ALPHA_NUM,n=e,r={};r.getMode=function(){return t},r.getLength=function(e){return n.length},r.write=function(e){let t=n,r=0;for(;r+1<t.length;)e.put(i(t.charAt(r))*45+i(t.charAt(r+1)),11),r+=2;r<t.length&&e.put(i(t.charAt(r)),6)};let i=function(e){if(`0`<=e&&e<=`9`)return e.charCodeAt(0)-48;if(`A`<=e&&e<=`Z`)return e.charCodeAt(0)-65+10;switch(e){case` `:return 36;case`$`:return 37;case`%`:return 38;case`*`:return 39;case`+`:return 40;case`-`:return 41;case`.`:return 42;case`/`:return 43;case`:`:return 44;default:throw`illegal char :`+e}};return r},eC=function(e){let t=cS.MODE_8BIT_BYTE,n=sS.stringToBytes(e),r={};return r.getMode=function(){return t},r.getLength=function(e){return n.length},r.write=function(e){for(let t=0;t<n.length;t+=1)e.put(n[t],8)},r},tC=function(e){let t=cS.MODE_KANJI,n=sS.stringToBytes;{let e=n(`友`);if(e.length!=2||(e[0]<<8|e[1])!=38726)throw`sjis not supported.`}let r=n(e),i={};return i.getMode=function(){return t},i.getLength=function(e){return~~(r.length/2)},i.write=function(e){let t=r,n=0;for(;n+1<t.length;){let r=(255&t[n])<<8|255&t[n+1];if(33088<=r&&r<=40956)r-=33088;else if(57408<=r&&r<=60351)r-=49472;else throw`illegal char at `+(n+1)+`/`+r;r=(r>>>8&255)*192+(r&255),e.put(r,13),n+=2}if(n<t.length)throw`illegal char at `+(n+1)},i},nC=function(){let e=[],t={};return t.writeByte=function(t){e.push(t&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,r){n||=0,r||=e.length;for(let i=0;i<r;i+=1)t.writeByte(e[i+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return e},t.toString=function(){let t=``;t+=`[`;for(let n=0;n<e.length;n+=1)n>0&&(t+=`,`),t+=e[n];return t+=`]`},t},rC=function(){let e=0,t=0,n=0,r=``,i={},a=function(e){r+=String.fromCharCode(o(e&63))},o=function(e){if(e<0)throw`n:`+e;if(e<26)return 65+e;if(e<52)return 97+(e-26);if(e<62)return 48+(e-52);if(e==62)return 43;if(e==63)return 47;throw`n:`+e};return i.writeByte=function(r){for(e=e<<8|r&255,t+=8,n+=1;t>=6;)a(e>>>t-6),t-=6},i.flush=function(){if(t>0&&(a(e<<6-t),e=0,t=0),n%3!=0){let e=3-n%3;for(let t=0;t<e;t+=1)r+=`=`}},i.toString=function(){return r},i},iC=function(e){let t=e,n=0,r=0,i=0,a={};a.read=function(){for(;i<8;){if(n>=t.length){if(i==0)return-1;throw`unexpected end of file./`+i}let e=t.charAt(n);if(n+=1,e==`=`)return i=0,-1;e.match(/^\s$/)||(r=r<<6|o(e.charCodeAt(0)),i+=6)}let e=r>>>i-8&255;return i-=8,e};let o=function(e){if(65<=e&&e<=90)return e-65;if(97<=e&&e<=122)return e-97+26;if(48<=e&&e<=57)return e-48+52;if(e==43)return 62;if(e==47)return 63;throw`c:`+e};return a},aC=function(e,t){let n=e,r=t,i=Array(e*t),a={};a.setPixel=function(e,t,r){i[t*n+e]=r},a.write=function(e){e.writeString(`GIF87a`),e.writeShort(n),e.writeShort(r),e.writeByte(128),e.writeByte(0),e.writeByte(0),e.writeByte(0),e.writeByte(0),e.writeByte(0),e.writeByte(255),e.writeByte(255),e.writeByte(255),e.writeString(`,`),e.writeShort(0),e.writeShort(0),e.writeShort(n),e.writeShort(r),e.writeByte(0);let t=s(2);e.writeByte(2);let i=0;for(;t.length-i>255;)e.writeByte(255),e.writeBytes(t,i,255),i+=255;e.writeByte(t.length-i),e.writeBytes(t,i,t.length-i),e.writeByte(0),e.writeString(`;`)};let o=function(e){let t=e,n=0,r=0,i={};return i.write=function(e,i){if(e>>>i)throw`length over`;for(;n+i>=8;)t.writeByte(255&(e<<n|r)),i-=8-n,e>>>=8-n,r=0,n=0;r=e<<n|r,n+=i},i.flush=function(){n>0&&t.writeByte(r)},i},s=function(e){let t=1<<e,n=(1<<e)+1,r=e+1,a=c();for(let e=0;e<t;e+=1)a.add(String.fromCharCode(e));a.add(String.fromCharCode(t)),a.add(String.fromCharCode(n));let s=nC(),l=o(s);l.write(t,r);let u=0,d=String.fromCharCode(i[u]);for(u+=1;u<i.length;){let e=String.fromCharCode(i[u]);u+=1,a.contains(d+e)?d+=e:(l.write(a.indexOf(d),r),a.size()<4095&&(a.size()==1<<r&&(r+=1),a.add(d+e)),d=e)}return l.write(a.indexOf(d),r),l.write(n,r),l.flush(),s.toByteArray()},c=function(){let e={},t=0,n={};return n.add=function(r){if(n.contains(r))throw`dup key:`+r;e[r]=t,t+=1},n.size=function(){return t},n.indexOf=function(t){return e[t]},n.contains=function(t){return e[t]!==void 0},n};return a},oC=function(e,t,n){let r=aC(e,t);for(let i=0;i<t;i+=1)for(let t=0;t<e;t+=1)r.setPixel(t,i,n(t,i));let i=nC();r.write(i);let a=rC(),o=i.toByteArray();for(let e=0;e<o.length;e+=1)a.writeByte(o[e]);return a.flush(),`data:image/gif;base64,`+a};sS.stringToBytes;var sC=`vigilate-1`,cC=e=>{let t=document.createElement(`template`);return t.innerHTML=e.trim(),t.content.firstElementChild},lC=(e,t)=>`<div class="seg" role="group" data-seg="${e}">${t.map((e,t)=>`<button type="button" data-i="${t}">${e}</button>`).join(``)}</div>`,uC=class{root;set;act;current=null;back=`menu`;s;info=null;constructor(e,t,n){this.root=e,this.set=t,this.act=n,this.s={menu:cC(`<section class="screen menu" hidden>
        <div class="logo"><h1>Vigilate</h1><p>Rebutan trayek, rebutan nyawa.</p></div>
        <div class="acts">
          ${lC(`level`,lb.map(e=>e.name))}
          <button type="button" class="btn main" data-a="play">Lawan bot</button>
          <button type="button" class="btn" data-a="online">Main online</button>
          <div class="row"><button type="button" class="btn small" data-a="help">Cara main</button><button type="button" class="btn small" data-a="settings">Setelan</button></div>
        </div>
        <div class="card">
          <div class="head"><button type="button" class="ico" data-a="prev" aria-label="Kendaraan sebelumnya">${g9.prev}</button><div><h2></h2><div class="driver"></div></div><button type="button" class="ico" data-a="nextv" aria-label="Kendaraan berikutnya">${g9.next}</button></div>
          <p class="blurb"></p>
          ${[`Laju`,`Bodi`,`Jurus`].map(e=>`<div class="stat"><span>${e}</span><i>${`<u></u>`.repeat(5)}</i></div>`).join(``)}
          <div class="jr">${g9.special}<div><b></b><span></span></div></div>
        </div></section>`),online:cC(`<section class="screen panel" hidden><div class="box">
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
        </div></div></section>`),help:cC(`<section class="screen panel" hidden><div class="box">
        <header><h2>Cara main</h2><button type="button" class="btn small" style="width:auto" data-a="back">Kembali</button></header>
        <p>Hancurkan kendaraan lain. Yang pertama dapat 10 poin menang, atau yang poinnya terbanyak saat 5 menit habis.</p>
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
            <p><b>Pompa bensin dan drum merah</b> meledak. Pancing musuh ke sana.</p>
            <p><b>Meter jurus</b> terisi pelan-pelan, lebih cepat kalau kamu melukai musuh.</p>
            <p>Gamepad juga bisa: RT gas, LT rem, A senapan, X senjata, Y jurus, LB turbo.</p>
          </div>
        </div></div></section>`),settings:cC(`<section class="screen panel" hidden><div class="box narrow">
        <header><h2>Setelan</h2><button type="button" class="btn small" style="width:auto" data-a="back">Kembali</button></header>
        <label class="opt"><span>Nama</span><input type="text" data-f="name" maxlength="14" placeholder="Nama kamu" autocomplete="off" spellcheck="false" /></label>
        <div class="opt"><span>Gambar</span>${lC(`retro`,[`Tajam`,`Retro`])}</div>
        <div class="opt"><span>Bayangan</span>${lC(`shadow`,[`Ringan`,`Penuh`])}</div>
        <div class="opt"><span>Getar HP</span>${lC(`vibrate`,[`Mati`,`Nyala`])}</div>
        <label class="opt"><span>Suara</span><input type="range" min="0" max="1" step="0.05" data-f="volume" /></label>
        </div></section>`),pause:cC(`<section class="screen panel" hidden><div class="box narrow">
        <header><h2>Ngopi dulu</h2></header><p class="note room"></p>
        <div class="stack"><button type="button" class="btn main" data-a="resume">Lanjut</button><button type="button" class="btn" data-a="settings">Setelan</button><button type="button" class="btn" data-a="help">Cara main</button><button type="button" class="btn" data-a="quit">Keluar ke menu</button></div>
        </div></section>`),result:cC(`<section class="screen panel" hidden><div class="box">
        <header><h2></h2></header><table><thead><tr><th></th><th>Sopir</th><th>Poin</th><th>Ringsek</th></tr></thead><tbody></tbody></table>
        <p class="note next"></p>
        <div class="two"><button type="button" class="btn main" data-a="again">Main lagi</button><button type="button" class="btn" data-a="quit">Ke menu</button></div>
        </div></section>`),wait:cC(`<section class="screen panel" hidden><div class="box narrow"><header><h2>Menyambung...</h2></header><p class="note">Mencari room di server.</p><button type="button" class="btn" data-a="quit">Batal</button></div></section>`)};for(let t of Object.values(this.s))e.append(t);e.addEventListener(`click`,e=>this.click(e)),e.addEventListener(`input`,e=>this.input(e)),e.addEventListener(`keydown`,e=>{e.key===`Enter`&&e.target.dataset?.f===`code`&&this.tryJoin()}),window.addEventListener(`keydown`,e=>{this.current===`menu`&&e.target.tagName!==`INPUT`&&(e.code===`ArrowLeft`||e.code===`KeyA`?this.cycle(-1):e.code===`ArrowRight`||e.code===`KeyD`?this.cycle(1):e.code===`Enter`&&e.target.tagName!==`BUTTON`&&this.act.play())}),this.refresh(),this.probe()}show(e){this.current&&(this.s[this.current].hidden=!0),(e===`settings`||e===`help`||e===`online`)&&this.current&&this.current!==`settings`&&this.current!==`help`&&(this.back=this.current===`online`?`menu`:this.current),this.current=e,e&&(this.s[e].hidden=!1),e===`online`&&(this.error(``),this.side()),this.refresh()}error(e){this.s.online.querySelector(`.err`).textContent=e}async probe(){try{let e=await(await fetch(`./info`,{cache:`no-store`})).json();e.game===`vigilate`&&(this.info={port:e.port,lan:e.lan})}catch{this.info=null}this.current===`online`&&this.side()}get serverUrl(){return this.info?location.host:this.set.server.trim().replace(/^(wss?|https?):\/\//,``).replace(/\/.*$/,``)}side(){let e=this.s.online.querySelector(`.side`);if(e.textContent=``,!this.info){e.append(cC(`<p class="note"><b>Butuh server.</b> Jalankan <b>Main Vigilate.bat</b> di PC, lalu buka alamat yang muncul. Atau isi alamat servernya di sini:</p>`));let t=cC(`<input type="text" data-f="server" placeholder="192.168.1.5:8080" autocomplete="off" spellcheck="false" aria-label="Alamat server" />`);t.value=this.set.server,e.append(t);return}let t=/^(localhost|127\.|\[?::1)/.test(location.hostname),n=t&&this.info.lan[0]?`${this.info.lan[0]}:${this.info.port}`:location.host,r=`${t?`http:`:location.protocol}//${n}`;e.append(cC(`<p class="note"><b>Ajak teman:</b> sambungkan HP ke WiFi yang sama, lalu pindai kode ini.</p>`));let i=sS(0,`M`);i.addData(r),i.make();let a=cC(`<div class="qr"></div>`);a.innerHTML=i.createSvgTag({cellSize:4,margin:0,scalable:!0}),e.append(a);let o=cC(`<div class="lan"></div>`);if(o.textContent=n,e.append(o),t&&this.info.lan.length>1){let t=cC(`<p class="note"></p>`);t.textContent=`Kalau tidak bisa dibuka, coba ${this.info.lan.slice(1,3).map(e=>`${e}:${this.info.port}`).join(` atau `)}.`,e.append(t)}}click(e){let t=e.target.closest(`button`);if(!t)return;let n=t.closest(`[data-seg]`);if(n){let e=Number(t.dataset.i),r=n.dataset.seg;r===`level`?this.set.level=e:this.set[r]=e===1,this.act.tap(`tap`),this.commit();return}let r=t.dataset.a;if(r)switch(this.act.tap(r===`back`||r===`quit`?`back`:r===`play`||r===`again`||r===`quick`||r===`create`?`go`:`tap`),r){case`play`:this.act.play();break;case`online`:case`help`:case`settings`:this.show(r);break;case`back`:this.show(this.back);break;case`prev`:this.cycle(-1);break;case`nextv`:this.cycle(1);break;case`quick`:this.go({mode:`quick`});break;case`create`:this.go({mode:`create`,level:this.set.level});break;case`join`:this.tryJoin();break;case`resume`:this.act.resume();break;case`quit`:this.act.quit();break;case`again`:this.act.again()}}tryJoin(){let e=this.s.online.querySelector(`[data-f="code"]`).value.trim().toUpperCase();if(!/^[A-Z]{4}$/.test(e))return this.error(`Kode room terdiri dari 4 huruf.`);this.go({mode:`join`,code:e})}go(e){if(!this.serverUrl)return this.error(`Isi dulu alamat servernya.`);this.act.online(e,this.serverUrl)}input(e){let t=e.target,n=t.dataset.f;if(n===`name`)this.set.name=t.value.slice(0,14);else if(n===`server`)this.set.server=t.value;else if(n===`volume`)this.set.volume=Number(t.value);else return;this.commit(t)}cycle(e){this.set.def=(this.set.def+e+ib.length)%ib.length,this.act.pick(this.set.def),this.commit()}commit(e){(function(e){try{localStorage.setItem(sC,JSON.stringify(e))}catch{}})(this.set),this.refresh(e),this.act.changed()}refresh(e){let t=ib[this.set.def],n=this.s.menu.querySelector(`.card`);n.querySelector(`h2`).textContent=t.name,n.querySelector(`.driver`).textContent=t.driver,n.querySelector(`.blurb`).textContent=t.blurb,n.querySelector(`.jr b`).textContent=t.specialName,n.querySelector(`.jr span`).textContent=t.specialHint,[t.stats.speed,t.stats.armor,t.stats.power].forEach((e,t)=>n.querySelectorAll(`.stat`)[t].querySelectorAll(`u`).forEach((t,n)=>t.classList.toggle(`on`,n<e)));let r={level:this.set.level,retro:Number(this.set.retro),shadow:Number(this.set.shadow),vibrate:Number(this.set.vibrate)};this.root.querySelectorAll(`[data-seg]`).forEach(e=>e.querySelectorAll(`button`).forEach((t,n)=>t.setAttribute(`aria-pressed`,String(n===r[e.dataset.seg])))),this.root.querySelectorAll(`[data-f]`).forEach(t=>{t!==e&&(t.dataset.f===`name`&&(t.value=this.set.name),t.dataset.f===`volume`&&(t.value=String(this.set.volume)))})}pause(e){this.s.pause.querySelector(`.room`).textContent=e?`Room ${e}. Game online tetap jalan selama kamu di sini.`:``,this.show(`pause`)}result(e,t,n){let r=e.ranking(),i=r.findIndex(e=>e.id===t)+1,a=this.s.result;a.querySelector(`h2`).textContent=i===1?`Kamu juaranya!`:i===2?`Nyaris juara`:`Peringkat ${i}`;let o=a.querySelector(`tbody`);o.textContent=``,r.forEach((e,n)=>{let r=document.createElement(`tr`);e.id===t&&(r.className=`me`);let i=[String(n+1),e.name,String(e.kills),String(e.deaths)].map(e=>{let t=document.createElement(`td`);return t.textContent=e,t}),a=document.createElement(`small`);a.textContent=e.def.name,i[1].append(a),r.append(...i),o.append(r)}),a.querySelector(`[data-a="again"]`).hidden=n,a.querySelector(`.next`).textContent=n?`Ronde berikutnya mulai otomatis.`:``,this.show(`result`)}},dC={grass:{tex:`grass`,color:8824394,alt:9743694},road:{tex:`asphalt`,color:7171190,alt:6776431},dirt:{tex:`dirt`,color:0xb98a58,alt:0xae8150},paving:{tex:`paving`,color:0xc08b6c,alt:0xb98262},sawah:{tex:`rice`,color:0x9cc53f,alt:0xb3c844},river:{tex:`dirt`,color:9136709,alt:8282432},concrete:{tex:`concrete`,color:0xaeaaa2,alt:0xa7a39b}},fC=[0xf1e3c2,0x9fd0c4,0xf0b8a0,0xbcd3ea,0xf3d98b,0xd9c6e6],pC=[0xc4532f,0xa94428,0xb8603a,9387820],mC=class{arena;group=new to;smash=new Map;alive;falling=[];water;constructor(e){this.arena=e,this.alive=new Uint8Array(e.props.length).fill(1),this.group.add(this.ground()),this.water=this.river(),this.group.add(this.water),this.statics(),this.smashables()}ground(){let e=this.arena,t=new _7,n=new t8(99),r=(e,t)=>{let n=new K().setHex(e,nn);return[n.r*t,n.g*t,n.b*t]},i=new Float32Array(19683),a=(t,n)=>e.heights[Math.min(80,Math.max(0,n))*81+Math.min(80,Math.max(0,t))];for(let e=0;e<81;e++)for(let t=0;t<81;t++){let n=new U(a(t-1,e)-a(t+1,e),6,a(t,e-1)-a(t,e+1)).normalize();i.set([n.x,n.y,n.z],(e*81+t)*3)}let o=(e,t)=>.94+.07*Math.sin(e*.07+1.3)*Math.cos(t*.06)+.05*Math.sin(e*.19+t*.13);for(let s=0;s<80;s++)for(let c=0;c<80;c++){let l=-120+c*3,u=-120+s*3,d=e.zone(l+1.5,u+1.5),f=dC[d],p=n.next()<.5?f.color:f.alt,m=(a(c,s)+a(c+1,s+1))/2,h=f.tex;d===`grass`&&m>7&&(p=8032074),d===`sawah`&&((l-36)%9<1||(u-30)%15<1)&&(h=`grass`,p=7245626);let g=d===`road`||d===`concrete`||d===`paving`?1:1+n.range(-.05,.05),_=(e,t)=>[l+e*3,a(c+e,s+t),u+t*3],v=(e,t)=>{let n=((s+t)*81+c+e)*3;return[i[n],i[n+1],i[n+2]]},y=(e,t)=>{let n=l+e*3,i=u+t*3,d=Math.min(0,a(c+e,s+t));return r(p,g*o(n,i)*(1+d*.13))},b=1/3,x=(e,t)=>[(l+e*3)*b,(u+t*3)*b];t.rawTri([..._(0,0),..._(0,1),..._(1,0)],[...v(0,0),...v(0,1),...v(1,0)],[...y(0,0),...y(0,1),...y(1,0)],[...x(0,0),...x(0,1),...x(1,0)],h),t.rawTri([..._(1,1),..._(1,0),..._(0,1)],[...v(1,1),...v(1,0),...v(0,1)],[...y(1,1),...y(1,0),...y(0,1)],[...x(1,1),...x(1,0),...x(0,1)],h)}let s=new uu(t.geometry(),n7);return s.receiveShadow=!0,s.name=`tanah`,s}river(){let e=new pp(200,13,50,3);e.rotateX(-Math.PI/2);let t=new uu(e,new im({uniforms:{uTime:m5.uTime,uRetro:m5.uRetro,fogColor:{value:new K},fogNear:{value:1},fogFar:{value:100}},vertexShader:`uniform float uTime; varying vec2 vP; varying float vD;
        void main(){ vec3 p=position; p.y+=sin(p.x*.5+uTime*1.4)*.05+sin(p.z*1.3+uTime)*.05; vec4 w=modelMatrix*vec4(p,1.); vP=w.xz; vec4 v=viewMatrix*w; vD=-v.z; gl_Position=projectionMatrix*v; }`,fragmentShader:`uniform float uTime; uniform vec3 fogColor; uniform float fogNear; uniform float fogFar; varying vec2 vP; varying float vD; ${h5}
        float h(vec2 p){ return fract(sin(dot(floor(p),vec2(12.98,78.23)))*43758.5); }
        void main(){ vec2 q=vP*vec2(1.4,3.2); q.x+=uTime*1.6; float a=h(q); float b=h(q*.5+7.3-vec2(uTime*.5,0.)); vec3 c=mix(vec3(.115,.15,.085),vec3(.24,.23,.12),a*b); if(a>.93&&b>.4) c=vec3(.75,.62,.38);
        c=mix(c,fogColor,smoothstep(fogNear,fogFar,vD)); gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb=retroColor(gl_FragColor.rgb); }`,fog:!0}));return t.position.set(0,-1.75,-58.5),t.name=`kali`,t}statics(){let e=new _7;this.markings(e);for(let t of this.arena.props)t.smash||t.kind===`pump`||(e.push(t.x,t.y,t.z,t.yaw),ew(e,t,this.arena),e.pop());this.extras(e);let t=new uu(e.geometry(),n7);t.castShadow=t.receiveShadow=!0,t.name=`bangunan`,this.group.add(t);let n=e.signGeometry();if(n){let e=new uu(n,l7);e.name=`papan`,this.group.add(e)}}markings(e){let t=.035,n=0xe6e2d3,r=0xe7b93a,i=(n,r,i,a,o,s)=>{let c=i-n,l=a-r,u=Math.hypot(c,l),d=l/u*o*.5,f=-c/u*o*.5;e.quad([n-d,t,r-f],[n+d,t,r+f],[i+d,t,a+f],[i-d,t,a-f],s),e.quad([n+d,t,r+f],[n-d,t,r-f],[i-d,t,a-f],[i+d,t,a+f],s)};for(let e=22;e<83;e+=7)i(0,e,0,e+3.5,.28,n),i(e,0,e+3.5,0,.28,n),i(-e,0,-e-3.5,0,.28,n),(e<46||e>68)&&i(0,-e,0,-e-3.5,.28,n);for(let e of[-1,1]){i(5.6*e,20,5.6*e,84,.18,r),i(5.6*e,-20,5.6*e,-50,.18,r),i(20,5.6*e,84,5.6*e,.18,r),i(-20,5.6*e,-84,5.6*e,.18,r);for(let t=-80;t<82;t+=8)Math.abs(t)>9&&i(88.5*e,t>-69&&t<-46?-44:t,88.5*e,(t>-69&&t<-46?-44:t)+3.5,.25,n),Math.abs(t)>9&&i(t,88.5*e,t+3.5,88.5*e,.25,n)}for(let e=-5;e<=5;e++)i(e,20,e,23.2,.52,n),i(e,-20,e,-23.2,.52,n),i(20,e,23.2,e,.52,n),i(-20,e,-23.2,e,.52,n);for(let t=0;t<40;t++){let n=t/40*Math.PI*2;e.push(Math.sin(n)*6.1,.12,Math.cos(n)*6.1,n).box(0,0,0,.98,.26,.4,t&1?2236970:0xf0ede2).pop()}}extras(e){let t=this.arena.props.filter(e=>e.kind===`pole`),n=(t,n)=>{let r=Math.hypot(t.x-n.x,t.z-n.z);if(r>30||r<3)return;let i=Math.atan2(n.x-t.x,n.z-t.z);for(let r of[-.7,.7])for(let a=0;a<4;a++){let o=a/4,s=(a+1)/4,c=e=>7.5-Math.sin(e*Math.PI)*.9,l=Math.cos(i)*r,u=-Math.sin(i)*r,d=t.x+(n.x-t.x)*o+l,f=t.z+(n.z-t.z)*o+u,p=t.x+(n.x-t.x)*s+l,m=t.z+(n.z-t.z)*s+u;e.quad([d,c(o)-.03,f],[p,c(s)-.03,m],[p,c(s)+.03,m],[d,c(o)+.03,f],1513244),e.quad([p,c(s)-.03,m],[d,c(o)-.03,f],[d,c(o)+.03,f],[p,c(s)+.03,m],1513244)}};for(let e=0;e<t.length;e++)for(let r=e+1;r<t.length;r++){let i=t[e],a=t[r];(i.x===a.x&&Math.abs(i.z-a.z)<=21||i.z===a.z&&Math.abs(i.x-a.x)<=21)&&n(i,a)}let r=[0xd7263d,0xffc914,1548382,2051742,0xffffff],i=(t,n,i,a,o)=>{let s=Math.round(Math.hypot(i-t,a-n)/1.3);for(let c=0;c<s;c++){let l=(c+.5)/s,u=t+(i-t)*l,d=n+(a-n)*l,f=o-Math.sin(l*Math.PI)*1.1,p=(i-t)/s*.36,m=(a-n)/s*.36;e.triangle([u-p,f,d-m],[u,f-.6,d],[u+p,f,d+m],r[c%5]),e.triangle([u+p,f,d+m],[u,f-.6,d],[u-p,f,d-m],r[c%5])}};i(19,-23,78,-23,6.4),i(19,-35,78,-35,6.4),i(-7.6,52,7.6,52,6.5),i(-7.6,60,7.6,60,6.5),i(-52,50,-36,66,6.2);let a=new t8(5);for(let t=0;t<620;t++){let t=a.range(37,80),n=a.range(31,80);if((t-36)%9<1.8||(n-30)%15<1.8||Math.hypot(t-58,n-55)<4.5)continue;let r=this.arena.terrain(t,n),i=a.range(.45,.8),o=a.range(0,3.1),s=Math.sin(o)*.35,c=Math.cos(o)*.35,l=a.next()<.3?0xd8c84a:0xa6d04a;e.triangle([t-s,r,n-c],[t+s,r,n+c],[t,r+i,n],l),e.triangle([t+s,r,n+c],[t-s,r,n-c],[t,r+i,n],l)}for(let t=0;t<300;t++){let n=a.range(-104,104),r=a.range(-104,104);if(this.arena.zone(n,r)!==`grass`)continue;let i=this.arena.terrain(n,r);if(a.next()<.22)e.ball(n,i+.25,r,a.range(.4,.8),6261302,{tex:`leaf`,seg:5,rough:.15,seed:t,sy:.8});else{let t=a.range(.4,.9),o=a.range(0,3.1),s=Math.sin(o)*.3,c=Math.cos(o)*.3;e.triangle([n-s,i,r-c],[n+s,i,r+c],[n,i+t,r],8101950),e.triangle([n+s,i,r+c],[n-s,i,r-c],[n,i+t,r],8101950)}}for(let t=-102;t<102;t+=6)for(let[n,r,i]of[[t+3,108.4,0],[t+3,-108.4,0],[108.4,t+3,Math.PI/2],[-108.4,t+3,Math.PI/2]]){if(Math.abs(n)>107&&Math.abs(r+58.5)<10)continue;let t=this.arena.terrain(n,r);e.push(n,t,r,i).box(0,.5,0,6.05,1.7,.35,0xe9e0c9,{tex:`plaster`}).box(0,1.4,0,6.1,.16,.5,0xb3152b).pop()}}smashables(){let e=new Map;this.arena.props.forEach((t,n)=>{if(!t.smash&&t.kind!==`pump`)return;let r=`${t.kind}-${t.kind===`stall`?t.variant%4:t.kind===`warung`?t.variant%3:t.kind===`palm`?t.variant%2:0}`;(e.get(r)??e.set(r,[]).get(r)).push(n)});for(let t of e.values()){let e=new _7;ew(e,this.arena.props[t[0]],this.arena);let n=[new rd(e.geometry(),n7,t.length)],r=e.signGeometry();r&&n.push(new rd(r,l7,t.length)),n[0].castShadow=!0,t.forEach((e,t)=>{let r=this.arena.props[e],i=new li().makeRotationY(r.yaw).setPosition(r.x,r.y,r.z);for(let e of n)e.setMatrixAt(t,i);this.smash.set(e,{mesh:n,slot:t,base:i})});for(let e of n)e.computeBoundingSphere(),e.name=this.arena.props[t[0]].kind,this.group.add(e)}}setMatrix(e,t){let n=this.smash.get(e);if(n)for(let e of n.mesh)e.setMatrixAt(n.slot,t),e.instanceMatrix.needsUpdate=!0}sync(e,t){for(let t of this.smash.keys()){if(e[t]===this.alive[t])continue;this.alive[t]=e[t];let n=this.smash.get(t);e[t]?(this.falling=this.falling.filter(e=>e.i!==t),this.setMatrix(t,n.base)):this.arena.props[t].h>5?this.falling.push({i:t,t:0,dir:this.fallDir.get(t)??0}):this.setMatrix(t,hC)}for(let e of this.falling){e.t+=t;let n=Math.min(1,e.t/.85),r=Math.max(0,e.t-3)*.6,i=new li().makeRotationAxis(new U(Math.cos(e.dir),0,-Math.sin(e.dir)),n*n*1.5),a=this.arena.props[e.i],o=new li().makeRotationY(a.yaw);i.multiply(o).setPosition(a.x,a.y+.1-r,a.z),this.setMatrix(e.i,e.t>4.5?hC:i)}this.falling=this.falling.filter(e=>e.t<=4.5)}fallDir=new Map;setFallDir(e,t){this.fallDir.set(e,t)}},hC=new li().makeScale(0,0,0);function gC(e,t,n,r,i,a,o,s=`roof`){let c=t/2+a,l=n/2+a;e.quad([-c,r,l],[c,r,l],[c*.92,r+i,0],[-c*.92,r+i,0],o,{tex:s,scale:2.4}),e.quad([c,r,-l],[-c,r,-l],[-c*.92,r+i,0],[c*.92,r+i,0],o,{tex:s,scale:2.4}),e.quad([-c,r-.14,l],[-c,r-.14,-l],[c,r-.14,-l],[c,r-.14,l],5914672,{tex:`wood`}),e.quad([-c,r-.14,l],[c,r-.14,l],[c,r,l],[-c,r,l],0xe9e0c9),e.quad([c,r-.14,-l],[-c,r-.14,-l],[-c,r,-l],[c,r,-l],0xe9e0c9);for(let t of[1,-1]){let n=[c*t*.92,r,l*t*.86],a=[c*t*.92,r,-l*t*.86],o=[c*.9*t,r+i*.96,0];e.triangle(n,a,o,0xe9d9b4,`plaster`)}e.box(0,r+i,0,c*1.86,.2,.3,o)}function _C(e,t,n,r,i,a,o=0xf4efe0){e.box(t,n,r,i+.2,a+.2,.1,o,{ao:1}),e.quad([t-i/2,n-a/2,r+.06],[t+i/2,n-a/2,r+.06],[t+i/2,n+a/2,r+.06],[t-i/2,n+a/2,r+.06],3493982,{shade:[.6,.7,1.6,1.3]}),e.box(t,n,r+.07,.07,a,.04,o,{ao:1})}function ew(e,t,n){({house:()=>{let n=fC[t.variant%fC.length],r=pC[t.variant%pC.length];e.box(0,.2,0,10,.5,8.4,0x9a938a,{tex:`concrete`}),e.box(0,1.85,-.5,9.2,3.1,7,n,{tex:`plaster`,scale:3}),e.box(0,.75,-.5,9.26,.7,7.06,9067324,{tex:`brick`}),gC(e,9.2,7,3.4,2.3,.7,r);for(let t of[-4.2,-1.4,1.4,4.2])e.box(t,1.7,3.75,.22,2.9,.22,0xf4efe0);e.quad([-4.8,2.85,4.3],[4.8,2.85,4.3],[4.6,3.45,2.9],[-4.6,3.45,2.9],r,{tex:`roof`}),e.quad([-4.8,2.83,4.3],[-4.6,3.43,2.9],[4.6,3.43,2.9],[4.8,2.83,4.3],5914672),e.box(t.variant&1?-1.5:1.5,1.5,3.03,1.1,2.2,.12,[8014376,2056010,2312062][t.variant%3],{tex:`wood`,ao:1}),_C(e,t.variant&1?1.6:-1.6,1.95,3.02,1.5,1.2),_C(e,t.variant&1?-3.6:3.6,1.95,3.02,.9,1.2);for(let t of[-1,1])e.push(4.62*t,0,-.6,Math.PI/2*t),_C(e,-1.3,2,0,1.3,1.1),_C(e,1.5,2,0,1.3,1.1),e.pop();if(t.variant%3==0)e.box(-3.2,1.5,4,2.2,.04,.04,2236968),[0xd7263d,0xffffff,4164863,0xffc914].forEach((t,n)=>e.box(-4+n*.55,1.15,4,.42,.62,.04,t,{ao:1,tx:.8}));else for(let t of[-3.4,-2.7])e.cyl(t,.65,3.9,.16,.24,.36,6,0xb5552f),e.ball(t,1.05,3.9,.34,6265402,{tex:`leaf`,seg:5,rough:.2,seed:t});e.cyl(3.2,6.1,-.4,.03,.03,2.2,4,3816002);for(let t of[0,.3,.6])e.box(3.2,6.4+t,-.4,1.1-t*.6,.04,.04,3816002)},warung:()=>{let n=[0xd7263d,2051742,1548382][t.variant%3];e.box(0,.5,-.2,4.8,1,2.6,0x9a6a3c,{tex:`wood`}),e.box(0,1.05,.95,5,.1,.7,0xd9b06a,{tex:`wood`}),e.box(0,1.7,-1.55,4.8,2.6,.12,9067316,{tex:`wood`});for(let t of[-2.4,2.4])for(let n of[-1.5,1.4])e.box(t,1.4,n,.1,2.8,.1,6242342);e.quad([-2.9,2.35,2.2],[2.9,2.35,2.2],[2.7,3,-1.7],[-2.7,3,-1.7],n,{tex:`tarp`,scale:2.6}),e.quad([-2.9,2.33,2.2],[-2.7,2.98,-1.7],[2.7,2.98,-1.7],[2.9,2.33,2.2],n,{tex:`tarp`,scale:2.6});for(let t=0;t<6;t++)e.cyl(-1.8+t*.7,1.28,.9,.1,.1,.34,5,[0xff7a1a,5820762,0xf4d35e,0xd7263d][t%4]);for(let t=0;t<9;t++)e.box(-2+t*.5,2.05,1.1,.16,.3,.06,[0xffc914,0xd7263d,4164863][t%3],{ao:1});e.sign([`warung`,`warung2`,`warung3`][t.variant%3],0,2.1,2.24,4.6,.72),e.box(0,.45,1.75,3.8,.08,.36,0xb98a50,{tex:`wood`});for(let t of[-1.6,1.6])e.box(t,.2,1.75,.08,.44,.3,6242342)},shop:()=>{e.box(0,1.8,0,18,3.6,9,0xe7ecee,{tex:`plaster`,scale:3,top:0xb9b5ac}),e.box(0,3.2,4.56,18.1,.9,.2,1548382,{ao:1}),e.sign(`toko`,0,3.2,4.68,6.6,.86),e.box(0,.35,4.55,18.05,.7,.08,2051742,{ao:1});for(let t of[-7,-3.6,3.6,7])_C(e,t,1.75,4.52,2.7,1.7,0xd7dde0);e.box(0,1.35,4.54,2.2,2.6,.1,2306106,{ao:1});for(let t of[-1,1])e.box(8.85*t,3.66,0,.3,.12,9,0xffc914);e.box(0,3.66,-4.35,18,.12,.3,0xffc914),e.box(5.5,4.05,-2.6,1.6,.9,1.2,0xcfd3d6,{tex:`metal`})},canopy:()=>{e.box(0,.45,0,22,.9,12,0xf0f2f4,{tex:`plain`,top:0xc2c6ca}),e.box(0,.45,0,22.1,.36,12.1,0xd7263d,{ao:1}),e.box(0,.17,0,22.08,.14,12.08,2051742,{ao:1});for(let t of[1,-1])e.sign(`spbu`,0,.46,6.1*t,6.5,.8,t>0?0:Math.PI);for(let t of[-7,0,7])e.box(t,-.04,0,2.6,.06,1.2,0xfff8dc,{ao:1})},column:()=>{e.box(0,t.h/2,0,t.hx*2,t.h,t.hz*2,0xd9d6cc,{tex:`concrete`}),e.box(0,.5,0,t.hx*2+.06,.9,t.hz*2+.06,0xffc914,{tex:`tarp`,scale:.8})},pump:()=>{e.box(0,.12,0,1.9,.24,3.4,0xbfbbb2,{tex:`concrete`}),e.box(0,1.1,0,.8,1.8,1.5,0xf0f2f4,{tx:.92}),e.box(0,1.9,0,.9,.34,1.6,0xd7263d,{ao:1});for(let t of[-1,1])e.box(.42*t,1.42,0,.06,.4,.9,1581096,{ao:1}),e.box(.44*t,1.42,0,.05,.16,.7,7208842,{ao:1}),e.box(.44*t,.9,.4,.14,.42,.14,1710624),e.box(.44*t,.9,-.4,.14,.42,.14,1710624)},monument:()=>{e.cyl(0,.35,0,3.4,3.2,.7,8,0xd9d3c4,{tex:`concrete`}),e.cyl(0,1,0,2.5,2.2,.7,8,0xc9532f,{tex:`brick`}),e.cyl(0,1.6,0,1.8,1.5,.6,8,0xd9d3c4,{tex:`concrete`}),e.cyl(0,3.3,0,.9,.7,3,6,0xb78a4a),e.cyl(0,4.9,0,.95,1.15,.5,6,0xc79a55);for(let t=0;t<4;t++)e.box(-.66+t*.44,5.75,.78,.38,1.3,.6,0xc79a55);e.box(.95,5.5,.35,.44,.9,.7,0xc79a55),e.cyl(0,6.6,0,.62,.62,3.2,8,0xf4f4f0);for(let t of[7.3,7.6,7.9])e.cyl(0,t,0,.72,.72,.12,8,0xe0e0dc);e.cyl(0,8.5,0,.9,.9,.8,6,0xb9bcc4,{tex:`metal`}),e.cyl(0,9.5,0,.55,.5,1.3,8,0xa9acb4,{tex:`metal`,scale:.8}),e.cyl(0,10.35,0,.12,.12,.5,5,0xffc914),e.box(.35,10.5,0,.1,.9,.24,0xb9bcc4),e.box(.12,10.9,0,.56,.1,.24,0xb9bcc4);for(let t=0;t<8;t++){let n=t/8*Math.PI*2;e.ball(Math.sin(n)*4.7,.3,Math.cos(n)*4.7,.6,t&1?0xd7487a:6265402,{tex:`leaf`,seg:5,rough:.2,seed:t})}},ramp:()=>{let{hx:n,hz:r,s0:i,s1:a}=t,o=t.variant===1,s=o?0xb98a50:0xb9b5ac,c={tex:o?`wood`:`concrete`};e.quad([-n,a,r],[n,a,r],[n,i,-r],[-n,i,-r],s,c),e.quad([-n,0,r],[n,0,r],[n,a,r],[-n,a,r],s,{...c,shade:[.6,.6,.9,.9]});for(let t of[1,-1]){let o=n*t;t>0?e.triangle([o,0,r],[o,i,-r],[o,a,r],s,c.tex):e.triangle([o,i,-r],[o,0,r],[o,a,r],s,c.tex)}let l=e=>i+(a-i)*e+.03;for(let t of[.22,.5,.78]){let i=e=>-r+2*r*e;for(let r of[-1,1]){let a=[[0,l(t+.09),i(t+.09)],[n*.55*r,l(t-.06),i(t-.06)],[n*.55*r,l(t-.13),i(t-.13)],[0,l(t+.02),i(t+.02)]];r>0?e.quad(a[3],a[0],a[1],a[2],0xffc914):e.quad(a[3],a[2],a[1],a[0],0xffc914)}}},container:()=>{let n=[0xc8324a,2060241,0xe08a1e,1541466][t.variant%4];e.box(0,1.4,0,12.4,2.8,3.2,n,{tex:`metal`,scale:1.6});for(let t of[-6.15,6.15])for(let n of[-1.55,1.55])e.box(t,1.4,n,.2,2.84,.2,2763312);for(let t of[-1,1]){e.box(6.22*t,1.4,0,.06,2.5,.1,2763312);for(let n of[-.7,.7])e.cyl(6.28*t,1.4,n,.05,.05,2.4,5,0xc9ccd2)}},bridge:()=>{let{hx:n,hz:r}=t;e.box(0,.3,0,n*2,.6,r*2,0xa9a59c,{tex:`concrete`,top:8026499});for(let t=-r+1;t<r;t+=4)e.box(0,.62,t,.28,.03,2,0xe6e2d3,{ao:1});for(let t of[-1,1]){e.box((n-.15)*t,.72,0,.3,.24,r*2,0xd9d6cc);for(let i=0;i<=8;i++)e.box((n-.15)*t,1.1,-r+.2+i*(r*2-.4)/8,.16,.8,.16,i&1?0xd7263d:0xffffff);e.box((n-.15)*t,1.46,0,.12,.12,r*2,0xffffff)}for(let t of[-3,3])e.box(0,-1.6,t,n*1.7,3.2,.7,0x9a968d,{tex:`concrete`})},stall:()=>{let n=[0xd7263d,2060241,0xffb400,1548382][t.variant%4];for(let t of[-2.4,2.4])for(let n of[-1.4,1.4])e.cyl(t,1.35,n,.06,.06,2.7,5,0xa98a4a);e.box(0,.45,0,4.9,.9,2.2,0xa8743e,{tex:`wood`}),e.box(0,.93,0,5.1,.08,2.4,0xd9b06a,{tex:`wood`}),e.quad([-2.9,2.4,2],[2.9,2.4,2],[2.9,3.05,0],[-2.9,3.05,0],n,{tex:`tarp`,scale:2.4}),e.quad([2.9,2.4,-2],[-2.9,2.4,-2],[-2.9,3.05,0],[2.9,3.05,0],n,{tex:`tarp`,scale:2.4}),e.quad([-2.9,2.38,2],[-2.9,3.03,0],[2.9,3.03,0],[2.9,2.38,2],n,{tex:`tarp`,scale:2.4}),e.quad([2.9,2.38,-2],[2.9,3.03,0],[-2.9,3.03,0],[-2.9,2.38,-2],n,{tex:`tarp`,scale:2.4});let r=[[0xff7a1a,0xffc914,8829002],[0xd7263d,0xf4f4f0,8011680],[8829002,0xd9c79a,0xd7263d],[0xffc914,8829002,0xff7a1a]][t.variant%4];for(let t=0;t<3;t++){let n=-1.6+t*1.6;e.box(n,1.05,.1,1.3,.2,1.7,8016432,{tex:`wood`,tx:1.08});for(let i=0;i<6;i++)e.ball(n-.4+i%3*.4,1.24,-.3+Math.floor(i/3)*.7,.24,r[t],{seg:5})}},cart:()=>{let n=t.variant&1?2060241:1548382;e.box(0,.95,0,1.3,.9,2,n,{tex:`paint`}),e.box(0,1.55,.15,1.2,.34,1.5,0xbfe0ea,{ao:1}),e.box(0,2.1,0,1.5,.1,2.3,0xf4efe0);for(let t of[-.6,.6])for(let n of[-.95,.95])e.box(t,1.75,n,.06,.74,.06,9067316);for(let t of[-1,1])e.cyl(.72*t,.42,-.2,.42,.42,.1,9,2434347,{axis:`x`}),e.sign(`kaki5`,.66*t,.98,0,1.6,.4,Math.PI/2*t);e.cyl(-.3,1.85,-.7,.26,.26,.4,7,0xc9ccd2,{tex:`metal`}),e.box(0,.8,-1.3,.9,.06,.6,9067316)},palm:()=>{let n=(t.variant%2-.5)*.9,r=0;for(let t=0;t<6;t++){let i=r+n*.06*(t+1);e.push((r+i)/2,.66+t*1.25,0,0,0,-Math.atan2(i-r,1.25)).cyl(0,0,0,.28-t*.022,.25-t*.022,1.32,6,t&1?0x9a7a52:9203015,{caps:!1}).pop(),r=i}for(let n=0;n<9;n++){let i=n/9*Math.PI*2+t.variant;e.push(r,7.7,0,i,0);let a=n&1?6065972:7185212,o=[[0,0,.55],[1.3,.55,.72],[2.6,.25,.6],[3.7,-.9,.1]];for(let t=0;t<3;t++){let[n,r,i]=o[t],[s,c,l]=o[t+1];for(let t of[-1,1]){let o=[0,r,n],u=[i*t,r-.28,n+.15],d=[l*t,c-.28,s+.15],f=[0,c,s];e.quad(o,u,d,f,a,{tex:`leaf`,shade:[1,.75,.75,1]}),e.quad(f,d,u,o,a,{tex:`leaf`,shade:[.7,.55,.55,.7]})}}e.pop()}for(let t=0;t<4;t++)e.ball(r+Math.sin(t*1.6)*.34,7.45,Math.cos(t*1.6)*.34,.24,t&1?0xb98a3a:8233788,{seg:5})},tree:()=>{e.cyl(0,1.3,0,.42,.3,2.8,6,7031342,{tex:`wood`}),e.push(.3,2.9,0,0,0,-.5).cyl(0,.4,0,.2,.12,1.2,5,7031342).pop();let n=[5209909,6262586,7313980];e.ball(0,4.5,0,2.3,n[t.variant%3],{tex:`leaf`,seg:7,rough:.14,seed:t.variant,sy:.8}),e.ball(1.3,3.9,.7,1.5,n[(t.variant+1)%3],{tex:`leaf`,seg:6,rough:.14,seed:t.variant+2,sy:.8}),e.ball(-1.2,4,-.6,1.6,n[(t.variant+2)%3],{tex:`leaf`,seg:6,rough:.14,seed:t.variant+4,sy:.8})},pole:()=>{e.cyl(0,4,0,.19,.13,8,6,0xa9a59c,{tex:`concrete`}),e.box(0,7.4,0,1.9,.12,.12,6242342),e.box(0,6.8,0,1.3,.1,.1,6242342);for(let t of[-.7,0,.7])e.cyl(t,7.55,0,.05,.05,.2,5,0xe9e9e4);e.box(.26,5.9,0,.34,.7,.34,8357518,{tex:`metal`,scale:.8}),e.box(0,1.5,0,.44,.5,.44,0xffc914)},drum:()=>{e.cyl(0,.65,0,.45,.45,1.3,9,0xd7263d,{tex:`metal`,scale:1,top:9051179});for(let t of[.4,.9])e.cyl(0,t,0,.48,.48,.07,9,0xffc914,{caps:!1})},cone:()=>{e.box(0,.04,0,.6,.08,.6,2302764),e.cyl(0,.44,0,.24,.04,.76,7,0xff6a1a),e.cyl(0,.46,0,.18,.13,.18,7,0xffffff,{caps:!1})},halte:()=>{e.box(0,.1,0,14,.2,3.6,0xb9b5ac,{tex:`concrete`}),e.box(0,3.3,0,14.4,.24,4,1548382,{tex:`metal`,top:3119720});for(let t of[-6.6,-2.2,2.2,6.6])e.box(t,1.7,1.5,.16,3.1,.16,0xe9e9e4);e.box(0,1.8,1.68,13.6,2.2,.08,0x9fc6cf),e.box(0,.62,1.1,12,.1,.5,0xb98a50,{tex:`wood`}),e.sign(`terminal`,0,3.34,-2.06,4.4,.7,Math.PI),e.sign(`terminal`,0,3.34,2.06,4.4,.7)},wreck:()=>{let n=t.variant?9071178:7307144;e.hull([[-4.5,.3,1.3],[4.4,.2,1.3],[4.5,1.4,1.3],[4.1,2.7,1.2],[-4.3,2.9,1.2],[-4.55,1,1.3]],n,{tex:`paint`});for(let t of[-1,1])for(let n=0;n<6;n++){let r=-3.4+n*1.3;e.quad([1.285*t,1.5,r+ +(t>0)],[1.285*t,1.5,r+(t>0?0:1)],[1.24*t,2.4,r+(t>0?0:1)],[1.24*t,2.4,r+ +(t>0)],n===2?9416888:1381659)}e.quad([-1.1,1.4,4.51],[1.1,1.4,4.51],[1.05,2.4,4.22],[-1.05,2.4,4.22],1381659);for(let t of[-1,1])for(let n of[-2.8,2.9])e.cyl(1.18*t,.34,n,.46,.46,.24,8,3813160,{axis:`x`});for(let t=0;t<5;t++)e.box(Math.sin(t*7)*1.31,.8,-3+t*1.5,.02,.5,.6,0x9a4f28,{ao:1})},slab:()=>{e.box(0,.25,0,20,.5,12,0xa9a59c,{tex:`concrete`});for(let t=0;t<9;t++)for(let n of[-5.6,5.6])e.cyl(-9+t*2.25,.95,n,.04,.04,.9,4,9062954)},crane:()=>{for(let t=0;t<26;t+=2.6){for(let n of[-.8,.8])for(let r of[-.8,.8])e.box(n,t+1.3,r,.16,2.6,.16,0xffb400);for(let n of[-1,1])e.push(0,t+1.3,.8*n,0,0,.55*n).box(0,0,0,.1,2.9,.1,0xe09a00).pop(),e.push(.8*n,t+1.3,0,0,.55*n).box(0,0,0,.1,2.9,.1,0xe09a00).pop()}e.box(0,.4,0,3.4,.8,3.4,0xa9a59c,{tex:`concrete`}),e.box(1.5,25.4,.4,1.3,1.5,1.3,0xe9e9e4),e.push(0,26.6,0,-.7);for(let t=-4;t<14;t++)e.box(0,0,t*2,.9,.14,2,0xffb400),t>=0&&e.push(0,.5,t*2,0,t&1?.7:-.7).box(0,0,0,.1,.1,2.2,0xe09a00).pop(),e.box(0,.95,t*2,.14,.14,2,0xffb400);e.box(0,-.9,-7,1.6,1.8,2,9407363,{tex:`concrete`}),e.box(0,-4,21,.06,8,.06,1513244),e.box(0,-8.4,21,1.6,.8,1.6,0xa9683e,{tex:`wood`}),e.pop()},sandpile:()=>{e.cyl(0,1.1,0,3.2,.3,2.2,9,0xd9b677,{tex:`dirt`}),e.cyl(2.2,.5,1.4,1.6,.2,1,7,0xcfa968,{tex:`dirt`})},gapura:()=>{let n=t.variant===2?2051742:0xd7263d,r=t.hx;e.box(0,.4,0,r*2.3,.8,r*2.3,0xd9d3c4,{tex:`concrete`}),e.box(0,2.9,0,r*1.7,4.4,r*1.7,0xf4f4f0,{tex:`brick`});for(let t of[1.3,2.9,4.5])e.box(0,t,0,r*1.9,.5,r*1.9,n);if(e.box(0,5.3,0,r*2.2,.3,r*2.2,n),e.box(0,5.7,0,r*1.5,.6,r*1.5,0xffc914,{tx:.6,tz:.6}),e.cyl(0,6.3,0,.22,.02,.8,5,0xffc914),t.variant===0){let n=Math.abs(t.x)*2;e.box(n/2,5.4,0,n,.9,.5,0xd7263d);for(let t of[1,-1])e.sign(`kampung`,n/2,5.45,.28*t,6.4,1.1,t>0?0:Math.PI)}if(t.variant===2&&t.z>-20){e.box(0,5.6,-4,.5,.9,8,2051742);for(let t of[1,-1])e.sign(`pasar`,.28*t,5.65,-4,5.6,1.05,Math.PI/2*t)}},watertower:()=>{for(let t of[-1.8,1.8])for(let n of[-1.8,1.8])e.box(t,3.6,n,.28,7.2,.28,8357518);for(let t of[2,4.6])e.box(0,t,1.8,3.8,.14,.14,8357518),e.box(0,t,-1.8,3.8,.14,.14,8357518),e.box(1.8,t,0,.14,.14,3.8,8357518),e.box(-1.8,t,0,.14,.14,3.8,8357518);e.cyl(0,7.3,0,2.6,2.6,.24,10,6975608),e.cyl(0,9,0,2.1,2.1,3.2,10,0xff8a1e,{tex:`metal`}),e.cyl(0,11,0,2.2,.3,.9,10,0xd96a10)},saung:()=>{for(let t of[-2.1,2.1])for(let n of[-2.1,2.1])e.cyl(t,1.3,n,.12,.1,2.6,5,9203015);e.box(0,.9,0,4.8,.16,4.8,0xb98a50,{tex:`wood`}),e.cyl(0,3.3,0,4,.2,1.9,4,0xb79a58,{tex:`thatch`,scale:1.6}),e.push(6.5,-.2,3,.4),e.box(0,1.1,0,.1,2.2,.1,9203015),e.box(0,1.5,0,1.7,.1,.1,9203015),e.box(0,1.35,0,.7,.8,.3,0xd7263d),e.ball(0,2,0,.24,0xd9c79a,{seg:6}),e.cyl(0,2.25,0,.55,.03,.34,8,0xc9a24a,{tex:`thatch`}),e.pop()},billboard:()=>{for(let t of[-2.4,2.4])e.cyl(t,2.9,0,.14,.14,6,6,8357518);e.box(0,7.2,0,7.2,3.7,.24,3817286,{ao:1}),e.sign(`ad${t.variant%3}`,0,7.2,.15,6.9,3.4),e.sign(`ad${(t.variant+1)%3}`,0,7.2,-.15,6.9,3.4,Math.PI);for(let t of[-2,0,2])e.box(t,9.2,.5,.3,.14,.5,0xfff3c4)},pos:()=>{for(let t of[-1.4,1.4])for(let n of[-1.4,1.4])e.box(t,1.4,n,.14,2.8,.14,6242342);e.box(0,.5,0,3.2,.2,3.2,0xb98a50,{tex:`wood`}),e.box(0,1.3,-1.5,3.1,1.5,.1,1548382,{tex:`wood`});for(let t of[-1,1])e.box(1.5*t,.95,0,.1,.8,3,1548382,{tex:`wood`});gC(e,3.2,3.2,2.8,1,.5,0xa94428),e.cyl(1,1.9,1.45,.13,.13,.9,6,9203015)}})[t.kind]()}var tw=class{group=new to;constructor(){let e=new uu(new mp(420,24,12),new im({side:1,depthWrite:!1,fog:!1,uniforms:{uRetro:m5.uRetro,uTime:m5.uTime},vertexShader:`varying vec3 vD; void main(){ vD=normalize(position); vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position=p.xyww; }`,fragmentShader:`varying vec3 vD; uniform float uTime; ${h5}
          float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); }
          float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
          void main(){ vec3 d=normalize(vD); float y=max(d.y,0.);
            vec3 c=mix(vec3(1.,.72,.42),vec3(.98,.80,.60),smoothstep(0.,.10,y));
            c=mix(c,vec3(.50,.71,.80),smoothstep(.07,.34,y)); c=mix(c,vec3(.20,.42,.66),smoothstep(.3,.95,y));
            float s=dot(d,normalize(vec3(0.,.155,1.)));
            c+=vec3(1.,.55,.2)*pow(max(s,0.),24.)*.5; if(s>.9978) c=vec3(1.,.94,.72);
            vec2 q=d.xz/(d.y+.16)*1.5+uTime*.006; float k=n(q)*.6+n(q*2.3+3.)*.4; float m=smoothstep(.54,.66,k)*smoothstep(.06,.22,y);
            c=mix(c,mix(vec3(1.,.80,.62),vec3(1.,.95,.88),smoothstep(.6,.8,k)),m*.85);
            gl_FragColor=vec4(pow(c,vec3(2.2)),1.);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
            gl_FragColor.rgb=retroColor(gl_FragColor.rgb); }`}));e.renderOrder=-10,e.frustumCulled=!1,this.group.add(e);let t=new _7,n=(e,n,r,i,a,o)=>{let s=[[1,0],[.62,.4],[.3,.76],[.1,1]],c=(t,a)=>{let c=a%11/11*Math.PI*2,l=1+.16*Math.sin(a%11*5.1+o+t);return[e+Math.sin(c)*r*s[t][0]*l,i*s[t][1]-12,n+Math.cos(c)*r*s[t][0]*l]};for(let e=0;e<3;e++)for(let n=0;n<11;n++)t.quad(c(e,n),c(e,n+1),c(e+1,n+1),c(e+1,n),a,{shade:[.85+e*.06,.85+e*.06,.95+e*.06,.95+e*.06]})};n(-105,330,130,112,7311270,1),n(112,325,138,118,6719391,2),n(-300,210,120,50,8889256,3),n(310,180,130,56,8889256,4);for(let e=0;e<9;e++){let t=Math.PI*(.62+e/8*.76);n(Math.sin(t)*330,Math.cos(t)*330,90,30+e%3*10,9416332,e+5)}let r=new uu(t.geometry(),new gl({vertexColors:!0,fog:!1}));r.renderOrder=-9,this.group.add(r)}},nw=new Z,rw=new Z,iw=(e,t)=>{let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return(n-Math.floor(n))*2-1},aw=class{cam;yaw=0;shakeScale=1;trauma=0;fov=62;t=0;y=0;near=1;deadT=0;look=new U;constructor(e){this.cam=e}snap(e,t){this.yaw=t.q.yaw(),this.y=t.p.y,this.near=1,this.deadT=0}addTrauma(e){this.trauma=Math.min(1,Math.max(this.trauma,e))}update(e,t,n,r,i,a){this.t+=i;let o=t.p,s=e.def,c=Math.hypot(e.v.x,e.v.z);if(!e.alive)this.deadT+=i,this.yaw+=i*.5;else{this.deadT=0;let n=t.q.yaw();c>8&&e.fwdSpeed>4&&(n+=_b(Math.atan2(e.v.x,e.v.z)-n)*.35),this.yaw+=_b(n-this.yaw)*(1-Math.exp(-5.2*i))}let l=this.cam.aspect<1,u=pb(c/40),d=(5+s.hl*1.35+u*1.6)*(l?1.3:1)+Math.min(3,this.deadT*2),f=2.1+s.hh*1.15+(l?1.6:0);this.y+=(o.y-this.y)*(1-Math.exp(-9*i));let p=this.yaw+(a?Math.PI:0),m=Math.sin(p),h=Math.cos(p);nw.set(o.x,this.y+s.hh+.7,o.z),rw.set(o.x-m*d,this.y+f,o.z-h*d),rw.y=Math.max(rw.y,n.terrain(rw.x,rw.z)+1);let g=n.raycast(nw,rw,r,!0),_=g<1?Math.max(.42,g-.06):1;this.near=_<this.near?_:this.near+(_-this.near)*(1-Math.exp(-3*i));let v=this.near,y=this.cam;y.position.set(nw.x+(rw.x-nw.x)*v,nw.y+(rw.y-nw.y)*v+(1-v)*2.6,nw.z+(rw.z-nw.z)*v);let b=7+u*5;this.look.set(o.x+m*b,this.y+.55+s.hh*.35,o.z+h*b),y.lookAt(this.look);let x=(l?74:60)+u*9+(e.turboOn&&e.alive?9:0);this.fov+=(x-this.fov)*(1-Math.exp(-5*i)),Math.abs(y.fov-this.fov)>.02&&(y.fov=this.fov,y.updateProjectionMatrix()),this.trauma=Math.max(0,this.trauma-1.5*i);let S=this.trauma*this.trauma*this.shakeScale;if(S>0){let e=this.t*31;y.position.x+=.55*S*iw(e,1),y.position.y+=.55*S*iw(e,2),y.rotateZ(.09*S*iw(e,3))}}},ow={puff:0,star:1,square:2,ring:3,soft:4,note:5,streak:6,crack:7},sw=1100,cw=new Map,lw=e=>{let t=cw.get(e);return t||cw.set(e,t=new K().setHex(e,nn)),t},uw=class{arena;group=new to;trauma=0;reduced=!1;density=1;parts=[];flats=[];geo;pos=new Float32Array(sw*4);axis=new Float32Array(sw*4);col=new Float32Array(sw*4);ext=new Float32Array(sw*3);attrs;lights=[];rng=new t8(8);tick=0;count=0;constructor(e,t){this.arena=e;let n=new og;n.setAttribute(`position`,new dc([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),n.setIndex([0,1,2,0,2,3]),this.attrs=[new pu(this.pos,4),new pu(this.axis,4),new pu(this.col,4),new pu(this.ext,3)],[`iPos`,`iAxis`,`iCol`,`iExt`].forEach((e,t)=>{this.attrs[t].setUsage(ln),n.setAttribute(e,this.attrs[t])}),n.instanceCount=0,this.geo=n;let r=new uu(n,new im({transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,side:2,fog:!0,uniforms:{map:{value:function(){let e=document.createElement(`canvas`);e.width=256,e.height=32;let t=e.getContext(`2d`),n=t.createImageData(256,32),r=new t8(31),i=(e,t,r,i,a)=>{let o=(r*32*8+e*32+t)*4;n.data[o]=n.data[o+1]=n.data[o+2]=i*255,n.data[o+3]=a*255},a=[`...#######`,`...#.....#`,`...#######`,`...#.....#`,`...#.....#`,`...#.....#`,`.###...###`,`####..####`,`####..####`,`.##....##.`];for(let e=0;e<32;e++)for(let t=0;t<32;t++){let n=(t-15.5)/15.5,a=(e-15.5)/15.5,o=Math.hypot(n,a),s=Math.atan2(a,n),c=.84+.1*Math.sin(s*5+1)+.06*Math.sin(s*9);i(ow.puff,t,e,.72+.28*(1-Math.min(1,Math.hypot(n+.3,a+.35)))-r.next()*.08,+(o<c));let l=.28+.68*Math.abs(Math.cos(s*4))**5;i(ow.star,t,e,1,+(o<l)),i(ow.square,t,e,.8+r.next()*.2,+(Math.abs(n)<.72&&Math.abs(a)<.72&&Math.abs(n+a*.4)<.9)),i(ow.ring,t,e,1,+(o>.78&&o<.97)),i(ow.soft,t,e,1,Math.max(0,1-o)**1.5),i(ow.streak,t,e,1,Math.max(0,1-Math.abs(n)*1.05)*+(Math.abs(a)<.9));let u=o<.92&&(o<.3+.55*Math.abs(Math.sin(s*3.5+Math.sin(o*9)))||r.next()<.18*(1-o));i(ow.crack,t,e,1,u?Math.min(1,(1-o)*1.7):0)}a.forEach((e,t)=>[...e].forEach((e,n)=>{if(e===`#`)for(let e=0;e<3;e++)for(let r=0;r<3;r++)i(ow.note,1+n*3+r,1+t*3+e,1,1)})),t.putImageData(n,0,0);let o=new pd(e);return o.magFilter=o.minFilter=gm,o.generateMipmaps=!1,o.flipY=!1,o}()},uRetro:m5.uRetro,fogColor:{value:new K},fogNear:{value:1},fogFar:{value:100}},vertexShader:`
        attribute vec4 iPos; attribute vec4 iAxis; attribute vec4 iCol; attribute vec3 iExt;
        varying vec2 vUv; varying vec4 vC; varying float vAdd; varying float vD; varying float vNear;
        void main(){
          vNear = iAxis.w < .5 && iPos.w > .9 ? 1. : 0.; // sprite besar memudar di dekat kamera
          vec2 q = position.xy; vec3 w = iPos.xyz; float s = iPos.w;
          if (iAxis.w > 1.5) {
            vec3 n = normalize(iAxis.xyz); vec3 t = normalize(cross(n, abs(n.z) > .9 ? vec3(1.,0.,0.) : vec3(0.,0.,1.))); vec3 b = cross(n, t);
            float cr = cos(iExt.y), sr = sin(iExt.y); q = vec2(q.x*cr-q.y*sr, q.x*sr+q.y*cr);
            w += (t*q.x + b*q.y) * s + n*.05;
          } else if (iAxis.w > .5) {
            vec3 toCam = normalize(cameraPosition - w); vec3 side = normalize(cross(iAxis.xyz, toCam) + vec3(1e-5));
            w += iAxis.xyz * q.x + side * q.y * s;
          } else {
            float cr = cos(iExt.y), sr = sin(iExt.y); q = vec2(q.x*cr-q.y*sr, q.x*sr+q.y*cr) * s;
            w += vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]) * q.x + vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]) * q.y;
          }
          vec4 v = viewMatrix * vec4(w, 1.); vD = -v.z; gl_Position = projectionMatrix * v;
          vUv = vec2((position.x + .5 + iExt.x) / 8., .5 - position.y); vC = iCol; vAdd = iExt.z;
        }`,fragmentShader:`
        uniform sampler2D map; uniform vec3 fogColor; uniform float fogNear; uniform float fogFar;
        varying vec2 vUv; varying vec4 vC; varying float vAdd; varying float vD; varying float vNear; ${h5}
        void main(){
          vec4 t = texture2D(map, vUv); float a = t.a * vC.a * mix(1., smoothstep(2.5, 9., vD), vNear); if (a < .02) discard;
          vec3 c = vC.rgb * mix(t.rgb, vec3(1.), vAdd);
          float f = smoothstep(fogNear, fogFar, vD); c = mix(c, mix(fogColor, vec3(0.), vAdd), f);
          gl_FragColor = vec4(c, 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          gl_FragColor.rgb = retroColor(gl_FragColor.rgb);
          gl_FragColor = vec4(gl_FragColor.rgb * a, a * (1. - vAdd));
        }`}));r.frustumCulled=!1,r.renderOrder=5,this.group.add(r);for(let e=0;e<t;e++){let e=new ng(0xffa040,0,34,1.6);this.lights.push({l:e,t:0,d:1,i:0}),this.group.add(e)}}r(e,t){return this.rng.range(e,t)}spawn(e){let t={vx:0,vy:0,vz:0,life:.5,age:0,s0:1,s1:e.s0??1,a:1,add:0,grav:0,drag:0,rot:0,vr:0,tile:ow.puff,mode:0,ax:0,ay:1,az:0,bounce:!1,delay:0,...e,c0:lw(e.c0),c1:lw(e.c1??e.c0)};t.mode===2&&t.life>2?(this.flats.push(t),this.flats.length>46&&this.flats.shift()):(this.parts.length>960&&this.parts.splice(0,20),this.parts.push(t))}light(e,t,n,r,i,a){let o=this.lights.reduce((e,t)=>!e||t.t<e.t?t:e,null);o&&(o.l.position.set(e,t+1.5,n),o.l.color.copy(lw(a)),o.t=o.d=i,o.i=r)}explosion(e,t,n,r,i=0xff8a1e){let a=r/5,o=this.arena.terrain(e,n),s=e=>Math.round(e*this.density);this.light(e,t,n,260*a,.35,i),this.spawn({x:e,y:t+.4,z:n,s0:3.2*a,s1:5.5*a,life:.09,c0:0xfffbe6,tile:ow.star,add:1,rot:this.r(0,6)}),this.spawn({x:e,y:t+.4,z:n,s0:5*a,s1:+a,life:.16,c0:0xffd36a,c1:0xff7a1a,tile:ow.soft,add:1});for(let r=0;r<s(9);r++){let o=this.r(0,6.28),s=this.r(.1,1),c=this.r(2,7)*a;this.spawn({x:e+Math.sin(o)*.5*a,y:t+this.r(0,.8)*a,z:n+Math.cos(o)*.5*a,vx:Math.sin(o)*c,vy:s*5*a,vz:Math.cos(o)*c,drag:3.6,s0:this.r(1.2,2)*a,s1:this.r(2.2,3)*a,life:this.r(.25,.5),c0:r%3?i:0xffe28a,c1:9054736,add:.55,rot:this.r(0,6),vr:this.r(-3,3)})}for(let r=0;r<s(8);r++){let r=this.r(0,6.28),i=this.r(1,4)*a;this.spawn({x:e,y:t+.6*a,z:n,vx:Math.sin(r)*i,vy:this.r(2,5)*a,vz:Math.cos(r)*i,drag:1.8,s0:.9*a,s1:this.r(2.2,3.4)*a,life:this.r(.8,1.4),a:.62,c0:4866621,c1:0xa39a90,rot:this.r(0,6),vr:this.r(-1,1),delay:.08})}for(let r=0;r<s(12);r++){let r=this.r(0,6.28),i=this.r(8,20)*a;this.spawn({x:e,y:t+.4,z:n,vx:Math.sin(r)*i,vy:this.r(4,14)*a,vz:Math.cos(r)*i,grav:20,drag:.6,s0:.2,s1:.05,life:this.r(.3,.8),c0:0xffe9a0,c1:0xff5a10,tile:ow.square,add:1})}for(let r=0;r<s(6);r++)this.debris(e,t+.5,n,[3816e3,7031342,9079440][r%3],10*a);t-o<3&&(this.spawn({x:e,y:o,z:n,mode:2,tile:ow.ring,s0:1,s1:r*2.5,life:.32,c0:0xfff0c0,a:.75,add:.6}),this.spawn({x:e,y:o,z:n,mode:2,tile:ow.crack,s0:r*1.25,s1:r*1.25,life:14,c0:1314828,a:.8,rot:this.r(0,6),...this.normal(e,n)}))}normal(e,t){let n=this.arena;return{ax:n.terrain(e-1,t)-n.terrain(e+1,t),ay:2,az:n.terrain(e,t-1)-n.terrain(e,t+1)}}debris(e,t,n,r,i,a=0,o=0){let s=this.r(0,6.28),c=this.r(.3,1)*i;this.spawn({x:e,y:t,z:n,vx:Math.sin(s)*c+a,vy:this.r(.4,1.1)*i,vz:Math.cos(s)*c+o,grav:22,drag:.3,s0:this.r(.22,.6),life:this.r(.9,1.8),c0:r,tile:ow.square,rot:this.r(0,6),vr:this.r(-14,14),bounce:!0})}handle(e,t,n,r,i){let a=Math.max(0,1-Math.hypot(e.x-r,e.z-i)/55),o=e.a===n;if(e.t===X.shot){let t=e.x2-e.x,n=e.y2-e.y,r=e.z2-e.z,i=Math.hypot(t,n,r)||1,a=Math.min(i,14),o=(this.r(.1,.6)*Math.max(0,i-a)+a/2)/i;if(this.spawn({x:e.x+t*o,y:e.y+n*o,z:e.z+r*o,mode:1,ax:t/i*a,ay:n/i*a,az:r/i*a,s0:.09,life:.05,c0:0xffe27a,tile:ow.streak,add:1}),this.spawn({x:e.x,y:e.y,z:e.z,s0:.9,s1:.4,life:.045,c0:0xffd05a,tile:ow.star,add:1,rot:this.r(0,6)}),e.v>0)for(let t=0;t<3;t++)this.spawn({x:e.x2,y:e.y2,z:e.z2,vx:this.r(-5,5),vy:this.r(1,6),vz:this.r(-5,5),grav:20,s0:.14,s1:.03,life:.22,c0:0xfff0b0,c1:0xff7a1a,tile:ow.square,add:1})}else if(e.t===X.launch){for(let t=0;t<6;t++)this.spawn({x:e.x,y:e.y,z:e.z,vx:this.r(-2,2),vy:this.r(0,2),vz:this.r(-2,2),drag:2,s0:.5,s1:1.5,life:.5,a:.7,c0:0xe9dfcd,c1:0xa59c90});e.b!==Y.mine&&this.spawn({x:e.x,y:e.y,z:e.z,s0:2,s1:1,life:.07,c0:0xffc860,tile:ow.star,add:1,rot:this.r(0,6)})}else if(e.t===X.explode){if(this.explosion(e.x,e.y,e.z,e.v,e.b===Y.durian?0xc8d02a:e.b===Y.mine?9429066:0xff8a1e),e.b===Y.durian)for(let t=0;t<8;t++)this.debris(e.x,e.y+.4,e.z,t&1?0xa89a2e:0xffe68a,9);this.trauma=Math.max(this.trauma,a*Math.min(.75,e.v/9))}else if(e.t===X.hit){if(o&&(this.trauma=Math.max(this.trauma,Math.min(.5,e.v/40))),e.v>4)for(let t=0;t<4;t++)this.debris(e.x,e.y+.5,e.z,0x9a9aa2,6)}else if(e.t===X.kill){this.explosion(e.x,e.y,e.z,9),this.spawn({x:e.x,y:e.y+1,z:e.z,s0:9,s1:3,life:.28,c0:0xffc46a,c1:0xff4a10,tile:ow.soft,add:1,delay:.06});for(let t=0;t<14;t++)this.debris(e.x,e.y+.6,e.z,[0xd7263d,0xffc914,2763312,0xc9ccd2][t%4],13,e.x2*.3,e.z2*.3);e.b===n&&(this.trauma=1)}else if(e.t===X.smash){let t=e.a|e.b<<8,n=this.arena.props[t];if(!n)return;let r={stall:[0xd7263d,0xa8743e,0xffc914,8829002],warung:[0x9a6a3c,2051742,0xd9b06a],cart:[1548382,0xf4efe0,2060241],pole:[0xa9a59c,6242342],palm:[7185212,9203015],cone:[0xff6a1a,0xffffff],drum:[0xd7263d],pump:[0xf0f2f4,0xd7263d]}[n.kind]??[9079440],i=Math.round((n.kind===`stall`||n.kind===`warung`?22:9)*this.density);for(let t=0;t<i;t++)this.debris(e.x+this.r(-n.hx,n.hx),e.y+this.r(0,1.4),e.z+this.r(-n.hz,n.hz),r[t%r.length],5+e.v*.3,e.x2*.45,e.z2*.45);for(let t=0;t<5;t++)this.spawn({x:e.x+this.r(-1,1),y:e.y,z:e.z+this.r(-1,1),vy:1.4,drag:1,s0:1,s1:2.8,life:.8,a:.55,c0:0xcbb694,c1:0xb5a88f,rot:this.r(0,6)});this.trauma=Math.max(this.trauma,a*a*.28)}else if(e.t===X.telolet){for(let t=0;t<4;t++)this.spawn({x:e.x,y:e.y-.6,z:e.z,mode:2,tile:ow.ring,s0:3,s1:e.v*2,life:.55,c0:t&1?0xffc914:0xffffff,add:.5,a:.95,delay:t*.09});for(let t=0;t<14;t++){let n=t/14*6.28;this.spawn({x:e.x,y:e.y+2,z:e.z,vx:Math.sin(n)*15,vy:this.r(2,6),vz:Math.cos(n)*15,drag:1.5,grav:3,s0:1.3,s1:.8,life:1.1,c0:[0xffc914,0xff5a8a,7201023][t%3],tile:ow.note,add:.3,rot:this.r(-.4,.4),vr:this.r(-2,2)})}this.trauma=Math.max(this.trauma,a*.7)}else if(e.t===X.pickup){let t=m9[e.b]??0xffffff;this.spawn({x:e.x,y:e.y-.5,z:e.z,mode:2,tile:ow.ring,s0:5,s1:1,life:.3,c0:t,add:.7});for(let n=0;n<9;n++){let r=n/9*6.28;this.spawn({x:e.x+Math.sin(r)*1.4,y:e.y,z:e.z+Math.cos(r)*1.4,vy:this.r(3,7),grav:6,s0:.34,s1:.1,life:.6,c0:t,tile:ow.star,add:.8,vr:5})}}else if(e.t===X.respawn)for(let t=0;t<3;t++)this.spawn({x:e.x,y:e.y-.6,z:e.z,mode:2,tile:ow.ring,s0:8,s1:1.5,life:.5,c0:9431551,add:.8,delay:t*.12});else if(e.t===X.land){let t=Math.min(10,3+e.v*.5);for(let n=0;n<t;n++){let r=n/t*6.28;this.spawn({x:e.x+Math.sin(r)*1.3,y:e.y-.9,z:e.z+Math.cos(r)*1.3,vx:Math.sin(r)*4,vy:.8,vz:Math.cos(r)*4,drag:3,s0:.6,s1:1.9,life:.6,a:.55,c0:0xd8c7a4,c1:0xb7ab94})}o&&(this.trauma=Math.max(this.trauma,Math.min(.5,e.v/30)))}else if(e.t===X.clang){let t=Math.min(12,3+e.v*.5);for(let n=0;n<t;n++)this.spawn({x:e.x,y:e.y,z:e.z,vx:this.r(-8,8),vy:this.r(1,8),vz:this.r(-8,8),grav:22,s0:.17,s1:.03,life:.4,c0:0xfff3c0,c1:0xff8a1e,tile:ow.square,add:1});(o||e.b===n)&&(this.trauma=Math.max(this.trauma,Math.min(.55,e.v/32)))}}ambient(e,t,n,r,i){this.tick+=i;let a=e=>this.rng.next()<e*i*this.density;for(let i of e.vehicles){if(!i.active||!i.alive)continue;let e=t[i.id].p;if(Math.hypot(e.x-n,e.z-r)>80)continue;let o=Math.hypot(i.v.x,i.v.z),s=i.q.x*i.q.z*2+i.q.w*i.q.y*2,c=1-2*(i.q.x*i.q.x+i.q.y*i.q.y),l=e.x-s*i.def.hl,u=e.z-c*i.def.hl,d=e.y-i.def.ride,f=this.arena.zone(e.x,e.z),p=f!==`road`&&f!==`concrete`&&f!==`paving`;if(i.grounded>1&&(p&&o>7&&a(16)||i.slip>4.5&&a(34))){let e=f===`river`?0xb7c0a0:p?0xc9ad7c:0xd9d6cf;this.spawn({x:l+this.r(-.8,.8),y:d+.25,z:u+this.r(-.8,.8),vx:i.v.x*.15,vy:this.r(.6,1.6),vz:i.v.z*.15,drag:1.5,s0:.5,s1:this.r(1.4,2.4),life:.7,a:.5,c0:e,c1:e,rot:this.r(0,6),vr:this.r(-1,1)})}let m=i.hp/i.def.hp;if(m<.5&&a(m<.25?22:9)&&(this.spawn({x:e.x+s*i.def.hl*.55,y:e.y+i.def.hh*.6,z:e.z+c*i.def.hl*.55,vy:2.4,vx:this.r(-.6,.6),vz:this.r(-.6,.6),s0:.5,s1:1.9,life:1,a:.7,c0:m<.25?1841690:8223352,c1:0x9a9692,rot:this.r(0,6)}),m<.25&&this.spawn({x:e.x+s*i.def.hl*.55,y:e.y+i.def.hh*.5,z:e.z+c*i.def.hl*.55,vy:2,s0:.8,s1:.2,life:.3,c0:0xffc04a,c1:0xff3a10,add:.9})),i.turboOn)for(let e of[-.4,.4])this.spawn({x:l+c*e,y:d+.5,z:u-s*e,vx:-s*5+i.v.x*.7,vy:this.r(0,.6),vz:-c*5+i.v.z*.7,s0:.75,s1:.1,life:.16,c0:0xfff2b0,c1:0xff5a10,add:1,tile:ow.puff});i.slowT>0&&a(8)&&this.spawn({x:e.x,y:e.y+i.def.hh+.6,z:e.z,vy:1.2,s0:.5,s1:.5,life:.6,c0:0xffffff,tile:ow.star,vr:6})}for(let t of e.projectiles){let e=t.p.x,i=t.p.y,o=t.p.z;if(!(Math.hypot(e-n,o-r)>120)){if(t.type===Y.rocket||t.type===Y.homing){let n=t.v.len()||1;this.spawn({x:e-t.v.x/n*.8,y:i-t.v.y/n*.8,z:o-t.v.z/n*.8,s0:.8,s1:.2,life:.1,c0:0xfff0a0,c1:0xff6a10,add:1}),a(55)&&this.spawn({x:e-t.v.x/n,y:i-t.v.y/n,z:o-t.v.z/n,vx:this.r(-.5,.5),vy:this.r(0,.8),vz:this.r(-.5,.5),s0:.35,s1:1.2,life:.7,a:.65,c0:0xf0e8da,c1:0xb0a89e,rot:this.r(0,6)})}else t.type===Y.smoke?a(9)&&this.spawn({x:e+this.r(-1.5,1.5),y:i+this.r(-.2,1),z:o+this.r(-1.5,1.5),vy:.5,s0:1.4,s1:3.6,life:1.2,a:.62,c0:3881524,c1:7828575,rot:this.r(0,6),vr:this.r(-.8,.8)}):t.type===Y.tire&&a(26)?this.spawn({x:e,y:i,z:o,s0:.9,s1:.2,life:.35,c0:0xffc04a,c1:0xff3a10,add:.9}):t.type===Y.mine&&t.grounded!==void 0&&Math.sin(this.tick*9+t.id)>.75?this.immediate(e,i+.75,o,.5,0xff3030,.9,ow.soft,0,1):t.type===Y.durian&&this.immediate(e,this.arena.terrain(e,o),o,2.4,1052688,.35,ow.soft,2,0)}}}now=[];immediate(e,t,n,r,i,a,o,s,c,l){this.now.push({x:e,y:t,z:n,vx:0,vy:0,vz:0,life:1,age:0,s0:r,s1:r,c0:lw(i),c1:lw(i),a,add:c,grav:0,drag:0,rot:0,vr:0,tile:o,mode:s,ax:l?.ax??0,ay:l?.ay??1,az:l?.az??0,bounce:!1,delay:0})}shadow(e,t,n,r){let i=this.arena.ground(e,t,n+.5),a={ax:this.arena.gn.x,ay:this.arena.gn.y,az:this.arena.gn.z};this.immediate(e,i,t,r,0,Math.max(0,.55-(n-i)*.05),ow.soft,2,0,a)}glow(e,t,n,r,i){this.immediate(e,t,n,r,i,.5,ow.ring,2,.7)}update(e){for(let t of this.lights)t.t=Math.max(0,t.t-e),t.l.intensity=t.i*(t.t/t.d)**2;let t=0,n=e=>{if(t>=sw)return;let n=Math.min(1,e.age/e.life),r=t*4,i=t*3;this.pos[r]=e.x,this.pos[r+1]=e.y,this.pos[r+2]=e.z,this.pos[r+3]=e.s0+(e.s1-e.s0)*(1-(1-n)*(1-n)),this.axis[r]=e.ax,this.axis[r+1]=e.ay,this.axis[r+2]=e.az,this.axis[r+3]=e.mode,this.col[r]=e.c0.r+(e.c1.r-e.c0.r)*n,this.col[r+1]=e.c0.g+(e.c1.g-e.c0.g)*n,this.col[r+2]=e.c0.b+(e.c1.b-e.c0.b)*n,this.col[r+3]=e.a*(e.life>2?Math.min(1,(1-n)*3):n<.5?1:2-2*n),this.ext[i]=e.tile,this.ext[i+1]=e.rot,this.ext[i+2]=e.add,t++},r=t=>{if(t.delay>0)return t.delay-=e,!0;if(t.age+=e,t.age>=t.life)return!1;t.vy-=t.grav*e;let n=t.drag?Math.exp(-t.drag*e):1;if(t.vx*=n,t.vy*=n,t.vz*=n,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.rot+=t.vr*e,t.bounce){let e=this.arena.terrain(t.x,t.z)+t.s0*.4;t.y<e&&(t.y=e,t.vy*=-.4,t.vx*=.6,t.vz*=.6,t.vr*=.5)}return!0};this.flats=this.flats.filter(r),this.parts=this.parts.filter(r);for(let e of this.flats)n(e);for(let e of this.now)e.mode===2&&n(e);for(let e of this.parts)e.delay<=0&&e.add<.5&&n(e);for(let e of this.now)e.mode!==2&&n(e);for(let e of this.parts)e.delay<=0&&e.add>=.5&&n(e);this.now.length=0,this.count=t,this.geo.instanceCount=t;for(let e of this.attrs)e.clearUpdateRanges(),e.addUpdateRange(0,t*e.itemSize),e.needsUpdate=!0}clear(){this.parts.length=this.flats.length=this.now.length=0}},dw=new Map,fw=new li,pw=new U,mw=new or,hw=new U(1,1,1),gw=new U(1,0,0),_w=new Z,eT=new Z,tT=36,nT=class{arena;arenaView;fx;group=new to;bodies=Array.from({length:6},()=>null);wheels;projs;picks;t=0;blobShadows=!0;constructor(e,t,n){this.arena=e,this.arenaView=t,this.fx=n,this.wheels=new rd(function(){let e=new _7;e.cyl(0,0,0,1,1,1,10,n9,{axis:`x`,top:3026485,ao:1});for(let t of[-1,1]){e.cyl(.5*t,0,0,.58,.58,.08,8,0xb9bcc4,{axis:`x`,ao:1}),e.cyl(.55*t,0,0,.2,.2,.1,5,0xffc914,{axis:`x`,ao:1});for(let n=0;n<4;n++){let r=n/4*Math.PI*2+.4;e.box(.56*t,Math.cos(r)*.38,Math.sin(r)*.38,.03,.14,.14,3816002,{ao:1})}}return e}().geometry(),n7,24),this.projs=function(){let e=new _7;e.cyl(0,0,0,.13,.13,.8,6,0xd7263d,{axis:`z`,ao:1}),e.cyl(0,0,.55,.14,.01,.34,6,0xffc914,{axis:`z`,ao:1}),e.cyl(0,0,-.1,.14,.14,.12,6,0xffffff,{axis:`z`,ao:1}),e.cyl(.13,0,-.55,.025,.025,1.3,4,0xd6b45a,{axis:`z`,ao:1});let t=new _7;t.cyl(0,0,0,.15,.15,.7,7,2051742,{axis:`z`,ao:1}),t.cyl(0,0,.5,.16,.02,.36,7,0xffffff,{axis:`z`,ao:1});for(let e=0;e<4;e++)t.push(0,0,0,0,0,e*Math.PI/2).box(0,.24,-.3,.03,.26,.26,0xffc914,{ao:1,tz:.4});for(let e=0;e<4;e++)t.pop();let n=new _7;n.cyl(0,-.02,0,.3,.38,.2,9,5221946,{ao:.7}),n.cyl(0,.18,0,.38,.38,.22,9,6078531),n.cyl(0,.38,0,.38,.2,.18,9,7065936),n.cyl(0,.52,0,.07,.07,.14,6,0xd9b23a);for(let e of[-1,1])n.box(.18*e,.56,0,.05,.22,.24,5221946);n.box(0,.68,0,.42,.05,.26,5221946);let r=new _7;r.cyl(0,0,0,.55,.55,.34,11,n9,{axis:`x`,top:3421244,ao:1});for(let e of[-1,1])r.cyl(.17*e,0,0,.3,.3,.05,8,0xffc914,{axis:`x`,ao:1});for(let e=0;e<8;e++){let t=e/8*Math.PI*2;r.box(0,Math.cos(t)*.56,Math.sin(t)*.56,.38,.09,.09,0xd7263d,{ao:1})}let i=new _7;i.cyl(0,0,0,.42,.42,1.1,9,0xd7263d,{axis:`x`,tex:`metal`,scale:1,top:8000802,ao:1});for(let e of[-.3,.3])i.cyl(e,0,0,.45,.45,.07,9,0xffc914,{axis:`x`,ao:1});let a=new _7;a.ball(0,0,0,.42,0xa8a031,{seg:8,rough:.05,sy:1.15});for(let e=0;e<20;e++){let t=1-e/19*2,n=Math.sqrt(1-t*t),r=e*2.4;a.push(Math.sin(r)*n*.42,t*.48,Math.cos(r)*n*.42,r,Math.acos(t)),a.cyl(0,.07,0,.1,0,.2,4,0xc2b83c,{ao:1,caps:!1}),a.pop()}return a.cyl(0,.56,0,.05,.06,.2,5,7031330),[e,t,n,r,i,a]}().map(e=>new rd(e.geometry(),n7,tT)),this.picks=[`iRocket`,`iHoming`,`iMine`,`iRepair`,`iTurbo`].map((e,t)=>{let n=new _7,r=[0,0,1,0,1,1,0,1];for(let i=0;i<4;i++)n.push(0,0,0,i*Math.PI/2),n.quad([-.62,-.62,.62],[.62,-.62,.62],[.62,.62,.62],[-.62,.62,.62],m9[t],{tex:e,uv:r}),n.pop();n.quad([-.62,.62,.62],[.62,.62,.62],[.62,.62,-.62],[-.62,.62,-.62],m9[t],{tex:`crate`,uv:r}),n.quad([-.62,-.62,-.62],[.62,-.62,-.62],[.62,-.62,.62],[-.62,-.62,.62],m9[t],{tex:`crate`,uv:r});for(let e of[-.62,.62])for(let r of[-.62,.62])n.box(e,0,r,.1,1.302,.1,m9[t],{ao:1});return n}).map(t=>new rd(t.geometry(),n7,e.pickups.length));for(let e of[this.wheels,...this.projs,...this.picks])e.frustumCulled=!1,e.castShadow=!0,e.count=0,this.group.add(e)}body(e,t,n){let r=`${t}-${n}`,i=this.bodies[e];if(i?.key===r)return i;i&&(this.group.remove(i.group),i.mat.dispose());let a=function(e,t){let n=`${e}-${t}`,r=dw.get(n);if(!r){let i=function(e,t){let n=ib[e],r=new _7;return r.push(0,-n.ride,0),p9[e](r,n,e9[e][t%e9[e].length]),r.pop(),r}(e,t);r={body:i.geometry(),sign:i.signGeometry()},dw.set(n,r)}return r}(t,n),o=t7(),s=new to,c=new uu(a.body,o);c.castShadow=!0,s.add(c),a.sign&&s.add(new uu(a.sign,l7)),this.group.add(s);let l={key:r,group:s,mat:o,flash:0,spin:0};return this.bodies[e]=l,l}onEvent(e){if(e.t===X.hit){let t=this.bodies[e.a];t&&(t.flash=Math.max(t.flash,Math.min(1,.35+e.v/12)))}else e.t===X.smash&&this.arenaView.setFallDir(e.a|e.b<<8,Math.atan2(e.x2,e.z2))}update(e,t,n,r=-1){this.t+=n,this.arenaView.sync(e.propAlive,n);let i=new Map,a=0;for(let o of e.vehicles){let s=i.get(o.defIdx)??0;if(o.active&&i.set(o.defIdx,s+1),!o.active){let e=this.bodies[o.id];e&&(e.group.visible=!1);continue}let c=this.body(o.id,o.defIdx,s),l=o.shieldT>0&&e.phase===1&&Math.sin(this.t*32)>.2;if(c.group.visible=o.alive&&!l&&o.id!==r,!o.alive)continue;let{p:u,q:d}=t[o.id];c.group.position.set(u.x,u.y,u.z),c.group.quaternion.set(d.x,d.y,d.z,d.w),c.flash=Math.max(0,c.flash-n*7);let f=.55+.45*Math.min(1,o.hp/o.def.hp*1.6);c.mat.color.setRGB(f,f,f),c.mat.emissive.setRGB(c.flash*.9,c.flash*.55,c.flash*.35);let p=o.def;if(this.blobShadows&&this.fx.shadow(u.x,u.z,u.y-p.ride,(p.hw+p.hl)*1.9),!c.group.visible)continue;c.spin=(c.spin+o.fwdSpeed*n/p.wheelR)%(Math.PI*2);let m=o.defIdx===1;for(let e=0;e<4;e++){let t=e<2;if(m&&t&&e===1)continue;let n=m&&t?0:e&1?1:-1,r=t?p.wheelF:p.wheelB,i=u9(p)*n;d.rot(_w.set(i,0,r),eT).add(u);let s=this.arena.ground(eT.x,eT.z,eT.y-p.ride+.9),l=Math.max(-.32,Math.min(.24,s+p.wheelR-(eT.y-p.ride+p.wheelR)));pw.set(i,p.wheelR-p.ride+l,r),mw.set(0,0,0,1),t&&mw.setFromAxisAngle(hw.set(0,1,0),-o.steer*.5),mw.multiply(new or().setFromAxisAngle(gw,c.spin)),hw.set(m?.18:.16+p.wheelR*.32,p.wheelR,p.wheelR),fw.compose(pw,mw,hw).premultiply(c.group.matrix.compose(c.group.position,c.group.quaternion,rT)),this.wheels.setMatrixAt(a++,fw)}}this.wheels.count=a,this.wheels.instanceMatrix.needsUpdate=!0;let o=this.projs.map(()=>0);for(let t of e.projectiles){if(t.type===Y.smoke)continue;let e=this.projs[t.type],n=o[t.type];if(!e||n>=tT)continue;pw.set(t.p.x,t.p.y,t.p.z);let r=Math.atan2(t.v.x,t.v.z);t.type===Y.rocket||t.type===Y.homing?mw.setFromEuler(new ta(-Math.atan2(t.v.y,Math.hypot(t.v.x,t.v.z)),r,this.t*9,`YXZ`)):t.type===Y.mine?mw.identity():mw.setFromEuler(new ta(this.t*(t.type===Y.barrel?5+Math.hypot(t.v.x,t.v.z):16)+t.id,r,0,`YXZ`));let i=t.type===Y.rocket||t.type===Y.homing?1.35:1;fw.compose(pw,mw,hw.set(i,i,i)),e.setMatrixAt(n,fw),o[t.type]++}this.projs.forEach((e,t)=>{e.count=o[t],e.instanceMatrix.needsUpdate=!0});let s=this.picks.map(()=>0);for(let t=0;t<e.pickupType.length;t++){if(e.pickupT[t]>0)continue;let n=this.arena.pickups[t],r=e.pickupType[t];pw.set(n.x,n.y+1.15+Math.sin(this.t*2.4+t)*.16,n.z),mw.setFromAxisAngle(hw.set(0,1,0),this.t*1.5+t),fw.compose(pw,mw,rT),this.picks[r].setMatrixAt(s[r]++,fw),this.fx.glow(n.x,n.y+.02,n.z,2.6+Math.sin(this.t*3+t)*.3,m9[r])}this.picks.forEach((e,t)=>{e.count=s[t],e.instanceMatrix.needsUpdate=!0})}},rT=new U(1,1,1),iT=matchMedia(`(pointer: coarse)`).matches,aT=0xf0c592,oT=class{canvas;renderer;scene=new uo;cam=new eg(60,1,.25,900);sun=new ag(0xffd6a0,2.9);arena=new i8;arenaView;view;fx;chase;sky=new tw;sfx=new db;input;hud;menu;set;ui;session=null;stage;stagePose;paused=!1;shownResult=!1;hitstop=0;stageT=0;frame=0;elapsed=0;last=0;avg=16;slowT=0;quality=1;frozen=!1;testSeed=0;wake=null;constructor(e,t){this.canvas=e,this.ui=t,this.set=function(e){let t={name:``,def:0,level:1,retro:!0,shadow:!e,volume:.8,vibrate:!0,server:``};try{let e=JSON.parse(localStorage.getItem(sC)??`{}`);for(let n of Object.keys(t))typeof e[n]==typeof t[n]&&(t[n]=e[n])}catch{}return t.def=Math.max(0,Math.min(ib.length-1,t.def|0)),t.level=Math.max(0,Math.min(lb.length-1,t.level|0)),t}(iT);let n=new h6({canvas:e,antialias:!iT,powerPreference:`high-performance`});n.outputColorSpace=nn,n.toneMapping=4,n.toneMappingExposure=1.02,n.shadowMap.type=1,this.renderer=n,this.scene.fog=new lo(aT,70,320),this.scene.background=new K(aT);let r=this.sun.shadow;r.mapSize.set(iT?1024:2048,iT?1024:2048),r.camera.left=r.camera.bottom=-52,r.camera.right=r.camera.top=52,r.camera.near=20,r.camera.far=210,r.bias=-6e-4,r.normalBias=.05,this.scene.add(this.sun,this.sun.target,new oh(12769e3,0xa89468,2.55)),this.arenaView=new mC(this.arena),this.fx=new uw(this.arena,iT?0:2),this.fx.density=iT?.6:1,this.view=new nT(this.arena,this.arenaView,this.fx),this.scene.add(this.arenaView.group,this.view.group,this.fx.group,this.sky.group),this.chase=new aw(this.cam),matchMedia(`(prefers-reduced-motion: reduce)`).matches&&(this.chase.shakeScale=0),this.input=new aS(e),this.hud=new rS(t,this.arena),new oS(this.hud.root,this.input,()=>this.set.vibrate),this.hud.onCount=()=>this.sfx.ui(`count`),this.input.onPause=()=>this.togglePause(),this.input.onWeapon=()=>this.sfx.ui(`tap`),this.hud.root.querySelector(`.pause`).addEventListener(`click`,()=>this.togglePause()),this.stage=new gx(3,this.arena),this.stage.pickupT.fill(1),this.stagePose=this.stage.vehicles.map(()=>({p:new Z,q:new e8})),this.setStage(this.set.def),this.menu=new uC(t,this.set,{play:()=>this.startLocal(),online:(e,t)=>this.startOnline(e,t),pick:e=>this.setStage(e),changed:()=>this.applySettings(),resume:()=>this.togglePause(),quit:()=>this.toMenu(),again:()=>this.startLocal(),tap:e=>{this.sfx.unlock(),this.sfx.ui(e)},askPause:()=>this.togglePause()});for(let e of[`pointerdown`,`keydown`,`touchend`])window.addEventListener(e,()=>this.sfx.unlock(),{passive:!0});window.addEventListener(`resize`,()=>this.resize()),window.addEventListener(`pointerdown`,e=>{e.pointerType===`touch`&&this.ui.classList.add(`touching`)}),window.addEventListener(`keydown`,()=>{iT||this.ui.classList.remove(`touching`)}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(this.session&&!this.session.online&&!this.paused&&!this.shownResult&&this.togglePause(),this.sfx.suspend(!0)):this.sfx.suspend(!1)}),this.ui.classList.toggle(`touching`,iT),this.applySettings(),this.menu.show(`menu`);let i=new URLSearchParams(location.search);i.has(`room`)&&this.menu.show(`online`),i.has(`test`)&&this.installHooks()}start(){this.last=performance.now();let e=t=>{requestAnimationFrame(e);let n=Math.min(.1,Math.max(0,(t-this.last)/1e3));this.last=t,this.tick(n)};requestAnimationFrame(e)}applySettings(){this.sfx.setVolume(this.set.volume),m5.uRetro.value=+!!this.set.retro,this.canvas.classList.toggle(`retro`,this.set.retro);let e=this.set.shadow&&this.quality>.6;this.renderer.shadowMap.enabled!==e&&(this.renderer.shadowMap.enabled=e,this.sun.castShadow=e,this.scene.traverse(e=>{let t=e.material;t&&`needsUpdate`in t&&(t.needsUpdate=!0)})),this.view.blobShadows=!e,this.resize()}setStage(e){let t=this.stage;t.phase=1,t.phaseT=1e9;for(let e of t.vehicles)e.active=!1;let n=t.addPlayer(0,``,e,!1);n.shieldT=0,n.p.set(0,this.arena.terrain(0,31)+n.def.ride,31),n.grounded=4,this.stagePose[0].p.copy(n.p)}get playerName(){return this.set.name.trim()||`Kamu`}begin(e){this.session=e,this.paused=this.shownResult=!1,this.hitstop=0,this.fx.clear(),this.menu.show(null),this.input.reset(),this.input.cmd.weapon=0,this.input.enabled=!0,this.hud.root.hidden=!1,this.hud.reset(e.world,e.localId),this.chase.snap(e.world.vehicles[e.localId],e.poses[e.localId]),this.immerse()}startLocal(e=!1){this.session?.dispose();let t=this.testSeed||Date.now()&0x7fffffff;this.begin(new l5({seed:t,arena:this.arena,def:this.set.def,name:this.playerName,difficulty:this.set.level,bots:5,spectate:e}))}startOnline(e,t){this.session?.dispose(),this.session=null,this.menu.show(`wait`);let n;try{n=new WebSocket(`${location.protocol===`https:`?`wss`:`ws`}://${t}/ws`)}catch{this.menu.show(`online`),this.menu.error(`Alamat server tidak valid.`);return}let r=new f5(n,this.arena,this.set.name.trim()||`Pemain`,this.set.def,e);r.onReady=()=>{this.pendingNet===r&&(this.pendingNet=null,this.begin(r),this.hud.banner(`Room ${r.code}`,`kasih kode ini ke temanmu`,`blue`,3.5))},r.onClose=e=>{(this.pendingNet===r||this.session===r)&&(this.pendingNet=null,this.toMenu(),this.menu.show(`online`),this.menu.error(e))},this.pendingNet=r}pendingNet=null;toMenu(){this.pendingNet?.dispose(),this.pendingNet=null,this.session?.dispose(),this.session=null,this.paused=this.shownResult=!1,this.input.enabled=!1,this.hud.root.hidden=!0,this.fx.clear(),this.arenaView.sync(this.stage.propAlive,0),this.setStage(this.set.def),this.menu.show(`menu`),this.wake?.release().catch(()=>void 0),this.wake=null}togglePause(){let e=this.session;if(e&&!this.shownResult){if(this.menu.current===`settings`||this.menu.current===`help`)return this.menu.show(`pause`);this.paused=!this.paused,this.input.enabled=!this.paused,this.input.reset(),this.paused?this.menu.pause(e.online?e.code:``):this.menu.show(null)}}immerse(){iT&&!document.fullscreenElement&&document.documentElement.requestFullscreen?.({navigationUI:`hide`}).then(()=>screen.orientation.lock?.(`landscape`)).catch(()=>void 0),navigator.wakeLock?.request(`screen`).then(e=>this.wake=e).catch(()=>void 0)}resize(){let e=Math.max(1,this.canvas.clientWidth),t=Math.max(1,this.canvas.clientHeight),n=window.devicePixelRatio||1,r;r=this.set.retro?Math.min(n,(iT?380:440)/Math.min(e,t)):Math.min(n,iT?1.5:2),r*=this.quality,this.renderer.setPixelRatio(r),this.renderer.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),m5.uRes.value.set(e*r,t*r)}autoQuality(e){this.avg+=(e*1e3-this.avg)*.03,this.frozen||document.hidden||!this.session||(this.avg>27?this.slowT+=e:this.slowT=Math.max(0,this.slowT-e*.5),this.slowT>2.5&&this.quality>.56&&(this.slowT=0,this.avg=18,this.quality=Math.max(.55,this.quality-.15),this.fx.density=Math.max(.4,this.fx.density-.15),this.applySettings()))}onEvent(e,t){if(this.fx.handle(e,t.world,t.localId,this.cam.position.x,this.cam.position.z),this.view.onEvent(e),this.hud.handle(e,t.world,t.localId),this.sfx.handle(e,t.localId),e.t===X.start&&this.sfx.ui(`start`),e.t===X.kill)t.online||e.a!==t.localId&&e.b!==t.localId||(this.hitstop=.085),this.set.vibrate&&iT&&(e.a===t.localId||e.b===t.localId)&&navigator.vibrate?.(e.b===t.localId?[90,40,120]:45);else if(e.t===X.hit&&e.a===t.localId&&e.v>6&&this.set.vibrate&&iT)navigator.vibrate?.(Math.min(60,12+e.v));else if(e.t===X.respawn&&e.a===t.localId)this.chase.snap(t.world.vehicles[t.localId],t.poses[t.localId]);else if(e.t===X.end){this.shownResult=!0,this.input.enabled=!1,this.input.reset();let e=t.world.ranking()[0]?.id===t.localId;this.sfx.ui(e?`win`:`lose`),setTimeout(()=>{this.session===t&&this.shownResult&&this.menu.result(t.world,t.localId,t.online)},this.testSeed?0:1300)}}tick(e){let t=this.frozen?0:e;this.frame++,this.elapsed+=t,m5.uTime.value=this.elapsed,this.autoQuality(e);let n=this.session,r=t;if(n){let e=this.input.poll(),i=t;this.paused&&!n.online&&(i=r=0),this.hitstop>0&&(this.hitstop-=t,i*=.06),(i>0||n.online)&&n.update(i,e);for(let e of n.takeEvents())this.onEvent(e,n);if(this.session!==n)return;n.online&&this.shownResult&&n.world.phase===0&&(this.shownResult=!1,this.menu.show(null),this.input.enabled=!0,this.hud.reset(n.world,n.localId),this.chase.snap(n.world.vehicles[n.localId],n.poses[n.localId]));let a=n.world.vehicles[n.localId];r>0&&(this.chase.addTrauma(this.fx.trauma),this.fx.trauma=0,this.chase.update(a,n.poses[n.localId],this.arena,n.world.propAlive,r,this.input.lookBack&&a.alive),this.fx.ambient(n.world,n.poses,this.cam.position.x,this.cam.position.z,r)),this.sfx.listener(n.poses[n.localId].p.x,n.poses[n.localId].p.z,this.chase.yaw),this.sfx.engineTick(n.world,n.poses,n.localId,!(this.paused&&!n.online)&&!this.shownResult),this.view.update(n.world,n.poses,r),this.cam.updateMatrixWorld(),this.hud.update(n.world,n.localId,n.poses,this.cam,this.input.cmd.weapon,r,e.btn),this.follow(n.poses[n.localId].p)}else{this.input.poll(),this.stageT+=t,this.sfx.engineTick(this.stage,this.stagePose,0,!1);let e=this.stage.vehicles[0],n=this.stagePose[0];n.q.setYaw(Math.PI-.62+Math.sin(this.stageT*.32)*.5),e.p.copy(n.p),e.q.copy(n.q),e.fwdSpeed=0,this.view.update(this.stage,this.stagePose,t);let r=this.cam.aspect,i=(r<1?14:8.6)+e.def.hl*1.1,a=r<1?50:40;this.cam.fov!==a&&(this.cam.fov=a,this.cam.updateProjectionMatrix());let o=Math.sin(this.stageT*.18)*.5;this.cam.position.set(.6+o,1.5+e.def.hh*.45,31-i);let s=r<1?0:.25;this.cam.lookAt(s,e.def.ride+(r<1?-3.1:.55),31),this.follow(n.p)}this.fx.update(r),this.sky.group.position.copy(this.cam.position),this.sky.group.position.y=Math.min(this.cam.position.y,6),this.renderer.render(this.scene,this.cam),this.diag()}follow(e){let t=this.session?Math.sin(this.chase.yaw)*20:0,n=this.session?Math.cos(this.chase.yaw)*20:0,r=Math.round((e.x+t)/2)*2,i=Math.round((e.z+n)/2)*2;this.sun.target.position.set(r,0,i),this.sun.position.set(r-52,74,i+58)}diagOn=!1;diag(){if(!this.diagOn)return;let e=this.renderer.info,t=this.session,n=t?t.world.vehicles[t.localId]:this.stage.vehicles[0];window.__THREE_GAME_DIAGNOSTICS__={frame:this.frame,elapsed:this.elapsed,score:n.kills,targetScore:10,complete:t?.world.phase===2,player:{position:{x:n.p.x,y:n.p.y,z:n.p.z},speed:n.v.len()},renderer:{calls:e.render.calls,triangles:e.render.triangles,geometries:e.memory.geometries,textures:e.memory.textures},canvas:{clientWidth:this.canvas.clientWidth,clientHeight:this.canvas.clientHeight,width:this.canvas.width,height:this.canvas.height,dpr:devicePixelRatio},particles:this.fx.count,frameMs:this.avg}}installHooks(){this.diagOn=!0,window.__VIGILATE__=this;let e=(e,t=!0)=>{this.startLocal(t);let n=this.session,r=Math.round(e*60);for(let e=0;e<r;e++){n.update(1/60,this.input.cmd);let t=e>r-200;for(let e of n.takeEvents())t&&e.t!==X.end&&(this.fx.handle(e,n.world,0,n.poses[0].p.x,n.poses[0].p.z),this.view.onEvent(e),this.hud.handle(e,n.world,0));t&&(this.chase.update(n.world.vehicles[0],n.poses[0],this.arena,n.world.propAlive,1/60,!1),this.fx.ambient(n.world,n.poses,this.cam.position.x,this.cam.position.z,1/60),this.fx.update(1/60),this.arenaView.sync(n.world.propAlive,1/60))}return n};window.__THREE_GAME_TEST_HOOKS__={seed:e=>{this.testSeed=e||1},setState:t=>{if(this.testSeed||=42,t===`menu`)this.toMenu();else if(t===`active-play`)e(21);else if(t===`start`)e(1,!1);else if(t.startsWith(`play-`))e(Number(t.slice(5))||20);else if(t.startsWith(`boom-`)){let n=e(8+Number(t.slice(5))*7);for(let e=0,t=-1;e<5400&&t!==0;e++){n.update(1/60,this.input.cmd);for(let e of n.takeEvents()){this.fx.handle(e,n.world,0,n.poses[0].p.x,n.poses[0].p.z),this.view.onEvent(e),this.hud.handle(e,n.world,0);let r=Math.hypot(e.x-n.poses[0].p.x,e.z-n.poses[0].p.z),i=(e.x-n.poses[0].p.x)*Math.sin(this.chase.yaw)+(e.z-n.poses[0].p.z)*Math.cos(this.chase.yaw);t<0&&n.world.vehicles[0].alive&&(e.t===X.kill&&e.b!==0||e.t===X.explode&&e.v>4.9||e.t===X.telolet)&&r<34&&i>r*.8&&(t=7)}t>0&&t--,this.chase.update(n.world.vehicles[0],n.poses[0],this.arena,n.world.propAlive,1/60,!1),this.fx.ambient(n.world,n.poses,this.cam.position.x,this.cam.position.z,1/60),this.fx.update(1/60),this.arenaView.sync(n.world.propAlive,1/60)}}else if(t===`result`){let t=e(60);this.shownResult=!0,this.menu.result(t.world,0,!1)}else if(t===`online`||t===`help`||t===`settings`)this.toMenu(),this.menu.show(t);else if(t===`pause`)e(12),this.togglePause();else throw Error(`state tidak dikenal: ${t}`);return{state:t}},setPausedForScreenshot:e=>{this.frozen=e},setReducedMotion:e=>{this.chase.shakeScale=+!e},hideDebugUi:()=>void 0}}};(async function(){let e=document.getElementById(`boot`);try{await Promise.race([Promise.all([document.fonts.load(`40px Bungee`),document.fonts.load(`700 20px "Barlow Condensed"`)]),new Promise(e=>setTimeout(e,2500))]),c7(),new oT(document.querySelector(`#game-canvas`),document.getElementById(`ui`)).start(),e.classList.add(`gone`),setTimeout(()=>e.remove(),500)}catch(t){console.error(t),e.querySelector(`span`).textContent=`Perangkat ini belum bisa menampilkan game 3D. Coba perbarui browser, atau buka di Chrome.`}})();