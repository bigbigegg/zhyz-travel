/*! The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
var li=0,sc=1,et=2;var Ca=1;var Pa=100;var Ia=204,La=205;var $a=0,Ka=1,Ja=2,Wi=3,Qa=4,eo=5,to=6,no=7,io=0;var Da="attached",rc="detached",so=300;var Ie=1e3,Dn=1001,Xi=1002,ci=1003,ro=1004;var ao=1005;var En=1006,oo=1007;var _s=1008;var lo=1009;var Ar=1015,co=1016;var ho=1023;var ac=1028;var Nn=2300,Hn=2301,sr=2302,Na=2400,Ha=2401,Ua=2402,oc=2500;var uo=0,Ms=1,Mi=2;var fo=0;var po="",ge="srgb",pt="srgb-linear",za="linear",rr="srgb";var Ln=7680;var Ba=519;var ar=35044;var Mn=2e3,or=2001;var vn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yl=1234567,Oi=Math.PI/180,hi=180/Math.PI;function wt(){let o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[o&255]+Je[o>>8&255]+Je[o>>16&255]+Je[o>>24&255]+"-"+Je[e&255]+Je[e>>8&255]+"-"+Je[e>>16&15|64]+Je[e>>24&255]+"-"+Je[t&63|128]+Je[t>>8&255]+"-"+Je[t>>16&255]+Je[t>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function Re(o,e,t){return Math.max(e,Math.min(t,o))}function mo(o,e){return(o%e+e)%e}function c0(o,e,t,n,i){return n+(o-e)*(i-n)/(t-e)}function h0(o,e,t){return o!==e?(t-o)/(e-o):0}function ki(o,e,t){return(1-t)*o+t*e}function u0(o,e,t,n){return ki(o,e,1-Math.exp(-t*n))}function d0(o,e=1){return e-Math.abs(mo(o,e*2)-e)}function f0(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*(3-2*o))}function p0(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*o*(o*(o*6-15)+10))}function m0(o,e){return o+Math.floor(Math.random()*(e-o+1))}function g0(o,e){return o+Math.random()*(e-o)}function y0(o){return o*(.5-Math.random())}function x0(o){o!==void 0&&(yl=o);let e=yl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _0(o){return o*Oi}function M0(o){return o*hi}function E0(o){return(o&o-1)===0&&o!==0}function v0(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function S0(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function w0(o,e,t,n,i){let s=Math.cos,r=Math.sin,a=s(t/2),c=r(t/2),l=s((e+n)/2),h=r((e+n)/2),u=s((e-n)/2),d=r((e-n)/2),f=s((n-e)/2),p=r((n-e)/2);switch(i){case"XYX":o.set(a*h,c*u,c*d,a*l);break;case"YZY":o.set(c*d,a*h,c*u,a*l);break;case"ZXZ":o.set(c*u,c*d,a*h,a*l);break;case"XZX":o.set(a*h,c*p,c*f,a*l);break;case"YXY":o.set(c*f,a*h,c*p,a*l);break;case"ZYZ":o.set(c*p,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Nt(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Ue(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}var Ae={DEG2RAD:Oi,RAD2DEG:hi,generateUUID:wt,clamp:Re,euclideanModulo:mo,mapLinear:c0,inverseLerp:h0,lerp:ki,damp:u0,pingpong:d0,smoothstep:f0,smootherstep:p0,randInt:m0,randFloat:g0,randFloatSpread:y0,seededRandom:x0,degToRad:_0,radToDeg:M0,isPowerOfTwo:E0,ceilPowerOfTwo:v0,floorPowerOfTwo:S0,setQuaternionFromProperEuler:w0,normalize:Ue,denormalize:Nt},G=class o{constructor(e=0,t=0){o.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Re(this.x,e.x,t.x),this.y=Re(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Re(this.x,e,t),this.y=Re(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Re(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=s[r+0],f=s[r+1],p=s[r+2],m=s[r+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;return}if(u!==m||c!==d||l!==f||h!==p){let g=1-a,x=c*d+l*f+h*p+u*m,M=x>=0?1:-1,_=1-x*x;if(_>Number.EPSILON){let E=Math.sqrt(_),v=Math.atan2(E,x*M);g=Math.sin(g*v)/E,a=Math.sin(a*v)/E}let y=a*M;if(c=c*g+d*y,l=l*g+f*y,h=h*g+p*y,u=u*g+m*y,g===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[r],d=s[r+1],f=s[r+2],p=s[r+3];return e[t]=a*p+h*u+c*f-l*d,e[t+1]=c*p+h*d+l*u-a*f,e[t+2]=l*p+h*f+a*d-c*u,e[t+3]=h*p-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,r=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(s/2),d=c(n/2),f=c(i/2),p=c(s/2);switch(r){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(r-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-l)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(r-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Re(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,r=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+r*a+i*l-s*c,this._y=i*h+r*c+s*a-n*l,this._z=s*h+r*l+n*c-i*a,this._w=r*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*r+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class o{constructor(e=0,t=0,n=0){o.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,r=e.y,a=e.z,c=e.w,l=2*(r*i-a*n),h=2*(a*t-s*i),u=2*(s*n-r*t);return this.x=t+c*l+r*u-a*h,this.y=n+c*h+a*l-s*u,this.z=i+c*u+s*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Re(this.x,e.x,t.x),this.y=Re(this.y,e.y,t.y),this.z=Re(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Re(this.x,e,t),this.y=Re(this.y,e,t),this.z=Re(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,r=t.x,a=t.y,c=t.z;return this.x=i*c-s*a,this.y=s*r-n*c,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qr.copy(this).projectOnVector(e),this.sub(Qr)}reflect(e){return this.sub(Qr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Re(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qr=new A,xl=new Tt,Te=class o{constructor(e,t,n,i,s,r,a,c,l){o.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,a,c,l)}set(e,t,n,i,s,r,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=i[0],g=i[3],x=i[6],M=i[1],_=i[4],y=i[7],E=i[2],v=i[5],S=i[8];return s[0]=r*m+a*M+c*E,s[3]=r*g+a*_+c*v,s[6]=r*x+a*y+c*S,s[1]=l*m+h*M+u*E,s[4]=l*g+h*_+u*v,s[7]=l*x+h*y+u*S,s[2]=d*m+f*M+p*E,s[5]=d*g+f*_+p*v,s[8]=d*x+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*a*l-n*s*h+n*a*c+i*s*l-i*r*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*r-a*l,d=a*c-h*s,f=l*s-r*c,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(i*l-h*n)*m,e[2]=(a*n-i*r)*m,e[3]=d*m,e[4]=(h*t-i*c)*m,e[5]=(i*s-a*t)*m,e[6]=f*m,e[7]=(n*c-l*t)*m,e[8]=(r*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*r+l*a)+r+e,-i*l,i*c,-i*(-l*r+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ea.makeScale(e,t)),this}rotate(e){return this.premultiply(ea.makeRotation(-e)),this}translate(e,t){return this.premultiply(ea.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ea=new Te;function lc(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function lr(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}var _l={};function Fa(o){o in _l||(_l[o]=!0,console.warn(o))}var Ml=new Te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),El=new Te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T0(){let o={enabled:!0,workingColorSpace:pt,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===rr&&(i.r=tn(i.r),i.g=tn(i.g),i.b=tn(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===rr&&(i.r=oi(i.r),i.g=oi(i.g),i.b=oi(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===po?za:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Fa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Fa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[pt]:{primaries:e,whitePoint:n,transfer:za,toXYZ:Ml,fromXYZ:El,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ge},outputColorSpaceConfig:{drawingBufferColorSpace:ge}},[ge]:{primaries:e,whitePoint:n,transfer:rr,toXYZ:Ml,fromXYZ:El,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ge}}}),o}var st=T0();function tn(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function oi(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}var jn,cr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{jn===void 0&&(jn=lr("canvas")),jn.width=e.width,jn.height=e.height;let i=jn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=jn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=tn(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(tn(t[n]/255)*255):t[n]=tn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},b0=0,Yi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=wt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(ta(i[r].image)):s.push(ta(i[r]))}else s=ta(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function ta(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?cr.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var R0=0,na=new A,mt=class o extends vn{constructor(e=o.DEFAULT_IMAGE,t=o.DEFAULT_MAPPING,n=Dn,i=Dn,s=En,r=_s,a=ho,c=lo,l=o.DEFAULT_ANISOTROPY,h=po){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=wt(),this.name="",this.source=new Yi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(na).x}get height(){return this.source.getSize(na).y}get depth(){return this.source.getSize(na).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==so)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ie:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case Xi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ie:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case Xi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mt.DEFAULT_IMAGE=null;mt.DEFAULT_MAPPING=so;mt.DEFAULT_ANISOTROPY=1;var Ve=class o{constructor(e=0,t=0,n=0,i=1){o.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],m=c[2],g=c[6],x=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+m)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(f+1)/2,E=(x+1)/2,v=(h+d)/4,S=(u+m)/4,T=(p+g)/4;return _>y&&_>E?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=v/n,s=S/n):y>E?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=v/i,s=T/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=S/s,i=T/s),this.set(n,i,s,t),this}let M=Math.sqrt((g-p)*(g-p)+(u-m)*(u-m)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(u-m)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Re(this.x,e.x,t.x),this.y=Re(this.y,e.y,t.y),this.z=Re(this.z,e.z,t.z),this.w=Re(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Re(this.x,e,t),this.y=Re(this.y,e,t),this.z=Re(this.z,e,t),this.w=Re(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hr=class extends vn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ve(0,0,e,t),this.scissorTest=!1,this.viewport=new Ve(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new mt(i);this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Yi(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qi=class extends hr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}};var gt=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,Pt):Pt.fromBufferAttribute(s,r),Pt.applyMatrix4(e.matrixWorld),this.expandByPoint(Pt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ps.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ps.copy(n.boundingBox)),Ps.applyMatrix4(e.matrixWorld),this.union(Ps)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pt),Pt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ii),Is.subVectors(this.max,Ii),$n.subVectors(e.a,Ii),Kn.subVectors(e.b,Ii),Jn.subVectors(e.c,Ii),fn.subVectors(Kn,$n),pn.subVectors(Jn,Kn),An.subVectors($n,Jn);let t=[0,-fn.z,fn.y,0,-pn.z,pn.y,0,-An.z,An.y,fn.z,0,-fn.x,pn.z,0,-pn.x,An.z,0,-An.x,-fn.y,fn.x,0,-pn.y,pn.x,0,-An.y,An.x,0];return!ia(t,$n,Kn,Jn,Is)||(t=[1,0,0,0,1,0,0,0,1],!ia(t,$n,Kn,Jn,Is))?!1:(Ls.crossVectors(fn,pn),t=[Ls.x,Ls.y,Ls.z],ia(t,$n,Kn,Jn,Is))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},jt=[new A,new A,new A,new A,new A,new A,new A,new A],Pt=new A,Ps=new gt,$n=new A,Kn=new A,Jn=new A,fn=new A,pn=new A,An=new A,Ii=new A,Is=new A,Ls=new A,Cn=new A;function ia(o,e,t,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){Cn.fromArray(o,s);let a=i.x*Math.abs(Cn.x)+i.y*Math.abs(Cn.y)+i.z*Math.abs(Cn.z),c=e.dot(Cn),l=t.dot(Cn),h=n.dot(Cn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var A0=new gt,Li=new A,sa=new A,lt=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):A0.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Li.subVectors(e,this.center);let t=Li.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Li,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Li.copy(e.center).add(sa)),this.expandByPoint(Li.copy(e.center).sub(sa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$t=new A,ra=new A,Ds=new A,mn=new A,aa=new A,Ns=new A,oa=new A,Un=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$t)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$t.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($t.copy(this.origin).addScaledVector(this.direction,t),$t.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ra.copy(e).add(t).multiplyScalar(.5),Ds.copy(t).sub(e).normalize(),mn.copy(this.origin).sub(ra);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Ds),a=mn.dot(this.direction),c=-mn.dot(Ds),l=mn.lengthSq(),h=Math.abs(1-r*r),u,d,f,p;if(h>0)if(u=r*c-a,d=r*a-c,p=s*h,u>=0)if(d>=-p)if(d<=p){let m=1/h;u*=m,d*=m,f=u*(u+r*d+2*a)+d*(r*u+d+2*c)+l}else d=s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-r*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(r*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=r>0?-s:s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ra).addScaledVector(Ds,d),f}intersectSphere(e,t){$t.subVectors(e.center,this.origin);let n=$t.dot(this.direction),i=$t.dot($t)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,r,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,$t)!==null}intersectTriangle(e,t,n,i,s){aa.subVectors(t,e),Ns.subVectors(n,e),oa.crossVectors(aa,Ns);let r=this.direction.dot(oa),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;mn.subVectors(this.origin,e);let c=a*this.direction.dot(Ns.crossVectors(mn,Ns));if(c<0)return null;let l=a*this.direction.dot(aa.cross(mn));if(l<0||c+l>r)return null;let h=-a*mn.dot(oa);return h<0?null:this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class o{constructor(e,t,n,i,s,r,a,c,l,h,u,d,f,p,m,g){o.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,a,c,l,h,u,d,f,p,m,g)}set(e,t,n,i,s,r,a,c,l,h,u,d,f,p,m,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=s,x[5]=r,x[9]=a,x[13]=c,x[2]=l,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=p,x[11]=m,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new o().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Qn.setFromMatrixColumn(e,0).length(),s=1/Qn.setFromMatrixColumn(e,1).length(),r=1/Qn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=r*h,f=r*u,p=a*h,m=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+p*l,t[5]=d-m*l,t[9]=-a*c,t[2]=m-d*l,t[6]=p+f*l,t[10]=r*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,p=l*h,m=l*u;t[0]=d+m*a,t[4]=p*a-f,t[8]=r*l,t[1]=r*u,t[5]=r*h,t[9]=-a,t[2]=f*a-p,t[6]=m+d*a,t[10]=r*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,p=l*h,m=l*u;t[0]=d-m*a,t[4]=-r*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=r*h,t[9]=m-d*a,t[2]=-r*l,t[6]=a,t[10]=r*c}else if(e.order==="ZYX"){let d=r*h,f=r*u,p=a*h,m=a*u;t[0]=c*h,t[4]=p*l-f,t[8]=d*l+m,t[1]=c*u,t[5]=m*l+d,t[9]=f*l-p,t[2]=-l,t[6]=a*c,t[10]=r*c}else if(e.order==="YZX"){let d=r*c,f=r*l,p=a*c,m=a*l;t[0]=c*h,t[4]=m-d*u,t[8]=p*u+f,t[1]=u,t[5]=r*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+p,t[10]=d-m*u}else if(e.order==="XZY"){let d=r*c,f=r*l,p=a*c,m=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+m,t[5]=r*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=m*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(C0,e,P0)}lookAt(e,t,n){let i=this.elements;return dt.subVectors(e,t),dt.lengthSq()===0&&(dt.z=1),dt.normalize(),gn.crossVectors(n,dt),gn.lengthSq()===0&&(Math.abs(n.z)===1?dt.x+=1e-4:dt.z+=1e-4,dt.normalize(),gn.crossVectors(n,dt)),gn.normalize(),Hs.crossVectors(dt,gn),i[0]=gn.x,i[4]=Hs.x,i[8]=dt.x,i[1]=gn.y,i[5]=Hs.y,i[9]=dt.y,i[2]=gn.z,i[6]=Hs.z,i[10]=dt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],g=n[10],x=n[14],M=n[3],_=n[7],y=n[11],E=n[15],v=i[0],S=i[4],T=i[8],w=i[12],R=i[1],I=i[5],N=i[9],F=i[13],U=i[2],Z=i[6],V=i[10],K=i[14],se=i[3],Q=i[7],ae=i[11],re=i[15];return s[0]=r*v+a*R+c*U+l*se,s[4]=r*S+a*I+c*Z+l*Q,s[8]=r*T+a*N+c*V+l*ae,s[12]=r*w+a*F+c*K+l*re,s[1]=h*v+u*R+d*U+f*se,s[5]=h*S+u*I+d*Z+f*Q,s[9]=h*T+u*N+d*V+f*ae,s[13]=h*w+u*F+d*K+f*re,s[2]=p*v+m*R+g*U+x*se,s[6]=p*S+m*I+g*Z+x*Q,s[10]=p*T+m*N+g*V+x*ae,s[14]=p*w+m*F+g*K+x*re,s[3]=M*v+_*R+y*U+E*se,s[7]=M*S+_*I+y*Z+E*Q,s[11]=M*T+_*N+y*V+E*ae,s[15]=M*w+_*F+y*K+E*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],g=e[11],x=e[15];return p*(+s*c*u-i*l*u-s*a*d+n*l*d+i*a*f-n*c*f)+m*(+t*c*f-t*l*d+s*r*d-i*r*f+i*l*h-s*c*h)+g*(+t*l*u-t*a*f-s*r*u+n*r*f+s*a*h-n*l*h)+x*(-i*a*h-t*c*u+t*a*d+i*r*u-n*r*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],g=e[14],x=e[15],M=u*g*l-m*d*l+m*c*f-a*g*f-u*c*x+a*d*x,_=p*d*l-h*g*l-p*c*f+r*g*f+h*c*x-r*d*x,y=h*m*l-p*u*l+p*a*f-r*m*f-h*a*x+r*u*x,E=p*u*c-h*m*c-p*a*d+r*m*d+h*a*g-r*u*g,v=t*M+n*_+i*y+s*E;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/v;return e[0]=M*S,e[1]=(m*d*s-u*g*s-m*i*f+n*g*f+u*i*x-n*d*x)*S,e[2]=(a*g*s-m*c*s+m*i*l-n*g*l-a*i*x+n*c*x)*S,e[3]=(u*c*s-a*d*s-u*i*l+n*d*l+a*i*f-n*c*f)*S,e[4]=_*S,e[5]=(h*g*s-p*d*s+p*i*f-t*g*f-h*i*x+t*d*x)*S,e[6]=(p*c*s-r*g*s-p*i*l+t*g*l+r*i*x-t*c*x)*S,e[7]=(r*d*s-h*c*s+h*i*l-t*d*l-r*i*f+t*c*f)*S,e[8]=y*S,e[9]=(p*u*s-h*m*s-p*n*f+t*m*f+h*n*x-t*u*x)*S,e[10]=(r*m*s-p*a*s+p*n*l-t*m*l-r*n*x+t*a*x)*S,e[11]=(h*a*s-r*u*s-h*n*l+t*u*l+r*n*f-t*a*f)*S,e[12]=E*S,e[13]=(h*m*i-p*u*i+p*n*d-t*m*d-h*n*g+t*u*g)*S,e[14]=(p*a*i-r*m*i-p*n*c+t*m*c+r*n*g-t*a*g)*S,e[15]=(r*u*i-h*a*i+h*n*c-t*u*c-r*n*d+t*a*d)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,r=e.x,a=e.y,c=e.z,l=s*r,h=s*a;return this.set(l*r+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*r,0,l*c-i*a,h*c+i*r,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,r=t._y,a=t._z,c=t._w,l=s+s,h=r+r,u=a+a,d=s*l,f=s*h,p=s*u,m=r*h,g=r*u,x=a*u,M=c*l,_=c*h,y=c*u,E=n.x,v=n.y,S=n.z;return i[0]=(1-(m+x))*E,i[1]=(f+y)*E,i[2]=(p-_)*E,i[3]=0,i[4]=(f-y)*v,i[5]=(1-(d+x))*v,i[6]=(g+M)*v,i[7]=0,i[8]=(p+_)*S,i[9]=(g-M)*S,i[10]=(1-(d+m))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Qn.set(i[0],i[1],i[2]).length(),r=Qn.set(i[4],i[5],i[6]).length(),a=Qn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],It.copy(this);let l=1/s,h=1/r,u=1/a;return It.elements[0]*=l,It.elements[1]*=l,It.elements[2]*=l,It.elements[4]*=h,It.elements[5]*=h,It.elements[6]*=h,It.elements[8]*=u,It.elements[9]*=u,It.elements[10]*=u,t.setFromRotationMatrix(It),n.x=s,n.y=r,n.z=a,this}makePerspective(e,t,n,i,s,r,a=Mn,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),p,m;if(c)p=s/(r-s),m=r*s/(r-s);else if(a===Mn)p=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(a===or)p=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=Mn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),p,m;if(c)p=1/(r-s),m=r/(r-s);else if(a===Mn)p=-2/(r-s),m=-(r+s)/(r-s);else if(a===or)p=-1/(r-s),m=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Qn=new A,It=new Ee,C0=new A(0,0,0),P0=new A(1,1,1),gn=new A,Hs=new A,dt=new A,vl=new Ee,Sl=new Tt,Sn=class o{constructor(e=0,t=0,n=0,i=o.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Re(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sl.setFromEuler(this),this.setFromQuaternion(Sl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},I0=0,wl=new A,ei=new Tt,Kt=new Ee,Us=new A,Di=new A,L0=new A,D0=new Tt,Tl=new A(1,0,0),bl=new A(0,1,0),Rl=new A(0,0,1),Al={type:"added"},N0={type:"removed"},ti={type:"childadded",child:null},la={type:"childremoved",child:null},Oe=class o extends vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=wt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=o.DEFAULT_UP.clone();let e=new A,t=new Sn,n=new Tt,i=new A(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Te}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=o.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=o.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ei.setFromAxisAngle(e,t),this.quaternion.multiply(ei),this}rotateOnWorldAxis(e,t){return ei.setFromAxisAngle(e,t),this.quaternion.premultiply(ei),this}rotateX(e){return this.rotateOnAxis(Tl,e)}rotateY(e){return this.rotateOnAxis(bl,e)}rotateZ(e){return this.rotateOnAxis(Rl,e)}translateOnAxis(e,t){return wl.copy(e).applyQuaternion(this.quaternion),this.position.add(wl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tl,e)}translateY(e){return this.translateOnAxis(bl,e)}translateZ(e){return this.translateOnAxis(Rl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Us.copy(e):Us.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Di.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kt.lookAt(Di,Us,this.up):Kt.lookAt(Us,Di,this.up),this.quaternion.setFromRotationMatrix(Kt),i&&(Kt.extractRotation(i.matrixWorld),ei.setFromRotationMatrix(Kt),this.quaternion.premultiply(ei.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Al),ti.child=e,this.dispatchEvent(ti),ti.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(N0),la.child=e,this.dispatchEvent(la),la.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Al),ti.child=e,this.dispatchEvent(ti),ti.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Di,e,L0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Di,D0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(e.animations,c))}}if(t){let a=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),f=r(e.animations),p=r(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Oe.DEFAULT_UP=new A(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Lt=new A,Jt=new A,ca=new A,Qt=new A,ni=new A,ii=new A,Cl=new A,ha=new A,ua=new A,da=new A,fa=new Ve,pa=new Ve,ma=new Ve,_n=class o{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Lt.subVectors(e,t),i.cross(Lt);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Lt.subVectors(i,t),Jt.subVectors(n,t),ca.subVectors(e,t);let r=Lt.dot(Lt),a=Lt.dot(Jt),c=Lt.dot(ca),l=Jt.dot(Jt),h=Jt.dot(ca),u=r*l-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,p=(r*h-a*c)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Qt)===null?!1:Qt.x>=0&&Qt.y>=0&&Qt.x+Qt.y<=1}static getInterpolation(e,t,n,i,s,r,a,c){return this.getBarycoord(e,t,n,i,Qt)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Qt.x),c.addScaledVector(r,Qt.y),c.addScaledVector(a,Qt.z),c)}static getInterpolatedAttribute(e,t,n,i,s,r){return fa.setScalar(0),pa.setScalar(0),ma.setScalar(0),fa.fromBufferAttribute(e,t),pa.fromBufferAttribute(e,n),ma.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(fa,s.x),r.addScaledVector(pa,s.y),r.addScaledVector(ma,s.z),r}static isFrontFacing(e,t,n,i){return Lt.subVectors(n,t),Jt.subVectors(e,t),Lt.cross(Jt).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Lt.subVectors(this.c,this.b),Jt.subVectors(this.a,this.b),Lt.cross(Jt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return o.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return o.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return o.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return o.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return o.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;ni.subVectors(i,n),ii.subVectors(s,n),ha.subVectors(e,n);let c=ni.dot(ha),l=ii.dot(ha);if(c<=0&&l<=0)return t.copy(n);ua.subVectors(e,i);let h=ni.dot(ua),u=ii.dot(ua);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return r=c/(c-h),t.copy(n).addScaledVector(ni,r);da.subVectors(e,s);let f=ni.dot(da),p=ii.dot(da);if(p>=0&&f<=p)return t.copy(s);let m=f*l-c*p;if(m<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(ii,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Cl.subVectors(s,i),a=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(Cl,a);let x=1/(g+m+d);return r=m*x,a=d*x,t.copy(n).addScaledVector(ni,r).addScaledVector(ii,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yn={h:0,s:0,l:0},zs={h:0,s:0,l:0};function ga(o,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?o+(e-o)*6*t:t<1/2?e:t<2/3?o+(e-o)*6*(2/3-t):o}var ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ge){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=st.workingColorSpace){if(e=mo(e,1),t=Re(t,0,1),n=Re(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=ga(r,s,e+1/3),this.g=ga(r,s,e),this.b=ga(r,s,e-1/3)}return st.colorSpaceToWorking(this,i),this}setStyle(e,t=ge){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ge){let n=cc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tn(e.r),this.g=tn(e.g),this.b=tn(e.b),this}copyLinearToSRGB(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ge){return st.workingToColorSpace(Qe.copy(this),e),Math.round(Re(Qe.r*255,0,255))*65536+Math.round(Re(Qe.g*255,0,255))*256+Math.round(Re(Qe.b*255,0,255))}getHexString(e=ge){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Qe.copy(this),t);let n=Qe.r,i=Qe.g,s=Qe.b,r=Math.max(n,i,s),a=Math.min(n,i,s),c,l,h=(a+r)/2;if(a===r)c=0,l=0;else{let u=r-a;switch(l=h<=.5?u/(r+a):u/(2-r-a),r){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Qe.copy(this),t),e.r=Qe.r,e.g=Qe.g,e.b=Qe.b,e}getStyle(e=ge){st.workingToColorSpace(Qe.copy(this),e);let t=Qe.r,n=Qe.g,i=Qe.b;return e!==ge?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(yn),this.setHSL(yn.h+e,yn.s+t,yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yn),e.getHSL(zs);let n=ki(yn.h,zs.h,t),i=ki(yn.s,zs.s,t),s=ki(yn.l,zs.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new ce;ce.NAMES=cc;var H0=0,yt=class extends vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=wt(),this.name="",this.type="Material",this.blending=Ca,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ia,this.blendDst=La,this.blendEquation=Pa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ba,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ln,this.stencilZFail=Ln,this.stencilZPass=Ln,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ca&&(n.blending=this.blending),this.side!==li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ia&&(n.blendSrc=this.blendSrc),this.blendDst!==La&&(n.blendDst=this.blendDst),this.blendEquation!==Pa&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ba&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ln&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ln&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ln&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let a in s){let c=s[a];delete c.metadata,r.push(c)}return r}if(t){let s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ze=class extends yt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ye=new A,Bs=new G,U0=0,Be=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ar,this.updateRanges=[],this.gpuType=Ar,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Bs.fromBufferAttribute(this,t),Bs.applyMatrix3(e),this.setXY(t,Bs.x,Bs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ye.fromBufferAttribute(this,t),Ye.applyMatrix3(e),this.setXYZ(t,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ye.fromBufferAttribute(this,t),Ye.applyMatrix4(e),this.setXYZ(t,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ye.fromBufferAttribute(this,t),Ye.applyNormalMatrix(e),this.setXYZ(t,Ye.x,Ye.y,Ye.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ye.fromBufferAttribute(this,t),Ye.transformDirection(e),this.setXYZ(t,Ye.x,Ye.y,Ye.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Nt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ue(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Nt(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ue(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Nt(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ue(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Nt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ue(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Nt(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ue(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ue(t,this.array),n=Ue(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ue(t,this.array),n=Ue(n,this.array),i=Ue(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Ue(t,this.array),n=Ue(n,this.array),i=Ue(i,this.array),s=Ue(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ar&&(e.usage=this.usage),e}};var dr=class extends Be{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var fr=class extends Be{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ve=class extends Be{constructor(e,t,n){super(new Float32Array(e),t,n)}},z0=0,St=new Ee,ya=new Oe,si=new A,ft=new gt,Ni=new gt,qe=new A,Fe=class o extends vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=wt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lc(e)?fr:dr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Te().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return St.makeRotationFromQuaternion(e),this.applyMatrix4(St),this}rotateX(e){return St.makeRotationX(e),this.applyMatrix4(St),this}rotateY(e){return St.makeRotationY(e),this.applyMatrix4(St),this}rotateZ(e){return St.makeRotationZ(e),this.applyMatrix4(St),this}translate(e,t,n){return St.makeTranslation(e,t,n),this.applyMatrix4(St),this}scale(e,t,n){return St.makeScale(e,t,n),this.applyMatrix4(St),this}lookAt(e){return ya.lookAt(e),ya.updateMatrix(),this.applyMatrix4(ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(si).negate(),this.translate(si.x,si.y,si.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ve(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];ft.setFromBufferAttribute(s),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,ft.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,ft.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(ft.min),this.boundingBox.expandByPoint(ft.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let n=this.boundingSphere.center;if(ft.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];Ni.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(ft.min,Ni.min),ft.expandByPoint(qe),qe.addVectors(ft.max,Ni.max),ft.expandByPoint(qe)):(ft.expandByPoint(Ni.min),ft.expandByPoint(Ni.max))}ft.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)qe.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(qe));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)qe.fromBufferAttribute(a,l),c&&(si.fromBufferAttribute(e,l),qe.add(si)),i=Math.max(i,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new A,c[T]=new A;let l=new A,h=new A,u=new A,d=new G,f=new G,p=new G,m=new A,g=new A;function x(T,w,R){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,R),d.fromBufferAttribute(s,T),f.fromBufferAttribute(s,w),p.fromBufferAttribute(s,R),h.sub(l),u.sub(l),f.sub(d),p.sub(d);let I=1/(f.x*p.y-p.x*f.y);isFinite(I)&&(m.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(I),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(I),a[T].add(m),a[w].add(m),a[R].add(m),c[T].add(g),c[w].add(g),c[R].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let T=0,w=M.length;T<w;++T){let R=M[T],I=R.start,N=R.count;for(let F=I,U=I+N;F<U;F+=3)x(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let _=new A,y=new A,E=new A,v=new A;function S(T){E.fromBufferAttribute(i,T),v.copy(E);let w=a[T];_.copy(w),_.sub(E.multiplyScalar(E.dot(w))).normalize(),y.crossVectors(v,w);let I=y.dot(c[T])<0?-1:1;r.setXYZW(T,_.x,_.y,_.z,I)}for(let T=0,w=M.length;T<w;++T){let R=M[T],I=R.start,N=R.count;for(let F=I,U=I+N;F<U;F+=3)S(e.getX(F+0)),S(e.getX(F+1)),S(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new A,s=new A,r=new A,a=new A,c=new A,l=new A,h=new A,u=new A;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),m=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qe.fromBufferAttribute(e,t),qe.normalize(),e.setXYZ(t,qe.x,qe.y,qe.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?f=c[m]*a.data.stride+a.offset:f=c[m]*h;for(let x=0;x<h;x++)d[p++]=l[f++]}return new Be(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new o,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,c=r.length;a<c;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pl=new Ee,Pn=new Un,Fs=new lt,Il=new A,Os=new A,ks=new A,Gs=new A,xa=new A,Vs=new A,Ll=new A,Ws=new A,C=class extends Oe{constructor(e=new Fe,t=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){Vs.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(xa.fromBufferAttribute(u,e),r?Vs.addScaledVector(xa,h):Vs.addScaledVector(xa.sub(t),h))}t.add(Vs)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fs.copy(n.boundingSphere),Fs.applyMatrix4(s),Pn.copy(e.ray).recast(e.near),!(Fs.containsPoint(Pn.origin)===!1&&(Pn.intersectSphere(Fs,Il)===null||Pn.origin.distanceToSquared(Il)>(e.far-e.near)**2))&&(Pl.copy(s).invert(),Pn.copy(e.ray).applyMatrix4(Pl),!(n.boundingBox!==null&&Pn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Pn)))}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,m=d.length;p<m;p++){let g=d[p],x=r[g.materialIndex],M=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,E=_;y<E;y+=3){let v=a.getX(y),S=a.getX(y+1),T=a.getX(y+2);i=Xs(this,x,e,n,l,h,u,v,S,T),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let g=p,x=m;g<x;g+=3){let M=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);i=Xs(this,r,e,n,l,h,u,M,_,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,m=d.length;p<m;p++){let g=d[p],x=r[g.materialIndex],M=Math.max(g.start,f.start),_=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,E=_;y<E;y+=3){let v=y,S=y+1,T=y+2;i=Xs(this,x,e,n,l,h,u,v,S,T),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(c.count,f.start+f.count);for(let g=p,x=m;g<x;g+=3){let M=g,_=g+1,y=g+2;i=Xs(this,r,e,n,l,h,u,M,_,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function B0(o,e,t,n,i,s,r,a){let c;if(e.side===sc?c=n.intersectTriangle(r,s,i,!0,a):c=n.intersectTriangle(i,s,r,e.side===li,a),c===null)return null;Ws.copy(a),Ws.applyMatrix4(o.matrixWorld);let l=t.ray.origin.distanceTo(Ws);return l<t.near||l>t.far?null:{distance:l,point:Ws.clone(),object:o}}function Xs(o,e,t,n,i,s,r,a,c,l){o.getVertexPosition(a,Os),o.getVertexPosition(c,ks),o.getVertexPosition(l,Gs);let h=B0(o,e,t,n,Os,ks,Gs,Ll);if(h){let u=new A;_n.getBarycoord(Ll,Os,ks,Gs,u),i&&(h.uv=_n.getInterpolatedAttribute(i,a,c,l,u,new G)),s&&(h.uv1=_n.getInterpolatedAttribute(s,a,c,l,u,new G)),r&&(h.normal=_n.getInterpolatedAttribute(r,a,c,l,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new A,materialIndex:0};_n.getNormal(Os,ks,Gs,d.normal),h.face=d,h.barycoord=u}return h}var ne=class o extends Fe{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,r,s,0),p("z","y","x",1,-1,n,t,-e,r,s,1),p("x","z","y",1,1,e,n,t,i,r,2),p("x","z","y",1,-1,e,n,-t,i,r,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2));function p(m,g,x,M,_,y,E,v,S,T,w){let R=y/S,I=E/T,N=y/2,F=E/2,U=v/2,Z=S+1,V=T+1,K=0,se=0,Q=new A;for(let ae=0;ae<V;ae++){let re=ae*I-F;for(let fe=0;fe<Z;fe++){let $=fe*R-N;Q[m]=$*M,Q[g]=re*_,Q[x]=U,l.push(Q.x,Q.y,Q.z),Q[m]=0,Q[g]=0,Q[x]=v>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(fe/S),u.push(1-ae/T),K+=1}}for(let ae=0;ae<T;ae++)for(let re=0;re<S;re++){let fe=d+re+Z*ae,$=d+re+Z*(ae+1),ue=d+(re+1)+Z*(ae+1),ye=d+(re+1)+Z*ae;c.push(fe,$,ye),c.push($,ue,ye),se+=6}a.addGroup(f,se,w),f+=se,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Cr(o){let e={};for(let t in o){e[t]={};for(let n in o[t]){let i=o[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function tt(o){let e={};for(let t=0;t<o.length;t++){let n=Cr(o[t]);for(let i in n)e[i]=n[i]}return e}function F0(o){let e=[];for(let t=0;t<o.length;t++)e.push(o[t].clone());return e}var go={clone:Cr,merge:tt},O0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zi=class extends yt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=O0,this.fragmentShader=k0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cr(e.uniforms),this.uniformsGroups=F0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ji=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xn=new A,Dl=new G,Nl=new G,Ht=class extends ji{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Oi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hi*2*Math.atan(Math.tan(Oi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xn.x,xn.y).multiplyScalar(-e/xn.z),xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xn.x,xn.y).multiplyScalar(-e/xn.z)}getViewSize(e,t){return this.getViewBounds(e,Dl,Nl),t.subVectors(Nl,Dl)}setViewOffset(e,t,n,i,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Oi*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,l=r.fullHeight;s+=r.offsetX*i/c,t-=r.offsetY*n/l,i*=r.width/c,n*=r.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var oe=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ui=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ar,this.updateRanges=[],this.version=0,this.uuid=wt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},it=new A,di=class o{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)it.fromBufferAttribute(this,t),it.applyMatrix4(e),this.setXYZ(t,it.x,it.y,it.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)it.fromBufferAttribute(this,t),it.applyNormalMatrix(e),this.setXYZ(t,it.x,it.y,it.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)it.fromBufferAttribute(this,t),it.transformDirection(e),this.setXYZ(t,it.x,it.y,it.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Nt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ue(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ue(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ue(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ue(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ue(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Nt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Nt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Nt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Nt(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ue(t,this.array),n=Ue(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ue(t,this.array),n=Ue(n,this.array),i=Ue(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ue(t,this.array),n=Ue(n,this.array),i=Ue(i,this.array),s=Ue(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Be(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new o(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Ys=new A,Hl=new A,Ut=class extends Oe{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let s=t[n];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,s;for(s=0;s<i.length&&!(t<i[s].distance);s++);return i.splice(s,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let s=t[n].distance;if(t[n].object.visible&&(s-=s*t[n].hysteresis),e<s)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Ys.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(Ys);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Ys.setFromMatrixPosition(e.matrixWorld),Hl.setFromMatrixPosition(this.matrixWorld);let n=Ys.distanceTo(Hl)/e.zoom;t[0].object.visible=!0;let i,s;for(i=1,s=t.length;i<s;i++){let r=t[i].distance;if(t[i].object.visible&&(r-=r*t[i].hysteresis),n>=r)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<s;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let i=0,s=n.length;i<s;i++){let r=n[i];t.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return t}},Ul=new A,zl=new Ve,Bl=new Ve,G0=new A,Fl=new Ee,qs=new A,_a=new lt,Ol=new Ee,Ma=new Un,$i=class extends C{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Da,this.bindMatrix=new Ee,this.bindMatrixInverse=new Ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qs),this.boundingBox.expandByPoint(qs)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new lt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qs),this.boundingSphere.expandByPoint(qs)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(i),e.ray.intersectsSphere(_a)!==!1&&(Ol.copy(i).invert(),Ma.copy(e.ray).applyMatrix4(Ol),!(this.boundingBox!==null&&Ma.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ma)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ve,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Da?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===rc?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;zl.fromBufferAttribute(i.attributes.skinIndex,e),Bl.fromBufferAttribute(i.attributes.skinWeight,e),Ul.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let r=Bl.getComponent(s);if(r!==0){let a=zl.getComponent(s);Fl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(G0.copy(Ul).applyMatrix4(Fl),r)}}return t.applyMatrix4(this.bindMatrixInverse)}},fi=class extends Oe{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ki=class extends mt{constructor(e=null,t=1,n=1,i,s,r,a,c,l=ci,h=ci,u,d){super(null,r,a,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kl=new Ee,V0=new Ee,Ji=class o{constructor(e=[],t=[]){this.uuid=wt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ee)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ee;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,r=e.length;s<r;s++){let a=e[s]?e[s].matrixWorld:V0;kl.multiplyMatrices(a,t[s]),kl.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new o(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ki(t,e,e,ho,Ar);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],r=t[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new fi),this.bones.push(r),this.boneInverses.push(new Ee().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let r=t[i];e.bones.push(r.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},wn=class extends Be{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ri=new Ee,Gl=new Ee,Zs=[],Vl=new gt,W0=new Ee,Hi=new C,Ui=new lt,Le=class extends C{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,W0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ri),Vl.copy(e.boundingBox).applyMatrix4(ri),this.boundingBox.union(Vl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new lt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ri),Ui.copy(e.boundingSphere).applyMatrix4(ri),this.boundingSphere.union(Ui)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Hi.geometry=this.geometry,Hi.material=this.material,Hi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ui.copy(this.boundingSphere),Ui.applyMatrix4(n),e.ray.intersectsSphere(Ui)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ri),Gl.multiplyMatrices(n,ri),Hi.matrixWorld=Gl,Hi.raycast(e,Zs);for(let r=0,a=Zs.length;r<a;r++){let c=Zs[r];c.instanceId=s,c.object=this,t.push(c)}Zs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new wn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ki(new Float32Array(i*this.count),i,this.count,ac,Ar));let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,c=i*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ea=new A,X0=new A,Y0=new Te,Dt=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ea.subVectors(n,t).cross(X0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ea),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Y0.getNormalMatrix(e),i=this.coplanarPoint(Ea).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},In=new lt,q0=new G(.5,.5),js=new A,pr=class{constructor(e=new Dt,t=new Dt,n=new Dt,i=new Dt,s=new Dt,r=new Dt){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mn,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],m=s[9],g=s[10],x=s[11],M=s[12],_=s[13],y=s[14],E=s[15];if(i[0].setComponents(l-r,f-h,x-p,E-M).normalize(),i[1].setComponents(l+r,f+h,x+p,E+M).normalize(),i[2].setComponents(l+a,f+u,x+m,E+_).normalize(),i[3].setComponents(l-a,f-u,x-m,E-_).normalize(),n)i[4].setComponents(c,d,g,y).normalize(),i[5].setComponents(l-c,f-d,x-g,E-y).normalize();else if(i[4].setComponents(l-c,f-d,x-g,E-y).normalize(),t===Mn)i[5].setComponents(l+c,f+d,x+g,E+y).normalize();else if(t===or)i[5].setComponents(c,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),In.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),In.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(In)}intersectsSprite(e){In.center.set(0,0,0);let t=q0.distanceTo(e.center);return In.radius=.7071067811865476+t,In.applyMatrix4(e.matrixWorld),this.intersectsSphere(In)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(js.x=i.normal.x>0?e.max.x:e.min.x,js.y=i.normal.y>0?e.max.y:e.min.y,js.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(js)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Tn=class extends yt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},mr=new A,gr=new A,Wl=new Ee,zi=new Un,$s=new lt,va=new A,Xl=new A,nn=class extends Oe{constructor(e=new Fe,t=new Tn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)mr.fromBufferAttribute(t,i-1),gr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=mr.distanceTo(gr);e.setAttribute("lineDistance",new ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(i),$s.radius+=s,e.ray.intersectsSphere($s)===!1)return;Wl.copy(i).invert(),zi.copy(e.ray).applyMatrix4(Wl);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let m=f,g=p-1;m<g;m+=l){let x=h.getX(m),M=h.getX(m+1),_=Ks(this,e,zi,c,x,M,m);_&&t.push(_)}if(this.isLineLoop){let m=h.getX(p-1),g=h.getX(f),x=Ks(this,e,zi,c,m,g,p-1);x&&t.push(x)}}else{let f=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let m=f,g=p-1;m<g;m+=l){let x=Ks(this,e,zi,c,m,m+1,m);x&&t.push(x)}if(this.isLineLoop){let m=Ks(this,e,zi,c,p-1,f,p-1);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ks(o,e,t,n,i,s,r){let a=o.geometry.attributes.position;if(mr.fromBufferAttribute(a,i),gr.fromBufferAttribute(a,s),t.distanceSqToSegment(mr,gr,va,Xl)>n)return;va.applyMatrix4(o.matrixWorld);let l=e.ray.origin.distanceTo(va);if(!(l<e.near||l>e.far))return{distance:l,point:Xl.clone().applyMatrix4(o.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:o}}var Yl=new A,ql=new A,Qi=class extends nn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Yl.fromBufferAttribute(t,i),ql.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Yl.distanceTo(ql);e.setAttribute("lineDistance",new ve(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},es=class extends nn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},pi=class extends yt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zl=new Ee,Oa=new Un,Js=new lt,Qs=new A,ts=class extends Oe{constructor(e=new Fe,t=new pi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(i),Js.radius+=s,e.ray.intersectsSphere(Js)===!1)return;Zl.copy(i).invert(),Oa.copy(e.ray).applyMatrix4(Zl);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let p=d,m=f;p<m;p++){let g=l.getX(p);Qs.fromBufferAttribute(u,g),jl(Qs,g,c,i,e,t,this)}}else{let d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let p=d,m=f;p<m;p++)Qs.fromBufferAttribute(u,p),jl(Qs,p,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function jl(o,e,t,n,i,s,r){let a=Oa.distanceSqToPoint(o);if(a<t){let c=new A;Oa.closestPointToPoint(o,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var be=class extends mt{constructor(e,t,n,i,s,r,a,c,l){super(e,t,n,i,s,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var de=class o extends Fe{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],p=0,m=[],g=n/2,x=0;M(),r===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(f,2));function M(){let y=new A,E=new A,v=0,S=(t-e)/n;for(let T=0;T<=s;T++){let w=[],R=T/s,I=R*(t-e)+e;for(let N=0;N<=i;N++){let F=N/i,U=F*c+a,Z=Math.sin(U),V=Math.cos(U);E.x=I*Z,E.y=-R*n+g,E.z=I*V,u.push(E.x,E.y,E.z),y.set(Z,S,V).normalize(),d.push(y.x,y.y,y.z),f.push(F,1-R),w.push(p++)}m.push(w)}for(let T=0;T<i;T++)for(let w=0;w<s;w++){let R=m[w][T],I=m[w+1][T],N=m[w+1][T+1],F=m[w][T+1];(e>0||w!==0)&&(h.push(R,I,F),v+=3),(t>0||w!==s-1)&&(h.push(I,N,F),v+=3)}l.addGroup(x,v,0),x+=v}function _(y){let E=p,v=new G,S=new A,T=0,w=y===!0?e:t,R=y===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),p++;let I=p;for(let N=0;N<=i;N++){let U=N/i*c+a,Z=Math.cos(U),V=Math.sin(U);S.x=w*V,S.y=g*R,S.z=w*Z,u.push(S.x,S.y,S.z),d.push(0,R,0),v.x=Z*.5+.5,v.y=V*.5*R+.5,f.push(v.x,v.y),p++}for(let N=0;N<i;N++){let F=E+N,U=I+N;y===!0?h.push(U,U+1,F):h.push(U+1,U,F),T+=3}l.addGroup(x,T,y===!0?1:2),x+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},bt=class o extends de{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new o(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ns=class o extends Fe{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];a(i),l(n),h(),this.setAttribute("position",new ve(s,3)),this.setAttribute("normal",new ve(s.slice(),3)),this.setAttribute("uv",new ve(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let _=new A,y=new A,E=new A;for(let v=0;v<t.length;v+=3)f(t[v+0],_),f(t[v+1],y),f(t[v+2],E),c(_,y,E,M)}function c(M,_,y,E){let v=E+1,S=[];for(let T=0;T<=v;T++){S[T]=[];let w=M.clone().lerp(y,T/v),R=_.clone().lerp(y,T/v),I=v-T;for(let N=0;N<=I;N++)N===0&&T===v?S[T][N]=w:S[T][N]=w.clone().lerp(R,N/I)}for(let T=0;T<v;T++)for(let w=0;w<2*(v-T)-1;w++){let R=Math.floor(w/2);w%2===0?(d(S[T][R+1]),d(S[T+1][R]),d(S[T][R])):(d(S[T][R+1]),d(S[T+1][R+1]),d(S[T+1][R]))}}function l(M){let _=new A;for(let y=0;y<s.length;y+=3)_.x=s[y+0],_.y=s[y+1],_.z=s[y+2],_.normalize().multiplyScalar(M),s[y+0]=_.x,s[y+1]=_.y,s[y+2]=_.z}function h(){let M=new A;for(let _=0;_<s.length;_+=3){M.x=s[_+0],M.y=s[_+1],M.z=s[_+2];let y=g(M)/2/Math.PI+.5,E=x(M)/Math.PI+.5;r.push(y,1-E)}p(),u()}function u(){for(let M=0;M<r.length;M+=6){let _=r[M+0],y=r[M+2],E=r[M+4],v=Math.max(_,y,E),S=Math.min(_,y,E);v>.9&&S<.1&&(_<.2&&(r[M+0]+=1),y<.2&&(r[M+2]+=1),E<.2&&(r[M+4]+=1))}}function d(M){s.push(M.x,M.y,M.z)}function f(M,_){let y=M*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function p(){let M=new A,_=new A,y=new A,E=new A,v=new G,S=new G,T=new G;for(let w=0,R=0;w<s.length;w+=9,R+=6){M.set(s[w+0],s[w+1],s[w+2]),_.set(s[w+3],s[w+4],s[w+5]),y.set(s[w+6],s[w+7],s[w+8]),v.set(r[R+0],r[R+1]),S.set(r[R+2],r[R+3]),T.set(r[R+4],r[R+5]),E.copy(M).add(_).add(y).divideScalar(3);let I=g(E);m(v,R+0,M,I),m(S,R+2,_,I),m(T,R+4,y,I)}}function m(M,_,y,E){E<0&&M.x===1&&(r[_]=M.x-1),y.x===0&&y.z===0&&(r[_]=E/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.vertices,e.indices,e.radius,e.details)}},zn=class o extends ns{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new o(e.radius,e.detail)}};var xt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;t?r=t:r=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===r)return i/(s-1);let h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),a=this.getPoint(s),c=t||(r.isVector2?new G:new A);return c.copy(a).sub(r).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new A,i=[],s=[],r=[],a=new A,c=new Ee;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new A)}s[0]=new A,r[0]=new A;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Re(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,p))}r[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(Re(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(c.makeRotationAxis(i[p],f*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},mi=class extends xt{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new G){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yr=class extends mi{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function yo(){let o=0,e=0,t=0,n=0;function i(s,r,a,c){o=s,e=a,t=-3*s+3*r-2*a-c,n=2*s-2*r+a+c}return{initCatmullRom:function(s,r,a,c,l){i(r,a,l*(a-s),l*(c-r))},initNonuniformCatmullRom:function(s,r,a,c,l,h,u){let d=(r-s)/l-(a-s)/(l+h)+(a-r)/h,f=(a-r)/h-(c-r)/(h+u)+(c-a)/u;d*=h,f*=h,i(r,a,d,f)},calc:function(s){let r=s*s,a=r*s;return o+e*s+t*r+n*a}}}var er=new A,Sa=new yo,wa=new yo,Ta=new yo,Rt=class extends xt{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new A){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%s]:(er.subVectors(i[0],i[1]).add(i[0]),l=er);let u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(er.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=er),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),Sa.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,m,g),wa.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,m,g),Ta.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,m,g)}else this.curveType==="catmullrom"&&(Sa.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),wa.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ta.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Sa.calc(c),wa.calc(c),Ta.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new A().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $l(o,e,t,n,i){let s=(n-e)*.5,r=(i-t)*.5,a=o*o,c=o*a;return(2*t-2*n+s+r)*c+(-3*t+3*n-2*s-r)*a+s*o+t}function Z0(o,e){let t=1-o;return t*t*e}function j0(o,e){return 2*(1-o)*o*e}function $0(o,e){return o*o*e}function Gi(o,e,t,n){return Z0(o,e)+j0(o,t)+$0(o,n)}function K0(o,e){let t=1-o;return t*t*t*e}function J0(o,e){let t=1-o;return 3*t*t*o*e}function Q0(o,e){return 3*(1-o)*o*o*e}function eh(o,e){return o*o*o*e}function Vi(o,e,t,n,i){return K0(o,e)+J0(o,t)+Q0(o,n)+eh(o,i)}var is=class extends xt{constructor(e=new G,t=new G,n=new G,i=new G){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new G){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Vi(e,i.x,s.x,r.x,a.x),Vi(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xr=class extends xt{constructor(e=new A,t=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new A){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Vi(e,i.x,s.x,r.x,a.x),Vi(e,i.y,s.y,r.y,a.y),Vi(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ss=class extends xt{constructor(e=new G,t=new G){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_r=class extends xt{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rs=class extends xt{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Gi(e,i.x,s.x,r.x),Gi(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mr=class extends xt{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Gi(e,i.x,s.x,r.x),Gi(e,i.y,s.y,r.y),Gi(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},as=class extends xt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new G){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,c=i[r===0?r:r-1],l=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set($l(a,c.x,l.x,h.x,u.x),$l(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new G().fromArray(i))}return this}},ka=Object.freeze({__proto__:null,ArcCurve:yr,CatmullRomCurve3:Rt,CubicBezierCurve:is,CubicBezierCurve3:xr,EllipseCurve:mi,LineCurve:ss,LineCurve3:_r,QuadraticBezierCurve:rs,QuadraticBezierCurve3:Mr,SplineCurve:as}),Er=class extends xt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ka[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,c=r.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ka[i.type]().fromJSON(i))}return this}},Bn=class extends Er{constructor(e){super(),this.type="Path",this.currentPoint=new G,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ss(this.currentPoint.clone(),new G(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new rs(this.currentPoint.clone(),new G(e,t),new G(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new is(this.currentPoint.clone(),new G(e,t),new G(n,i),new G(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new as(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,s,r,a,c),this}absellipse(e,t,n,i,s,r,a,c){let l=new mi(e,t,n,i,s,r,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ct=class extends Bn{constructor(e){super(e),this.uuid=wt(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Bn().fromJSON(i))}return this}};function th(o,e,t=2){let n=e&&e.length,i=n?e[0]*t:o.length,s=hc(o,0,i,t,!0),r=[];if(!s||s.next===s.prev)return r;let a,c,l;if(n&&(s=ah(o,e,s,t)),o.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<i;d+=t){let f=o[d],p=o[d+1];f<a&&(a=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return os(s,r,t,a,c,l,0),r}function hc(o,e,t,n,i){let s;if(i===yh(o,e,t,n)>0)for(let r=e;r<t;r+=n)s=Kl(r/n|0,o[r],o[r+1],s);else for(let r=t-n;r>=e;r-=n)s=Kl(r/n|0,o[r],o[r+1],s);return s&&gi(s,s.next)&&(cs(s),s=s.next),s}function Fn(o,e){if(!o)return o;e||(e=o);let t=o,n;do if(n=!1,!t.steiner&&(gi(t,t.next)||ke(t.prev,t,t.next)===0)){if(cs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function os(o,e,t,n,i,s,r){if(!o)return;!r&&s&&uh(o,n,i,s);let a=o;for(;o.prev!==o.next;){let c=o.prev,l=o.next;if(s?ih(o,n,i,s):nh(o)){e.push(c.i,o.i,l.i),cs(o),o=l.next,a=l.next;continue}if(o=l,o===a){r?r===1?(o=sh(Fn(o),e),os(o,e,t,n,i,s,2)):r===2&&rh(o,e,t,n,i,s):os(Fn(o),e,t,n,i,s,1);break}}}function nh(o){let e=o.prev,t=o,n=o.next;if(ke(e,t,n)>=0)return!1;let i=e.x,s=t.x,r=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(i,s,r),u=Math.min(a,c,l),d=Math.max(i,s,r),f=Math.max(a,c,l),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Fi(i,a,s,c,r,l,p.x,p.y)&&ke(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ih(o,e,t,n){let i=o.prev,s=o,r=o.next;if(ke(i,s,r)>=0)return!1;let a=i.x,c=s.x,l=r.x,h=i.y,u=s.y,d=r.y,f=Math.min(a,c,l),p=Math.min(h,u,d),m=Math.max(a,c,l),g=Math.max(h,u,d),x=Ga(f,p,e,t,n),M=Ga(m,g,e,t,n),_=o.prevZ,y=o.nextZ;for(;_&&_.z>=x&&y&&y.z<=M;){if(_.x>=f&&_.x<=m&&_.y>=p&&_.y<=g&&_!==i&&_!==r&&Fi(a,h,c,u,l,d,_.x,_.y)&&ke(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=g&&y!==i&&y!==r&&Fi(a,h,c,u,l,d,y.x,y.y)&&ke(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=x;){if(_.x>=f&&_.x<=m&&_.y>=p&&_.y<=g&&_!==i&&_!==r&&Fi(a,h,c,u,l,d,_.x,_.y)&&ke(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=g&&y!==i&&y!==r&&Fi(a,h,c,u,l,d,y.x,y.y)&&ke(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function sh(o,e){let t=o;do{let n=t.prev,i=t.next.next;!gi(n,i)&&dc(n,t,t.next,i)&&ls(n,i)&&ls(i,n)&&(e.push(n.i,t.i,i.i),cs(t),cs(t.next),t=o=i),t=t.next}while(t!==o);return Fn(t)}function rh(o,e,t,n,i,s){let r=o;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&ph(r,a)){let c=fc(r,a);r=Fn(r,r.next),c=Fn(c,c.next),os(r,e,t,n,i,s,0),os(c,e,t,n,i,s,0);return}a=a.next}r=r.next}while(r!==o)}function ah(o,e,t,n){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s]*n,c=s<r-1?e[s+1]*n:o.length,l=hc(o,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(fh(l))}i.sort(oh);for(let s=0;s<i.length;s++)t=lh(i[s],t);return t}function oh(o,e){let t=o.x-e.x;if(t===0&&(t=o.y-e.y,t===0)){let n=(o.next.y-o.y)/(o.next.x-o.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function lh(o,e){let t=ch(o,e);if(!t)return e;let n=fc(t,o);return Fn(n,n.next),Fn(t,t.next)}function ch(o,e){let t=e,n=o.x,i=o.y,s=-1/0,r;if(gi(o,t))return t;do{if(gi(o,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,r=t.x<t.next.x?t:t.next,u===n))return r}t=t.next}while(t!==e);if(!r)return null;let a=r,c=r.x,l=r.y,h=1/0;t=r;do{if(n>=t.x&&t.x>=c&&n!==t.x&&uc(i<l?n:s,i,c,l,i<l?s:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);ls(t,o)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&hh(r,t)))&&(r=t,h=u)}t=t.next}while(t!==a);return r}function hh(o,e){return ke(o.prev,o,e.prev)<0&&ke(e.next,o,o.next)<0}function uh(o,e,t,n){let i=o;do i.z===0&&(i.z=Ga(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==o);i.prevZ.nextZ=null,i.prevZ=null,dh(i)}function dh(o){let e,t=1;do{let n=o,i;o=null;let s=null;for(e=0;n;){e++;let r=n,a=0;for(let l=0;l<t&&(a++,r=r.nextZ,!!r);l++);let c=t;for(;a>0||c>0&&r;)a!==0&&(c===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,a--):(i=r,r=r.nextZ,c--),s?s.nextZ=i:o=i,i.prevZ=s,s=i;n=r}s.nextZ=null,t*=2}while(e>1);return o}function Ga(o,e,t,n,i){return o=(o-t)*i|0,e=(e-n)*i|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,o|e<<1}function fh(o){let e=o,t=o;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==o);return t}function uc(o,e,t,n,i,s,r,a){return(i-r)*(e-a)>=(o-r)*(s-a)&&(o-r)*(n-a)>=(t-r)*(e-a)&&(t-r)*(s-a)>=(i-r)*(n-a)}function Fi(o,e,t,n,i,s,r,a){return!(o===r&&e===a)&&uc(o,e,t,n,i,s,r,a)}function ph(o,e){return o.next.i!==e.i&&o.prev.i!==e.i&&!mh(o,e)&&(ls(o,e)&&ls(e,o)&&gh(o,e)&&(ke(o.prev,o,e.prev)||ke(o,e.prev,e))||gi(o,e)&&ke(o.prev,o,o.next)>0&&ke(e.prev,e,e.next)>0)}function ke(o,e,t){return(e.y-o.y)*(t.x-e.x)-(e.x-o.x)*(t.y-e.y)}function gi(o,e){return o.x===e.x&&o.y===e.y}function dc(o,e,t,n){let i=nr(ke(o,e,t)),s=nr(ke(o,e,n)),r=nr(ke(t,n,o)),a=nr(ke(t,n,e));return!!(i!==s&&r!==a||i===0&&tr(o,t,e)||s===0&&tr(o,n,e)||r===0&&tr(t,o,n)||a===0&&tr(t,e,n))}function tr(o,e,t){return e.x<=Math.max(o.x,t.x)&&e.x>=Math.min(o.x,t.x)&&e.y<=Math.max(o.y,t.y)&&e.y>=Math.min(o.y,t.y)}function nr(o){return o>0?1:o<0?-1:0}function mh(o,e){let t=o;do{if(t.i!==o.i&&t.next.i!==o.i&&t.i!==e.i&&t.next.i!==e.i&&dc(t,t.next,o,e))return!0;t=t.next}while(t!==o);return!1}function ls(o,e){return ke(o.prev,o,o.next)<0?ke(o,e,o.next)>=0&&ke(o,o.prev,e)>=0:ke(o,e,o.prev)<0||ke(o,o.next,e)<0}function gh(o,e){let t=o,n=!1,i=(o.x+e.x)/2,s=(o.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==o);return n}function fc(o,e){let t=Va(o.i,o.x,o.y),n=Va(e.i,e.x,e.y),i=o.next,s=e.prev;return o.next=e,e.prev=o,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Kl(o,e,t,n){let i=Va(o,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function cs(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function Va(o,e,t){return{i:o,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yh(o,e,t,n){let i=0;for(let s=e,r=t-n;s<t;s+=n)i+=(o[r]-o[s])*(o[s+1]+o[r+1]),r=s;return i}var Wa=class{static triangulate(e,t,n=2){return th(e,t,n)}},Bt=class o{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return o.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Jl(e),Ql(n,e);let r=e.length;t.forEach(Jl);for(let c=0;c<t.length;c++)i.push(r),r+=t[c].length,Ql(n,t[c]);let a=Wa.triangulate(n,i);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function Jl(o){let e=o.length;e>2&&o[e-1].equals(o[0])&&o.pop()}function Ql(o,e){for(let t=0;t<e.length;t++)o.push(e[t].x),o.push(e[t].y)}var On=class o extends Fe{constructor(e=new ct([new G(.5,.5),new G(-.5,.5),new G(-.5,-.5),new G(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];r(l)}this.setAttribute("position",new ve(i,3)),this.setAttribute("uv",new ve(s,2)),this.computeVertexNormals();function r(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:xh,_,y=!1,E,v,S,T;x&&(_=x.getSpacedPoints(h),y=!0,d=!1,E=x.computeFrenetFrames(h,!1),v=new A,S=new A,T=new A),d||(g=0,f=0,p=0,m=0);let w=a.extractPoints(l),R=w.shape,I=w.holes;if(!Bt.isClockWise(R)){R=R.reverse();for(let z=0,O=I.length;z<O;z++){let X=I[z];Bt.isClockWise(X)&&(I[z]=X.reverse())}}function F(z){let X=10000000000000001e-36,ie=z[0];for(let Y=1;Y<=z.length;Y++){let b=Y%z.length,B=z[b],te=B.x-ie.x,me=B.y-ie.y,xe=te*te+me*me,_e=Math.max(Math.abs(B.x),Math.abs(B.y),Math.abs(ie.x),Math.abs(ie.y)),we=X*_e*_e;if(xe<=we){z.splice(b,1),Y--;continue}ie=B}}F(R),I.forEach(F);let U=I.length,Z=R;for(let z=0;z<U;z++){let O=I[z];R=R.concat(O)}function V(z,O,X){return O||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(O,X)}let K=R.length;function se(z,O,X){let ie,Y,b,B=z.x-O.x,te=z.y-O.y,me=X.x-z.x,xe=X.y-z.y,_e=B*B+te*te,we=B*xe-te*me;if(Math.abs(we)>Number.EPSILON){let Me=Math.sqrt(_e),Ne=Math.sqrt(me*me+xe*xe),Ke=O.x-te/Me,ot=O.y+B/Me,un=X.x-xe/Ne,dn=X.y+me/Ne,Zn=((un-Ke)*xe-(dn-ot)*me)/(B*xe-te*me);ie=Ke+B*Zn-z.x,Y=ot+te*Zn-z.y;let gl=ie*ie+Y*Y;if(gl<=2)return new G(ie,Y);b=Math.sqrt(gl/2)}else{let Me=!1;B>Number.EPSILON?me>Number.EPSILON&&(Me=!0):B<-Number.EPSILON?me<-Number.EPSILON&&(Me=!0):Math.sign(te)===Math.sign(xe)&&(Me=!0),Me?(ie=-te,Y=B,b=Math.sqrt(_e)):(ie=B,Y=te,b=Math.sqrt(_e/2))}return new G(ie/b,Y/b)}let Q=[];for(let z=0,O=Z.length,X=O-1,ie=z+1;z<O;z++,X++,ie++)X===O&&(X=0),ie===O&&(ie=0),Q[z]=se(Z[z],Z[X],Z[ie]);let ae=[],re,fe=Q.concat();for(let z=0,O=U;z<O;z++){let X=I[z];re=[];for(let ie=0,Y=X.length,b=Y-1,B=ie+1;ie<Y;ie++,b++,B++)b===Y&&(b=0),B===Y&&(B=0),re[ie]=se(X[ie],X[b],X[B]);ae.push(re),fe=fe.concat(re)}let $;if(g===0)$=Bt.triangulateShape(Z,I);else{let z=[],O=[];for(let X=0;X<g;X++){let ie=X/g,Y=f*Math.cos(ie*Math.PI/2),b=p*Math.sin(ie*Math.PI/2)+m;for(let B=0,te=Z.length;B<te;B++){let me=V(Z[B],Q[B],b);D(me.x,me.y,-Y),ie===0&&z.push(me)}for(let B=0,te=U;B<te;B++){let me=I[B];re=ae[B];let xe=[];for(let _e=0,we=me.length;_e<we;_e++){let Me=V(me[_e],re[_e],b);D(Me.x,Me.y,-Y),ie===0&&xe.push(Me)}ie===0&&O.push(xe)}}$=Bt.triangulateShape(z,O)}let ue=$.length,ye=p+m;for(let z=0;z<K;z++){let O=d?V(R[z],fe[z],ye):R[z];y?(S.copy(E.normals[0]).multiplyScalar(O.x),v.copy(E.binormals[0]).multiplyScalar(O.y),T.copy(_[0]).add(S).add(v),D(T.x,T.y,T.z)):D(O.x,O.y,0)}for(let z=1;z<=h;z++)for(let O=0;O<K;O++){let X=d?V(R[O],fe[O],ye):R[O];y?(S.copy(E.normals[z]).multiplyScalar(X.x),v.copy(E.binormals[z]).multiplyScalar(X.y),T.copy(_[z]).add(S).add(v),D(T.x,T.y,T.z)):D(X.x,X.y,u/h*z)}for(let z=g-1;z>=0;z--){let O=z/g,X=f*Math.cos(O*Math.PI/2),ie=p*Math.sin(O*Math.PI/2)+m;for(let Y=0,b=Z.length;Y<b;Y++){let B=V(Z[Y],Q[Y],ie);D(B.x,B.y,u+X)}for(let Y=0,b=I.length;Y<b;Y++){let B=I[Y];re=ae[Y];for(let te=0,me=B.length;te<me;te++){let xe=V(B[te],re[te],ie);y?D(xe.x,xe.y+_[h-1].y,_[h-1].x+X):D(xe.x,xe.y,u+X)}}}Se(),pe();function Se(){let z=i.length/3;if(d){let O=0,X=K*O;for(let ie=0;ie<ue;ie++){let Y=$[ie];W(Y[2]+X,Y[1]+X,Y[0]+X)}O=h+g*2,X=K*O;for(let ie=0;ie<ue;ie++){let Y=$[ie];W(Y[0]+X,Y[1]+X,Y[2]+X)}}else{for(let O=0;O<ue;O++){let X=$[O];W(X[2],X[1],X[0])}for(let O=0;O<ue;O++){let X=$[O];W(X[0]+K*h,X[1]+K*h,X[2]+K*h)}}n.addGroup(z,i.length/3-z,0)}function pe(){let z=i.length/3,O=0;L(Z,O),O+=Z.length;for(let X=0,ie=I.length;X<ie;X++){let Y=I[X];L(Y,O),O+=Y.length}n.addGroup(z,i.length/3-z,1)}function L(z,O){let X=z.length;for(;--X>=0;){let ie=X,Y=X-1;Y<0&&(Y=z.length-1);for(let b=0,B=h+g*2;b<B;b++){let te=K*b,me=K*(b+1),xe=O+ie+te,_e=O+Y+te,we=O+Y+me,Me=O+ie+me;ee(xe,_e,we,Me)}}}function D(z,O,X){c.push(z),c.push(O),c.push(X)}function W(z,O,X){j(z),j(O),j(X);let ie=i.length/3,Y=M.generateTopUV(n,i,ie-3,ie-2,ie-1);J(Y[0]),J(Y[1]),J(Y[2])}function ee(z,O,X,ie){j(z),j(O),j(ie),j(O),j(X),j(ie);let Y=i.length/3,b=M.generateSideWallUV(n,i,Y-6,Y-3,Y-2,Y-1);J(b[0]),J(b[1]),J(b[3]),J(b[1]),J(b[2]),J(b[3])}function j(z){i.push(c[z*3+0]),i.push(c[z*3+1]),i.push(c[z*3+2])}function J(z){s.push(z.x),s.push(z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return _h(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ka[i.type]().fromJSON(i)),new o(n,e.options)}},xh={generateTopUV:function(o,e,t,n,i){let s=e[t*3],r=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new G(s,r),new G(a,c),new G(l,h)]},generateSideWallUV:function(o,e,t,n,i,s){let r=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],m=e[s*3],g=e[s*3+1],x=e[s*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new G(r,1-c),new G(l,1-u),new G(d,1-p),new G(m,1-x)]:[new G(a,1-c),new G(h,1-u),new G(f,1-p),new G(g,1-x)]}};function _h(o,e,t){if(t.shapes=[],Array.isArray(o))for(let n=0,i=o.length;n<i;n++){let s=o[n];t.shapes.push(s.uuid)}else t.shapes.push(o.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var _t=class o extends ns{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new o(e.radius,e.detail)}};var he=class o extends Fe{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],p=[],m=[],g=[];for(let x=0;x<h;x++){let M=x*d-r;for(let _=0;_<l;_++){let y=_*u-s;p.push(y,-M,0),m.push(0,0,1),g.push(_/a),g.push(1-x/c)}}for(let x=0;x<c;x++)for(let M=0;M<a;M++){let _=M+l*x,y=M+l*(x+1),E=M+1+l*(x+1),v=M+1+l*x;f.push(_,y,v),f.push(y,E,v)}this.setIndex(f),this.setAttribute("position",new ve(p,3)),this.setAttribute("normal",new ve(m,3)),this.setAttribute("uv",new ve(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.width,e.height,e.widthSegments,e.heightSegments)}},kn=class o extends Fe{constructor(e=.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/i,f=new A,p=new G;for(let m=0;m<=i;m++){for(let g=0;g<=n;g++){let x=s+g/n*r;f.x=u*Math.cos(x),f.y=u*Math.sin(x),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let m=0;m<i;m++){let g=m*(n+1);for(let x=0;x<n;x++){let M=x+g,_=M,y=M+n+1,E=M+n+2,v=M+1;a.push(_,y,v),a.push(y,E,v)}}this.setIndex(a),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},sn=class o extends Fe{constructor(e=new ct([new G(0,.5),new G(-.5,-.5),new G(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],r=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ve(i,3)),this.setAttribute("normal",new ve(s,3)),this.setAttribute("uv",new ve(r,2));function l(h){let u=i.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;Bt.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,x=p.length;g<x;g++){let M=p[g];Bt.isClockWise(M)===!0&&(p[g]=M.reverse())}let m=Bt.triangulateShape(f,p);for(let g=0,x=p.length;g<x;g++){let M=p[g];f=f.concat(M)}for(let g=0,x=f.length;g<x;g++){let M=f[g];i.push(M.x,M.y,0),s.push(0,0,1),r.push(M.x,M.y)}for(let g=0,x=m.length;g<x;g++){let M=m[g],_=M[0]+u,y=M[1]+u,E=M[2]+u;n.push(_,y,E),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Mh(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let r=t[e.shapes[i]];n.push(r)}return new o(n,e.curveSegments)}};function Mh(o,e){if(e.shapes=[],Array.isArray(o))for(let t=0,n=o.length;t<n;t++){let i=o[t];e.shapes.push(i.uuid)}else e.shapes.push(o.uuid);return e}var Mt=class o extends Fe{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(r+a,Math.PI),l=0,h=[],u=new A,d=new A,f=[],p=[],m=[],g=[];for(let x=0;x<=n;x++){let M=[],_=x/n,y=0;x===0&&r===0?y=.5/t:x===n&&c===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){let v=E/t;u.x=-e*Math.cos(i+v*s)*Math.sin(r+_*a),u.y=e*Math.cos(r+_*a),u.z=e*Math.sin(i+v*s)*Math.sin(r+_*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),g.push(v+y,1-_),M.push(l++)}h.push(M)}for(let x=0;x<n;x++)for(let M=0;M<t;M++){let _=h[x][M+1],y=h[x][M],E=h[x+1][M],v=h[x+1][M+1];(x!==0||r>0)&&f.push(_,y,v),(x!==n-1||c<Math.PI)&&f.push(y,E,v)}this.setIndex(f),this.setAttribute("position",new ve(p,3)),this.setAttribute("normal",new ve(m,3)),this.setAttribute("uv",new ve(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hs=class o extends Fe{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let r=[],a=[],c=[],l=[],h=new A,u=new A,d=new A;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let m=p/i*s,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(m),u.y=(e+t*Math.cos(g))*Math.sin(m),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(m),h.y=e*Math.sin(m),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(p/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let m=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,x=(i+1)*(f-1)+p,M=(i+1)*f+p;r.push(m,g,M),r.push(g,x,M)}this.setIndex(r),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var k=class extends yt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},We=class extends k{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new G(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var bn=class extends yt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ir(o,e){return!o||o.constructor===e?o:typeof e.BYTES_PER_ELEMENT=="number"?new e(o):Array.prototype.slice.call(o)}function Eh(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function vh(o){function e(i,s){return o[i]-o[s]}let t=o.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ec(o,e,t){let n=o.length,i=new o.constructor(n);for(let s=0,r=0;r!==n;++s){let a=t[s]*e;for(let c=0;c!==e;++c)i[r++]=o[a+c]}return i}function pc(o,e,t,n){let i=1,s=o[0];for(;s!==void 0&&s[n]===void 0;)s=o[i++];if(s===void 0)return;let r=s[n];if(r!==void 0)if(Array.isArray(r))do r=s[n],r!==void 0&&(e.push(s.time),t.push(...r)),s=o[i++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[n],r!==void 0&&(e.push(s.time),r.toArray(t,t.length)),s=o[i++];while(s!==void 0);else do r=s[n],r!==void 0&&(e.push(s.time),t.push(r)),s=o[i++];while(s!==void 0)}var rn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}for(;n<r;){let a=n+r>>>1;e<t[a]?r=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vr=class extends rn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Na,endingEnd:Na}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],c=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case Ha:s=e,a=2*t-n;break;case Ua:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ha:r=e,c=2*n-t;break;case Ua:r=1,c=n+i[1]-i[0];break;default:r=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),m=p*p,g=m*p,x=-d*g+2*d*m-d*p,M=(1+d)*g+(-1.5-2*d)*m+(-.5+d)*p+1,_=(-1-f)*g+(1.5+f)*m+.5*p,y=f*g-f*m;for(let E=0;E!==a;++E)s[E]=x*r[h+E]+M*r[l+E]+_*r[c+E]+y*r[u+E];return s}},Sr=class extends rn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)s[d]=r[l+d]*u+r[c+d]*h;return s}},wr=class extends rn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ht=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ir(t,this.TimeBufferType),this.values=ir(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ir(e.times,Array),values:ir(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vr(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Nn:t=this.InterpolantFactoryMethodDiscrete;break;case Hn:t=this.InterpolantFactoryMethodLinear;break;case sr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nn;case this.InterpolantFactoryMethodLinear:return Hn;case this.InterpolantFactoryMethodSmooth:return sr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),e=!1;break}r=c}if(i!==void 0&&Eh(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===sr,s=e.length-1,r=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let m=t[u+p];if(m!==t[d+p]||m!==t[f+p]){c=!0;break}}}if(c){if(a!==r){e[r]=e[a];let u=a*n,d=r*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,c=r*n,l=0;l!==n;++l)t[c+l]=t[a+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ht.prototype.ValueTypeName="";ht.prototype.TimeBufferType=Float32Array;ht.prototype.ValueBufferType=Float32Array;ht.prototype.DefaultInterpolation=Hn;var an=class extends ht{constructor(e,t,n){super(e,t,n)}};an.prototype.ValueTypeName="bool";an.prototype.ValueBufferType=Array;an.prototype.DefaultInterpolation=Nn;an.prototype.InterpolantFactoryMethodLinear=void 0;an.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends ht{constructor(e,t,n,i){super(e,t,n,i)}};us.prototype.ValueTypeName="color";var Ot=class extends ht{constructor(e,t,n,i){super(e,t,n,i)}};Ot.prototype.ValueTypeName="number";var Tr=class extends rn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)Tt.slerpFlat(s,0,r,l-a,r,l,c);return s}},kt=class extends ht{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Tr(this.times,this.values,this.getValueSize(),e)}};kt.prototype.ValueTypeName="quaternion";kt.prototype.InterpolantFactoryMethodSmooth=void 0;var on=class extends ht{constructor(e,t,n){super(e,t,n)}};on.prototype.ValueTypeName="string";on.prototype.ValueBufferType=Array;on.prototype.DefaultInterpolation=Nn;on.prototype.InterpolantFactoryMethodLinear=void 0;on.prototype.InterpolantFactoryMethodSmooth=void 0;var Gt=class extends ht{constructor(e,t,n,i){super(e,t,n,i)}};Gt.prototype.ValueTypeName="vector";var ds=class{constructor(e="",t=-1,n=[],i=oc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=wt(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,a=n.length;r!==a;++r)t.push(wh(n[r]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,r=n.length;s!==r;++s)t.push(ht.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,r=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let h=vh(c);c=ec(c,1,h),l=ec(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),r.push(new Ot(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let r=[];for(let a in i)r.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return r}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,p,m){if(f.length!==0){let g=[],x=[];pc(f,g,x,p),g.length!==0&&m.push(new u(d,g,x))}},i=[],s=e.name||"default",r=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let m=0;m<d[p].morphTargets.length;m++)f[d[p].morphTargets[m]]=-1;for(let m in f){let g=[],x=[];for(let M=0;M!==d[p].morphTargets.length;++M){let _=d[p];g.push(_.time),x.push(_.morphTarget===m?1:0)}i.push(new Ot(".morphTargetInfluence["+m+"]",g,x))}c=f.length*r}else{let f=".bones["+t[u].name+"]";n(Gt,f+".position",d,"pos",i),n(kt,f+".quaternion",d,"rot",i),n(Gt,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Sh(o){switch(o.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ot;case"vector":case"vector2":case"vector3":case"vector4":return Gt;case"color":return us;case"quaternion":return kt;case"bool":case"boolean":return an;case"string":return on}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+o)}function wh(o){if(o.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Sh(o.type);if(o.times===void 0){let t=[],n=[];pc(o.keys,t,n,"value"),o.times=t,o.values=n}return e.parse!==void 0?e.parse(o):new e(o.name,o.times,o.values,o.interpolation)}var Ft={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(this.files[o]=e)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}},br=class{constructor(e,t,n){let i=this,s=!1,r=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,a),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},mc=new br,Vt=class{constructor(e){this.manager=e!==void 0?e:mc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Vt.DEFAULT_MATERIAL_NAME="__DEFAULT";var en={},Xa=class extends Error{constructor(e,t){super(e),this.response=t}},yi=class extends Vt{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Ft.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(en[e]!==void 0){en[e].push({onLoad:t,onProgress:n,onError:i});return}en[e]=[],en[e].push({onLoad:t,onProgress:n,onError:i});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(r).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=en[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,m=0,g=new ReadableStream({start(x){M();function M(){u.read().then(({done:_,value:y})=>{if(_)x.close();else{m+=y.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:m,total:f});for(let v=0,S=h.length;v<S;v++){let T=h[v];T.onProgress&&T.onProgress(E)}x.enqueue(y),M()}},_=>{x.error(_)})}}});return new Response(g)}else throw new Xa(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{Ft.add(`file:${e}`,l);let h=en[e];delete en[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=en[e];if(h===void 0)throw this.manager.itemError(e),l;delete en[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ai=new WeakMap,Rr=class extends Vt{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=Ft.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);else{let u=ai.get(r);u===void 0&&(u=[],ai.set(r,u)),u.push({onLoad:t,onError:i})}return r}let a=lr("img");function c(){h(),t&&t(this);let u=ai.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}ai.delete(this),s.manager.itemEnd(e)}function l(u){h(),i&&i(u),Ft.remove(`image:${e}`);let d=ai.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}ai.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ft.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var fs=class extends Vt{constructor(e){super(e)}load(e,t,n,i){let s=new mt,r=new Rr(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},xi=class extends Oe{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var ba=new Ee,tc=new A,nc=new A,ps=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=lo,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pr,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;tc.setFromMatrixPosition(e.matrixWorld),t.position.copy(tc),nc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nc),t.updateMatrixWorld(),ba.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ba,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ba)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ya=class extends ps{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=hi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ms=class extends xi{constructor(e,t,n=0,i=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.distance=n,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new Ya}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ic=new Ee,Bi=new A,Ra=new A,qa=class extends ps{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new G(4,2),this._viewportCount=6,this._viewports=[new Ve(2,1,1,1),new Ve(0,1,1,1),new Ve(3,1,1,1),new Ve(1,1,1,1),new Ve(3,0,1,1),new Ve(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Bi.setFromMatrixPosition(e.matrixWorld),n.position.copy(Bi),Ra.copy(n.position),Ra.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ra),n.updateMatrixWorld(),i.makeTranslation(-Bi.x,-Bi.y,-Bi.z),ic.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ic,n.coordinateSystem,n.reversedDepth)}},gs=class extends xi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new qa}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},_i=class extends ji{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Za=class extends ps{constructor(){super(new _i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ys=class extends xi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new Za}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ln=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Aa=new WeakMap,xs=class extends Vt{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=Ft.get(`image-bitmap:${e}`);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(l=>{if(Aa.has(r)===!0)i&&i(Aa.get(r)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(l),s.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0),r}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ft.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Aa.set(c,l),Ft.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Ft.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xo="\\[\\]\\.:\\/",Th=new RegExp("["+xo+"]","g"),_o="[^"+xo+"]",bh="[^"+xo.replace("\\.","")+"]",Rh=/((?:WC+[\/:])*)/.source.replace("WC",_o),Ah=/(WCOD+)?/.source.replace("WCOD",bh),Ch=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_o),Ph=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_o),Ih=new RegExp("^"+Rh+Ah+Ch+Ph+"$"),Lh=["material","materials","bones","map"],ja=class{constructor(e,t,n){let i=n||ze.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ze=class o{constructor(e,t,n){this.path=t,this.parsedPath=n||o.parseTrackName(t),this.node=o.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new o.Composite(e,t,n):new o(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Th,"")}static parseTrackName(e){let t=Ih.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Lh.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=o.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=ja;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bp=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var Dh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nh=`#ifdef USE_ALPHAHASH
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
#endif`,Hh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fh=`#ifdef USE_AOMAP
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
#endif`,Oh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kh=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Gh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yh=`#ifdef USE_IRIDESCENCE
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
#endif`,qh=`#ifdef USE_BUMPMAP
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
#endif`,Zh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$h=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,eu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,nu=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,iu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,su=`vec3 transformedNormal = objectNormal;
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
#endif`,ru=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,au=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ou=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cu="gl_FragColor = linearToOutputTexel( gl_FragColor );",hu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uu=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,du=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,fu=`#ifdef USE_ENVMAP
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
#endif`,pu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mu=`#ifdef USE_ENVMAP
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
#endif`,gu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_u=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mu=`#ifdef USE_GRADIENTMAP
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
}`,Eu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Su=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wu=`uniform bool receiveShadow;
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
#endif`,Tu=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,bu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ru=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Au=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Iu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Lu=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Du=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Nu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ou=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ku=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gu=`#if defined( USE_POINTS_UV )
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
#endif`,Vu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zu=`#ifdef USE_MORPHTARGETS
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
#endif`,ju=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$u=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ku=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ju=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ed=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,td=`#ifdef USE_NORMALMAP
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
#endif`,nd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,id=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ad=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,od=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ld=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ud=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;

		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,md=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,yd=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,xd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_d=`#ifdef USE_SKINNING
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
#endif`,Md=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ed=`#ifdef USE_SKINNING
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
#endif`,vd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Td=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bd=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Rd=`#ifdef USE_TRANSMISSION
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
#endif`,Ad=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Id=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ld=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dd=`uniform sampler2D t2D;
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
}`,Nd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ud=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bd=`#include <common>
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
}`,Fd=`#if DEPTH_PACKING == 3200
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
}`,Od=`#define DISTANCE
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
}`,kd=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,Gd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wd=`uniform float scale;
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
}`,Xd=`uniform vec3 diffuse;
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
}`,Yd=`#include <common>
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
}`,qd=`uniform vec3 diffuse;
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
}`,Zd=`#define LAMBERT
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
}`,jd=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,$d=`#define MATCAP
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
}`,Kd=`#define MATCAP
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
}`,Jd=`#define NORMAL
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
}`,Qd=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ef=`#define PHONG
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
}`,tf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,nf=`#define STANDARD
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
}`,sf=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,rf=`#define TOON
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
}`,af=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,of=`uniform float size;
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
}`,lf=`uniform vec3 diffuse;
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
}`,cf=`#include <common>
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
}`,hf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,uf=`uniform float rotation;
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
}`,df=`uniform vec3 diffuse;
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
}`,Pe={alphahash_fragment:Dh,alphahash_pars_fragment:Nh,alphamap_fragment:Hh,alphamap_pars_fragment:Uh,alphatest_fragment:zh,alphatest_pars_fragment:Bh,aomap_fragment:Fh,aomap_pars_fragment:Oh,batching_pars_vertex:kh,batching_vertex:Gh,begin_vertex:Vh,beginnormal_vertex:Wh,bsdfs:Xh,iridescence_fragment:Yh,bumpmap_pars_fragment:qh,clipping_planes_fragment:Zh,clipping_planes_pars_fragment:jh,clipping_planes_pars_vertex:$h,clipping_planes_vertex:Kh,color_fragment:Jh,color_pars_fragment:Qh,color_pars_vertex:eu,color_vertex:tu,common:nu,cube_uv_reflection_fragment:iu,defaultnormal_vertex:su,displacementmap_pars_vertex:ru,displacementmap_vertex:au,emissivemap_fragment:ou,emissivemap_pars_fragment:lu,colorspace_fragment:cu,colorspace_pars_fragment:hu,envmap_fragment:uu,envmap_common_pars_fragment:du,envmap_pars_fragment:fu,envmap_pars_vertex:pu,envmap_physical_pars_fragment:Tu,envmap_vertex:mu,fog_vertex:gu,fog_pars_vertex:yu,fog_fragment:xu,fog_pars_fragment:_u,gradientmap_pars_fragment:Mu,lightmap_pars_fragment:Eu,lights_lambert_fragment:vu,lights_lambert_pars_fragment:Su,lights_pars_begin:wu,lights_toon_fragment:bu,lights_toon_pars_fragment:Ru,lights_phong_fragment:Au,lights_phong_pars_fragment:Cu,lights_physical_fragment:Pu,lights_physical_pars_fragment:Iu,lights_fragment_begin:Lu,lights_fragment_maps:Du,lights_fragment_end:Nu,logdepthbuf_fragment:Hu,logdepthbuf_pars_fragment:Uu,logdepthbuf_pars_vertex:zu,logdepthbuf_vertex:Bu,map_fragment:Fu,map_pars_fragment:Ou,map_particle_fragment:ku,map_particle_pars_fragment:Gu,metalnessmap_fragment:Vu,metalnessmap_pars_fragment:Wu,morphinstance_vertex:Xu,morphcolor_vertex:Yu,morphnormal_vertex:qu,morphtarget_pars_vertex:Zu,morphtarget_vertex:ju,normal_fragment_begin:$u,normal_fragment_maps:Ku,normal_pars_fragment:Ju,normal_pars_vertex:Qu,normal_vertex:ed,normalmap_pars_fragment:td,clearcoat_normal_fragment_begin:nd,clearcoat_normal_fragment_maps:id,clearcoat_pars_fragment:sd,iridescence_pars_fragment:rd,opaque_fragment:ad,packing:od,premultiplied_alpha_fragment:ld,project_vertex:cd,dithering_fragment:hd,dithering_pars_fragment:ud,roughnessmap_fragment:dd,roughnessmap_pars_fragment:fd,shadowmap_pars_fragment:pd,shadowmap_pars_vertex:md,shadowmap_vertex:gd,shadowmask_pars_fragment:yd,skinbase_vertex:xd,skinning_pars_vertex:_d,skinning_vertex:Md,skinnormal_vertex:Ed,specularmap_fragment:vd,specularmap_pars_fragment:Sd,tonemapping_fragment:wd,tonemapping_pars_fragment:Td,transmission_fragment:bd,transmission_pars_fragment:Rd,uv_pars_fragment:Ad,uv_pars_vertex:Cd,uv_vertex:Pd,worldpos_vertex:Id,background_vert:Ld,background_frag:Dd,backgroundCube_vert:Nd,backgroundCube_frag:Hd,cube_vert:Ud,cube_frag:zd,depth_vert:Bd,depth_frag:Fd,distanceRGBA_vert:Od,distanceRGBA_frag:kd,equirect_vert:Gd,equirect_frag:Vd,linedashed_vert:Wd,linedashed_frag:Xd,meshbasic_vert:Yd,meshbasic_frag:qd,meshlambert_vert:Zd,meshlambert_frag:jd,meshmatcap_vert:$d,meshmatcap_frag:Kd,meshnormal_vert:Jd,meshnormal_frag:Qd,meshphong_vert:ef,meshphong_frag:tf,meshphysical_vert:nf,meshphysical_frag:sf,meshtoon_vert:rf,meshtoon_frag:af,points_vert:of,points_frag:lf,shadow_vert:cf,shadow_frag:hf,sprite_vert:uf,sprite_frag:df},le={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Te}},envmap:{envMap:{value:null},envMapRotation:{value:new Te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Te},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0},uvTransform:{value:new Te}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}}},gc={basic:{uniforms:tt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Pe.meshbasic_vert,fragmentShader:Pe.meshbasic_frag},lambert:{uniforms:tt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new ce(0)}}]),vertexShader:Pe.meshlambert_vert,fragmentShader:Pe.meshlambert_frag},phong:{uniforms:tt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:Pe.meshphong_vert,fragmentShader:Pe.meshphong_frag},standard:{uniforms:tt([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag},toon:{uniforms:tt([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new ce(0)}}]),vertexShader:Pe.meshtoon_vert,fragmentShader:Pe.meshtoon_frag},matcap:{uniforms:tt([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Pe.meshmatcap_vert,fragmentShader:Pe.meshmatcap_frag},points:{uniforms:tt([le.points,le.fog]),vertexShader:Pe.points_vert,fragmentShader:Pe.points_frag},dashed:{uniforms:tt([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pe.linedashed_vert,fragmentShader:Pe.linedashed_frag},depth:{uniforms:tt([le.common,le.displacementmap]),vertexShader:Pe.depth_vert,fragmentShader:Pe.depth_frag},normal:{uniforms:tt([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Pe.meshnormal_vert,fragmentShader:Pe.meshnormal_frag},sprite:{uniforms:tt([le.sprite,le.fog]),vertexShader:Pe.sprite_vert,fragmentShader:Pe.sprite_frag},background:{uniforms:{uvTransform:{value:new Te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pe.background_vert,fragmentShader:Pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Te}},vertexShader:Pe.backgroundCube_vert,fragmentShader:Pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pe.cube_vert,fragmentShader:Pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pe.equirect_vert,fragmentShader:Pe.equirect_frag},distanceRGBA:{uniforms:tt([le.common,le.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pe.distanceRGBA_vert,fragmentShader:Pe.distanceRGBA_frag},shadow:{uniforms:tt([le.lights,le.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:Pe.shadow_vert,fragmentShader:Pe.shadow_frag}};gc.physical={uniforms:tt([gc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Te},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Te},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Te},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Te},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Te},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Te}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag};var Gn=(1+Math.sqrt(5))/2,Ei=1/Gn,fg=[new A(-Gn,Ei,0),new A(Gn,Ei,0),new A(-Ei,0,Gn),new A(Ei,0,Gn),new A(0,Gn,-Ei),new A(0,Gn,Ei),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];var pg=new Float32Array(16),mg=new Float32Array(9),gg=new Float32Array(4);var yg={[$a]:Ka,[Ja]:to,[Qa]:no,[Wi]:eo,[Ka]:$a,[to]:Ja,[no]:Qa,[eo]:Wi};function xc(o){let e=[];function t(i){i.computeBoundingBox(),e.push({o:{geometry:i,matrixWorld:new Ee},box:i.boundingBox})}function n(i,s,r){let a=new ct(i.map(([c,l])=>new G(c,-l)));t(new On(a,{depth:r-s,bevelEnabled:!1}).rotateX(-Math.PI/2).translate(0,s,0))}n(o.boundary,-.5,.08);for(let[i,s,r,a,c]of o.obstacles)Array.isArray(r)?n(r,i,s):t(new de(c,c,s-i,10).translate(r,(i+s)/2,a));return{solid:e,plants:new Map}}var yc=["#ff8764","#fbce66","#cb9aff"];function _c(o,e,t=1,n=0,i=0){let s,r=([l,,h])=>[l*t+n,h*t+i];function a(l,h){l.beginPath();for(let[u,d]of h)l.lineTo(u,d)}function c(l,h,u){let d=document.createElement("canvas");d.width=1260,d.height=900;let f=d.getContext("2d");f.setTransform(3,0,0,3,540,396),f.lineCap=f.lineJoin="round",f.fillStyle="#061721ed",f.fillRect(-180,-132,420,300);let p=(g,x)=>{a(f,g),f.closePath(),f.fillStyle=x,f.fill()},m=(g,x,M)=>{a(f,g),f.strokeStyle=x,f.lineWidth=M,f.stroke()};f.save(),f.translate(n,i),f.scale(t,t),p(o.boundary,"#1a4344"),m([...o.boundary,o.boundary[0]],"#538583",1);for(let{points:g,width:x}of o.roads)m(g,"#436461",x);if(o.plaza){p(o.plaza,"#516e6c"),p(o.track,"#915951"),p(o.pitch,"#366d59");for(let g of o.courts)p(g,"#427880");p(o.island,"#295345"),p(o.pond,"#247596")}else for(let g of o.lakes)p(g,"#19719a");for(let g of o.buildings)p(g.points.map(([x,M])=>[x+2,M+3]),"#102c33"),p(g.points,"#8aa6a6"),m([...g.points,g.points[0]],"#ccded5",.55);f.restore();for(let g=-180;g<=240;g+=20)m([[g,-132],[g,168]],"#d6ffff18",.45);for(let g=-120;g<168;g+=20)m([[-180,g],[240,g]],"#d6ffff18",.45);for(let g of l){let x=h.roads[g].map(r);m(x,"#0b1624",u?4:7),m(x,yc[g%3],u?2:4),f.setLineDash([.5,7]),m(x,"#fff",1.3),f.setLineDash([]);let[M,_]=x[0];f.beginPath(),f.arc(M,_,u?3:6,0,Math.PI*2),f.fillStyle=yc[g%3],f.fill()}f.textAlign="center",f.lineWidth=u?2.8:4,f.strokeStyle="#081b26";for(let[g,x,M]of e.slice(0,u?e.length:3))f.font="bold "+(u?7:15)+"px system-ui",f.strokeText(g,x,M),f.fillStyle="#edfffe",f.fillText(g,x,M);return f.font="bold "+(u?7:13)+"px system-ui",f.fillStyle="#90d9d6",f.fillText("\u2191 N",213,-104),d}return function(h,u,d,f,p,m){let g=h.canvas,x=m?3:1;if(g.width!==420*x&&(g.width=420*x,g.height=300*x),!f||!p)return;let M=f.escape?[]:p.routes||[0,1,2],_=M.join()+m;(s?.key!==_||s.config!==f)&&(s={key:_,config:f,layer:c(M,f,m)}),h.save(),h.resetTransform(),h.clearRect(0,0,g.width,g.height),h.drawImage(s.layer,0,0,g.width,g.height),h.setTransform(x,0,0,x,180*x,132*x);function y(E,v,S,T=!1){let[w,R]=r(E);h.save(),h.translate(w,R),h.fillStyle=v,h.strokeStyle="#061b27",h.lineWidth=m?1:1.8,m||(S*=1.85),h.beginPath(),T?(h.rotate(Math.PI/4),h.rect(-S,-S,2*S,2*S)):h.arc(0,0,S,0,Math.PI*2),h.fill(),h.stroke(),h.restore()}for(let[E]of p.rifts||[])y(f.rifts[E][0],"#c362ff",3,!0);for(let[,,,E]of p.towers||[])y(E,"#69acf4",2.1,!0);for(let[,E]of p.crates||[])y(E,"#ffc445",2.4,!0);for(let E of window.__campusWorld?.getRemotePlayers?.()||[]){let v=E[6]==="zombie";y(E,v?"#ff405c":"#67ff9e",v?1.9:2.7,v)}if(!f.casual){let E=f.roads[0].at(-1);if(y(E,"#47ffe3",3.7,!f.escape),f.escape){let[v,S]=r(E),T=m?7:14;h.save(),h.translate(v,S),h.strokeStyle="#47ffe3",h.lineWidth=m?1:1.5,a(h,[[0,0],[-T*2,-T*2],[-T*3,-T*2]]),h.stroke(),h.textAlign="right",h.font="bold "+T+"px system-ui",h.lineWidth=m?3:5,h.strokeStyle="#091d29",h.fillStyle="#93ffed";let w=m?"\u51FA\u751F\u70B9 \xB7 \u5546\u5E97":"\u51FA\u751F\u70B9";h.strokeText(w,-T*3,-T*1.65),h.fillText(w,-T*3,-T*1.65),h.restore(),y(f.depot,"#a6ff93",2.4)}if(m){let[v,S]=r(f.depot);h.strokeStyle="#9affbb",h.lineWidth=1,a(h,[[v,S],[52,-33],[75,-33]]),h.stroke(),h.fillStyle="#091d29",h.fillRect(52,-39,33,11),h.fillStyle="#9affbb",h.font="bold 7px system-ui",h.fillText("\u5F39\u836F\u7BB1",56,-31)}}h.translate(...r([u[0],0,-u[1]])),h.rotate(-d),m||h.scale(1.8,1.8),a(h,[[-1,0],[-11,-16],[11,-16],[1,0]]),h.fillStyle="#bcffff60",h.fill(),a(h,[[0,-7],[4,4],[0,2],[-4,4]]),h.closePath(),h.strokeStyle="#062636",h.lineWidth=2,h.stroke(),h.fillStyle="#fff",h.fill(),h.restore()}}var Mo={boundary:[[-452,-630],[895,-630],[895,488],[-452,488]],roads:[{width:22,points:[[-182.00213999889456,-643.2937199998435],[-255.96647999936408,-445.3827600000693],[-422.9069400001265,-243.5937999998515],[-460.87919999990277,-112.65036000010866],[-475.86905999938267,37.339600000200335],[-464.8498199989177,245.3666000000993],[-430.8584399990053,401.42840000011546],[-383.86763999954496,459.4986800000939],[-124.94627999918464,491.8744400001515],[22.028220000080978,502.06804000000176],[184.9980600003704,504.272960000182],[414.97596000002943,482.56724000003146],[684.9678600007252,432.862360000189],[919.9834200002044,356.11119999998095]]},{width:4.8,points:[[-196.9919999998325,-643.3158800001024],[-268.96589999891205,-451.38811999978685],[-434.8906200001977,-250.6185200000658],[-474.8738400001457,-116.67239999987373],[-489.8636999996256,37.31743999994137],[-478.8444599991607,245.344440000234],[-444.8530799992483,401.417319999986],[-397.8622799997879,470.47896000008365],[-131.94359999930612,505.8684799999327],[22.028220000080978,515.0648799999387],[184.9980600003704,517.2808800002485],[417.97188000004724,495.55300000023266],[687.963780000743,445.87028000025555]]},{width:34,points:[[359.92080000110036,-484.57271999984926],[229.93686000063747,-369.72852000008345],[154.9567800006912,-237.81003999996813],[120.9654000007788,-136.84907999986962],[119.97018000008381,-53.8377199997214],[138.9717000005163,-3.8115200000603977],[198.96192000098267,62.25852000011116],[273.9625199997107,103.3653200002476],[407.9478600002773,130.53348000006935],[599.9432400007692,150.75448000018952],[828.9567000008219,174.0003200002306],[999.9806399997311,191.1743200001709]]},{width:20,points:[[317.9163600001317,-589.633279999832],[508.9062600005377,-419.3890799998016],[654.9163200001971,-311.2261199997789],[834.9382800000086,-181.01395999992178],[954.9597599999629,-73.89251999986755]]},{width:14,points:[[235.93896000006396,-307.7137600000654],[276.93792000094675,-251.66004000003426],[310.93956000025,-210.61971999988742],[375.93666000090593,-158.53263999976122],[438.933060000781,-101.4484799998911],[513.933660000967,-55.36675999987608],[609.9364800009084,-38.2592399999254],[751.9451400004641,-33.09595999981383],[821.9388600004606,-67.02291999989143]]},{width:13,points:[[239.93010000077675,-341.71827999986846],[222.939540000516,-309.7303200000127],[193.94477999994422,-252.75695999986283],[168.95142000093415,-195.78360000010662],[151.9608600006734,-132.81595999997506],[149.96015999989254,-51.7989999999088],[163.9650600009844,-13.783520000076521]]},{width:11,points:[[163.9650600009844,-13.783520000076521],[222.9600600007558,36.29808000023189],[298.9558800001788,70.39123999988988],[312.95052000042176,86.41292000014147],[394.9484400007293,102.50107999998903]]},{width:12.5,points:[[-144.94302000031212,334.8376000001565],[-44.969579999897746,421.9818000001837],[22.028220000080978,434.059000000002],[95.00760000070443,415.1565199999382],[164.99105999985204,344.23344000013145],[279.9748799999861,344.37748000024015],[441.95976000042947,392.5865599999227],[561.9709800009929,415.7326799999794],[677.9602799997548,338.8485600001857],[764.954820000861,225.93228000011862],[805.9537800002857,142.9652400000947]]},{width:12.5,points:[[-144.94302000031212,334.8376000001565],[-215.94221999893648,179.72868000025386],[-407.876040000167,162.4549599999355],[-420.87545999971496,37.41715999992579],[-405.89585999962594,-122.56695999987102],[-379.9072799999209,-204.5368000000508],[-333.9322199999373,-310.4726800000279],[-234.96425999960877,-324.34483999995933],[-149.98068000013234,-321.23135999978985],[-98.0035199992642,-365.1524799997489],[3.970620000472991,-365.01951999976967],[97.96248000024264,-364.89763999991993],[171.94734000095195,-311.79120000008425]]},{width:10.5,points:[[-98.0035199992642,-365.1524799997489],[-109.01250000033826,-532.1723999998894],[-91.02671999938252,-626.152959999898],[-.041039999021563744,-647.0498400000438],[129.93264000059241,-623.8704799999923],[214.92648000091776,-539.7622000000155],[231.9273000005694,-462.7340400001131],[201.93732000076068,-390.7583599998148],[171.94734000095195,-311.79120000008425]]},{width:12,points:[[828.9567000008219,174.0003200002306],[824.9450399998693,62.978720000261035],[821.9388600004606,-67.02291999989143],[767.930220000639,-172.09456000000358],[734.9238000005727,-247.128319999824]]},{width:11.5,points:[[-407.876040000167,162.4549599999355],[-294.9236999989864,162.6100800001737],[-181.95083999902408,166.77616000004747],[.010260000848916206,167.0199200001406],[105.98580000068978,159.15311999992667],[200.97287999969637,138.2673199999104],[303.96276000036835,141.4029599999452],[407.9478600002773,156.52715999994342],[574.949880000301,176.7149200000688],[714.9578400005339,190.8862399999535],[829.9621800009078,202.99668000016027]]},{width:11.5,points:[[-144.94302000031212,334.8376000001565],[-158.94791999994595,224.8021199999016],[-181.95083999902408,166.77616000004747],[-181.961099999873,77.75944000018171],[-181.961099999873,-5.240839999837021],[-176.97473999992326,-106.24612000005982],[-168.97193999971591,-181.23555999975594],[-196.9714799995927,-260.2802799999992],[-234.96425999960877,-324.34483999995933]]},{width:9.8,points:[[-405.89585999962594,-122.56695999987102],[-297.92987999985314,-113.41487999998918],[-211.9613399990726,-108.2959200000019],[-176.97473999992326,-106.24612000005982]]},{width:9.8,points:[[-379.9072799999209,-204.5368000000508],[-333.92195999908836,-159.4633600000094],[-232.96356000028595,-160.32759999987434],[-168.97193999971591,-181.23555999975594]]},{width:10.8,points:[[133.98534000056657,245.20040000012528],[209.9709000005987,240.28088000010683],[339.9548400010616,246.45244000019204],[437.9583600003258,255.57128000007907],[531.9604800009444,240.668679999915],[576.9505800010819,225.7328400001498],[733.9491000001175,216.90208000008653],[764.954820000861,225.93228000011862]]},{width:10.6,points:[[239.93010000077675,-341.71827999986846],[313.92522000087695,-399.62235999987286],[361.9215000004232,-421.5718399997229],[445.92012000005354,-405.47259999974585],[516.9090600007451,-367.39063999992396],[607.9152599998878,-318.27299999985854],[654.9163200001971,-311.2261199997789]]},{width:9.6,points:[[516.9090600007451,-367.39063999992396],[558.9135000002557,-301.3316799998819],[604.91933999987,-267.27175999982506],[623.9208600003025,-217.24555999977042],[605.9248199999558,-168.26088000007786]]},{width:10.2,points:[[513.933660000967,-55.36675999987608],[512.9384400002721,-24.35383999999914],[510.94800000034013,58.63535999989011],[505.9513800009995,140.64952000019417]]},{width:7.4,points:[[171.94734000095195,-311.79120000008425],[202.93253999999763,-399.7553199998521],[226.93067999977075,-440.7291600000093],[312.9197400007911,-400.61956000011065]]},{width:8.4,points:[[222.939540000516,-309.7303200000127],[253.93500000041058,-291.6920799998138],[300.93606000071986,-255.6266799999392],[357.9406200005593,-196.55919999972298],[375.93666000090593,-158.53263999976122]]},{width:7.2,points:[[276.93792000094675,-251.66004000003426],[297.92987999985314,-229.63300000006512],[336.938400000804,-191.5842799998444],[375.93666000090593,-158.53263999976122]]},{width:8.4,points:[[414.92466000015895,-211.48395999975236],[453.9229200002609,-180.4377999998806],[494.93214000053456,-155.38591999999056],[512.9281800008812,-142.37799999992404],[550.9209600008973,-110.32356000007866]]},{width:7.2,points:[[607.9152599998878,-318.27299999985854],[623.9208600003025,-217.24555999977042],[605.9248199999558,-168.26088000007786],[559.9189800003415,-115.32063999982256],[537.9318000007402,-51.33363999998153]]},{width:8,points:[[311.9450400003359,22.403760000041473],[366.9489000008525,27.467320000168627],[392.93748000055757,33.505920000274614],[510.94800000034013,58.63535999989011]]},{width:8.2,points:[[512.9384400002721,8.631320000094433],[552.931920001069,15.678200000174058],[637.9360200007852,22.791560000243294],[758.9527199999765,28.907720000074733]]},{width:6.8,points:[[-83.98836000023948,-5.107879999857801],[-74.99033999933715,-22.104600000088226],[-58.99499999977138,-42.08183999972164],[-34.996859999998264,-57.050919999875305],[-.010259999390882513,-63.00087999973272],[34.98660000060738,-55.95400000004673],[57.97926000029463,-41.92671999987709],[75.97530000064125,-20.896879999752116],[82.98288000015361,-4.886280000023646]]},{width:8.8,points:[[-333.9322199999373,-310.4726800000279],[-229.96764000026815,-307.3259599998636],[-196.9714799995927,-260.2802799999992],[-168.97193999971591,-181.23555999975594]]},{width:28,points:[[21.617819999659105,454.0583999998944],[18.51929999990034,405.06264000007235],[16.51860000057752,368.0554400002137],[13.5124199997108,330.0399599999878],[10.01376000037908,275.03884000005456],[7.007580000970393,210.0324800001104],[3.498660000789755,132.01820000009974],[1.0054800000858677,51.99844000027127]]},{width:8,points:[[-158.94791999994595,210.8080800001204],[-31.98041999974066,210.97428000009444],[8.01306000105626,211.02967999995457],[133.98534000056657,216.19296000006614]]},{width:7.3,points:[[-149.94989999904362,249.809680000061],[-153.24335999889342,249.86507999992114],[-156.54707999959214,249.97588000003503],[-159.84053999944194,250.08668000014893],[-163.13399999929175,250.14208000000906],[-166.42745999914155,250.05344000015413],[-169.71065999960047,249.8207600001905],[-172.99386000005939,249.45512000024763],[-176.27705999906027,249.0784000001753],[-179.5397399992794,248.63520000011334],[-182.8024199994985,248.1144399999323],[-186.03432000008695,247.49396000016048],[-189.24569999897756,246.7516000001453],[-192.41604000030463,245.84304000015607],[-195.52481999945428,244.75720000006334],[-198.57203999934256,243.47192000000177],[-201.5166599994899,241.99828000010086],[-204.40997999976673,240.40275999995657],[-207.2314799999333,238.69644000009203],[-209.97089999914067,236.8682399999841],[-212.6590199999356,234.95140000002124],[-215.26505999977132,232.92375999994448],[-217.7890200001059,230.8074800000128],[-220.23089999948127,228.5803999999672],[-222.5804399999646,226.26468000006668],[-224.81711999985805,223.83816000005226],[-226.93067999977075,221.31192000005342],[-228.92111999970268,218.67487999994069],[-230.78843999965386,215.9602800001025],[-232.53263999962428,213.14595999988626],[-234.16397999900482,210.28731999993937],[-235.69272000010244,207.36220000000287],[-237.11886000000106,204.38168000020625],[-238.4321399993098,201.3568399998917],[-239.65307999972651,198.29875999997597],[-240.76115999955334,195.18528000020012],[-241.7461199993994,192.03856000003583],[-242.56692000024316,188.8475200001409],[-243.25434000025723,185.62324000025114],[-243.81864000029054,182.36571999997295],[-244.28033999912486,179.09711999995892],[-244.67021999930694,175.8285199999449],[-244.98827999937873,172.53776000006553],[-245.25503999958005,169.25807999992202],[-245.49102000015068,165.97840000017214],[-245.72699999926328,162.6765600001633],[-245.952719998985,159.3857999998903],[-246.13739999968516,156.09504000001095],[-246.25026000027503,152.8042800001316],[-246.3118199995364,149.50244000012276],[-246.3118199995364,146.20060000011392],[-246.28103999990572,142.89876000010509],[-246.21947999918632,139.61907999996157],[-246.14765999907604,136.31723999995273],[-246.06557999957488,133.0153999999439],[-246.00402000031352,129.71355999993506],[-245.952719998985,126.4228000000557],[-245.93220000020324,123.12096000004686],[-245.93220000020324,119.81912000003803],[-245.93220000020324,116.51728000002919],[-245.93220000020324,113.23760000027931],[-245.93220000020324,109.93576000027048],[-245.93220000020324,106.63392000026164],[-245.93220000020324,103.3320800002528],[-245.93220000020324,100.0413199999798],[-245.93220000020324,96.73947999997097],[-245.93220000020324,93.43763999996213],[-245.93220000020324,90.13579999995329],[-245.93220000020324,86.84504000007394],[-245.93220000020324,83.55428000019458],[-245.94245999959412,80.25244000018574],[-245.94245999959412,76.9506000001769],[-245.94245999959412,73.64876000016807],[-245.94245999959412,70.35799999989507],[-245.94245999959412,67.05615999988623],[-245.94245999959412,63.76540000000688],[-245.94245999959412,60.46355999999804],[-245.94245999959412,57.172800000118684],[-245.94245999959412,53.87096000010985],[-245.94245999959412,50.56912000010101],[-245.94245999959412,47.26728000009217],[-245.94245999959412,43.96544000008333],[-245.94245999959412,40.67468000020398],[-245.94245999959412,37.38391999993098],[-245.94245999959412,34.08207999992214],[-245.94245999959412,30.780239999913306],[-245.94245999959412,27.48948000003395],[-245.94245999959412,24.187640000025112],[-245.94245999959412,20.885800000016275],[-245.94245999959412,17.583960000007437],[-245.94245999959412,14.293200000128081],[-245.94245999959412,11.002440000248725],[-245.94245999959412,7.700600000239888],[-245.94245999959412,4.39876000023105],[-245.94245999959412,1.0969200002222124],[-245.94245999959412,-2.193840000050784],[-245.94245999959412,-5.495680000059622],[-245.94245999959412,-8.79752000006846],[-245.94245999959412,-12.099360000077297],[-245.94245999959412,-15.379039999827171],[-245.94245999959412,-18.68087999983601],[-245.94245999959412,-21.982719999844846],[-245.94245999959412,-25.284559999853684],[-245.94245999959412,-28.586399999862522],[-245.94245999959412,-31.877159999741878],[-245.94245999959412,-35.178999999750715],[-245.94245999959412,-38.48083999975955],[-245.94245999959412,-41.77160000003255],[-245.94245999959412,-45.062359999911905],[-245.94245999959412,-48.36419999992074],[-245.94245999959412,-51.66603999992958],[-245.9732399992248,-54.96787999993842],[-246.02453999909528,-58.258639999817774],[-246.09635999920556,-61.56047999982661],[-246.17844000016476,-64.86231999983545],[-246.25026000027503,-68.14199999997896],[-246.3015600001455,-71.4438399999878],[-246.32207999892728,-74.74567999999664],[-246.3015600001455,-78.04752000000548],[-246.21947999918632,-81.33827999988483],[-246.07583999896576,-84.64011999989367],[-245.81933999961336,-87.93087999977303],[-245.50127999954157,-91.19947999978706],[-245.1319199995993,-94.47915999993057],[-244.67021999930694,-97.7477599999446],[-244.14695999975322,-101.00527999982916],[-243.53135999984943,-104.24063999984838],[-242.85419999922624,-107.46491999973813],[-242.1052199999508,-110.67811999989203],[-241.30493999934686,-113.88023999991645],[-240.44309999948155,-117.06020000007555],[-239.54021999913664,-120.22908000010517],[-238.58603999892125,-123.37579999987582],[-237.58056000029342,-126.52252000004012],[-236.53403999972795,-129.64707999994545],[-235.44648000014092,-132.7605599997213],[-234.30761999922538,-135.85188000002546],[-233.14823999952807,-138.9321199998065],[-231.9170399997205,-142.0012799998517],[-230.65506000028222,-145.0371999999021],[-229.33152000012456,-148.062039999823],[-227.9566800000964,-151.05363999974912],[-226.54079999958867,-154.0341599999394],[-225.07361999921045,-156.9814399997412],[-223.56539999981067,-159.90656000007135],[-222.01613999993128,-162.82059999987837],[-220.4258399995723,-165.71247999982006],[-218.82527999982244,-168.5932800000259],[-217.19393999898386,-171.4519199999728],[-215.54207999936352,-174.2994799997902],[-213.86969999950338,-177.14704000000125],[-212.17679999940344,-179.97243999995334],[-210.44286000028194,-182.76459999991062],[-208.67814000007172,-185.5567599998679],[-206.9031599990126,-188.33784000008933],[-205.1179200000206,-191.0967600000518],[-203.3018999999399,-193.8445999998848],[-201.4653599996194,-196.59244000011142],[-199.61855999990803,-199.3181200000791],[-197.77176000019665,-202.04380000004676],[-195.90444000024547,-204.75839999988494],[-194.02685999944538,-207.4619199999873],[-192.1390199992544,-210.17651999982547],[-190.25117999906342,-212.88003999992782],[-188.36334000033048,-215.5613999997712],[-186.4652399992906,-218.26491999987354],[-184.56713999970873,-220.96843999997589],[-182.67929999951775,-223.64979999981927],[-180.7606799996961,-226.34223999979213],[-178.83179999902552,-229.02360000002915],[-176.88239999957318,-231.66063999974824],[-174.90221999903213,-234.30875999999046],[-172.89126000031843,-236.91256000010839],[-170.8290000002762,-239.48311999983787],[-168.7462199999942,-242.03152000009567],[-166.60187999899279,-244.53559999983554],[-164.38571999933913,-246.97319999997944],[-162.0772199993354,-249.33324000000425],[-159.6968999992214,-251.6046399997805],[-157.255019999846,-253.82064000009024],[-154.78235999938192,-256.00340000001154],[-152.29943999952695,-258.15291999993804],[-149.8062600002811,-260.313519999994],[-147.333599999817,-262.4962799999153],[-144.9122399992234,-264.7233599999609],[-142.5319199991094,-267.0058399998666],[-140.24393999934546,-269.3769600000209],[-138.07907999956228,-271.847799999766],[-136.04759999915075,-274.4515999998839],[-134.15975999895977,-277.15511999998625],[-132.40529999959847,-279.94727999994353],[-130.75343999997813,-282.79483999976094],[-129.18365999985895,-285.6867200000963],[-127.65492000021936,-288.61184000003277],[-126.16721999960134,-291.5591199998346],[-124.68977999983224,-294.4953199999006],[-123.19181999982334,-297.43151999996655],[-121.63229999909504,-300.33448000003773],[-119.9804399994747,-303.2042000001141],[-118.33883999924524,-306.040679999802],[-116.76905999912606,-308.9436399998732],[-115.20953999985579,-311.8465999999444],[-113.61923999949681,-314.7273999997566],[-111.94685999963667,-317.57495999996763],[-110.12058000016509,-320.3227999998006],[-108.09935999914444,-322.91551999978907],[-105.84215999901119,-325.31987999993817],[-103.37975999939601,-327.5247999997248],[-100.80449999919097,-329.55243999980155],[-98.10611999900516,-331.45820000002857],[-95.32565999931819,-333.21991999975324],[-92.48363999891183,-334.87083999975766],[-89.5595399990043,-336.39987999991234],[-86.59440000007521,-337.8292000000826],[-83.56769999896869,-339.1366400000095],[-80.47944000005884,-340.31111999995716],[-77.33987999982048,-341.29724000006547],[-74.13876000032076,-342.061759999946],[-70.89660000034144,-342.6600799998525],[-67.63392000012232,-343.12543999977976],[-64.3507199996634,-343.4799999999868],[-61.077780000053394,-343.77915999994],[-57.78432000020359,-344.033999999769],[-54.501119999744674,-344.2555999999968],[-51.197399999045956,-344.3220799999864],[-47.903939999196155,-344.2999199997274],[-44.61047999934635,-344.2112799998725],[-41.30676000010567,-344.1115599998881],[-38.02355999964675,-344.0672399997638]]},{width:8.6,points:[[133.98534000056657,216.19296000006614],[119.98044000093273,167.17503999998513],[90.99593999975184,138.13435999993118],[58.99499999977138,141.09272000025612],[25.003619999858984,136.0513199999943]]},{width:18,points:[[-61.98065999894027,91.91967999993693],[-34.98659999914935,85.96972000007952],[1.0054800000858677,85.00576000023017]]},{width:8.8,points:[[-61.98065999894027,91.91967999993693],[-46.990799999460364,72.95072000027716],[-40.98870000003387,53.94852000022894],[-50.992199999564036,41.94888000013606],[-77.97599999996407,39.899080000193976],[-83.98836000023948,17.883119999960684],[-83.98836000023948,-5.107879999857801]]},{width:7.8,points:[[82.98288000015361,-4.886280000023646],[96.97752000039657,-8.875079999793911],[111.97764000072539,1.1412399999528589],[116.98452000091493,10.160360000249113]]},{width:6.4,points:[[-168.97193999971591,-181.23555999975594],[-111.98790000011627,-147.16455999996327],[-124.97706000027335,-98.16879999974759],[-138.97169999905827,-74.19167999982079],[-142.97309999916195,-35.1900799998802],[-162.96984000028942,-5.207599999842216],[-152.96633999930123,27.79972000011668],[-161.96436000020356,62.790360000028045],[-155.96225999931903,110.80000000013541],[-116.97426000006601,150.85420000017393],[-72.97937999916542,144.91532000005236],[-20.991959998906395,142.98739999996002],[-18.991259999583576,97.98043999990824],[-37.99278000001607,80.96156000020613]]},{width:9.2,points:[[-155.97252000016795,-5.207599999842216],[-181.961099999873,-5.240839999837021],[-204.95375999956025,2.7256799999676673],[-207.94967999957805,37.716320000272674]]},{width:4.6,points:[[470.91348000052164,-366.4266800000746],[440.9235000007129,-306.46171999999865],[419.9212800009576,-269.4877599997412],[392.92721999970865,-227.5167199997398],[366.9386400000036,-191.53996000011375],[359.9413199998821,-170.55444000011306]]},{width:4.6,points:[[516.9193200001359,-333.37503999999143],[490.9102200001911,-319.40316000007556],[461.92572000046823,-280.4458799998656],[439.91802000062705,-247.46071999977204],[414.92466000015895,-211.48395999975236],[397.9238400005073,-180.50427999987022],[388.9360800004539,-146.5219199999325]]},{width:6,points:[[392.92721999970865,-227.5167199997398],[403.9259399999338,-219.50587999981082],[414.92466000015895,-211.48395999975236]]},{width:4.6,points:[[-101.99465999997699,-192.1493599997561],[-133.98533999910853,-228.19259999976538],[-151.98137999945516,-290.2184399999129],[-177.98022000000913,-317.2536399997554],[-216.96821999926215,-372.3212400000719],[-268.96589999891205,-424.38615999993914]]},{width:8.6,points:[[0,85.00576000023017],[40.98870000003387,88.06384000014589],[72.98964000001433,86.11376000018822],[86.98428000025729,85.11655999995043],[77.97599999996407,41.106800000136445],[82.98288000015361,-4.886280000023646]]},{width:14,points:[[156.96774000086293,-16.797279999867953],[163.9650600009844,-13.783520000076521],[180.96588000063605,-29.760879999810186],[193.95504000079313,-41.749439999773585],[168.95142000093415,-195.78360000010662]]},{width:10,points:[[-407.8862999995579,37.43932000018475],[-298.9250999990901,37.594440000029294],[-259.9370999998371,37.64983999988942],[-207.94967999957805,37.716320000272674],[-181.961099999873,37.76064000000332]]},{width:8.2,points:[[-291.9277799989686,10.603559999917422],[-291.9277799989686,-52.397319999815295],[-283.9454999990011,-96.39599999989343],[-232.96356000028595,-160.32759999987434]]},{width:8.8,points:[[253.96578000004126,232.3475999999033],[253.96578000004126,267.34931999994416],[253.97604000089018,344.34424000024535]]},{width:8.8,points:[[303.96276000036835,141.4029599999452],[303.96276000036835,228.40312000025733],[373.96673999975576,246.48568000018685],[373.96673999975576,362.5043599999003]]},{width:9,points:[[554.9531400006316,175.69555999996567],[559.9395000005813,208.70287999992456],[551.9572200006138,240.69084000017398],[547.9558200005101,312.69976000007347]]},{width:8.2,points:[[303.96276000036835,141.4029599999452],[381.9490199997233,151.4968400002047],[405.95742000034534,155.51887999996978]]},{width:7.4,points:[[411.92874000014115,-123.48659999998972],[438.933060000781,-101.4484799998911],[488.93004000110807,-67.38855999983429],[513.933660000967,-55.36675999987608]]},{width:6.2,points:[[313.92522000087695,-399.62235999987286],[269.94060000082527,-362.67055999987434],[239.93010000077675,-341.71827999986846],[253.93500000041058,-291.6920799998138]]},{width:6.2,points:[[422.9172000009754,-407.5002399998226],[396.91836000042144,-379.52323999999606],[356.92488000108256,-335.5688800000422],[315.9361800010487,-295.6143999999881],[268.9351200007394,-261.6652800000452]]},{width:6.4,points:[[239.93010000077675,-341.71827999986846],[202.93253999999763,-399.7553199998521],[289.92708000110383,-469.65903999994936]]},{width:6.6,points:[[573.9136200005845,-337.31952000003105],[535.9208400005684,-302.351039999985],[490.92048000104,-253.4106800000231],[453.9229200002609,-180.4377999998806]]},{width:6.8,points:[[609.9364800009084,-38.2592399999254],[634.9298399999185,-106.23503999993034],[657.9225000010638,-148.20607999993172],[703.9283400006781,-175.1526399999193]]},{width:7.2,points:[[438.933060000781,-101.4484799998911],[417.94110000041655,-60.47463999973388],[392.93748000055757,33.505920000274614],[394.9484400007293,102.50107999998903]]},{width:7.4,points:[[751.9451400004641,-33.09595999981383],[758.9527199999765,28.907720000074733],[757.9472399998906,68.91759999998897],[824.9450399998693,62.978720000261035]]},{width:7.2,points:[[97.96248000024264,-364.89763999991993],[136.9504800009537,-398.84675999986285],[198.93113999989396,-399.76639999998156]]}],buildings:[{id:"library-main",points:[[-70.9786799998426,32.90759999997448],[-20.991959998906395,32.98516000009357],[-21.00221999975531,16.97455999997146],[20.99196000036443,17.02996000022523],[20.99196000036443,33.0405599999537],[40.98870000003387,33.062720000212664],[40.98870000003387,77.06139999989716],[68.98823999991066,77.10572000002145],[68.98823999991066,32.09875999996967],[70.9786799998426,32.09875999996967],[71.98415999992847,16.099239999977044],[71.75844000020675,10.448440000072878],[71.09154000043247,4.841959999899359],[69.99371999999653,-.7091200000203912],[68.45472000096606,-6.149399999826244],[66.50532000005569,-11.456720000046516],[64.1352600007906,-16.597839999899122],[61.37531999988539,-21.539519999782897],[58.22550000025615,-26.248520000096676],[54.73710000031531,-30.691600000058372],[50.889599999823076,-34.83552000006682],[46.74456000095688,-38.691359999857866],[42.301980000800654,-42.192639999835535],[37.61316000068291,-45.33935999999983],[32.66783999975473,-48.10936000009178],[27.53784000104247,-50.480479999852435],[22.243680000411814,-52.44163999993958],[16.79562000016972,-53.992839999959585],[11.255220001035582,-55.10083999991764],[5.6430000003331315,-55.776719999943225],[-.010259999390882513,-56.00939999990686],[-5.653259999724014,-55.78780000007271],[-11.26547999896843,-55.134079999912444],[-16.816139998951485,-54.03716000008387],[-22.253939999802697,-52.49703999979971],[-27.548099998975317,-50.55803999997153],[-32.68835999999453,-48.19799999994672],[-37.62342000007379,-45.439079999984244],[-42.31224000019154,-42.30343999994943],[-46.75481999888973,-38.813240000101246],[-50.89985999921396,-34.96848000004604],[-54.74735999970619,-30.835639999773434],[-58.23575999964703,-26.40363999994122],[-61.385579999276274,-21.69464000002108],[-64.13525999933256,-16.77512000000263],[-66.50532000005569,-11.633999999756384],[-68.46497999889891,-6.337760000059234],[-70.00397999938741,-.8974799998597405],[-71.09153999897444,4.65360000006001],[-71.75844000020675,10.260080000233529],[-71.98415999992847,15.910880000137695]]},{id:"library-annex",points:[[70.98894000069151,77.10572000002145],[104.98032000060391,77.15004000014574],[104.98032000060391,49.150880000060226],[70.9786799998426,49.10655999993594]]},{id:"dexin-pavilion",points:[[-150.46289999920646,-9.706080000057682],[-135.47303999972655,-9.683919999798718],[-135.47303999972655,-24.67515999981771],[-150.47316000005537,-24.697320000076672]]},{id:"admin-west",points:[[-129.95315999937418,278.85036000011496],[-51.977159999410105,278.9500800000994],[-51.977159999410105,220.94628000011056],[-129.9634200002231,220.84656000012615]]},{id:"admin-east",points:[[55.003860000516624,279.0941200002081],[132.99011999987158,279.1938400001925],[132.99011999987158,221.19004000020368],[54.99359999966771,221.09032000021926]]},{id:"motto-tower",points:[[-84.97332000008555,96.89460000020915],[-74.98007999994627,96.905679999945],[-74.98007999994627,86.91152000006355],[-84.97332000008555,86.90043999993406]]},{id:"performing-arts",points:[[505.19214000087516,370.68140000019696],[581.9266800001827,384.7308400002319],[593.3871000007002,321.77428000022985],[516.6525599999346,307.7137600000654]]},{id:"gymnasium",points:[[-48.006539998937114,-250.07560000001945],[47.96549999991555,-249.94264000004023],[47.96549999991555,-325.95143999983947],[-48.006539998937114,-326.0843999998187]]},{id:"wenqing",points:[[159.9841799996625,311.2371999999084],[241.98209999997005,311.3369199998928],[241.98209999997005,259.32740000027934],[159.9841799996625,259.2276799999013]]},{id:"wenxin",points:[[272.96730000047376,311.3812400000171],[356.9659200001041,311.4809600000015],[356.9659200001041,259.4714399999944],[272.96730000047376,259.37172000001]]},{id:"wenjun-west",points:[[212.9770800000074,216.29268000005055],[288.9626400000395,216.3813199999055],[288.9626400000395,172.382640000221],[212.9668200006165,172.28292000023657]]},{id:"wenjun-east",points:[[309.96485999979484,216.4145599999003],[387.9613799999987,216.50320000014887],[387.9613799999987,172.50452000007073],[309.95460000040396,172.4048000000863]]},{id:"wenyi",points:[[398.62151999991227,353.39660000014277],[481.2555600003634,368.53188000027046],[489.85344000023474,321.30891999990894],[407.19888000100184,306.1847199999107]]},{id:"arts-music",points:[[631.9544400001405,280.78935999994314],[705.9598200010896,280.86692000006224],[705.9598200010896,234.87383999990215],[631.9441800007496,234.7962800001767]]},{id:"wenyuan",points:[[117.9900000010008,216.1708000002008],[205.96950000049503,216.28159999992107],[205.96950000049503,164.28316000004344],[117.97974000015188,164.17235999992954]]},{id:"wenji",points:[[443.9604599997523,225.5777199999116],[521.9569799999562,225.66636000016018],[521.9467200005653,179.66220000026425],[443.9604599997523,179.57356000001568]]},{id:"science-south",points:[[-390.88547999990624,132.47247999989753],[-300.91553999902203,132.6054400002704],[-300.91553999902203,82.60140000008107],[-390.88547999990624,82.46844000010185]]},{id:"science-north",points:[[-390.8957399992971,-10.537079999927812],[-300.92579999987095,-10.415200000078073],[-300.92579999987095,-58.41376000005596],[-390.8957399992971,-58.5356399999057]]},{id:"science-lab",points:[[-249.9130800000671,337.6851599999739],[-161.94383999996376,337.8070400002173],[-161.94383999996376,285.79752000021017],[-249.923339999458,285.6756399999668]]},{id:"electronic-info",points:[[-394.8868800000099,265.4657199999761],[-300.90527999963115,265.6097600000848],[-300.90527999963115,209.61143999991378],[-394.8868800000099,209.47847999993456]]},{id:"innovation-bldg",points:[[-294.9236999989864,72.60724000019962],[-224.9402399998388,72.70696000018404],[-224.9504999992297,2.703520000102344],[-294.93395999983534,2.6038000001179284]]},{id:"engineering-complex",points:[[-348.6142800001943,-238.55239999998332],[-253.8631800003003,-186.63151999983114],[-221.27742000004673,-246.26407999995905],[-316.0285199999407,-298.17387999998175]]},{id:"commercial-center",points:[[179.50896000110674,-134.3449999997361],[211.27392000051657,-10.315480000093658],[300.39228000092635,-33.0405599999537],[268.6273200000585,-157.0700799999898]]},{id:"juyuan-dorms-1",points:[[253.63746000057859,-292.2571599997255],[288.87029999968945,-251.2944000000914],[300.2383799998569,-261.06695999974505],[264.9952799998971,-302.0297199997728]]},{id:"juyuan-dorms-2",points:[[339.97535999984336,-265.62083999982065],[348.3680400002328,-256.62387999978336],[376.6035600006802,-282.93887999986964],[388.47438000016155,-270.19687999976156],[360.2388599997141,-243.88188000006892],[368.63154000010354,-234.87383999990215],[407.876040000167,-271.4599999999578],[379.23012000075573,-302.2069999998763]]},{id:"juyuan-dorms-3",points:[[353.87765999973624,-322.4723199997271],[345.50550000104465,-331.4914400000234],[317.23920000096655,-305.2207600000614],[305.3786400008761,-317.9738399999053],[333.6449400009542,-344.2445199998673],[325.2727800008046,-353.2636399997699],[285.97698000087064,-316.7439600000975],[314.5818599998023,-285.9526400000547]]},{id:"juyuan-dorms-4",points:[[390.96756000086543,-312.56680000009425],[399.3602399997968,-303.5587599999275],[427.59576000024424,-329.87376000001376],[439.4665799997256,-317.14284000003516],[411.2310600007362,-290.8278399999489],[419.6237399996676,-281.8197999997821],[458.86823999973103,-318.40595999983776],[430.22232000031977,-349.1418800000204]]},{id:"juyuan-dorms-5",points:[[404.8698600007583,-369.40719999987124],[396.4977000006087,-378.43739999990333],[368.2314000005306,-352.16671999994134],[356.3708400004401,-364.91979999978525],[384.63714000051823,-391.19047999974725],[376.2649800003686,-400.198519999914],[336.9691800004347,-363.68991999997746],[365.5740600008244,-332.8985999999347]]},{id:"juyuan-canteen",points:[[298.52496000097517,-220.8797999997273],[336.79476000058344,-177.2578399997215],[365.34834000110266,-202.29863999987572],[327.0682800006455,-245.931680000011]]},{id:"zhuyuan-dorms-1",points:[[403.27956000039933,50.990159999903995],[401.5661400000596,63.178160000229866],[439.8154200008861,68.57411999991143],[437.40431999968337,85.8035200001055],[399.1652999997058,80.40756000003029],[397.4518800008241,92.58448000022668],[450.6089400001713,100.09672000023357],[456.43661999974654,58.513480000040374]]},{id:"zhuyuan-dorms-2",points:[[374.33609999969804,91.26596000017031],[376.17264000001853,79.11120000023288],[338.0054400001512,73.27204000009573],[340.61147999998695,56.06480000016063],[378.7889400007032,61.91504000003363],[380.63574000041456,49.7602800000962],[327.5607600005685,41.62755999992385],[321.261119999852,83.14432000012744]]},{id:"zhuyuan-dorms-3",points:[[417.30498000027296,-16.808359999997435],[414.63737999971784,-4.797639999775072],[452.3326199999019,3.6342399999568897],[448.5466800001291,20.619880000057833],[410.851439999945,12.17692000019639],[408.173579999999,24.187640000025112],[460.5714000006799,35.92136000015955],[469.70280000095386,-5.074639999862995]]},{id:"zhuyuan-dorms-4",points:[[383.7958200008927,19.63375999994952],[386.37108000109777,7.6119599999913135],[348.6040200008034,-.50968000005156],[352.2463200003557,-17.528559999753668],[390.00311999980113,-9.395839999974953],[392.5783800000062,-21.417639999933158],[340.0984799998241,-32.70816000000565],[331.30565999986175,8.343240000270669]]},{id:"zhuyuan-dorms-5",points:[[400.50936000010324,-52.91807999999634],[404.4902399999671,-64.54100000001688],[367.96464000032927,-77.13896000001625],[373.6281600009022,-93.58168000007083],[410.15376000054005,-80.9947999998073],[414.1346400004039,-92.62879999995732],[363.3784199999525,-110.12412000010983],[349.73262000087004,-70.4133999997552]]},{id:"lanyuan-dorms-1",points:[[493.0443000003436,-143.95135999980937],[486.9395999997181,-133.27023999977285],[520.4795400001871,-114.0685999997558],[511.8406199998361,-98.9776399997524],[478.3109400002161,-118.16820000003361],[472.2062400010486,-107.49815999973293],[518.8174199997178,-80.80643999996795],[539.6554800004708,-117.2485599999149]]},{id:"lanyuan-dorms-2",points:[[446.1253200009935,-122.63343999986063],[452.4660000007316,-133.1594400000526],[419.3467200000754,-153.08127999982588],[428.3037000004981,-167.99495999972578],[461.4229799996963,-148.0731199999525],[467.7534000000435,-158.6101999998803],[421.7373000010383,-186.31020000001257],[400.1092200005303,-150.31127999973393]]},{id:"lanyuan-dorms-3",points:[[514.231200000799,-167.89523999974136],[559.3957200007878,-138.24516000004508],[567.613979999868,-150.78771999979068],[522.4494599998792,-180.42671999975113]]},{id:"lanyuan-dorms-4",points:[[484.569540000453,-180.1940399997875],[492.30558000045903,-189.74500000000063],[462.2950800004105,-214.0877599998703],[473.2425000007652,-227.60535999998837],[503.2530000008137,-203.25151999998923],[510.9993000002106,-212.80247999980872],[469.28213999968307,-246.6408000000314],[442.85237999992546,-214.03236000001016]]},{id:"lanyuan-dorms-5",points:[[529.5596400005905,-233.93203999991812],[537.5829600010377,-243.23924000003814],[508.3214400002646,-268.4684000000317],[519.6690000001922,-281.6535999998081],[548.9407800003562,-256.4244399998145],[556.9641000008033,-265.73163999993454],[516.2831999999923,-300.799839999965],[488.87873999977955,-269.0002399999486]]},{id:"lanyuan-canteen",points:[[538.4653199996848,-211.09615999994418],[594.4644000008964,-165.75679999994435],[623.377080000509,-201.5008800000004],[567.3882600001463,-246.84024000000022]]},{id:"meiyuan-dorms-1",points:[[742.434120000857,121.21520000021349],[796.2683400008274,125.59180000018557],[797.4585000001554,110.64487999989723],[743.624280000185,106.26827999992514]]},{id:"meiyuan-dorms-2",points:[[676.6162200008154,81.01696000006626],[675.7646400003409,93.29360000024707],[714.3012000001505,96.00820000008525],[713.0905200005827,113.37056000025854],[674.564220000164,110.65596000002671],[673.7126399996896,122.92152000007803],[727.2698400000678,126.68872000001414],[730.1734199997355,84.79524000013186]]},{id:"meiyuan-dorms-3",points:[[608.6232000001417,75.95339999993911],[607.7716199996672,88.21895999999043],[646.2979200000859,90.93356000022226],[645.0872400005181,108.28484000026606],[606.5609400000994,105.57024000003423],[605.709360001083,117.84688000021504],[659.2665600000032,121.61408000015115],[662.1701399996709,79.72060000026886]]},{id:"meiyuan-dorms-4",points:[[587.2311000002043,117.5809600002566],[588.1032000009185,105.30432000007579],[549.5769000004998,102.53431999998384],[550.8081000003074,85.1719600002042],[589.3344000007261,87.95304000003199],[590.2064999999823,75.68747999998067],[536.6493000010621,71.82056000006014],[533.684160000675,113.71403999994243]]},{id:"meiyuan-dorms-5",points:[[682.4849400008702,55.43324000025933],[736.3499400004713,59.26692000018505],[737.4067200004276,44.30892000016087],[683.5314599999776,40.45307999997618]]},{id:"meiyuan-dorms-6",points:[[610.4186999999826,50.07052000017893],[664.252919999953,54.44712000015102],[665.4533400001299,39.500200000256314],[611.6191200001595,35.112520000154746]]},{id:"meiyuan-dorms-7",points:[[542.4256800007669,45.99308000016009],[596.2599000007373,50.36968000013218],[597.4603200009142,35.422760000237474],[543.6261000009438,31.046160000265388]]},{id:"meiyuan-dorms-8",points:[[743.4601199997246,23.489600000134203],[744.2091000004581,11.201880000217557],[705.6622799997996,8.830760000063265],[706.708800000365,-8.54267999984586],[745.2658800004144,-6.160479999955726],[746.004600000299,-18.42604000000705],[692.426879999681,-21.75003999988121],[689.8721399997157,20.165600000260042]]},{id:"meiyuan-dorms-9",points:[[617.6109600001951,-27.046279999972],[616.7593799997206,-14.780719999920677],[655.2856800001393,-12.066120000082492],[654.0955200008113,5.2962400000907905],[615.5692200003926,2.581640000252605],[614.7176399999182,14.85828000003977],[668.2543200000566,18.62547999997588],[671.1681600005733,-23.27908000003589]]},{id:"meiyuan-dorms-10",points:[[598.0451399997293,14.825040000044964],[599.5328400003473,2.6148800002474104],[561.1912200006287,-2.0830399999368865],[563.2945199996925,-19.356759999861595],[601.6258800000202,-14.66991999980678],[603.1135800006382,-26.868999999868493],[549.8231400004613,-33.395119999767076],[544.7649600004013,8.2878400000169]]},{id:"meiyuan-canteen",points:[[756.9520200006536,50.91260000017854],[814.9415400003392,50.97908000016815],[814.9415400003392,12.974680000071714],[756.9520200006536,12.919280000211586]]},{id:"campus-clinic",points:[[441.908460000559,-42.71340000001658],[481.7788199999171,-29.450639999727457],[489.9560399999757,-54.125799999938806],[450.0856800006176,-67.37748000009844]]},{id:"parcel-stations",points:[[430.3659600005403,-389.3068799997792],[462.76704000009374,-373.6065199997398],[471.46751999970604,-391.6115199999439],[439.0459199999128,-407.31187999998326]]},{id:"central-parcel-station",points:[[494.1113399996908,-63.433000000058826],[526.7791800009036,-54.00392000008907],[531.7552800000044,-71.2997999998791],[499.0771800008588,-80.73995999997834]]}],obstacles:[[0,26,[[-70.9786799998426,32.90759999997448],[-20.991959998906395,32.98516000009357],[-21.00221999975531,16.97455999997146],[20.99196000036443,17.02996000022523],[20.99196000036443,33.0405599999537],[40.98870000003387,33.062720000212664],[40.98870000003387,77.06139999989716],[68.98823999991066,77.10572000002145],[68.98823999991066,32.09875999996967],[70.9786799998426,32.09875999996967],[71.98415999992847,16.099239999977044],[71.75844000020675,10.448440000072878],[71.09154000043247,4.841959999899359],[69.99371999999653,-.7091200000203912],[68.45472000096606,-6.149399999826244],[66.50532000005569,-11.456720000046516],[64.1352600007906,-16.597839999899122],[61.37531999988539,-21.539519999782897],[58.22550000025615,-26.248520000096676],[54.73710000031531,-30.691600000058372],[50.889599999823076,-34.83552000006682],[46.74456000095688,-38.691359999857866],[42.301980000800654,-42.192639999835535],[37.61316000068291,-45.33935999999983],[32.66783999975473,-48.10936000009178],[27.53784000104247,-50.480479999852435],[22.243680000411814,-52.44163999993958],[16.79562000016972,-53.992839999959585],[11.255220001035582,-55.10083999991764],[5.6430000003331315,-55.776719999943225],[-.010259999390882513,-56.00939999990686],[-5.653259999724014,-55.78780000007271],[-11.26547999896843,-55.134079999912444],[-16.816139998951485,-54.03716000008387],[-22.253939999802697,-52.49703999979971],[-27.548099998975317,-50.55803999997153],[-32.68835999999453,-48.19799999994672],[-37.62342000007379,-45.439079999984244],[-42.31224000019154,-42.30343999994943],[-46.75481999888973,-38.813240000101246],[-50.89985999921396,-34.96848000004604],[-54.74735999970619,-30.835639999773434],[-58.23575999964703,-26.40363999994122],[-61.385579999276274,-21.69464000002108],[-64.13525999933256,-16.77512000000263],[-66.50532000005569,-11.633999999756384],[-68.46497999889891,-6.337760000059234],[-70.00397999938741,-.8974799998597405],[-71.09153999897444,4.65360000006001],[-71.75844000020675,10.260080000233529],[-71.98415999992847,15.910880000137695]]],[0,21.5,[[70.98894000069151,77.10572000002145],[104.98032000060391,77.15004000014574],[104.98032000060391,49.150880000060226],[70.9786799998426,49.10655999993594]]],[0,10,[[-150.46289999920646,-9.706080000057682],[-135.47303999972655,-9.683919999798718],[-135.47303999972655,-24.67515999981771],[-150.47316000005537,-24.697320000076672]]],[0,24.6,[[-129.95315999937418,278.85036000011496],[-51.977159999410105,278.9500800000994],[-51.977159999410105,220.94628000011056],[-129.9634200002231,220.84656000012615]]],[0,24.6,[[55.003860000516624,279.0941200002081],[132.99011999987158,279.1938400001925],[132.99011999987158,221.19004000020368],[54.99359999966771,221.09032000021926]]],[0,42,[[-84.97332000008555,96.89460000020915],[-74.98007999994627,96.905679999945],[-74.98007999994627,86.91152000006355],[-84.97332000008555,86.90043999993406]]],[0,23.5,[[505.19214000087516,370.68140000019696],[581.9266800001827,384.7308400002319],[593.3871000007002,321.77428000022985],[516.6525599999346,307.7137600000654]]],[0,24.2,[[-48.006539998937114,-250.07560000001945],[47.96549999991555,-249.94264000004023],[47.96549999991555,-325.95143999983947],[-48.006539998937114,-326.0843999998187]]],[0,20.8,[[159.9841799996625,311.2371999999084],[241.98209999997005,311.3369199998928],[241.98209999997005,259.32740000027934],[159.9841799996625,259.2276799999013]]],[0,20.8,[[272.96730000047376,311.3812400000171],[356.9659200001041,311.4809600000015],[356.9659200001041,259.4714399999944],[272.96730000047376,259.37172000001]]],[0,20.8,[[212.9770800000074,216.29268000005055],[288.9626400000395,216.3813199999055],[288.9626400000395,172.382640000221],[212.9668200006165,172.28292000023657]]],[0,20.8,[[309.96485999979484,216.4145599999003],[387.9613799999987,216.50320000014887],[387.9613799999987,172.50452000007073],[309.95460000040396,172.4048000000863]]],[0,24.5,[[398.62151999991227,353.39660000014277],[481.2555600003634,368.53188000027046],[489.85344000023474,321.30891999990894],[407.19888000100184,306.1847199999107]]],[0,21.2,[[631.9544400001405,280.78935999994314],[705.9598200010896,280.86692000006224],[705.9598200010896,234.87383999990215],[631.9441800007496,234.7962800001767]]],[0,29.5,[[117.9900000010008,216.1708000002008],[205.96950000049503,216.28159999992107],[205.96950000049503,164.28316000004344],[117.97974000015188,164.17235999992954]]],[0,29.5,[[443.9604599997523,225.5777199999116],[521.9569799999562,225.66636000016018],[521.9467200005653,179.66220000026425],[443.9604599997523,179.57356000001568]]],[0,24.4,[[-390.88547999990624,132.47247999989753],[-300.91553999902203,132.6054400002704],[-300.91553999902203,82.60140000008107],[-390.88547999990624,82.46844000010185]]],[0,25,[[-390.8957399992971,-10.537079999927812],[-300.92579999987095,-10.415200000078073],[-300.92579999987095,-58.41376000005596],[-390.8957399992971,-58.5356399999057]]],[0,28.6,[[-249.9130800000671,337.6851599999739],[-161.94383999996376,337.8070400002173],[-161.94383999996376,285.79752000021017],[-249.923339999458,285.6756399999668]]],[0,24.6,[[-394.8868800000099,265.4657199999761],[-300.90527999963115,265.6097600000848],[-300.90527999963115,209.61143999991378],[-394.8868800000099,209.47847999993456]]],[0,34.8,[[-294.9236999989864,72.60724000019962],[-224.9402399998388,72.70696000018404],[-224.9504999992297,2.703520000102344],[-294.93395999983534,2.6038000001179284]]],[0,24.5,[[-348.6142800001943,-238.55239999998332],[-253.8631800003003,-186.63151999983114],[-221.27742000004673,-246.26407999995905],[-316.0285199999407,-298.17387999998175]]],[0,16.5,[[179.50896000110674,-134.3449999997361],[211.27392000051657,-10.315480000093658],[300.39228000092635,-33.0405599999537],[268.6273200000585,-157.0700799999898]]],[0,24.5,[[253.63746000057859,-292.2571599997255],[288.87029999968945,-251.2944000000914],[300.2383799998569,-261.06695999974505],[264.9952799998971,-302.0297199997728]]],[0,24.87,[[339.97535999984336,-265.62083999982065],[348.3680400002328,-256.62387999978336],[376.6035600006802,-282.93887999986964],[388.47438000016155,-270.19687999976156],[360.2388599997141,-243.88188000006892],[368.63154000010354,-234.87383999990215],[407.876040000167,-271.4599999999578],[379.23012000075573,-302.2069999998763]]],[0,24.87,[[353.87765999973624,-322.4723199997271],[345.50550000104465,-331.4914400000234],[317.23920000096655,-305.2207600000614],[305.3786400008761,-317.9738399999053],[333.6449400009542,-344.2445199998673],[325.2727800008046,-353.2636399997699],[285.97698000087064,-316.7439600000975],[314.5818599998023,-285.9526400000547]]],[0,24.87,[[390.96756000086543,-312.56680000009425],[399.3602399997968,-303.5587599999275],[427.59576000024424,-329.87376000001376],[439.4665799997256,-317.14284000003516],[411.2310600007362,-290.8278399999489],[419.6237399996676,-281.8197999997821],[458.86823999973103,-318.40595999983776],[430.22232000031977,-349.1418800000204]]],[0,24.87,[[404.8698600007583,-369.40719999987124],[396.4977000006087,-378.43739999990333],[368.2314000005306,-352.16671999994134],[356.3708400004401,-364.91979999978525],[384.63714000051823,-391.19047999974725],[376.2649800003686,-400.198519999914],[336.9691800004347,-363.68991999997746],[365.5740600008244,-332.8985999999347]]],[0,15.2,[[298.52496000097517,-220.8797999997273],[336.79476000058344,-177.2578399997215],[365.34834000110266,-202.29863999987572],[327.0682800006455,-245.931680000011]]],[0,24.87,[[403.27956000039933,50.990159999903995],[401.5661400000596,63.178160000229866],[439.8154200008861,68.57411999991143],[437.40431999968337,85.8035200001055],[399.1652999997058,80.40756000003029],[397.4518800008241,92.58448000022668],[450.6089400001713,100.09672000023357],[456.43661999974654,58.513480000040374]]],[0,24.87,[[374.33609999969804,91.26596000017031],[376.17264000001853,79.11120000023288],[338.0054400001512,73.27204000009573],[340.61147999998695,56.06480000016063],[378.7889400007032,61.91504000003363],[380.63574000041456,49.7602800000962],[327.5607600005685,41.62755999992385],[321.261119999852,83.14432000012744]]],[0,24.87,[[417.30498000027296,-16.808359999997435],[414.63737999971784,-4.797639999775072],[452.3326199999019,3.6342399999568897],[448.5466800001291,20.619880000057833],[410.851439999945,12.17692000019639],[408.173579999999,24.187640000025112],[460.5714000006799,35.92136000015955],[469.70280000095386,-5.074639999862995]]],[0,24.87,[[383.7958200008927,19.63375999994952],[386.37108000109777,7.6119599999913135],[348.6040200008034,-.50968000005156],[352.2463200003557,-17.528559999753668],[390.00311999980113,-9.395839999974953],[392.5783800000062,-21.417639999933158],[340.0984799998241,-32.70816000000565],[331.30565999986175,8.343240000270669]]],[0,24.87,[[400.50936000010324,-52.91807999999634],[404.4902399999671,-64.54100000001688],[367.96464000032927,-77.13896000001625],[373.6281600009022,-93.58168000007083],[410.15376000054005,-80.9947999998073],[414.1346400004039,-92.62879999995732],[363.3784199999525,-110.12412000010983],[349.73262000087004,-70.4133999997552]]],[0,24.87,[[493.0443000003436,-143.95135999980937],[486.9395999997181,-133.27023999977285],[520.4795400001871,-114.0685999997558],[511.8406199998361,-98.9776399997524],[478.3109400002161,-118.16820000003361],[472.2062400010486,-107.49815999973293],[518.8174199997178,-80.80643999996795],[539.6554800004708,-117.2485599999149]]],[0,24.87,[[446.1253200009935,-122.63343999986063],[452.4660000007316,-133.1594400000526],[419.3467200000754,-153.08127999982588],[428.3037000004981,-167.99495999972578],[461.4229799996963,-148.0731199999525],[467.7534000000435,-158.6101999998803],[421.7373000010383,-186.31020000001257],[400.1092200005303,-150.31127999973393]]],[0,24.5,[[514.231200000799,-167.89523999974136],[559.3957200007878,-138.24516000004508],[567.613979999868,-150.78771999979068],[522.4494599998792,-180.42671999975113]]],[0,24.87,[[484.569540000453,-180.1940399997875],[492.30558000045903,-189.74500000000063],[462.2950800004105,-214.0877599998703],[473.2425000007652,-227.60535999998837],[503.2530000008137,-203.25151999998923],[510.9993000002106,-212.80247999980872],[469.28213999968307,-246.6408000000314],[442.85237999992546,-214.03236000001016]]],[0,24.87,[[529.5596400005905,-233.93203999991812],[537.5829600010377,-243.23924000003814],[508.3214400002646,-268.4684000000317],[519.6690000001922,-281.6535999998081],[548.9407800003562,-256.4244399998145],[556.9641000008033,-265.73163999993454],[516.2831999999923,-300.799839999965],[488.87873999977955,-269.0002399999486]]],[0,16.4,[[538.4653199996848,-211.09615999994418],[594.4644000008964,-165.75679999994435],[623.377080000509,-201.5008800000004],[567.3882600001463,-246.84024000000022]]],[0,24.5,[[742.434120000857,121.21520000021349],[796.2683400008274,125.59180000018557],[797.4585000001554,110.64487999989723],[743.624280000185,106.26827999992514]]],[0,24.87,[[676.6162200008154,81.01696000006626],[675.7646400003409,93.29360000024707],[714.3012000001505,96.00820000008525],[713.0905200005827,113.37056000025854],[674.564220000164,110.65596000002671],[673.7126399996896,122.92152000007803],[727.2698400000678,126.68872000001414],[730.1734199997355,84.79524000013186]]],[0,24.87,[[608.6232000001417,75.95339999993911],[607.7716199996672,88.21895999999043],[646.2979200000859,90.93356000022226],[645.0872400005181,108.28484000026606],[606.5609400000994,105.57024000003423],[605.709360001083,117.84688000021504],[659.2665600000032,121.61408000015115],[662.1701399996709,79.72060000026886]]],[0,24.87,[[587.2311000002043,117.5809600002566],[588.1032000009185,105.30432000007579],[549.5769000004998,102.53431999998384],[550.8081000003074,85.1719600002042],[589.3344000007261,87.95304000003199],[590.2064999999823,75.68747999998067],[536.6493000010621,71.82056000006014],[533.684160000675,113.71403999994243]]],[0,24.5,[[682.4849400008702,55.43324000025933],[736.3499400004713,59.26692000018505],[737.4067200004276,44.30892000016087],[683.5314599999776,40.45307999997618]]],[0,24.5,[[610.4186999999826,50.07052000017893],[664.252919999953,54.44712000015102],[665.4533400001299,39.500200000256314],[611.6191200001595,35.112520000154746]]],[0,24.5,[[542.4256800007669,45.99308000016009],[596.2599000007373,50.36968000013218],[597.4603200009142,35.422760000237474],[543.6261000009438,31.046160000265388]]],[0,24.87,[[743.4601199997246,23.489600000134203],[744.2091000004581,11.201880000217557],[705.6622799997996,8.830760000063265],[706.708800000365,-8.54267999984586],[745.2658800004144,-6.160479999955726],[746.004600000299,-18.42604000000705],[692.426879999681,-21.75003999988121],[689.8721399997157,20.165600000260042]]],[0,24.87,[[617.6109600001951,-27.046279999972],[616.7593799997206,-14.780719999920677],[655.2856800001393,-12.066120000082492],[654.0955200008113,5.2962400000907905],[615.5692200003926,2.581640000252605],[614.7176399999182,14.85828000003977],[668.2543200000566,18.62547999997588],[671.1681600005733,-23.27908000003589]]],[0,24.87,[[598.0451399997293,14.825040000044964],[599.5328400003473,2.6148800002474104],[561.1912200006287,-2.0830399999368865],[563.2945199996925,-19.356759999861595],[601.6258800000202,-14.66991999980678],[603.1135800006382,-26.868999999868493],[549.8231400004613,-33.395119999767076],[544.7649600004013,8.2878400000169]]],[0,15.2,[[756.9520200006536,50.91260000017854],[814.9415400003392,50.97908000016815],[814.9415400003392,12.974680000071714],[756.9520200006536,12.919280000211586]]],[0,17.5,[[441.908460000559,-42.71340000001658],[481.7788199999171,-29.450639999727457],[489.9560399999757,-54.125799999938806],[450.0856800006176,-67.37748000009844]]],[0,6.2,[[430.3659600005403,-389.3068799997792],[462.76704000009374,-373.6065199997398],[471.46751999970604,-391.6115199999439],[439.0459199999128,-407.31187999998326]]],[0,6,[[494.1113399996908,-63.433000000058826],[526.7791800009036,-54.00392000008907],[531.7552800000044,-71.2997999998791],[499.0771800008588,-80.73995999997834]]],[0,.22,[[-19.6,46.6],[19.6,46.6],[19.6,47.6],[-19.6,47.6]]],[0,.53,[[-19.6,45.6],[19.6,45.6],[19.6,46.6],[-19.6,46.6]]],[0,.84,[[-19.6,44.6],[19.6,44.6],[19.6,45.6],[-19.6,45.6]]],[0,1.15,[[-19.6,43.6],[19.6,43.6],[19.6,44.6],[-19.6,44.6]]],[0,1.46,[[-19.6,42.6],[19.6,42.6],[19.6,43.6],[-19.6,43.6]]],[0,1.77,[[-19.6,41.6],[19.6,41.6],[19.6,42.6],[-19.6,42.6]]],[0,2.08,[[-19.6,40.6],[19.6,40.6],[19.6,41.6],[-19.6,41.6]]],[0,2.39,[[-19.6,39.6],[19.6,39.6],[19.6,40.6],[-19.6,40.6]]],[0,2.7,[[-19.6,38.6],[19.6,38.6],[19.6,39.6],[-19.6,39.6]]],[0,3.0100000000000002,[[-19.6,37.6],[19.6,37.6],[19.6,38.6],[-19.6,38.6]]],[0,3.3200000000000003,[[-19.6,36.6],[19.6,36.6],[19.6,37.6],[-19.6,37.6]]],[0,3.6300000000000003,[[-19.6,35.6],[19.6,35.6],[19.6,36.6],[-19.6,36.6]]],[0,3.94,[[-19.6,34.6],[19.6,34.6],[19.6,35.6],[-19.6,35.6]]],[0,4.25,[[-19.6,33.6],[19.6,33.6],[19.6,34.6],[-19.6,34.6]]],[0,4.56,[[-19.6,32.6],[19.6,32.6],[19.6,33.6],[-19.6,33.6]]],[0,4.82,[[-19.6,31.6],[19.6,31.6],[19.6,32.6],[-19.6,32.6]]],[0,4.82,[[-19.6,30.6],[19.6,30.6],[19.6,31.6],[-19.6,31.6]]],[0,4.82,[[-19.6,29.6],[19.6,29.6],[19.6,30.6],[-19.6,30.6]]],[0,4.82,[[-19.6,28.6],[19.6,28.6],[19.6,29.6],[-19.6,29.6]]],[0,4.82,[[-19.6,27.6],[19.6,27.6],[19.6,28.6],[-19.6,28.6]]],[0,4.82,[[-19.6,26.6],[19.6,26.6],[19.6,27.6],[-19.6,27.6]]],[0,4.82,[[-19.6,25.6],[19.6,25.6],[19.6,26.6],[-19.6,26.6]]],[0,4.82,[[-19.6,24.6],[19.6,24.6],[19.6,25.6],[-19.6,25.6]]],[0,4.82,[[-19.6,23.6],[19.6,23.6],[19.6,24.6],[-19.6,24.6]]],[0,4.82,[[-19.6,22.6],[19.6,22.6],[19.6,23.6],[-19.6,23.6]]],[0,4.82,[[-19.6,21.6],[19.6,21.6],[19.6,22.6],[-19.6,22.6]]],[0,4.82,[[-19.6,20.6],[19.6,20.6],[19.6,21.6],[-19.6,21.6]]],[0,4.82,[[-19.6,19.6],[19.6,19.6],[19.6,20.6],[-19.6,20.6]]],[0,4.82,[[-19.6,18.6],[19.6,18.6],[19.6,19.6],[-19.6,19.6]]],[0,4.82,[[-19.6,17.6],[19.6,17.6],[19.6,18.6],[-19.6,18.6]]],[0,4.82,[[-19.6,16.6],[19.6,16.6],[19.6,17.6],[-19.6,17.6]]],[0,80,[[-452,-630.1],[895,-630.1],[895,-629.9],[-452,-629.9]]],[0,80,[[-452,487.9],[895,487.9],[895,488.1],[-452,488.1]]],[0,80,[[-452.1,-630],[-451.9,-630],[-451.9,488],[-452.1,488]]],[0,80,[[894.9,-630],[895.1,-630],[895.1,488],[894.9,488]]]],lakes:[[[-92.98637999968378,11.888839999978984],[-97.9829999990244,-8.121640000042873],[-90.98567999890292,-37.11799999997254],[-75.98556000003214,-61.09511999989934],[-61.990919999789185,-76.08635999991833],[-35.992079999235216,-81.05020000006107],[-10.013759998921046,-76.01987999992872],[16.990560000260757,-79.98651999983366],[40.97844000064299,-64.93987999995454],[72.97938000062345,-57.9040800000044],[87.97950000095227,-46.87947999989035],[84.97332000008555,-93.89191999975992],[87.96924000010335,-122.88828000008323],[77.96574000057319,-139.90715999978534],[55.97856000097181,-144.9263999997882],[47.97576000076447,-173.94491999997683],[22.982400000296366,-174.9753599998158],[-3.016440000257603,-171.00871999991085],[-37.00782000017,-177.05839999975268],[-54.00863999982164,-202.07704000004156],[-73.9951200001002,-207.11843999990975],[-79.98696000013581,-188.11623999986153],[-77.99652000020387,-160.11707999977602],[-82.9931399995445,-134.12339999990195],[-101.98439999912807,-99.13275999999058],[-120.98591999956056,-78.15831999972573],[-112.98311999935322,-64.15319999981506],[-119.9804399994747,-47.156479999978274],[-131.9743799989368,-23.179360000051474],[-146.97449999926562,-13.196279999905869],[-160.96913999950857,-.21052000009831318],[-149.96015999989254,9.805800000042098],[-140.9621399989902,24.80812000019057],[-142.96283999977106,50.81288000019413],[-150.9656399999784,71.79840000019482],[-144.953279999703,95.8198400002459],[-140.9621399989902,122.82180000009362],[-121.96062000001575,139.8517599999252],[-92.9761200002929,135.89620000014975],[-74.98007999994627,129.9129999999039],[-51.98742000025902,135.95160000000988],[-33.98111999906348,127.96291999994622],[-26.983799998942004,107.97460000018333],[-46.990799999460364,105.95804000023605],[-75.97529999918322,116.91615999996685],[-101.97413999973719,108.87208000004307],[-105.97553999984086,85.8700000000951],[-94.97681999961571,69.88156000023196],[-69.98345999914761,59.920639999951675],[-51.997679999649904,51.93195999988802],[-63.98135999972112,46.92380000001464],[-88.9849799995801,47.88776000025763]],[[107.97624000062171,45.139920000031],[115.97904000082906,65.15040000005285],[109.98720000079345,84.15260000010107],[61.990919999789185,107.09928000018891],[27.999539999876788,116.05192000010192],[56.99430000044856,128.0848000001896],[95.9925600005505,114.13508000013906],[116.98452000091493,91.1662400001859],[134.98055999980352,84.18584000009588],[145.97928000002867,70.20288000005053],[126.97776000105421,51.1674400000075],[110.97216000063952,31.145880000249804],[95.98229999970158,14.127000000154055]],[[513.9131400007273,-350.3939200000872],[482.91768000083266,-336.4109600000418],[453.9229200002609,-297.4536799998319],[430.9199999997247,-263.48240000002363],[403.9259399999338,-219.50587999981082],[389.93129999969085,-190.52060000001063],[375.93666000090593,-158.53263999976122]],[[99.97344000041437,-114.86636000002477],[87.96924000010335,-116.89400000010153],[77.97599999996407,-118.89947999991932]],[[-62.00117999918007,-194.0994400001074],[-89.0054999998199,-216.12648000007653],[-113.998860000288,-246.16435999997464],[-131.9948999991766,-296.1905600000293],[-160.98965999974837,-336.2336799999383],[-202.9735799990192,-387.3013999999614],[-254.97126000012713,-444.3744800000957],[-289.9578599992765,-474.4234399997296]],[[375.93666000090593,-158.53263999976122],[333.9424800007862,-134.57768000009338],[312.9402600010309,-88.60675999979861],[254.95073999988733,-102.67836000009254],[99.97344000041437,-114.86636000002477]]]};var Pr={uri:"/maps/gzhu-838013df53460486.bin",ranges:{"./models/boya_bridge.glb":[0,93648],"./models/gymnasium.glb":[93648,229036],"./models/library_main.glb":[229036,1284012],"./models/main_gate.glb":[1284012,1302116],"./models/motto_tower.glb":[1302116,1380036],"./models/performing_arts.glb":[1380036,1440600]}};function rt(o,e=!1){let t=o[0].index!==null,n=new Set(Object.keys(o[0].attributes)),i=new Set(Object.keys(o[0].morphAttributes)),s={},r={},a=o[0].morphTargetsRelative,c=new Fe,l=0;for(let h=0;h<o.length;++h){let u=o[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<o.length;++d){let f=o[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=o[d].attributes.position.count}c.setIndex(u)}for(let h in s){let u=Mc(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in r){let u=r[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let m=0;m<r[h].length;++m)f.push(r[h][m][d]);let p=Mc(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function Mc(o){let e,t,n,i=-1,s=0;for(let l=0;l<o.length;++l){let h=o[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let r=new e(s),a=new Be(r,t,n),c=0;for(let l=0;l<o.length;++l){let h=o[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let m=h.getComponent(d,p);a.setComponent(d+u,p,m)}}else r.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Eo(o,e){if(e===uo)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),o;if(e===Mi||e===Ms){let t=o.getIndex();if(t===null){let r=[],a=o.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)r.push(c);o.setIndex(r),t=o.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),o}let n=t.count-2,i=[];if(e===Mi)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=o.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),o}var Ir=class extends Vt{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ao(t)}),this.register(function(t){return new Co(t)}),this.register(function(t){return new Bo(t)}),this.register(function(t){return new Fo(t)}),this.register(function(t){return new Oo(t)}),this.register(function(t){return new Io(t)}),this.register(function(t){return new Lo(t)}),this.register(function(t){return new Do(t)}),this.register(function(t){return new No(t)}),this.register(function(t){return new Ro(t)}),this.register(function(t){return new Ho(t)}),this.register(function(t){return new Po(t)}),this.register(function(t){return new zo(t)}),this.register(function(t){return new Uo(t)}),this.register(function(t){return new To(t)}),this.register(function(t){return new ko(t)}),this.register(function(t){return new Go(t)})}load(e,t,n,i){let s=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let l=ln.extractUrlBase(e);r=ln.resolveURL(l,this.path)}else r=ln.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new yi(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,r,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,r={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Tc){try{r[Ce.KHR_BINARY_GLTF]=new Vo(e)}catch(u){i&&i(u);return}s=JSON.parse(r[Ce.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new $o(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,r[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case Ce.KHR_MATERIALS_UNLIT:r[u]=new bo;break;case Ce.KHR_DRACO_MESH_COMPRESSION:r[u]=new Wo(s,this.dracoLoader);break;case Ce.KHR_TEXTURE_TRANSFORM:r[u]=new Xo;break;case Ce.KHR_MESH_QUANTIZATION:r[u]=new Yo;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(r),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function mf(){let o={};return{get:function(e){return o[e]},add:function(e,t){o[e]=t},remove:function(e){delete o[e]},removeAll:function(){o={}}}}var Ce={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},To=class{constructor(e){this.parser=e,this.name=Ce.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new ce(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],pt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ys(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new gs(h),l.distance=u;break;case"spot":l=new ms(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Wt(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},bo=class{constructor(){this.name=Ce.KHR_MATERIALS_UNLIT}getMaterialType(){return Ze}extendParams(e,t,n){let i=[];e.color=new ce(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],pt),e.opacity=r[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,ge))}return Promise.all(i)}},Ro=class{constructor(e){this.parser=e,this.name=Ce.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Ao=class{constructor(e){this.parser=e,this.name=Ce.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:We}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){let a=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new G(a,a)}return Promise.all(s)}},Co=class{constructor(e){this.parser=e,this.name=Ce.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:We}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Po=class{constructor(e){this.parser=e,this.name=Ce.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:We}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(s)}},Io=class{constructor(e){this.parser=e,this.name=Ce.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:We}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new ce(0,0,0),t.sheenRoughness=0,t.sheen=1;let r=i.extensions[this.name];if(r.sheenColorFactor!==void 0){let a=r.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],pt)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,ge)),r.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(s)}},Lo=class{constructor(e){this.parser=e,this.name=Ce.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:We}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(s)}},Do=class{constructor(e){this.parser=e,this.name=Ce.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:We}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;let a=r.attenuationColor||[1,1,1];return t.attenuationColor=new ce().setRGB(a[0],a[1],a[2],pt),Promise.all(s)}},No=class{constructor(e){this.parser=e,this.name=Ce.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:We}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Ho=class{constructor(e){this.parser=e,this.name=Ce.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:We}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));let a=r.specularColorFactor||[1,1,1];return t.specularColor=new ce().setRGB(a[0],a[1],a[2],pt),r.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,ge)),Promise.all(s)}},Uo=class{constructor(e){this.parser=e,this.name=Ce.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:We}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(s)}},zo=class{constructor(e){this.parser=e,this.name=Ce.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:We}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(s)}},Bo=class{constructor(e){this.parser=e,this.name=Ce.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,r)}},Fo=class{constructor(e){this.parser=e,this.name=Ce.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],a=i.images[r.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,r.source,c)}},Oo=class{constructor(e){this.parser=e,this.name=Ce.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],a=i.images[r.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,r.source,c)}},ko=class{constructor(e){this.name=Ce.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):r.ready.then(function(){let f=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Go=class{constructor(e){this.name=Ce.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==At.TRIANGLES&&l.mode!==At.TRIANGLE_STRIP&&l.mode!==At.TRIANGLE_FAN&&l.mode!==void 0)return null;let r=n.extensions[this.name].attributes,a=[],c={};for(let l in r)a.push(this.parser.getDependency("accessor",r[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let p of u){let m=new Ee,g=new A,x=new Tt,M=new A(1,1,1),_=new Le(p.geometry,p.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&x.fromBufferAttribute(c.ROTATION,y),c.SCALE&&M.fromBufferAttribute(c.SCALE,y),_.setMatrixAt(y,m.compose(g,x,M));for(let y in c)if(y==="_COLOR_0"){let E=c[y];_.instanceColor=new wn(E.array,E.itemSize,E.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&p.geometry.setAttribute(y,c[y]);Oe.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Tc="glTF",Es=12,Ec={JSON:1313821514,BIN:5130562},Vo=class{constructor(e){this.name=Ce.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Es),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Tc)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Es,s=new DataView(e,Es),r=0;for(;r<i;){let a=s.getUint32(r,!0);r+=4;let c=s.getUint32(r,!0);if(r+=4,c===Ec.JSON){let l=new Uint8Array(e,Es+r,a);this.content=n.decode(l)}else if(c===Ec.BIN){let l=Es+r;this.body=e.slice(l,l+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Wo=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ce.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},c={},l={};for(let h in r){let u=Zo[h]||h.toLowerCase();a[u]=r[h]}for(let h in e.attributes){let u=Zo[h]||h.toLowerCase();if(r[h]!==void 0){let d=n.accessors[e.attributes[h]],f=vi[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let m=f.attributes[p],g=c[p];g!==void 0&&(m.normalized=g)}u(f)},a,l,pt,d)})})}},Xo=class{constructor(){this.name=Ce.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Yo=class{constructor(){this.name=Ce.KHR_MESH_QUANTIZATION}},Lr=class extends rn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*l,m=p-l,g=-2*f+3*d,x=f-d,M=1-g,_=x-d+u;for(let y=0;y!==a;y++){let E=r[m+y+a],v=r[m+y+c]*h,S=r[p+y+a],T=r[p+y]*h;s[y]=M*E+_*v+g*S+x*T}return s}},gf=new Tt,qo=class extends Lr{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return gf.fromArray(s).normalize().toArray(s),s}},At={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},vi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},vc={9728:ci,9729:En,9984:ro,9985:oo,9986:ao,9987:_s},Sc={33071:Dn,33648:Xi,10497:Ie},vo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zo={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Rn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},yf={CUBICSPLINE:void 0,LINEAR:Hn,STEP:Nn},So={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function xf(o){return o.DefaultMaterial===void 0&&(o.DefaultMaterial=new k({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:li})),o.DefaultMaterial}function Vn(o,e,t){for(let n in t.extensions)o[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wt(o,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(o.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function _f(o,e,t){let n=!1,i=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(o);let r=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):o.attributes.position;r.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):o.attributes.normal;a.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):o.attributes.color;c.push(d)}}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(o.morphAttributes.position=h),i&&(o.morphAttributes.normal=u),s&&(o.morphAttributes.color=d),o.morphTargetsRelative=!0,o})}function Mf(o,e){if(o.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)o.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(o.morphTargetInfluences.length===t.length){o.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)o.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ef(o){let e,t=o.extensions&&o.extensions[Ce.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+wo(t.attributes):e=o.indices+":"+wo(o.attributes)+":"+o.mode,o.targets!==void 0)for(let n=0,i=o.targets.length;n<i;n++)e+=":"+wo(o.targets[n]);return e}function wo(o){let e="",t=Object.keys(o).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+o[t[n]]+";";return e}function jo(o){switch(o){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function vf(o){return o.search(/\.jpe?g($|\?)/i)>0||o.search(/^data\:image\/jpeg/)===0?"image/jpeg":o.search(/\.webp($|\?)/i)>0||o.search(/^data\:image\/webp/)===0?"image/webp":o.search(/\.ktx2($|\?)/i)>0||o.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Sf=new Ee,$o=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new mf,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,r=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,r=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&r<98?this.textureLoader=new fs(this.options.manager):this.textureLoader=new xs(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new yi(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){let a={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return Vn(s,a,i),Wt(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i].joints;for(let a=0,c=r.length;a<c;a++)e[r[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let r=e[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(r,a)=>{let c=this.associations.get(r);c!=null&&this.associations.set(a,c);for(let[l,h]of r.children.entries())s(h,a.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ce.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,r){n.load(ln.resolveURL(t.uri,i.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let r=vo[i.type],a=vi[i.componentType],c=i.normalized===!0,l=new a(i.count*r);return Promise.resolve(new Be(l,r,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(r){let a=r[0],c=vo[i.type],l=vi[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,m,g;if(f&&f!==u){let x=Math.floor(d/f),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+x+":"+i.count,_=t.cache.get(M);_||(m=new l(a,x*f,i.count*f/h),_=new ui(m,f/h),t.cache.add(M,_)),g=new di(_,c,d%f/h,p)}else a===null?m=new l(i.count*c):m=new l(a,d,i.count*c),g=new Be(m,c,p);if(i.sparse!==void 0){let x=vo.SCALAR,M=vi[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,E=new M(r[1],_,i.sparse.count*x),v=new l(r[2],y,i.sparse.count*c);a!==null&&(g=new Be(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,T=E.length;S<T;S++){let w=E[S];if(g.setX(w,v[S*c]),c>=2&&g.setY(w,v[S*c+1]),c>=3&&g.setZ(w,v[S*c+2]),c>=4&&g.setW(w,v[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s],a=this.textureLoader;if(r.uri){let c=n.manager.getHandler(r.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,r=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(s.samplers||{})[r.sampler]||{};return h.magFilter=vc[d.magFilter]||En,h.minFilter=vc[d.minFilter]||_s,h.wrapS=Sc[d.wrapS]||Ie,h.wrapT=Sc[d.wrapT]||Ie,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==ci&&h.minFilter!==En,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let r=i.images[e],a=self.URL||self.webkitURL,c=r.uri||"",l=!1;if(r.bufferView!==void 0)c=n.getDependency("bufferView",r.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:r.mimeType});return c=a.createObjectURL(d),c});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(m){let g=new mt(m);g.needsUpdate=!0,d(g)}),t.load(ln.resolveURL(u,s.path),p,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Wt(u,r),u.userData.mimeType=r.mimeType||vf(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),s.extensions[Ce.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ce.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(r);r=s.extensions[Ce.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),s.associations.set(r,c)}}return i!==void 0&&(r.colorSpace=i),e[t]=r,r})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new pi,yt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Tn,yt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||r){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),r&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return k}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],r,a={},c=s.extensions||{},l=[];if(c[Ce.KHR_MATERIALS_UNLIT]){let u=i[Ce.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),l.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new ce(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],pt),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,ge)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=et);let h=s.alphaMode||So.OPAQUE;if(h===So.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===So.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==Ze&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new G(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&r!==Ze&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==Ze){let u=s.emissiveFactor;a.emissive=new ce().setRGB(u[0],u[1],u[2],pt)}return s.emissiveTexture!==void 0&&r!==Ze&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,ge)),Promise.all(l).then(function(){let u=new r(a);return s.name&&(u.name=s.name),Wt(u,s),t.associations.set(u,{materials:e}),s.extensions&&Vn(i,u,s),u})}createUniqueName(e){let t=ze.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[Ce.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return wc(c,a,t)})}let r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=Ef(l),u=i[h];if(u)r.push(u.promise);else{let d;l.extensions&&l.extensions[Ce.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=wc(new Fe,l,t),i[h]={primitive:l,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],r=s.primitives,a=[];for(let c=0,l=r.length;c<l;c++){let h=r[c].material===void 0?xf(this.cache):this.getDependency("material",r[c].material);a.push(h)}return a.push(t.loadGeometries(r)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let m=h[f],g=r[f],x,M=l[f];if(g.mode===At.TRIANGLES||g.mode===At.TRIANGLE_STRIP||g.mode===At.TRIANGLE_FAN||g.mode===void 0)x=s.isSkinnedMesh===!0?new $i(m,M):new C(m,M),x.isSkinnedMesh===!0&&x.normalizeSkinWeights(),g.mode===At.TRIANGLE_STRIP?x.geometry=Eo(x.geometry,Ms):g.mode===At.TRIANGLE_FAN&&(x.geometry=Eo(x.geometry,Mi));else if(g.mode===At.LINES)x=new Qi(m,M);else if(g.mode===At.LINE_STRIP)x=new nn(m,M);else if(g.mode===At.LINE_LOOP)x=new es(m,M);else if(g.mode===At.POINTS)x=new ts(m,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(x.geometry.morphAttributes).length>0&&Mf(x,s),x.name=t.createUniqueName(s.name||"mesh_"+e),Wt(x,s),g.extensions&&Vn(i,x,g),t.assignFinalMaterial(x),u.push(x)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&Vn(i,u[0],s),u[0];let d=new oe;s.extensions&&Vn(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ht(Ae.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new _i(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wt(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),r=i,a=[],c=[];for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u){a.push(u);let d=new Ee;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ji(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,r=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],p=i.samplers[f.sampler],m=f.target,g=m.node,x=i.parameters!==void 0?i.parameters[p.input]:p.input,M=i.parameters!==void 0?i.parameters[p.output]:p.output;m.node!==void 0&&(r.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",x)),c.push(this.getDependency("accessor",M)),l.push(p),h.push(m))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],m=u[3],g=u[4],x=[];for(let _=0,y=d.length;_<y;_++){let E=d[_],v=f[_],S=p[_],T=m[_],w=g[_];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let R=n._createAnimationTracks(E,v,S,T,w);if(R)for(let I=0;I<R.length;I++)x.push(R[I])}let M=new ds(s,void 0,x);return Wt(M,i),M})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let r=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),r})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),r=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)r.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(r),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Sf)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],r=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(s.isBone===!0?h=new fi:l.length>1?h=new oe:l.length===1?h=l[0]:h=new Oe,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=r),Wt(h,s),s.extensions&&Vn(n,h,s),s.matrix!==void 0){let u=new Ee;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new oe;n.name&&(s.name=i.createUniqueName(n.name)),Wt(s,n),n.extensions&&Vn(t,s,n);let r=n.nodes||[],a=[];for(let c=0,l=r.length;c<l;c++)a.push(i.getDependency("node",r[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof yt||d instanceof mt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){let r=[],a=e.name?e.name:e.uuid,c=[];Rn[s.path]===Rn.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Rn[s.path]){case Rn.weights:l=Ot;break;case Rn.rotation:l=kt;break;case Rn.translation:case Rn.scale:l=Gt;break;default:switch(n.itemSize){case 1:l=Ot;break;case 2:case 3:default:l=Gt;break}break}let h=i.interpolation!==void 0?yf[i.interpolation]:Hn,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let p=new l(c[d]+"."+Rn[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),r.push(p)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=jo(t.constructor),i=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof kt?qo:Lr;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function wf(o,e,t){let n=e.attributes,i=new gt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new A(c[0],c[1],c[2]),new A(l[0],l[1],l[2])),a.normalized){let h=jo(vi[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new A,c=new A;for(let l=0,h=s.length;l<h;l++){let u=s[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let m=jo(vi[d.componentType]);c.multiplyScalar(m)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}o.boundingBox=i;let r=new lt;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,o.boundingSphere=r}function wc(o,e,t){let n=e.attributes,i=[];function s(r,a){return t.getDependency("accessor",r).then(function(c){o.setAttribute(a,c)})}for(let r in n){let a=Zo[r]||r.toLowerCase();a in o.attributes||i.push(s(n[r],a))}if(e.indices!==void 0&&!o.index){let r=t.getDependency("accessor",e.indices).then(function(a){o.setIndex(a)});i.push(r)}return st.workingColorSpace!==pt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),Wt(o,e),wf(o,e,t),Promise.all(i).then(function(){return e.targets!==void 0?_f(o,e.targets,t):o})}var Tf=new Ir,Ko=new Map;function bf(o,e=12){if(o.attributes.uv)return;let t=o.attributes.position,n=o.attributes.normal;if(!t||!n)return;let i=new Float32Array(t.count*2),s=1/e;for(let r=0;r<t.count;r++){let a=t.getX(r),c=t.getY(r),l=t.getZ(r),h=Math.abs(n.getX(r)),u=Math.abs(n.getY(r)),d=Math.abs(n.getZ(r));u>=h&&u>=d?(i[r*2]=a*s,i[r*2+1]=l*s):h>=d?(i[r*2]=l*s,i[r*2+1]=c*s):(i[r*2]=a*s,i[r*2+1]=c*s)}o.setAttribute("uv",new Be(i,2))}function Rf(o,e){let t=o.toLowerCase();return t.includes("library_glass")?e.readingRoomGlass:t.includes("glass")?t.includes("rail")?e.balconyGlass:t.includes("warm")||t.includes("lobby")?e.lobbyWarmGlass:e.curtainGlassCoated:t.includes("bougainvillea")?e.bougainvilleaFlower:t.includes("hedge")||t.includes("planter_green")?e.hedgeFoliage:t.includes("lawn")||t.includes("grass")?e.roofGardenLawn:t.includes("terracotta")||t.includes("redbrick")?e.terracottaCladding:t.includes("crimson")?e.crimsonCorridor:t.includes("silver")||t.includes("sunshade")||t.includes("shell_metal")||t.includes("whitesteel")||t.includes("aluminum")?e.titaniumSilverRoof:t.includes("darksteel")||t.includes("truss")||t.includes("diagrid")||t.includes("bridge_column")||t.includes("dark_stone")||t.includes("mullion")||t.includes("louver")?e.structuralSteelDark:t.includes("granite_warm")||t.includes("podium")||t.includes("granite_base")||t.includes("deck_granite")?e.graniteWarm:t.includes("granite_light")||t.includes("tower_granite")||t.includes("wall_cladding")||t.includes("stone_base")||t.includes("marble")?e.graniteLight:null}function Dr(o,e){if(!Ko.has(o)){let t=new Promise((n,i)=>{Tf.parse(vs.get(o),"",s=>{let r=s.scene;r.traverse(a=>{if(a.isMesh){let c=a;c.castShadow=!0,c.receiveShadow=!0,bf(c.geometry,14);let l=c.material;if(l&&l.name){let h=Rf(l.name,e);h&&(c.material=h)}}}),n(r)},s=>i(s))});Ko.set(o,t)}return Ko.get(o).then(t=>t.clone(!0))}function ut(o,e,t){o.traverse(n=>{n.isMesh&&(n.castShadow=!0,n.receiveShadow=!0,n.userData.buildingId=e,t.push(n))})}var vs=new Map;var bc=new Map,Rc=new Map,Ac=new Map;function cn(o,e,t,n,i,s,r=i,a=!1){let l=document.createElement("canvas"),h=document.createElement("canvas"),u=document.createElement("canvas");l.width=h.width=u.width=512,l.height=h.height=u.height=512;let d=l.getContext("2d"),f=h.getContext("2d"),p=u.getContext("2d");d.fillStyle=o,d.fillRect(0,0,512,512),f.fillStyle="rgb(128,128,255)",f.fillRect(0,0,512,512),p.fillStyle="#c4c4c4",p.fillRect(0,0,512,512);let m=512/t,g=512/n;for(let M=0;M<n;M++){let _=a?M%2*(m*.5):0;for(let y=-1;y<=t;y++){let E=y*m+_,v=M*g;s&&(y+M*2+12)%4===0&&(d.fillStyle=s,d.fillRect(E,v,m,g));let S=((y+7)*37+M*53)%19-9;d.fillStyle=S>=0?`rgba(255,250,244,${S*.0065})`:`rgba(18,22,26,${-S*.0085})`,d.fillRect(E,v,m,g);let T=178+((y+3)*19+M*29)%42;p.fillStyle=`rgb(${T},${T},${T})`,p.fillRect(E+1,v+1,m-2,g-2)}}for(let M=0;M<9500;M++){let _=Math.random()*512,y=Math.random()*512,E=Math.random()*.075;d.fillStyle=Math.random()>.48?`rgba(255,252,246,${E})`:`rgba(22,25,30,${E})`,d.fillRect(_,y,2,2)}d.strokeStyle=e,d.lineWidth=1.8,f.strokeStyle="rgb(96,96,236)",f.lineWidth=2.2,p.strokeStyle="#f0f0f0",p.lineWidth=2;for(let M=0;M<=n;M++){let _=M*g;for(let y of[d,f,p])y.beginPath(),y.moveTo(0,_),y.lineTo(512,_),y.stroke();if(M<n){let y=a?M%2*(m*.5):0;for(let E=0;E<=t;E++){let v=(E*m+y)%512;for(let S of[d,f,p])S.beginPath(),S.moveTo(v,_),S.lineTo(v,_+g),S.stroke()}}}let x=(M,_)=>{let y=new be(M);return y.wrapS=Ie,y.wrapT=Ie,y.repeat.set(i,r),y.anisotropy=8,_&&(y.colorSpace=ge),y};return{map:x(l,!0),normalMap:x(h,!1),roughnessMap:x(u,!1)}}function Af(){let e=document.createElement("canvas"),t=document.createElement("canvas"),n=document.createElement("canvas");e.width=t.width=n.width=512,e.height=t.height=n.height=512;let i=e.getContext("2d"),s=t.getContext("2d"),r=n.getContext("2d");i.fillStyle="#c4bcb0",i.fillRect(0,0,512,512),s.fillStyle="rgb(128,128,255)",s.fillRect(0,0,512,512),r.fillStyle="#c2c2c2",r.fillRect(0,0,512,512),i.fillStyle="#8b8882",i.fillRect(0,0,512,32),i.fillRect(0,480,512,32),i.fillRect(0,0,32,512),i.fillRect(480,0,32,512),i.strokeStyle="#a89074",i.lineWidth=8,i.strokeRect(48,48,416,416);let a=512/8;for(let l=0;l<8;l++)for(let h=0;h<8;h++){let u=(h*29+l*43)%15-7;i.fillStyle=u>=0?`rgba(255,250,242,${u*.0055})`:`rgba(20,24,28,${-u*.0065})`,i.fillRect(h*a,l*a,a,a)}i.strokeStyle="rgba(62,58,52,0.34)",i.lineWidth=1.6,s.strokeStyle="rgb(100,100,238)",s.lineWidth=2;for(let l=0;l<=8;l++){let h=l*a;for(let u of[i,s])u.beginPath(),u.moveTo(h,0),u.lineTo(h,512),u.moveTo(0,h),u.lineTo(512,h),u.stroke()}for(let l=0;l<8e3;l++){let h=Math.random()*.06;i.fillStyle=Math.random()>.5?`rgba(255,255,255,${h})`:`rgba(24,26,30,${h})`,i.fillRect(Math.random()*512,Math.random()*512,2,2)}let c=(l,h)=>{let u=new be(l);return u.wrapS=u.wrapT=Ie,u.repeat.set(1.25,1.25),u.anisotropy=8,h&&(u.colorSpace=ge),u};return{map:c(e,!0),normalMap:c(t,!1),roughnessMap:c(n,!1)}}function Cf(){let e=document.createElement("canvas"),t=document.createElement("canvas"),n=document.createElement("canvas");e.width=t.width=n.width=512,e.height=t.height=n.height=512;let i=e.getContext("2d"),s=t.getContext("2d"),r=n.getContext("2d");i.fillStyle="#cfc2ad",i.fillRect(0,0,512,512),s.fillStyle="rgb(128,128,255)",s.fillRect(0,0,512,512),r.fillStyle="#c8c8c8",r.fillRect(0,0,512,512),i.fillStyle="#b49f83",i.fillRect(0,0,512,26),i.fillRect(0,486,512,26),i.fillRect(0,0,26,512),i.fillRect(486,0,26,512),i.fillStyle="#9d5948";for(let[l,h]of[[0,0],[476,0],[0,476],[476,476]])i.fillRect(l,h,36,36);let a=512/8;for(let l=0;l<8;l++)for(let h=0;h<8;h++){let u=(h*31+l*19)%15-7;i.fillStyle=u>=0?`rgba(255,248,236,${u*.007})`:`rgba(32,24,18,${-u*.007})`,i.fillRect(h*a+1,l*a+1,a-2,a-2)}i.strokeStyle="rgba(72,60,48,0.32)",i.lineWidth=1.6,s.strokeStyle="rgb(102,102,238)",s.lineWidth=2;for(let l=0;l<=8;l++){let h=l*a;for(let u of[i,s])u.beginPath(),u.moveTo(h,0),u.lineTo(h,512),u.moveTo(0,h),u.lineTo(512,h),u.stroke()}for(let l=0;l<7e3;l++){let h=Math.random()*.055;i.fillStyle=Math.random()>.5?`rgba(255,252,244,${h})`:`rgba(38,28,20,${h})`,i.fillRect(Math.random()*512,Math.random()*512,2,2)}let c=(l,h)=>{let u=new be(l);return u.wrapS=u.wrapT=Ie,u.repeat.set(1.5,1.5),u.anisotropy=8,h&&(u.colorSpace=ge),u};return{map:c(e,!0),normalMap:c(t,!1),roughnessMap:c(n,!1)}}function Pf(){let e=document.createElement("canvas"),t=document.createElement("canvas"),n=document.createElement("canvas");e.width=t.width=n.width=512,e.height=t.height=n.height=512;let i=e.getContext("2d"),s=t.getContext("2d"),r=n.getContext("2d");i.fillStyle="#bfb8ac",i.fillRect(0,0,512,512),s.fillStyle="rgb(128,128,255)",s.fillRect(0,0,512,512),r.fillStyle="#d0d0d0",r.fillRect(0,0,512,512),i.fillStyle="#9a5847",i.fillRect(0,0,512,24),i.fillRect(0,488,512,24),i.fillRect(0,0,24,512),i.fillRect(488,0,24,512),i.fillStyle="#a79e92",i.fillRect(24,24,464,10),i.fillRect(24,478,464,10);let a=32,c=16;for(let h=0;h<512/c;h++){let u=h*c,d=h%2*16;for(let f=-1;f<=512/a;f++){let p=f*a+d,m=(h*17+f*29)%13-6;i.fillStyle=m>=0?`rgba(255,250,244,${m*.006})`:`rgba(24,20,18,${-m*.008})`,i.fillRect(p,u,a-1,c-1)}i.strokeStyle="rgba(54,48,42,0.28)",i.lineWidth=1.2,i.beginPath(),i.moveTo(0,u),i.lineTo(512,u),i.stroke(),s.strokeStyle="rgb(104,104,238)",s.lineWidth=1.4,s.beginPath(),s.moveTo(0,u),s.lineTo(512,u),s.stroke()}for(let h=0;h<6500;h++){let u=Math.random()*.055;i.fillStyle=Math.random()>.5?`rgba(255,255,255,${u})`:`rgba(28,24,20,${u})`,i.fillRect(Math.random()*512,Math.random()*512,2,2)}let l=(h,u)=>{let d=new be(h);return d.wrapS=d.wrapT=Ie,d.repeat.set(1,1),d.anisotropy=8,u&&(d.colorSpace=ge),d};return{map:l(e,!0),normalMap:l(t,!1),roughnessMap:l(n,!1)}}function If(){let e=document.createElement("canvas"),t=document.createElement("canvas"),n=document.createElement("canvas");e.width=t.width=n.width=512,e.height=t.height=n.height=512;let i=e.getContext("2d"),s=t.getContext("2d"),r=n.getContext("2d");i.fillStyle="#c2bab0",i.fillRect(0,0,512,512),s.fillStyle="rgb(128,128,255)",s.fillRect(0,0,512,512),r.fillStyle="#cccccc",r.fillRect(0,0,512,512),i.fillStyle="#a39c92",i.fillRect(0,0,44,512),i.fillRect(468,0,44,512),i.fillStyle="#c8aa62",i.fillRect(512*.5-24,0,48,512),i.strokeStyle="rgba(128,96,36,0.38)",i.lineWidth=2;for(let h=512*.5-18;h<=512*.5+18;h+=9)i.beginPath(),i.moveTo(h,0),i.lineTo(h,512),i.stroke();let a=64,c=32;for(let h=0;h<=512;h+=c){for(let d of[i,s])d.strokeStyle=d===i?"rgba(58,54,48,0.32)":"rgb(102,102,238)",d.lineWidth=1.6,d.beginPath(),d.moveTo(0,h),d.lineTo(512,h),d.stroke();let u=h/c%2*32;for(let d=0;d<=512;d+=a){let f=(d+u)%512;Math.abs(f-512*.5)<26||(i.strokeStyle="rgba(58,54,48,0.28)",i.beginPath(),i.moveTo(f,h),i.lineTo(f,h+c),i.stroke())}}for(let h=0;h<6e3;h++){let u=Math.random()*.06;i.fillStyle=Math.random()>.5?`rgba(255,255,255,${u})`:`rgba(26,24,22,${u})`,i.fillRect(Math.random()*512,Math.random()*512,2,2)}let l=(h,u)=>{let d=new be(h);return d.wrapS=d.wrapT=Ie,d.repeat.set(1,1),d.anisotropy=8,u&&(d.colorSpace=ge),d};return{map:l(e,!0),normalMap:l(t,!1),roughnessMap:l(n,!1)}}function Lf(){let e=document.createElement("canvas"),t=document.createElement("canvas"),n=document.createElement("canvas");e.width=t.width=n.width=512,e.height=t.height=n.height=512;let i=e.getContext("2d"),s=t.getContext("2d"),r=n.getContext("2d");i.fillStyle="#9a5846",i.fillRect(0,0,512,512),i.fillStyle="#c4bdb1",i.fillRect(0,0,58,512),i.fillRect(454,0,58,512),i.fillStyle="#c8ad72",i.fillRect(64,0,16,512),i.fillRect(432,0,16,512),s.fillStyle="rgb(128,128,255)",s.fillRect(0,0,512,512),r.fillStyle="#d4d4d4",r.fillRect(0,0,512,512);let a=16,c=32;for(let h=0;h<512/a;h++){let u=h*a,d=h%2*(c*.5);for(let f=-1;f<=512/c;f++){let p=f*c+d;if(p+c<=58||p>=454)continue;let m=(h*31+f*17)%13-6;i.fillStyle=m>=0?`rgba(255,245,235,${m*.009})`:`rgba(28,18,14,${-m*.012})`,i.fillRect(Math.max(80,p),u,Math.min(c-1,432-Math.max(80,p)),a-1)}i.strokeStyle="rgba(48,38,34,0.34)",i.lineWidth=1.2,i.beginPath(),i.moveTo(0,u),i.lineTo(512,u),i.stroke(),s.strokeStyle="rgb(102,102,238)",s.lineWidth=1.4,s.beginPath(),s.moveTo(0,u),s.lineTo(512,u),s.stroke()}for(let h=0;h<6500;h++){let u=Math.random()*.065;i.fillStyle=Math.random()>.5?`rgba(255,255,255,${u})`:`rgba(30,24,20,${u})`,i.fillRect(Math.random()*512,Math.random()*512,2,2)}let l=(h,u)=>{let d=new be(h);return d.wrapS=d.wrapT=Ie,d.anisotropy=8,u&&(d.colorSpace=ge),d};return{map:l(e,!0),normalMap:l(t,!1),roughnessMap:l(n,!1)}}function Df(){let e=document.createElement("canvas"),t=document.createElement("canvas"),n=document.createElement("canvas");e.width=t.width=n.width=512,e.height=t.height=n.height=512;let i=e.getContext("2d"),s=t.getContext("2d"),r=n.getContext("2d");i.fillStyle="#a6acb2",i.fillRect(0,0,512,512),s.fillStyle="rgb(128,128,255)",s.fillRect(0,0,512,512),r.fillStyle="#d4d4d4",r.fillRect(0,0,512,512);for(let c=0;c<4;c++)for(let l=0;l<2;l++){let h=(l*19+c*31)%9-4;i.fillStyle=h>=0?`rgba(255,255,255,${h*.01})`:`rgba(22,26,32,${-h*.012})`,i.fillRect(l*256,c*128,256,128)}i.strokeStyle="rgba(70,76,84,0.11)",i.lineWidth=1;for(let c=0;c<512;c+=4)i.beginPath(),i.moveTo(0,c),i.lineTo(512,c),i.stroke();i.fillStyle="rgba(42,48,56,0.14)",i.fillRect(512*.27-16,0,32,512),i.fillRect(512*.73-16,0,32,512),i.fillStyle="#8b9198",i.fillRect(0,0,22,512),i.fillRect(490,0,22,512),i.strokeStyle="rgba(38, 42, 48, 0.62)",i.lineWidth=2.6,s.strokeStyle="rgb(92, 92, 236)",s.lineWidth=3;for(let c of[i,s]){c.beginPath(),c.moveTo(512*.5,0),c.lineTo(512*.5,512);for(let l=0;l<=512;l+=128)c.moveTo(0,l),c.lineTo(512,l);c.stroke()}for(let c=0;c<8500;c++){let l=Math.random()*.06;i.fillStyle=Math.random()>.5?`rgba(255,255,255,${l})`:`rgba(30,34,40,${l})`,i.fillRect(Math.random()*512,Math.random()*512,2,2)}let a=(c,l)=>{let h=new be(c);return h.wrapS=h.wrapT=Ie,h.anisotropy=8,l&&(h.colorSpace=ge),h};return{map:a(e,!0),normalMap:a(t,!1),roughnessMap:a(n,!1)}}function Nf(){let t=document.createElement("canvas");t.width=512,t.height=256;let n=t.getContext("2d");n.fillStyle="#323842",n.fillRect(0,0,512,256),n.strokeStyle="#eab308",n.lineWidth=7,n.strokeRect(12,12,488,232),n.lineWidth=4,n.beginPath();for(let s=-256;s<768;s+=56)n.moveTo(s,14),n.lineTo(s+256-28,242),n.moveTo(s+256-28,14),n.lineTo(s,242);n.stroke(),n.fillStyle="rgba(50, 56, 66, 0.86)",n.fillRect(512*.5-135,256*.5-28,270,56),n.fillStyle="#facc15",n.textAlign="center",n.textBaseline="middle",n.font='700 32px "PingFang SC", sans-serif',n.fillText("\u6D88\u9632\u901A\u9053  \u7981\u6B62\u5360\u7528",512*.5,256*.5);let i=new be(t);return i.anisotropy=8,i.colorSpace=ge,i}function Hf(){let e=document.createElement("canvas"),t=document.createElement("canvas"),n=document.createElement("canvas");e.width=t.width=n.width=1024,e.height=t.height=n.height=1024;let i=e.getContext("2d"),s=t.getContext("2d"),r=n.getContext("2d");i.fillStyle="#3b5630",i.fillRect(0,0,1024,1024),s.fillStyle="rgb(128,128,255)",s.fillRect(0,0,1024,1024),r.fillStyle="#dedede",r.fillRect(0,0,1024,1024);let a=["#314827","#436036","#4d693d","#354d2b","#546b3e","#405632"];for(let h=0;h<420;h++){let u=Math.random()*1024,d=Math.random()*1024,f=28+Math.random()*88,p=i.createRadialGradient(u,d,f*.1,u,d,f);p.addColorStop(0,a[h%a.length]),p.addColorStop(1,"rgba(59,86,48,0)"),i.globalAlpha=.28,i.fillStyle=p,i.beginPath(),i.arc(u,d,f,0,Math.PI*2),i.fill()}let c=["#2a4022","#466238","#556f41","#524c34","#334b29","#5c7244"];for(let h=0;h<18e3;h++){i.fillStyle=c[h%c.length],i.globalAlpha=.22;let u=Math.random()*1024,d=Math.random()*1024,f=1.5+Math.random()*7.5;if(i.beginPath(),i.arc(u,d,f,0,Math.PI*2),i.fill(),h%2===0){let p=116+Math.floor(Math.random()*24),m=116+Math.floor(Math.random()*24);s.fillStyle=`rgb(${p},${m},250)`,s.fillRect(u,d,3,3);let g=195+Math.floor(Math.random()*52);r.fillStyle=`rgb(${g},${g},${g})`,r.fillRect(u,d,4,4)}}i.globalAlpha=1;let l=(h,u)=>{let d=new be(h);return d.wrapS=d.wrapT=Ie,d.repeat.set(28,28),d.anisotropy=8,u&&(d.colorSpace=ge),d};return{map:l(e,!0),normalMap:l(t,!1),roughnessMap:l(n,!1)}}function Wn(o){let t=document.createElement("canvas"),n=document.createElement("canvas"),i=document.createElement("canvas"),s=document.createElement("canvas");t.width=n.width=i.width=s.width=512,t.height=n.height=i.height=s.height=512;let r=t.getContext("2d"),a=n.getContext("2d"),c=i.getContext("2d"),l=s.getContext("2d");r.fillStyle=o.wallHex,r.fillRect(0,0,512,512),a.fillStyle="rgb(128,128,255)",a.fillRect(0,0,512,512),c.fillStyle="#d2d2d2",c.fillRect(0,0,512,512),l.fillStyle="#000000",l.fillRect(0,0,512,512),r.strokeStyle="rgba(24,22,20,0.085)",r.lineWidth=1;for(let f=0;f<512;f+=5)r.beginPath(),r.moveTo(0,f),r.lineTo(512,f),r.stroke();for(let f=0;f<512;f+=16)r.beginPath(),r.moveTo(f,0),r.lineTo(f,512),r.stroke();for(let f=0;f<4500;f++){let p=Math.random()*.045;r.fillStyle=Math.random()>.5?`rgba(255,252,245,${p})`:`rgba(20,24,28,${p})`,r.fillRect(Math.random()*512,Math.random()*512,2,2)}let h=512/o.cols,u=512/o.rows;for(let f=0;f<=o.cols;f++){let p=f*h,m=o.isModernCurtain?4:7;r.fillStyle=o.pilasterHex,r.fillRect(p-m*.5,0,m,512),r.fillStyle="rgba(18,22,28,0.14)",r.fillRect(p+m*.5,0,2,512),a.fillStyle="rgb(148,128,245)",a.fillRect(p-m*.5,0,2,512),a.fillStyle="rgb(108,128,245)",a.fillRect(p+m*.5-2,0,2,512)}for(let f=0;f<o.rows;f++){let p=f*u;r.fillStyle=o.spandrelHex,r.fillRect(0,p,512,u*.24);let m=r.createLinearGradient(0,p+u*.24,0,p+u*.39);m.addColorStop(0,"rgba(14,18,24,0.26)"),m.addColorStop(1,"rgba(14,18,24,0.0)"),r.fillStyle=m,r.fillRect(0,p+u*.24,512,u*.15),r.fillStyle=o.trimHex,r.fillRect(0,p+u*.21,512,3.5),a.fillStyle="rgb(128,172,244)",a.fillRect(0,p+u*.21,512,3.5);for(let g=0;g<o.cols;g++){let x=o.isModernCurtain?.07:o.hasAcLouvers?.16:.13,M=g*h+h*x,_=p+u*.27,y=h*(1-x*2-(o.hasAcLouvers?.08:0)),E=u*(o.hasBalcony?.68:.58);r.fillStyle="#151d24",r.fillRect(M-2.5,_-2.5,y+5,E+5),a.strokeStyle="rgb(88,88,232)",a.lineWidth=2.4,a.strokeRect(M,_,y,E);let v=(f*23+g*41)%13,S=r.createLinearGradient(M,_,M+y*.4,_+E);if(v<3?(S.addColorStop(0,"#2b4758"),S.addColorStop(.55,"#3d5e70"),S.addColorStop(1,"#243845")):v<8?(S.addColorStop(0,"#1c313f"),S.addColorStop(.6,"#2d4757"),S.addColorStop(1,"#192934")):v===10?(S.addColorStop(0,"#737775"),S.addColorStop(.48,"#5a6366"),S.addColorStop(.5,"#1e3240"),S.addColorStop(1,"#29404f")):(S.addColorStop(0,"#162632"),S.addColorStop(1,"#253b4a")),r.fillStyle=S,r.fillRect(M,_,y,E),r.fillStyle="rgba(195, 224, 242, 0.14)",r.beginPath(),r.moveTo(M+y*.15,_),r.lineTo(M+y*.42,_),r.lineTo(M+y*.12,_+E),r.lineTo(M,_+E),r.closePath(),r.fill(),r.strokeStyle=o.isModernCurtain?"rgba(182, 194, 206, 0.68)":"rgba(162, 174, 184, 0.62)",r.lineWidth=1.6,r.strokeRect(M+.8,_+.8,y-1.6,E-1.6),r.beginPath(),r.moveTo(M+y*.5,_),r.lineTo(M+y*.5,_+E),y>28&&(r.moveTo(M+y*.25,_+E*.32),r.lineTo(M+y*.25,_+E),r.moveTo(M+y*.75,_+E*.32),r.lineTo(M+y*.75,_+E)),r.moveTo(M,_+E*.32),r.lineTo(M+y,_+E*.32),r.stroke(),o.hasAcLouvers||o.hasBalcony){let T=M+y+3.2,w=Math.max(5,h*.13),R=E*.56;r.fillStyle="#3d454d",r.fillRect(T,_+2,w,R),r.fillStyle="#1d2228";for(let I=2;I<R-2;I+=3.5)r.fillRect(T+1,_+2+I,w-2,1.6);c.fillStyle="#707070",c.fillRect(T,_+2,w,R)}if(o.hasBalcony&&(r.fillStyle="rgba(164, 188, 202, 0.34)",r.fillRect(M,_+E*.56,y,E*.44),v===2||v===6||v===11)){let T=["#c46d5e","#5b82a6","#d8c89e","#6c8c74"];r.fillStyle=T[(f+g)%T.length],r.fillRect(M+y*.18,_+E*.42,y*.24,E*.24)}c.fillStyle="#161616",c.fillRect(M,_,y,E),(v===1||v===4||v===8||v===11)&&(l.fillStyle=v%2===0?"#ffe2b0":"#ffcf86",l.fillRect(M+2,_+2,y-4,E-4))}}let d=(f,p)=>{let m=new be(f);return m.wrapS=m.wrapT=Ie,m.anisotropy=8,p&&(m.colorSpace=ge),m};return{map:d(t,!0),normalMap:d(n,!1),roughnessMap:d(i,!1),emissiveMap:d(s,!0)}}function Ss(o){let n=document.createElement("canvas"),i=document.createElement("canvas"),s=document.createElement("canvas");n.width=i.width=s.width=512,n.height=i.height=s.height=512;let r=n.getContext("2d"),a=i.getContext("2d"),c=s.getContext("2d"),l=o==="greenway"?"#883c32":o==="campus"||o==="parking"?"#626365":"#515457";r.fillStyle=l,r.fillRect(0,0,512,512),a.fillStyle="rgb(128,128,255)",a.fillRect(0,0,512,512),c.fillStyle="#c8c8c8",c.fillRect(0,0,512,512);for(let u=0;u<14e3;u++){let d=Math.random()*512,f=Math.random()*512;if(o==="greenway"){let m=Math.floor(Math.random()*24)-12;r.fillStyle=`rgb(${136+m},${60+Math.floor(m*.5)},${50+Math.floor(m*.5)})`}else{let m=(o==="campus"||o==="parking"?88:72)+Math.floor(Math.random()*22);r.fillStyle=`rgb(${m},${m+2},${m+5})`}r.fillRect(d,f,1,1);let p=118+Math.floor(Math.random()*22);a.fillStyle=`rgb(${p},128,252)`,a.fillRect(d,f,1,1)}if(o==="parking"){r.strokeStyle="rgba(236, 240, 246, 0.88)",r.lineWidth=5;let u=6,d=512/u;for(let f=0;f<=u;f++){let p=f*d;r.beginPath(),r.moveTo(p,18),r.lineTo(p,188),r.moveTo(p,324),r.lineTo(p,494),r.stroke(),f<u&&(r.fillStyle="#d89e2a",r.fillRect(p+18,34,d-36,8),r.fillRect(p+18,470,d-36,8))}r.beginPath(),r.moveTo(0,18),r.lineTo(512,18),r.moveTo(0,494),r.lineTo(512,494),r.stroke()}else if(o!=="plain"){r.fillStyle="rgba(10, 13, 17, 0.22)",c.fillStyle="#7e7e7e";for(let f of[.24,.34,.66,.76])r.fillRect(512*f-14,0,28,512),c.fillRect(512*f-14,0,28,512);let u=r.createLinearGradient(0,0,30,0);u.addColorStop(0,"rgba(10,13,16,0.42)"),u.addColorStop(1,"rgba(10,13,16,0)"),r.fillStyle=u,r.fillRect(0,0,30,512);let d=r.createLinearGradient(482,0,512,0);d.addColorStop(0,"rgba(10,13,16,0)"),d.addColorStop(1,"rgba(10,13,16,0.42)"),r.fillStyle=d,r.fillRect(482,0,30,512)}if(o==="arterial"){r.fillStyle="rgba(244, 248, 252, 0.94)",r.fillRect(18,0,6.5,512),r.fillRect(512-24.5,0,6.5,512),r.fillStyle="rgba(238, 182, 48, 0.96)",r.fillRect(512*.5-8.5,0,5.5,512),r.fillRect(512*.5+3,0,5.5,512),r.strokeStyle="rgba(244, 248, 252, 0.85)",r.lineWidth=4.6,r.setLineDash([42,32]);for(let u of[512*.19,512*.34,512*.66,512*.81])r.beginPath(),r.moveTo(u,0),r.lineTo(u,512),r.stroke()}else o==="campus"?(r.fillStyle="rgba(244, 248, 252, 0.92)",r.fillRect(24,0,6,512),r.fillRect(482,0,6,512),r.fillStyle="rgba(154, 78, 64, 0.36)",r.fillRect(3,0,20,512),r.fillRect(489,0,20,512),r.strokeStyle="rgba(238, 184, 52, 0.94)",r.lineWidth=5.4,r.setLineDash([36,28]),r.beginPath(),r.moveTo(512*.5,0),r.lineTo(512*.5,512),r.stroke()):o==="greenway"&&(r.fillStyle="rgba(244, 246, 248, 0.88)",r.fillRect(14,0,5.5,512),r.fillRect(512-19.5,0,5.5,512),r.strokeStyle="rgba(244, 246, 248, 0.86)",r.lineWidth=5,r.setLineDash([32,28]),r.beginPath(),r.moveTo(512*.5,0),r.lineTo(512*.5,512),r.stroke());let h=(u,d)=>{let f=new be(u);return f.wrapS=f.wrapT=Ie,f.anisotropy=8,d&&(f.colorSpace=ge),f};return{map:h(n,!0),normalMap:h(i,!1),roughnessMap:h(s,!1)}}function Uf(){let t=document.createElement("canvas");t.width=512,t.height=256;let n=t.getContext("2d");n.fillStyle="#252a32",n.fillRect(0,0,512,256);for(let l=0;l<4e3;l++){let h=30+Math.floor(Math.random()*20);n.fillStyle=`rgb(${h},${h+2},${h+4})`,n.fillRect(Math.random()*512,Math.random()*256,2,2)}n.fillStyle="rgba(246, 249, 252, 0.94)",n.fillRect(16,10,480,10),n.fillRect(16,236,480,10);let i=11,s=24,a=(512-s*2)/(i*2-1);for(let l=0;l<i;l++)n.fillStyle="rgba(248, 250, 252, 0.96)",n.fillRect(s+l*2*a,34,a*1.14,188);let c=new be(t);return c.anisotropy=8,c.colorSpace=ge,c}function zf(){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.fillStyle="#d4ecfc",t.fillRect(0,0,512,512);for(let i=0;i<520;i++){let s=Math.random()*512,r=Math.random()*512,a=14+Math.random()*48,c=5+Math.random()*14;t.fillStyle=i%2===0?"rgba(180, 224, 250, 0.16)":"rgba(110, 172, 214, 0.16)",t.beginPath(),t.ellipse(s,r,a,c,.18,0,Math.PI*2),t.fill()}for(let i=0;i<1600;i++)t.fillStyle="rgba(232, 247, 255, 0.16)",t.fillRect(Math.random()*512,Math.random()*512,4+Math.random()*9,1.5);let n=new be(e);return n.wrapS=n.wrapT=Ie,n.repeat.set(1,1),n.anisotropy=8,n.colorSpace=ge,n}function Bf(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");t.fillStyle="#2d7694",t.fillRect(0,0,256,256);let n=["#3c86a2","#266582","#498b9c","#205975","#578e99"];for(let s=0;s<1600;s++)t.fillStyle=n[s%n.length],t.globalAlpha=.36,t.beginPath(),t.arc(Math.random()*256,Math.random()*256,1.5+Math.random()*4.2,0,Math.PI*2),t.fill();t.globalAlpha=1;let i=new be(e);return i.wrapS=i.wrapT=Ie,i.repeat.set(1,1),i.colorSpace=ge,i}function Jo(o=1){let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d"),i=n.createImageData(256,256);for(let r=0;r<256;r++)for(let a=0;a<256;a++){let c=a/256*Math.PI*2,l=r/256*Math.PI*2,h=Math.sin(c*5+Math.cos(l*4))*.5+Math.sin(c*13-l*9)*.26,u=Math.cos(l*6+Math.sin(c*5))*.5+Math.cos(l*12+c*6)*.24,d=(r*256+a)*4;i.data[d]=Math.floor((h*.22+.5)*255),i.data[d+1]=Math.floor((u*.22+.5)*255),i.data[d+2]=255,i.data[d+3]=255}n.putImageData(i,0,0);let s=new be(t);return s.wrapS=s.wrapT=Ie,s.repeat.set(o,o),s}function Ff(){let o=document.createElement("canvas");o.width=o.height=512;let e=o.getContext("2d"),t=e.createLinearGradient(0,0,0,512);t.addColorStop(0,"#182c3a"),t.addColorStop(.45,"#274356"),t.addColorStop(1,"#142430"),e.fillStyle=t,e.fillRect(0,0,512,512),e.fillStyle="rgba(180, 214, 236, 0.12)",e.beginPath(),e.moveTo(60,0),e.lineTo(190,0),e.lineTo(40,512),e.lineTo(0,512),e.closePath(),e.fill();for(let i=0;i<8;i++)e.fillStyle="rgba(8, 15, 22, 0.55)",e.fillRect(0,i*64,512,13);e.strokeStyle="rgba(182, 198, 212, 0.46)",e.lineWidth=2.2;for(let i=0;i<=512;i+=32)e.beginPath(),e.moveTo(i,0),e.lineTo(i,512),e.stroke();e.strokeStyle="rgba(155, 175, 190, 0.34)";for(let i=0;i<=512;i+=64)e.beginPath(),e.moveTo(0,i),e.lineTo(512,i),e.stroke();let n=new be(o);return n.wrapS=n.wrapT=Ie,n.repeat.set(3,2),n.anisotropy=8,n.colorSpace=ge,n}function Of(){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,8,64,64,62);n.addColorStop(0,"rgba(16, 24, 14, 0.44)"),n.addColorStop(.55,"rgba(20, 30, 18, 0.22)"),n.addColorStop(1,"rgba(20, 30, 18, 0.0)"),t.fillStyle=n,t.fillRect(0,0,128,128);let i=new be(e);return i.colorSpace=ge,i}function kf(){let o=document.createElement("canvas");o.width=512,o.height=1024;let e=o.getContext("2d");for(let n=0;n<16;n++)e.fillStyle=n%2===0?"#356236":"#3f6d40",e.fillRect(0,n*1024/16,512,1024/16+1);e.strokeStyle="rgba(244,247,244,0.92)",e.lineWidth=4,e.strokeRect(24,24,464,976),e.beginPath(),e.moveTo(24,512),e.lineTo(488,512),e.stroke(),e.beginPath(),e.arc(256,512,66,0,Math.PI*2),e.stroke(),e.strokeRect(126,24,260,118),e.strokeRect(126,882,260,118),e.strokeRect(184,24,144,44),e.strokeRect(184,956,144,44);let t=new be(o);return t.anisotropy=8,t.colorSpace=ge,t}function Gf(){let o=document.createElement("canvas");o.width=o.height=256;let e=o.getContext("2d");e.fillStyle="#305466",e.fillRect(0,0,256,256),e.fillStyle="#366351",e.fillRect(18,18,220,220),e.strokeStyle="rgba(245,248,250,0.90)",e.lineWidth=3,e.strokeRect(22,22,212,212),e.beginPath(),e.moveTo(22,128),e.lineTo(234,128),e.stroke(),e.beginPath(),e.arc(128,128,26,0,Math.PI*2),e.stroke(),e.strokeRect(92,22,72,48),e.strokeRect(92,186,72,48);let t=new be(o);return t.anisotropy=4,t.colorSpace=ge,t}function De(o,e="",t="#262d36",n="#f4efe4"){let i=`${o}|${e}|${t}|${n}`,s=bc.get(i);if(s)return s;let r=document.createElement("canvas");r.width=512,r.height=128;let a=r.getContext("2d");a.fillStyle=t,a.fillRect(0,0,512,128),a.strokeStyle="rgba(255,245,225,0.28)",a.lineWidth=3,a.strokeRect(5,5,502,118),a.fillStyle=n,a.textAlign="center",a.textBaseline="middle",a.font='600 42px "Songti SC", "STSong", "PingFang SC", serif',a.fillText(o,256,e?50:66),e&&(a.font="500 15px -apple-system, BlinkMacSystemFont, sans-serif",a.fillStyle="rgba(235,232,224,0.82)",a.fillText(e,256,94));let c=new be(r);c.anisotropy=4,c.colorSpace=ge;let l=new k({map:c,roughness:.42,metalness:.24});return bc.set(i,l),l}function vt(o,e,t,n="#ffffff",i="#ffd166"){let s=`${o}|${e}|${t}|${n}|${i}`,r=Ac.get(s);if(r)return r;let a=document.createElement("canvas");a.width=512,a.height=128;let c=a.getContext("2d");c.fillStyle=t,c.fillRect(0,0,512,128),c.fillStyle=i,c.fillRect(0,114,512,14),c.fillRect(14,18,12,82),c.fillStyle=n,c.textAlign="left",c.textBaseline="middle",c.font='700 44px "PingFang SC", "Hiragino Sans GB", sans-serif',c.fillText(o,42,50),c.font='600 20px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif',c.fillStyle="rgba(255,255,255,0.88)",c.fillText(e,44,92);let l=new be(a);l.anisotropy=4,l.colorSpace=ge;let h=new k({map:l,emissive:new ce(t),emissiveMap:l,emissiveIntensity:.22,roughness:.34,metalness:.12});return Ac.set(s,h),h}function Cc(o,e,t){let n=`${o}|${e}|${t}`,i=Rc.get(n);if(i)return i;let s=document.createElement("canvas");s.width=512,s.height=256;let r=s.getContext("2d");r.fillStyle="#1b4b82",r.fillRect(0,0,512,158),r.fillStyle="#f2efe9",r.fillRect(0,158,512,98),r.fillStyle="#8b2635",r.fillRect(0,152,512,8),r.strokeStyle="rgba(255,255,255,0.85)",r.lineWidth=4,r.strokeRect(6,6,500,244),r.fillStyle="#ffffff",r.textAlign="center",r.textBaseline="middle",r.font='700 50px "PingFang SC", "Hiragino Sans GB", sans-serif',r.fillText(o,256,64),r.font="600 21px -apple-system, BlinkMacSystemFont, sans-serif",r.fillStyle="rgba(235, 243, 255, 0.92)",r.fillText(e.toUpperCase(),256,122),r.font='600 25px "PingFang SC", sans-serif',r.fillStyle="#24303c",r.fillText(t,256,208);let a=new be(s);a.anisotropy=4,a.colorSpace=ge;let c=new k({map:a,roughness:.36,metalness:.18});return Rc.set(n,c),c}function Pc(){let o=Hf(),e=cn("#c4bdb1","rgba(72,68,62,0.30)",8,8,32,"#b8b1a5"),t=Af(),n=Cf(),i=Pf(),s=If(),r=cn("#cbc4b9","rgba(54,52,48,0.48)",2,8,1),a=Lf(),c=Df(),l=cn("#cfc9be","rgba(78,74,68,0.28)",6,8,5,"#c5bfb3"),h=cn("#bdb4a5","rgba(68,62,54,0.32)",6,8,4,"#b2a898"),u=cn("#964b3b","rgba(52,24,18,0.38)",8,16,4,"#884132",4,!0),d=cn("#82282a","rgba(44,14,16,0.36)",6,12,3,"#752124",3,!0),f=cn("#a7a59e","rgba(58,58,54,0.34)",4,6,4,"#9d9b94"),p=cn("#93979c","rgba(52,56,62,0.42)",8,8,6,"#898e94"),m=cn("#c6cdd5","rgba(72,80,90,0.32)",16,4,6,"#bcc4cd"),g=Ss("arterial"),x=Ss("campus"),M=Ss("plain"),_=Ss("greenway"),y=Ss("parking"),E=Uf(),v=Nf(),S=Jo(22),T=Jo(1),w=Jo(1),R=zf(),I=Bf(),N=Wn({wallHex:"#c9bfb0",spandrelHex:"#afa291",pilasterHex:"#d3cabd",trimHex:"#dfd7ca",cols:8,rows:5,hasAcLouvers:!0});N.map.repeat.set(3,1),N.normalMap.repeat.set(3,1),N.roughnessMap.repeat.set(3,1),N.emissiveMap.repeat.set(3,1);let F=Wn({wallHex:"#b8c3ce",spandrelHex:"#8d9cab",pilasterHex:"#c6cfd8",trimHex:"#d5dde5",cols:8,rows:6,hasAcLouvers:!0});F.map.repeat.set(3,1),F.normalMap.repeat.set(3,1),F.roughnessMap.repeat.set(3,1),F.emissiveMap.repeat.set(3,1);let U=Wn({wallHex:"#c8cfd7",spandrelHex:"#944738",pilasterHex:"#b8c0c9",trimHex:"#d8dee5",cols:10,rows:7,isModernCurtain:!0});U.map.repeat.set(2,1),U.normalMap.repeat.set(2,1),U.roughnessMap.repeat.set(2,1),U.emissiveMap.repeat.set(2,1);let Z=Wn({wallHex:"#cfc5b4",spandrelHex:"#b39d86",pilasterHex:"#dad1c2",trimHex:"#e3dccf",cols:8,rows:6,hasBalcony:!0});Z.map.repeat.set(2,1),Z.normalMap.repeat.set(2,1),Z.roughnessMap.repeat.set(2,1),Z.emissiveMap.repeat.set(2,1);let V=Wn({wallHex:"#c7cbc4",spandrelHex:"#8da199",pilasterHex:"#d3d7d1",trimHex:"#dfe3dd",cols:8,rows:6,hasBalcony:!0});V.map.repeat.set(2,1),V.normalMap.repeat.set(2,1),V.roughnessMap.repeat.set(2,1),V.emissiveMap.repeat.set(2,1);let K=Wn({wallHex:"#d1c8c2",spandrelHex:"#9a686a",pilasterHex:"#dcd4cf",trimHex:"#e6dfdb",cols:8,rows:6,hasBalcony:!0});K.map.repeat.set(2,1),K.normalMap.repeat.set(2,1),K.roughnessMap.repeat.set(2,1),K.emissiveMap.repeat.set(2,1);let se=Wn({wallHex:"#c2c5ca",spandrelHex:"#8e96a0",pilasterHex:"#ced1d6",trimHex:"#dcdfe3",cols:8,rows:6});se.map.repeat.set(2,1),se.normalMap.repeat.set(2,1),se.roughnessMap.repeat.set(2,1),se.emissiveMap.repeat.set(2,1);let Q=L=>new k({map:L.map,normalMap:L.normalMap,normalScale:new G(.52,.52),roughnessMap:L.roughnessMap,roughness:.85,metalness:.08,emissive:new ce(16768936),emissiveMap:L.emissiveMap,emissiveIntensity:.03}),ae=document.createElement("canvas");ae.width=ae.height=512;let re=ae.getContext("2d");for(let L=0;L<12;L++){let D=L*512/12;re.fillStyle="#362923",re.fillRect(0,D,512,44),re.fillStyle="hsl(26,20%,"+(34+L*13%8)+"%)",re.fillRect(0,D+1.3,512,40);for(let W=0;W<92;W++)re.fillStyle=W%2?"#2c1d161f":"#f4cd9818",re.fillRect((W*47+L*19)%610-95,D+2+W*31%39,63+W%5*13,1)}let fe=new be(ae);fe.colorSpace=ge,fe.anisotropy=4;let $=document.createElement("canvas");$.width=512,$.height=512;let ue=$.getContext("2d"),ye=ue.createLinearGradient(0,0,0,512);ye.addColorStop(0,"#f8fcff"),ye.addColorStop(.64,"#bad2dc"),ye.addColorStop(1,"#7e9199"),ue.fillStyle=ye,ue.fillRect(0,0,512,512);for(let L=0;L<10;L++)ue.fillStyle=L%3===0?"#36444738":"#e4e9de15",ue.fillRect(L*51.2,0,51.2,512);let Se=new be($);Se.wrapS=Se.wrapT=Ie,Se.repeat.set(1,14/4.85),Se.colorSpace=ge;let pe={readingRoomGlass:new k({map:Se,color:10077915,roughness:.17,metalness:.22,envMapIntensity:1.35,emissive:16240530,emissiveMap:Se,emissiveIntensity:0}),terrainLawn:new k({map:o.map,normalMap:o.normalMap,normalScale:new G(.28,.28),roughnessMap:o.roughnessMap,roughness:.94,metalness:0}),granitePlaza:new k({map:e.map,normalMap:e.normalMap,normalScale:new G(.34,.34),roughnessMap:e.roughnessMap,roughness:.78,metalness:.04}),plazaInlayGranite:new k({map:t.map,normalMap:t.normalMap,normalScale:new G(.36,.36),roughnessMap:t.roughnessMap,roughness:.75,metalness:.05}),warmSandstonePlaza:new k({map:n.map,normalMap:n.normalMap,normalScale:new G(.36,.36),roughnessMap:n.roughnessMap,roughness:.77,metalness:.04}),courtyardPaver:new k({map:i.map,normalMap:i.normalMap,normalScale:new G(.34,.34),roughnessMap:i.roughnessMap,roughness:.82,metalness:.03}),sidewalkTile:new k({map:s.map,normalMap:s.normalMap,normalScale:new G(.32,.32),roughnessMap:s.roughnessMap,roughness:.82,metalness:.02}),brickWalkway:new k({map:a.map,normalMap:a.normalMap,normalScale:new G(.36,.36),roughnessMap:a.roughnessMap,roughness:.84,metalness:.02}),greenwayRedAsphalt:new k({map:_.map,normalMap:_.normalMap,normalScale:new G(.28,.28),roughnessMap:_.roughnessMap,roughness:.84,metalness:.03}),curbGranite:new k({map:r.map,normalMap:r.normalMap,normalScale:new G(.38,.38),roughnessMap:r.roughnessMap,roughness:.76,metalness:.04}),asphaltArterial:new k({map:g.map,normalMap:g.normalMap,normalScale:new G(.3,.3),roughnessMap:g.roughnessMap,roughness:.85,metalness:.04}),asphaltCampus:new k({map:x.map,normalMap:x.normalMap,normalScale:new G(.28,.28),roughnessMap:x.roughnessMap,roughness:.87,metalness:.03}),asphaltPlain:new k({map:M.map,normalMap:M.normalMap,normalScale:new G(.28,.28),roughnessMap:M.roughnessMap,roughness:.86,metalness:.03,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),concreteRoad:new k({map:c.map,normalMap:c.normalMap,normalScale:new G(.34,.34),roughnessMap:c.roughnessMap,roughness:.84,metalness:.03}),parkingLotAsphalt:new k({map:y.map,normalMap:y.normalMap,normalScale:new G(.26,.26),roughnessMap:y.roughnessMap,roughness:.86,metalness:.03}),crosswalkMarking:new k({map:E,roughness:.82,metalness:.03,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),fireLaneMarking:new k({map:v,roughness:.82,metalness:.03,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),pearlRiverWater:new We({color:1462900,normalMap:S,normalScale:new G(.32,.32),roughness:.18,metalness:.06,reflectivity:.65,clearcoat:.28,clearcoatRoughness:.22,envMapIntensity:.45}),lakeWater:new We({map:R,vertexColors:!0,color:16777215,normalMap:T,normalScale:new G(.24,.24),roughness:.17,metalness:.05,reflectivity:.66,clearcoat:.28,clearcoatRoughness:.2,envMapIntensity:.52}),streamWater:new We({map:R,vertexColors:!0,color:16777215,normalMap:w,normalScale:new G(.26,.26),roughness:.19,metalness:.04,reflectivity:.64,clearcoat:.26,clearcoatRoughness:.2,envMapIntensity:.5}),lakeShallowBed:new k({map:I,roughness:.72,metalness:.03}),graniteLight:new k({map:l.map,normalMap:l.normalMap,normalScale:new G(.32,.32),roughnessMap:l.roughnessMap,roughness:.74,metalness:.05}),graniteWarm:new k({map:h.map,normalMap:h.normalMap,normalScale:new G(.34,.34),roughnessMap:h.roughnessMap,roughness:.78,metalness:.04}),terracottaCladding:new k({map:u.map,normalMap:u.normalMap,normalScale:new G(.42,.42),roughnessMap:u.roughnessMap,roughness:.76,metalness:.04}),crimsonCorridor:new k({map:d.map,normalMap:d.normalMap,normalScale:new G(.36,.36),roughnessMap:d.roughnessMap,roughness:.66,metalness:.08}),rawConcrete:new k({map:f.map,normalMap:f.normalMap,normalScale:new G(.38,.38),roughnessMap:f.roughnessMap,roughness:.86,metalness:.04}),roofWaterproofConcrete:new k({map:p.map,normalMap:p.normalMap,normalScale:new G(.32,.32),roughnessMap:p.roughnessMap,roughness:.86,metalness:.04}),titaniumSilverRoof:new k({map:m.map,normalMap:m.normalMap,normalScale:new G(.28,.28),roughnessMap:m.roughnessMap,roughness:.38,metalness:.52,envMapIntensity:.68}),structuralSteelDark:new k({color:3028800,roughness:.42,metalness:.64}),roofGardenLawn:new k({map:o.map,roughness:.92,metalness:0,color:13689544}),hedgeFoliage:new k({color:2837797,normalMap:o.normalMap,normalScale:new G(.45,.45),roughness:.9,metalness:0}),bougainvilleaFlower:new k({color:11871843,roughness:.82,metalness:.02}),treeShadowAo:new Ze({map:Of(),transparent:!0,depthWrite:!1,opacity:.85}),facadeHumanities:Q(N),facadeScience:Q(F),facadeModern2024:Q(U),facadeDormWarm:Q(Z),facadeDormCool:Q(V),facadeDormPlum:Q(K),facadeAdmin:Q(se),curtainGlassCoated:new We({map:Ff(),color:9283770,roughness:.14,metalness:.2,reflectivity:.84,clearcoat:.75,clearcoatRoughness:.12,envMapIntensity:.68,emissive:new ce(1782340),emissiveIntensity:.05}),balconyGlass:new We({color:9414840,roughness:.18,metalness:.16,transparent:!0,opacity:.68,envMapIntensity:.52}),lobbyWarmGlass:new k({color:13944238,emissive:new ce(16171894),emissiveIntensity:.18,roughness:.22,metalness:.22}),shopfrontLit:new k({color:15128510,emissive:new ce(16763514),emissiveIntensity:.24,roughness:.24,metalness:.18}),trackSyntheticRed:new k({color:9846836,roughness:.84,metalness:.02}),footballTurf:new k({map:kf(),roughness:.9,metalness:0}),basketballCourt:new k({map:Gf(),roughness:.84,metalness:.02}),swimmingPoolWater:new We({color:1996952,normalMap:S,roughness:.14,metalness:.05,clearcoat:.45,envMapIntensity:.48}),teakTimber:new k({map:fe,roughness:.82,metalness:.02}),streetLampEmissive:new k({color:16710123,emissive:new ce(16569229),emissiveIntensity:.18}),setWetness(L){let D=Ae.clamp(L,0,1);pe.asphaltArterial.roughness=Ae.lerp(.85,.22,D),pe.asphaltCampus.roughness=Ae.lerp(.87,.24,D),pe.asphaltPlain.roughness=Ae.lerp(.86,.23,D),pe.concreteRoad.roughness=Ae.lerp(.84,.26,D),pe.parkingLotAsphalt.roughness=Ae.lerp(.86,.23,D),pe.greenwayRedAsphalt.roughness=Ae.lerp(.84,.24,D),pe.crosswalkMarking.roughness=Ae.lerp(.82,.25,D),pe.fireLaneMarking.roughness=Ae.lerp(.82,.25,D),pe.granitePlaza.roughness=Ae.lerp(.78,.2,D),pe.plazaInlayGranite.roughness=Ae.lerp(.75,.2,D),pe.warmSandstonePlaza.roughness=Ae.lerp(.77,.22,D),pe.courtyardPaver.roughness=Ae.lerp(.82,.25,D),pe.sidewalkTile.roughness=Ae.lerp(.82,.26,D),pe.brickWalkway.roughness=Ae.lerp(.84,.26,D),pe.curbGranite.roughness=Ae.lerp(.76,.24,D);let W=Ae.lerp(1,.76,D);pe.asphaltArterial.color.setScalar(W),pe.asphaltCampus.color.setScalar(W),pe.asphaltPlain.color.setScalar(W),pe.concreteRoad.color.setScalar(Ae.lerp(1,.8,D)),pe.parkingLotAsphalt.color.setScalar(W),pe.greenwayRedAsphalt.color.setScalar(Ae.lerp(1,.8,D)),pe.brickWalkway.color.setScalar(Ae.lerp(1,.82,D)),pe.granitePlaza.color.setScalar(Ae.lerp(1,.84,D)),pe.plazaInlayGranite.color.setScalar(Ae.lerp(1,.84,D)),pe.warmSandstonePlaza.color.setScalar(Ae.lerp(1,.84,D)),pe.courtyardPaver.color.setScalar(Ae.lerp(1,.83,D))},setNightIllumination(L){let D=Ae.clamp(L,0,1);for(let W of[pe.facadeHumanities,pe.facadeScience,pe.facadeModern2024,pe.facadeDormWarm,pe.facadeDormCool,pe.facadeDormPlum,pe.facadeAdmin])W.emissiveIntensity=Ae.lerp(.03,.94,D);pe.readingRoomGlass.emissiveIntensity=.46*D,pe.lobbyWarmGlass.emissiveIntensity=Ae.lerp(.18,1.38,D),pe.shopfrontLit.emissiveIntensity=Ae.lerp(.24,1.68,D),pe.curtainGlassCoated.emissiveIntensity=Ae.lerp(.05,.4,D),pe.streetLampEmissive.emissiveIntensity=Ae.lerp(.18,2.8,D)}};return pe}var Nr=[[-150,250],[-170,250],[-198,244],[-225,224],[-241,195],[-246,160],[-246,123],[-246,78],[-246,38],[-246,0],[-246,-50],[-246,-86],[-242,-111],[-231,-144],[-215,-175],[-190,-213],[-166,-245],[-137,-273],[-120,-303],[-106,-325],[-81,-340],[-57,-344],[-38,-344]],Hr=new Rt(Nr.map(([o,e])=>new A(o,0,e)));Hr.arcLengthDivisions=1600;var ws=Hr.getLength(),nt=Math.round(ws/6.6),Xn=.36,He=4.66,je=3.65,zt=10.4,zr=[-246,-47],Ic=[-246,-42],Lc=[-246,-85];function Yn(o,e=0){let t=Hr.getPointAt(o),n=Hr.getTangentAt(o);return[t.x-n.z*e,t.z+n.x*e]}var Ur=Array.from({length:nt*2+1},(o,e)=>Yn(e/(nt*2))),Si=[Nr[0],Nr[Nr.length-1]],Br=o=>He-Math.min(1,Math.max(0,o/zt))*(He-.12),Vf=Ur.slice(1).map(([o,e],t)=>{let[n,i]=Ur[t],s=o-n,r=e-i,a=Math.hypot(s,r);return{x:n,z:i,dx:s/a,dz:r/a,length:a}});function Xt(o,e,t){let n=t*t;if(o<-247-t||o>-38+t||e<-345-t||e>251+t)return t;for(let i of Vf){if(Math.abs(i.x-o)>t+i.length||Math.abs(i.z-e)>t+i.length)continue;let s=Math.max(0,Math.min(i.length,(o-i.x)*i.dx+(e-i.z)*i.dz)),r=(o-i.x-i.dx*s)**2+(e-i.z-i.dz*s)**2;r<n&&(n=r)}return Math.sqrt(n)}function Qo(o,e,t=0){for(let[n,i]of Si)if(!(o<=n||Math.abs(e-i)>je+.5)){if(o<=n+zt&&Math.abs(e-i)<2.65){let s=Br(o-n);if(t>=s-1)return s}return null}return Xt(o,e,4)>=je?null:t>=He-1?He:Xn}var Fr={"culture-gallery":[...zr,0],"library-main":[0,0,0],"library-annex":[88,63,0],"zhishan-lake":[-109,-37,0],"dexin-pavilion":[-143,-17,0],"boya-bridge":[-122,-5,0],"motto-tower":[-80,92,0],gymnasium:[0,-288,0],"north-stadium":[0,-503,0],"sports-courts":[139,-478,0],"innovation-bldg":[-260,38,0],"science-north":[-346,-34,0],"science-south":[-346,108,0],"science-lab":[-206,312,0],"electronic-info":[-348,238,0],"engineering-complex":[-285,-242,-.5],"admin-west":[-91,250,0],"admin-east":[94,250,0],"zhonghuan-overpass":[139,-4,-1.17],"east-zhonghuan-overpass":[408,130,-.09],"xue4-gate":[240,-342,-.85],"commercial-center":[240,-84,-1.32],"juyuan-dorms":[355,-316,0],"juyuan-canteen":[332,-212,-.85],"lanyuan-dorms":[490,-211,0],"lanyuan-canteen":[581,-207,-.68],"graduate-dorms":[168,-453,0],"rongxuan-apartments":[636,-92,0],"heyiwei-stream":[404,-220,0],"julan-bridge":[404,-220,-.65],"zhuyuan-dorms":[394,18,0],"meiyuan-dorms":[655,50,0],"meiyuan-canteen":[786,31,0],"campus-clinic":[466,-49,-.32],"parcel-stations":[451,-391,-.45],"central-parcel-station":[513,-68,-.28],wenqing:[201,285,0],wenxin:[315,285,0],"wenjun-west":[251,194,0],"wenjun-east":[349,194,0],wenyuan:[162,190,0],wenji:[483,202,0],"arts-music":[669,257,0]},Or={"culture-gallery":Ic,"main-gate":[38,481],"electronic-info":[-295,258],"engineering-complex":[-246,-183],"library-main":[0,99],"library-annex":[83,89],"zhishan-lake":[-85,-5],"motto-tower":[-62,92],"dexin-pavilion":[-143,-11],"boya-bridge":[-84,-5],"juyuan-canteen":[367,-192],"lanyuan-canteen":[606,-169],"julan-bridge":[393,-228],"heyiwei-stream":[396,-242],"graduate-dorms":[203,-400],"xue4-gate":[235,-335],"commercial-center":[194,-42],"campus-clinic":[480,-27],"zhonghuan-overpass":[113,7],"east-zhonghuan-overpass":[406,155],"north-stadium":[0,-400],gymnasium:[58,-286],"innovation-bldg":[-203,38],"science-south":[-290,110],"science-north":[-291,-34],"rongxuan-apartments":[619,-38]},Dc={"meiyuan-dorms":"B1\u2013B10","zhuyuan-dorms":"B11\u2013B15","lanyuan-dorms":"B16\u2013B20","juyuan-dorms":"B21\u2013B25"},Yt={"juyuan-dorms":[[1,277,-277,-.86,"bar"],[2,374,-269,-.82,"court"],[3,320,-320,2.32,"court"],[4,425,-316,-.82,"court"],[5,371,-367,2.32,"court"]],"lanyuan-dorms":[[1,506,-113,-2.09,"court"],[2,434,-155,1.03,"court"],[3,541,-160,-.58,"bar"],[4,477,-214,.89,"court"],[5,523,-268,.86,"court"]],"zhuyuan-dorms":[[1,427,75,-1.71,"court"],[2,351,66,1.42,"court"],[3,439,9,-1.79,"court"],[4,362,-7,1.36,"court"],[5,382,-82,1.24,"court"]],"meiyuan-dorms":[[1,770,115,-.08,"bar"],[2,702,103,-1.64,"court"],[3,634,98,-1.64,"court"],[4,562,94,1.5,"court"],[5,710,49,-.07,"bar"],[6,638,44,-.08,"bar"],[7,570,40,-.08,"bar"],[8,718,0,1.51,"court"],[9,643,-5,-1.64,"court"],[10,574,-10,1.45,"court"]]},Wf={"culture-gallery":Lc};for(let[o,e]of Object.entries({"juyuan-dorms":2,"lanyuan-dorms":4,"zhuyuan-dorms":3,"meiyuan-dorms":2})){let[,t,n,i]=Yt[o].find(([s])=>s===e);Or[o]=[t+23.8*Math.sin(i),n+23.8*Math.cos(i)],Wf[o]=[t,n]}var Ct=[[-93,12],[-98,-8],[-91,-37],[-76,-61],[-62,-76],[-36,-81],[-10,-76],[17,-80],[41,-65],[73,-58],[88,-47],[85,-94],[88,-123],[78,-140],[56,-145],[48,-174],[23,-175],[-3,-171],[-37,-177],[-54,-202],[-74,-207],[-80,-188],[-78,-160],[-83,-134],[-102,-99],[-121,-78],[-113,-64],[-120,-47],[-132,-23],[-147,-13],[-161,0],[-150,10],[-141,25],[-143,51],[-151,72],[-145,96],[-141,123],[-122,140],[-93,136],[-75,130],[-52,136],[-34,128],[-27,108],[-47,106],[-76,117],[-102,109],[-106,86],[-95,70],[-70,60],[-52,52],[-64,47],[-89,48]],Ti=[[-23,-128],[-12,-148],[10,-150],[22,-139],[19,-114],[5,-103],[-16,-111]],kr=[[96,14],[111,31],[127,51],[146,70],[135,84],[117,91],[96,114],[57,128],[28,116],[62,107],[110,84],[116,65],[108,45]],Gr=[[514,-351],[483,-337],[454,-298],[431,-264],[404,-220],[390,-191],[376,-159]],Nc=[[100,-115],[88,-117],[78,-119]];var Vr=[[-62,-194],[-89,-216],[-114,-246],[-132,-296],[-161,-336],[-203,-387],[-255,-444],[-290,-474]],bi=[[-605,-198],[-460,-267],[-290,-474],[-170,-642],[12,-974],[308,-1530],[980,-2700],[3100,-2750],[3150,250],[1630,435],[1110,564],[716,562],[411,534],[85,548],[-293,590],[-741,566],[-837,420],[-810,-96]];function wi(o,e,t){let n=!1;for(let i=0,s=t.length-1;i<t.length;s=i++){let[r,a]=t[i],[c,l]=t[s];a>e!=l>e&&o<r+(c-r)*(e-a)/(l-a)&&(n=!n)}return n}var Ri=(o,e)=>wi(o,e,Ct)&&!wi(o,e,Ti)||wi(o,e,kr),at={west:-156,east:-88,z:-5};function Ai(o){let e=Math.min(1,Math.max(0,(o-.16)/.68));return .76+1.72*(4*e*(1-e))}function Hc(o,e,t){let n=1/0;for(let i=0;i<t.length-1;i++){let[s,r]=t[i],[a,c]=t[i+1],l=a-s,h=c-r,u=l*l+h*h,d=u>1e-4?((o-s)*l+(e-r)*h)/u:0;d<0?d=0:d>1&&(d=1);let f=o-(s+d*l),p=e-(r+d*h),m=f*f+p*p;m<n&&(n=m)}return Math.sqrt(n)}var Wr=class{colliders=[];clear(){this.colliders.length=0}addBoxCollider(e,t,n,i,s=0,r=25,a=!1,c=0){this.colliders.push({cx:e,cz:t,halfW:n*.5,halfD:i*.5,rotY:s,maxY:r,isWalkableDeck:a,deckMinY:c})}resolvePlayerMovement(e,t,n,i,s,r=.55){let a=n,c=i,l=.1,h=!1;for(let f of this.colliders){let p=a-f.cx,m=c-f.cz,g=Math.cos(-f.rotY),x=Math.sin(-f.rotY),M=p*g+m*x,_=-p*x+m*g;if(f.isWalkableDeck){Math.abs(M)<=f.halfW&&Math.abs(_)<=f.halfD&&s>=(f.deckMinY??0)-1.2&&(l=Math.max(l,f.maxY),h=!0);continue}if(s>f.maxY+.2)continue;let y=f.halfW+r,E=f.halfD+r;if(Math.abs(M)<y&&Math.abs(_)<E){let v=y-Math.abs(M),S=E-Math.abs(_),T=M,w=_;v<S?T=M>=0?y:-y:w=_>=0?E:-E;let R=Math.cos(f.rotY),I=Math.sin(f.rotY);a=f.cx+T*R+w*I,c=f.cz-T*I+w*R}}a<-452&&(a=-452),a>895&&(a=895),c<-630&&(c=-630),c>488&&(c=488);let u=s>=He-1;u&&Qo(e,t,s)===He&&Xt(a,c,4)>2.74&&Xt(a,c,4)>Xt(e,t,4)&&(Si.some(([p,m])=>a>=p&&Math.abs(c-m)<2.4)||(a=e,c=t));for(let[f,p]of Si)if(!(a<f||a>f+zt||Math.abs(c-p)>3.2)){if(e<=f&&u&&Math.abs(c-p)>2.35){a=e,c=t;continue}Math.abs(t-p)<2.65&&e>f&&e<f+zt?c=p+Math.min(2.35,Math.max(-2.35,c-p)):a<f+zt-.5&&(Math.abs(t-p)>=2.65||e<=f&&!u)&&(a=e,c=t)}let d=Uc(a,c,s);d!==null?l=Math.max(l,d):!h&&Xr(a,c)&&(a=e,c=t,l=Uc(a,c)??.1);for(let f of zc){let[p,m,g]=Fr[f],x=(a-p)*Math.cos(g)-(c-m)*Math.sin(g),M=(a-p)*Math.sin(g)+(c-m)*Math.cos(g),_=Xf(f,x,M);_!==null&&s>_-1&&(l=Math.max(l,_))}return{x:a,z:c,groundY:l}}},zc=["zhonghuan-overpass","east-zhonghuan-overpass"];function Xf(o,e,t){let n=o===zc[1],i=n?21:22;return Math.abs(t)>i||Math.abs(e)>6||e*t<0?null:Math.abs(t)>=7.5&&Math.abs(t)<=9.5?6.45:Math.abs(e)<2.8||Math.abs(t)<9.5?null:.15+6.3*(i-Math.abs(t))/(i-9.5)}function Xr(o,e){return Ri(o,e)||Hc(o,e,Gr)<5.5||Hc(o,e,Vr)<4.6}function Uc(o,e,t=0){let n=Qo(o,e,t);if(n!==null)return n;if(Math.abs(e-at.z)<2.3&&o>=at.west-3.1&&o<=at.east+3.1){let r=Math.max(at.west-o,o-at.east,0);return r>0?.76-.135*Math.min(4,Math.floor(r/.62)):Ai((o-at.west)/(at.east-at.west))}if(Math.hypot(o+143,e+17)<7.2)return 1.08;if(Math.abs(o+143)<1.65&&e>=-12&&e<=-5)return .79;if(Math.abs(o)<=19.6&&e<48&&e>=16.5)return Math.min(4.82,.22+Math.max(0,47.6-e)*.31);let i=(o-404)*Math.cos(.65)+(e+220)*Math.sin(.65),s=-(o-404)*Math.sin(.65)+(e+220)*Math.cos(.65);return Math.abs(i)<13&&Math.abs(s)<2.15?Math.abs(i)>11?.78-.28*(Math.abs(i)-11):.78+.86*Math.max(0,Math.cos(Math.PI*i/22)):null}var $e=Math.PI,zg=$e*3e3/180,Bc=6378245,Fc=.006693421622965943,Ci={lng:113.3703693,lat:23.040575};function Yf(o,e){let t=-100+2*o+3*e+.2*e*e+.1*o*e+.2*Math.sqrt(Math.abs(o));return t+=(20*Math.sin(6*o*$e)+20*Math.sin(2*o*$e))*2/3,t+=(20*Math.sin(e*$e)+40*Math.sin(e/3*$e))*2/3,t+=(160*Math.sin(e/12*$e)+320*Math.sin(e*$e/30))*2/3,t}function qf(o,e){let t=300+o+2*e+.1*o*o+.1*o*e+.1*Math.sqrt(Math.abs(o));return t+=(20*Math.sin(6*o*$e)+20*Math.sin(2*o*$e))*2/3,t+=(20*Math.sin(o*$e)+40*Math.sin(o/3*$e))*2/3,t+=(150*Math.sin(o/12*$e)+300*Math.sin(o/30*$e))*2/3,t}function Zf(o){let e=Yf(o.lng-105,o.lat-35),t=qf(o.lng-105,o.lat-35),n=o.lat/180*$e,i=Math.sin(n);i=1-Fc*i*i;let s=Math.sqrt(i);return e=e*180/(Bc*(1-Fc)/(i*s)*$e),t=t*180/(Bc/s*Math.cos(n)*$e),{lat:o.lat+e,lng:o.lng+t}}function el(o){let e=Zf(o);return{lng:o.lng*2-e.lng,lat:o.lat*2-e.lat}}var Bg=el(Ci),Yr=Ci.lat*$e/180,Oc=111132.92-559.82*Math.cos(2*Yr)+1.175*Math.cos(4*Yr),kc=111412.84*Math.cos(Yr)-93.5*Math.cos(3*Yr);function Gc(o,e=0){let t=(o.lng-Ci.lng)*kc,n=(o.lat-Ci.lat)*Oc;return{x:Number(t.toFixed(2)),y:e,z:Number((-n).toFixed(2))}}function tl(o,e){let t=Ci.lng+o/kc,n=Ci.lat+-e/Oc;return{lng:Number(t.toFixed(7)),lat:Number(n.toFixed(7))}}var Xe=.046,nl=.34,jf=[{id:"library-main",code:"LIB-01",name:"\u5E7F\u5DDE\u5927\u5B66\u56FE\u4E66\u9986\uFF08\u4E3B\u9986\uFF09",shortName:"\u56FE\u4E66\u9986",englishName:"Guangzhou University Library",zone:"central_landmark",zoneLabel:"\u6807\u5FD7\u6027\u5EFA\u7B51",gcj02:{lng:113.3703693,lat:23.040575},rotationY:Xe,dimensions:{length:144,width:134,height:26,floors:5},architecture:{footprintType:"\u5F27\u80CC\u4E0E\u5357\u5411\u51F9\u5165\u95E8\u5385",facadeMaterial:"\u6D45\u7070\u767D\u82B1\u5C97\u5CA9\u5E72\u6302\u77F3\u6750 + \u4F4E\u53CD\u5C04\u7070\u9752\u9540\u819C\u73BB\u7483\u5E55\u5899 + \u94F6\u7070\u94DD\u5408\u91D1\u6C34\u5E73\u906E\u9633\u767E\u53F6",facadeColors:["#dedad2","#c8c3b8","#2a414f"],windowPattern:"\u73BB\u7483\u5206\u683C\u4E0E\u6DF1\u7A97\u5957",roofStructure:"\u5E73\u6311\u6A90\u4E0E\u9876\u90E8\u91C7\u5149\u5E26",signatureFeatures:["\u516D\u9053\u77F3\u67F1","\u5206\u683C\u73BB\u7483\u5E55\u5899","\u5317\u5F27\u5916\u5ECA\u4E0E\u5C4B\u9876\u5929\u7A97"]},description:"\u5357\u5411\u5927\u53F0\u9636\u901A\u5F80\u901A\u9AD8\u73BB\u7483\u95E8\u5385\uFF0C\u5317\u4FA7\u5F27\u5F62\u9605\u89C8\u533A\u4E34\u6E56\uFF0C\u4E1C\u4FA7\u7FFC\u697C\u56F4\u5408\u5165\u53E3\u5E7F\u573A\u3002",glbAsset:"./models/library_main.glb",priority:1,cameraViewOffset:{x:95,y:68,z:125},walkAnchorOffset:{x:14,z:68}},{id:"library-annex",code:"LIB-02",name:"\u56FE\u4E66\u9986\u526F\u697C\uFF08\u62A5\u544A\u5385 / \u6821\u53F2\u5C55\u89C8\u5385\uFF09",shortName:"\u56FE\u4E66\u9986\u526F\u697C",englishName:"Library Annex & Auditorium",zone:"central_landmark",zoneLabel:"\u6807\u5FD7\u6027\u5EFA\u7B51",gcj02:{lng:113.37082,lat:23.04012},rotationY:Xe,dimensions:{length:34,width:28,height:21.5,floors:5},architecture:{footprintType:"\u77E9\u5F62\u9644\u697C\u4E0E\u8FDE\u5ECA\uFF0C\u8FDE\u63A5\u65B9\u5F0F\u5F85\u6838",facadeMaterial:"\u6D45\u6696\u7070\u77F3\u6750 + \u7AD6\u5411\u6761\u7A97",facadeColors:["#dbd6cc","#324654"],windowPattern:"5\u5C42\u89C4\u6574\u6C34\u5E73\u5E26\u5F62\u7A97\uFF0C5\u697C\u8BBE\u5927\u578B\u5B66\u672F\u62A5\u544A\u5385\u9AD8\u7A97",roofStructure:"\u6311\u6A90\u5E73\u5C4B\u9876 + \u5C4B\u9876\u7A7A\u8C03\u8BBE\u5907\u56F4\u680F",signatureFeatures:["5\u697C\u5927\u578B\u5B66\u672F\u62A5\u544A\u5385","\u6821\u53F2\u5C55\u89C8\u5385","\u4E0E\u4E3B\u9986\u4E8C\u5C42\u8FDE\u5ECA\u4E92\u901A"]},description:"\u56FE\u4E66\u9986\u4E1C\u5357\u4FA7\u9644\u5C5E\u7A7A\u95F4\uFF0C\u5916\u8F6E\u5ED3\u3001\u8FDE\u63A5\u4F4D\u7F6E\u53CA\u5C42\u6570\u9700\u8865\u6D4B\u3002",priority:3,cameraViewOffset:{x:65,y:42,z:75},walkAnchorOffset:{x:12,z:32}},{id:"zhishan-lake",code:"LND-01",name:"\u81F3\u5584\u6E56\uFF08\u56FE\u4E66\u9986\u6E56\u533A\uFF09",shortName:"\u81F3\u5584\u6E56",englishName:"Zhishan Central Lake",zone:"central_landmark",zoneLabel:"\u6807\u5FD7\u6027\u5EFA\u7B51",gcj02:{lng:113.369305,lat:23.040908},rotationY:Xe,dimensions:{length:248,width:347,height:.3,floors:1},architecture:{footprintType:"\u975E\u89C4\u5219\u591A\u6E7E\u5CB8\u7EBF\uFF0C\u4E1C\u4FA7\u6C34\u6E7E\u5355\u5217",facadeMaterial:"\u84DD\u7EFF\u6C34\u9762\u4E0E\u6D45\u8272\u9A73\u5CB8",facadeColors:["#cfc9be","#1b5f92","#388bb3"],windowPattern:"\u65E0",roofStructure:"\u5F00\u655E\u751F\u6001\u666F\u89C2\u6E56\u9762\u914D\u4EB2\u6C34\u89C2\u666F\u5E73\u53F0\u4E0E\u77F3\u8D28\u671B\u67F1\u62A4\u680F",signatureFeatures:["\u56FE\u4E66\u9986\u5317\u4FA7\u6E56\u6E7E","\u6E56\u5FC3\u7EFF\u5C9B","\u535A\u96C5\u6865\u4E0E\u5FB7\u99A8\u4EAD"]},description:"\u56FE\u4E66\u9986\u897F\u4FA7\u4E0E\u5317\u4FA7\u76F8\u8FDE\u7684\u6821\u5185\u6E56\u533A\u3002\u4E2D\u5FC3\u6E56\u4E5F\u89C1\u4E8E\u6821\u65B9\u56FE\u6CE8\uFF0C\u6682\u4E0D\u5212\u5206\u72EC\u7ACB\u6CD5\u5B9A\u8FB9\u754C\u3002",priority:1,cameraViewOffset:{x:-84,y:54,z:98},walkAnchorOffset:{x:40,z:16}},{id:"dexin-pavilion",code:"LND-04",name:"\u5FB7\u99A8\u4EAD\uFF08\u81F3\u5584\u6E56\u897F\u5CB8\u535A\u96C5\u6865\u7554\u91CD\u6A90\u516D\u89D2\u666F\u4EAD\uFF09",shortName:"\u5FB7\u99A8\u4EAD",englishName:"Dexin Lakeside Pavilion",zone:"central_landmark",zoneLabel:"\u6807\u5FD7\u6027\u5EFA\u7B51",gcj02:{lng:113.369082,lat:23.040882},rotationY:Xe,dimensions:{length:15,width:15,height:10,floors:1},architecture:{footprintType:"\u5706\u5F62\u4EB2\u6C34\u5E73\u53F0\u4E0E\u516D\u89D2\u4EAD",facadeMaterial:"\u8910\u8272\u6728\u6784\u5916\u89C2\u4E0E\u91D1\u5C5E\u680F\u6746",facadeColors:["#82282a","#353e47","#cfc9be"],windowPattern:"\u56DB\u9762\u5F00\u655E\u4E34\u6C34\u51ED\u680F\uFF0C\u91CD\u6A90\u4E4B\u95F4\u8BBE\u53E4\u5178\u9542\u7A7A\u82B1\u683C",roofStructure:"\u516D\u89D2\u91CD\u6A90\uFF0C\u5C4B\u810A\u4E0E\u6536\u9876\u4F30\u7B97",signatureFeatures:["\u6728\u8D28\u6808\u9053","\u516D\u89D2\u6512\u5C16","\u4E0A\u5C42\u9542\u7A7A\u683C\u6805"]},description:"\u535A\u96C5\u6865\u897F\u7AEF\u5317\u4FA7\u7684\u4E34\u6C34\u6728\u4EAD\uFF0C\u516D\u89D2\u91CD\u6A90\uFF0C\u5916\u63A5\u73AF\u680F\u5E73\u53F0\u3002",priority:1,cameraViewOffset:{x:40,y:20,z:44},walkAnchorOffset:{x:8,z:8}},{id:"admin-west",code:"ADM-W",name:"\u884C\u653F\u897F\u697C\uFF08\u524D\u5EA7 / \u540E\u5EA7\uFF09",shortName:"\u884C\u653F\u897F\u697C",englishName:"West Administration Building",zone:"central_landmark",zoneLabel:"\u6807\u5FD7\u6027\u5EFA\u7B51",gcj02:{lng:113.3696558,lat:23.0382159},rotationY:Xe,dimensions:{length:78,width:58,height:24.6,floors:6},architecture:{footprintType:"\u524D\u540E\u5EA7\u4E0E\u4E2D\u90E8\u8FDE\u5ECA",facadeMaterial:"\u6D45\u7070\u767D\u9762\u7816\u4E0E\u82B1\u5C97\u5CA9\u57FA\u5EA7 + \u7070\u84DD\u73BB\u7483\u5E55\u5899\u95E8\u5385",facadeColors:["#d8dadf","#bfc5cc","#293d4b"],windowPattern:"6\u5C42\u89C4\u6574\u6A21\u6570\u5316\u529E\u516C\u65B9\u7A97\uFF0C\u4E2D\u90E8\u8DE8\u5EAD\u9662\u73BB\u7483\u8FDE\u5ECA\uFF081-5\u5C42\u8FDE\u901A\uFF0C6\u5C42\u65AD\u5F00\uFF09",roofStructure:"\u5E73\u5C4B\u9876 + \u5C4B\u9876\u7EFF\u5316\u6539\u9020\u5C42",signatureFeatures:["\u524D\u540E\u5EA7","\u4E2D\u90E8\u8FDE\u5ECA"]},description:"\u4E2D\u8F74\u5E7F\u573A\u897F\u7FFC\u529E\u516C\u697C\u3002\u7AF9\u82D1\u9910\u5385\u7684\u5177\u4F53\u697C\u5C42\u4E0E\u8425\u4E1A\u5730\u70B9\u5F85\u6838\u3002",priority:1,cameraViewOffset:{x:-85,y:56,z:88},walkAnchorOffset:{x:46,z:18}},{id:"admin-east",code:"ADM-E",name:"\u884C\u653F\u4E1C\u697C\uFF08\u524D\u5EA7 / \u540E\u5EA7\uFF09",shortName:"\u884C\u653F\u4E1C\u697C",englishName:"East Administration Building",zone:"central_landmark",zoneLabel:"\u6807\u5FD7\u6027\u5EFA\u7B51",gcj02:{lng:113.371342,lat:23.0378331},rotationY:Xe,dimensions:{length:78,width:58,height:24.6,floors:6},architecture:{footprintType:"\u524D\u5EA7+\u4E2D\u90E8\u73BB\u7483\u4E2D\u5EAD+\u540E\u5EA7\u9662\u843D\u5F0F\u529E\u516C\u697C",facadeMaterial:"\u6D45\u7070\u767D\u5916\u5899\u7816\u4E0E\u77F3\u6750\u5E72\u6302 + \u91C7\u5149\u73BB\u7483\u9876\u68DA + \u5C4B\u9876\u7EFF\u5316",facadeColors:["#d8dadf","#bfc5cc","#293d4b"],windowPattern:"6\u5C42\u529E\u516C\u7A97\u5217\uFF0C\u671D\u5411\u4E2D\u8F74\u5E7F\u573A\u8BBE\u4E8C\u5C42\u901A\u9AD8\u67F1\u5ECA\u95E8\u5385",roofStructure:"\u5E73\u6311\u6A90\u4E0E\u7EFF\u5316\u793A\u610F",signatureFeatures:["\u4E2D\u8F74\u5BF9\u79F0\u53CC\u7FFC","\u73BB\u7483\u91C7\u5149\u4E2D\u5EAD","\u540E\u5EA7105\u6559\u6750\u670D\u52A1\u70B9"]},description:"\u4F4D\u4E8E\u4E2D\u8F74\u5E7F\u573A\u4E1C\u7FFC\uFF0C\u5730\u4E0A6\u5C42\uFF0C\u5206\u524D\u5EA7\u4E0E\u540E\u5EA7\uFF0C\u4E0E\u884C\u653F\u897F\u697C\u9694\u4E2D\u8F74\u793C\u4EEA\u5E7F\u573A\u5BF9\u79F0\u547C\u5E94\u3002",priority:1,cameraViewOffset:{x:85,y:56,z:88},walkAnchorOffset:{x:-46,z:18}},{id:"motto-tower",code:"LND-02",name:"\u5E7F\u573A\u6821\u8BAD\u5854\uFF08\u62A5\u65F6\u5854 / \u5E7F\u573A\u949F\u697C\uFF09",shortName:"\u6821\u8BAD\u5854\uFF08\u949F\u697C\uFF09",englishName:"Library West Plaza & Motto Clock Tower",zone:"central_landmark",zoneLabel:"\u6807\u5FD7\u6027\u5EFA\u7B51",gcj02:{lng:113.36951,lat:23.04003},rotationY:Xe,dimensions:{length:10,width:10,height:42,floors:1},architecture:{footprintType:"\u5854\u8EAB\u504F\u4FA7\u7559\u51FA\u6DF1\u8272\u7AD6\u5E26\uFF0C\u5E95\u90E8\u63A5\u7EFF\u5730",facadeMaterial:"\u6D45\u8272\u77F3\u6750\u3001\u6DF1\u8272\u91D1\u5C5E\u6846\u548C\u73BB\u7483",facadeColors:["#e3dfd7","#9b5748","#38414a"],windowPattern:"\u7AD6\u5411\u91C7\u5149\u5E26\u548C\u949F\u9762",roofStructure:"\u7A81\u51FA\u7684\u73BB\u7483\u5854\u51A0",signatureFeatures:["\u5782\u76F4\u6821\u8BAD","\u949F\u9762\u523B\u5EA6","\u73BB\u7483\u5854\u51A0"]},description:"\u5854\u5728\u56FE\u4E66\u9986\u897F\u5357\u3001\u6E56\u6E7E\u4F38\u51FA\u7684\u7EFF\u5730\u4E0A\uFF0C\u77F3\u6750\u5854\u8EAB\u548C\u73BB\u7483\u9876\u90E8\u5171\u540C\u5F62\u6210\u8F6E\u5ED3\u3002",glbAsset:"./models/motto_tower.glb",priority:1,cameraViewOffset:{x:76,y:46,z:86},walkAnchorOffset:{x:16,z:24}},{id:"main-gate",code:"GAT-01",name:"\u5E7F\u5DDE\u5927\u5B66\u6B63\u95E8\uFF08\u5357\u793C\u4EEA\u6821\u95E8\uFF09",shortName:"\u5E7F\u5927\u6B63\u95E8",englishName:"GZHU Ceremonial Main Gate",zone:"gate_infrastructure",zoneLabel:"\u6821\u95E8\u4E0E\u4EA4\u901A",gcj02:{lng:113.37058,lat:23.03635},rotationY:Xe,dimensions:{length:68,width:22,height:8.5,floors:1},architecture:{footprintType:"\u5BBD\u5E45\u6A2A\u5411\u8212\u5C55\u5927\u7406\u77F3\u793C\u4EEA\u666F\u5899 + \u4E24\u4FA7\u5927\u7406\u77F3\u95E8\u536B\u5BA4\u4E0E\u51FA\u5165\u53E3\u901A\u9053",facadeMaterial:"\u6D45\u8272\u77F3\u5899\u4E0E\u7EA2\u8272\u6821\u540D\uFF0C\u5B57\u4F53\u7528\u7CFB\u7EDF\u5B57\u8FD1\u4F3C",facadeColors:["#dcd6cb","#c5beb2","#353b43"],windowPattern:"\u95E8\u536B\u4EAD\u843D\u5730\u73BB\u7483\u89C2\u5BDF\u7A97",roofStructure:"\u73B0\u4EE3\u6781\u7B80\u5E73\u6311\u6A90\u77F3\u6750\u538B\u9876",signatureFeatures:["\u5916\u73AF\u897F\u8DEF230\u53F7\u4E3B\u793C\u4EEA\u5165\u53E3","\u9762\u5411\u73E0\u6C5F\u6C34\u9053\u4E0E\u6EE8\u6C5F\u7EFF\u9053","\u6A2A\u5411\u5927\u7406\u77F3\u666F\u5899"]},description:"\u5916\u73AF\u897F\u8DEF\u4E00\u4FA7\u7684\u6821\u56ED\u5165\u53E3\uFF0C\u6D45\u8272\u6A2A\u5411\u9898\u540D\u5899\u548C\u7EA2\u8272\u6821\u540D\u3002\u4E24\u4FA7\u5C97\u4EAD\u5F85\u6838\u3002",glbAsset:"./models/main_gate.glb",priority:1,cameraViewOffset:{x:52,y:30,z:72},walkAnchorOffset:{x:0,z:22}},{id:"performing-arts",code:"LND-03",name:"\u5E7F\u5DDE\u5927\u5B66\u6F14\u827A\u4E2D\u5FC3",shortName:"\u6F14\u827A\u4E2D\u5FC3",englishName:"Performing Arts Center",zone:"central_landmark",zoneLabel:"\u6807\u5FD7\u6027\u5EFA\u7B51",gcj02:{lng:113.375729,lat:23.037455},rotationY:-.18,dimensions:{length:78,width:64,height:23.5,floors:3},architecture:{footprintType:"\u6247\u5F62\u89C2\u4F17\u5385 + 1000\u33A1\u9AD8\u8038\u821E\u53F0\u5854 + \u5F27\u5F62\u73BB\u7483\u73AF\u5ECA\u95E8\u5385",facadeMaterial:"\u949B\u94F6\u7070\u91D1\u5C5E\u66F2\u9762\u5C4B\u9762\u677F + \u7070\u9752\u9540\u819C\u73BB\u7483\u5E55\u5899 + \u5916\u5708V\u5F62\u7ED3\u6784\u659C\u67F1",facadeColors:["#d8dde3","#e3dfd7","#283e4c"],windowPattern:"\u524D\u5385\u901A\u9AD8\u5F27\u5F62\u5206\u683C\u73BB\u7483\u5E55\u5899",roofStructure:"\u6D41\u7EBF\u578B\u53CC\u66F2\u91D1\u5C5E\u58F3\u4F53\u98DE\u7FFC\u5C4B\u76D6 + \u540E\u90E8\u6311\u9AD8\u821E\u53F0\u673A\u68B0\u5854\u697C",signatureFeatures:["1000\u33A1\u4E13\u4E1A\u6728\u5730\u677F\u5927\u821E\u53F0","\u73B0\u4EE3\u5F27\u9762\u91D1\u5C5E\u5C4B\u76D6","\u5916\u5708\u659C\u6491\u67F1\u5ECA"]},description:"\u4F4D\u4E8E\u6559\u5B66\u533A\u4E1C\u5357\u73AF\u6821\u5357\u8DEF\u65C1\uFF0C\u7D27\u90BB\u6587\u9038\u697C\u4E0E\u97F3\u4E50\u821E\u8E48\u5B66\u9662\uFF0C\u662F\u4E3E\u529E\u5927\u578B\u4EA4\u54CD\u97F3\u4E50\u4F1A\u3001\u620F\u5267\u5C55\u6F14\u4E0E\u5178\u793C\u7684\u827A\u672F\u6BBF\u5802\u3002",glbAsset:"./models/performing_arts.glb",priority:1,cameraViewOffset:{x:75,y:46,z:85},walkAnchorOffset:{x:-18,z:46}},{id:"gymnasium",code:"SPT-01",name:"\u4F55\u4E16\u6770\u4F53\u80B2\u9986\uFF08\u5E7F\u5DDE\u5927\u5B66\u4F53\u80B2\u9986\uFF09",shortName:"\u4F55\u4E16\u6770\u4F53\u80B2\u9986",englishName:"He Shijie Gymnasium",zone:"sports_venue",zoneLabel:"\u4F53\u80B2\u7EFC\u5408\u533A",gcj02:{lng:113.3719759,lat:23.044638},rotationY:-.35,dimensions:{length:96,width:76,height:24.2,floors:3},architecture:{footprintType:"\u692D\u5706\u5F62\u67B6\u7A7A\u770B\u53F0\u57FA\u5EA7 + \u5927\u8DE8\u5EA6\u5916\u9732\u94A2\u62F1\u808B\u5F27\u5F62\u91D1\u5C5E\u7A79\u9876",facadeMaterial:"\u94F6\u767D\u94DD\u9541\u9530\u91D1\u5C5E\u5C4B\u9762 + \u5916\u9732\u6DF1\u7070\u94A2\u7ED3\u6784\u62F1\u67B6 + \u73BB\u7483\u73AF\u5E55 + \u82B1\u5C97\u5CA9\u4E8C\u5C42\u5E73\u53F0",facadeColors:["#dfe4ea","#38414a","#cfc9be"],windowPattern:"\u770B\u53F0\u5C42\u73AF\u7ED5\u91C7\u5149\u73BB\u7483\u5E55\u5899\u914D\u7AD6\u5411\u906E\u9633\u6784\u4EF6",roofStructure:"7\u9053\u5927\u8DE8\u5EA6\u94A2\u6841\u67B6\u5916\u9732\u62F1\u808B\u8DE8\u8D8A\u5F27\u5F62\u91D1\u5C5E\u5C4B\u76D6",signatureFeatures:["\u62F1\u5F62\u91D1\u5C5E\u5C4B\u9762","\u5165\u53E3\u53F0\u9636"]},description:"\u4F4D\u4E8E\u5317\u533A\u7530\u5F84\u573A\u5357\u4FA7\uFF0C\u897F\u90BB\u6E38\u6CF3\u6C60\uFF0C\u5357\u4FA7\u9762\u5411\u6821\u5185\u6E56\u533A\u3002",glbAsset:"./models/gymnasium.glb",priority:1,cameraViewOffset:{x:95,y:58,z:98},walkAnchorOffset:{x:0,z:54}},{id:"wenqing",code:"TCH-WQ",name:"\u6587\u6E05\u697C",shortName:"\u6587\u6E05\u697C",englishName:"Wenqing Humanities Building",zone:"teaching_humanities",zoneLabel:"\u6587\u79D1\u6559\u5B66\u533A",gcj02:{lng:113.371828,lat:23.038006},rotationY:Xe,dimensions:{length:82,width:52,height:20.8,floors:5},architecture:{footprintType:"\u5357\u5317\u53CC\u6392\u6559\u5BA4\u7FFC + \u4E2D\u592E\u5185\u5EAD\u9662 + \u4E00\u5C42\u67B6\u7A7A\u8FDE\u5ECA",facadeMaterial:"\u6D45\u7C73\u7070\u5916\u5899\u7816 + \u9676\u571F\u7EA2\u697C\u68AF\u5854\u8DF3\u8272 + \u9884\u5236\u6DF7\u51DD\u571F\u6C34\u5E73\u906E\u9633\u677F",facadeColors:["#dcd7cd","#9b5748","#c8c2b6"],windowPattern:"5\u5C42\u5927\u5F00\u95F4\u6559\u5BA4\u91C7\u5149\u73BB\u7483\u7A97\uFF0C\u5916\u6302\u5CAD\u5357\u6C34\u5E73\u906E\u9633\u767E\u53F6",roofStructure:"\u6311\u6A90\u5E73\u5C4B\u9876 + \u5C40\u90E8\u5C4B\u9876\u7EFF\u5316",signatureFeatures:["\u4E00\u697C\u67B6\u7A7A\u5C42\u901A\u900F\u91C7\u5149","4\u697C\u8BBE\u6559\u52A1\u5904\u5B66\u7C4D\u79D1/\u8003\u8BD5\u4E2D\u5FC3","\u4E0E\u6587\u65B0\u697C\u95F4\u8FDE\u5ECA\u5F85\u6838"]},description:"\u884C\u653F\u4E1C\u697C\u4EE5\u4E1C\u7684\u6587\u79D1\u6559\u5B66\u697C\uFF0C\u697C\u5C42\u53CA\u8FDE\u5ECA\u8303\u56F4\u5F85\u6838\u3002",priority:1,cameraViewOffset:{x:68,y:48,z:78},walkAnchorOffset:{x:0,z:36}},{id:"wenxin",code:"TCH-WX",name:"\u6587\u65B0\u697C",shortName:"\u6587\u65B0\u697C",englishName:"Wenxin Humanities Building",zone:"teaching_humanities",zoneLabel:"\u6587\u79D1\u6559\u5B66\u533A",gcj02:{lng:113.373016,lat:23.038007},rotationY:Xe,dimensions:{length:84,width:52,height:20.8,floors:5},architecture:{footprintType:"U\u5F62\u5408\u9662\u5F0F\u591A\u5A92\u4F53\u6559\u5B66\u697C + \u5E95\u5C42\u67B6\u7A7A",facadeMaterial:"\u6D45\u7070\u767D\u74F7\u7816 + \u9676\u571F\u7816\u7AD6\u5411\u4F53\u5757 + \u6C34\u5E73\u906E\u9633\u6311\u677F",facadeColors:["#dcd7cd","#9b5748","#334452"],windowPattern:"5\u5C42\u8FDE\u7EED\u591A\u5A92\u4F53\u6559\u5BA4\u73BB\u7483\u7A97\u5217",roofStructure:"\u5E73\u5C4B\u9876 + \u9636\u68AF\u6559\u5BA4\u5C40\u90E8\u62D4\u9AD8\u5C4B\u9762",signatureFeatures:["\u4E0E\u6587\u6E05\u697C\u3001\u6587\u4FCA\u697C\u95F4\u8FDE\u5ECA\u5F85\u6838","\u65B0\u95FB\u4F20\u64AD\u4E0E\u516C\u5171\u8BFE\u6838\u5FC3\u6559\u5B66\u697C"]},description:"\u5728\u6587\u6E05\u697C\u4E1C\u4FA7\u3002\u4E0E\u6587\u6E05\u697C\u3001\u6587\u4FCA\u897F\u697C\u95F4\u7684\u8FDE\u5ECA\u4F4D\u7F6E\u548C\u8FDE\u63A5\u697C\u5C42\u5F85\u6838\u3002",priority:1,cameraViewOffset:{x:68,y:48,z:78},walkAnchorOffset:{x:0,z:36}},{id:"wenjun-west",code:"TCH-WJW",name:"\u6587\u4FCA\u897F\u697C",shortName:"\u6587\u4FCA\u897F\u697C",englishName:"Wenjun West Building",zone:"teaching_humanities",zoneLabel:"\u6587\u79D1\u6559\u5B66\u533A",gcj02:{lng:113.37318,lat:23.03878},rotationY:Xe,dimensions:{length:76,width:44,height:20.8,floors:5},architecture:{footprintType:"L\u5F62\u9662\u843D\u5B9E\u9A8C\u4E0E\u6559\u5B66\u7EFC\u5408\u697C",facadeMaterial:"\u6D45\u6696\u7070\u5899\u7816 + \u6DF1\u7070\u94DD\u5408\u91D1\u7A97\u6846",facadeColors:["#dbd6cc","#9b5748"],windowPattern:"5\u5C42\u53CC\u8054\u6559\u5BA4\u7A97",roofStructure:"\u6311\u6A90\u5E73\u5C4B\u9876",signatureFeatures:["\u6587\u79D1\u516C\u5171\u5B9E\u9A8C\u5BA4\u6240\u5728\u5730","\u5357\u8FDE\u6587\u65B0\u697C\u3001\u4E1C\u63A5\u6587\u4FCA\u4E1C\u697C\u8FDE\u5ECA"]},description:"\u4F4D\u4E8E\u6587\u65B0\u697C\u5317\u4FA7\u3001\u4E34\u8FD1\u4E2D\u73AF\u897F\u8DEF\u7EFF\u5E26\uFF0C\u5730\u4E0A5\u5C42\uFF0C\u627F\u62C5\u7ECF\u7BA1\u4E0E\u6587\u79D1\u516C\u5171\u5B9E\u9A8C\u6559\u5B66\u3002",priority:2,cameraViewOffset:{x:62,y:44,z:70},walkAnchorOffset:{x:0,z:30}},{id:"wenjun-east",code:"TCH-WJE",name:"\u6587\u4FCA\u4E1C\u697C",shortName:"\u6587\u4FCA\u4E1C\u697C",englishName:"Wenjun East Building",zone:"teaching_humanities",zoneLabel:"\u6587\u79D1\u6559\u5B66\u533A",gcj02:{lng:113.3741819,lat:23.0386952},rotationY:Xe,dimensions:{length:78,width:44,height:20.8,floors:5},architecture:{footprintType:"\u5E95\u5C42\u901A\u900F\u67B6\u7A7A + 5\u5C42\u6761\u5F62\u5408\u9662\u6559\u5B66\u697C",facadeMaterial:"\u6D45\u7C73\u7070\u9762\u7816 + \u9676\u571F\u7EA2\u7AEF\u5934\u697C\u68AF\u6838",facadeColors:["#dcd7cd","#9b5748"],windowPattern:"5\u5C42\u5747\u5300\u5F00\u7A97\u914D\u6C34\u5E73\u906E\u9633\u677F",roofStructure:"\u6311\u6A90\u5E73\u5C4B\u9876",signatureFeatures:["\u4E00\u697C\u5BBD\u655E\u67B6\u7A7A\u5C42\uFF08\u65B0\u751F\u519B\u8BAD\u670D\u8D2D\u7F6E\u4E0E\u793E\u56E2\u6D3B\u52A8\u7A7A\u95F4\uFF09","\u4E1C\u90BB\u6587\u6E0A\u697C\u4E0E\u4E2D\u73AF\u8FC7\u8857\u5929\u6865"]},description:"\u4F4D\u4E8E\u6587\u79D1\u697C\u7FA4\u4E1C\u5317\u4FA7\uFF0C\u5730\u4E0A5\u5C42\uFF0C\u4E00\u697C\u8BBE\u6709\u5F00\u9614\u7684\u5CAD\u5357\u67B6\u7A7A\u5C42\uFF0C\u7D27\u90BB\u901A\u5F80\u7AF9\u82D1/\u6885\u82D1\u7684\u8FC7\u8857\u901A\u9053\u3002",priority:2,cameraViewOffset:{x:65,y:45,z:72},walkAnchorOffset:{x:0,z:30}},{id:"wenyi",code:"TCH-WY",name:"\u6587\u9038\u697C",shortName:"\u6587\u9038\u697C",englishName:"Wenyi Building",zone:"teaching_humanities",zoneLabel:"\u6587\u79D1\u6559\u5B66\u533A",gcj02:{lng:113.374704,lat:23.037534},rotationY:-.18,dimensions:{length:84,width:48,height:24.5,floors:6},architecture:{footprintType:"\u56DE\u5B57\u5F62\u5185\u9662\u529E\u516C\u4E0E\u4E13\u4E1A\u6559\u5B66\u697C",facadeMaterial:"\u6D45\u7070\u77F3\u6750\u57FA\u5EA7 + \u7C73\u767D\u9762\u7816 + \u5C40\u90E8\u73BB\u7483\u5E55\u5899",facadeColors:["#dedad0","#9b5748","#2a3f4d"],windowPattern:"6\u5C42\u4E13\u4E1A\u8BFE\u5BA4\u4E0E\u5B66\u9662\u529E\u516C\u7A97\u5217",roofStructure:"\u5E73\u5C4B\u9876 + \u7535\u68AF\u673A\u623F",signatureFeatures:["\u5730\u4E0A6\u5C42\uFF08\u6587\u9038\u697C6\u697C\uFF09","\u897F\u63A5\u6587\u65B0\u697C\u3001\u4E1C\u90BB\u6F14\u827A\u4E2D\u5FC3"]},description:"\u4F4D\u4E8E\u6559\u5B66\u533A\u4E1C\u5357\u73AF\u6821\u5357\u8DEF\u6CBF\u7EBF\uFF0C\u5730\u4E0A6\u5C42\uFF0C\u7D27\u90BB\u5E7F\u5DDE\u5927\u5B66\u6F14\u827A\u4E2D\u5FC3\u3002",priority:1,cameraViewOffset:{x:68,y:48,z:76},walkAnchorOffset:{x:0,z:34}},{id:"arts-music",code:"TCH-ART",name:"\u97F3\u4E50\u821E\u8E48\u4E0E\u7F8E\u672F\u827A\u672F\u697C",shortName:"\u97F3\u821E\u827A\u672F\u697C",englishName:"School of Music, Dance & Fine Arts",zone:"teaching_humanities",zoneLabel:"\u6587\u79D1\u6559\u5B66\u533A",gcj02:{lng:113.376123,lat:23.037999},rotationY:-.22,dimensions:{length:74,width:46,height:21.2,floors:5},architecture:{footprintType:"\u9519\u5C42\u6392\u7EC3\u5385\u4E0E\u7434\u623F\u56F4\u5408\u9662\u843D",facadeMaterial:"\u6D45\u7070\u6E05\u6C34\u8D28\u611F\u5899\u9762 + \u7AD6\u5411\u58F0\u5B66\u906E\u9633\u767E\u53F6",facadeColors:["#d8dadf","#4b5563"],windowPattern:"\u7434\u623F\u7A84\u9AD8\u7AD6\u7A97\u4E0E\u6392\u7EC3\u5385\u5927\u9AD8\u7A97\u4EA4\u66FF\u97F5\u5F8B",roofStructure:"\u6298\u7EBF\u9AD8\u4FA7\u7A97\u91C7\u5149\u5C4B\u9876\uFF08\u7F8E\u672F\u753B\u5BA4\u5317\u5411\u5929\u5149\uFF09",signatureFeatures:["\u5317\u5411\u91C7\u5149\u753B\u5BA4\u952F\u9F7F\u5929\u7A97","\u7D27\u90BB\u6F14\u827A\u4E2D\u5FC3\u4E1C\u5317\u4FA7"]},description:"\u4F4D\u4E8E\u6F14\u827A\u4E2D\u5FC3\u4E1C\u5317\u4FA7\u73AF\u6821\u5357\u8DEF\u4E0E\u73AF\u6821\u4E1C\u8DEF\u4EA4\u754C\uFF0C\u8BBE\u6709\u4E13\u4E1A\u7434\u623F\u3001\u821E\u8E48\u6392\u7EC3\u5385\u4E0E\u827A\u672F\u5C55\u89C8\u7A7A\u95F4\u3002",priority:2,cameraViewOffset:{x:65,y:45,z:72},walkAnchorOffset:{x:-24,z:32}},{id:"wenyuan",code:"TCH-WYU",name:"\u6587\u6E0A\u697C\uFF082024\u65B0\u5EFA\u667A\u6167\u6559\u5B66\u5927\u697C\uFF09",shortName:"\u6587\u6E0A\u697C",englishName:"Wenyuan Smart Teaching Building",zone:"teaching_humanities",zoneLabel:"\u6587\u79D1\u6559\u5B66\u533A",gcj02:{lng:113.37525,lat:23.03915},rotationY:-.32,dimensions:{length:88,width:52,height:29.5,floors:7},architecture:{footprintType:"\u73B0\u4EE3\u53CC\u4E2D\u5EAD\u9000\u53F0\u5F0F\u667A\u6167\u6559\u5B66\u7EFC\u5408\u4F53",facadeMaterial:"\u73B0\u4EE3\u9676\u571F\u7EA2\u767E\u53F6\u5E55\u5899 + \u94F6\u7070\u94DD\u677F + \u8D85\u767D\u4F4E\u94C1\u4E2D\u7A7A\u73BB\u7483\u5E55\u5899",facadeColors:["#a35242","#d9dde2","#263c4a"],windowPattern:"7\u5C42\u5927\u8DE8\u5EA6\u901A\u900F\u843D\u5730\u73BB\u7483\u914D\u7AD6\u5411\u91D1\u5C5E\u906E\u9633\u7FFC\u7247",roofStructure:"\u73B0\u4EE3\u5E73\u5C4B\u9876\u5149\u4F0F\u4E0E\u7A7A\u4E2D\u82B1\u56ED\u9000\u53F0",signatureFeatures:["2024\u5E749\u6708\u6295\u7528\u65B0\u5730\u6807","\u5185\u8BBE129\u95F4AI\u667A\u6167\u6559\u5BA4\u4E0E\u5B66\u672F\u62A5\u544A\u5385","\u4E09\u521B\u8425\u4F17\u521B\u7A7A\u95F4\u6240\u5728\u5730"]},description:"\u6587\u79D1\u6559\u5B66\u533A\u4E1C\u90E8\u6559\u5B66\u697C\uFF0C\u5E73\u9762\u3001\u51FA\u5165\u53E3\u548C\u6559\u5BA4\u5E03\u5C40\u5F85\u6838\u3002",priority:1,cameraViewOffset:{x:75,y:52,z:80},walkAnchorOffset:{x:-20,z:38}},{id:"wenji",code:"TCH-WJ",name:"\u6587\u6D4E\u697C\uFF082024\u65B0\u5EFA\u6587\u79D1\u521B\u65B0\u5B9E\u9A8C\u5927\u697C\uFF09",shortName:"\u6587\u6D4E\u697C",englishName:"Wenji Humanities Innovation Lab",zone:"teaching_humanities",zoneLabel:"\u6587\u79D1\u6559\u5B66\u533A",gcj02:{lng:113.37665,lat:23.03895},rotationY:-.32,dimensions:{length:78,width:46,height:29.5,floors:7},architecture:{footprintType:"\u73B0\u4EE3L\u5F62\u79D1\u7814\u5B9E\u9A8C\u7EFC\u5408\u4F53 + \u4E8C\u5C42\u8FDE\u5ECA\u4E0E\u6587\u6E0A\u697C\u547C\u5E94",facadeMaterial:"\u6696\u7070\u9884\u5236\u6DF7\u51DD\u571F\u6302\u677F + \u9676\u571F\u906E\u9633\u683C\u6805 + \u73BB\u7483\u5E55\u5899",facadeColors:["#d4d0c8","#9e5445","#283d4b"],windowPattern:"7\u5C42\u6A21\u6570\u5316\u79D1\u7814\u7A97\u5E26",roofStructure:"\u5E73\u5C4B\u9876\u91D1\u5C5E\u6311\u6A90",signatureFeatures:["2024\u5E749\u6708\u6295\u7528","\u652F\u6491\u6570\u5B57\u6CD5\u5B66\u3001\u5143\u5B87\u5B99\u4EBA\u673A\u4EA4\u4E92\u7B49\u6587\u79D1\u4EA4\u53C9\u521B\u65B0\u5E73\u53F0"]},description:"\u6587\u79D1\u6559\u5B66\u533A\u5B9E\u9A8C\u697C\uFF0C\u5177\u4F53\u5206\u533A\u53CA\u8FDE\u5ECA\u5F85\u6838\u3002",priority:2,cameraViewOffset:{x:72,y:50,z:78},walkAnchorOffset:{x:-18,z:34}},{id:"science-south",code:"SCI-S",name:"\u7406\u79D1\u5357\u697C\uFF08\u7406\u5DE5\u79D1\u6559\u5B66\u5357\u697C\uFF09",shortName:"\u7406\u79D1\u5357\u697C",englishName:"South Science Teaching Building",zone:"teaching_science",zoneLabel:"\u7406\u5DE5\u79D1\u7814\u533A",gcj02:{lng:113.36842,lat:23.03928},rotationY:Xe,dimensions:{length:90,width:50,height:24.4,floors:6},architecture:{footprintType:"\u53CC\u6392\u957F\u6761\u5408\u9662 + \u4E2D\u592E\u8DE8\u9662\u8FDE\u5ECA + \u5E95\u5C42\u67B6\u7A7A\u67F1\u5ECA",facadeMaterial:"\u51B7\u7070\u767D\u5916\u5899\u9762\u7816 + \u6DF1\u84DD\u7070\u94A2\u6784\u8FDE\u5ECA + \u6C34\u5E73\u6DF7\u51DD\u571F\u906E\u9633\u677F",facadeColors:["#d6dade","#4a5568","#273a47"],windowPattern:"6\u5C42\u5927\u5F00\u95F4\u9636\u68AF\u4E0E\u591A\u5A92\u4F53\u6559\u5BA4\u7A97\u5217",roofStructure:"\u6311\u6A90\u5E73\u5C4B\u9876 + \u5C4B\u9876\u7EFF\u5316",signatureFeatures:["\u7B80\u79F0\u201C\u7406\u5357\u201D","\u5EFA\u7B51\u89C4\u5212/\u7535\u4FE1\u7B49\u5DE5\u79D1\u9662\u7CFB\u4E3B\u6559\u5B66\u697C","\u5317\u63A5\u7406\u79D1\u5317\u697C\u67B6\u7A7A\u8FDE\u5ECA"]},description:"\u4F4D\u4E8E\u56FE\u4E66\u9986\u897F\u5357\u4FA7\u3001\u884C\u653F\u897F\u697C\u897F\u5317\u4FA7\uFF0C\u5730\u4E0A6\u5C42\uFF0C\u7B80\u79F0\u201C\u7406\u5357\u201D\uFF0C\u662F\u7406\u5DE5\u79D1\u516C\u5171\u8BFE\u4E0E\u4E13\u4E1A\u8BFE\u6838\u5FC3\u6559\u5B66\u697C\u3002",priority:1,cameraViewOffset:{x:-75,y:50,z:80},walkAnchorOffset:{x:32,z:34}},{id:"science-north",code:"SCI-N",name:"\u7406\u79D1\u5317\u697C\uFF08\u542B\u697C\u9876\u5929\u6587\u53F0\uFF09",shortName:"\u7406\u79D1\u5317\u697C",englishName:"North Science Building & Observatory",zone:"teaching_science",zoneLabel:"\u7406\u5DE5\u79D1\u7814\u533A",gcj02:{lng:113.36825,lat:23.04028},rotationY:Xe,dimensions:{length:90,width:48,height:25,floors:6},architecture:{footprintType:"H\u5F62\u79D1\u7814\u6559\u5B66\u697C + \u897F\u7AEF\u62D4\u9AD8\u5929\u6587\u89C2\u6D4B\u5854\u53F0\u4E0E\u94F6\u767D\u534A\u7403\u5929\u6587\u5706\u9876",facadeMaterial:"\u51B7\u7070\u767D\u74F7\u7816 + \u6D45\u7070\u77F3\u6750 + \u94F6\u767D\u91D1\u5C5E\u5929\u6587\u89C2\u6D4B\u7A79\u9876",facadeColors:["#d6dade","#eef2f6","#273a47"],windowPattern:"6\u5C42\u5B9E\u9A8C\u5BA4\u89C4\u6574\u5F00\u7A97",roofStructure:"\u5E73\u5C4B\u9876\u897F\u7FFC\u8BBE\u6807\u5FD7\u6027\u53EF\u65CB\u8F6C\u534A\u7403\u5F62\u5929\u6587\u53F0\u5706\u9876\uFF08\u5E7F\u5927\u7406\u5317\u9AD8\u8FA8\u8BC6\u5EA6\u7279\u5F81\uFF09",signatureFeatures:["\u697C\u9876\u94F6\u767D\u8272\u534A\u7403\u5929\u6587\u53F0\u5706\u9876","\u5206\u6790\u6D4B\u8BD5\u4E2D\u5FC3\u4E0E\u5929\u4F53\u7269\u7406\u89C2\u6D4B\u70B9","\u4E0E\u7406\u5357\u4E8C\u5C42\u8FDE\u5ECA\u76F8\u901A"]},description:"\u7D27\u90BB\u7406\u79D1\u5357\u697C\u5317\u4FA7\uFF0C\u5730\u4E0A6\u5C42\uFF0C\u5C4B\u9876\u8BBE\u6709\u6781\u5177\u8FA8\u8BC6\u5EA6\u7684\u94F6\u767D\u8272\u5929\u6587\u53F0\u89C2\u6D4B\u5706\u9876\uFF0C\u662F\u5E7F\u5927\u5B66\u5B50\u719F\u6089\u7684\u897F\u533A\u5730\u6807\u3002",priority:1,cameraViewOffset:{x:-78,y:52,z:82},walkAnchorOffset:{x:36,z:32}},{id:"science-lab",code:"SCI-LAB",name:"\u7406\u5B66\u5B9E\u9A8C\u697C & \u5EFA\u7B51\u89C4\u5212\u9986",shortName:"\u7406\u5B66\u5B9E\u9A8C\u697C",englishName:"Science Experiment & Architecture Building",zone:"teaching_science",zoneLabel:"\u7406\u5DE5\u79D1\u7814\u533A",gcj02:{lng:113.367171,lat:23.040697},rotationY:.12,dimensions:{length:88,width:52,height:28.6,floors:7},architecture:{footprintType:"U\u5F62\u56F4\u5408\u5B9E\u9A8C\u5927\u697C + 7\u697C\u5B66\u672F\u62A5\u544A\u5385\u9AD8\u9876",facadeMaterial:"\u6D45\u7070\u9884\u5236\u6761\u7816 + \u7AD6\u5411\u901A\u98CE\u7BA1\u9053\u4E95\u767E\u53F6 + \u7070\u9752\u73BB\u7483",facadeColors:["#cfd5dc","#52606d","#243744"],windowPattern:"7\u5C42\u5B9E\u9A8C\u5BA4\u5BC6\u808B\u7A97\u683C",roofStructure:"\u5E73\u5C4B\u9876 + \u5B9E\u9A8C\u5BA4\u901A\u98CE\u6392\u98CE\u98CE\u67DC\u9635\u5217 + \u5C4B\u9876\u7EFF\u5316",signatureFeatures:["\u5730\u4E0A7\u5C42\uFF08717/718\u5929\u6587\u5B66\u672F\u62A5\u544A\u5385\uFF09","\u4F4D\u4E8E\u73AF\u6821\u897F\u8DEF\u897F\u4FA7\u4E34\u8FD1\u897F\u95E8"]},description:"\u4F4D\u4E8E\u73AF\u6821\u897F\u8DEF\u6CBF\u7EBF\u3001\u897F\u95E8\u5185\u4FA7\uFF0C\u5730\u4E0A7\u5C42\uFF0C\u627F\u8F7D\u7269\u7406\u3001\u5149\u7535\u3001\u5316\u5B66\u3001\u5EFA\u7B51\u57CE\u5E02\u89C4\u5212\u7B49\u591A\u5B66\u79D1\u91CD\u70B9\u5B9E\u9A8C\u5BA4\u3002",priority:1,cameraViewOffset:{x:-82,y:54,z:78},walkAnchorOffset:{x:38,z:26}},{id:"electronic-info",code:"SCI-EI",name:"\u7535\u5B50\u4FE1\u606F\u697C & \u8BA1\u7B97\u673A\u697C",shortName:"\u7535\u4FE1\u4E0E\u8BA1\u7B97\u673A\u697C",englishName:"Electronic Info & Computer Science Complex",zone:"teaching_science",zoneLabel:"\u7406\u5DE5\u79D1\u7814\u533A",gcj02:{lng:113.36805,lat:23.04145},rotationY:.12,dimensions:{length:94,width:56,height:24.6,floors:6},architecture:{footprintType:"\u5357\u5317\u53CC\u5B50\u5B9E\u9A8C\u697C\uFF08\u7535\u5B50\u4FE1\u606F\u697C + \u8BA1\u7B97\u673A\u697C\uFF09\u7531\u4E09\u5C42\u73BB\u7483\u8FDE\u5ECA\u6865\u8D2F\u901A",facadeMaterial:"\u94F6\u7070\u91D1\u5C5E\u9970\u9762\u677F + \u6D45\u7070\u9762\u7816 + \u84DD\u7070\u73BB\u7483\u5E55\u5899",facadeColors:["#d1d6dc","#64748b","#223645"],windowPattern:"6\u5C42\u673A\u623F\u4E0E\u7535\u5B50\u5B9E\u9A8C\u5BA4\u5E26\u5F62\u7A97\uFF08\u5355\u5C42\u5EFA\u9762\u7EA63300\u33A1\uFF09",roofStructure:"\u5E73\u5C4B\u9876\u8BBE\u901A\u4FE1\u5B9E\u9A8C\u5929\u7EBF\u6746\u4E0E\u7CBE\u5BC6\u7A7A\u8C03\u5916\u673A\u7FA4",signatureFeatures:["\u53CC\u697C\u8DE8\u8857\u73BB\u7483\u8FDE\u5ECA","\u5355\u5C423300\u33A1\u5927\u7A7A\u95F4\u5B9E\u9A8C\u5C42","\u56FD\u5BB6\u7EA7/\u7701\u7EA7\u865A\u62DF\u4EFF\u771F\u5B9E\u9A8C\u5E73\u53F0"]},description:"\u7406\u79D1\u5357\u697C\u4EE5\u5357\uFF0C\u5206\u6BB5\u6559\u5B66\u4E0E\u5B9E\u9A8C\u4F53\u91CF\uFF0C\u51FA\u5165\u53E3\u5F85\u6838\u3002",priority:2,cameraViewOffset:{x:-78,y:50,z:76},walkAnchorOffset:{x:40,z:20}},{id:"innovation-bldg",code:"SCI-INV",name:"\u521B\u65B0\u5927\u697C",shortName:"\u521B\u65B0\u5927\u697C",englishName:"GZHU Innovation Research Complex",zone:"teaching_science",zoneLabel:"\u7406\u5DE5\u79D1\u7814\u533A",gcj02:{lng:113.36885,lat:23.04225},rotationY:.18,dimensions:{length:70,width:70,height:34.8,floors:8},architecture:{footprintType:"\u56F4\u5408\u9662\u843D\u3001\u9996\u5C42\u67B6\u7A7A\u901A\u9053",facadeMaterial:"\u7C73\u767D\u7AD6\u5411\u906E\u9633\u677F\u3001\u7070\u84DD\u7A97\u5E26\uFF0C\u6750\u6599\u5F85\u6838",facadeColors:["#e2e6eb","#9e5243","#203544"],windowPattern:"\u5206\u6BB5\u7AD6\u7A97\u4E0E\u6D45\u8272\u5C42\u95F4\u5E26",roofStructure:"\u5E73\u5C4B\u9762\uFF0C\u8BBE\u5907\u5F85\u6838",signatureFeatures:["\u7AD6\u5411\u683C\u6805","\u9996\u5C42\u901A\u9053"]},description:"\u7406\u79D1\u6559\u5B66\u697C\u5357\u5317\u697C\u95F4\uFF0C\u6D45\u8272\u7ACB\u9762\u5E26\u7AD6\u5411\u906E\u9633\u677F\uFF0C\u9996\u5C42\u7559\u6709\u901A\u9053\u3002",priority:1,cameraViewOffset:{x:85,y:58,z:88},walkAnchorOffset:{x:42,z:24}},{id:"culture-gallery",code:"GAL",name:"\u6587\u5316\u957F\u5ECA\uFF08\u515A\u5EFA\u7EA2\u8272\u6587\u5316\u957F\u5ECA\uFF09",shortName:"\u6587\u5316\u957F\u5ECA",englishName:"Culture Gallery",zone:"central_landmark",zoneLabel:"\u6838\u5FC3\u5730\u6807",gcj02:tl(...zr),rotationY:0,dimensions:{length:Math.round(ws),width:je*2,height:9.2,floors:2},architecture:{footprintType:"\u884C\u653F\u897F\u697C\u4E00\u4FA7\u5F2F\u5411\u7406\u79D1\u697C\u7FA4\uFF0C\u6CBF\u7403\u573A\u3001\u6CF3\u6C60\u5EF6\u81F3\u4F53\u80B2\u9986\u5317\u4FA7",facadeMaterial:"\u6D45\u8272\u6846\u67B6\u3001\u7EA2\u8272\u5C55\u67F1\u3001\u91D1\u5C5E\u680F\u6746",facadeColors:["#d9d5ca","#a32232","#ca3555"],windowPattern:"\u9996\u5C42\u5F00\u655E\u5C55\u5ECA\uFF0C\u4E8C\u5C42\u4E34\u7A7A\u680F\u6746",roofStructure:"\u8FDE\u7EED\u8D77\u4F0F\u7684\u7EA2\u8272\u900F\u5149\u9876\u68DA\uFF0C\u521B\u65B0\u697C\u6BB5\u8854\u63A5\u5F85\u6838",signatureFeatures:["\u98CE\u96E8\u957F\u5ECA","\u4FE1\u606F\u6587\u5316\u957F\u5ECA","\u7EA2\u8272\u957F\u5ECA","\u53CC\u5C42\u6B65\u9053","\u6CE2\u6D6A\u5F62\u9876\u68DA"]},description:"\u6CBF\u7406\u79D1\u5317\u697C\u4E1C\u4FA7\u7684\u67F1\u5ECA\u5411\u5317\u8D70\uFF0C\u53EF\u5F80\u7403\u573A\u548C\u6CF3\u6C60\u65B9\u5411\u3002\u4E24\u7AEF\u8BBE\u4E0A\u5C42\u697C\u68AF\u3002\u8D70\u5411\u3001\u68AF\u4F4D\u4E0E\u521B\u65B0\u697C\u901A\u9053\u6309\u6A21\u578B\u4F30\u7B97\uFF0C\u5C55\u9648\u4F5C\u793A\u610F\u3002",priority:1,cameraViewOffset:{x:82,y:40,z:-94},walkAnchorOffset:{x:0,z:5}},{id:"engineering-complex",code:"SCI-ENG",name:"\u5DE5\u7A0B\u5317\u697C / \u5DE5\u7A0B\u5357\u697C / \u5DE5\u7A0B\u6297\u9707\u7814\u7A76\u4E2D\u5FC3",shortName:"\u5DE5\u7A0B\u697C\u4E0E\u6297\u9707\u4E2D\u5FC3",englishName:"Civil Engineering & Seismic Research Complex",zone:"teaching_science",zoneLabel:"\u7406\u5DE5\u79D1\u7814\u533A",gcj02:{lng:113.36815,lat:23.04325},rotationY:.22,dimensions:{length:108,width:68,height:24.5,floors:6},architecture:{footprintType:"\u5DE5\u7A0B\u5357\u5317\u53CC\u63926\u5C42\u79D1\u7814\u697C + \u6311\u9AD816\u7C73\u5927\u8DE8\u5EA6\u7ED3\u6784\u6297\u9707\u632F\u52A8\u53F0\u5B9E\u9A8C\u5927\u5385",facadeMaterial:"\u6E05\u6C34\u6DF7\u51DD\u571F\u808C\u7406\u5899\u9762 + \u5DE5\u4E1A\u7070\u94A2\u7ED3\u6784\u6392\u67B6 + \u9AD8\u4FA7\u91C7\u5149\u5E26\u7A97",facadeColors:["#c8cdd3","#525d68","#283b48"],windowPattern:"\u79D1\u7814\u697C6\u5C42\u89C4\u6574\u6761\u7A97\uFF0C\u6297\u9707\u5B9E\u9A8C\u5927\u5385\u8BBE\u9AD8\u4FA7\u91C7\u5149\u5E26\u4E0E\u5927\u578B\u5DE5\u4E1A\u5377\u95F8\u95E8",roofStructure:"\u5B9E\u9A8C\u5927\u5385\u5927\u8DE8\u5EA6\u94A2\u6841\u67B6\u5E73\u9876 + \u79D1\u7814\u697C\u5E73\u5C4B\u9876",signatureFeatures:["\u5468\u798F\u9716\u9662\u58EB\u56E2\u961F\u56FD\u9645\u9886\u5148\u5DE5\u7A0B\u6297\u9707\u632F\u52A8\u53F0\u5B9E\u9A8C\u5BA4","\u98CE\u5DE5\u7A0B\u4E0E\u5DE5\u7A0B\u632F\u52A8\u7814\u7A76\u4E2D\u5FC3\uFF08\u5DE5\u7A0B\u5317\u697C\uFF09"]},description:"\u4F4D\u4E8E\u6821\u533A\u897F\u5317\u79D1\u7814\u533A\u3001\u5317\u533A\u7530\u5F84\u573A\u897F\u5357\u4FA7\uFF0C\u5305\u542B\u5DE5\u7A0B\u5357\u697C\u3001\u5DE5\u7A0B\u5317\u697C\u53CA\u4EAB\u8A89\u5168\u56FD\u7684\u5DE5\u7A0B\u6297\u9707\u7814\u7A76\u4E2D\u5FC3\u5927\u578B\u7ED3\u6784\u5B9E\u9A8C\u5BA4\u3002",priority:2,cameraViewOffset:{x:88,y:54,z:86},walkAnchorOffset:{x:48,z:28}},{id:"north-stadium",code:"SPT-02",name:"\u5317\u533A\u7530\u5F84\u573A",shortName:"\u5317\u533A\u7530\u5F84\u573A",englishName:"North Athletics Stadium & Aquatics Complex",zone:"sports_venue",zoneLabel:"\u4F53\u80B2\u7EFC\u5408\u533A",gcj02:{lng:113.37035,lat:23.04465},rotationY:-.22,dimensions:{length:116,width:186,height:18.5,floors:1},architecture:{footprintType:"\u5357\u5317\u5411\u76F4\u9053\u4E0E\u4E24\u7AEF\u5F2F\u9053\uFF0C\u5185\u5D4C\u8DB3\u7403\u573A",facadeMaterial:"\u900F\u6C14\u578B\u94C1\u9508\u7EA2\u5851\u80F6\u8DD1\u9053\u3001\u5929\u7136\u8349\u76AE\u8DB3\u7403\u573A\u3001\u767D\u8272PTFE\u5F20\u62C9\u819C\u770B\u53F0\u9876\u68DA",facadeColors:["#9e473b","#3e6e40","#eef2f6"],windowPattern:"\u770B\u53F0\u4E0B\u65B9\u4F53\u8BAD\u697C\u5668\u6750\u5BA4\u4E0E\u529E\u516C\u5BA4\u5E26\u5F62\u7A97",roofStructure:"\u6D41\u7EBF\u578B\u94A2\u7D22\u5F20\u62C9\u819C\u60AC\u6311\u770B\u53F0\u96E8\u68DA + \u56DB\u89D222\u7C73\u9AD8\u6746\u7167\u660E\u706F\u5854",signatureFeatures:["\u5851\u80F6\u8DD1\u9053","\u897F\u770B\u53F0","\u8349\u5730\u7403\u573A"]},description:"\u4F4D\u4E8E\u4F53\u80B2\u9986\u4EE5\u5317\uFF0C\u573A\u5185\u8BBE\u8DB3\u7403\u573A\uFF0C\u897F\u4FA7\u4E3A\u770B\u53F0\u3002\u6CF3\u6C60\u53E6\u5728\u4F53\u80B2\u9986\u897F\u4FA7\u3002",priority:1,cameraViewOffset:{x:115,y:78,z:125},walkAnchorOffset:{x:56,z:62}},{id:"sports-courts",code:"SPT-03",name:"\u5317\u533A\u8FDE\u7247\u7BEE\u7403\u573A\u4E0E\u7F51\u7403\u573A\u7FA4",shortName:"\u5BA4\u5916\u7403\u573A\u7FA4",englishName:"Outdoor Basketball & Tennis Courts",zone:"sports_venue",zoneLabel:"\u4F53\u80B2\u7EFC\u5408\u533A",gcj02:{lng:113.37125,lat:23.04345},rotationY:-.22,dimensions:{length:112,width:68,height:10.5,floors:1},architecture:{footprintType:"8\u7247\u6807\u51C6\u4E19\u70EF\u9178\u7BEE\u7403\u573A + 4\u7247\u56F4\u7F51\u7F51\u7403\u573A\u77E9\u9635",facadeMaterial:"\u7845PU\u84DD\u7EFF\u53CC\u8272\u7403\u573A\u9762\u5C42 + \u58A8\u7EFF\u5305\u5851\u7403\u573A\u56F4\u7F51 + \u591C\u573ALED\u9AD8\u6746\u706F",facadeColors:["#365b6d","#3d6b58","#e2e8f0"],windowPattern:"\u65E0",roofStructure:"\u9732\u5929\u7403\u573A\u914D\u9AD8\u6746\u7167\u660E",signatureFeatures:["8\u7247\u8FDE\u6392\u6807\u51C6\u7BEE\u7403\u573A","\u5305\u5851\u9632\u98CE\u56F4\u7F51\u4E0E\u7BEE\u7403\u67B6\u7EC6\u8282","\u8FDE\u63A5\u4F53\u80B2\u9986\u4E0E\u751F\u6D3B\u533A\u901A\u9053"]},description:"\u5317\u533A\u4F53\u80B2\u8BBE\u65BD\uFF0C\u573A\u5730\u6570\u91CF\u3001\u6539\u5EFA\u8303\u56F4\u4E0E\u5F00\u653E\u72B6\u6001\u5F85\u6838\u3002",priority:2,cameraViewOffset:{x:75,y:52,z:75},walkAnchorOffset:{x:35,z:40}},{id:"boya-bridge",code:"LND-05",name:"\u535A\u96C5\u6865\uFF08\u8DE8\u81F3\u5584\u6E56\u4E1C\u897F\u4E24\u5CB8\u6838\u5FC3\u666F\u89C2\u6865\uFF09",shortName:"\u535A\u96C5\u6865",englishName:"Boya Lake Bridge",zone:"central_landmark",zoneLabel:"\u6807\u5FD7\u6027\u5EFA\u7B51",gcj02:{lng:113.369382,lat:23.040762},rotationY:.04,dimensions:{length:68,width:5.4,height:3.6,floors:1},architecture:{footprintType:"\u5FAE\u62F1\u6B65\u6865\uFF0C\u897F\u7AEF\u90BB\u89C2\u666F\u5E73\u53F0",facadeMaterial:"\u6D45\u8272\u6865\u8179\u3001\u7EC6\u6A2A\u680F\u4E0E\u6728\u8272\u6276\u624B",facadeColors:["#cfc9be","#78563a","#353e47"],windowPattern:"\u65E0",roofStructure:"\u9732\u5929\u6865\u9762\uFF0C\u4E24\u4FA7\u6709\u9898\u540D",signatureFeatures:["\u6A2A\u8DE8\u6821\u5185\u6E56\u9762","\u6276\u624B\u4E0E\u6865\u4FA7\u9898\u540D"]},description:"\u56FE\u4E66\u9986\u897F\u4FA7\u8DE8\u6E56\u6B65\u6865\uFF0C\u6D45\u8272\u5FAE\u62F1\u6881\u4E0E\u7EC6\u91D1\u5C5E\u680F\u6746\uFF0C\u897F\u7AEF\u90BB\u5FB7\u99A8\u4EAD\u3002",priority:1,cameraViewOffset:{x:26,y:24,z:48},walkAnchorOffset:{x:28,z:2}},{id:"zhonghuan-overpass",code:"INF-ZH",name:"\u4E2D\u73AF\u897F\u8DEF\u4EBA\u884C\u5929\u6865\uFF08\u56FE\u4E66\u9986\u2014\u5E7F\u5927\u5546\u4E2D\u8FC7\u8857\u5929\u6865\uFF09",shortName:"\u5546\u4E2D\u8FC7\u8857\u5929\u6865",englishName:"Middle Ring Commercial Overpass",zone:"gate_infrastructure",zoneLabel:"\u6821\u95E8\u4E0E\u4EA4\u901A",gcj02:{lng:113.37135,lat:23.04088},rotationY:-.45,dimensions:{length:12,width:46,height:10,floors:1},architecture:{footprintType:"\u8DE8\u8F66\u9053\u6865\u9762\u4E0E\u4E24\u4FA7\u9519\u4F4D\u68AF\u9053\uFF0C\u957F\u5BBD\u542B\u5F15\u68AF",facadeMaterial:"\u6D45\u8272\u6881\u3001\u901A\u900F\u680F\u6746\u4E0E\u4FA7\u8FB9\u7EFF\u5316",facadeColors:["#e2e6ec","#475569","#b52663"],windowPattern:"\u4E24\u4FA7\u901A\u900F\u5B89\u5168\u73BB\u7483\u680F\u677F\u914D\u5916\u6302\u4E09\u89D2\u6885\u82B1\u7BB1",roofStructure:"\u8F7B\u76C8\u5F27\u5F62\u94DD\u677F\u906E\u9633\u907F\u96E8\u5ECA\u9876",signatureFeatures:["\u8FDE\u63A5\u5546\u4E2D\u4E0E\u6559\u5B66\u533A","\u8BBE\u5F27\u5F62\u6784\u4EF6"]},description:"\u884C\u4EBA\u7ECF\u6B64\u8DE8\u8D8A\u4E2D\u73AF\u897F\u8DEF\u5F80\u8FD4\u6559\u5B66\u533A\u548C\u751F\u6D3B\u533A\uFF0C\u4E0E\u8DE8\u81F3\u5584\u6E56\u7684\u535A\u96C5\u6865\u5206\u5F00\u3002",glbAsset:"./models/boya_bridge.glb",priority:2,cameraViewOffset:{x:48,y:28,z:54},walkAnchorOffset:{x:-18,z:16}},{id:"east-zhonghuan-overpass",code:"INF-EZH",name:"\u4E2D\u73AF\u897F\u8DEF\u4E1C\u4FA7\u4EBA\u884C\u5929\u6865\uFF08\u6587\u4FCA\u697C\u2014\u7AF9\u82D1\u5B662\u95E8\u94A2\u6841\u67B6\u5929\u6865\uFF09",shortName:"\u5B662\u95E8\u8FC7\u8857\u5929\u6865",englishName:"East Middle Ring Truss Overpass",zone:"gate_infrastructure",zoneLabel:"\u6821\u95E8\u4E0E\u4EA4\u901A",gcj02:{lng:113.37406,lat:23.04016},rotationY:-.14,dimensions:{length:10,width:45,height:9.6,floors:1},architecture:{footprintType:"\u4E0B\u627F\u5F0F\u84DD\u8272\u94A2\u62F1\u6841\u67B6\u8DE8\u8857\u5929\u6865\uFF08\u533A\u522B\u4E8E\u5546\u4E2D\u94A2\u7BB1\u6881\u5929\u6865\uFF09 + \u53CC\u4FA7\u6298\u8DD1\u5F15\u68AF + \u5B662\u95E8\u96C6\u6563\u5C0F\u5E7F\u573A",facadeMaterial:"\u84DD\u7070\u94A2\u62F1\u6841\u67B6\u7ED3\u6784 + \u9632\u6ED1\u82B1\u5C97\u5CA9\u6865\u9762 + \u5939\u80F6\u73BB\u7483\u62A4\u680F + \u7D2B\u7EA2\u7C15\u675C\u9E43\u82B1\u7BB1",facadeColors:["#3b546d","#dfe5ec","#b52663"],windowPattern:"\u901A\u900F\u73BB\u7483\u62A4\u680F\u914D\u8DE8\u8857\u94A2\u6841\u67B6\u659C\u8179\u6746",roofStructure:"\u534A\u900F\u660E\u9633\u5149\u677F\u906E\u96E8\u62F1\u9876",signatureFeatures:["\u8FDE\u63A5\u7AF9\u82D1\u5B662\u95E8\uFF08\u5DE5\u884C\u95E8\uFF09\u4E0E\u6587\u4FCA\u4E1C\u697C/\u6587\u6E0A\u697C\u6559\u5B66\u533A","\u91C7\u7528\u72EC\u7ACB\u4E0B\u627F\u5F0F\u5F27\u5F62\u94A2\u6841\u67B6\u6784\u9020\uFF0C\u4E0E\u5546\u4E2D\u5929\u6865\u660E\u663E\u533A\u5206"]},description:"\u8FDE\u63A5\u5B662\u95E8\u65B9\u5411\u4E0E\u6559\u5B66\u533A\u3002\u6865\u5934\u671D\u5411\u3001\u7ED3\u6784\u53CA\u73B0\u884C\u901A\u8DEF\u5F85\u590D\u6838\u3002",priority:2,cameraViewOffset:{x:48,y:28,z:52},walkAnchorOffset:{x:-4,z:-22}},{id:"heyiwei-stream",code:"WTR-HYW",name:"\u5408\u76CA\u56F4\u6D8C\uFF08\u83CA\u5170\u6BB5\u53CA\u63A8\u5B9A\u6C34\u7CFB\uFF09",shortName:"\u5408\u76CA\u56F4\u6D8C\uFF08\u83CA\u5170\u6EAA\uFF09",englishName:"Heyiwei Ecological Campus Stream",zone:"central_landmark",zoneLabel:"\u6807\u5FD7\u6027\u5EFA\u7B51",gcj02:{lng:113.37412,lat:23.04303},rotationY:.25,dimensions:{length:240,width:12,height:2.5,floors:1},architecture:{footprintType:"\u751F\u6D3B\u533A\u660E\u6D8C\u4E0E\u6821\u5185\u6C34\u7CFB\u793A\u610F",facadeMaterial:"\u84DD\u7EFF\u8272\u6D45\u6C34\u3001\u77F3\u8D28\u9A73\u5CB8",facadeColors:["#2376a8","#358ca6","#cfc9be"],windowPattern:"\u65E0",roofStructure:"\u5C40\u90E8\u53EF\u80FD\u5165\u6DB5\uFF0C\u5177\u4F53\u8D70\u5411\u5F85\u6838",signatureFeatures:["\u751F\u6D3B\u533A\u660E\u6D8C","\u6559\u5B66\u533A\u6E56\u6E7E"]},description:"\u5408\u76CA\u56F4\u6D8C\u6D41\u7ECF\u6821\u56ED\uFF0C\u751F\u6D3B\u533A\u660E\u6D8C\u5728\u83CA\u82D1\u4E0E\u5170\u82D1\u4E4B\u95F4\u3002\u6697\u6DB5\u7EBF\u4F4D\u4E3A\u793A\u610F\u3002",priority:1,cameraViewOffset:{x:-36,y:42,z:68},walkAnchorOffset:{x:-11,z:-2}},{id:"julan-bridge",code:"INF-JLB",name:"\u83CA\u5170\u8DE8\u6EAA\u901A\u9053\uFF08\u5F85\u6838\uFF09",shortName:"\u8DE8\u6EAA\u901A\u9053\uFF08\u5F85\u6838\uFF09",englishName:"Julan Creek Footbridge",zone:"gate_infrastructure",zoneLabel:"\u6821\u95E8\u4E0E\u4EA4\u901A",gcj02:{lng:113.374154,lat:23.042995},rotationY:.16,dimensions:{length:22,width:5.4,height:3.4,floors:1},architecture:{footprintType:"\u5355\u5B54\u5FAE\u62F1\u9752\u77F3\u4E0E\u67DA\u6728\u8E0F\u9762\u8DE8\u6EAA\u4EBA\u884C\u666F\u89C2\u5C0F\u6865 + \u4E1C\u897F\u4E24\u5CB8\u4EB2\u6C34\u77F3\u9636\u6865\u5934\u5C0F\u5E7F\u573A",facadeMaterial:"\u82B1\u5C97\u5CA9\u62F1\u5238\u6865\u8EAB + \u9632\u6ED1\u67DA\u6728\u6865\u9762\u677F + \u77F3\u8D28\u671B\u67F1\u62A4\u680F + \u6696\u5149\u5EAD\u9662\u6865\u5934\u706F",facadeColors:["#cfc9be","#725136","#333c46"],windowPattern:"\u65E0",roofStructure:"\u5F00\u655E\u5FAE\u62F1\u6B65\u6865",signatureFeatures:["\u6A21\u62DF\u901A\u884C\u70B9"]},description:"\u6821\u56ED\u8BB0\u5FC6\u6307\u5411\u7684\u8DE8\u6EAA\u901A\u9053\u3002\u6865\u540D\u3001\u6865\u4F4D\u548C\u5F62\u5236\u5747\u4E3A\u6682\u62DF\uFF0C\u672A\u786E\u8BA4\u73B0\u72B6\u3002",priority:2,cameraViewOffset:{x:-24,y:20,z:38},walkAnchorOffset:{x:-11,z:0}},{id:"xue4-gate",code:"GAT-X4",name:"\u5B664\u95E8 / \u5B66\u56DB\u95E8\uFF08\u90BB\u83CA\u82D1\uFF09",shortName:"\u5B664\u95E8\uFF08\u7EA2\u68C9\u4E1C\u95E8\uFF09",englishName:"Xue-4 Gate (Hongmian East Gate)",zone:"gate_infrastructure",zoneLabel:"\u6821\u95E8\u4E0E\u4EA4\u901A",gcj02:{lng:113.37214,lat:23.04382},rotationY:-1.52,dimensions:{length:24,width:10,height:6.2,floors:1},architecture:{footprintType:"\u751F\u6D3B\u533A\u6807\u51C6\u53CC\u94ED\u724C\u6B21\u6821\u95E8\uFF08\u201C\u5B664\u95E8 / \u7EA2\u68C9\u4E1C\u95E8\u201D\u82B1\u5C97\u5CA9\u6821\u540D\u5899 + \u4EBA\u8138\u8BC6\u522B\u95F8\u673A\u96E8\u68DA + \u5B89\u4FDD\u5C97\u4EAD\uFF09",facadeMaterial:"\u6D45\u6696\u7070\u82B1\u5C97\u5CA9\u666F\u5899 + \u9676\u571F\u7EA2\u57FA\u5EA7 + \u6C1F\u78B3\u6DF1\u7070\u94A2\u6784\u6311\u6A90\u96E8\u68DA",facadeColors:["#d6d1c7","#9b5748","#38414a"],windowPattern:"\u95E8\u536B\u5BA4\u901A\u900F\u89C2\u5BDF\u73BB\u7483\u7A97",roofStructure:"\u73B0\u4EE3\u5E73\u9876\u94A2\u94DD\u60AC\u6311\u96E8\u68DA",signatureFeatures:["\u7EA2\u68C9\u4E1C\u95E8","\u90BB\u8FD1\u83CA\u82D1"]},description:"\u6821\u53CB\u4F1A\u4EA4\u901A\u56FE\u6587\u5C06\u5B664\u95E8\u3001\u5E7F\u5927\u7AD9\u548C\u83CA\u82D1\u5217\u5728\u4E00\u8D77\u3002\u9644\u8FD1\u5BBF\u820D\u7528\u9014\u5F85\u6838\u3002",priority:2,cameraViewOffset:{x:-38,y:24,z:36},walkAnchorOffset:{x:8,z:0}},{id:"west-gate",code:"GAT-02",name:"\u5E7F\u5DDE\u5927\u5B66\u897F\u95E8\uFF08\u5916\u73AF\u897F\u8DEF\u95E8\uFF09",shortName:"\u897F\u95E8",englishName:"West Campus Gate",zone:"gate_infrastructure",zoneLabel:"\u6821\u95E8\u4E0E\u4EA4\u901A",gcj02:{lng:113.366088,lat:23.040226},rotationY:.15,dimensions:{length:34,width:14,height:6.8,floors:1},architecture:{footprintType:"\u73B0\u4EE3\u77F3\u6750\u95E8\u5C97\u4EAD + \u4EBA\u8F66\u5206\u6D41\u9053\u95F8 + \u6821\u540D\u77F3\u5899",facadeMaterial:"\u6D45\u7070\u82B1\u5C97\u5CA9 + \u94A2\u6784\u96E8\u68DA",facadeColors:["#d6d1c7","#38414a"],windowPattern:"\u95E8\u5C97\u843D\u5730\u73BB\u7483\u7A97",roofStructure:"\u60AC\u6311\u5E73\u9876\u94A2\u77F3\u96E8\u68DA",signatureFeatures:["\u4E34\u8FD1\u7406\u5B66\u5B9E\u9A8C\u697C\u4E0E\u73E0\u6C5F\u5916\u73AF\u897F\u8DEF\u7EFF\u9053"]},description:"\u6559\u5B66\u533A\u897F\u4FA7\u7684\u51FA\u5165\u53E3\uFF0C\u901A\u5F80\u5916\u73AF\u897F\u8DEF\u3002",priority:2,cameraViewOffset:{x:-45,y:26,z:48},walkAnchorOffset:{x:18,z:0}},{id:"south1-gate",code:"GAT-03",name:"\u53571\u95E8 / \u4E1C\u4FA7\u6821\u95E8\uFF08\u73AF\u6821\u4E1C\u8DEF\u95E8\uFF09",shortName:"\u53571\u95E8\uFF08\u4E1C\u95E8\uFF09",englishName:"South-1 / East Ring Gate",zone:"gate_infrastructure",zoneLabel:"\u6821\u95E8\u4E0E\u4EA4\u901A",gcj02:{lng:113.378529,lat:23.039297},rotationY:-.45,dimensions:{length:32,width:12,height:6.5,floors:1},architecture:{footprintType:"\u73AF\u6821\u4E1C\u8DEF\u8F66\u8F86\u4E0E\u884C\u4EBA\u95E8\u5C97",facadeMaterial:"\u82B1\u5C97\u5CA9\u666F\u5899 + \u6DF1\u7070\u94A2\u7ED3\u6784\u96E8\u68DA",facadeColors:["#d6d1c7","#38414a"],windowPattern:"\u5B89\u4FDD\u4EAD\u73BB\u7483\u7A97",roofStructure:"\u5E73\u9876\u60AC\u6311\u96E8\u68DA",signatureFeatures:["\u8FDE\u63A5\u73AF\u6821\u4E1C\u8DEF\u3001\u6F14\u827A\u4E2D\u5FC3\u4E0E\u6885\u82D1\u5B661\u95E8\u751F\u6D3B\u533A"]},description:"\u4F4D\u4E8E\u6821\u533A\u4E1C\u7AEF\u73AF\u6821\u4E1C\u8DEF\u4E0E\u4E2D\u73AF\u897F\u8DEF\u4EA4\u6C47\u5904\uFF0C\u6BD7\u90BB\u97F3\u821E\u827A\u672F\u697C\u4E0E\u6885\u82D1\u751F\u6D3B\u533A\u5B661\u95E8\uFF08\u6885\u82D1\u4E1C\u95E8\uFF09\u3002",priority:3,cameraViewOffset:{x:45,y:26,z:45},walkAnchorOffset:{x:-18,z:10}},{id:"commercial-center",code:"COM-01",name:"\u5E7F\u5927\u5546\u4E1A\u4E2D\u5FC3\uFF08\u5E7F\u5927\u5546\u4E2D \xB7 \u90BB\u5B663\u95E8\uFF09",shortName:"\u5E7F\u5927\u5546\u4E1A\u4E2D\u5FC3",englishName:"GZHU Commercial Center",zone:"commerce_service",zoneLabel:"\u5546\u4E1A\u4E0E\u670D\u52A1",gcj02:{lng:113.37262,lat:23.04138},rotationY:nl,dimensions:{length:128,width:92,height:16.5,floors:3},architecture:{footprintType:"\u591A\u8857\u533A\u9000\u53F0\u56F4\u5408\u5F0F\u5546\u4E1A\u6B65\u884C\u8857 + \u8857\u89D2\u5F27\u5F62\u73BB\u7483\u8F6C\u89D2\u697C\uFF08KFC\u9996\u5C42\uFF09 + \u4E2D\u592E\u9732\u5929\u4F11\u95F2\u5185\u5E7F\u573A",facadeMaterial:"\u6696\u7C73\u9EC4\u4E0E\u9676\u571F\u7816\u9A91\u697C\u7ACB\u9762 + \u9996\u5C42\u8FDE\u7EED\u53D1\u5149\u9910\u996E\u5546\u94FA\u6A71\u7A97 + \u4E8C\u4E09\u5C42\u73BB\u7483\u5E55\u5899",facadeColors:["#e2dcd0","#9b5748","#2a3e4c"],windowPattern:"\u9996\u5C42\u9AD84.5\u7C73\u901A\u900F\u5546\u94FA\u843D\u5730\u6A71\u7A97\uFF0C\u4E8C\u4E09\u5C42\u7F8E\u98DF\u4E2D\u5FC3\u4E0E\u5F71\u9662\u5E26\u5F62\u5E55\u5899",roofStructure:"\u9519\u843D\u5E73\u5C4B\u9876 + \u4E2D\u5EAD\u91C7\u5149\u94A2\u6784\u5929\u68DA",signatureFeatures:["\u6CBF\u8857\u5546\u4E1A","\u9A91\u697C\u6B65\u9053","\u8F6C\u89D2\u4F53\u5757"]},description:"\u8DE8\u4E2D\u73AF\u897F\u8DEF\u5929\u6865\u8FDE\u63A5\u6559\u5B66\u533A\u3002\u5546\u4E1A\u8857\u3001\u6CBF\u8DEF\u5E97\u9762\u548C\u8F6C\u89D2\u697C\u5747\u6309\u73B0\u6709\u8D44\u6599\u8FD1\u4F3C\u8868\u73B0\uFF0C\u5546\u6237\u4E0E\u94FA\u53F7\u5F85\u590D\u6838\u3002",priority:1,cameraViewOffset:{x:92,y:58,z:95},walkAnchorOffset:{x:-35,z:42}},{id:"juyuan-dorms",code:"DRM-JY",name:"\u83CA\u82D1\u5B66\u751F\u5BBF\u820D\u533A",shortName:"\u83CA\u82D1\u5BBF\u820D",englishName:"Juyuan Student Dormitories (Bldgs 1-5)",zone:"living_dorm",zoneLabel:"\u5B66\u751F\u751F\u6D3B\u533A",gcj02:{lng:113.37306,lat:23.04326},rotationY:.18,dimensions:{length:158,width:118,height:21.8,floors:6},architecture:{footprintType:"5\u4E2A\u5355\u4F53\uFF0C\u6309\u6821\u56FE\u548C\u822A\u62CD\u4F30\u7B97\u671D\u5411\u4E0E\u9662\u843D\u5F00\u53E3",facadeMaterial:"\u6D45\u7070\u767D\u7AD6\u8D34\u6761\u5F62\u74F7\u7816\u5899\u9762 + \u767D\u8272\u5E73\u6ED1\u6881\u5E95\u5C01\u677F\u5E26 + \u4E94\u6A2A\u6746\u629B\u5149\u4E0D\u9508\u94A2\u5706\u7BA1\u5185\u5ECA\u680F\u6746",facadeColors:["#e2e5e8","#f4f6f8","#c0c7ce"],windowPattern:"\u8D70\u5ECA\u5F00\u95F4\u3001\u9633\u53F0\u4E0E\u7A7A\u8C03\u673A\u4F4D\u793A\u610F",roofStructure:"\u5E73\u5C4B\u9762\uFF0C\u9876\u5C42\u8BBE\u5907\u4E0E\u6652\u53F0\u793A\u610F",signatureFeatures:["\u83CA\u82D1\u5BBF\u820D\u7EC4\u56E2"]},description:"\u83CA\u82D1\u6309\u6821\u56FE\u6240\u793A\u697C\u53F7\u8BBE\u7F6E\uFF0C\u5EFA\u7B51\u7EC6\u8282\u5F85\u6838\u3002",priority:1,cameraViewOffset:{x:108,y:74,z:112},walkAnchorOffset:{x:78,z:24}},{id:"graduate-dorms",code:"DRM-GRD",name:"\u5B664\u95E8\u5468\u8FB9\u5BBF\u820D\u7EBF\u7D22\uFF08\u7528\u9014\u5F85\u6838\uFF09",shortName:"\u5B664\u95E8\u5468\u8FB9\u5BBF\u820D",englishName:"Student residences near Gate 4",zone:"living_dorm",zoneLabel:"\u5B66\u751F\u751F\u6D3B\u533A",gcj02:{lng:113.37315,lat:23.04435},rotationY:.14,dimensions:{length:116,width:74,height:26.8,floors:8},architecture:{footprintType:"\u4E09\u5904\u793A\u610F\u4F53\u5757\uFF0C\u697C\u680B\u6E05\u5355\u5F85\u6838",facadeMaterial:"\u6D45\u8272\u5916\u5899\uFF0C\u5F00\u7A97\u4E0E\u989C\u8272\u6682\u62DF",facadeColors:["#e6e2da","#9c5647","#354856"],windowPattern:"\u6761\u7A97\u4E0E\u9633\u53F0\u793A\u610F\uFF0C\u623F\u578B\u53CA\u914D\u5957\u672A\u77E5",roofStructure:"\u5E73\u5C4B\u9876\u793A\u610F",signatureFeatures:["\u4F53\u80B2\u533A\u4FA7\u5BBF\u820D\u9879\u76EE\u7EBF\u7D22","\u4F4D\u7F6E\u53CA\u4F7F\u7528\u6027\u8D28\u5F85\u6838"]},description:"\u4F53\u80B2\u533A\u4FA7\u6709\u65B0\u589E\u5B66\u751F\u5BBF\u820D\u9879\u76EE\u3002\u4E09\u4E2A\u793A\u610F\u4F53\u5757\u4EC5\u6807\u6CE8\u8C03\u67E5\u8303\u56F4\uFF0C\u65E0\u6CD5\u786E\u8BA4\u7814\u7A76\u751F\u5165\u4F4F\u3001\u5EFA\u7B51\u7F16\u53F7\u6216\u9879\u76EE\u7AE3\u5DE5\u72B6\u6001\u3002",priority:1,cameraViewOffset:{x:86,y:58,z:92},walkAnchorOffset:{x:-16,z:42}},{id:"juyuan-canteen",code:"CAN-JY",name:"\u83CA\u82D1\u996D\u5802",shortName:"\u83CA\u82D1\u996D\u5802",englishName:"Juyuan Dining Hall",zone:"living_canteen",zoneLabel:"\u98DF\u5802\u9910\u996E",gcj02:{lng:113.3735633,lat:23.0426048},rotationY:nl,dimensions:{length:58,width:38,height:15.2,floors:3},architecture:{footprintType:"\u4E09\u5C42\u901A\u900F\u9910\u996E\u7EFC\u5408\u697C + \u524D\u5BFC\u5165\u53E3\u96E8\u68DA\u5E7F\u573A",facadeMaterial:"\u6D45\u7C73\u767D\u77F3\u6750\u6846\u67B6 + \u9676\u571F\u7EA2\u7AD6\u5411\u906E\u9633\u683C\u6805 + \u5927\u9762\u79EF\u91C7\u5149\u73BB\u7483\u7A97",facadeColors:["#e0dbd0","#9b5748","#2a3f4d"],windowPattern:"1-3\u5C42\u5927\u5F00\u95F4\u660E\u4EAE\u843D\u5730\u5C31\u9910\u7A97",roofStructure:"\u5E73\u5C4B\u9876 + \u6392\u6CB9\u70DF\u51C0\u5316\u673A\u7EC4\u56F4\u6321",signatureFeatures:["\u4F4D\u7F6E\u4E3A\u4F30\u7B97"]},description:"\u83CA\u4E8C\u897F\u5357\u4FA7\u3001\u9760\u8FD1\u751F\u6D3B\u533A\u4E3B\u8DEF\u3002\u5177\u4F53\u51FA\u5165\u53E3\u53CA\u540E\u52E4\u901A\u9053\u5F85\u6838\u3002",priority:2,cameraViewOffset:{x:64,y:38,z:68},walkAnchorOffset:{x:0,z:28}},{id:"zhuyuan-dorms",code:"DRM-ZY",name:"\u7AF9\u82D1\u5B66\u751F\u5BBF\u820D\u533A",shortName:"\u7AF9\u82D1\u5BBF\u820D",englishName:"Zhuyuan Student Dormitories (Bldgs 1-5)",zone:"living_dorm",zoneLabel:"\u5B66\u751F\u751F\u6D3B\u533A",gcj02:{lng:113.37442,lat:23.04104},rotationY:-.08,dimensions:{length:156,width:112,height:21.8,floors:6},architecture:{footprintType:"5\u4E2A\u5355\u4F53\uFF0C\u6309\u6821\u56FE\u548C\u822A\u62CD\u4F30\u7B97\u671D\u5411\u4E0E\u9662\u843D\u5F00\u53E3",facadeMaterial:"\u6D45\u7070\u767D\u7AD6\u8D34\u6761\u5F62\u74F7\u7816 + \u767D\u8272\u6881\u5E95\u6A2A\u5E26 + \u4E94\u6A2A\u6746\u4E0D\u9508\u94A2\u5185\u5ECA\u62A4\u680F + \u7AF9\u9752\u7070\u6807\u8BC6\u724C\u70B9\u7F00",facadeColors:["#e2e5e8","#4a6158","#c0c7ce"],windowPattern:"\u8D70\u5ECA\u5F00\u95F4\u3001\u9633\u53F0\u4E0E\u7A7A\u8C03\u673A\u4F4D\u793A\u610F",roofStructure:"\u5E73\u5C4B\u9762\uFF0C\u9876\u5C42\u8BBE\u5907\u4E0E\u6652\u53F0\u793A\u610F",signatureFeatures:["\u7AF9\u82D1\u5BBF\u820D\u7EC4\u56E2"]},description:"\u7AF9\u82D1\u6309\u6821\u56FE\u6240\u793A\u697C\u53F7\u8BBE\u7F6E\uFF0C\u5EFA\u7B51\u7EC6\u8282\u5F85\u6838\u3002",priority:1,cameraViewOffset:{x:98,y:66,z:102},walkAnchorOffset:{x:-18,z:56}},{id:"lanyuan-dorms",code:"DRM-LY",name:"\u5170\u82D1\u5B66\u751F\u5BBF\u820D\u533A",shortName:"\u5170\u82D1\u5BBF\u820D",englishName:"Lanyuan Student Dormitories (Bldgs 1-5)",zone:"living_dorm",zoneLabel:"\u5B66\u751F\u751F\u6D3B\u533A",gcj02:{lng:113.37552,lat:23.04306},rotationY:.16,dimensions:{length:156,width:116,height:21.8,floors:6},architecture:{footprintType:"5\u4E2A\u5355\u4F53\uFF0C\u6309\u6821\u56FE\u548C\u822A\u62CD\u4F30\u7B97\u671D\u5411\u4E0E\u9662\u843D\u5F00\u53E3",facadeMaterial:"\u6D45\u7070\u767D\u7AD6\u8D34\u6761\u5F62\u74F7\u7816 + \u4E94\u6A2A\u6746\u4E0D\u9508\u94A2\u5706\u7BA1\u5185\u5ECA\u680F\u6746 + \u5916\u7ACB\u9762\u751F\u6D3B\u9633\u53F0\u4E0E\u667E\u6652\u67B6",facadeColors:["#e2e5e8","#94524a","#c0c7ce"],windowPattern:"\u8D70\u5ECA\u5F00\u95F4\u3001\u9633\u53F0\u4E0E\u7A7A\u8C03\u673A\u4F4D\u793A\u610F",roofStructure:"\u5E73\u5C4B\u9762\uFF0C\u9876\u5C42\u8BBE\u5907\u4E0E\u6652\u53F0\u793A\u610F",signatureFeatures:["\u5170\u82D1\u5BBF\u820D\u7EC4\u56E2"]},description:"\u5170\u82D1\u6309\u6821\u56FE\u6240\u793A\u697C\u53F7\u8BBE\u7F6E\uFF0C\u5EFA\u7B51\u7EC6\u8282\u5F85\u6838\u3002",priority:1,cameraViewOffset:{x:-106,y:68,z:106},walkAnchorOffset:{x:-76,z:6}},{id:"rongxuan-apartments",code:"DRM-RX",name:"\u6995\u8F69\u516C\u5BD3\u533A",shortName:"\u6995\u8F69\u516C\u5BD3",englishName:"Rongxuan Graduate & Faculty Apartments",zone:"living_dorm",zoneLabel:"\u5B66\u751F\u751F\u6D3B\u533A",gcj02:{lng:113.37623,lat:23.041539},rotationY:-.08,dimensions:{length:136,width:54,height:21.6,floors:6},architecture:{footprintType:"\u516B\u4E2A\u4F4F\u5B85\u4F53\u5757\uFF0C\u697C\u95F4\u8DDD\u4E0E\u671D\u5411\u4F30\u7B97",facadeMaterial:"\u6696\u674F\u7C73\u9EC4\u4E0E\u6D45\u9676\u571F\u5206\u8272\u4F4F\u5B85\u5916\u5899\u9762\u7816 + \u4F4F\u5B85\u5F0F\u51F8\u7A97\u4E0E\u73BB\u7483\u62A4\u680F\u9633\u53F0 + \u6D45\u5761\u6311\u6A90\u538B\u9876\uFF08\u663E\u8457\u533A\u522B\u4E8E\u672C\u79D1U\u578B\u5185\u5ECA\u5BBF\u820D\uFF09",facadeColors:["#e5dccd","#a45c4c","#3c4f5c"],windowPattern:"\u4F4F\u5B85\u7A97\u5217\u4E0E\u9633\u53F0\u793A\u610F\uFF0C\u6237\u578B\u548C\u51FA\u5165\u53E3\u5F85\u6838",roofStructure:"\u5E26\u6311\u6A90\u8170\u7EBF\u7684\u4F4F\u5B85\u9632\u6C34\u5E73\u5C4B\u9876 + \u592A\u9633\u80FD\u70ED\u6C34\u5668\u9635\u5217",signatureFeatures:["\u6995\u8F69\u7EC4\u56E2","\u6885\u82D1\u5317\u4FA7","\u516C\u5BD3\u7528\u9014\u5F85\u6838"]},description:"\u4F4D\u4E8E\u6885\u82D1\u5317\u4FA7\uFF0C\u6821\u56FE\u6807\u51FA\u516B\u5904\u697C\u53F7\uFF0C\u697C\u680B\u7528\u9014\u53CA\u73B0\u72B6\u5F85\u6838\u3002",priority:1,cameraViewOffset:{x:-72,y:52,z:-76},walkAnchorOffset:{x:-8,z:-28}},{id:"lanyuan-canteen",code:"CAN-LY",name:"\u5170\u82D1\u996D\u5802",shortName:"\u5170\u82D1\u996D\u5802",englishName:"Lanyuan Main Dining Hall",zone:"living_canteen",zoneLabel:"\u98DF\u5802\u9910\u996E",gcj02:{lng:113.37605,lat:23.042379},rotationY:nl,dimensions:{length:72,width:46,height:16.4,floors:3},architecture:{footprintType:"\u5927\u578B\u4E09\u5C42\u73B0\u4EE3\u9AD8\u6821\u9910\u996E\u4E2D\u5FC3 + \u5BBD\u9614\u5165\u53E3\u96C6\u6563\u5E7F\u573A",facadeMaterial:"\u6D45\u6696\u7070\u82B1\u5C97\u5CA9\u67F1\u5ECA + \u5927\u8DE8\u5EA6\u843D\u5730\u73BB\u7483\u5E55\u5899 + \u6DF1\u7070\u91D1\u5C5E\u6311\u6A90",facadeColors:["#dfd9ce","#3c524b","#283d4a"],windowPattern:"\u4E09\u5C42\u901A\u900F\u5927\u73BB\u7483\u7A97\uFF0C\u591C\u95F4\u5BA4\u5185\u6696\u9EC4\u9910\u996E\u706F\u5149\u6781\u5BCC\u70DF\u706B\u6C14",roofStructure:"\u60AC\u6311\u5E73\u5C4B\u9876",signatureFeatures:["\u5BF9\u8857\u4E3A\u6995\u8F69\u7247\u533A"]},description:"\u4F4D\u4E8E\u5170\u82D1\u5BBF\u820D\u4E1C\u4FA7\uFF0C\u5411\u5357\u53EF\u5F80\u6995\u8F69\u3002",priority:1,cameraViewOffset:{x:68,y:40,z:72},walkAnchorOffset:{x:-18,z:30}},{id:"meiyuan-dorms",code:"DRM-MY",name:"\u6885\u82D1\u5B66\u751F\u5BBF\u820D\u533A",shortName:"\u6885\u82D1\u5BBF\u820D",englishName:"Meiyuan Student Dormitories (Bldgs 1-4, 7-10)",zone:"living_dorm",zoneLabel:"\u5B66\u751F\u751F\u6D3B\u533A",gcj02:{lng:113.37658,lat:23.04058},rotationY:-.08,dimensions:{length:214,width:106,height:28.2,floors:8},architecture:{footprintType:"10\u4E2A\u5355\u4F53\uFF0C\u6309\u6821\u56FE\u548C\u822A\u62CD\u4F30\u7B97\u671D\u5411\u4E0E\u9662\u843D\u5F00\u53E3",facadeMaterial:"\u6D45\u8272\u5916\u5899\u3001\u5916\u5ECA\u6A2A\u6881\u4E0E\u91D1\u5C5E\u680F\u6746",facadeColors:["#e2e5e8","#8e454b","#365b6d"],windowPattern:"\u8D70\u5ECA\u5F00\u95F4\u3001\u9633\u53F0\u4E0E\u7A7A\u8C03\u673A\u4F4D\u793A\u610F",roofStructure:"\u5E73\u5C4B\u9762\uFF0C\u9876\u5C42\u8BBE\u5907\u4E0E\u6652\u53F0\u793A\u610F",signatureFeatures:["\u6885\u82D1\u5BBF\u820D\u7EC4\u56E2"]},description:"\u6885\u82D1\u6309\u6821\u56FE\u6240\u793A\u697C\u53F7\u8BBE\u7F6E\uFF0C\u5EFA\u7B51\u7EC6\u8282\u5F85\u6838\u3002",priority:1,cameraViewOffset:{x:118,y:74,z:112},walkAnchorOffset:{x:-32,z:-52}},{id:"meiyuan-canteen",code:"CAN-MY",name:"\u6885\u82D1\u996D\u5802",shortName:"\u6885\u82D1\u996D\u5802",englishName:"Meiyuan Dining Hall",zone:"living_canteen",zoneLabel:"\u98DF\u5802\u9910\u996E",gcj02:{lng:113.3783501,lat:23.0407639},rotationY:-.38,dimensions:{length:58,width:38,height:15.2,floors:3},architecture:{footprintType:"\u4E09\u5C42\u9910\u996E\u697C\uFF0C\u9996\u5C42\u5165\u53E3\u9000\u5165",facadeMaterial:"\u6D45\u8272\u5899\u9762\u3001\u68D5\u8272\u7A97\u6846\u4E0E\u73BB\u7483",facadeColors:["#e3ddd3","#8e454b","#283d4a"],windowPattern:"1-3\u5C42\u660E\u4EAE\u9910\u996E\u6761\u7A97",roofStructure:"\u6311\u6A90\u5E73\u5C4B\u9876",signatureFeatures:["\u4E0A\u5C42\u6A2A\u5411\u5927\u7A97","\u6D45\u8272\u5899\u9762","\u5E95\u5C42\u5165\u53E3\u96E8\u68DA"]},description:"\u90BB\u8FD1\u6885\u82D1\u4E1C\u7AEF\u3002\u5B9E\u62CD\u53EF\u89C1\u6D45\u8272\u5916\u5899\u3001\u4E0A\u90E8\u68D5\u8272\u6846\u7A97\u53CA\u5E95\u5C42\u5165\u53E3\uFF0C\u8FD8\u9700\u8865\u62CD\u80CC\u9762\u3002",priority:2,cameraViewOffset:{x:64,y:38,z:68},walkAnchorOffset:{x:-26,z:18}},{id:"campus-clinic",code:"SRV-CLN",name:"\u5E7F\u5DDE\u5927\u5B66\u95E8\u8BCA\u90E8\uFF08\u6821\u533B\u5BA4\uFF09",shortName:"\u6821\u533B\u5BA4\uFF08\u95E8\u8BCA\u90E8\uFF09",englishName:"GZHU Campus Clinic & Hospital",zone:"commerce_service",zoneLabel:"\u5546\u4E1A\u4E0E\u670D\u52A1",gcj02:{lng:113.37466,lat:23.04224},rotationY:-.06,dimensions:{length:42,width:26,height:17.5,floors:4},architecture:{footprintType:"\u95E8\u8BCA\u697C\u4E0E\u5165\u53E3\u96E8\u68DA\uFF0C\u9644\u697C\u8303\u56F4\u5F85\u6838",facadeMaterial:"\u6D01\u51C0\u533B\u7597\u767D\u5916\u5899\u7816 + \u533B\u7597\u9752\u7070\u8170\u7EBF + \u91C7\u5149\u73BB\u7483\u8FDE\u5ECA + \u9192\u76EE\u7ACB\u4F53\u7EA2\u5341\u5B57\u6807\u8BC6",facadeColors:["#eef2f5","#3d6875","#b83232"],windowPattern:"4\u5C42\u89C4\u6574\u8BCA\u5BA4\u4E0E\u89C2\u5BDF\u75C5\u623F\u91C7\u5149\u6761\u7A97",roofStructure:"\u5E73\u5C4B\u9876\u5973\u513F\u5899\u914D\u7ACB\u4F53\u533B\u7597\u7EA2\u5341\u5B57\u706F\u7BB1\u6807\u5FD7",signatureFeatures:["\u533B\u7597\u6807\u8BC6","\u95E8\u5385\u96E8\u68DA","\u5761\u9053\u793A\u610F"]},description:"\u7AF9\u82D1\u5317\u4FA7\u9760\u8FD1\u751F\u6D3B\u533A\u9053\u8DEF\uFF0C\u697C\u5C42\u4E0E\u73B0\u884C\u5165\u53E3\u5F85\u6838\u3002",priority:1,cameraViewOffset:{x:-48,y:36,z:62},walkAnchorOffset:{x:-4,z:18}},{id:"parcel-stations",code:"SRV-EXPN",name:"\u751F\u6D3B\u533A\u5317\u5FEB\u9012\u9A7F\u7AD9\uFF08\u5F85\u6838\uFF09",shortName:"\u5317\u5FEB\u9012\u9A7F\u7AD9",englishName:"North Living Zone Parcel Hub",zone:"commerce_service",zoneLabel:"\u5546\u4E1A\u4E0E\u670D\u52A1",gcj02:{lng:113.37402,lat:23.04408},rotationY:.14,dimensions:{length:36,width:20,height:6.2,floors:1},architecture:{footprintType:"\u8F7B\u94A2\u5927\u8DE8\u5EA6\u5206\u62E3\u4ED3 + \u5BA4\u5916\u906E\u96E8\u626B\u7801\u53D6\u4EF6\u957F\u5ECA + \u667A\u80FD\u5FEB\u9012\u67DC\u5217",facadeMaterial:"\u6D45\u8272\u5899\u4F53\u4E0E\u91D1\u5C5E\u96E8\u68DA",facadeColors:["#dce1e7","#1e4b7a","#d99b26"],windowPattern:"\u53D6\u4EF6\u7A97\u53E3\u4E0E\u9AD8\u4FA7\u901A\u98CE\u7A97",roofStructure:"\u8F7B\u94A2\u7F13\u5761\u91D1\u5C5E\u5C4B\u9762",signatureFeatures:["\u670D\u52A1\u70B9\u793A\u610F"]},description:"\u6CBF\u7528\u539F\u5DE5\u7A0B\u7684\u751F\u6D3B\u670D\u52A1\u70B9\u7EBF\u7D22\u3002\u5177\u4F53\u4F4D\u7F6E\u3001\u8FD0\u8425\u65B9\u4E0E\u670D\u52A1\u8303\u56F4\u5747\u5F85\u6838\u3002",priority:2,cameraViewOffset:{x:42,y:26,z:48},walkAnchorOffset:{x:0,z:14}},{id:"central-parcel-station",code:"SRV-EXPC",name:"\u751F\u6D3B\u533A\u4E2D\u5FEB\u9012\u9A7F\u7AD9\uFF08\u5F85\u6838\uFF09",shortName:"\u4E2D\u5FEB\u9012\u9A7F\u7AD9",englishName:"Central Living Zone Parcel Hub",zone:"commerce_service",zoneLabel:"\u5546\u4E1A\u4E0E\u670D\u52A1",gcj02:{lng:113.37516,lat:23.04222},rotationY:-.06,dimensions:{length:34,width:18,height:6,floors:1},architecture:{footprintType:"\u6A21\u5757\u5316\u5FEB\u9012\u8D85\u5E02\u53D6\u4EF6\u5927\u5385 + \u4E34\u8857\u9632\u96E8\u7B49\u5019\u5ECA + \u62C6\u5305\u56DE\u6536\u53F0",facadeMaterial:"\u6D45\u8272\u5899\u4F53\u4E0E\u91D1\u5C5E\u96E8\u68DA",facadeColors:["#e2dfd9","#245c48","#d99b26"],windowPattern:"\u8FDE\u7EED\u81EA\u52A9\u626B\u7801\u51FA\u5E93\u901A\u9053\u95E8",roofStructure:"\u73B0\u4EE3\u5E73\u6311\u6A90\u8F7B\u94A2\u9876",signatureFeatures:["\u670D\u52A1\u70B9\u793A\u610F"]},description:"\u6CBF\u7528\u539F\u5DE5\u7A0B\u7684\u751F\u6D3B\u670D\u52A1\u70B9\u7EBF\u7D22\u3002\u5177\u4F53\u4F4D\u7F6E\u3001\u8FD0\u8425\u65B9\u4E0E\u670D\u52A1\u8303\u56F4\u5747\u5F85\u6838\u3002",priority:2,cameraViewOffset:{x:38,y:26,z:46},walkAnchorOffset:{x:0,z:13}}],Ts=jf.map(o=>{let e=Fr[o.id],t=e?tl(e[0],e[1]):o.gcj02,n={...o,originalPoi:o.gcj02,gcj02:t,rotationY:e?.[2]??o.rotationY,wgs84:el(t),meterPos:e?{x:e[0],y:0,z:e[1]}:Gc(t),precisionStage:["library-main","motto-tower","boya-bridge","dexin-pavilion"].includes(o.id)?4:3,sources:["\u5E7F\u5DDE\u5927\u5B66\u540E\u52E4\u670D\u52A1\u5904\u300A\u5E7F\u5DDE\u5927\u5B66\u5927\u5B66\u57CE\u6821\u533A\u5E73\u9762\u56FE\u300B","\u672C\u9879\u76EE\u53C2\u8003\u5E93\u6309\u533A\u57DF\u5217\u51FA\u7167\u7247\u3001\u5730\u56FE\u548C\u672A\u6838\u7EC6\u8282\u3002"],confidence:"ESTIMATED"};if(o.id==="culture-gallery"&&(delete n.originalPoi,n.sources=["\u540E\u52E4\u5904\u4E3B\u6821\u56ED\u56FE\u3001\u6821\u65B9\u300A\u6587\u5316\u957F\u5ECA\u300B\u3001\u672C\u79D1\u62DB\u751F\u7F51\u7406\u79D1\u7FA4\u697C\u7167\u7247\u3001\u5730\u7406\u5B66\u9662\u4E0E\u7535\u4FE1\u5B66\u9662\u6D3B\u52A8\u7167\u7247\u3002"]),Yt[o.id]){let i=o.shortName.slice(0,2);n.name=i+"\u5B66\u751F\u5BBF\u820D\u533A",n.dimensions={...o.dimensions,height:24.9,floors:7},n.description="2018 \u5E74\u62DB\u751F\u7F51\u5217\u4E3A "+Dc[o.id]+"\u3002\u697C\u53F7\u548C\u7EC4\u56E2\u53C2\u7167\u6821\u56FE\uFF0C\u5C42\u6570\u6309\u516C\u5F00\u9662\u843D\u7167\u7247\u4F30\u7B97\u3002\u73B0\u884C\u7528\u9014\u4E0E\u6539\u9020\u5F85\u6838\u3002",n.architecture.signatureFeatures=Yt[o.id].map(([s,,,,r])=>i+s+"\u680B \xB7 "+(r==="bar"?"\u677F\u697C":"\u5408\u9662")),n.sources=["2018 \u5E74 7 \u6708 4 \u65E5\u672C\u79D1\u62DB\u751F\u7F51\u300A\u6700\u7F8E\u5E7F\u5927\u300B","\u540E\u52E4\u670D\u52A1\u5904\u300A\u5E7F\u5DDE\u5927\u5B66\u5927\u5B66\u57CE\u6821\u533A\u5E73\u9762\u56FE\u300B","2023 \u5E74\u89C4\u5212\u8C03\u6574\u603B\u56FE\u53CA\u516C\u5F00\u822A\u62CD\u3002\u8BE6\u89C1\u53C2\u8003\u5E93\u3002"]}return n.estimationNotes="\u4F4D\u7F6E\u3001\u5C3A\u5BF8\u548C\u5916\u89C2\u6309\u516C\u5F00\u8D44\u6599\u8FD1\u4F3C\u5EFA\u6A21\uFF0C\u672A\u5B9E\u6D4B\u3002",n}),Ge=new Map(Ts.map(o=>[o.id,o]));function q(o,e,t,n,i,s,r,a){let c=new C(new ne(e,t,n),a);return c.position.set(i,s,r),c.castShadow=!0,c.receiveShadow=!0,o.add(c),c}function $f(o,e){let t=new oe;return q(t,o.dimensions.length*.92,o.dimensions.height*.88,o.dimensions.width*.9,0,o.dimensions.height*.44,0,e),t}function Vc(o,e,t){let n=new oe;q(n,84,.46,64,0,.23,0,e.plazaInlayGranite),q(n,79,.22,59,0,.56,0,e.graniteWarm);let i=t?18:-18,s=t?-18:18;q(n,22.6,4.2,54.6,i,2.5,0,e.graniteWarm),q(n,22,20,54,i,14.5,0,e.facadeAdmin),q(n,23.4,.78,55.4,i,24.8,0,e.graniteLight),q(n,23.8,.28,55.8,i,25.25,0,e.structuralSteelDark);for(let h of[-24.2,24.2])q(n,22.8,24.4,6.2,i,12.6,h,e.terracottaCladding),q(n,4.2,21,6.6,i,12.8,h,e.curtainGlassCoated);for(let h=8.4;h<=21;h+=3.9)q(n,.85,.24,41,i+(t?11.35:-11.35),h,0,e.graniteLight);q(n,22.6,4,54.6,s,2.4,0,e.graniteWarm),q(n,22,19.8,54,s,14.3,0,e.facadeAdmin),q(n,23.4,.75,55.4,s,24.4,0,e.graniteLight);for(let h of[-24.2,24.2])q(n,22.7,24,5.8,s,12.4,h,e.terracottaCladding);q(n,16.5,.28,42,i,25.3,0,e.roofGardenLawn),q(n,16.5,.28,42,s,24.9,0,e.roofGardenLawn);let r=i+(t?8.2:-8.2);q(n,2.2,.55,24,r,27.6,0,e.graniteLight);for(let h of[-10.5,-3.5,3.5,10.5])q(n,.85,2.4,.85,r,26.3,h,e.graniteWarm);q(n,6.4,2.8,7.2,s,26.1,-14,e.graniteLight),q(n,5.6,1.8,8.5,s,25.6,15,e.structuralSteelDark);for(let h of[12.5,17.5]){let u=new C(new de(1.3,1.3,1.95,14),e.titaniumSilverRoof);u.position.set(s,25.7,h),n.add(u)}q(n,16,19.6,20.5,0,10.2,-2,e.curtainGlassCoated),q(n,16.6,.45,21.2,0,20.2,-2,e.titaniumSilverRoof);for(let h=-11;h<=7;h+=3.6)q(n,16.4,.28,.32,0,20.5,h,e.structuralSteelDark);q(n,14.5,3.6,4.6,0,7.2,18,e.curtainGlassCoated),q(n,14.8,.38,5,0,9.2,18,e.graniteLight);let a=t?1:-1,c=t?31.2:-31.2;q(n,6.2,.62,23,c,8.8,0,e.graniteLight),q(n,4.2,.28,16,c+a*2.8,4.4,0,e.titaniumSilverRoof),q(n,1.2,7.8,17.5,i+a*10.9,4.3,0,e.lobbyWarmGlass);for(let h of[-9.5,-3.2,3.2,9.5])q(n,1.05,8.5,1.05,c+a*2.1,4.5,h,e.graniteWarm),q(n,1.35,.75,1.35,c+a*2.1,.85,h,e.terracottaCladding);for(let h=0;h<4;h++)q(n,1.2,.16*(4-h),18,c+a*(3.2+h*.9),.08*(4-h)+.45,0,e.graniteLight);if(t){q(n,22.6,3.9,23,s,2.4,-14.5,e.shopfrontLit),q(n,3.6,.32,15,s-12.6,4.1,-14.5,e.structuralSteelDark);let h=new C(new he(9.6,1.9),vt("\u7AF9\u82D1\u9910\u5385","\u6559\u5DE5\u98DF\u5802 \xB7 \u665A\u95F4\u5B66\u751F\u98CE\u5473\u9910\u996E","#325a4d","#ffffff","#e9c46a"));h.position.set(s-11.45,4.75,-14.5),h.rotation.y=-Math.PI/2,n.add(h)}let l=new C(new he(10.2,2.2),De(o.shortName,o.englishName.toUpperCase(),"#7a2828","#f6f1e7"));return l.position.set(c+a*3.16,10.2,0),l.rotation.y=t?Math.PI/2:-Math.PI/2,n.add(l),n}function Kf(o){let e=new oe,t=new ct,n=46.5,i=42.2;t.absarc(0,-i,n,Math.PI,2*Math.PI,!1),t.absarc(0,i,n,0,Math.PI,!1),t.closePath();let s=new sn(t,48);s.rotateX(-Math.PI/2);let r=new C(s,o.trackSyntheticRed);r.position.y=.14,r.receiveShadow=!0,e.add(r);let a=new Ze({color:16054008,transparent:!0,opacity:.86,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});for(let m=0;m<=8;m++){let g=36.6+m*1.22,x=[];for(let _=0;_<=24;_++){let y=Math.PI+_/24*Math.PI;x.push(new A(Math.cos(y)*g,.165,-i+Math.sin(y)*g))}for(let _=0;_<=24;_++){let y=_/24*Math.PI;x.push(new A(Math.cos(y)*g,.165,i+Math.sin(y)*g))}x.push(x[0].clone());let M=new Fe().setFromPoints(x);e.add(new nn(M,new Tn({color:15857145})))}let c=new C(new he(9.8,.32),a);c.rotation.x=-Math.PI/2,c.position.set(41.5,.166,38),e.add(c);for(let m=-72;m<=72;m+=12)q(e,.18,2.8,.18,49.5,1.4,m,o.structuralSteelDark);q(e,.08,2.4,144,49.5,1.35,0,o.balconyGlass);let l=new C(new he(68,105),o.footballTurf);l.rotation.x=-Math.PI/2,l.position.y=.19,l.receiveShadow=!0,e.add(l);let h=new C(new kn(9,9.22,36),a);h.rotation.x=-Math.PI/2,h.position.y=.205,e.add(h);let u=new C(new he(64,.22),a);u.rotation.x=-Math.PI/2,u.position.y=.205,e.add(u);for(let m of[-1,1]){let g=new C(new he(64,.22),a);g.rotation.x=-Math.PI/2,g.position.set(0,.205,m*50.5),e.add(g);let x=new C(new he(40.3,.2),a);x.rotation.x=-Math.PI/2,x.position.set(0,.205,m*34),e.add(x)}for(let m of[-1,1]){let g=new C(new he(.22,101),a);g.rotation.x=-Math.PI/2,g.position.set(m*32,.205,0),e.add(g)}let d=new k({color:16317180,roughness:.35});for(let m of[-51.5,51.5])q(e,7.32,.14,.14,0,2.62,m,d),q(e,.14,2.44,.14,-3.66,1.4,m,d),q(e,.14,2.44,.14,3.66,1.4,m,d);for(let m=0;m<7;m++)q(e,2.6,1.35*(m+1),112,-51-m*2.4,.68*(m+1),0,m%2===0?o.graniteLight:o.terracottaCladding);q(e,2.2,4.2,22,-62.5,11.4,0,o.crimsonCorridor),q(e,8.8,9.2,110,-64,4.6,0,o.facadeScience);let f=q(e,22,.45,118,-56,15.2,0,o.titaniumSilverRoof);f.rotation.z=-.15;for(let m=-52;m<=52;m+=13){q(e,.75,16.5,.75,-67.5,8.25,m,o.structuralSteelDark);let g=q(e,14,.18,.18,-61,16.4,m,o.structuralSteelDark);g.rotation.z=-.22}for(let[m,g]of[[-48,-78],[48,-78],[-48,78],[48,78]])q(e,.8,24,.8,m,12,g,o.structuralSteelDark),q(e,4.2,2,.7,m,24.4,g,o.streetLampEmissive);q(e,48,.32,61,-88,.16,217,o.granitePlaza);let p=new k({color:3238016,roughness:.42});for(let[m,g,x,M,_]of[[-81,217,25,50,8],[-102,207,12,24,4]]){let y=new C(new he(x,M),o.swimmingPoolWater);y.rotation.x=-Math.PI/2,y.position.set(m,.35,g),e.add(y);for(let E of[-1,1])q(e,x+.7,.15,.32,m,.37,g+E*(M+.32)/2,o.graniteLight),q(e,.32,.15,M,m+E*(x+.32)/2,.37,g,o.graniteLight);for(let E=0;E<_;E++){let v=m+x*((E+.5)/_-.5);q(e,.11,.012,M-2,v,.36,g,p);for(let S of[-1,1])q(e,.76,.012,.13,v,.36,g+S*(M/2-1),p)}}return q(e,7,4.4,56,-60,2.2,217,o.facadeScience),q(e,8,.32,57,-60,4.54,217,o.graniteLight),e}function Wc(o){let e=new oe;q(e,114,.18,70,0,.09,0,o.sidewalkTile);for(let n=-1;n<=1;n+=2)for(let i=0;i<4;i++){let s=-39+i*26,r=n*17,a=new C(new he(20,30),o.basketballCourt);a.rotation.x=-Math.PI/2,a.position.set(s,.21,r),a.receiveShadow=!0,e.add(a);for(let c of[-13.8,13.8])q(e,.22,3.25,.22,s,1.65,r+c,o.structuralSteelDark),q(e,1.8,1.05,.08,s,3.35,r+c*.93,o.balconyGlass)}let t=new k({color:2444087,roughness:.55});for(let n=-55;n<=55;n+=11)q(e,.14,3.8,.14,n,2,-34.2,t),q(e,.14,3.8,.14,n,2,34.2,t);q(e,110,.1,.1,0,3.85,-34.2,t),q(e,110,.1,.1,0,3.85,34.2,t);for(let n=-52;n<=52;n+=26)for(let i of[-33,0,33])q(e,.28,9.5,.28,n,4.75,i,o.structuralSteelDark),q(e,1.3,.35,.5,n,9.6,i,o.streetLampEmissive);return e}function qn(o,e,t="GUANGZHOU UNIVERSITY"){let n=new oe,i=new k({color:13183530,roughness:.4});q(n,34,.24,15,0,.12,0,e.granitePlaza),q(n,12.4,.55,2,-9.8,.4,0,e.terracottaCladding),q(n,11.8,3.4,1.7,-9.8,2.2,0,e.graniteWarm),q(n,12.6,.42,2.2,-9.8,4.1,0,e.graniteLight),q(n,4.8,3.5,4.2,9.5,1.9,0,e.curtainGlassCoated),q(n,5.2,.9,4.5,9.5,.65,0,e.graniteWarm),q(n,18.5,.48,5.8,6.2,3.9,0,e.titaniumSilverRoof),q(n,18.8,.18,6,6.2,4.18,0,e.structuralSteelDark),q(n,.65,3.8,.65,14.5,1.95,0,e.graniteWarm);for(let a of[-1.8,5.6])q(n,.38,1.18,.38,a,.72,1.4,e.structuralSteelDark),q(n,3.2,.1,.08,a+(a<0?1.7:-1.7),1.02,1.4,i);let s=new C(new he(9.2,1.75),De(o,t,"#7a2426","#f6f1e6"));s.position.set(-9.8,2.3,.9),n.add(s);let r=s.clone();return r.position.z=-.9,r.rotation.y=Math.PI,n.add(r),n}function il(o,e,t){let n=document.createElement("canvas");n.width=128,n.height=128*o.length;let i=n.getContext("2d");i.fillStyle="#302e29",i.font="bold 104px STKaiti, KaiTi, serif",i.textAlign="center",[...o].forEach((a,c)=>i.fillText(a,64,c*128+104));let s=new be(n);return s.colorSpace=ge,new C(new he(e,t),new Ze({map:s,alphaTest:.35,side:et}))}function Xc(o,e,t,n,i){let s=(_,y,E,v,S=!1)=>{let T=Ge.get(_);if(!T)return;let w=new Ut;if(w.position.set(T.meterPos.x,0,T.meterPos.z),w.rotation.y=T.rotationY,w.addLevel(y,0),w.addLevel($f(T,e.graniteWarm),1150),ut(w,_,n),o.add(w),i.push(w),S)for(let R of[-1,1])q(y,4,.24,2.35,3.8*R,6.31,8.75*R,e.graniteLight);E&&v&&t.addBoxCollider(T.meterPos.x,T.meterPos.z,E,v,T.rotationY,S?6.45:T.dimensions.height,S,S?5.8:0)},r=[{id:"library-main",colW:0,colD:0},{id:"motto-tower",colW:9.5,colD:9.5},{id:"gymnasium",plaquePos:[0,11.5,31.8],plaqueBg:"#223242",colW:82,colD:60},{id:"performing-arts",plaquePos:[0,12.2,28.9],plaqueBg:"#263340",colW:66,colD:54},{id:"zhonghuan-overpass",plaquePos:[0,6.2,23.1],plaqueBg:"#1e3a5f",colW:6.4,colD:46,walkDeck:!0},{id:"main-gate",colW:0,colD:0}];for(let _ of r){let y=Ge.get(_.id);if(!y||!y.glbAsset)continue;let E=new oe;if(_.plaquePos){let v=_.id==="motto-tower"?6.8:_.id==="zhonghuan-overpass"?5.8:14.2,S=_.id==="motto-tower"?1.65:_.id==="zhonghuan-overpass"?1.25:2.7,T=_.id==="motto-tower"?"\u535A\u5B66\u7B03\u884C  \u4E0E\u65F6\u4FF1\u8FDB":_.id==="main-gate"?"\u5E7F \u5DDE \u5927 \u5B66":_.id==="zhonghuan-overpass"?"\u4E2D\u73AF\u897F\u8DEF\u5929\u6865":y.name.replace(/（.*）/,""),w=new C(new he(v,S),De(T,y.englishName.toUpperCase(),_.plaqueBg??"#262d36","#f6f1e6"));w.position.set(..._.plaquePos),E.add(w)}if(_.id==="main-gate"){for(let[v,S]of[..."\u5E7F\u5DDE\u5927\u5B66"].entries()){let T=il(S,2.52,2.52);T.material.color.setRGB(4,.62,.78),T.position.set(-3+v*3.55,2.41,5.59),E.add(T)}for(let v=0;v<3;v++){let S=new C(new zn(1,0),e.graniteLight);S.scale.set(3.5,1.27,1.75),S.position.set(-9+v*.52,1.4+v*1.32,5.4),E.add(S)}q(E,25,.58,2.6,0,.57,7.6,e.hedgeFoliage),t.addBoxCollider(y.meterPos.x,y.meterPos.z+5.8,25,6,y.rotationY,5)}if(_.id==="library-main"){let v=il("\u56FE\u4E66\u9986",1.9,7);v.position.set(43,19,77.68),E.add(v);let S=new C(new he(7,1.25),De("\u56FE \u4E66 \u9986","LIBRARY","#587683","#eaf4f6"));S.position.set(0,8.35,20.95),E.add(S);for(let[T,w,R]of[[40,2.6,21],[33.8,4.65,9]]){q(E,R,.38,1.25,0,w+.14,T,e.hedgeFoliage);for(let I=0;I<R*4;I++){let N=new C(new _t(.21,0),e.bougainvilleaFlower);N.position.set(I*.25-R/2,w+.35+.06*Math.sin(I),T+.35*Math.sin(5*I)),E.add(N)}t.addBoxCollider(0,T,R,1.25,0,w+.56)}t.addBoxCollider(0,3,139,26),t.addBoxCollider(0,-24,111,30),t.addBoxCollider(0,-45,71,20),t.addBoxCollider(0,16,45,2);for(let T of[-1,1])t.addBoxCollider(T*46,24,48,17);t.addBoxCollider(58,54,22,43)}if(_.id==="motto-tower")for(let v of[-1,1]){let S=il("\u535A\u5B66\u7B03\u884C \u4E0E\u65F6\u4FF1\u8FDB",1.63,18);S.position.set(v*4.64,17,0),S.rotation.y=v*Math.PI/2,E.add(S)}s(_.id,E,_.colW,_.colD,!!_.walkDeck),Dr(y.glbAsset,e).then(v=>{E.add(v),ut(v,_.id,n)}).catch(v=>{console.warn(`[GZHU Twin] GLB load fallback for ${_.id}:`,v)})}let a=new oe;q(a,45.2,3.8,31,0,1.9,0,e.graniteWarm),q(a,44,17.4,30,0,12.5,0,e.facadeAdmin),q(a,8.2,21.6,30.8,18.2,10.8,0,e.terracottaCladding),q(a,45.4,.72,31.4,0,21.55,0,e.graniteLight),q(a,32,4.4,30.8,-3,18.2,0,e.curtainGlassCoated);for(let _=-17;_<=11;_+=3.5)q(a,.35,4.6,31.2,_,18.2,0,e.titaniumSilverRoof);q(a,14,3.4,2.2,-3,1.8,15.2,e.lobbyWarmGlass),q(a,16,.36,4.2,-3,3.8,16.8,e.titaniumSilverRoof);let c=new C(new he(9.2,1.8),De("\u56FE\u4E66\u9986\u526F\u697C \xB7 \u6821\u53F2\u9986","LIBRARY ANNEX & AUDITORIUM"));c.position.set(-3,5.1,15.6),a.add(c),q(a,9.5,1.9,6.2,8,22.8,-6,e.structuralSteelDark),q(a,26,4.2,5.2,-26,7.6,-12,e.curtainGlassCoated),q(a,26.4,.38,5.6,-26,9.8,-12,e.titaniumSilverRoof),a.scale.set(.74,1,.93),s("library-annex",a,34,28),s("admin-west",Vc(Ge.get("admin-west"),e,!0),76,54),s("admin-east",Vc(Ge.get("admin-east"),e,!1),76,54),s("north-stadium",Kf(e),0,0),t.addBoxCollider(-56,-503,21,115,0,15),t.addBoxCollider(-81,-286,25.5,50.5,0,.5),t.addBoxCollider(-102,-296,12.5,24.5,0,.5),t.addBoxCollider(-60,-286,7,56,0,4.7),s("sports-courts",Wc(e));for(let[_,y,E,v]of[[-133,-133,.59,Math.PI/2],[83,-290,.6,Math.PI/2],[670,351,.96,.04]]){let S=Wc(e);S.position.set(_,0,y),S.rotation.y=v,S.scale.set(E,1,E),o.add(S)}let l=new C(new he(66,104),e.footballTurf);l.rotation.x=-Math.PI/2,l.position.set(776,.16,293),l.receiveShadow=!0,o.add(l),s("west-gate",qn("\u5E7F\u5DDE\u5927\u5B66 \xB7 \u897F\u95E8",e)),s("south1-gate",qn("\u5E7F\u5DDE\u5927\u5B66 \xB7 \u53571\u95E8",e));let h=qn("\u5E7F\u5DDE\u5927\u5B66 \xB7 \u5B664\u95E8",e,"\u7EA2\u68C9\u4E1C\u95E8 \xB7 \u83CA\u82D1");h.scale.setScalar(.7),s("xue4-gate",h);let u=qn("\u5E7F\u5DDE\u5927\u5B66 \xB7 \u65594\u95E8",e,"\u7EA2\u68C9\u897F\u95E8 \xB7 \u4F53\u80B2\u9986 / \u6559\u5B66\u533A");u.scale.setScalar(.64),u.position.set(204,0,-375),u.rotation.y=-.85,o.add(u);let d=qn("\u5E7F\u5DDE\u5927\u5B66 \xB7 \u5B663\u95E8",e,"\u5546\u4E2D\u95E8 \xB7 \u5E7F\u5927\u5546\u4E1A\u4E2D\u5FC3");d.scale.setScalar(.66),d.position.set(164,0,-14),d.rotation.y=-.52,o.add(d);let f=qn("\u5E7F\u5DDE\u5927\u5B66 \xB7 \u5B662\u95E8",e,"\u5DE5\u884C\u95E8 \xB7 \u7AF9\u82D1 / \u6885\u82D1");f.scale.setScalar(.68),f.position.set(408,0,106),f.rotation.y=-.14,o.add(f);let p=qn("\u5E7F\u5DDE\u5927\u5B66 \xB7 \u5B661\u95E8",e,"\u6885\u82D1\u4E1C\u95E8 \xB7 \u6885\u82D1 / \u5E7F\u5927\u516C\u5BD3\u7AD9");p.scale.setScalar(.66),p.position.set(826,0,132),p.rotation.y=1.48,o.add(p);let m=[[[188,39],[279,79]],[[306,89],[392,105]],[[295,145],[390,155]]];for(let[[_,y],[E,v]]of m){let S=Math.max(4,Math.floor(Math.hypot(E-_,v-y)/9)),T=Math.atan2(E-_,v-y),w=Math.hypot(E-_,v-y)/S;for(let R=0;R<=S;R++){let I=R/S,N=_+(E-_)*I,F=y+(v-y)*I;if(q(o,.52,2.15,.52,N,1.08,F,e.graniteWarm),R<S){let U=_+(E-_)*(I+.5/S),Z=y+(v-y)*(I+.5/S),V=q(o,.36,.52,w,U,.26,Z,e.graniteLight);V.rotation.y=T;let K=q(o,.08,1.32,w-.45,U,1.25,Z,e.structuralSteelDark);K.rotation.y=T}}}let g=new oe,x=new k({color:3560046,roughness:.34,metalness:.68});q(g,5.4,.65,45,0,6,0,x),q(g,4.8,.14,44.6,0,6.38,0,e.granitePlaza),q(g,5.8,.18,40,0,9.5,0,e.balconyGlass);for(let _ of[-1,1]){q(g,.14,1.15,44,_*2.5,7,0,e.balconyGlass),q(g,.52,.36,41,_*2.88,6.3,0,e.structuralSteelDark),q(g,.56,.32,40.5,_*2.92,6.6,0,e.bougainvilleaFlower);let y=8;for(let E=0;E<y;E++){let v=E/y,S=(E+1)/y,T=(v-.5)*40,w=(S-.5)*40,R=6.2+3.15*Math.sin(Math.PI*v),I=6.2+3.15*Math.sin(Math.PI*S),N=Math.hypot(w-T,I-R),F=q(g,.28,.32,N+.1,_*2.55,(R+I)*.5,(T+w)*.5,x);F.rotation.x=-Math.atan2(I-R,w-T);let U=(R+I)*.5-6.1;q(g,.14,U,.14,_*2.55,6.1+U*.5,(T+w)*.5,x)}}for(let _ of[-18.5,18.5])q(g,1.05,5.9,1.05,-1.9,2.95,_,e.graniteWarm),q(g,1.05,5.9,1.05,1.9,2.95,_,e.graniteWarm);for(let _=0;_<10;_++){let y=(_+1)*.58;q(g,2.6,y,1.35,-4.2,y*.5,-20+_*1.2,e.graniteLight),q(g,2.6,y,1.35,4.2,y*.5,20-_*1.2,e.graniteLight)}let M=new C(new he(5.6,1.2),De("\u5B662\u95E8\u8FC7\u8857\u5929\u6865","EAST MIDDLE RING OVERPASS","#25425e","#f8fafc"));M.position.set(0,6.05,22.6),g.add(M),s("east-zhonghuan-overpass",g,6,45,!0)}function bs(o,e,t){let n=document.createElement("canvas");n.width=o,n.height=e,t(n.getContext("2d"));let i=new be(n);return i.wrapS=i.wrapT=Ie,i.colorSpace=ge,i.anisotropy=4,i}function Jf(o){let e=bs(1024,512,t=>{let n=t.createLinearGradient(0,0,1024,512);n.addColorStop(0,"#83132a"),n.addColorStop(.66,"#c63633"),n.addColorStop(1,"#941c24"),t.fillStyle=n,t.fillRect(0,0,1024,512);for(let i=0;i<3;i++)t.fillStyle=["#ee6755","#ba2527","#901827"][i],t.beginPath(),t.moveTo(0,380+i*30),t.bezierCurveTo(410,480+i*42,674,112+i*34,1024,222+i*55),t.lineTo(1024,512),t.lineTo(0,512),t.fill();t.fillStyle="#ffe4af",t.fillRect(66,80,84,6),t.font='bold 52px "Songti SC",serif',t.fillText(o,62,174),t.font='25px "PingFang SC",sans-serif',t.fillText("\u5E7F \u5DDE \u5927 \u5B66    /    \u6587 \u5316 \u957F \u5ECA",65,237);for(let i=740;i<1010;i+=13)for(let s=14;s<180;s+=13)s<i-740&&t.fillRect(i,s,2,2)});return new k({map:e,roughness:.54,emissiveMap:e,emissive:8750469})}function Yc(o,e,t){let n=new oe;n.name="culture-gallery";let i=new k({color:14868696,roughness:.76,side:et}),s=new k({color:5330266,roughness:.36,metalness:.52,side:et}),r=bs(128,512,w=>{let R=w.createLinearGradient(0,0,128,0);R.addColorStop(0,"#a11d28"),R.addColorStop(.5,"#c82e36"),R.addColorStop(1,"#a52329"),w.fillStyle=R,w.fillRect(0,0,128,512),w.fillStyle="#f8deb0",w.textAlign="center",w.font='bold 30px "Songti SC",serif',Array.from("\u6587\u5316\u957F\u5ECA").forEach((I,N)=>w.fillText(I,64,99+38*N)),w.fillRect(48,255,32,2);for(let I=0;I<19;I++)for(let N=0;N<31;N++){let F=368+5*I+15*Math.sin(N*.19+I*.06);w.fillRect(4*N,F,2,2)}}),a=new k({color:11807281,roughness:.52}),c=new k({map:r,emissiveMap:r,emissive:8947848,roughness:.54}),l=new k({color:8475706,roughness:.68}),h=new k({color:14605525,roughness:.86,side:et,emissive:4539978}),u=["\u535A\u5B66\u7B03\u884C\u3000\u4E0E\u65F6\u4FF1\u8FDB","\u79D1\u5B66\u5BB6\u7CBE\u795E","\u52B3\u6A21\u7CBE\u795E","\u957F\u5F81\u7CBE\u795E"].map(Jf),d=De("\u515A\u5EFA\u7EA2\u8272\u6587\u5316\u957F\u5ECA","\u5E7F \u5DDE \u5927 \u5B66","#981b2b","#ffe4bb"),f=new k({color:16773579,emissive:16767649,emissiveIntensity:1.4}),p=bs(512,512,w=>{w.fillStyle="#948b82",w.fillRect(0,0,512,512);for(let R=0;R<8;R++)for(let I=0;I<8;I++){let N=205+(R*11+I*5)%12;w.fillStyle="rgb("+N+","+(N-4)+","+(N-13)+")",w.fillRect(64*R+1,64*I+1,62.8,62.8)}}),m=new k({map:p,roughness:.72,side:et}),g=bs(256,256,w=>{let R=w.createLinearGradient(0,0,0,256);R.addColorStop(0,"#b72948"),R.addColorStop(.38,"#e8586a"),R.addColorStop(1,"#ce3755"),w.fillStyle=R,w.fillRect(0,0,256,256),w.fillStyle="#71373f",w.fillRect(0,0,6,256),w.fillRect(0,0,256,6),w.fillStyle="#f69b9d",w.fillRect(6,6,2,250)}),x=new k({map:g,roughness:.34,side:et,emissiveMap:g,emissive:10389648}),M=bs(128,64,w=>{w.fillStyle="#646970";for(let R=0;R<8;R++)w.fillRect(R*16,0,3,64);w.fillRect(0,53,128,3)}),_=new k({map:M,alphaTest:.45,side:et}),y=new ne;function E(w,R,I,N,F,U,Z,V){let K=new C(y,V);return K.position.set(w,R,I),K.scale.set(N,F,U),K.rotation.y=Z,n.add(K),K}let v=(w,R=0)=>Yn(w/nt,R),S=w=>8.39+.58*Math.cos(w*Math.PI);function T(w,R,I,N,F,U=1,Z=1,V=!1){let K=nt*(V?10:2),se=[],Q=[],ae=[];for(let fe=0;fe<=K;fe++){let $=fe*nt/K;for(let[pe,L,D]of[[w,I,0],[R,N,U]]){let[W,ee]=v($,pe);se.push(W,L+(V?S($):0),ee),Q.push(D,$*Z)}if(fe===0)continue;let[ue,ye]=v($-.5*nt/K);if(V&&ue<-235&&ye>2&&ye<74)continue;let Se=2*fe-2;ae.push(Se,Se+1,Se+2,Se+1,Se+3,Se+2)}let re=new Fe;re.setAttribute("position",new ve(se,3)),re.setAttribute("uv",new ve(Q,2)),re.setIndex(ae),re.computeVertexNormals(),n.add(new C(re,F))}for(let w of[Xn,He]){T(-je,je,w,w,m,1.5,ws/nt/4.8);for(let R of[-1,1])T(R*je,R*je,w,w-(w===Xn?.55:.46),i),T(R*(je-.38),R*(je-.27),w+.012,w+.012,s)}T(je,-je,He-.46,He-.46,h),T(-3.16,3.16,0,0,x,5,4,!0);for(let w of[-1,1]){let R=w*(je-.19);T(R,R,He+.06,He+1.06,_,1,5),T(R,R,He+1.06,He+1.15,s),T(R-.055,R+.055,He+1.15,He+1.15,s),T(w*3.16,w*3.16,-.095,.02,s,1,1,!0)}for(let w=0;w<=nt;w++){let[R,I]=v(w),[N,F]=v(w,-1),U=Math.atan2(F-I,R-N),Z=R<-235&&I>1&&I<75,V=Math.abs(I-38)<8||Math.abs(I-164)<9||Math.abs(I+110)<8||Math.abs(I+160)<9||Math.abs(R+178)<9||Xr(R,I);Z||E(R,S(w)+.11,I,8.15,.26,.33,U,i),E(R,He-.57,I,7.24,.24,.4,U,i),E(R,He-.716,I,1.42,.06,.18,U,f);for(let K of[-1,1]){let[se,Q]=v(w,3.25*K);if(Z||E(se,(He+S(w))/2,Q,.34,S(w)-He,.37,U,i),!V){E(se,He/2,Q,.54,He,.54,U,i),E(se,2.4,Q,.59,2.97,.59,U,c);for(let ae of[.88,3.905])E(se,ae,Q,.605,.05,.605,U,s);e.addBoxCollider(se,Q,.6,.6,U,He-.3)}}if(!(V||Z||w===nt)){if(w%23===0||Math.abs(I+55)<3.25){E(R,3.83,I,4.16,.68,.34,U,a);for(let K of[-1,1]){let se=new C(new he(4.1,.67),d);se.position.set(R+.178*K*Math.sin(U),3.83,I+.178*K*Math.cos(U)),se.rotation.y=U+(K===1?0:Math.PI),n.add(se)}}if(w%5===0){let K=w%2===0?1:-1,[se,Q]=v(w+.5,K*3.05),[ae,re]=v(w+.5),fe=Math.atan2(ae-se,re-Q);for(let $ of[-.18,0,.18])E(se+Math.sin(fe)*$,Xn+.43,Q+Math.cos(fe)*$,2.45,.09,.16,fe,l);for(let $ of[-.95,.95])E(se+Math.cos(fe)*$,Xn+.2,Q-Math.sin(fe)*$,.12,.42,.5,fe,s);e.addBoxCollider(se,Q,2.45,.56,fe,Xn+.45)}else if(w%3===1){let K=w%2===0?1:-1,[se,Q]=v(w+.5,K*3.22),[ae,re]=v(w+.5),fe=Math.atan2(ae-se,re-Q);E(se,2.28,Q,4.82,2.93,.18,fe,i),e.addBoxCollider(se,Q,4.82,.2,fe,4);for(let $ of[-1,1]){let ue=new C(new he(4.69,2.34),u[w%u.length]);ue.position.set(se+.1*Math.sin(fe)*$,2.32,Q+.1*Math.cos(fe)*$),ue.rotation.y=fe+($===1?0:Math.PI),n.add(ue)}}}}for(let w=0;w<nt;w++){let[R,I]=v(w+.5);if(Xr(R,I))for(let N of[-1,1]){let[F,U]=v(w,N*3.46),[Z,V]=v(w+1,N*3.46),K=Math.atan2(Z-F,V-U),se=Math.hypot(Z-F,V-U);for(let[Q,ae]of[[F,U],[Z,V]])E(Q,.92,ae,.11,1.15,.11,K,s);for(let Q of[.6,1,1.45])E((F+Z)/2,Q,(U+V)/2,.09,.09,se,K,s);e.addBoxCollider((F+Z)/2,(U+V)/2,.12,se,K,1.6)}}for(let[w,R]of Si){E(w,He-.23,R,.08,.46,je*2,0,i);for(let F of[-1,1]){let U=R+F*3.04;E(w,He+.56,U,.09,1.12,.1,0,s);for(let Z of[.45,1.05])E(w,He+Z,U,.09,.085,.96,0,s)}let I=26,N=zt/I;for(let F=0;F<I;F++){let U=Br(F*N);E(w+(F+.5)*N,U/2,R,5.4,U,N,0,i),E(w+(F+.98)*N,U,R,.034,.02,5.38,0,s)}for(let F of[-1,1]){let U=R+F*2.62;for(let V=0;V<=I;V+=2)E(w+V*N,Br(V*N)+.46,U,.06,1.04,.06,0,s);let Z=E(w+zt/2,(He+.12)/2+.98,U,Math.hypot(zt,He-.12),.08,.09,0,s);Z.rotation.z=-Math.atan2(He-.12,zt)}}ut(n,"culture-gallery",t),o.add(n)}function H(o,e,t,n,i,s,r,a){let c=new C(new ne(e,t,n),a);return c.position.set(i,s,r),c.castShadow=!0,c.receiveShadow=!0,o.add(c),c}function hn(o,e,t,n,i){H(o,5.8,2.7,6.2,t-8,e+1.35,n,i.graniteLight),H(o,6.2,.28,6.6,t-8,e+2.82,n,i.graniteWarm),H(o,1.2,2,.2,t-8,e+1,n+3.15,i.structuralSteelDark),H(o,11.5,1.65,4.4,t+7,e+.85,n,i.structuralSteelDark);for(let s=-4.2;s<=4.2;s+=2.8)H(o,2.1,1.45,1.15,t+7+s,e+.8,n-.8,i.titaniumSilverRoof),H(o,2.1,1.45,1.15,t+7+s,e+.8,n+.8,i.titaniumSilverRoof)}function Qf(o,e,t){let n=new oe,i=e.dimensions.length,s=e.dimensions.width,r=e.dimensions.height;if(H(n,i+2.2,.16,s+2.2,0,.08,0,t.granitePlaza),H(n,i+.8,.48,s+.8,0,.32,0,t.graniteWarm),o==="wenyi"){H(n,i+.4,3.8,14.5+.4,0,2,s*.5-14.5*.5,t.graniteWarm),H(n,i,r-3.8,14.5,0,3.8+(r-3.8)*.5,s*.5-14.5*.5,t.facadeHumanities),H(n,i,r,14.5,0,r*.5,-s*.5+14.5*.5,t.facadeHumanities),H(n,15,r,s-14.5*2,-i*.5+7.5,r*.5,0,t.facadeHumanities),H(n,15,r,s-14.5*2,i*.5-7.5,r*.5,0,t.facadeHumanities),H(n,i+.6,.45,14.5+.6,0,r+.22,s*.5-14.5*.5,t.roofWaterproofConcrete),H(n,i+.6,.45,14.5+.6,0,r+.22,-s*.5+14.5*.5,t.roofWaterproofConcrete),H(n,15.4,.45,s-14.5*2,-i*.5+7.5,r+.22,0,t.roofWaterproofConcrete),H(n,15.4,.45,s-14.5*2,i*.5-7.5,r+.22,0,t.roofWaterproofConcrete);for(let l=4.6;l<r-1;l+=3.9)H(n,i-30,1.05,.25,0,l,s*.5-14.5-.6,t.graniteLight),H(n,i-30,1.05,.25,0,l,-s*.5+14.5+.6,t.graniteLight);H(n,24,.35,10,0,.26,0,t.graniteWarm),H(n,22,.45,8,0,.32,0,t.hedgeFoliage),H(n,18.5,r+1,3.4,0,(r+1)*.5,s*.5+.6,t.terracottaCladding),H(n,14,r-1.6,3.8,0,r*.5+.5,s*.5+.7,t.curtainGlassCoated),H(n,16,.42,4.4,0,4.4,s*.5+3.4,t.titaniumSilverRoof),hn(n,r+.45,18,-s*.5+7.5,t)}else if(o==="wenjun-west"){H(n,i,r-3.6,16,0,3.6+(r-3.6)*.5,-s*.5+8,t.facadeHumanities),H(n,i+.8,.45,16.8,0,r+.22,-s*.5+8,t.roofWaterproofConcrete);for(let c=-i*.44;c<=i*.32;c+=6.5)H(n,.85,3.6,.85,c,1.8,-s*.5+14.5,t.graniteWarm),H(n,.85,3.6,.85,c,1.8,-s*.5+1.5,t.graniteWarm);H(n,18,r,s-16,-i*.5+9,r*.5,8,t.facadeHumanities),H(n,18.6,.45,s-15.4,-i*.5+9,r+.22,8,t.roofWaterproofConcrete),H(n,12.5,r+1.5,17.2,i*.5-6,(r+1.5)*.5,-s*.5+8,t.terracottaCladding),H(n,12.5,r+1.2,8,-i*.5+9,(r+1.2)*.5,s*.5-3,t.terracottaCladding),hn(n,r+.45,-8,-s*.5+8,t)}else{let l=s*.5-7.5,h=-s*.5+15*.5,u=o==="wenjun-east";for(let d=-i*.42;d<=i*.42;d+=6.8)H(n,.88,3.8,.88,d,1.9,l+5.8,t.graniteWarm),H(n,.88,3.8,.88,d,1.9,l-5.8,t.graniteWarm),H(n,.88,3.8,.88,d,1.9,h+5.8,t.graniteWarm),H(n,.88,3.8,.88,d,1.9,h-5.8,t.graniteWarm);H(n,11,3.5,8.5,-14,1.85,l,t.lobbyWarmGlass),H(n,4.6,2.1,.35,14,1.45,l+3.2,vt("\u6559\u52A1\u4E0E\u8003\u573A\u516C\u544A\u680F","\u56DB\u516D\u7EA7 \xB7 \u8003\u7814\u8003\u573A\u6307\u5F15 \xB7 \u667A\u6167\u8BFE\u5BA4\u6392\u8BFE\u8868","#1e3a5f","#ffffff","#e63946")),H(n,i-26,.3,8.2,0,.22,0,t.graniteWarm),H(n,i-28,.42,6.6,0,.28,0,t.hedgeFoliage),H(n,i,r-3.8,15,0,3.8+(r-3.8)*.5,l,t.facadeHumanities),H(n,i,r-3.8,15,0,3.8+(r-3.8)*.5,h,t.facadeHumanities);for(let d=4.5;d<r-.5;d+=4.1)H(n,i-14,.26,2.1,0,d-.6,l-15*.5-1,t.graniteLight),H(n,i-14,1.02,.22,0,d,l-15*.5-1.95,t.graniteWarm),H(n,i-14,.26,2.1,0,d-.6,h+15*.5+1,t.graniteLight),H(n,i-14,1.02,.22,0,d,h+15*.5+1.95,t.graniteWarm),H(n,i-14,.3,1.25,0,d+2.6,l+15*.5+.55,u?t.titaniumSilverRoof:t.graniteLight),H(n,i-14,.3,1.15,0,d+2.6,h-15*.5-.5,u?t.titaniumSilverRoof:t.graniteLight);for(let d of[-1,1]){let f=d*(i*.5-3.6);H(n,7.2,r+1.4,s+.6,f,(r+1.4)*.5,0,u?t.graniteWarm:t.terracottaCladding),H(n,7.6,.45,s+1,f,r+1.55,0,t.roofWaterproofConcrete),H(n,2.6,r-2.4,s+1,f,r*.5+.8,0,t.curtainGlassCoated)}H(n,13.5,r+.9,2.2,0,(r+.9)*.5,s*.5+.5,t.terracottaCladding),H(n,10.5,r-3.8,s-30+2.4,0,3.8+(r-3.8)*.5,0,t.curtainGlassCoated),H(n,14.5,.38,4.2,0,4.1,s*.5+2.6,t.titaniumSilverRoof),o==="wenxin"&&(H(n,25,11.8,12.5,0,5.9,-s*.5-5.8,t.graniteWarm),H(n,21,7.6,13,0,6.3,-s*.5-5.8,t.curtainGlassCoated),H(n,26.2,.55,13.4,0,12,-s*.5-5.8,t.roofWaterproofConcrete)),H(n,i+1.2,.52,16.2,0,r+.26,l,t.roofWaterproofConcrete),H(n,i+1.2,.52,16.2,0,r+.26,h,t.roofWaterproofConcrete),o==="wenqing"&&H(n,i*.46,.24,9.6,-8,r+.62,h,t.roofGardenLawn),hn(n,r+.52,16,l,t)}let a=new C(new he(9.2,2),De(e.shortName,e.englishName.toUpperCase(),"#7a2828","#f6f1e6"));return a.position.set(0,r-1.4,s*.5+1.72),n.add(a),n}function ep(o,e,t){let n=new oe,i=e.dimensions.length,s=e.dimensions.width,r=e.dimensions.height;if(H(n,i+8,.34,s+8,0,.17,0,t.plazaInlayGranite),o==="innovation-bldg"){let c=new k({color:15656407,roughness:.74}),l=new k({color:5598326,roughness:.24,metalness:.23});for(let h of[-1,1]){let u=h*(s/2-7);H(n,i,r-9.5,14,0,(r+9.5)/2,u,t.facadeScience);for(let[d,f]of[[-13,44],[27,16]])H(n,f,9.5,14,d,4.75,u,t.facadeScience);H(n,i+.6,.48,14.7,0,r,h*(s/2-7),c);for(let d=-30;d<=30;d+=7.5)Math.abs(d-14)>5&&H(n,.65,5.8,.65,d,2.9,h*(s/2-15),c);for(let d=-10;d<=10;d++){let f=d*2.05,p=h*(i/2-2.1+.004*f*f),m=H(n,12,r-5.8,2.1,p-h*6,(r+5.8)/2,f,l);m.rotation.y=-h*.008*f;let g=H(n,1.6,r-5.35,.33,p+h*.55,(r+5.8)/2,f-1,c);g.rotation.y=h*.34;for(let x=0;x<8;x++)H(n,.8,.59,2.15,p,(r-5.8)*x/7+5.8,f,c)}for(let d of[-1,1])H(n,12,5.8,13,h*(i/2-8),2.9,d*15,c),H(n,.9,5.8,.9,h*(i/2-2),2.9,d*7,c);hn(n,r+.2,0,h*(s/2-7),t)}}else{H(n,i,4.4,s,0,2.2,0,t.graniteWarm),H(n,i,r*.72-4.4,s,0,4.4+(r*.72-4.4)*.5,0,t.facadeModern2024),H(n,i*.78,r*.28,s*.76,0,r*.86,-2,t.facadeModern2024);for(let c=-i*.44;c<=i*.44;c+=5.6)Math.abs(c)<12||H(n,.52,r*.72-4.2,1.2,c,4.2+(r*.72-4.2)*.5,s*.5+.5,t.terracottaCladding);H(n,22,r+.5,s+1.4,0,(r+.5)*.5,0,t.curtainGlassCoated),H(n,24,.52,6.4,0,4.8,s*.5+3.6,t.titaniumSilverRoof),H(n,i+1.8,.85,s+1.8,0,r*.72+.4,0,t.titaniumSilverRoof),H(n,i*.82,.85,s*.8,0,r+.4,-2,t.titaniumSilverRoof),H(n,i*.84,.28,5.5,0,r*.72+.9,s*.5-3.5,t.roofGardenLawn),hn(n,r+.82,12,-4,t)}let a=new C(new he(11.2,2.3),De(e.shortName,e.englishName.toUpperCase(),"#223242","#f8fafc"));return a.position.set(0,6.8,s*.5+1.5),o==="innovation-bldg"&&(a.rotation.y=Math.PI/2,a.scale.setScalar(.38),a.position.set(i/2,6.8,0)),n.add(a),n}function qc(o,e,t){let n=new oe,i=e.dimensions.length,s=e.dimensions.width,r=e.dimensions.height;H(n,i+2.2,.16,s+2.2,0,.08,0,t.granitePlaza);let a=s*.5-8,c=-s*.5+8;for(let h=-i*.44;h<=i*.44;h+=6.6)H(n,.88,3.8,.88,h,1.9,a+6.5,t.graniteWarm),H(n,.88,3.8,.88,h,1.9,a-6.5,t.graniteWarm),H(n,.88,3.8,.88,h,1.9,c+6.5,t.graniteWarm),H(n,.88,3.8,.88,h,1.9,c-6.5,t.graniteWarm);H(n,18,3.6,12,-6,1.9,a,t.lobbyWarmGlass),H(n,i,r-3.8,16,0,3.8+(r-3.8)*.5,a,t.facadeScience),H(n,i,r-3.8,16,0,3.8+(r-3.8)*.5,c,t.facadeScience);for(let h=-i*.42;h<=i*.42;h+=7.5)H(n,.36,r-4,.95,h,3.8+(r-4)*.5,a+8.35,t.structuralSteelDark),H(n,.36,r-4,.95,h,3.8+(r-4)*.5,c-8.35,t.structuralSteelDark);for(let h of[-1,1]){let u=h*(i*.5-3.5);H(n,7,r+1.2,s+.4,u,(r+1.2)*.5,0,t.graniteWarm),H(n,7.3,.36,s+.7,u,r+1.35,0,t.roofWaterproofConcrete),H(n,2.8,r-2.5,s+.8,u,r*.5+.8,0,t.curtainGlassCoated)}if(H(n,14,r-3.6,s-32,-12,(r-3.6)*.5+3.6,0,t.curtainGlassCoated),H(n,13,r,s-32,22,r*.5,0,t.facadeScience),H(n,i-22,.36,7.2,4,.25,0,t.hedgeFoliage),H(n,i+1.4,.58,17.2,0,r+.29,a,t.roofWaterproofConcrete),H(n,i+1.4,.58,17.2,0,r+.29,c,t.roofWaterproofConcrete),o){let h=new k({color:5602720,roughness:.77});for(let x of[-1,1]){for(let M=1;M<=6;M++)H(n,i-12,.76,1.02,0,M*r/6,x*s/2,h);for(let M=-4;M<=4;M++)H(n,.8,r-4,1.16,M*8.2,r/2+2,x*s/2,h)}let u=-i*.32,d=a;H(n,16.4,.55,15.2,u,r+.88,d,t.graniteWarm),H(n,16.2,1.05,.16,u,r+1.66,d+7.5,t.balconyGlass),H(n,16.2,1.05,.16,u,r+1.66,d-7.5,t.balconyGlass);let f=new C(new de(5.6,5.8,4.8,28),t.graniteLight);f.position.set(u,r+3.4,d),f.castShadow=!0,n.add(f);let p=new C(new de(5.95,5.95,.42,28),t.structuralSteelDark);p.position.set(u,r+5.75,d),n.add(p);let m=new C(new Mt(5.72,32,18,0,Math.PI*2,0,Math.PI*.52),t.titaniumSilverRoof);m.position.set(u,r+5.7,d),m.castShadow=!0,n.add(m);let g=H(n,1.45,4.8,6.3,u,r+8.2,d+2.2,t.structuralSteelDark);g.rotation.x=-.55,hn(n,r+.58,18,c,t)}else{for(let h=-26;h<=2;h+=7){let u=H(n,5.2,.14,3.2,h,r+.92,c,t.curtainGlassCoated);u.rotation.x=.26}hn(n,r+.58,18,a,t)}let l=new C(new he(9.6,2),De(e.shortName,e.englishName.toUpperCase(),"#1f364d","#f8fafc"));return l.position.set(i*.5+.42,r-1.8,a),l.rotation.y=Math.PI/2,n.add(l),n}function Zc(o,e,t,n,i){let s=(x,M)=>{let _=Ge.get(x);if(!_)return;let y=new Ut;y.position.set(_.meterPos.x,0,_.meterPos.z),y.rotation.y=_.rotationY,y.addLevel(M,0);let E=new oe;if(H(E,_.dimensions.length*.94,_.dimensions.height*.92,_.dimensions.width*.9,0,_.dimensions.height*.46,0,e.graniteLight),y.addLevel(E,1100),ut(y,x,n),o.add(y),i.push(y),x==="innovation-bldg"){let{x:v,z:S}=_.meterPos;for(let T of[-1,1]){t.addBoxCollider(v-13,S+T*28,44,14),t.addBoxCollider(v+27,S+T*28,16,14);for(let w of[-1,1])t.addBoxCollider(v+w*27,S+T*15,14,14)}return}t.addBoxCollider(_.meterPos.x,_.meterPos.z,_.dimensions.length*.92,_.dimensions.width*.88,_.rotationY,_.dimensions.height)};for(let x of["wenqing","wenxin","wenjun-west","wenjun-east","wenyi"])s(x,Qf(x,Ge.get(x),e));Yc(o,t,n);let r=[[[239,285],[274,285]],[[290,258],[277,212]],[[286,198],[313,197]]];for(let[[x,M],[_,y]]of r){let E=_-x,v=y-M,S=Math.hypot(E,v),T=Math.atan2(E,v),w=new oe;w.position.set((x+_)*.5,0,(M+y)*.5),w.rotation.y=T;let R=e.graniteLight,I=e.graniteWarm;H(w,4.8,.16,S,0,.08,0,e.brickWalkway),H(w,4.4,.42,S,0,4.3,0,R),H(w,5.2,.24,S+.6,0,4.65,0,e.terracottaCladding);let N=Math.max(2,Math.floor(S/8));for(let F=0;F<=N;F++){let U=-S*.46+F/N*S*.92;H(w,.42,4.2,.42,-1.85,2.1,U,I),H(w,.42,4.2,.42,1.85,2.1,U,I)}o.add(w)}let a=new oe;H(a,75.5,.16,46,0,.08,0,e.granitePlaza),H(a,74.6,3.8,44.6,0,1.9,0,e.graniteWarm),H(a,74,16.7,44,0,12.15,0,e.facadeHumanities),H(a,74.4,.45,44.4,0,20.65,0,e.roofWaterproofConcrete),H(a,18,18.5,45.2,0,9.5,0,e.curtainGlassCoated),H(a,20,.45,5.2,0,4.4,24.5,e.titaniumSilverRoof);for(let x=-28;x<=28;x+=14){let M=H(a,11,3.2,18,x,21.8,-6,e.titaniumSilverRoof);M.rotation.z=.24,H(a,.4,2.8,17.6,x+5.3,21.7,-6,e.curtainGlassCoated)}for(let x=-32;x<=32;x+=3.2)Math.abs(x)<9||H(a,.38,16.5,.95,x,12.1,22.4,e.terracottaCladding);let c=new C(new he(10.2,2),De("\u97F3\u821E\u4E0E\u7F8E\u672F\u827A\u672F\u697C","MUSIC, DANCE & FINE ARTS","#7a2828","#f6f1e6"));c.position.set(0,5.8,22.75),a.add(c),s("arts-music",a);for(let x of["wenyuan","wenji","innovation-bldg"])s(x,ep(x,Ge.get(x),e));s("science-south",qc(!1,Ge.get("science-south"),e)),s("science-north",qc(!0,Ge.get("science-north"),e));let l=new oe;H(l,90,.16,53,0,.08,0,e.granitePlaza),H(l,88,3.8,17.4,0,1.9,-17,e.graniteWarm),H(l,88,24.4,17,0,16,-17,e.facadeScience),H(l,88,3.8,17.4,0,1.9,17,e.graniteWarm),H(l,88,24.4,17,0,16,17,e.facadeScience),H(l,18,28.2,18,-35,14.1,0,e.facadeScience),H(l,89.2,.58,18,0,28.48,-17,e.roofWaterproofConcrete),H(l,89.2,.58,18,0,28.48,17,e.roofWaterproofConcrete),H(l,18.4,.58,18.4,-35,28.48,0,e.roofWaterproofConcrete),H(l,26,5.2,18.2,12,25.8,-17,e.curtainGlassCoated),H(l,16,.45,5.2,8,4.3,27.5,e.titaniumSilverRoof);for(let x=-30;x<=30;x+=12)H(l,1.15,25.5,.95,x,16.2,25.8,e.titaniumSilverRoof),H(l,3.4,2.3,2.6,x,29.8,19.5,e.titaniumSilverRoof),H(l,2.2,1.8,2,x,29.5,-17,e.structuralSteelDark);let h=new C(new he(10.5,2.1),De("\u7406\u5B66\u5B9E\u9A8C\u697C \xB7 \u5EFA\u7B51\u89C4\u5212\u9986","SCIENCE EXPERIMENT & ARCHITECTURE","#1f364d","#f8fafc"));h.position.set(8,5.8,25.7),l.add(h),s("science-lab",l);let u=new oe;H(u,94,.16,57,0,.08,0,e.granitePlaza);for(let x of[-17,17])H(u,92.4,3.8,20.4,0,1.9,x,e.graniteWarm),H(u,92,20.4,20,0,14,x,e.facadeScience),H(u,93.2,.58,21,0,24.48,x,e.roofWaterproofConcrete),H(u,8.2,25.2,21,-42,12.6,x,e.structuralSteelDark),H(u,8.2,25.2,21,42,12.6,x,e.graniteWarm);H(u,18,9.2,14.5,0,13.8,0,e.curtainGlassCoated),H(u,18.6,.45,15,0,18.6,0,e.titaniumSilverRoof),hn(u,24.8,-12,17,e);let d=new C(new de(.14,.38,11.5,8),e.structuralSteelDark);d.position.set(32,30.5,-17),u.add(d);let f=new C(new de(1.4,.3,.8,14),e.titaniumSilverRoof);f.rotation.z=.9,f.position.set(32.6,28.4,-17),u.add(f);let p=new C(new he(11,2.1),De("\u7535\u5B50\u4FE1\u606F\u697C \xB7 \u8BA1\u7B97\u673A\u697C","ELECTRONIC INFO & COMPUTER SCIENCE","#1f364d","#f8fafc"));p.position.set(0,5.6,27.4),u.add(p),s("electronic-info",u);let m=new oe;H(m,108,.16,68,2,.08,-4,e.granitePlaza),H(m,82,3.8,18.4,-12,1.9,-22,e.graniteWarm),H(m,82,20.2,18,-12,13.9,-22,e.facadeScience),H(m,83,.58,18.8,-12,24.28,-22,e.roofWaterproofConcrete),H(m,82,3.8,18.4,-12,1.9,4,e.graniteWarm),H(m,82,20.2,18,-12,13.9,4,e.facadeScience),H(m,83,.58,18.8,-12,24.28,4,e.roofWaterproofConcrete),H(m,38,16.8,52,36,8.4,4,e.rawConcrete),H(m,39.2,.85,53.2,36,17.15,4,e.roofWaterproofConcrete),H(m,38.8,3.6,46,36,13.8,4,e.curtainGlassCoated);for(let x=-18;x<=26;x+=8.8)H(m,39.2,16.6,.95,36,8.3,x,e.graniteWarm);H(m,12.5,7.6,.65,36,3.9,30.2,e.structuralSteelDark),H(m,14.5,.45,4.2,36,8.2,32,e.titaniumSilverRoof);let g=new C(new he(12.2,2.2),De("\u5DE5\u7A0B\u6297\u9707\u7814\u7A76\u4E2D\u5FC3","EARTHQUAKE ENGINEERING RESEARCH CENTER","#7a2426","#f8fafc"));g.position.set(36,10.2,30.35),m.add(g),hn(m,24.6,-18,4,e),s("engineering-complex",m)}function P(o,e,t,n,i,s,r,a){let c=new C(new ne(e,t,n),a);return c.position.set(i,s,r),c.castShadow=!0,c.receiveShadow=!0,o.add(c),c}var qr=null,Zr=null,sl=null,rl=null,Rs=null,cl=null,jc=null;function $c(){if(qr)return qr;let o=512,e=document.createElement("canvas"),t=document.createElement("canvas"),n=document.createElement("canvas");e.width=t.width=n.width=o,e.height=t.height=n.height=o;let i=e.getContext("2d"),s=t.getContext("2d"),r=n.getContext("2d");i.fillStyle="#d3d7d5",i.fillRect(0,0,o,o),s.fillStyle="rgb(128,128,255)",s.fillRect(0,0,o,o),r.fillStyle="#b4b4b4",r.fillRect(0,0,o,o);let a=64,c=24,l=o/a,h=o/c;for(let d=0;d<c;d++)for(let f=0;f<a;f++){let p=(f*31+d*47)%15-7;i.fillStyle=p>=0?`rgba(255,255,255,${p*.006})`:`rgba(30,38,40,${-p*.007})`,i.fillRect(f*l,d*h,l,h)}for(let d=0;d<4e3;d++){let f=Math.random()*.04;i.fillStyle=Math.random()>.5?`rgba(255,255,255,${f})`:`rgba(28,34,36,${f})`,i.fillRect(Math.random()*o,Math.random()*o,2,3)}i.strokeStyle="rgba(72, 78, 76, 0.34)",i.lineWidth=1.1,s.strokeStyle="rgb(104, 104, 240)",s.lineWidth=1.3;for(let d=0;d<=a;d++){let f=d*l;for(let p of[i,s])p.beginPath(),p.moveTo(f,0),p.lineTo(f,o),p.stroke()}for(let d=0;d<=c;d++){let f=d*h;for(let p of[i,s])p.beginPath(),p.moveTo(0,f),p.lineTo(o,f),p.stroke()}let u=(d,f)=>{let p=new be(d);return p.wrapS=p.wrapT=Ie,p.repeat.set(6,2),p.anisotropy=8,f&&(p.colorSpace=ge),p};return qr=new k({map:u(e,!0),normalMap:u(t,!1),normalScale:new G(.38,.38),roughnessMap:u(n,!1),roughness:.68,metalness:.05}),qr}function tp(){if(Zr)return Zr;let o=512,e=256,t=document.createElement("canvas"),n=document.createElement("canvas");t.width=n.width=o,t.height=n.height=e;let i=t.getContext("2d"),s=n.getContext("2d");i.fillStyle="#c2c7c5",i.fillRect(0,0,o,e),s.fillStyle="#000000",s.fillRect(0,0,o,e),i.strokeStyle="rgba(70,76,74,0.22)",i.lineWidth=1;for(let u=0;u<o;u+=8)i.beginPath(),i.moveTo(u,0),i.lineTo(u,e),i.stroke();for(let u=0;u<e;u+=12)i.beginPath(),i.moveTo(0,u),i.lineTo(o,u),i.stroke();let r=i.createLinearGradient(0,0,0,72);r.addColorStop(0,"rgba(18,22,26,0.42)"),r.addColorStop(1,"rgba(18,22,26,0.0)"),i.fillStyle=r,i.fillRect(0,0,o,72);let a=6,c=o/a;for(let u=0;u<a;u++){let d=u*c;i.fillStyle="#dfe3e2",i.fillRect(d+14,72,30,178),i.strokeStyle="#7b8280",i.lineWidth=2,i.strokeRect(d+14,72,30,178),i.fillStyle="#24323b",i.fillRect(d+21,92,16,20);for(let f of[d+16,d+50,d+66])f+14<d+c-2&&(i.fillStyle="#eef2f2",i.fillRect(f,24,15,22),i.fillStyle="#1b262e",i.fillRect(f+2.5,26.5,10,17));u%2===0&&(s.fillStyle="#fff3d6",s.fillRect(d+36,6,14,6)),(u===1||u===4)&&(i.fillStyle="#10b981",i.fillRect(d+48,66,16,8),s.fillStyle="#10f59b",s.fillRect(d+48,66,16,8))}let l=new be(t);l.wrapS=l.wrapT=Ie,l.repeat.set(2,6),l.anisotropy=8,l.colorSpace=ge;let h=new be(n);return h.wrapS=h.wrapT=Ie,h.repeat.set(2,6),h.colorSpace=ge,Zr=new k({map:l,emissive:new ce(16777215),emissiveMap:h,emissiveIntensity:.65,roughness:.76,metalness:.06}),Zr}function hl(){return sl||(sl=new k({color:14410472,roughness:.18,metalness:.86,envMapIntensity:.95})),sl}function np(){return rl||(rl=new k({color:15659504,roughness:.55,metalness:.04})),rl}function ip(o){if(!Rs){let s=[[0,0,0,4.4],[-2.4,-1.6,1.4,3.5],[2.5,-1.4,-1.2,3.6],[.4,-3.2,1.8,3.4],[-1.8,-3.4,-1.6,3.2],[.2,2.3,-.3,3.1]],r=[];for(let[a,c,l,h]of s){let u=new _t(h,1);u.scale(1.05,.78,1.05);let d=u.getAttribute("position"),f=[];for(let p=0;p<d.count;p++){let m=d.getX(p),g=d.getY(p),x=d.getZ(p),M=1+.15*Math.sin(7*m+2*g)*Math.cos(6*x+g);d.setXYZ(p,m*M,g*M,x*M);let _=Ae.clamp((c+g+6)/10,.12,1);f.push(.13+.17*_,.24+.26*_,.06+.08*_)}u.setAttribute("color",new ve(f,3)),u.translate(a,c,l),r.push(u)}Rs=rt(r,!1),cl=new k({vertexColors:!0,roughness:.88}),jc=new k({color:4930608,roughness:.94})}let e=new oe,t=o*.62,n=new C(new de(.26,.44,t,7),jc);n.position.y=t*.5,n.castShadow=!0,e.add(n);let i=new C(Rs,cl);return i.position.y=o-2.6,i.castShadow=!0,i.receiveShadow=!0,e.add(i),e}function al(o,e,t,n,i,s,r,a){let c=$c(),l=np(),h=hl(),u=new oe;u.position.set(t,0,n),u.rotation.y=i;for(let p=0;p<s-1;p++){let m=r+p*a;P(u,e,.18,2.15,0,m+.24,-.95,l),P(u,e,.46,.34,0,m+.12,0,c),P(u,e,.42,.38,0,m+a-.38,.02,l),P(u,e,.065,.065,0,m+1.08,.04,h),P(u,e,.036,.036,0,m+.88,.04,h),P(u,e,.036,.036,0,m+.68,.04,h),P(u,e,.036,.036,0,m+.5,.04,h)}let d=(s-1)*a-.5,f=3.4;for(let p=-e*.46;p<=e*.46;p+=f)P(u,.055,d,.055,p,r+d*.5+.15,.05,h);o.add(u)}function sp(o,e,t,n,i){let s=new oe;s.position.set(e,.05,t),s.rotation.y=n;let r=hl();for(let l of[-3.8,0,3.8])P(s,.12,2.35,.12,l,1.18,-1.1,i.structuralSteelDark);let a=P(s,8.6,.1,2.9,0,2.4,0,i.titaniumSilverRoof);a.rotation.x=.08;let c=[5011612,14208962,8101513,11887959];for(let l=0;l<2;l++){let h=2.8+l*1.9;P(s,.07,1.75,.07,-3.2,.88,h,r),P(s,.07,1.75,.07,3.2,.88,h,r),P(s,6.5,.06,.06,0,1.72,h,r);for(let u=0;u<2;u++){let d=new k({color:c[(l*2+u)%c.length],roughness:.85});P(s,1.65,.95,.12,-1.6+u*3.1,1.22,h,d)}}o.add(s)}function rp(o,e,t,n,i,s,r,a,c){let l=new oe;l.position.set(e,0,t),l.rotation.y=n;let h=$c(),u=tp(),d=hl(),f=36.2,p=37.8,m=10.6,g=f-m*2,x=7,M=3.6,_=3.32,y=(x-1)*_,E=M+y,v=1.35;P(l,f+1.8,.12,p+1.8,0,.06,0,a.sidewalkTile),P(l,g-.1,.04,24,0,.15,7.3,a.courtyardPaver);let S=(i.charCodeAt(0)+Number(i.match(/\d+/)?.[0]??0))%5;for(let $ of[-1,1]){let ue=$*(1.72+S*.07);P(l,.14,.025,23,ue,.181,7.4,a.structuralSteelDark);for(let ye=0;ye<18;ye++)P(l,.15,.025,.035,ue,.191,10+ye*.47,d)}let T=-f*.5+m*.5,w=f*.5-m*.5,R=-p*.5+m*.5;for(let $=-p*.44;$<=p*.38;$+=5.4)P(l,.72,M,.72,T-4,M*.5,$,h),P(l,.72,M,.72,T+4,M*.5,$,h),P(l,.72,M,.72,w-4,M*.5,$,h),P(l,.72,M,.72,w+4,M*.5,$,h);for(let $=-g*.42;$<=g*.42;$+=5.4)P(l,.72,M,.72,$,M*.5,R-4,h),P(l,.72,M,.72,$,M*.5,R+4,h);if(P(l,12.6,M-.15,8.6,0,M*.5,R,a.lobbyWarmGlass),P(l,8,M-.15,10.6,T,M*.5,2,a.graniteWarm),P(l,8.2,M-.15,11.2,w,M*.5,2,c?a.shopfrontLit:a.graniteWarm),c){let $=new C(new he(9.6,1.55),vt(c.title,c.sub,c.bgHex,"#ffffff",c.accentHex));$.position.set(w+m*.5+.15,2.85,2),$.rotation.y=Math.PI*.5,l.add($)}let I=p-m-5.6,N=R+m*.5+I*.5,F=m-2;P(l,F,y,I,T-1,M+y*.5,N,r),P(l,.45,y,I,T+F*.5-1.1,M+y*.5,N,u),P(l,m-.2,.36,I,T,E+.08,N,a.roofWaterproofConcrete),P(l,.34,v,I+.4,T-m*.5,E+v*.5,N,h),P(l,.34,v,I+.4,T+m*.5-.15,E+v*.5,N,h),P(l,F,y,I,w+1,M+y*.5,N,r),P(l,.45,y,I,w-F*.5+1.1,M+y*.5,N,u),P(l,m-.2,.36,I,w,E+.08,N,a.roofWaterproofConcrete),P(l,.34,v,I+.4,w+m*.5,E+v*.5,N,h),P(l,.34,v,I+.4,w-m*.5+.15,E+v*.5,N,h),P(l,f,y,F,0,M+y*.5,R-1,r),P(l,g+.6,y,.45,0,M+y*.5,R+F*.5-1.1,u),P(l,f-.2,.36,m-.2,0,E+.08,R,a.roofWaterproofConcrete),P(l,f+.4,v,.36,0,E+v*.5,R-m*.5,h),P(l,g+.4,v,.34,0,E+v*.5,R+m*.5-.15,h),P(l,2,y+v,m+.4,-f*.5+1,M+(y+v)*.5,R,h),P(l,2,y+v,m+.4,f*.5-1,M+(y+v)*.5,R,h);let U=T+m*.5-.18,Z=w-m*.5+.18,V=R+m*.5-.18;al(l,I,U,N,Math.PI*.5,x,M,_),al(l,I,Z,N,-Math.PI*.5,x,M,_),al(l,g,0,V,0,x,M,_);let K=E+3.45,se=p*.5-3.4;for(let $ of[-1,1]){let ue=$*(g*.5-1);if(P(l,6,K,6.8,ue,K*.5,se,h),P(l,7.4,.34,8.2,ue,K+.17,se,h),P(l,6.8,.16,7.6,ue,K+.36,se,a.roofWaterproofConcrete),P(l,7.1,.05,.05,ue,K+.56,se-3.85,a.structuralSteelDark),$===-1){P(l,1.4,K-.8,2.2,ue+3.5,(K-.8)*.5,se-1.6,h);for(let ye=1;ye<x;ye++){let Se=ye*_+.8;P(l,.3,1.9,1.6,ue+2.98,Se+.8,se+.6,a.structuralSteelDark),P(l,.36,.85,1.5,ue+3.05,Se+.25,se+.6,d)}}P(l,m-3.6,E+v,5.8,$*(f*.5-(m-3.6)*.5),(E+v)*.5,se,h)}for(let $=0;$<x-1;$++){let ue=M+$*_;P(l,1.32,.22,I-2,T-m*.5-.5,ue+.11,N,h),P(l,.1,.96,I-2.4,T-m*.5-1.08,ue+.7,N,a.balconyGlass),P(l,1.32,.22,I-2,w+m*.5+.5,ue+.11,N,h),P(l,.1,.96,I-2.4,w+m*.5+1.08,ue+.7,N,a.balconyGlass),P(l,f-6,.22,1.32,0,ue+.11,R-m*.5-.5,h),P(l,f-6.4,.96,.1,0,ue+.7,R-m*.5-1.08,a.balconyGlass)}let Q=E+v;P(l,.06,.06,I,U,Q+.35,N,a.structuralSteelDark),P(l,.06,.06,I,Z,Q+.35,N,a.structuralSteelDark),P(l,g,.06,.06,0,Q+.35,V,a.structuralSteelDark);let ae=new C(new de(1.12,1.12,3.2,14),d);ae.rotation.z=Math.PI*.5,ae.position.set(T+.4,E+1.38,N-2.5),ae.castShadow=!0,l.add(ae);let re=new C(new de(.18,.18,2.4,8),a.structuralSteelDark);re.position.set(T+1.8,E+1.45,N+2.8),l.add(re);for(let $ of[-7.5,0,7.5]){let ue=P(l,2.8,.12,4.6,w-.5,E+.85,N+$,a.curtainGlassCoated);ue.rotation.z=.26}if(s){let $=T+1.2,ue=se-5.5,ye=new C(new de(.09,.14,4.8,8),a.structuralSteelDark);ye.position.set($,Q+2.2,ue),l.add(ye);for(let Se=0;Se<3;Se++){let pe=Se/3*Math.PI*2,L=P(l,.24,1.55,.16,$+Math.cos(pe)*.36,Q+3.6,ue+Math.sin(pe)*.36,h);L.rotation.y=-pe}}for(let $=0;$<x-1;$++){let ue=M+$*_;P(l,32,.14,1.28,0,ue,-19.42,h),P(l,32,.08,.08,0,ue+1.07,-20,d);for(let ye=-14;ye<=14;ye+=4)P(l,.09,1.06,.09,ye,ue+.53,-20,d),P(l,1.02,.63,.45,ye,ue+.48,-19.27,a.rawConcrete),P(l,.8,.45,.07,ye,ue+.48,-19.52,a.structuralSteelDark)}for(let $ of[-15.4,15.4])P(l,.13,18,.13,$,12,-19.23,h);P(l,4.15,E+1,3.6,0,(E+1)*.5,-6.6,h);for(let $=0;$<x;$++){let ue=$*_+1.83;if($>0)for(let ye of[-1,1])for(let Se of[-4,5,12])P(l,.22,.09,1.36,ye*7.3,ue+1.13,Se,a.streetLampEmissive);P(l,3.81,2.82,.21,0,ue,-4.77,a.readingRoomGlass),P(l,4.12,.51,.26,0,ue+1.64,-4.7,d);for(let ye of[-1.22,0,1.22])P(l,.075,2.8,.14,ye,ue,-4.61,d);P(l,3.96,.08,.14,0,ue+.48,-4.6,d)}for(let $ of[-1,1]){let ue=7.5+(S+$+2)%4,ye=3.8+.45*$*(S-2),Se=$*4.35;P(l,3.32,.28,ue,Se,.28,ye,a.graniteWarm),P(l,3.01,.09,ue-.3,Se,.425,ye,a.roofGardenLawn);let pe=.31+.04*((S+$+2)%3),L=ip(12.4);L.scale.set(pe,.51+.085*((S+$+2)%4),pe),L.position.set(Se,.41,ye+$*.64),L.rotation.y=S+$*1.52,l.add(L);for(let D=0;D<5;D++){let W=new C(Rs,cl);W.scale.set(.135,.09+.012*((S+D)%4),.16),W.rotation.y=D*1.4,W.position.set(Se-.6*$+.29*Math.cos(D*3),.77,ye+(D-2)*1.39),l.add(W)}for(let D=0;D<3;D++)P(l,2.8,.065,.115,Se,.565,ye+ue*.5+D*.14,a.teakTimber);for(let D of[-1,1])P(l,.12,.38,.39,Se+D,.35,ye+ue*.5+.14,a.structuralSteelDark)}let fe=new C(new he(5.6,1.72),De(i,"GZHU STUDENT RESIDENCE","#243240","#f6f1e6"));fe.position.set(0,E+.68,R-m*.5-.25),fe.rotation.y=Math.PI,l.add(fe),o.add(l)}function ol(o,e,t,n,i,s){let r=new oe;r.position.set(e,0,t),r.rotation.y=n;let a=46,c=15.6,l=3.8,h=7*3.35,u=l+h;P(r,a+1.8,.14,c+1.8,0,.07,0,s.sidewalkTile);for(let f=-18;f<=18;f+=6)P(r,.72,l,.72,f,l*.5,6,s.graniteWarm),P(r,.72,l,.72,f,l*.5,-6,s.graniteWarm);P(r,16,l-.2,10.8,0,l*.5,0,s.lobbyWarmGlass),P(r,a,h,c-1.4,0,l+h*.5,0,s.facadeModern2024),P(r,3,u+.8,c+.4,-a*.5+1.5,(u+.8)*.5,0,s.terracottaCladding),P(r,3,u+.8,c+.4,a*.5-1.5,(u+.8)*.5,0,s.terracottaCladding),P(r,5.8,u+2.1,c+.8,0,(u+2.1)*.5,0,s.graniteLight);for(let f=0;f<7;f++){let p=l+f*3.35;P(r,a-6,.24,1.45,0,p+.12,c*.5,s.graniteLight),P(r,a-6.4,.96,.12,0,p+.72,c*.5+.66,s.balconyGlass)}P(r,a+.4,.36,c+.4,0,u+.18,0,s.roofWaterproofConcrete),P(r,a+1.2,.42,.35,0,u+.52,c*.5+.2,s.titaniumSilverRoof),P(r,a+1.2,.42,.35,0,u+.52,-c*.5-.2,s.titaniumSilverRoof),P(r,7.6,1.5,3.6,-11,u+1.1,0,s.structuralSteelDark);let d=new C(new he(5.2,1.72),De(i,"2024 NEW RESIDENCE","#7a2426","#f8fafc"));d.position.set(0,u-1,c*.5+.55),r.add(d),o.add(r)}function ll(o,e,t,n,i,s){let r=new oe,a=o.dimensions.length,c=o.dimensions.width,l=o.dimensions.height;if(o.id==="meiyuan-canteen"){let d=new k({color:12037281,metalness:.36,roughness:.54}),f=new k({color:9596244,roughness:.8});P(r,a,l,c,0,l/2,0,s.graniteLight);for(let m of[-1,1]){P(r,a*.83,4,.28,0,2.12,m*(c/2+.18),s.shopfrontLit);for(let g=-6;g<=6;g++)P(r,.58,4.5,1.45,g*3.9,2.25,m*(c/2+.85),s.graniteLight);P(r,a*.68,9.9,.46,-2,9.34,m*(c/2+.31),s.readingRoomGlass);for(let g=-10;g<=10;g++)P(r,.088,10,.26,-2+g*1.85,9.4,m*(c/2+.72),d);for(let g=0;g<8;g++)P(r,39,.106,.27,-2,4.75+g*1.34,m*(c/2+.73),d);for(let g of[-1,1])P(r,.52,10.25,1.12,-2+g*19.7,9.37,m*(c/2+.86),f);P(r,39.9,.5,1.12,-2,14.41,m*(c/2+.86),f),P(r,40,.26,3.7,-2,4.4,m*(c/2+1.84),d)}let p=new C(new he(6,1.1),De("\u6885 \u82D1 \u996D \u5802","","#e2dfd8","#31373a"));return p.position.set(24,11,c/2+.05),r.add(p),r}P(r,a+4,.18,c+5,0,.09,1,s.plazaInlayGranite),P(r,a-3,4.5,c-1.6,0,2.4,0,s.shopfrontLit),P(r,a,l-4.5,c,0,4.5+(l-4.5)*.5,0,s.graniteLight),P(r,a-6,l-6.2,c+.7,0,4.5+(l-4.5)*.5,0,s.curtainGlassCoated);for(let d=-a*.42;d<=a*.42;d+=6.2)P(r,.82,l+.2,c+1.3,d,l*.5+.1,0,e);P(r,a-.6,.36,c-.6,0,l+.18,0,s.roofWaterproofConcrete),P(r,a+2,.68,.48,0,l+.44,c*.5+.5,s.graniteWarm),P(r,a+2,.68,.48,0,l+.44,-c*.5-.5,s.graniteWarm),P(r,a*.52,2.1,7.5,-4,l+1.45,-c*.24,s.titaniumSilverRoof),P(r,a*.48,.85,1.4,-4,l+.95,-c*.05,s.titaniumSilverRoof);for(let d=-a*.2;d<=a*.16;d+=7.5){let f=new C(new de(1.15,1.15,2.4,12),s.structuralSteelDark);f.position.set(d,l+1.6,-c*.24),r.add(f)}P(r,a*.48,.38,5.6,0,4.55,c*.5+2.8,s.structuralSteelDark),P(r,a*.46,.16,5.2,0,4.8,c*.5+2.8,s.balconyGlass),P(r,a*.44,.24,3.4,0,.2,c*.5+1.8,s.graniteWarm);let h=new C(new he(12.2,2.5),De(o.shortName,o.englishName.toUpperCase(),i,"#f8fafc"));h.position.set(0,6.35,c*.5+.82),r.add(h);let u=new C(new he(10.6,1.55),vt(t,n,i,"#ffffff","#ffd166"));return u.position.set(-a*.28,3.85,c*.5+.42),r.add(u),r}function ap(o){let e=new oe;P(e,128,.18,90,0,.09,0,o.warmSandstonePlaza),P(e,118,4.6,24,0,2.5,-31,o.shopfrontLit),P(e,120,11.2,25,0,10.4,-31,o.facadeAdmin),P(e,56,10.2,25.8,0,10.4,-31,o.curtainGlassCoated),P(e,18,12.2,25.6,-46,10.8,-31,o.terracottaCladding),P(e,18,12.2,25.6,46,10.8,-31,o.terracottaCladding),P(e,120,.42,25.2,0,16.2,-31,o.roofWaterproofConcrete),P(e,22,2.2,8.5,32,17.5,-32,o.structuralSteelDark),P(e,16,2,7.5,-34,17.4,-32,o.titaniumSilverRoof);let t=[["\u5E7F\u5927\u7F8E\u98DF\u4E2D\u5FC3","\u9910\u996E\u670D\u52A1","#9e2a2b",-32,4.8],["\u5E7F\u5927\u751F\u6D3B\u8D85\u5E02","CAMPUS SUPERMARKET \xB7 \u65E5\u7528\u767E\u8D27\u9C9C\u679C","#1d6f42",0,4.8],["\u4F17\u521B\u7A7A\u95F4 \xB7 \u5F71\u9662","B\u533A\u4E09\u521B\u8425\u8DEF\u6F14\u4E2D\u5FC3 & \u4F11\u95F2\u5F71\u9662KTV","#1e3a5f",32,4.8]];for(let[m,g,x,M,_]of t){let y=new C(new he(18.5,2.2),vt(m,g,x,"#ffffff","#ffd166"));y.position.set(M,_,-18.2),e.add(y)}for(let m of[-1,1]){let g=m*46;P(e,24,4.5,54,g,2.45,6,o.shopfrontLit),P(e,25.4,8.6,55,g,9,6,o.terracottaCladding),P(e,22,6.8,55.8,g,9,6,o.facadeHumanities),P(e,25,.42,54.6,g,13.5,6,o.roofWaterproofConcrete),P(e,4.4,.45,54,g-m*14,4.8,6,o.graniteLight),P(e,.14,1.05,54,g-m*16.1,5.5,6,o.balconyGlass);for(let x=-18;x<=30;x+=12)P(e,.65,4.6,.65,g-m*15.6,2.4,x,o.graniteWarm)}let n=[["\u5496\u5561","COFFEE","#17377a",-33.7,-8,Math.PI/2],["\u8336\u996E","TEA","#1e56a0",-33.7,14,Math.PI/2],["\u56FE\u6587\u5FEB\u5370 \xB7 \u4E66\u5E97","\u6BD5\u4E1A\u8BBA\u6587\u88C5\u8BA2 \xB7 \u6559\u6750\u6587\u5177\u6570\u7801","#3d5a45",33.7,-8,-Math.PI/2],["\u70E7\u814A\u7CD6\u6C34 \xB7 \u70D8\u7119","\u5E7F\u5F0F\u70E7\u9E45\u996D \xB7 \u9C9C\u5976\u897F\u70B9\u9762\u5305","#b5542c",33.7,14,-Math.PI/2]];for(let[m,g,x,M,_,y]of n){let E=new C(new he(14.5,1.85),vt(m,g,x,"#ffffff","#f4d35e"));E.position.set(M,4.2,_),E.rotation.y=y,e.add(E)}let i=new C(new de(14.5,14.5,14.8,28),o.curtainGlassCoated);i.position.set(-44,7.6,33),i.castShadow=!0,e.add(i);let s=new C(new de(14.85,14.85,1.65,28),new k({color:13111342,roughness:.36}));s.position.set(-44,4.85,33),e.add(s);let r=new C(new he(11.5,2),vt("\u5E7F\u5927\u5546\u4E1A\u4E2D\u5FC3","GUANGDA PLAZA","#c8102e","#ffffff","#ffffff"));r.position.set(-40.5,5,47.6),r.rotation.y=.22,e.add(r);let a=new C(new de(15.2,15.2,.72,28),o.roofWaterproofConcrete);a.position.set(-44,15.25,33),e.add(a);let c=new k({color:15986404,roughness:.65}),l=[10370400,12210256,12941373,14133837,11969885].map(m=>new k({color:m,roughness:.58}));for(let m=0;m<6;m++){let g=-30+m*12;for(let x=-6;x<=30;x+=12){let M=new C(new de(.76,.83,15,14),c);M.position.set(g,7.62,x),e.add(M)}if(P(e,.9,1.1,43,g,15.1,12,c),m!==5)for(let x=0;x<10;x++)P(e,11.94,.46,1.03,g+6,15.1,32.4-x*4.43,l[m]),P(e,11.94,.09,3.46,g+6,15.55,30.18-x*4.43,o.balconyGlass)}P(e,62,1,1,0,15.46,33.35,c),P(e,66,.65,5.5,0,5.2,4,o.titaniumSilverRoof),P(e,66,1.15,.14,0,6.1,6.65,o.balconyGlass),P(e,66,1.15,.14,0,6.1,1.35,o.balconyGlass);let h=new C(new de(5.2,5.5,.6,28),o.graniteWarm);h.position.set(0,.45,19),e.add(h);let u=new C(new de(5.1,5.1,.66,28),o.hedgeFoliage);u.position.set(0,.5,19),e.add(u);let d=[12071474,2781006,13935449,2511996],f=[[-20,-10,0],[-20,-2,2],[20,-10,1],[20,-2,3],[-19,26,0],[-19,34,1],[19,22,2],[19,30,3]];for(let[m,g,x]of f){let M=new k({color:d[x],roughness:.68}),_=new C(new de(.95,.95,.12,12),o.graniteLight);_.position.set(m,.95,g),e.add(_);let y=new C(new de(.06,.06,2.45,8),o.structuralSteelDark);y.position.set(m,1.4,g),e.add(y);let E=new C(new bt(2.15,.75,10),M);E.position.set(m,2.75,g),E.castShadow=!0,e.add(E)}let p=new C(new he(19,3.7),De("\u5E7F\u5927\u5546\u4E1A\u4E2D\u5FC3","GUANGZHOU UNIVERSITY COMMERCIAL PLAZA","#7a2426","#f8fafc"));return p.position.set(0,14.3,-17.85),e.add(p),e}function op(o,e,t,n,i,s,r,a){let c=new oe;c.position.set(e,.06,t),c.rotation.y=n,P(c,i+1.6,.12,s+1.6,0,.06,0,a.sidewalkTile);let l=new C(new he(i,s),a.basketballCourt);l.rotation.x=-Math.PI/2,l.position.y=.13,l.receiveShadow=!0,c.add(l);let h=new k({color:2444087,roughness:.55});for(let u of[-i*.5-.3,i*.5+.3]){for(let d of[-s*.45,0,s*.45])P(c,.1,3.1,.1,u,1.6,d,h);P(c,.06,.08,s,u,3.1,0,h)}if(r)for(let u of[-s*.44,s*.44])P(c,.18,3.1,.18,0,1.58,u,a.structuralSteelDark),P(c,1.65,.98,.08,0,3.18,u*.92,a.balconyGlass);else for(let u of[-i*.24,i*.24])P(c,.06,1.55,.06,u-2.9,.85,0,a.structuralSteelDark),P(c,.06,1.55,.06,u+2.9,.85,0,a.structuralSteelDark),P(c,5.8,.65,.04,u,1.25,0,a.balconyGlass);o.add(c)}function lp(o,e,t,n,i,s,r,a,c){let l=new oe;l.position.set(e,0,t),l.rotation.y=n;let h=15.2,u=3.7,d=3.3,f=(i-1)*d,p=u+f;P(l,s+1.8,.14,h+1.8,0,.07,0,c.sidewalkTile);for(let g=-s*.44;g<=s*.44;g+=5.8)P(l,.68,u,.68,g,u*.5,h*.38,c.graniteWarm),P(l,.68,u,.68,g,u*.5,-h*.38,c.graniteWarm);P(l,s*.58,u-.16,h-3,0,u*.5,0,c.lobbyWarmGlass),P(l,8.4,.28,3.6,0,u+.1,h*.5+1.4,c.titaniumSilverRoof),P(l,s,f,h-1.4,0,u+f*.5,0,c.facadeHumanities);for(let g of[-s*.5+2.4,s*.5-2.4])P(l,4.8,p+.9,h+.3,g,(p+.9)*.5,0,c.terracottaCladding);P(l,6.2,p+1.9,h+.8,0,(p+1.9)*.5,-.4,c.graniteLight);for(let g=0;g<i-1;g++){let x=u+g*d;for(let M of[-1,1])P(l,s-11,.22,1.35,0,x+.11,M*(h*.5-.1),c.graniteLight),P(l,s-11.4,.95,.1,0,x+.68,M*(h*.5+.52),c.balconyGlass)}for(let g=-s*.32;g<=s*.32;g+=7.6)P(l,1.15,f-.6,.45,g,u+f*.5,h*.5+.15,c.structuralSteelDark);P(l,s+.5,.36,h+.5,0,p+.18,0,c.roofWaterproofConcrete),P(l,s+1.1,.42,.34,0,p+.52,h*.5+.2,c.graniteWarm),P(l,s+1.1,.42,.34,0,p+.52,-h*.5-.2,c.graniteWarm),P(l,6.8,1.4,3.2,-s*.22,p+1,0,c.structuralSteelDark);let m=new C(new he(6.8,1.72),De(r,a,"#6e2c24","#f8fafc"));m.position.set(0,p-.95,h*.5+.52),l.add(m),o.add(l)}function cp(o,e,t,n,i,s,r){let a=new oe;a.position.set(e,0,t),a.rotation.y=n;let c=27.6,l=13.4,h=19.6;P(a,c+1.4,.16,l+1.4,0,.08,0,r.sidewalkTile),P(a,c,3.4,l,0,1.7,0,r.graniteWarm),P(a,c,h-3.4,l-.4,0,3.4+(h-3.4)*.5,0,r.facadeHumanities);for(let d of[-6.8,6.8])P(a,3.4,h+1.1,l+.6,d,(h+1.1)*.5,0,r.terracottaCladding),P(a,1.8,h-2.6,.4,d,h*.5+1,-l*.5-.22,r.curtainGlassCoated),P(a,3.8,.24,2.4,d,3.25,-l*.5-1.1,r.titaniumSilverRoof);for(let d=1;d<6;d++){let f=d*3.2;for(let p of[-10.2,0,10.2])P(a,4.6,.2,1.4,p,f,l*.5+.5,r.graniteLight),P(a,4.5,.92,.1,p,f+.56,l*.5+1.15,r.balconyGlass)}P(a,c+1.2,.46,l+1.2,0,h+.23,0,r.terracottaCladding),P(a,c+.4,.28,l+.4,0,h+.55,0,r.roofWaterproofConcrete);let u=new C(new he(5.4,1.4),De(i,s,"#7c362a","#f8fafc"));u.position.set(0,h-1.2,-l*.5-.36),u.rotation.y=Math.PI,a.add(u),o.add(a)}function Kc(o,e,t,n,i){let s=[],r=(y,E,v=!0)=>{let S=Ge.get(y);if(!S)return;let T=new Ut;T.position.set(S.meterPos.x,0,S.meterPos.z),T.rotation.y=S.rotationY,T.addLevel(E,0);let w=new oe;if(P(w,S.dimensions.length*.9,S.dimensions.height*.85,S.dimensions.width*.88,0,S.dimensions.height*.42,0,e.graniteWarm),T.addLevel(w,1200),Yt[y]){T.updateMatrixWorld(!0);let R=[];E.traverse(I=>{I instanceof C&&I.geometry===Rs&&R.push(I)});for(let I of R)I.removeFromParent(),s.push(I)}ut(T,y,n),o.add(T),i.push(T),v&&t.addBoxCollider(S.meterPos.x,S.meterPos.z,S.dimensions.length*.9,S.dimensions.width*.86,S.rotationY,S.dimensions.height)},a=Ge.get("commercial-center");r("commercial-center",ap(e),!1),t.addBoxCollider(a.meterPos.x-28*Math.sin(a.rotationY),a.meterPos.z-28*Math.cos(a.rotationY),118,25,a.rotationY,17);for(let y of[-30,-18,-6,6,18,30]){let E=a.rotationY;for(let v=-6;v<=30;v+=12)t.addBoxCollider(240+y*Math.cos(E)+v*Math.sin(E),-84-y*Math.sin(E)+v*Math.cos(E),1.55,1.55,E,15)}for(let y of[-46,46]){let E=a.rotationY;t.addBoxCollider(a.meterPos.x+y*Math.cos(E)+6*Math.sin(E),a.meterPos.z-y*Math.sin(E)+6*Math.cos(E),24,54,E,14)}let c={"juyuan-dorms":"\u83CA\u82D1","lanyuan-dorms":"\u5170\u82D1","zhuyuan-dorms":"\u7AF9\u82D1","meiyuan-dorms":"\u6885\u82D1"};for(let[y,E]of Object.entries(Yt)){let v=new oe,S=Ge.get(y).meterPos,T=(w,R)=>[w-S.x,R-S.z];for(let[w,R,I,N,F]of E){let U=c[y]+w+"\u680B",[Z,V]=T(R,I);if(F==="bar"){lp(v,Z,V,N,7,54,U,"STUDENT RESIDENCE",e),t.addBoxCollider(R,I,54,15,N,22);continue}let K={\u7AF9\u82D13\u680B:"\u7AF9\u82D1",\u6885\u82D12\u680B:"\u6885\u82D1",\u5170\u82D11\u680B:"\u5170\u82D1",\u6885\u82D19\u680B:"\u6885\u82D1"},se=K[U]?{title:K[U],sub:U,bgHex:"#225650",accentHex:"#eead53"}:void 0,Q=y==="meiyuan-dorms"?e.facadeDormPlum:y==="zhuyuan-dorms"?e.facadeDormWarm:e.facadeDormCool;rp(v,Z,V,N,U,w===2,Q,e,se),v.children[v.children.length-1].scale.set(1.16,1,1.42);for(let[re,fe,$,ue]of[[0,-13.6,13,9],[0,-6.6,4.2,3.6],[-12.8,2,8,11],[12.8,2,8,11],[-6.5,15.5,6,7],[6.5,15.5,6,7]]){let ye=Math.cos(N),Se=Math.sin(N);t.addBoxCollider(R+1.16*re*ye+1.42*fe*Se,I-1.16*re*Se+1.42*fe*ye,$*1.16,ue*1.42,N,22)}}y==="meiyuan-dorms"&&op(v,102,-63,0,17,26,!0,e),y==="zhuyuan-dorms"&&sp(v,-8,10,0,e),r(y,v,!1)}let l=new oe;ol(l,56,-26,-.52,"\u5B66\u751F\u516C\u5BD3",e),ol(l,34,8,-.52,"\u5B66\u751F\u516C\u5BD3",e),ol(l,-53,127,-1.42,"\u5B66\u751F\u516C\u5BD3",e);for(let[y,E,v]of[[224,-479,-.52],[202,-445,-.52],[115,-326,-1.42]])t.addBoxCollider(y,E,46,16,v,28);r("graduate-dorms",l,!1);let h=new oe;for(let[y,E,v]of[[1,24,32],[2,-10,32],[3,-47,32],[4,-28,-2],[5,-4,-32],[6,24,-64],[7,43,-29],[8,64,16]]){let S=new oe;cp(S,0,0,0,"\u6995\u8F69 "+y+"\u680B","RONGXUAN",e),S.scale.set(.68,1,.81),S.position.set(E,0,v),h.add(S),t.addBoxCollider(636+E,-92+v,23,12,0,22)}r("rongxuan-apartments",h,!1),r("lanyuan-canteen",ll(Ge.get("lanyuan-canteen"),e.structuralSteelDark,"\u5170\u82D1\u7279\u8272\u98CE\u5473 \xB7 \u6C64\u7C89\u9762\u6863","\u5E7F\u5927\u89C4\u6A21\u6700\u5927\u98DF\u5802 \xB7 \u98CE\u5473\u7A97\u53E3","#1e463c",e)),r("juyuan-canteen",ll(Ge.get("juyuan-canteen"),e.terracottaCladding,"\u539F\u76C5\u836F\u81B3\u7096\u6C64 \xB7 \u4E09\u697C\u6E05\u771F\u9910\u5385","\u767D\u5207\u9E21 \xB7 \u8001\u706B\u7096\u54C1 \xB7 \u65B0\u7586\u98CE\u5473\u5927\u76D8\u83DC","#8a3b2c",e)),r("meiyuan-canteen",ll(Ge.get("meiyuan-canteen"),e.crimsonCorridor,"\u6885\u82D1\u5E7F\u5F0F\u7CD6\u6C34 \xB7 \u73B0\u78E8\u8C46\u6D46","\u4E8C\u697C\u7CD6\u6C34\u5BB5\u591C\u80DC\u5730 \xB7 \u4E00\u697C\u539F\u78E8\u4E94\u8C37\u70ED\u996E","#7d2432",e));let u=new oe,d=new k({color:13183530,emissive:6033424,emissiveIntensity:.28,roughness:.38}),f=new k({color:3107704,roughness:.45,metalness:.15});P(u,42,.18,26,0,.09,0,e.granitePlaza),P(u,25,16.6,14.8,-7,8.3,-1,e.facadeAdmin),P(u,25.6,.52,15.4,-7,4.4,-1,f),P(u,25.2,.42,15,-7,16.75,-1,e.roofWaterproofConcrete),P(u,15,13.6,15.8,12.5,6.8,.5,e.facadeModern2024),P(u,15.2,.42,16,12.5,13.75,.5,e.roofWaterproofConcrete),P(u,6.6,13.2,13.4,2,6.7,-.5,e.curtainGlassCoated),P(u,11.2,.36,5,-7,4.25,8.8,e.titaniumSilverRoof);for(let y of[-11.5,-2.2])P(u,.35,4.1,.35,y,2.1,10.9,e.structuralSteelDark);let p=P(u,6.2,.2,2.2,-14.8,.18,7.8,e.sidewalkTile);p.rotation.z=.04,P(u,5.2,3.8,1.1,-7,18.8,6,e.graniteLight),P(u,2.5,.72,1.32,-7,18.9,6,d),P(u,.72,2.5,1.32,-7,18.9,6,d),P(u,1.9,.55,.3,12.5,10.8,8.45,d),P(u,.55,1.9,.3,12.5,10.8,8.45,d);let m=new C(new he(11.2,2.2),De("\u5E7F\u5DDE\u5927\u5B66\u95E8\u8BCA\u90E8\uFF08\u6821\u533B\u5BA4\uFF09","GZHU CAMPUS CLINIC & HOSPITAL","#1f5460","#f8fafc"));m.position.set(-7,5.7,6.5),u.add(m);let g=new oe;g.position.set(12,.2,10.2),g.rotation.y=.22;let x=new k({color:16054008,roughness:.3}),M=new k({color:1929125,emissive:1929125,emissiveIntensity:.55});P(g,2,1.85,5.1,0,1.25,0,x),P(g,2.04,.24,5.14,0,1.08,0,d),P(g,1.86,.68,1.4,0,1.62,1.92,e.curtainGlassCoated),P(g,1.1,.16,.36,0,2.25,1.4,M),u.add(g),r("campus-clinic",u);let _=(y,E,v,S,T)=>{let w=new oe,R=new k({color:14261030,roughness:.45}),I=new k({color:v,roughness:.48}),N=T?1:-1;P(w,S,.16,18,0,.08,0,e.sidewalkTile),P(w,S-4,5.4,10.5,0,2.7,-N*2.2,e.facadeModern2024),P(w,S-3.2,.42,11.4,0,5.55,-N*2.2,e.titaniumSilverRoof),P(w,S-2,.26,4.8,0,3.95,N*5.2,I);for(let U=-S*.4+2;U<=S*.4-2;U+=5.6)P(w,4.2,2.15,.82,U,1.25,N*3.4,Math.abs(U)<3?R:I),P(w,.15,3.8,.15,U,1.95,N*7.3,e.structuralSteelDark);let F=new C(new he(10.8,1.95),vt(y,E,v,"#ffffff","#ffd166"));return F.position.set(0,4.65,N*3.25),T||(F.rotation.y=Math.PI),w.add(F),w};return r("parcel-stations",_("\u751F\u6D3B\u533A \xB7 \u5317\u5FEB\u9012\u9A7F\u7AD9","\u751F\u6D3B\u533A\u5317\u4FA7 \xB7 \u4F4D\u7F6E\u5F85\u6838","#1e4b7a",36,!0)),r("central-parcel-station",_("\u751F\u6D3B\u533A \xB7 \u4E2D\u5FEB\u9012\u9A7F\u7AD9","\u751F\u6D3B\u533A\u4E2D\u90E8 \xB7 \u4F4D\u7F6E\u5F85\u6838","#235c46",34,!0)),s}var As=class o extends C{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ht;let n=this,i=t.color!==void 0?new ce(t.color):new ce(8355711),s=t.textureWidth||512,r=t.textureHeight||512,a=t.clipBias||0,c=t.shader||o.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new Dt,u=new A,d=new A,f=new A,p=new Ee,m=new A(0,0,-1),g=new Ve,x=new A,M=new A,_=new Ve,y=new Ee,E=this.camera,v=new qi(s,r,{samples:l,type:co}),S=new Zi({name:c.name!==void 0?c.name:"unspecified",uniforms:go.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=v.texture,S.uniforms.color.value=i,S.uniforms.textureMatrix.value=y,this.material=S,this.onBeforeRender=function(T,w,R){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(R.matrixWorld),p.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),x.subVectors(d,f),x.dot(u)>0===!0&&this.forceUpdate===!1)return;x.reflect(u).negate(),x.add(d),p.extractRotation(R.matrixWorld),m.set(0,0,-1),m.applyMatrix4(p),m.add(f),M.subVectors(d,m),M.reflect(u).negate(),M.add(d),E.position.copy(x),E.up.set(0,1,0),E.up.applyMatrix4(p),E.up.reflect(u),E.lookAt(M),E.far=R.far,E.updateMatrixWorld(),E.projectionMatrix.copy(R.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(E.projectionMatrix),y.multiply(E.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(E.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let N=E.projectionMatrix;_.x=(Math.sign(g.x)+N.elements[8])/N.elements[0],_.y=(Math.sign(g.y)+N.elements[9])/N.elements[5],_.z=-1,_.w=(1+N.elements[10])/N.elements[14],g.multiplyScalar(2/g.dot(_)),N.elements[2]=g.x,N.elements[6]=g.y,N.elements[10]=g.z+1-a,N.elements[14]=g.w,n.visible=!1;let F=T.getRenderTarget(),U=T.xr.enabled,Z=T.shadowMap.autoUpdate;T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(v),T.state.buffers.depth.setMask(!0),T.autoClear===!1&&T.clear(),T.render(w,E),T.xr.enabled=U,T.shadowMap.autoUpdate=Z,T.setRenderTarget(F);let V=R.viewport;V!==void 0&&T.state.viewport(V),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return v},this.dispose=function(){v.dispose(),n.material.dispose()}}};As.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Jc(o,e){let t={name:"Zhishan",uniforms:{color:{value:null},textureMatrix:{value:null},tDiffuse:{value:null},ripples:{value:null},seconds:{value:0},daylight:{value:1},useMirror:{value:!1}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      uniform mat4 textureMatrix;
      attribute vec3 color;
      varying vec3 bed, world;
      varying vec4 projected;
      void main(){
        bed=color;
        world=(modelMatrix*vec4(position,1.)).xyz;
        projected=textureMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform sampler2D tDiffuse, ripples;
      uniform bool useMirror;
      uniform float seconds, daylight;
      varying vec3 bed,world;
      varying vec4 projected;
      void main(){
        #include <logdepthbuf_fragment>
        vec3 eye=normalize(cameraPosition-world);
        vec2 a=texture2D(ripples,world.xz/13.+seconds*vec2(.011,.02)).rg-.5;
        vec2 b=texture2D(ripples,world.zx/3.7-seconds*vec2(.031,.013)).gr-.5;
        vec2 swell=a+.46*b;
        vec3 n=normalize(vec3(swell.x*.26,1.,swell.y*.26));
        float facing=clamp(dot(eye,n),0.,1.);
        float fresnel=.105+.57*pow(1.-facing,4.);
        vec3 sky=vec3(.19,.36,.52)*daylight;
        if(useMirror && projected.w>0.){
          vec2 p=projected.xy/projected.w+swell*vec2(.019,.056);
          vec2 edge=min(p,1.-p);
          vec3 mirror=texture2D(tDiffuse,clamp(p,.001,.999)).rgb;
          sky=mix(sky,min(mirror,vec3(1.45)),smoothstep(.0,.026,min(edge.x,edge.y)));
        }
        vec3 water=mix(bed*daylight,sky,fresnel);
        gl_FragColor=vec4(water, .94+.06*fresnel);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`};o.rotateX(Math.PI/2);let n=new As(o,{shader:t,multisample:0,textureWidth:16,textureHeight:16});n.name="Zhishan",n.rotation.x=-Math.PI/2,n.position.y=.245,n.userData.keep=!0;let i=n.material;i.transparent=!0,i.uniforms.ripples.value=e;let s=n.onBeforeRender,r=-10,a=new Ee;return n.onBeforeRender=(c,l,h,u,d,f)=>{let p=n.getRenderTarget().width,m=i.uniforms,g=p>16&&h instanceof Ht&&h.position.y<300;m.useMirror.value=g;let x=!h.matrixWorld.equals(a),M=p>=1024?0:x?1/24:.28;if(g&&(r<0||m.seconds.value-r>M)){a.copy(h.matrixWorld);let _=c.shadowMap.needsUpdate;c.shadowMap.needsUpdate=!1,s.call(n,c,l,h,u,d,f),c.shadowMap.needsUpdate=_,r=m.seconds.value}else g||(r=-10);i.uniformsNeedUpdate=!0},n}var Cs=[{id:"outer-ring-west",name:"\u5927\u5B66\u57CE\u5916\u73AF\u897F\u8DEF",enName:"Outer Ring West Rd",type:"municipal_ring",width:22,sidewalkWidth:3.4,hasMedian:!0,hasCurb:!0,points:[[-182,-643],[-256,-445],[-423,-243],[-461,-112],[-476,38],[-465,246],[-431,402],[-384,460],[-125,492],[22,502],[185,504],[415,482],[685,432],[920,355]]},{id:"riverside-greenway",name:"\u5916\u73AF\u6EE8\u6C5F\u9A91\u884C\u7EFF\u9053",enName:"Pearl River Greenway",type:"greenway",width:4.8,hasCurb:!0,points:[[-197,-643],[-269,-451],[-435,-250],[-475,-116],[-490,38],[-479,246],[-445,402],[-398,471],[-132,506],[22,515],[185,517],[418,495],[688,445]]},{id:"middle-ring-west",name:"\u5927\u5B66\u57CE\u4E2D\u73AF\u897F\u8DEF",enName:"Middle Ring West Rd",type:"municipal_arterial",width:34,sidewalkWidth:3.8,hasMedian:!0,hasCurb:!0,points:[[360,-485],[230,-370],[155,-238],[121,-137],[120,-54],[139,-4],[199,62],[274,103],[408,130],[600,150],[829,173],[1e3,190]]},{id:"inner-ring-west",name:"\u5927\u5B66\u57CE\u5185\u73AF\u897F\u8DEF\uFF08\u661F\u5149\u4E0B\u9053\uFF09",enName:"Inner Ring West / Xingguang Rd",type:"municipal_ring",width:20,sidewalkWidth:3.2,hasCurb:!0,points:[[318,-590],[509,-420],[655,-312],[835,-182],[955,-75]]},{id:"guangda-road",name:"\u5927\u5B66\u57CE\u5E7F\u5927\u8DEF",enName:"Guangda Ave (Nanwu Rd)",type:"campus_main",width:14,sidewalkWidth:3.2,hasCurb:!0,points:[[236,-308],[277,-252],[311,-211],[376,-159],[439,-102],[514,-56],[610,-39],[752,-34],[822,-68]]},{id:"hongmian-road",name:"\u7EA2\u68C9\u8DEF\uFF08\u5B664\u95E8 / \u65594\u95E8\u4E3B\u5E72\u9053\uFF09",enName:"Hongmian Rd",type:"campus_main",width:13,sidewalkWidth:3,hasCurb:!0,points:[[240,-342],[223,-310],[194,-253],[169,-196],[152,-133],[150,-52],[164,-14]]},{id:"shangzhong-south-road",name:"\u5546\u4E2D\u5357\u8857\uFF08\u5B663\u95E8\u2014\u5B662\u95E8\u6CBF\u8857\u901A\u9053\uFF09",enName:"Commercial South St",type:"campus_loop",width:11,sidewalkWidth:2.8,hasCurb:!0,points:[[164,-14],[223,36],[299,70],[313,86],[395,102]]},{id:"campus-ring-south",name:"\u73AF\u6821\u5357\u8DEF",enName:"South Campus Ring Rd",type:"campus_main",width:12.5,sidewalkWidth:3,hasCurb:!0,points:[[-145,335],[-45,422],[22,434],[95,415],[165,344],[280,344],[442,392],[562,415],[678,338],[765,225],[806,142]]},{id:"campus-ring-west",name:"\u73AF\u6821\u897F\u8DEF",enName:"West Campus Ring Rd",type:"campus_main",width:12.5,sidewalkWidth:2.8,hasCurb:!0,points:[[-145,335],[-216,180],[-408,163],[-421,38],[-406,-122],[-380,-204],[-334,-310],[-235,-324],[-150,-321],[-98,-365],[4,-365],[98,-365],[172,-312]]},{id:"sports-north-loop",name:"\u73AF\u6821\u5317\u8DEF\uFF08\u4F53\u80B2\u573A\u9986\u73AF\u7EBF\uFF09",enName:"North Sports Ring Rd",type:"campus_loop",width:10.5,sidewalkWidth:2.4,hasCurb:!0,points:[[-98,-365],[-109,-532],[-91,-626],[0,-647],[130,-624],[215,-540],[232,-463],[202,-391],[172,-312]]},{id:"campus-ring-east",name:"\u73AF\u6821\u4E1C\u8DEF\uFF08\u5B661\u95E8 / \u6885\u82D1\u996D\u5802\u4E3B\u5E72\u9053\uFF09",enName:"East Campus Ring Rd",type:"campus_main",width:12,sidewalkWidth:2.8,hasCurb:!0,points:[[829,173],[825,62],[822,-68],[768,-173],[735,-248]]},{id:"teaching-north-avenue",name:"\u81F3\u5584\u5317\u8DEF\uFF08\u6559\u5B66\u533A\u6A2A\u8D2F\u6821\u9053\uFF09",enName:"Zhishan North Ave",type:"campus_loop",width:11.5,sidewalkWidth:2.8,hasCurb:!0,points:[[-408,163],[-295,163],[-182,167],[0,167],[106,159],[201,138],[304,141],[408,156],[575,176],[715,190],[830,202]]},{id:"science-east-avenue",name:"\u683C\u7269\u8DEF\uFF08\u7406\u5DE5\u79D1\u4E0E\u81F3\u5584\u6E56\u897F\u5CB8\u4E3B\u6821\u9053\uFF09",enName:"Gewu Science Ave",type:"campus_loop",width:11.5,sidewalkWidth:2.8,hasCurb:!0,points:[[-145,335],[-159,225],[-182,167],[-182,78],[-182,-5],[-177,-106],[-169,-181],[-197,-260],[-235,-324]]},{id:"science-mid-cross",name:"\u7406\u5B66\u5B9E\u9A8C\u6A2A\u8857",enName:"Science Lab Lane",type:"campus_loop",width:9.8,sidewalkWidth:2.2,hasCurb:!0,points:[[-406,-122],[-298,-113],[-212,-108],[-177,-106]]},{id:"science-north-cross",name:"\u6297\u9707\u4E0E\u521B\u65B0\u5317\u8857",enName:"Seismic & Innovation Lane",type:"campus_loop",width:9.8,sidewalkWidth:2.2,hasCurb:!0,isCurveSmooth:!1,points:[[-380,-204],[-334,-159],[-233,-160],[-169,-181]]},{id:"humanities-mid-avenue",name:"\u535A\u5B66\u4E2D\u8857\uFF08\u6587\u79D1\u697C\u7FA4\u5185\u73AF\u9053\uFF09",enName:"Boxue Humanities St",type:"campus_loop",width:10.8,sidewalkWidth:2.6,hasCurb:!0,points:[[134,245],[210,240],[340,246],[438,255],[532,240],[577,225],[734,216],[765,225]]},{id:"living-north-avenue",name:"\u83CA\u5170\u5317\u8DEF\uFF08\u5B664\u95E8\u65B9\u5411\u2014\u5317\u5FEB\u9012\u9A7F\u7AD9\u2014\u5170\u82D1\u5317\u6821\u9053\uFF09",enName:"Julan North Rd",type:"campus_loop",width:10.6,sidewalkWidth:2.4,hasCurb:!0,points:[[240,-342],[314,-400],[362,-422],[446,-406],[517,-368],[608,-319],[655,-312]]},{id:"living-julan-cross",name:"\u83CA\u5170\u4E2D\u8857\uFF08\u5408\u76CA\u56F4\u6D8C\u4E1C\u5CB8\u6797\u836B\u8F66\u884C\u9053\uFF09",enName:"Julan East-Creek St",type:"campus_loop",width:9.6,sidewalkWidth:2.2,hasCurb:!0,points:[[517,-368],[559,-302],[605,-268],[624,-218],[606,-169]]},{id:"living-zhumei-cross",name:"\u7AF9\u6885\u4E2D\u8857\uFF08\u7AF9\u82D1\u2014\u6995\u8F69/\u6885\u82D1\u5206\u754C\u8F66\u884C\u9053\uFF09",enName:"Zhumei Central St",type:"campus_loop",width:10.2,sidewalkWidth:2.4,hasCurb:!0,isCurveSmooth:!1,points:[[514,-56],[513,-25],[511,58],[506,140]]},{id:"graduate-dorm-concrete",name:"\u5B664\u95E8\u5BBF\u820D\u533A\u9662\u843D\u6C34\u6CE5\u5185\u8857",enName:"Graduate Dorm Courtyard Concrete Lane",type:"concrete_lane",width:7.4,hasCurb:!0,isCurveSmooth:!1,points:[[172,-312],[203,-400],[227,-441],[313,-401]]},{id:"juyuan-inner-concrete",name:"\u83CA\u82D11\u20135\u680B\u7EC4\u56E2\u4E2D\u592E\u6C34\u6CE5\u5185\u8857",enName:"Juyuan Courtyard Concrete Lane",type:"concrete_lane",width:8.4,hasCurb:!0,points:[[223,-310],[254,-292],[301,-256],[358,-197],[376,-159]]},{id:"juyuan-canteen-front-concrete",name:"\u83CA\u82D1\u996D\u5802\u5317\u4FA7\u2014\u83CA\u4E00/\u83CA\u4E8C\u751F\u6D3B\u6C34\u6CE5\u8FDE\u9053",enName:"Juyuan Canteen North Concrete Lane",type:"concrete_lane",width:7.2,hasCurb:!0,points:[[277,-252],[298,-230],[337,-192],[376,-159]]},{id:"lanyuan-inner-concrete",name:"\u5170\u82D11\u20135\u680B\u7EC4\u56E2\u4E2D\u592E\u6C34\u6CE5\u5185\u8857",enName:"Lanyuan Courtyard Concrete Lane",type:"concrete_lane",width:8.4,hasCurb:!0,points:[[415,-212],[454,-181],[495,-156],[513,-143],[551,-111]]},{id:"lanyuan-east-service-concrete",name:"\u5170\u82D1\u4E1C\u4FA7\u2014\u5170\u82D1\u996D\u5802\u540E\u52E4\u6C34\u6CE5\u8DEF",enName:"Lanyuan Canteen Service Concrete Lane",type:"concrete_lane",width:7.2,hasCurb:!0,isCurveSmooth:!1,points:[[608,-319],[624,-218],[606,-169],[560,-116],[538,-52]]},{id:"zhuyuan-inner-concrete",name:"\u7AF9\u82D11\u20135\u680B\u7EC4\u56E2\u4E2D\u592E\u6C34\u6CE5\u5185\u8857",enName:"Zhuyuan Dorm Concrete Lane",type:"concrete_lane",width:8,hasCurb:!0,points:[[312,22],[367,27],[393,33],[511,58]]},{id:"meiyuan-inner-concrete",name:"\u6885\u82D11\u201310\u680B\u65B0\u8001\u5BBF\u820D\u7EC4\u56E2\u4E2D\u592E\u6C34\u6CE5\u5185\u8857",enName:"Meiyuan Dorm Concrete Lane",type:"concrete_lane",width:8.2,hasCurb:!0,points:[[513,8],[553,15],[638,22],[759,28]]},{id:"library-north-service-concrete",name:"\u56FE\u4E66\u9986\u5317\u4FA7\u91C7\u7F16\u4E0E\u8BBE\u5907\u540E\u52E4\u6C34\u6CE5\u9053",enName:"Library North Service Concrete Rd",type:"concrete_lane",width:6.8,hasCurb:!0,isCurveSmooth:!1,points:[[-84,-5],[-75,-22],[-59,-42],[-35,-57],[0,-63],[35,-56],[58,-42],[76,-21],[83,-5]]},{id:"engineering-yard-concrete",name:"\u5DE5\u7A0B\u6297\u9707\u5B9E\u9A8C\u5927\u5385\u91CD\u8F7D\u6C34\u6CE5\u901A\u9053",enName:"Seismic Lab Heavy Concrete Lane",type:"concrete_lane",width:8.8,hasCurb:!0,isCurveSmooth:!1,points:[[-334,-310],[-230,-307],[-197,-260],[-169,-181]]},{id:"central-ceremonial-axis",name:"\u56FE\u4E66\u9986\u4E2D\u5FC3\u5E7F\u573A\u793C\u4EEA\u4E2D\u8F74\u5927\u9053",enName:"Library Central Plaza Axis",type:"pedestrian_axis",width:28,hasCurb:!0,points:[[21.6,454],[18.5,405],[16.5,368],[13.5,330],[10,275],[7,210],[3.5,132],[1,52]]},{id:"central-plaza-south-walk",name:"\u56FE\u4E66\u9986\u4E2D\u5FC3\u5E7F\u573A\u5357\u6A2A\u6B65\u9053",enName:"Central Plaza South Walk",type:"campus_walkway",width:8,hasCurb:!0,points:[[-159,211],[-32,211],[8,211],[134,216]]},{id:"culture-gallery-walk",name:"\u6587\u5316\u957F\u5ECA\u9996\u5C42\u6B65\u9053\uFF08\u8D70\u5411\u4F30\u7B97\uFF09",enName:"Culture Gallery Walk",type:"campus_walkway",width:je*2,isCurveSmooth:!1,points:Ur},{id:"east-plaza-walk",name:"\u4E2D\u8F74\u5E7F\u573A\u4E1C\u4FA7\u6B65\u9053",enName:"East Plaza Walk",type:"warm_plaza_walk",width:8.6,hasCurb:!0,points:[[134,216],[120,167],[91,138],[59,141],[25,136]]},{id:"tower-plaza-walk",name:"\u6821\u8BAD\u5854\u2014\u56FE\u4E66\u9986\u897F\u793C\u4EEA\u8FDE\u9053",enName:"Motto Tower to Library Promenade",type:"pedestrian_axis",width:18,hasCurb:!0,isCurveSmooth:!1,points:[[-62,92],[-35,86],[1,85]]},{id:"lake-east-walk",name:"\u81F3\u5584\u6E56\u4E1C\u5CB8\uFF08\u56FE\u4E66\u9986\u897F\u5CB8\uFF09\u4E66\u9999\u6EE8\u6C34\u6B65\u9053",enName:"Library West Shore Promenade",type:"warm_plaza_walk",width:8.8,hasCurb:!0,points:[[-62,92],[-47,73],[-41,54],[-51,42],[-78,40],[-84,18],[-84,-5]]},{id:"lake-north-overpass-walk",name:"\u56FE\u4E66\u9986\u4E1C\u4FA7\u2014\u5546\u4E2D\u5929\u6865\u8FDE\u63A5\u6B65\u9053",enName:"Zhishan North to Overpass Walk",type:"campus_walkway",width:7.8,hasCurb:!0,points:[[83,-5],[97,-9],[112,1],[117,10]]},{id:"lake-ring-west-walk",name:"\u81F3\u5584\u6E56\u897F\u5CB8\uFF08\u5FB7\u99A8\u4EAD\u2014\u6843\u674E\u56ED\uFF09\u73AF\u6E56\u78A7\u9053",enName:"Zhishan West Shore Dexin Walk",type:"campus_walkway",width:6.4,hasCurb:!0,points:[[-169,-181],[-112,-147],[-125,-98],[-139,-74],[-143,-35],[-163,-5],[-153,28],[-162,63],[-156,111],[-117,151],[-73,145],[-21,143],[-19,98],[-38,81]]},{id:"boya-science-connector",name:"\u535A\u96C5\u6865\u897F\u53E3\u2014\u7406\u79D1\u5357\u5317\u697C\u5B66\u672F\u8FDE\u901A\u9053",enName:"Boya Bridge to Science Cluster Walk",type:"warm_plaza_walk",width:9.2,hasCurb:!0,points:[[-156,-5],[-182,-5],[-205,3],[-208,38]]},{id:"heyiwei-west-greenway",name:"\u5408\u76CA\u56F4\u6D8C\uFF08\u83CA\u5170\u6EAA\u660E\u6D8C\u6BB5\uFF09\u897F\u5CB8\u4EB2\u6C34\u78A7\u9053\uFF08\u83CA\u4E8C\u540E\u65B9\u6EE8\u6C34\u6B65\u9053\uFF09",enName:"Heyiwei Creek West Bank Walk",type:"campus_walkway",width:4.6,hasCurb:!0,points:[[471,-367],[441,-307],[420,-270],[393,-228],[367,-192],[360,-171]]},{id:"heyiwei-east-greenway",name:"\u5408\u76CA\u56F4\u6D8C\uFF08\u83CA\u5170\u6EAA\u660E\u6D8C\u6BB5\uFF09\u4E1C\u5CB8\u5170\u82D1\u4EB2\u6C34\u78A7\u9053",enName:"Heyiwei Creek East Bank Walk",type:"campus_walkway",width:4.6,hasCurb:!0,points:[[517,-334],[491,-320],[462,-281],[440,-248],[415,-212],[398,-181],[389,-147]]},{id:"julan-footbridge-connector",name:"\u83CA\u5170\u8DE8\u6EAA\u6B65\u9053\uFF08\u4F4D\u7F6E\u5F85\u6838\uFF09",enName:"Julan Creek Footbridge Walk",type:"warm_plaza_walk",width:6,hasCurb:!0,isCurveSmooth:!1,points:[[393,-228],[404,-220],[415,-212]]},{id:"heyiwei-west-outfall-walk",name:"\u6559\u5B66\u533A\u897F\u5317\u6BB5\u6EAA\u7554\u6B65\u9053",enName:"Heyiwei West Outfall Trail",type:"campus_walkway",width:4.6,hasCurb:!0,points:[[-102,-192],[-134,-228],[-152,-290],[-178,-317],[-217,-372],[-269,-424]]},{id:"library-east-annex-walk",name:"\u56FE\u4E66\u9986\u4E1C\u7FFC\u2014\u526F\u697C\u6821\u53F2\u9986\u2014\u5546\u4E2D\u5929\u6865\u4E1C\u6B65\u9053",enName:"Library East & Annex Promenade",type:"warm_plaza_walk",width:8.6,hasCurb:!0,points:[[0,85],[41,88],[73,86],[87,85],[78,41],[83,-5]]},{id:"overpass-commercial-spine",name:"\u5929\u6865\u5317\u53E3\uFF08\u5B663\u95E8\uFF09\u2014\u5E7F\u5927\u5546\u4E1A\u4E2D\u5FC3\u4E2D\u592E\u6B65\u884C\u4E3B\u8857",enName:"Overpass to Commercial Center Spine",type:"warm_plaza_walk",width:14,hasCurb:!0,points:[[157,-17],[164,-14],[181,-30],[194,-42],[169,-196]]},{id:"science-courtyard-axis",name:"\u7406\u79D1\u5357\u697C\u2014\u7406\u79D1\u5317\u697C\u5408\u9662\u8FDE\u5ECA\u6B65\u9053",enName:"Science South-North Courtyard Walk",type:"campus_walkway",width:10,hasCurb:!0,isCurveSmooth:!1,points:[[-408,38],[-299,38],[-260,38],[-208,38],[-182,38]]},{id:"science-west-lab-walk",name:"\u7406\u5B66\u5B9E\u9A8C\u697C\u2014\u7535\u4FE1\u8BA1\u7B97\u673A\u697C\u79D1\u7814\u8FDE\u9053",enName:"Science Lab to EIC Walk",type:"campus_walkway",width:8.2,hasCurb:!0,points:[[-292,11],[-292,-52],[-284,-96],[-233,-160]]},{id:"humanities-west-lane",name:"\u6587\u6E05\u2014\u6587\u65B0\u5EAD\u9662\u6B65\u9053",enName:"Wenqing-Wenxin Courtyard Walk",type:"campus_walkway",width:8.8,hasCurb:!0,isCurveSmooth:!1,points:[[254,232],[254,267],[254,344]]},{id:"humanities-east-lane",name:"\u6587\u65B0\u2014\u6587\u9038\u5EAD\u9662\u6B65\u9053",enName:"Wenxin-Wenyi Courtyard Walk",type:"campus_walkway",width:8.8,hasCurb:!0,isCurveSmooth:!1,points:[[304,141],[304,228],[374,246],[374,362]]},{id:"wenyuan-wenji-walk",name:"\u6587\u6E0A\u697C\u2014\u6587\u6D4E\u697C\u2014\u6F14\u827A\u4E2D\u5FC3\u5B66\u672F\u6B65\u9053",enName:"Wenyuan-Wenji Smart Campus Walk",type:"warm_plaza_walk",width:9,hasCurb:!0,points:[[555,175],[560,208],[552,240],[548,312]]},{id:"east-bridge-south-walk",name:"\u5B662\u95E8\u5929\u6865\u6587\u4FCA\u697C\u63A5\u9A73\u6B65\u9053",enName:"East Overpass South Walk",type:"campus_walkway",width:8.2,hasCurb:!0,points:[[304,141],[382,151],[406,155]]},{id:"clinic-parcel-front-walk",name:"\u6821\u533B\u5BA4\u2014\u4E2D\u5FEB\u9012\u9A7F\u7AD9\u2014\u5170\u82D1\u996D\u5802\u6CBF\u8857\u8FDE\u5ECA\u6B65\u9053",enName:"Clinic to Central Parcel & Lanyuan Walk",type:"warm_plaza_walk",width:7.4,hasCurb:!0,points:[[412,-124],[439,-102],[489,-68],[514,-56]]},{id:"juyuan-west-garden-walk",name:"\u5B664\u95E8\u2014\u83CA\u82D1\u897F\u82B1\u56ED\u7403\u573A\u2014\u83CA\u82D1\u996D\u5802\u7EA2\u7816\u6B65\u9053",enName:"Xue-4 Gate to Juyuan Garden Brick Walk",type:"campus_walkway",width:6.2,hasCurb:!0,points:[[314,-400],[270,-363],[240,-342],[254,-292]]},{id:"juyuan-east-alley-walk",name:"\u83CA\u82D1\u4E2D\u4E1C\u9662\uFF08\u83CA\u4E00/\u83CA\u4E09\u2014\u83CA\u4E8C/\u83CA\u4E94\uFF09\u5357\u5317\u7EA2\u7816\u6B65\u8857",enName:"Juyuan Central Alley Brick Walk",type:"campus_walkway",width:6.2,hasCurb:!0,points:[[423,-408],[397,-380],[357,-336],[316,-296],[269,-262]]},{id:"graduate-courtyard-walk",name:"\u5B664\u95E8\u2014\u5BBF\u820D\u533A\u7814\u9014\u8BFB\u4E66\u5EAD\u9662\u6B65\u9053",enName:"Xue-4 Gate Graduate Courtyard Walk",type:"warm_plaza_walk",width:6.4,hasCurb:!0,points:[[240,-342],[203,-400],[290,-470]]},{id:"lanyuan-north-south-walk",name:"\u5170\u82D11\u20135\u680B\u7EC4\u56E2\u2014\u5170\u82D1\u996D\u5802\u5357\u5317\u7EA2\u7816\u6B65\u8857",enName:"Lanyuan to Canteen Brick Walk",type:"campus_walkway",width:6.6,hasCurb:!0,points:[[574,-338],[536,-303],[491,-254],[454,-181]]},{id:"rongxuan-courtyard-walk",name:"\u5170\u82D1\u996D\u5802\u8FC7\u8857\u2014\u6995\u8F69\u516C\u5BD3\u533A\u2014\u6885\u82D1\u4E2D\u5FC3\u6B65\u8857",enName:"Rongxuan Apartments to Meiyuan Walk",type:"campus_walkway",width:6.8,hasCurb:!0,points:[[610,-39],[635,-107],[658,-149],[704,-176]]},{id:"zhuyuan-courtyard-walk",name:"\u7AF9\u82D11\u20135\u680B\u7EC4\u56E2\u2014\u5B662\u95E8\u5357\u5317\u7EA2\u7816\u6B65\u8857",enName:"Zhuyuan Dorm Cluster Walk",type:"campus_walkway",width:7.2,hasCurb:!0,points:[[439,-102],[418,-61],[393,33],[395,102]]},{id:"meiyuan-east-canteen-walk",name:"\u6885\u82D18\u680B\u8FD0\u52A8\u573A\u2014\u6885\u82D1\u996D\u5802\u2014\u5B661\u95E8\u6B65\u8857",enName:"Meiyuan Sports Court to Canteen & Xue-1 Gate Walk",type:"warm_plaza_walk",width:7.4,hasCurb:!0,points:[[752,-34],[759,28],[758,68],[825,62]]},{id:"sports-courts-east-walk",name:"\u5BA4\u5916\u7403\u573A\u7FA4\u2014\u65594\u95E8/\u5B664\u95E8\u2014\u83CA\u82D1\u897F\u8FDE\u63A5\u6B65\u9053",enName:"Sports Courts to Xue-4 & Juyuan Walk",type:"campus_walkway",width:7.2,hasCurb:!0,points:[[98,-365],[137,-399],[199,-400]]}],Qc=[[22,434,12,1.54],[15,502,21,1.55],[-476,38,21,.14],[0,167,11,1.57],[-182,-5,11,0],[-182,78,11,0],[230,-370,32,-.65],[120,-54,32,.12],[408,130,32,1.46],[600,150,32,1.47],[194,-253,12,-.4],[254,-292,10,.8],[514,-56,13,1.14],[610,-39,13,1.41],[825,62,11,0],[0,-365,11,1.57],[254,344,11,1.57],[545,410,11,1.42]].map(([o,e,t,n])=>({x:o,z:e,width:t,rotY:n,length:4.8})),e0=[{x:0,z:-63,width:8,length:4.6,rotY:0},{x:393,z:33,width:8,length:4.6,rotY:.08},{x:517,z:-368,width:8,length:4.6,rotY:.45}],t0=[[-12,431,11,1.45],[62,424,11,1.32],[-368,163,10,1.57],[439,-102,13,.91],[610,-39,13,1.48],[223,-310,12,-.48],[-182,117,11,0],[825,18,11,0]].map(([o,e,t,n])=>({x:o,z:e,width:t,rotY:n})),n0=[{x:34,z:428,rotY:.1,roadName:"\u73AF\u6821\u5357\u8DEF",enName:"South Campus Ring",dirHint:"\u2190 \u884C\u653F\u897F\u697C \xB7 \u56FE\u4E66\u9986 \xB7 \u6587\u6E05\u697C \u2192"},{x:-81,z:-10,rotY:-1.48,roadName:"\u6E56\u7554\u6B65\u9053",enName:"Lakeside Walk",dirHint:"\u2190 \u6821\u8BAD\u5854 \xB7 \u535A\u96C5\u6865 \xB7 \u56FE\u4E66\u9986 \u2192"},{x:-173,z:-10,rotY:1.52,roadName:"\u6559\u5B66\u533A",enName:"Academic Area",dirHint:"\u2190 \u7406\u79D1\u5317\u697C \xB7 \u535A\u96C5\u6865 \u2192"},{x:248,z:-337,rotY:1,roadName:"\u5B664\u95E8",enName:"Gate 4",dirHint:"\u2190 \u5317\u533A \xB7 \u83CA\u82D1 \u2192"},{x:391,z:-232,rotY:.5,roadName:"\u751F\u6D3B\u533A",enName:"Residence Halls",dirHint:"\u2190 \u83CA\u82D1 \xB7 \u5170\u82D1 \u2192"},{x:521,z:-45,rotY:.1,roadName:"\u5E7F\u5927\u8DEF",enName:"Guangda Road",dirHint:"\u2190 \u6821\u533B\u5BA4 \xB7 \u6885\u82D1 \u2192"}],i0=[{x:245,z:-353,rotY:-.87,stationName:"\u5E7F\u5927\u7AD9",routesLabel:"\u5B664\u95E8"},{x:166,z:-2,rotY:-2.22,stationName:"\u5E7F\u5927\u751F\u6D3B\u533A\u7AD9",routesLabel:"\u5B663\u95E8"},{x:748,z:146,rotY:.08,stationName:"\u5E7F\u5927\u516C\u5BD3\u7AD9",routesLabel:"\u5B661\u95E8"},{x:56,z:486,rotY:.02,stationName:"\u5E7F\u5927\u6B63\u95E8\u7AD9",routesLabel:"\u5916\u73AF\u897F\u8DEF"},{x:-460,z:12,rotY:1.42,stationName:"\u5E7F\u5927\u897F\u95E8\u7AD9",routesLabel:"\u897F\u95E8"}];function s0(o){if(Or[o]){let[r,a]=Or[o];return{x:r,z:a}}let e=Ge.get(o);if(!e)return null;let t=Math.cos(e.rotationY),n=Math.sin(e.rotationY),i=e.walkAnchorOffset.x,s=e.walkAnchorOffset.z;return{x:e.meterPos.x+i*t+s*n,z:e.meterPos.z-i*n+s*t}}var Kr=Gr;var dl=Nc,fl=Vr;function pl(o,e,t){let n=1/0;for(let i=0;i<t.length-1;i++){let[s,r]=t[i],[a,c]=t[i+1],l=a-s,h=c-r,u=o-s,d=e-r,f=l*l+h*h,p=f>1e-4?(u*l+d*h)/f:0;p<0?p=0:p>1&&(p=1);let m=o-(s+p*l),g=e-(r+p*h),x=m*m+g*g;x<n&&(n=x)}return Math.sqrt(n)}function hp(o,e,t,n,i=5.6){let s=new ct(o);s.closePath(),s.holes.push(new Bn(Ti.map(([S,T])=>new G(S,-T))));let r=new sn(s,48);r.rotateX(-Math.PI/2);let a=r.index?r.toNonIndexed():r,c=a.attributes.position,l=[];for(let S=0;S<c.count;S+=3)l.push([c.getX(S),c.getZ(S),c.getX(S+1),c.getZ(S+1),c.getX(S+2),c.getZ(S+2)]);r.dispose(),a!==r&&a.dispose();let h=i*i;for(let S=0;S<5;S++){let T=[],w=!1;for(let R of l){let[I,N,F,U,Z,V]=R,K=(I-F)*(I-F)+(N-U)*(N-U),se=(F-Z)*(F-Z)+(U-V)*(U-V),Q=(Z-I)*(Z-I)+(V-N)*(V-N);if(K>=se&&K>=Q&&K>h){let ae=(I+F)*.5,re=(N+U)*.5;T.push([I,N,ae,re,Z,V],[ae,re,F,U,Z,V]),w=!0}else if(se>=K&&se>=Q&&se>h){let ae=(F+Z)*.5,re=(U+V)*.5;T.push([F,U,ae,re,I,N],[ae,re,Z,V,I,N]),w=!0}else if(Q>h){let ae=(Z+I)*.5,re=(V+N)*.5;T.push([Z,V,ae,re,F,U],[ae,re,I,N,F,U]),w=!0}else T.push(R)}if(l=T,!w)break}let u=l.length*3,d=new Float32Array(u*3),f=new Float32Array(u*3),p=new Float32Array(u*2),m=new Float32Array(u*3),g=new ce(5536880),x=new ce(3369833),M=new ce(2579812),_=new ce(1789016),y=new ce,E=0;for(let[S,T,w,R,I,N]of l)for(let[F,U]of[[S,T],[w,R],[I,N]]){let Z=pl(F,U,e);Z<3.2?y.lerpColors(g,x,Z/3.2):Z<9.5?y.lerpColors(x,M,(Z-3.2)/6.3):y.lerpColors(M,_,Math.min(1,(Z-9.5)/10)),d[E*3]=F,d[E*3+1]=0,d[E*3+2]=U,f[E*3]=0,f[E*3+1]=1,f[E*3+2]=0,p[E*2]=(t+F)/16,p[E*2+1]=(n+U)/16,m[E*3]=y.r,m[E*3+1]=y.g,m[E*3+2]=y.b,E++}let v=new Fe;return v.setAttribute("position",new Be(d,3)),v.setAttribute("normal",new Be(f,3)),v.setAttribute("uv",new Be(p,2)),v.setAttribute("color",new Be(m,3)),v}function ul(o,e,t,n=3.8){if(!t||t.length===0)return!1;for(let i of t)if(i.id!=="julan-footbridge-connector"&&pl(o,e,i.samples)<i.halfWidth+n)return!0;return!1}function up(o,e,t,n){let i=new Rt(o.map(([M,_])=>new A(M,0,_)),!1,"catmullrom",.26),s=i.getLength(),r=Math.max(28,Math.ceil(s/2.6)),a=[-.5,-.28,0,.28,.5],c=new ce(6588020),l=new ce(5404776),h=new ce(3499100),u=[c,l,h,l,c],d=[],f=[],p=[],m=[],g=[];for(let M=0;M<=r;M++){let _=M/r,y=i.getPoint(_),E=i.getTangent(_).setY(0).normalize(),v=-E.z,S=E.x,w=ul(y.x,y.z,n,4.2)?-.18:t;for(let R=0;R<5;R++){let I=a[R]*e,N=y.x+v*I,F=y.z+S*I;d.push(N,w,F),f.push(0,1,0),p.push(N/12,F/12);let U=u[R];m.push(U.r,U.g,U.b)}if(M<r){let R=M*5,I=(M+1)*5;for(let N=0;N<4;N++)g.push(R+N,R+N+1,I+N),g.push(R+N+1,I+N+1,I+N)}}let x=new Fe;return x.setAttribute("position",new ve(d,3)),x.setAttribute("normal",new ve(f,3)),x.setAttribute("uv",new ve(p,2)),x.setAttribute("color",new ve(m,3)),x.setIndex(g),{geo:x,curve:i}}function Zt(o){let{pts2d:e,width:t,yTop:n,yBottom:i=-.02,lateralOffset:s=0,isSmooth:r=!0,uvTileLength:a,depressAtCarriageways:c,depressTargetY:l=.08,depressExtraMargin:h=.5,selfRoadId:u}=o,d=e.map(([U,Z])=>new A(U,0,Z)),f=new Rt(d,!1,"catmullrom",r?.28:.02),p=f.getLength(),m=Math.max(20,Math.ceil(p/3)),g=[],x=[],M=[],_=[],y=[],E=t*.5,v=a??Math.max(10,t*1.35),S=0,T=f.getPoint(0),w=[],R=[],I=[],N=[];for(let U=0;U<=m;U++){let Z=U/m,V=f.getPoint(Z);U>0&&(S+=V.distanceTo(T)),T=V,y.push([V.x,V.z]);let K=f.getTangent(Z).setY(0).normalize(),se=-K.z,Q=K.x,ae=V.x+se*s,re=V.z+Q*s,fe=ae-se*E,$=re-Q*E,ue=ae+se*E,ye=re+Q*E,Se=n;if(c&&c.length>0)for(let pe of c){if(pe.id===u||pe.id==="julan-footbridge-connector")continue;if(pl(ae,re,pe.samples)<pe.halfWidth+t*.55+h){Se=l;break}}w.push([fe,Se,$]),R.push([ue,Se,ye]),I.push([-se,-Q]),N.push(S/v)}for(let U=0;U<=m;U++){let[Z,V,K]=w[U],[se,Q,ae]=R[U];if(g.push(Z,V,K,se,Q,ae),x.push(0,1,0,0,1,0),M.push(0,N[U],1,N[U]),U<m){let re=U*2;_.push(re,re+1,re+2,re+1,re+3,re+2)}}if(n-i>.025){let U=g.length/3;for(let V=0;V<=m;V++){let[K,se,Q]=w[V],[ae,re]=I[V];if(g.push(K,se,Q,K,i,Q),x.push(ae,0,re,ae,0,re),M.push(0,N[V],.15,N[V]),V<m){let fe=U+V*2;_.push(fe,fe+2,fe+1,fe+1,fe+2,fe+3)}}let Z=g.length/3;for(let V=0;V<=m;V++){let[K,se,Q]=R[V],[ae,re]=I[V];if(g.push(K,se,Q,K,i,Q),x.push(-ae,0,-re,-ae,0,-re),M.push(.85,N[V],1,N[V]),V<m){let fe=Z+V*2;_.push(fe,fe+1,fe+2,fe+1,fe+3,fe+2)}}}let F=new Fe;return F.setAttribute("position",new ve(g,3)),F.setAttribute("normal",new ve(x,3)),F.setAttribute("uv",new ve(M,2)),F.setIndex(_),{geo:F,curve:f,samples:y}}function qt(o,e,t,n,i,s,r,a,c,l=11){if(c){let g=r+.02,x=new C(new ne(n+.75,Math.max(.05,g*.94),i+.75),c);x.position.set(e,r-g*.5,t),x.rotation.y=s,x.receiveShadow=!0,o.add(x)}let h=new he(n,i);h.rotateX(-Math.PI/2);let u=h.attributes.uv,d=Math.max(1,n/l),f=Math.max(1,i/l);for(let g=0;g<u.count;g++)u.setXY(g,u.getX(g)*d,u.getY(g)*f);let p=a.clone();a.map&&(p.map=a.map.clone(),p.map.needsUpdate=!0,p.map.repeat.set(1,1)),a.normalMap&&(p.normalMap=a.normalMap.clone(),p.normalMap.needsUpdate=!0,p.normalMap.repeat.set(1,1)),a.roughnessMap&&(p.roughnessMap=a.roughnessMap.clone(),p.roughnessMap.needsUpdate=!0,p.roughnessMap.repeat.set(1,1));let m=new C(h,p);return m.position.set(e,r,t),m.rotation.y=s,m.receiveShadow=!0,o.add(m),m}function jr(o,e,t,n,i,s,r,a=!0){let c=new oe;c.position.set(e,0,t),c.rotation.y=s;let l=new C(new ne(n,.3,i),r.graniteWarm);l.position.y=.15,l.castShadow=!0,l.receiveShadow=!0,c.add(l);let h=new C(new ne(n-.85,.34,i-.85),r.roofGardenLawn);if(h.position.y=.18,h.receiveShadow=!0,c.add(h),a&&n>=5&&i>=5)for(let u of[-(i*.5-.85),i*.5-.85]){let d=new C(new ne(n-1.5,.52,.85),r.hedgeFoliage);d.position.set(0,.45,u),d.castShadow=!0,c.add(d)}o.add(c)}function dp(){let o=new oe,e=new k({color:1711394,roughness:.55}),t=new k({color:13187883,roughness:.4}),n=new C(new Mt(.42,12,10),e);n.scale.set(.75,.58,1.35),n.position.y=.14,o.add(n);let i=new C(new de(.065,.095,.58,8),e);i.position.set(0,.44,.36),i.rotation.x=.22,o.add(i);let s=new C(new Mt(.11,10,8),e);s.position.set(0,.72,.44),o.add(s);let r=new C(new bt(.045,.16,6),t);return r.rotation.x=Math.PI*.5,r.position.set(0,.71,.56),o.add(r),o}function Pi(o,e,t){let n=new oe,i=new k({color:o,roughness:.3,metalness:.28}),s=new k({color:1777187,roughness:.86});if(e==="bus"){let h=new C(new ne(2.5,1.45,10.4),i);h.position.y=1.1,h.castShadow=!0,n.add(h);let u=new C(new ne(2.44,1.35,10.2),t.graniteLight);u.position.y=2.35,u.castShadow=!0,n.add(u);let d=new C(new ne(2.48,1.05,9.4),t.curtainGlassCoated);d.position.y=2.25,n.add(d)}else if(e==="shuttle"){let h=new C(new ne(1.52,.62,4.7),i);h.position.y=.56,h.castShadow=!0,n.add(h);let u=new C(new ne(1.58,.12,4.5),t.graniteLight);u.position.y=2.08,u.castShadow=!0,n.add(u);for(let f of[-.7,.7])for(let p of[-1.9,0,1.9]){let m=new C(new ne(.06,1.25,.06),t.structuralSteelDark);m.position.set(f,1.45,p),n.add(m)}let d=new C(new ne(1.44,.95,.08),t.balconyGlass);d.position.set(0,1.35,2.15),n.add(d)}else{let h=new C(new ne(1.86,.68,4.6),i);h.position.y=.62,h.castShadow=!0,n.add(h);let u=new C(new ne(1.66,.58,2.4),t.curtainGlassCoated);u.position.set(0,1.18,-.15),n.add(u)}let r=e==="bus"?.48:e==="shuttle"?.28:.34,a=new de(r,r,.24,12);a.rotateZ(Math.PI/2);let c=e==="bus"?3.2:e==="shuttle"?1.55:1.42,l=e==="bus"?1.2:e==="shuttle"?.74:.9;for(let[h,u]of[[-l,c],[l,c],[-l,-c],[l,-c]]){let d=new C(a,s);d.position.set(h,r,u),n.add(d)}return n}function fp(o,e,t,n){let i=new oe,s=new C(new de(.055,.068,3.15,8),n.structuralSteelDark);s.position.y=1.58,s.castShadow=!0,i.add(s);let r=new C(new ne(.32,.24,.32),n.graniteWarm);r.position.y=.12,i.add(r);let a=new C(new ne(1.68,.84,.07),n.structuralSteelDark);a.position.y=2.74,a.castShadow=!0,i.add(a);let c=Cc(o,e,t);for(let l of[-1,1]){let h=new C(new he(1.6,.78),c);h.position.set(0,2.74,l*.042),l<0&&(h.rotation.y=Math.PI),i.add(h)}return i}function pp(o,e,t){let n=new oe,i=new C(new ne(9.6,.2,2.8),t.sidewalkTile);i.position.y=.1,i.receiveShadow=!0,n.add(i);for(let u of[-3.8,-1.2,1.2,3.8]){let d=new C(new ne(.14,2.85,.14),t.structuralSteelDark);d.position.set(u,1.5,-.85),d.castShadow=!0,n.add(d)}let s=new C(new ne(9.2,.14,2.35),t.titaniumSilverRoof);s.position.set(0,2.95,-.15),s.castShadow=!0,n.add(s);let r=new C(new ne(4.6,2.1,.06),t.balconyGlass);r.position.set(-1.3,1.45,-.85),n.add(r);let a=new C(new ne(2.35,1.65,.14),t.structuralSteelDark);a.position.set(2.45,1.55,-.85),n.add(a);let c=new C(new he(2.2,.62),De(o,e,"#1b4b82","#f8fafc"));c.position.set(2.45,1.92,-.76),n.add(c);let l=new C(new he(2.15,.82),t.shopfrontLit);l.position.set(2.45,1.18,-.76),n.add(l);let h=new C(new ne(3.4,.1,.44),t.teakTimber);h.position.set(-1.3,.62,-.42),h.castShadow=!0,n.add(h);for(let u of[-2.6,-1.3,0]){let d=new C(new ne(.1,.45,.36),t.structuralSteelDark);d.position.set(u,.35,-.42),n.add(d)}return n}function $r(o,e,t,n,i,s,r){let a=new oe;a.position.set(o,0,e),a.rotation.y=t;let c=new C(new ne(n+1.2,.16,i+1.2),r.curbGranite);c.position.y=.08,c.receiveShadow=!0,a.add(c);let l=r.parkingLotAsphalt.clone();l.map=r.parkingLotAsphalt.map.clone(),l.map.needsUpdate=!0,l.map.repeat.set(Math.max(1,Math.round(n/16)),1);let h=new C(new he(n,i),l);h.rotation.x=-Math.PI/2,h.position.y=.168,h.receiveShadow=!0,a.add(h);for(let m of[-1,1]){let g=new C(new ne(n,.58,.9),r.hedgeFoliage);g.position.set(0,.36,m*(i*.5+.65)),g.castShadow=!0,a.add(g)}let u=new C(new he(1.3,1.3),De("P","PARKING","#1b4b82","#ffffff"));u.position.set(-n*.5+1.2,2,i*.5+.5),a.add(u);let d=new C(new de(.05,.05,2,6),r.structuralSteelDark);d.position.set(-n*.5+1.2,1,i*.5+.46),a.add(d);let f=[15659766,3621201,9741240,1981023,7022391,2042167],p=Math.floor(n/3.1);for(let m=0;m<p;m++){let g=(m*7+s[m%s.length])%5;if(g<3){let x=Pi(f[(m+g)%f.length],"car",r);x.position.set(-n*.5+1.8+m*3.1,.17,-i*.28),a.add(x)}if((g+m)%3!==0){let x=Pi(f[(m*2+1)%f.length],"car",r);x.position.set(-n*.5+1.8+m*3.1,.17,i*.28),x.rotation.y=Math.PI,a.add(x)}}return a}function mp(o){let e=new oe,t=at.east-at.west;e.position.set((at.west+at.east)/2,0,at.z);let n=new k({color:14211279,roughness:.82}),i=new k({color:7899013,metalness:.56,roughness:.35});function s(r,a,c,l,h,u,d,f){let p=new C(new ne(a,c,l),f);p.position.set(h,u,d),r.add(p)}for(let r=0;r<40;r++){let a=Ai(r/40),c=Ai((r+1)/40),l=new oe;l.position.set(t*((r+.5)/40-.5),(a+c)/2,0),l.rotation.z=Math.atan2(c-a,t/40);let h=Math.hypot(t/40,c-a)+.009;s(l,h,.56,5.4,0,-.36,0,n),s(l,h,.09,5.02,0,-.044,0,o.teakTimber);for(let u of[-1,1])if(!(u===-1&&r>=6&&r<=9)){s(l,.053,1.12,.06,-h/2,.53,u*2.45,i);for(let d=1;d<=5;d++)s(l,h,.024,.024,0,d*.173,u*2.45,i);s(l,h,.085,.095,0,1.08,u*2.45,o.teakTimber)}if([4,9,14,25,30,35].includes(r))for(let u of[-1.88,1.88])s(e,.64,a,.68,l.position.x,a/2-.46,u,n);e.add(l)}for(let r of[-1,1]){let a=new C(new he(3.2,.63),De("\u535A \u96C5 \u6865","BOYA BRIDGE","#252c31","#f3eee1"));a.position.set(0,Ai(.5)-.35,r*2.74),r<0&&(a.rotation.y=Math.PI),e.add(a);for(let c=0;c<5;c++){let l=.76-.135*c;s(e,.62,l,5.6,r*(t/2+.3+c*.62),l/2,0,n)}}return e}function gp(o){let e=new oe,t=Ge.get("dexin-pavilion");e.position.set(t.meterPos.x,0,t.meterPos.z);let n=new k({color:7882296,roughness:.64}),i=new C(new de(7.4,7.4,.58,40),o.teakTimber);i.position.y=.47,e.add(i);let s=new C(new ne(4.6,.5,10),o.teakTimber);s.position.set(0,.51,8),e.add(s);for(let x=0;x<32;x++){let M=x*Math.PI/16;if(Math.cos(M)>.91)continue;let _=new oe;_.position.set(7.12*Math.sin(M),.76,7.12*Math.cos(M)),_.rotation.y=M;let y=new C(new de(.045,.05,1.1,8),o.structuralSteelDark);y.position.y=.55,_.add(y);for(let E=1;E<=5;E++){let v=new C(new ne(1.45,E===5?.085:.035,.06),E===5?o.teakTimber:o.structuralSteelDark);v.position.y=.21*E,_.add(v)}e.add(_)}for(let x=-8;x<=8;x++){let M=new C(new ne(.245,.046,5.5),o.teakTimber);M.position.set(.25*x,.785,9.15),e.add(M)}for(let x of[-1,1]){for(let M=0;M<=3;M++){let _=new C(new de(.045,.045,1.1,8),o.structuralSteelDark);_.position.set(x*2.16,1.3,7+M*1.03),e.add(_)}for(let M=1;M<=5;M++){let _=new C(new ne(.06,M===5?.09:.028,3.25),M===5?n:o.structuralSteelDark);_.position.set(x*2.16,.76+.21*M,8.52),e.add(_)}}let r=new C(new de(6.4,6.8,.28,6),o.graniteWarm);r.position.y=.68,r.receiveShadow=!0,e.add(r);let a=new C(new de(5.8,6.1,.26,6),o.graniteLight);a.position.y=.94,a.receiveShadow=!0,e.add(a);for(let x=0;x<6;x++){let M=x/6*Math.PI*2,_=Math.cos(M)*4.65,y=Math.sin(M)*4.65,E=new C(new de(.34,.4,.28,12),o.graniteLight);E.position.set(_,1.2,y),e.add(E);let v=new C(new de(.23,.25,3.65,12),n);if(v.position.set(_,3.12,y),v.castShadow=!0,e.add(v),x!==0&&x!==1&&x!==4){let w=M+Math.PI/6,R=new C(new ne(3.85,.14,.48),o.teakTimber);R.position.set(Math.cos(w)*4.02,1.54,Math.sin(w)*4.02),R.rotation.y=-w+Math.PI/2,e.add(R);let I=new C(new ne(3.85,.42,.1),n);I.position.set(Math.cos(w)*4.24,1.85,Math.sin(w)*4.24),I.rotation.y=-w+Math.PI/2,I.rotation.x=.16,e.add(I)}let S=M+Math.PI/6,T=new C(new ne(4.65,.34,.24),n);T.position.set(Math.cos(S)*4.02,4.78,Math.sin(S)*4.02),T.rotation.y=-S+Math.PI/2,e.add(T)}let c=new C(new de(.32,.42,.72,10),o.graniteWarm);c.position.y=1.42,e.add(c);let l=new C(new de(1.05,1.05,.12,16),o.graniteLight);l.position.y=1.82,l.castShadow=!0,e.add(l);for(let x=0;x<4;x++){let M=x/4*Math.PI*2+.4,_=new C(new de(.28,.24,.46,10),o.graniteWarm);_.position.set(Math.cos(M)*1.75,1.3,Math.sin(M)*1.75),e.add(_)}let h=new k({color:6767927,roughness:.58,metalness:.18}),u=new k({color:6899247,roughness:.28,metalness:.72}),d=new C(new de(3.85,6.25,1.35,6),h);d.position.y=5.56,d.rotation.y=Math.PI/6,d.castShadow=!0,e.add(d);for(let x=0;x<6;x++){let M=x/6*Math.PI*2,_=new C(new ne(2.81,.13,.17),n);_.position.set(Math.cos(M)*5.05,5.61,Math.sin(M)*5.05),_.rotation.y=-M,_.rotation.z=-.51,e.add(_);let y=new oe;y.rotation.y=Math.PI/3*x,y.position.set(2.69*Math.sin(y.rotation.y),7.03,2.69*Math.cos(y.rotation.y));for(let E=-3;E<=3;E++){let v=new C(new ne(.09,1.72,.1),n);v.position.x=E*.51,y.add(v)}for(let E of[-1,1]){let v=new C(new ne(2.16,.085,.14),n);v.rotation.z=E*.8,y.add(v)}e.add(y)}let f=new C(new bt(4.23,1.85,6),h);f.position.y=8.78,f.rotation.y=Math.PI/6,f.castShadow=!0,e.add(f);let p=new C(new Mt(.32,10,8),u);p.position.y=9.72,e.add(p);let m=new C(new bt(.18,.62,8),u);m.position.y=10.1,e.add(m);let g=new C(new he(2.45,.78),De("\u5FB7 \u99A8 \u4EAD","","#20382f","#f8d88c"));return g.position.set(0,4.54,4.19),e.add(g),e}function yp(o){let e=new oe;e.position.set(404,0,-220),e.rotation.y=-.65;let t=22,n=4.6;for(let s of[-1,1]){let r=new C(new de(5.6,6,.24,16),o.warmSandstonePlaza);r.position.set(s*(t*.5+1.8),.12,0),r.receiveShadow=!0,e.add(r);let a=new C(new ne(2.6,.76,n+1.2),o.graniteWarm);a.position.set(s*(t*.5-.5),.38,0),a.castShadow=!0,e.add(a)}let i=10;for(let s=0;s<i;s++){let r=s/i,a=(s+1)/i,c=(r-.5)*t,l=(a-.5)*t,h=.58+.86*Math.sin(Math.PI*r),u=.58+.86*Math.sin(Math.PI*a),d=Math.hypot(l-c,u-h)+.06,f=Math.atan2(u-h,l-c),p=new oe;p.position.set((c+l)*.5,(h+u)*.5,0),p.rotation.z=f;let m=new C(new ne(d,.32,n+.7),o.graniteWarm);m.position.y=-.18,m.castShadow=!0,p.add(m);let g=new C(new ne(d,.14,n),o.teakTimber);g.receiveShadow=!0,p.add(g);for(let x of[-1,1]){let M=new C(new ne(d,.18,.38),o.graniteLight);M.position.set(0,.02,x*(n*.5+.15)),p.add(M);let _=new C(new ne(d,.1,.16),o.graniteLight);_.position.set(0,.92,x*(n*.5+.22)),p.add(_);let y=new C(new ne(d*.82,.48,.08),o.graniteWarm);y.position.set(0,.48,x*(n*.5+.22)),p.add(y);let E=new C(new ne(.22,1.04,.22),o.graniteLight);E.position.set(-d*.48,.52,x*(n*.5+.22)),p.add(E)}e.add(p)}for(let s of[-t*.44,t*.44])for(let r of[-(n*.5+.22),n*.5+.22]){let a=new C(new de(.05,.06,1.65,8),o.structuralSteelDark);a.position.set(s,1.45,r),e.add(a);let c=new C(new Mt(.18,10,8),o.streetLampEmissive);c.position.set(s,2.32,r),e.add(c)}return e}function xp(o,e,t,n,i,s,r){let a=new oe;a.position.set(o,0,e),a.rotation.y=t;let c=i*.5+s+.48;for(let l of[-1,1]){let h=new C(new ne(.36,.34,n),r.graniteWarm);h.position.set(l*c,.25,0),h.castShadow=!0,a.add(h);let u=new C(new ne(.24,.82,n-.4),r.graniteLight);u.position.set(l*c,.78,0),u.castShadow=!0,a.add(u);for(let d of[-n*.5,0,n*.5]){let f=new C(new ne(.36,1.06,.36),r.graniteWarm);f.position.set(l*c,.68,d),f.castShadow=!0,a.add(f)}}return a}function _p(o,e,t,n,i){let s=new oe,r=(l,h,u)=>{for(let y of[-1,1]){let{geo:E,curve:v}=Zt({pts2d:l,width:1.35,yTop:.44,yBottom:-.22,lateralOffset:y*(h*.5+.62),isSmooth:!0,uvTileLength:5,depressAtCarriageways:n,depressTargetY:-.16,depressExtraMargin:3.6}),S=new C(E,e.graniteWarm);if(S.castShadow=!0,S.receiveShadow=!0,s.add(S),u){let T=v.getLength(),w=Math.floor(T/6.5);for(let R=1;R<w;R++){let I=R/w,N=v.getPoint(I),F=v.getTangent(I).setY(0).normalize(),U=-F.z,Z=F.x,V=N.x+U*y*(h*.5+.95),K=N.z+Z*y*(h*.5+.95);if(Xt(V,K,11)<11||Math.hypot(V-404,K+220)<9||Math.hypot(V-368,K+202)<7.5||ul(V,K,n,4.8))continue;let Q=new C(new ne(.2,.78,.2),e.graniteLight);Q.position.set(V,.82,K),s.add(Q);let ae=new C(new ne(.12,.1,6.2),e.graniteWarm);ae.position.set(V+F.x*3,1.08,K+F.z*3),ae.rotation.y=Math.atan2(F.x,F.z),s.add(ae)}}}let{geo:d}=Zt({pts2d:l,width:h+.4,yTop:.13,yBottom:-.24,isSmooth:!0,uvTileLength:8,depressAtCarriageways:n,depressTargetY:-.22,depressExtraMargin:3.8}),f=new C(d,e.lakeShallowBed);s.add(f);let{geo:p,curve:m}=up(l,h,.23,n),g=new C(p,e.streamWater);s.add(g);let x=new k({color:4024368,roughness:.88}),M=m.getLength(),_=Math.floor(M/24);for(let y=1;y<_;y++){let E=m.getPoint(y/_);if(Xt(E.x,E.z,6)<6||ul(E.x,E.z,n,5.5))continue;let v=m.getTangent(y/_).setY(0).normalize(),S=y%2===0?1:-1,T=E.x-v.z*S*(h*.41),w=E.z+v.x*S*(h*.41),R=new C(new bt(.75,1.25,6),x);R.position.set(T,.68,w),s.add(R);let I=new C(new zn(.55,0),e.graniteWarm);I.scale.set(1.3,.65,1),I.position.set(T-v.z*S*.35,.42,w+v.x*S*.35),s.add(I)}};r(Kr,9.6,!0),r(dl,9.8,!1),r(fl,8.4,!0),ut(s,"heyiwei-stream",t),o.add(s);let a=yp(e);ut(a,"julan-bridge",t),o.add(a);let c=[[-150,-321,-.45,16,14,2],[-256,-445,-.9,19,22,3],[376,-159,1.12,16,14,2]];for(let[l,h,u,d,f,p]of c)o.add(xp(l,h,u,d,f,p,e)),i&&i.addBoxCollider(l,h,f+p*2+1.5,d+6,u,.16,!0,-.2)}function r0(o,e,t,n){let i=[],s=[],r=new C(new he(7500,7500),e.pearlRiverWater);r.rotation.x=-Math.PI/2,r.position.set(150,-1.35,120),o.add(r);let a=bi,c=new ct;a.forEach(([b,B],te)=>{te===0?c.moveTo(b,-B):c.lineTo(b,-B)}),c.closePath();let l=new On(c,{depth:1.45,bevelEnabled:!0,bevelThickness:.25,bevelSize:1.8,bevelSegments:2});l.rotateX(-Math.PI/2),l.computeBoundingBox();let h=l.boundingBox?l.boundingBox.max.y:1.7;l.translate(0,-h-.02,0);let u=l.attributes.position,d=new Float32Array(u.count*2);for(let b=0;b<u.count;b++)d[b*2]=u.getX(b)*8e-4,d[b*2+1]=u.getZ(b)*8e-4;l.setAttribute("uv",new Be(d,2));let f=new C(l,e.terrainLawn);f.receiveShadow=!0,o.add(f);let p=bi.slice(9).reverse();for(let b of[[[-3500,1010],[-1360,970],[-590,956],[0,918],[538,951],[1760,870],[3400,650],[3400,3500],[-3500,3500]],[[-3500,-3500],[-67,-3500],[-414,-1382],[-735,-818],[-1150,-461],[-1510,-330],[-3500,160]]]){let B=new sn(new ct(b.map(([te,me])=>new G(te,-me))));B.rotateX(-Math.PI/2),o.add(new C(B,new k({color:6584409,roughness:1})))}let{geo:m}=Zt({pts2d:p,width:3.6,yTop:.22,yBottom:-.04,uvTileLength:8}),g=new C(m,e.curbGranite);g.receiveShadow=!0,o.add(g),qt(o,0,61,86,68,0,.09,e.plazaInlayGranite,e.curbGranite,8),qt(o,-76,17,12,55,0,.084,e.warmSandstonePlaza),qt(o,0,126,35,77,0,.08,e.plazaInlayGranite);for(let b of[-27,27])jr(o,b,113,8,49,0,e,!0);for(let b=-6;b<=6;b++){let B=new C(new Mt(.36,12,8),e.graniteWarm);B.position.set(b*2.8,.47,151),o.add(B)}for(let b=0;b<32;b++){let B=b*Math.PI/16;if(Math.cos(B)>.89)continue;let te=new C(new _t(1,1),e.hedgeFoliage);te.position.set(-80+16*Math.cos(B),.86,92+14.4*Math.sin(B)),te.scale.set(2.2,1.3+.37*Math.cos(b*3),2.3),te.castShadow=!0,o.add(te)}let x=new C(new de(14,14,.19,36),e.granitePlaza);x.position.set(-80,.095,92),o.add(x);let M=new oe;M.position.set(-182,0,41);let _=new C(new de(6.8,7.4,.26,8),e.plazaInlayGranite);_.position.y=.13,_.receiveShadow=!0,M.add(_);let y=new C(new ne(2.4,2.2,2.4),e.graniteWarm);y.position.y=1.24,y.castShadow=!0,M.add(y);let E=new k({color:3880236,roughness:.42,metalness:.65}),v=new C(new de(.55,.72,2.65,14),E);v.position.y=3.64,v.castShadow=!0,M.add(v);let S=new C(new Mt(.36,12,10),E);S.position.y=5.2,S.castShadow=!0,M.add(S),o.add(M);let T=new oe;T.position.set(4,0,249),T.rotation.y=Xe,qt(T,0,0,112,142,0,.082,e.plazaInlayGranite,e.curbGranite,13);for(let b of[-29,29])for(let B of[-31,31])jr(T,b,B,19,49,0,e,!0);o.add(T),qt(o,11,276,248,92,Xe,.078,e.plazaInlayGranite,e.curbGranite,14),jr(o,-42,314,24,12,Xe,e,!0),jr(o,64,314,24,12,Xe,e,!0),qt(o,22,456,86,40,Xe,.086,e.plazaInlayGranite,e.curbGranite,11);let w=new oe;w.position.set(16.5,0,368),w.rotation.y=Xe,qt(w,0,0,56,52,0,.078,e.granitePlaza,e.curbGranite,10);let R=new C(new de(16,17,.36,36),e.graniteWarm);R.position.y=.18,R.receiveShadow=!0,w.add(R);let I=new C(new de(13.8,13.8,.44,36),e.hedgeFoliage);I.position.y=.22,w.add(I);let N=new C(new de(9.5,9.5,.5,32),e.bougainvilleaFlower);N.position.y=.25,w.add(N);let F=new C(new ne(4.2,.85,4.2),e.graniteLight);F.position.y=.62,w.add(F);let U=new C(new de(.08,.16,18.5,10),e.titaniumSilverRoof);U.position.y=9.8,U.castShadow=!0,w.add(U);let Z=new C(new ne(2.8,1.85,.06),new k({color:13114661,roughness:.6}));Z.position.set(1.45,17.8,0),w.add(Z),o.add(w);let V=new oe;V.position.set(102,0,248),qt(V,0,0,22,22,0,.084,e.warmSandstonePlaza,e.curbGranite,7);let K=new C(new de(4.2,4.8,.65,24),e.graniteWarm);K.position.y=.32,V.add(K);let se=new C(new Mt(2.05,20,16),e.graniteLight);se.position.y=2.85,se.castShadow=!0,V.add(se);let Q=new C(new hs(2.55,.38,10,32,Math.PI*1.45),e.crimsonCorridor);Q.position.y=2.85,Q.rotation.set(.58,.35,-.42),Q.castShadow=!0,V.add(Q),o.add(V);for(let b of["commercial-center","gymnasium","north-stadium","juyuan-canteen","lanyuan-canteen","meiyuan-canteen","wenqing","wenxin","wenjun-east","wenjun-west","wenyi","science-north","science-south","innovation-bldg"]){let B=Ge.get(b);qt(o,B.meterPos.x,B.meterPos.z,B.dimensions.length+12,B.dimensions.width+12,B.rotationY,.058,e.courtyardPaver,e.curbGranite,12)}let ae=new Map,re=[],fe=[];for(let b of Cs){if(b.id==="culture-gallery-walk")continue;let B=b.isCurveSmooth!==!1,te=b.type==="pedestrian_axis"?e.plazaInlayGranite:b.type==="warm_plaza_walk"?e.warmSandstonePlaza:b.type==="campus_walkway"?e.brickWalkway:b.type==="concrete_lane"?e.concreteRoad:b.type==="greenway"?e.greenwayRedAsphalt:b.type==="municipal_arterial"||b.type==="municipal_ring"?e.asphaltArterial:e.asphaltCampus,me=b.type==="municipal_arterial"?.148:b.type==="municipal_ring"?.142:b.type==="campus_main"?.136:b.type==="campus_loop"?.132:b.type==="greenway"?.152:b.type==="warm_plaza_walk"?.124:b.type==="campus_walkway"?.12:b.type==="concrete_lane"?.116:.112,{geo:xe,curve:_e,samples:we}=Zt({pts2d:b.points,width:b.width,yTop:me,yBottom:-.02,isSmooth:B,uvTileLength:b.type==="campus_walkway"||b.type==="warm_plaza_walk"?8:b.type==="concrete_lane"?11:b.type==="greenway"?10:Math.max(16,b.width*1.4)}),Me=new C(xe,te);if(Me.receiveShadow=!0,o.add(Me),ae.set(b.id,_e),re.push({id:b.id,halfWidth:b.width*.5,samples:we}),fe.push({road:b,yRoad:me}),b.hasMedian){let Ne=b.width>=30?3.6:2,{geo:Ke}=Zt({pts2d:b.points,width:Ne+.45,yTop:me+.15,yBottom:me,isSmooth:B,uvTileLength:6}),ot=new C(Ke,e.curbGranite);ot.castShadow=!0,ot.receiveShadow=!0,o.add(ot);let{geo:un}=Zt({pts2d:b.points,width:Ne,yTop:me+.24,yBottom:me+.12,isSmooth:B,uvTileLength:12}),dn=new C(un,e.hedgeFoliage);dn.receiveShadow=!0,o.add(dn)}}for(let{road:b,yRoad:B}of fe){let te=b.isCurveSmooth!==!1,me=b.sidewalkWidth??0;if(b.hasCurb){let _e=B+.058;for(let we of[-1,1]){let{geo:Me}=Zt({pts2d:b.points,width:.3,yTop:_e,yBottom:-.02,lateralOffset:we*(b.width*.5+.15),isSmooth:te,uvTileLength:4,depressAtCarriageways:re,selfRoadId:b.id}),Ne=new C(Me,e.curbGranite);Ne.castShadow=!0,Ne.receiveShadow=!0,o.add(Ne)}}if(me>.2){let xe=B+.048,_e=b.hasCurb?.3:0;for(let we of[-1,1]){let{geo:Me}=Zt({pts2d:b.points,width:me,yTop:xe,yBottom:-.02,lateralOffset:we*(b.width*.5+_e+me*.5),isSmooth:te,uvTileLength:5,depressAtCarriageways:re,selfRoadId:b.id}),Ne=new C(Me,e.sidewalkTile);Ne.receiveShadow=!0,o.add(Ne)}}}let $=new Map;for(let b of Cs)if(b.type==="municipal_arterial"||b.type==="municipal_ring"||b.type==="campus_main"||b.type==="campus_loop")for(let[te,me]of[b.points[0],b.points[b.points.length-1]]){let xe=`${Math.round(te/5)*5}_${Math.round(me/5)*5}`,_e=$.get(xe);_e?(_e.count+=1,_e.maxW=Math.max(_e.maxW,b.width)):$.set(xe,{x:te,z:me,maxW:b.width,count:1})}for(let b of $.values()){let B=b.count>=2?b.maxW*.78:b.maxW*.54,te=new C(new de(B,B,.133,28),e.asphaltPlain);te.position.set(b.x,.0665,b.z),te.receiveShadow=!0,o.add(te)}let ue=new Set(["library-main","culture-gallery","zhishan-lake","heyiwei-stream","dexin-pavilion","boya-bridge","julan-bridge","zhonghuan-overpass","east-zhonghuan-overpass","motto-tower","main-gate","west-gate","south1-gate","xue4-gate"]);for(let b of Ts){if(ue.has(b.id))continue;let B=new C(new he(b.dimensions.length+18,b.dimensions.width+18),e.treeShadowAo);if(B.rotation.x=-Math.PI/2,B.rotation.z=-b.rotationY,B.position.set(b.meterPos.x,.032,b.meterPos.z),o.add(B),b.zone!=="living_dorm"){let we=Math.min(b.dimensions.length*.96,b.dimensions.length+10),Me=Math.min(b.dimensions.width*.96,b.dimensions.width+10);qt(o,b.meterPos.x,b.meterPos.z,we,Me,b.rotationY,.082,b.zone==="commerce_service"?e.warmSandstonePlaza:e.granitePlaza,e.curbGranite,9)}let te=s0(b.id);if(!te)continue;let me=te.x,xe=te.z,_e=1/0;for(let we of re)if(!(we.id==="middle-ring-west"||we.id==="outer-ring-west"||we.id==="riverside-greenway"))for(let[Me,Ne]of we.samples){let Ke=Math.hypot(Me-te.x,Ne-te.z);Ke<_e&&(_e=Ke,me=Me,xe=Ne)}if(_e>3&&_e<72&&b.zone!=="living_dorm"){let we=b.priority===1?10.2:7.4,{geo:Me}=Zt({pts2d:[[b.meterPos.x*.25+te.x*.75,b.meterPos.z*.25+te.z*.75],[te.x,te.z],[me,xe]],width:we,yTop:.114,yBottom:-.02,isSmooth:!1,uvTileLength:7}),Ne=new C(Me,b.zone==="living_canteen"?e.concreteRoad:e.warmSandstonePlaza);Ne.receiveShadow=!0,o.add(Ne)}}for(let b of Qc){let B=new C(new he(b.width,b.length),e.crosswalkMarking);B.rotation.x=-Math.PI/2,B.rotation.z=b.rotY,B.position.set(b.x,.156,b.z),B.receiveShadow=!0,o.add(B)}for(let b of e0){let B=new C(new he(b.width,b.length),e.fireLaneMarking);B.rotation.x=-Math.PI/2,B.rotation.z=b.rotY,B.position.set(b.x,.146,b.z),B.receiveShadow=!0,o.add(B)}let ye=new k({color:1843238,roughness:.78}),Se=new k({color:14458920,roughness:.65});for(let b of t0){let B=new oe;B.position.set(b.x,.138,b.z),B.rotation.y=b.rotY;let te=Math.max(6,Math.floor(b.width/.85)),me=b.width/te;for(let xe=0;xe<te;xe++){let _e=new C(new ne(me*.94,.055,.38),xe%2===0?Se:ye);_e.position.set(-b.width*.5+(xe+.5)*me,.025,0),_e.castShadow=!0,B.add(_e)}o.add(B)}for(let b of n0){let B=fp(b.roadName,b.enName,b.dirHint,e);B.position.set(b.x,.12,b.z),B.rotation.y=b.rotY,o.add(B)}for(let b of i0){let B=pp(b.stationName,b.routesLabel,e);B.position.set(b.x,.12,b.z),B.rotation.y=b.rotY,o.add(B)}o.add($r(-136,260,.046,28,15,[1,3,2,4],e)),o.add($r(-205,-158,.14,31,15,[2,1,4,0],e)),o.add($r(206,-482,-.35,30,14,[0,2,3,1],e)),o.add($r(658,-204,.05,28,15,[3,0,2,1],e));let pe=Ct.map(([b,B])=>new G(b,-B)),L=hp(pe,[...Ct,Ct[0]],0,0,6),D=Jc(L,e.lakeWater.normalMap);D.userData.buildingId="zhishan-lake",t.push(D),o.add(D);let W=new sn(new ct(kr.map(([b,B])=>new G(b,-B))));W.rotateX(-Math.PI/2);let ee=new C(W,e.pearlRiverWater);ee.position.y=.231,o.add(ee);for(let b of[Ct,kr,Ti]){let{geo:B}=Zt({pts2d:[...b,b[0]],width:1.15,yTop:.38,yBottom:-.08,isSmooth:!1}),te=new C(B,e.curbGranite);te.receiveShadow=!0,o.add(te)}let j=mp(e);ut(j,"boya-bridge",t),o.add(j);let J=gp(e);ut(J,"dexin-pavilion",t),o.add(J),_p(o,e,t,re,n);let z=[[-48,-121,12,14,.1,0],[-45,-124,10,12,.1,.46],[-120,83,8,15,-.1,1.8],[-122,86,7,13,-.1,2.3]];for(let[b,B,te,me,xe,_e]of z){let we=dp();we.position.set(b,.245,B),o.add(we),i.push({group:we,centerX:b,centerZ:B,radiusX:te,radiusZ:me,speed:xe,phase:_e})}let O=ae.get("middle-ring-west"),X=ae.get("outer-ring-west"),ie=ae.get("guangda-road"),Y=ae.get("campus-ring-south");if(O)for(let[b,B,te,me,xe]of[[.12,.015,3104080,"bus",6.2],[.52,-.014,3889528,"bus",-6.2],[.28,.024,4937059,"car",9.8],[.74,-.022,13358561,"car",-9.8]]){let _e=Pi(te,me,e);o.add(_e),s.push({mesh:_e,path:O,t:b,speedT:B,laneOffset:xe})}if(X)for(let[b,B,te,me,xe]of[[.22,.013,8142648,"bus",4.8],[.64,-.019,3359061,"car",-4.8]]){let _e=Pi(te,me,e);o.add(_e),s.push({mesh:_e,path:X,t:b,speedT:B,laneOffset:xe})}if(ie){let b=Pi(2054771,"shuttle",e);o.add(b),s.push({mesh:b,path:ie,t:.18,speedT:.014,laneOffset:3.1})}if(Y){let b=Pi(8924216,"shuttle",e);o.add(b),s.push({mesh:b,path:Y,t:.35,speedT:.011,laneOffset:2.8})}return{swans:i,traffic:s,carriagewaySamples:re}}function a0(o){let e=793,t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,n=document.createElement("canvas");n.width=n.height=256;let i=n.getContext("2d");for(let f=0;f<15;f++){let p=(t()-.5)*2.55,m=56+t()*105;i.save(),i.translate(128,172),i.rotate(p),i.strokeStyle="#5d572e",i.lineWidth=1.4,i.beginPath(),i.moveTo(0,0),i.lineTo(0,-m),i.stroke();for(let g=0;g<19;g++){let x=(g+1)/20;i.save(),i.translate(0,-m*x),i.rotate((g%2?1:-1)*(.53+t()*.94)),i.fillStyle="hsl("+(79+t()*27)+",35%,"+(18+22*x+t()*21)+"%)",i.beginPath(),i.ellipse(0,-10,3+t()*4,9+t()*6,0,0,Math.PI*2),i.fill(),i.restore()}i.restore()}let s=new be(n);s.colorSpace=ge;let r={value:0},a=new bn({map:s,alphaTest:.29,side:et,emissive:1515530,emissiveMap:s});a.onBeforeCompile=f=>{f.uniforms.uTime=r,f.vertexShader=`uniform float uTime;
`+f.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 p=instanceMatrix[3].xyz+position;
      transformed.xz+=vec2(.075,.031)*uv.y*sin(uTime*1.75+p.z*.35+p.x*.6+p.y);
    `)};let c=new _t(1,0);c.scale(5.3,3.6,5);let l=new ce(5796921);c.setAttribute("color",new ve(Array.from({length:c.attributes.position.count},()=>l.toArray()).flat(),3));let h=[];function u(f){let p=[],m=f.geometry.attributes.position;f.removeFromParent();for(let M=0;M<85;M++){let _=Math.floor(t()*m.count),y=new A().fromBufferAttribute(m,_),E=1.7+t()*1.25,v=new he(E,E);v.rotateX((t()-.5)*2.5).rotateY(t()*6.28),v.translate(y.x,y.y,y.z);let S=v.attributes.normal;y.y+=2.5,y.normalize();for(let T=0;T<4;T++)S.setXYZ(T,y.x,y.y,y.z);p.push(v)}let g=rt(p,!1),x=new Map;for(let M=0;M<f.count;M++){let _=new Ee;f.getMatrixAt(M,_);let y=[Math.round(_.elements[12]/120),Math.round(_.elements[14]/120)].join(",");x.has(y)||x.set(y,[]),x.get(y).push(_)}for(let[M,_]of x){let y=new Le(f.geometry,f.material,_.length);_.forEach((T,w)=>y.setMatrixAt(w,T)),y.castShadow=y.receiveShadow=!0,o.add(y);let[E,v]=M.split(",").map(Number),S=new Le(g,a,_.length);_.forEach((T,w)=>S.setMatrixAt(w,T)),S.receiveShadow=!1,o.add(S),h.push({mass:y,full:f.geometry,mesh:S,x:E*120,z:v*120})}}function d(f,p,m){r.value=m;for(let{mesh:g,mass:x,full:M,x:_,z:y}of h){let E=(f.x-_)**2+(f.z-y)**2+f.y**2;g.visible=E<(p+70)**2,x.geometry=E<(p*1.8+150)**2?M:c}}return{attach:u,update:d}}function Jr(o,e,t){let n=1/0;for(let i=0;i<t.length-1;i++){let[s,r]=t[i],[a,c]=t[i+1];if(o<Math.min(s,a)-32||o>Math.max(s,a)+32||e<Math.min(r,c)-32||e>Math.max(r,c)+32)continue;let l=a-s,h=c-r,u=o-s,d=e-r,f=l*l+h*h,p=f>1e-4?(u*l+d*h)/f:0;p<0?p=0:p>1&&(p=1);let m=o-(s+p*l),g=e-(r+p*h),x=m*m+g*g;x<n&&(n=x)}return Math.sqrt(n)}function ml(o){let e=o==="kapok"?[[0,2.8,0,2.4,.55],[-2.6,.9,1.1,2.2,.48],[2.7,1.1,-.9,2.25,.48],[.4,.7,2.5,2.1,.48],[-.6,-.9,-2.4,2.2,.5],[1.9,-1.1,1.7,2.05,.48]]:o==="bauhinia"?[[0,.2,0,3.1,.74],[-2.1,-.4,1.4,2.35,.7],[2.2,-.35,.9,2.4,.72],[.4,-.3,-2.1,2.3,.68],[-.4,1.65,-.2,2.2,.66]]:[[0,.35,0,3.85,.66],[-2.7,-.35,1.4,2.95,.62],[2.8,-.3,1.2,3,.64],[.8,-.35,-2.5,2.9,.62],[-2.2,-.25,-2.1,2.7,.64],[.3,1.85,.2,2.75,.6]],t=[],n=new ce(o==="kapok"?3490330:o==="bauhinia"?3886133:2044699),i=new ce(o==="kapok"?5466160:o==="bauhinia"?5599540:4743981),s=new ce(o==="kapok"?9611851:o==="bauhinia"?8756557:7967305);for(let[r,a,c,l,h]of e){let u=new _t(l,1),d=u.attributes.position,f=new Float32Array(d.count*3);for(let m=0;m<d.count;m++){let g=d.getX(m),x=d.getY(m)*h,M=d.getZ(m),_=1+.14*Math.sin(g*1.9+c)+.12*Math.cos(x*2.2+r)+.1*Math.sin(M*2.5);g=g*_+r,x=x*_+a,M=M*_+c,d.setXYZ(m,g,x,M);let y=Ae.clamp((x+2.6)/6.2,0,1),E=new ce;y<.45?E.lerpColors(n,i,y/.45):E.lerpColors(i,s,(y-.45)/.55),f[m*3]=E.r,f[m*3+1]=E.g,f[m*3+2]=E.b}u.setAttribute("color",new Be(f,3));let p=u.attributes.normal;for(let m=0;m<d.count;m++){let g=new A(d.getX(m)-r,(d.getY(m)-a)/h,d.getZ(m)-c).normalize();p.setXYZ(m,g.x,g.y,g.z)}t.push(u)}return rt(t,!1)}function Mp(){let o=new de(.19,.33,4.6,7);o.translate(0,2.3,0);let e=new de(.16,.26,2.5,6);e.rotateZ(.52),e.translate(-.72,4.4,.15);let t=new de(.16,.24,2.3,6);t.rotateZ(-.48),t.rotateY(1),t.translate(.64,4.3,-.35);let n=new de(.06,.12,1.8,5);return n.rotateZ(.28),n.translate(-.24,.9,.25),rt([o,e,t,n],!1)}function Ep(){let o=new de(.28,.48,7.6,7);o.translate(0,3.8,0);let e=new de(.14,.2,2.6,5);e.rotateZ(.72),e.translate(-.85,6.2,0);let t=new de(.14,.2,2.5,5);return t.rotateZ(-.7),t.rotateY(1.8),t.translate(.75,6.5,-.45),rt([o,e,t],!1)}function vp(){let o=new de(.24,.38,9.5,8);o.translate(0,4.75,0);let e=new de(.22,.24,1.8,8);e.translate(0,10.3,0);let t=[];for(let n=0;n<10;n++){let i=n/10*Math.PI*2,s=n%2===0?.55:.85,r=new he(1.1,4.35,4,18),a=r.attributes.position;for(let c=0;c<a.count;c++){let l=a.getY(c)/4.35+.5,h=a.getX(c),u=Math.pow(Math.sin(Math.PI*l),.52);a.setXYZ(c,h*u,3.8*l-(4.3+s*2.4)*l*l-Math.abs(h)*.4,4.2*l+Math.abs(h)*.45)}r.computeVertexNormals(),r.rotateY(i),r.translate(0,11.1,0),t.push(r)}return{trunk:rt([o,e],!1),fronds:rt(t,!1)}}function Sp(o,e,t,n){let i=new oe;for(let c of[-1.85,1.85]){let l=new C(new ne(.14,2.55,.14),n.structuralSteelDark);l.position.set(c,1.28,0),l.castShadow=!0,i.add(l)}let s=new C(new ne(3.6,1.38,.18),n.structuralSteelDark);s.position.y=1.68,s.castShadow=!0,i.add(s);let r=new C(new ne(4.2,.12,.88),n.titaniumSilverRoof);r.position.y=2.56,r.castShadow=!0,i.add(r);let a=vt(o,e,t,"#ffffff","#ffd166");for(let c of[-1,1]){let l=new C(new he(3.38,1.18),a);l.position.set(0,1.68,c*.1),c<0&&(l.rotation.y=Math.PI),i.add(l)}return i}function o0(o,e,t=[],n=[]){let i=a0(o),s=[],r=[],a=[],c=[],l=[],h=[],u=[],d=[],f=[],p=[],m=(L,D)=>!!(Jr(L,D,Kr)<9.2||Jr(L,D,dl)<9.2||Jr(L,D,fl)<8.4||Ri(L,D)||!wi(L,D,bi)||Math.abs(L-22)<19&&D>457&&D<511||Math.abs(L-786)<16&&D>45&&D<90||Math.abs(L+205)<22&&Math.abs(D-38)<11||Math.hypot(L+80,D-92)<13||Math.hypot(L+143,D+17)<12||Math.abs(D+5)<4&&L<-68&&L>-158||Math.hypot(L-404,D+220)<16||L>-58&&L<62&&D>22&&D<82||Math.abs(L-8)<16&&D>80&&D<455||Math.hypot(L-16.5,D-368)<26),g=(L,D,W=5.5)=>{let ee=W>=3.5?12.5:5+W;if(m(L,D)||Xt(L,D,ee)<ee||Math.abs(L+86)<30+W&&Math.abs(D+286)<31+W)return!0;for(let j of Ts){if(Yt[j.id]){if(Yt[j.id].some(([,b,B,te])=>Math.abs((L-b)*Math.cos(te)-(D-B)*Math.sin(te))<33+W&&Math.abs((L-b)*Math.sin(te)+(D-B)*Math.cos(te))<23+W))return!0;continue}if(j.id==="culture-gallery"||j.id==="zhishan-lake"||j.id==="heyiwei-stream")continue;let J=L-j.meterPos.x,z=D-j.meterPos.z,O=Math.cos(-j.rotationY),X=Math.sin(-j.rotationY),ie=Math.abs(J*O+z*X),Y=Math.abs(-J*X+z*O);if(ie<j.dimensions.length*.5+W&&Y<j.dimensions.width*.5+W)return!0}return!1},x=(L,D,W=2.4)=>{for(let ee of t)if(Jr(L,D,ee.samples)<ee.halfWidth+W)return!0;return!1},M=new Rt(Kr.map(([L,D])=>new A(L,0,D)),!1,"catmullrom",.26);for(let L=1;L<=18;L++){let D=L/19,W=M.getPoint(D),ee=M.getTangent(D).setY(0).normalize(),j=-ee.z,J=ee.x;for(let z of[-1,1]){let O=W.x+j*z*13.8,X=W.z+J*z*13.8;!m(O,X)&&!x(O,X,3.2)&&!g(O,X,2.5)&&((L+(z>0?1:0))%3===0?r.push([O,X]):s.push([O,X]))}}for(let L of Cs){if(L.type==="greenway"||L.id==="culture-gallery-walk")continue;let D=L.points.map(([Y,b])=>new A(Y,0,b)),W=new Rt(D,!1,"catmullrom",L.isCurveSmooth===!1?.02:.28),ee=W.getLength();if(L.id==="central-ceremonial-axis"){let Y=Math.floor(ee/18);for(let b=1;b<Y;b++){let B=b/Y,te=W.getPoint(B);if(Math.abs(te.z-368)<18||te.z<170)continue;let me=W.getTangent(B),xe=-me.z,_e=me.x;for(let we of[-1,1]){let Me=te.x+xe*16.5*we,Ne=te.z+_e*16.5*we;!x(Me,Ne,1.2)&&!g(Me,Ne,3)&&(c.push([Me,Ne]),l.push([Me,Ne]));let Ke=te.x+xe*14*we,ot=te.z+_e*14*we;x(Ke,ot,.8)||u.push([Ke,ot,Math.atan2(me.x,me.z)+(we>0?0:Math.PI)])}}continue}let j=L.type==="municipal_arterial"?15:L.type==="campus_walkway"?13:11,J=Math.floor(ee/j),z=L.sidewalkWidth??0,O=L.width*.5+(z>0?z+1.15:2.4),X=L.width*.5+(z>0?z+.55:1.7),ie=L.width*.5+(z>0?.75:1.1);for(let Y=1;Y<J;Y++){let b=Y/J,B=W.getPoint(b),te=W.getTangent(b),me=-te.z,xe=te.x,_e=Math.atan2(te.x,te.z);for(let we of[-1,1]){let Me=B.x+me*O*we,Ne=B.z+xe*O*we;if(!g(Me,Ne,3.8)&&!x(Me,Ne,2.2)){let Ke=L.id==="hongmian-road"&&Y%2===0||L.id==="campus-ring-south"&&Y%5===0,ot=!Ke&&(L.id==="outer-ring-west"&&Y%3===0||L.id==="guangda-road"&&Y%4===0||L.type==="campus_walkway"&&Y%3===0);Ke?a.push([Me,Ne]):ot?r.push([Me,Ne]):s.push([Me,Ne]),(L.type==="campus_main"||L.type==="campus_loop")&&l.push([Me,Ne])}if((L.type==="campus_main"||L.id==="campus-ring-south"||L.id==="campus-ring-west")&&Y<J-1){let Ke=(Y+.5)/J,ot=W.getPoint(Ke),un=W.getTangent(Ke),dn=ot.x-un.z*X*we,Zn=ot.z+un.x*X*we;!g(dn,Zn,3.2)&&!x(dn,Zn,1.8)&&h.push([dn,Zn,Math.atan2(un.x,un.z)])}}if(Y%2===0){let we=B.x+me*ie,Me=B.z+xe*ie;!g(we,Me,2)&&!x(we,Me,.6)&&u.push([we,Me,_e])}if((L.type==="campus_main"||L.type==="campus_walkway")&&Y%4===1){let we=B.x-me*(L.width*.5+(z>0?z*.7:1.5)),Me=B.z-xe*(L.width*.5+(z>0?z*.7:1.5));!g(we,Me,3)&&!x(we,Me,1.4)&&(d.push([we,Me,_e+Math.PI*.5]),Y%8===1&&f.push([we+te.x*1.65,Me+te.z*1.65,_e+Math.PI*.5]))}L.id==="middle-ring-west"&&Y%2===1&&Math.hypot(B.x-139,B.z+4)>19&&Math.hypot(B.x-408,B.z-130)>19&&s.push([B.x,B.z])}}for(let L of[-1,1])for(let D=49;D<145;D+=8.4){let W=L*(D<83?32:26);Ri(W,D)||(s.push([W,D]),h.push([W-L*3,D,0]),D>85&&D<136&&u.push([L*20,D,0]))}for(let L of[Ct,Ti])L.forEach(([D,W],ee)=>{let[j,J]=L[(ee+1)%L.length],z=Math.hypot(D-j,W-J);for(let O=0;O<z;O+=4.6)for(let X of[-1,1]){let ie=X*(2.3+(ee*3+O)%3.3),Y=D+((j-D)*O-(J-W)*ie)/z,b=W+((J-W)*O+(j-D)*ie)/z;Ri(Y,b)||Math.abs(b+5)<5||Math.hypot(Y+143,b+17)<11||Math.hypot(Y+80,b-92)<9||x(Y,b,.8)||Math.abs(Y)<42&&b>31&&b<148||b>0&&Y>0||(ee%5===0?r:s).push([Y,b])}});for(let L of[[-87,8],[-89,14],[-90,21],[-70,-44],[-144,-41]])c.push(L);for(let[L,D,W,ee]of[[-537,-145,-492,97],[-434,235,-290,439],[-231,489,2,531],[2,531,450,510],[450,510,920,425],[-93,-698,214,-739],[305,-641,869,-272],[780,-246,1150,46]]){let j=Math.floor(Math.hypot(W-L,ee-D)/5);for(let J=0;J<j;J++){let z=L+(W-L)*J/j+12*Math.sin(2.41*J),O=D+(ee-D)*J/j+11*Math.sin(1.71*J);wi(z,O,bi)&&!x(z,O,1)&&s.push([z,O])}}let _=[[76,-34,4],[-148,96,5],[-82,182,4],[105,198,4],[352,275,5],[-285,-165,5],[486,-112,4],[352,-158,4]];for(let[L,D,W]of _)for(let ee=0;ee<W;ee++){let j=ee*2.35,J=8+ee%3*7.5,z=L+Math.cos(j)*J,O=D+Math.sin(j)*J;!g(z,O,4.5)&&!x(z,O,2.8)&&(ee%3===1?r.push([z,O]):s.push([z,O]))}for(let L=1;L<nt;L++)for(let D of[-1,1]){let[W,ee]=Yn(L/nt,D*(13+1.5*Math.cos(L*3)));L%3===0&&!g(W,ee,4)&&!x(W,ee,3)&&!s.some(([X,ie])=>Math.hypot(W-X,ee-ie)<7)&&s.push([W,ee]);let[j,J]=Yn(L/nt,D*5.35);if(L%4!==1||g(j,J,0)||x(j,J,5)||Math.abs(J-38)<14||Math.abs(J+110)<16)continue;let[z,O]=Yn((L+.3)/nt,D*5.35);h.push([j,J,Math.atan2(z-j,O-J)])}p.push([52,74,.04],[-34,61,.04],[168,334,.04],[282,334,.04],[-142,142,1.57],[-215,53,1.57],[134,-84,1.2],[248,-228,.05],[522,-152,.02],[382,-230,1.57],[738,-22,1.57]);let y=new Oe,E=Mp(),v=Ep(),S=new k({color:5390644,roughness:.94}),T=ml("banyan"),w=ml("bauhinia"),R=ml("kapok"),I=document.createElement("canvas");I.width=I.height=512;let N=I.getContext("2d");N.fillStyle="#657965",N.fillRect(0,0,512,512);let F=410,U=()=>(F=Math.imul(F,1664525)+1013904223>>>0)/4294967296;for(let L=0;L<29e3;L++){let D=U()*512,W=U()*512,ee=170+40*Math.sin(D*.11)*Math.sin(W*.17)+U()*67;N.fillStyle="rgb("+ee+","+(ee+7)+","+(ee-15)+")",N.beginPath(),N.ellipse(D,W,1+2*U(),1+U()*5,U()*3,0,2*Math.PI),N.fill()}let Z=new be(I);Z.wrapS=Z.wrapT=Ie,Z.repeat.set(2,1),Z.colorSpace=ge;let V=new bn({map:Z,vertexColors:!0,emissive:725254}),K=[...s,...r];if(K.length>0){let L=new Le(E,S,K.length);L.castShadow=!0,K.forEach(([D,W],ee)=>{let j=.78+ee*37%11*.046,J=.82+ee*23%9*.045;y.position.set(D,0,W),y.rotation.set(0,ee*67%360*(Math.PI/180),0),y.scale.set(J,j,J),y.updateMatrix(),L.setMatrixAt(ee,y.matrix)}),o.add(L)}if(a.length>0){let L=new Le(v,S,a.length),D=new Le(R,V,a.length);L.castShadow=!0,D.castShadow=!0,D.receiveShadow=!0,a.forEach(([W,ee],j)=>{let J=.9+j*17%7*.05;y.position.set(W,0,ee),y.rotation.set(0,j*83%360*(Math.PI/180),0),y.scale.set(J,J,J),y.updateMatrix(),L.setMatrixAt(j,y.matrix),y.position.set(W,7.6*J,ee),y.scale.set(J*1.05,J,J*.95),y.updateMatrix(),D.setMatrixAt(j,y.matrix)}),o.add(L,D),i.attach(D)}if(s.length>0){let L=new Le(T,V,s.length);L.castShadow=!0,L.receiveShadow=!0;let D=new ce;s.forEach(([W,ee],j)=>{let J=.76+j*37%11*.046,z=.85+j*19%9*.055,O=.85+j*43%9*.052;y.position.set(W,5.25*J,ee),y.rotation.set((j*13%7-3)*.02,j*53%360*(Math.PI/180),(j*17%7-3)*.02),y.scale.set(z*1.08,J*.88,O*1.05),y.updateMatrix(),L.setMatrixAt(j,y.matrix);let X=(j*29%11-5)*.012,ie=(j*41%9-4)*.025;D.setHSL(.28+X,.12,.92+ie),L.setColorAt(j,D)}),L.instanceColor&&(L.instanceColor.needsUpdate=!0),o.add(L),i.attach(L)}if(r.length>0){let L=new Le(w,V,r.length);L.castShadow=!0,L.receiveShadow=!0,r.forEach(([D,W],ee)=>{let j=.82+ee*29%8*.045;y.position.set(D,5.1*j,W),y.rotation.set(0,ee*41%360*(Math.PI/180),0),y.scale.set(j*1.04,j*.9,j*.96),y.updateMatrix(),L.setMatrixAt(ee,y.matrix)}),o.add(L),i.attach(L)}let se=[...s,...r,...a,...c];if(se.length>0){let L=new he(7.2,7.2);L.rotateX(-Math.PI/2);let D=new Le(L,e.treeShadowAo,se.length);se.forEach(([W,ee],j)=>{let J=.85+j%5*.1;y.position.set(W,.035,ee),y.rotation.set(0,0,0),y.scale.set(J,1,J),y.updateMatrix(),D.setMatrixAt(j,y.matrix)}),o.add(D)}if(h.length>0){let L=new ne(.92,.62,11.5);L.translate(0,.32,0);let D=new Le(L,e.hedgeFoliage,h.length);D.castShadow=!0,D.receiveShadow=!0,h.forEach(([W,ee,j],J)=>{y.position.set(W,.04,ee),y.rotation.set(0,j,0),y.scale.set(1,.9+J%3*.1,1),y.updateMatrix(),D.setMatrixAt(J,y.matrix)}),o.add(D)}if(l.length>0){let L=new ne(1.85,.22,1.85);L.translate(0,.11,0);let D=new Le(L,e.curbGranite,l.length),W=new ne(1.38,.24,1.38);W.translate(0,.12,0);let ee=new k({color:4535592,roughness:.96}),j=new Le(W,ee,l.length);D.receiveShadow=!0,l.forEach(([J,z],O)=>{y.position.set(J,.02,z),y.rotation.set(0,0,0),y.scale.set(1,1,1),y.updateMatrix(),D.setMatrixAt(O,y.matrix),j.setMatrixAt(O,y.matrix)}),o.add(D,j)}if(c.length>0){let L=vp(),D=new k({color:10196362,roughness:.86}),W=new k({color:3891250,roughness:.82,side:et}),ee=new Le(L.trunk,D,c.length),j=new Le(L.fronds,W,c.length);ee.castShadow=!0,j.castShadow=!0,c.forEach(([J,z],O)=>{let X=.95+O%4*.04;y.position.set(J,0,z),y.rotation.set(0,O*.7,0),y.scale.set(X,X,X),y.updateMatrix(),ee.setMatrixAt(O,y.matrix),j.setMatrixAt(O,y.matrix)}),o.add(ee,j)}if(u.length>0){let L=new de(.09,.16,8.2,6);L.translate(0,4.1,0);let D=new ne(1.6,.12,.16);D.translate(-.7,8.15,0);let W=rt([L,D],!1),ee=new ne(.65,.14,.32);ee.translate(-1.35,8.05,0);let j=new ne(.48,.26,.48);j.translate(0,.13,0);let J=new Le(W,e.structuralSteelDark,u.length),z=new Le(ee,e.streetLampEmissive,u.length),O=new Le(j,e.graniteWarm,u.length);u.forEach(([X,ie,Y],b)=>{y.position.set(X,0,ie),y.rotation.set(0,Y,0),y.scale.set(1,1,1),y.updateMatrix(),J.setMatrixAt(b,y.matrix),z.setMatrixAt(b,y.matrix),O.setMatrixAt(b,y.matrix)}),o.add(J,z,O)}if(d.length>0){let L=new ne(1.85,.1,.48);L.translate(0,.48,0);let D=new ne(1.85,.38,.08);D.translate(0,.72,-.2);let W=new ne(.1,.46,.44);W.translate(-.75,.23,0);let ee=new ne(.1,.46,.44);ee.translate(.75,.23,0);let j=rt([L,D,W,ee],!1),J=new Le(j,e.teakTimber,d.length),z=new ne(2.55,.08,1.35);z.translate(0,.04,.12);let O=new Le(z,e.warmSandstonePlaza,d.length);J.castShadow=!0,O.receiveShadow=!0,d.forEach(([X,ie,Y],b)=>{y.position.set(X,.14,ie),y.rotation.set(0,Y,0),y.scale.set(1,1,1),y.updateMatrix(),J.setMatrixAt(b,y.matrix),y.position.set(X,.1,ie),y.updateMatrix(),O.setMatrixAt(b,y.matrix)}),o.add(J,O)}if(f.length>0){let L=new ne(.36,.78,.34);L.translate(-.21,.42,0);let D=new ne(.36,.78,.34);D.translate(.21,.42,0);let W=new ne(.92,.08,.44);W.translate(0,.92,0);let ee=new k({color:2907715,roughness:.55}),j=new Le(L,ee,f.length),J=new Le(D,new k({color:2249860,roughness:.55}),f.length),z=new Le(W,e.structuralSteelDark,f.length);f.forEach(([O,X,ie],Y)=>{y.position.set(O,.12,X),y.rotation.set(0,ie,0),y.scale.set(1,1,1),y.updateMatrix(),j.setMatrixAt(Y,y.matrix),J.setMatrixAt(Y,y.matrix),z.setMatrixAt(Y,y.matrix)}),o.add(j,J,z)}let Q=[[-26,78,.046,"\u535A\u5B66\u7B03\u884C \xB7 \u4E0E\u65F6\u4FF1\u8FDB","\u5E7F\u5DDE\u5927\u5B66\u9AD8\u6C34\u5E73\u5927\u5B66\u5EFA\u8BBE\u6210\u679C\u5C55 \xB7 \u5B66\u672F\u8BB2\u5EA7\u9884\u544A","#7a2022"],[122,326,.046,"\u5E7F\u5927\u9752\u5E74 \xB7 \u767E\u56E2\u5927\u6218\u793E\u56E2\u6587\u5316\u8282","\u6587\u6E05\u697C & \u6587\u65B0\u697C\u6559\u5B66\u533A\u6821\u56ED\u6587\u5316\u516C\u544A\u680F","#1e3a5f"],[-175,108,1.61,"\u7406\u5B66\u4E0E\u5929\u6587\u79D1\u666E\u4E13\u680F","\u7406\u79D1\u5317\u697C\u5929\u6587\u53F0\u5F00\u653E\u591C \xB7 \u6311\u6218\u676F\u79D1\u6280\u521B\u65B0\u7ADE\u8D5B","#1d4e68"],[164,-56,.34,"\u751F\u6D3B\u533A\u4E00\u7AD9\u5F0F\u5B66\u751F\u793E\u533A\u516C\u544A","\u5FC3\u7406\u5065\u5EB7\u6559\u80B2 \xB7 \u533B\u4FDD\u95E8\u8BCA\u6307\u5357 \xB7 \u5783\u573E\u5206\u7C7B\u5021\u8BAE","#245c48"],[542,-166,.34,"\u820C\u5C16\u4E0A\u7684\u5E7F\u5927 \xB7 \u540E\u52E4\u996E\u98DF\u670D\u52A1\u680F","\u5170\u82D1 \xB7 \u83CA\u82D1 \xB7 \u6885\u82D1 \xB7 \u7AF9\u82D1\u56DB\u5B63\u65B0\u54C1\u83DC\u5F0F\u516C\u793A","#8a3b2c"]];for(let[L,D,W,ee,j,J]of Q){let z=Sp(ee,j,J,e);z.position.set(L,.1,D),z.rotation.y=W,o.add(z)}let ae=new k({color:14261030,roughness:.42,metalness:.32}),re=new k({color:2450411,roughness:.42,metalness:.32}),fe=new k({color:1096065,roughness:.42,metalness:.32}),$=new k({color:1975339,roughness:.85}),ue=new Ze({color:14870768});for(let[L,D,W]of p){let ee=new oe;ee.position.set(L,.14,D),ee.rotation.y=W;let j=new C(new ne(9.8,.07,2.8),e.granitePlaza);j.position.y=-.025,j.receiveShadow=!0,ee.add(j);let J=new C(new kn(3.6,3.76,4),ue);J.rotation.x=-Math.PI/2,J.rotation.z=Math.PI/4,J.scale.set(2.3,.65,1),J.position.y=.015,ee.add(J);for(let z=-5;z<=5;z++){if((z+Math.round(L))%7===0)continue;let O=z%3===0?ae:z%3===1||z%3===-2?re:fe,X=new oe;X.position.set(z*.74,0,z*13%3*.06),X.rotation.y=(z*19%5-2)*.04;let ie=new C(new ne(.12,.58,1.15),O);ie.position.y=.52,ie.castShadow=!0,X.add(ie);let Y=new C(new ne(.54,.08,.08),e.structuralSteelDark);Y.position.set(0,.96,.46),X.add(Y);for(let b of[-.55,.55]){let B=new C(new de(.32,.32,.07,10),$);B.rotation.z=Math.PI/2,B.position.set(0,.32,b),X.add(B)}ee.add(X)}o.add(ee)}let ye=[];for(let L=0;L<18;L++){let D=new bt(.034,.29+U()*.59,3);D.translate(0,.24,0),D.rotateZ(U()-.5),D.rotateY(U()*6.28),D.translate(U()*.54-.27,0,U()*.54-.27),ye.push(D)}let Se=new Le(rt(ye,!1),new bn({color:9480295}),1200),pe=0;for(let L=0;L<2200&&pe<1200;L++){let D=Math.floor(U()*Ct.length),[W,ee]=Ct[D],[j,J]=Ct[(D+1)%Ct.length],z=U(),O=Math.hypot(j-W,J-ee),X=(U()>.5?1:-1)*(.9+U()*2.8)/O,ie=W+(j-W)*z+(J-ee)*X,Y=ee+(J-ee)*z-(j-W)*X;m(ie,Y)||x(ie,Y,.9)||(y.position.set(ie,.04,Y),y.rotation.set(0,U()*6,0),y.scale.set(1,.53+U()*.85,1),y.updateMatrix(),Se.setMatrixAt(pe,y.matrix),Se.setColorAt(pe++,new ce().setScalar(.42+U()*.64)))}if(Se.count=pe,Se.receiveShadow=!0,o.add(Se),n.length){let L=new Le(n[0].geometry,V,n.length);n.forEach((D,W)=>L.setMatrixAt(W,D.matrixWorld)),i.attach(L)}return i.update}function l0(o,e,t){o.updateMatrixWorld(!0);let n=new Map;function i(a,c){if(e.has(a))return;if(a instanceof Ut){a.autoUpdate=!1;for(let d of a.levels)i(d.object,d.object);return}for(let d of a.children)i(d,c);if(!(a instanceof C)||a instanceof Le||a===c||a.children.length||Array.isArray(a.material)||a.material.transparent||a.userData.keep||!a.visible)return;let l=a.matrixWorld.elements,h=c===o?[Math.round(l[12]/180),Math.round(l[14]/180)]:[],u=[c.id,a.material.id,a.userData.buildingId,...h,a.castShadow,a.receiveShadow,!!a.geometry.index,...Object.keys(a.geometry.attributes).sort()].join("/");n.has(u)||n.set(u,{parent:c,meshes:[]}),n.get(u).meshes.push(a)}i(o,o);let s=new Set;for(let{parent:a,meshes:c}of n.values()){if(c.length<2)continue;let l=a.matrixWorld.clone().invert(),h=c.map(p=>p.geometry.clone().applyMatrix4(new Ee().multiplyMatrices(l,p.matrixWorld))),u=rt(h,!1);if(!u)continue;let d=c[0],f=new C(u,d.material);f.castShadow=d.castShadow,f.receiveShadow=d.receiveShadow,f.userData={...d.userData},a.add(f),f.userData.buildingId&&t.push(f);for(let p of c)s.add(p),p.removeFromParent()}let r=t.filter(a=>!s.has(a));t.length=0,t.push(...r)}var h5=[[-2.8,.08,93.5],-2.78],wp=[["\u56FE\u4E66\u9986\u5357\u5E7F\u573A",-2.8,93.5,175],["\u5E7F\u5DDE\u5927\u5B66\u6B63\u95E8",38,481,0],["\u6821\u8BAD\u5854",-62,92,270],["\u535A\u96C5\u6865",-84,-5,270],["\u4F55\u4E16\u6770\u4F53\u80B2\u9986",58,-286,270],["\u5317\u533A\u7530\u5F84\u573A",0,-400,0],["\u81F3\u5584\u6E56",-85,-5,270],["\u7406\u79D1\u697C\u7FA4",-290,110,270],["\u6587\u79D1\u697C\u7FA4",255,232,90],["\u83CA\u82D1",367,-192,0],["\u6885\u82D1\u98DF\u5802",748,25,90],["\u6F14\u827A\u4E2D\u5FC3",550,400,0],["\u884C\u653F\u697C",10,250,90],["\u83CA\u5170\u6B65\u6865",393,-228,130],["\u5317\u533A\u5546\u4E1A\u4E2D\u5FC3",194,-42,90]];function u5(o,e){let t="",n=1/0;for(let[i,s,r]of wp){let a=(s-o)**2+(r-e)**2;a<n&&(t=i,n=a)}return t}var Tp=[["\u56FE\u4E66\u9986",-55,27],["\u6587\u79D1\u697C",64,81],["\u7406\u79D1\u697C",-103,46],["\u6B63\u95E8",-32,123],["\u7530\u5F84\u573A",-32,-99],["\u4F53\u80B2\u9986",-32,-50],["\u81F3\u5584\u6E56",-80,0],["\u83CA\u82D1",53,-65],["\u6885\u82D1",140,13]],d5=_c(Mo,Tp,.233,-34,14);async function f5(){let o=await fetch(window.__DEPLOY_CONFIG__.assetUrls?.[Pr.uri]||Pr.uri);if(!o.ok)throw Error("\u5E7F\u5DDE\u5927\u5B66\u5730\u6807\u4E0B\u8F7D\u5931\u8D25 "+o.status);let e=await(window.__campusLoad?.read(o,"campus")??o.arrayBuffer()),t=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();for(let[n,[i,s]]of Object.entries(Pr.ranges))vs.set(n,t.slice(i,s))}async function p5(){let o=new oe,e=Pc(),t=new Wr,n=[],i=[];await Promise.all([...vs.keys()].map(h=>Dr(h,e))),vs.clear();let s=r0(o,e,n,t);Xc(o,e,t,n,i),Zc(o,e,t,n,i);let r=Kc(o,e,t,n,i),a=o0(o,e,s.carriagewaySamples,r);await Promise.resolve(),l0(o,new Set([...s.swans.map(h=>h.group),...s.traffic.map(h=>h.mesh)]),n);let c=o.getObjectByName("Zhishan");o.updateMatrixWorld(!0);for(let h of i)h.levels[1]&&(h.levels[1].distance=2200);let l=(h,u,d)=>{let f=performance.now()*.001;for(let p of i)p.update(h);c&&(c.material.uniforms.seconds.value=f),a(h.position,d>=2?100:275,f)};return{scene:o,geometry:xc(Mo),update:l}}export{p5 as build,f5 as download,u5 as locationName,wp as places,d5 as radar,h5 as spawn};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
