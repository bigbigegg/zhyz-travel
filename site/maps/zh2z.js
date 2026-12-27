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
var qi=0,To=1,Sn=2;var ar=1;var cr=100;var lr=204,hr=205;var Cr=0,Rr=1,Ir=2,Xn=3,Pr=4,Lr=5,Dr=6,Ur=7,Nr=0;var Fr=300;var fn=1e3,kn=1001,ur=1002,fr=1003;var ms=1006;var gs=1008;var wo=1009;var Or=1015;var Eo=1023;var Ao=1028;var qn=2300,Yi=2301,Wi=2302,dr=2400,pr=2401,mr=2402;var Co=0;var Br="",Ct="srgb",gr="srgb-linear",_r="linear",Xi="srgb";var ze=7680;var xr=519;var yr=35044;var Vn=2e3,vr=2001;var ke=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}},vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var T1=Math.PI/180,pa=180/Math.PI;function bn(){let o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vt[o&255]+vt[o>>8&255]+vt[o>>16&255]+vt[o>>24&255]+"-"+vt[t&255]+vt[t>>8&255]+"-"+vt[t>>16&15|64]+vt[t>>24&255]+"-"+vt[e&63|128]+vt[e>>8&255]+"-"+vt[e>>16&255]+vt[e>>24&255]+vt[n&255]+vt[n>>8&255]+vt[n>>16&255]+vt[n>>24&255]).toLowerCase()}function Q(o,t,e){return Math.max(t,Math.min(e,o))}function ma(o,t){return(o%t+t)%t}function Os(o,t,e){return(1-e)*o+e*t}function Dn(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function At(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}var k=class o{constructor(t=0,e=0){o.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Q(this.x,t.x,e.x),this.y=Q(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Q(this.x,t,e),this.y=Q(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Q(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Q(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let l=n[i+0],h=n[i+1],c=n[i+2],u=n[i+3],d=s[r+0],f=s[r+1],p=s[r+2],_=s[r+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=_;return}if(u!==_||l!==d||h!==f||c!==p){let g=1-a,v=l*d+h*f+c*p+u*_,b=v>=0?1:-1,S=1-v*v;if(S>Number.EPSILON){let A=Math.sqrt(S),w=Math.atan2(A,v*b);g=Math.sin(g*w)/A,a=Math.sin(a*w)/A}let x=a*b;if(l=l*g+d*x,h=h*g+f*x,c=c*g+p*x,u=u*g+_*x,g===1-a){let A=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=A,h*=A,c*=A,u*=A}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,r){let a=n[i],l=n[i+1],h=n[i+2],c=n[i+3],u=s[r],d=s[r+1],f=s[r+2],p=s[r+3];return t[e]=a*p+c*u+l*f-h*d,t[e+1]=l*p+c*d+h*u-a*f,t[e+2]=h*p+c*f+a*d-l*u,t[e+3]=c*p-a*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,h=a(n/2),c=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),p=l(s/2);switch(r){case"XYZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"YXZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"ZXY":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"ZYX":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"YZX":this._x=d*c*u+h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u-d*f*p;break;case"XZY":this._x=d*c*u-h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(s-h)*f,this._z=(r-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(c-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+h)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-h)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(r-i)/f,this._x=(s+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Q(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+r*a+i*h-s*l,this._y=i*c+r*l+s*a-n*h,this._z=s*c+r*h+n*l-i*a,this._w=r*c-n*a-i*l-s*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),u=Math.sin((1-e)*c)/h,d=Math.sin(e*c)/h;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class o{constructor(t=0,e=0,n=0){o.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(no.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(no.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,l=t.w,h=2*(r*i-a*n),c=2*(a*e-s*i),u=2*(s*n-r*e);return this.x=e+l*h+r*u-a*c,this.y=n+l*c+a*h-s*u,this.z=i+l*u+s*c-r*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Q(this.x,t.x,e.x),this.y=Q(this.y,t.y,e.y),this.z=Q(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Q(this.x,t,e),this.y=Q(this.y,t,e),this.z=Q(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Q(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bs.copy(this).projectOnVector(t),this.sub(Bs)}reflect(t){return this.sub(Bs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Q(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bs=new R,no=new Xt,K=class o{constructor(t,e,n,i,s,r,a,l,h){o.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,h)}set(t,e,n,i,s,r,a,l,h){let c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=s,c[5]=l,c[6]=n,c[7]=r,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],l=n[6],h=n[1],c=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=i[0],g=i[3],v=i[6],b=i[1],S=i[4],x=i[7],A=i[2],w=i[5],y=i[8];return s[0]=r*_+a*b+l*A,s[3]=r*g+a*S+l*w,s[6]=r*v+a*x+l*y,s[1]=h*_+c*b+u*A,s[4]=h*g+c*S+u*w,s[7]=h*v+c*x+u*y,s[2]=d*_+f*b+p*A,s[5]=d*g+f*S+p*w,s[8]=d*v+f*x+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*r*c-e*a*h-n*s*c+n*a*l+i*s*h-i*r*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=c*r-a*h,d=a*l-c*s,f=h*s-r*l,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(i*h-c*n)*_,t[2]=(a*n-i*r)*_,t[3]=d*_,t[4]=(c*e-i*l)*_,t[5]=(i*s-a*e)*_,t[6]=f*_,t[7]=(n*l-h*e)*_,t[8]=(r*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){let l=Math.cos(s),h=Math.sin(s);return this.set(n*l,n*h,-n*(l*r+h*a)+r+t,-i*h,i*l,-i*(-h*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(zs.makeScale(t,e)),this}rotate(t){return this.premultiply(zs.makeRotation(-t)),this}translate(t,e){return this.premultiply(zs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zs=new K;function Ro(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Mr(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}var io={};function Sr(o){o in io||(io[o]=!0,console.warn(o))}var so=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ro=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ga(){let o={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Xi&&(i.r=ue(i.r),i.g=ue(i.g),i.b=ue(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Xi&&(i.r=un(i.r),i.g=un(i.g),i.b=un(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Br?_r:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[gr]:{primaries:t,whitePoint:n,transfer:_r,toXYZ:so,fromXYZ:ro,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:t,whitePoint:n,transfer:Xi,toXYZ:so,fromXYZ:ro,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),o}var Ot=ga();function ue(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function un(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}var Qe,Zi=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Qe===void 0&&(Qe=Mr("canvas")),Qe.width=t.width,Qe.height=t.height;let i=Qe.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Qe}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=ue(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ue(e[n]/255)*255):e[n]=ue(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_a=0,Ji=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_a++}),this.uuid=bn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(ks(i[r].image)):s.push(ks(i[r]))}else s=ks(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function ks(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Zi.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xa=0,Vs=new R,Ce=class o extends ke{constructor(t=o.DEFAULT_IMAGE,e=o.DEFAULT_MAPPING,n=kn,i=kn,s=ms,r=gs,a=Eo,l=wo,h=o.DEFAULT_ANISOTROPY,c=Br){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xa++}),this.uuid=bn(),this.name="",this.source=new Ji(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new k(0,0),this.repeat=new k(1,1),this.center=new k(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vs).x}get height(){return this.source.getSize(Vs).y}get depth(){return this.source.getSize(Vs).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fr)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fn:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case ur:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fn:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case ur:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ce.DEFAULT_IMAGE=null;Ce.DEFAULT_MAPPING=Fr;Ce.DEFAULT_ANISOTROPY=1;var dn=class o{constructor(t=0,e=0,n=0,i=1){o.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],g=l[6],v=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(h+f+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(h+1)/2,x=(f+1)/2,A=(v+1)/2,w=(c+d)/4,y=(u+_)/4,T=(p+g)/4;return S>x&&S>A?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=w/n,s=y/n):x>A?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=w/i,s=T/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=y/s,i=T/s),this.set(n,i,s,e),this}let b=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-c)*(d-c));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(u-_)/b,this.z=(d-c)/b,this.w=Math.acos((h+f+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Q(this.x,t.x,e.x),this.y=Q(this.y,t.y,e.y),this.z=Q(this.z,t.z,e.z),this.w=Q(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Q(this.x,t,e),this.y=Q(this.y,t,e),this.z=Q(this.z,t,e),this.w=Q(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Q(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var ee=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gt.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gt.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gt.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Gt):Gt.fromBufferAttribute(s,r),Gt.applyMatrix4(t.matrixWorld),this.expandByPoint(Gt);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bi.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bi.copy(n.boundingBox)),bi.applyMatrix4(t.matrixWorld),this.union(bi)}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gt),Gt.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Un),Ti.subVectors(this.max,Un),tn.subVectors(t.a,Un),en.subVectors(t.b,Un),nn.subVectors(t.c,Un),Se.subVectors(en,tn),be.subVectors(nn,en),Fe.subVectors(tn,nn);let e=[0,-Se.z,Se.y,0,-be.z,be.y,0,-Fe.z,Fe.y,Se.z,0,-Se.x,be.z,0,-be.x,Fe.z,0,-Fe.x,-Se.y,Se.x,0,-be.y,be.x,0,-Fe.y,Fe.x,0];return!Gs(e,tn,en,nn,Ti)||(e=[1,0,0,0,1,0,0,0,1],!Gs(e,tn,en,nn,Ti))?!1:(wi.crossVectors(Se,be),e=[wi.x,wi.y,wi.z],Gs(e,tn,en,nn,Ti))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gt).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gt).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oe[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oe[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oe[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oe[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oe[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oe[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oe[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oe[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oe),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},oe=[new R,new R,new R,new R,new R,new R,new R,new R],Gt=new R,bi=new ee,tn=new R,en=new R,nn=new R,Se=new R,be=new R,Fe=new R,Un=new R,Ti=new R,wi=new R,Oe=new R;function Gs(o,t,e,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){Oe.fromArray(o,s);let a=i.x*Math.abs(Oe.x)+i.y*Math.abs(Oe.y)+i.z*Math.abs(Oe.z),l=t.dot(Oe),h=e.dot(Oe),c=n.dot(Oe);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var ya=new ee,Nn=new R,Hs=new R,Ve=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ya.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Nn.subVectors(t,this.center);let e=Nn.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Nn,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Nn.copy(t.center).add(Hs)),this.expandByPoint(Nn.copy(t.center).sub(Hs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ae=new R,Ws=new R,Ei=new R,Te=new R,Xs=new R,Ai=new R,qs=new R,$i=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ae)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ae.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ae.copy(this.origin).addScaledVector(this.direction,e),ae.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ws.copy(t).add(e).multiplyScalar(.5),Ei.copy(e).sub(t).normalize(),Te.copy(this.origin).sub(Ws);let s=t.distanceTo(e)*.5,r=-this.direction.dot(Ei),a=Te.dot(this.direction),l=-Te.dot(Ei),h=Te.lengthSq(),c=Math.abs(1-r*r),u,d,f,p;if(c>0)if(u=r*l-a,d=r*a-l,p=s*c,u>=0)if(d>=-p)if(d<=p){let _=1/c;u*=_,d*=_,f=u*(u+r*d+2*a)+d*(r*u+d+2*l)+h}else d=s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+h;else d=-s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+h;else d<=-p?(u=Math.max(0,-(-r*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+h):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+h):(u=Math.max(0,-(r*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+h);else d=r>0?-s:s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ws).addScaledVector(Ei,d),f}intersectSphere(t,e){ae.subVectors(t.center,this.origin);let n=ae.dot(this.direction),i=ae.dot(ae)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,i=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,i=(t.min.x-d.x)*h),c>=0?(s=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c):(s=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ae)!==null}intersectTriangle(t,e,n,i,s){Xs.subVectors(e,t),Ai.subVectors(n,t),qs.crossVectors(Xs,Ai);let r=this.direction.dot(qs),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Te.subVectors(this.origin,t);let l=a*this.direction.dot(Ai.crossVectors(Te,Ai));if(l<0)return null;let h=a*this.direction.dot(Xs.cross(Te));if(h<0||l+h>r)return null;let c=-a*Te.dot(qs);return c<0?null:this.at(c/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class o{constructor(t,e,n,i,s,r,a,l,h,c,u,d,f,p,_,g){o.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,h,c,u,d,f,p,_,g)}set(t,e,n,i,s,r,a,l,h,c,u,d,f,p,_,g){let v=this.elements;return v[0]=t,v[4]=e,v[8]=n,v[12]=i,v[1]=s,v[5]=r,v[9]=a,v[13]=l,v[2]=h,v[6]=c,v[10]=u,v[14]=d,v[3]=f,v[7]=p,v[11]=_,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new o().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/sn.setFromMatrixColumn(t,0).length(),s=1/sn.setFromMatrixColumn(t,1).length(),r=1/sn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),h=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=r*c,f=r*u,p=a*c,_=a*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+p*h,e[5]=d-_*h,e[9]=-a*l,e[2]=_-d*h,e[6]=p+f*h,e[10]=r*l}else if(t.order==="YXZ"){let d=l*c,f=l*u,p=h*c,_=h*u;e[0]=d+_*a,e[4]=p*a-f,e[8]=r*h,e[1]=r*u,e[5]=r*c,e[9]=-a,e[2]=f*a-p,e[6]=_+d*a,e[10]=r*l}else if(t.order==="ZXY"){let d=l*c,f=l*u,p=h*c,_=h*u;e[0]=d-_*a,e[4]=-r*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=r*c,e[9]=_-d*a,e[2]=-r*h,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){let d=r*c,f=r*u,p=a*c,_=a*u;e[0]=l*c,e[4]=p*h-f,e[8]=d*h+_,e[1]=l*u,e[5]=_*h+d,e[9]=f*h-p,e[2]=-h,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){let d=r*l,f=r*h,p=a*l,_=a*h;e[0]=l*c,e[4]=_-d*u,e[8]=p*u+f,e[1]=u,e[5]=r*c,e[9]=-a*c,e[2]=-h*c,e[6]=f*u+p,e[10]=d-_*u}else if(t.order==="XZY"){let d=r*l,f=r*h,p=a*l,_=a*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+_,e[5]=r*c,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*c,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(va,t,Ma)}lookAt(t,e,n){let i=this.elements;return It.subVectors(t,e),It.lengthSq()===0&&(It.z=1),It.normalize(),we.crossVectors(n,It),we.lengthSq()===0&&(Math.abs(n.z)===1?It.x+=1e-4:It.z+=1e-4,It.normalize(),we.crossVectors(n,It)),we.normalize(),Ci.crossVectors(It,we),i[0]=we.x,i[4]=Ci.x,i[8]=It.x,i[1]=we.y,i[5]=Ci.y,i[9]=It.y,i[2]=we.z,i[6]=Ci.z,i[10]=It.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],l=n[8],h=n[12],c=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],g=n[10],v=n[14],b=n[3],S=n[7],x=n[11],A=n[15],w=i[0],y=i[4],T=i[8],m=i[12],M=i[1],E=i[5],C=i[9],I=i[13],P=i[2],L=i[6],U=i[10],D=i[14],H=i[3],B=i[7],X=i[11],W=i[15];return s[0]=r*w+a*M+l*P+h*H,s[4]=r*y+a*E+l*L+h*B,s[8]=r*T+a*C+l*U+h*X,s[12]=r*m+a*I+l*D+h*W,s[1]=c*w+u*M+d*P+f*H,s[5]=c*y+u*E+d*L+f*B,s[9]=c*T+u*C+d*U+f*X,s[13]=c*m+u*I+d*D+f*W,s[2]=p*w+_*M+g*P+v*H,s[6]=p*y+_*E+g*L+v*B,s[10]=p*T+_*C+g*U+v*X,s[14]=p*m+_*I+g*D+v*W,s[3]=b*w+S*M+x*P+A*H,s[7]=b*y+S*E+x*L+A*B,s[11]=b*T+S*C+x*U+A*X,s[15]=b*m+S*I+x*D+A*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],p=t[3],_=t[7],g=t[11],v=t[15];return p*(+s*l*u-i*h*u-s*a*d+n*h*d+i*a*f-n*l*f)+_*(+e*l*f-e*h*d+s*r*d-i*r*f+i*h*c-s*l*c)+g*(+e*h*u-e*a*f-s*r*u+n*r*f+s*a*c-n*h*c)+v*(-i*a*c-e*l*u+e*a*d+i*r*u-n*r*d+n*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],p=t[12],_=t[13],g=t[14],v=t[15],b=u*g*h-_*d*h+_*l*f-a*g*f-u*l*v+a*d*v,S=p*d*h-c*g*h-p*l*f+r*g*f+c*l*v-r*d*v,x=c*_*h-p*u*h+p*a*f-r*_*f-c*a*v+r*u*v,A=p*u*l-c*_*l-p*a*d+r*_*d+c*a*g-r*u*g,w=e*b+n*S+i*x+s*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/w;return t[0]=b*y,t[1]=(_*d*s-u*g*s-_*i*f+n*g*f+u*i*v-n*d*v)*y,t[2]=(a*g*s-_*l*s+_*i*h-n*g*h-a*i*v+n*l*v)*y,t[3]=(u*l*s-a*d*s-u*i*h+n*d*h+a*i*f-n*l*f)*y,t[4]=S*y,t[5]=(c*g*s-p*d*s+p*i*f-e*g*f-c*i*v+e*d*v)*y,t[6]=(p*l*s-r*g*s-p*i*h+e*g*h+r*i*v-e*l*v)*y,t[7]=(r*d*s-c*l*s+c*i*h-e*d*h-r*i*f+e*l*f)*y,t[8]=x*y,t[9]=(p*u*s-c*_*s-p*n*f+e*_*f+c*n*v-e*u*v)*y,t[10]=(r*_*s-p*a*s+p*n*h-e*_*h-r*n*v+e*a*v)*y,t[11]=(c*a*s-r*u*s-c*n*h+e*u*h+r*n*f-e*a*f)*y,t[12]=A*y,t[13]=(c*_*i-p*u*i+p*n*d-e*_*d-c*n*g+e*u*g)*y,t[14]=(p*a*i-r*_*i-p*n*l+e*_*l+r*n*g-e*a*g)*y,t[15]=(r*u*i-c*a*i+c*n*l-e*u*l-r*n*d+e*a*d)*y,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,l=t.z,h=s*r,c=s*a;return this.set(h*r+n,h*a-i*l,h*l+i*a,0,h*a+i*l,c*a+n,c*l-i*r,0,h*l-i*a,c*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,h=s+s,c=r+r,u=a+a,d=s*h,f=s*c,p=s*u,_=r*c,g=r*u,v=a*u,b=l*h,S=l*c,x=l*u,A=n.x,w=n.y,y=n.z;return i[0]=(1-(_+v))*A,i[1]=(f+x)*A,i[2]=(p-S)*A,i[3]=0,i[4]=(f-x)*w,i[5]=(1-(d+v))*w,i[6]=(g+b)*w,i[7]=0,i[8]=(p+S)*y,i[9]=(g-b)*y,i[10]=(1-(d+_))*y,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=sn.set(i[0],i[1],i[2]).length(),r=sn.set(i[4],i[5],i[6]).length(),a=sn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Ht.copy(this);let h=1/s,c=1/r,u=1/a;return Ht.elements[0]*=h,Ht.elements[1]*=h,Ht.elements[2]*=h,Ht.elements[4]*=c,Ht.elements[5]*=c,Ht.elements[6]*=c,Ht.elements[8]*=u,Ht.elements[9]*=u,Ht.elements[10]*=u,e.setFromRotationMatrix(Ht),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,i,s,r,a=Vn,l=!1){let h=this.elements,c=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,_;if(l)p=s/(r-s),_=r*s/(r-s);else if(a===Vn)p=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(a===vr)p=-r/(r-s),_=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=Vn,l=!1){let h=this.elements,c=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,_;if(l)p=1/(r-s),_=r/(r-s);else if(a===Vn)p=-2/(r-s),_=-(r+s)/(r-s);else if(a===vr)p=-1/(r-s),_=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},sn=new R,Ht=new pt,va=new R(0,0,0),Ma=new R(1,1,1),we=new R,Ci=new R,It=new R,oo=new pt,ao=new Xt,fe=class o{constructor(t=0,e=0,n=0,i=o.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],a=i[8],l=i[1],h=i[5],c=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Q(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Q(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Q(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Q(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(Q(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Q(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return oo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ao.setFromEuler(this),this.setFromQuaternion(ao,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fe.DEFAULT_ORDER="XYZ";var Ki=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sa=0,co=new R,rn=new Xt,ce=new pt,Ri=new R,Fn=new R,ba=new R,Ta=new Xt,lo=new R(1,0,0),ho=new R(0,1,0),uo=new R(0,0,1),fo={type:"added"},wa={type:"removed"},on={type:"childadded",child:null},Ys={type:"childremoved",child:null},qt=class o extends ke{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sa++}),this.uuid=bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=o.DEFAULT_UP.clone();let t=new R,e=new fe,n=new Xt,i=new R(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pt},normalMatrix:{value:new K}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=o.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=o.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ki,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rn.setFromAxisAngle(t,e),this.quaternion.multiply(rn),this}rotateOnWorldAxis(t,e){return rn.setFromAxisAngle(t,e),this.quaternion.premultiply(rn),this}rotateX(t){return this.rotateOnAxis(lo,t)}rotateY(t){return this.rotateOnAxis(ho,t)}rotateZ(t){return this.rotateOnAxis(uo,t)}translateOnAxis(t,e){return co.copy(t).applyQuaternion(this.quaternion),this.position.add(co.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lo,t)}translateY(t){return this.translateOnAxis(ho,t)}translateZ(t){return this.translateOnAxis(uo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ce.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ri.copy(t):Ri.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Fn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ce.lookAt(Fn,Ri,this.up):ce.lookAt(Ri,Fn,this.up),this.quaternion.setFromRotationMatrix(ce),i&&(ce.extractRotation(i.matrixWorld),rn.setFromRotationMatrix(ce),this.quaternion.premultiply(rn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fo),on.child=t,this.dispatchEvent(on),on.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wa),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ce.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ce.multiply(t.parent.matrixWorld)),t.applyMatrix4(ce),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fo),on.child=t,this.dispatchEvent(on),on.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fn,t,ba),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fn,Ta,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=r(t.geometries),l=r(t.materials),h=r(t.textures),c=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),p=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};qt.DEFAULT_UP=new R(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wt=new R,le=new R,Zs=new R,he=new R,an=new R,cn=new R,po=new R,Js=new R,$s=new R,Ks=new R,js=new dn,Qs=new dn,tr=new dn,Ae=class o{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Wt.subVectors(t,e),i.cross(Wt);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Wt.subVectors(i,e),le.subVectors(n,e),Zs.subVectors(t,e);let r=Wt.dot(Wt),a=Wt.dot(le),l=Wt.dot(Zs),h=le.dot(le),c=le.dot(Zs),u=r*h-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(h*l-a*c)*d,p=(r*c-a*l)*d;return s.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,he)===null?!1:he.x>=0&&he.y>=0&&he.x+he.y<=1}static getInterpolation(t,e,n,i,s,r,a,l){return this.getBarycoord(t,e,n,i,he)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,he.x),l.addScaledVector(r,he.y),l.addScaledVector(a,he.z),l)}static getInterpolatedAttribute(t,e,n,i,s,r){return js.setScalar(0),Qs.setScalar(0),tr.setScalar(0),js.fromBufferAttribute(t,e),Qs.fromBufferAttribute(t,n),tr.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(js,s.x),r.addScaledVector(Qs,s.y),r.addScaledVector(tr,s.z),r}static isFrontFacing(t,e,n,i){return Wt.subVectors(n,e),le.subVectors(t,e),Wt.cross(le).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wt.subVectors(this.c,this.b),le.subVectors(this.a,this.b),Wt.cross(le).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return o.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return o.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return o.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return o.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return o.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,a;an.subVectors(i,n),cn.subVectors(s,n),Js.subVectors(t,n);let l=an.dot(Js),h=cn.dot(Js);if(l<=0&&h<=0)return e.copy(n);$s.subVectors(t,i);let c=an.dot($s),u=cn.dot($s);if(c>=0&&u<=c)return e.copy(i);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return r=l/(l-c),e.copy(n).addScaledVector(an,r);Ks.subVectors(t,s);let f=an.dot(Ks),p=cn.dot(Ks);if(p>=0&&f<=p)return e.copy(s);let _=f*h-l*p;if(_<=0&&h>=0&&p<=0)return a=h/(h-p),e.copy(n).addScaledVector(cn,a);let g=c*p-f*u;if(g<=0&&u-c>=0&&f-p>=0)return po.subVectors(s,i),a=(u-c)/(u-c+(f-p)),e.copy(i).addScaledVector(po,a);let v=1/(g+_+d);return r=_*v,a=d*v,e.copy(n).addScaledVector(an,r).addScaledVector(cn,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Io={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ee={h:0,s:0,l:0},Ii={h:0,s:0,l:0};function er(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}var ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ct){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ot.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ot.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ot.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ot.workingColorSpace){if(t=ma(t,1),e=Q(e,0,1),n=Q(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=er(r,s,t+1/3),this.g=er(r,s,t),this.b=er(r,s,t-1/3)}return Ot.colorSpaceToWorking(this,i),this}setStyle(t,e=Ct){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ct){let n=Io[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ue(t.r),this.g=ue(t.g),this.b=ue(t.b),this}copyLinearToSRGB(t){return this.r=un(t.r),this.g=un(t.g),this.b=un(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ct){return Ot.workingToColorSpace(Mt.copy(this),t),Math.round(Q(Mt.r*255,0,255))*65536+Math.round(Q(Mt.g*255,0,255))*256+Math.round(Q(Mt.b*255,0,255))}getHexString(t=Ct){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ot.workingColorSpace){Ot.workingToColorSpace(Mt.copy(this),e);let n=Mt.r,i=Mt.g,s=Mt.b,r=Math.max(n,i,s),a=Math.min(n,i,s),l,h,c=(a+r)/2;if(a===r)l=0,h=0;else{let u=r-a;switch(h=c<=.5?u/(r+a):u/(2-r-a),r){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Ot.workingColorSpace){return Ot.workingToColorSpace(Mt.copy(this),e),t.r=Mt.r,t.g=Mt.g,t.b=Mt.b,t}getStyle(t=Ct){Ot.workingToColorSpace(Mt.copy(this),t);let e=Mt.r,n=Mt.g,i=Mt.b;return t!==Ct?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ee),this.setHSL(Ee.h+t,Ee.s+e,Ee.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ee),t.getHSL(Ii);let n=Os(Ee.h,Ii.h,e),i=Os(Ee.s,Ii.s,e),s=Os(Ee.l,Ii.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mt=new ot;ot.NAMES=Io;var Ea=0,Yn=class extends ke{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ea++}),this.uuid=bn(),this.name="",this.type="Material",this.blending=ar,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lr,this.blendDst=hr,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Xn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ze,this.stencilZFail=ze,this.stencilZPass=ze,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ar&&(n.blending=this.blending),this.side!==qi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lr&&(n.blendSrc=this.blendSrc),this.blendDst!==hr&&(n.blendDst=this.blendDst),this.blendEquation!==cr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xr&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ze&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ze&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ze&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let a in s){let l=s[a];delete l.metadata,r.push(l)}return r}if(e){let s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},pn=class extends Yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fe,this.combine=Nr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ft=new R,Pi=new k,Aa=0,zt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Aa++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yr,this.updateRanges=[],this.gpuType=Or,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Pi.fromBufferAttribute(this,e),Pi.applyMatrix3(t),this.setXY(e,Pi.x,Pi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ft.fromBufferAttribute(this,e),ft.applyMatrix3(t),this.setXYZ(e,ft.x,ft.y,ft.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ft.fromBufferAttribute(this,e),ft.applyMatrix4(t),this.setXYZ(e,ft.x,ft.y,ft.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ft.fromBufferAttribute(this,e),ft.applyNormalMatrix(t),this.setXYZ(e,ft.x,ft.y,ft.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ft.fromBufferAttribute(this,e),ft.transformDirection(t),this.setXYZ(e,ft.x,ft.y,ft.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=At(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=At(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=At(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=At(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=At(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=At(e,this.array),n=At(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=At(e,this.array),n=At(n,this.array),i=At(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=At(e,this.array),n=At(n,this.array),i=At(i,this.array),s=At(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yr&&(t.usage=this.usage),t}};var ji=class extends zt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qi=class extends zt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var st=class extends zt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ca=0,Ft=new pt,nr=new qt,ln=new R,Pt=new ee,On=new ee,mt=new R,_t=class o extends ke{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ca++}),this.uuid=bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ro(t)?Qi:ji)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new K().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ft.makeRotationFromQuaternion(t),this.applyMatrix4(Ft),this}rotateX(t){return Ft.makeRotationX(t),this.applyMatrix4(Ft),this}rotateY(t){return Ft.makeRotationY(t),this.applyMatrix4(Ft),this}rotateZ(t){return Ft.makeRotationZ(t),this.applyMatrix4(Ft),this}translate(t,e,n){return Ft.makeTranslation(t,e,n),this.applyMatrix4(Ft),this}scale(t,e,n){return Ft.makeScale(t,e,n),this.applyMatrix4(Ft),this}lookAt(t){return nr.lookAt(t),nr.updateMatrix(),this.applyMatrix4(nr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ln).negate(),this.translate(ln.x,ln.y,ln.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ee);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Pt.setFromBufferAttribute(s),this.morphTargetsRelative?(mt.addVectors(this.boundingBox.min,Pt.min),this.boundingBox.expandByPoint(mt),mt.addVectors(this.boundingBox.max,Pt.max),this.boundingBox.expandByPoint(mt)):(this.boundingBox.expandByPoint(Pt.min),this.boundingBox.expandByPoint(Pt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ve);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(Pt.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];On.setFromBufferAttribute(a),this.morphTargetsRelative?(mt.addVectors(Pt.min,On.min),Pt.expandByPoint(mt),mt.addVectors(Pt.max,On.max),Pt.expandByPoint(mt)):(Pt.expandByPoint(On.min),Pt.expandByPoint(On.max))}Pt.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)mt.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(mt));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)mt.fromBufferAttribute(a,h),l&&(ln.fromBufferAttribute(t,h),mt.add(ln)),i=Math.max(i,n.distanceToSquared(mt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zt(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new R,l[T]=new R;let h=new R,c=new R,u=new R,d=new k,f=new k,p=new k,_=new R,g=new R;function v(T,m,M){h.fromBufferAttribute(n,T),c.fromBufferAttribute(n,m),u.fromBufferAttribute(n,M),d.fromBufferAttribute(s,T),f.fromBufferAttribute(s,m),p.fromBufferAttribute(s,M),c.sub(h),u.sub(h),f.sub(d),p.sub(d);let E=1/(f.x*p.y-p.x*f.y);isFinite(E)&&(_.copy(c).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(E),g.copy(u).multiplyScalar(f.x).addScaledVector(c,-p.x).multiplyScalar(E),a[T].add(_),a[m].add(_),a[M].add(_),l[T].add(g),l[m].add(g),l[M].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let T=0,m=b.length;T<m;++T){let M=b[T],E=M.start,C=M.count;for(let I=E,P=E+C;I<P;I+=3)v(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let S=new R,x=new R,A=new R,w=new R;function y(T){A.fromBufferAttribute(i,T),w.copy(A);let m=a[T];S.copy(m),S.sub(A.multiplyScalar(A.dot(m))).normalize(),x.crossVectors(w,m);let E=x.dot(l[T])<0?-1:1;r.setXYZW(T,S.x,S.y,S.z,E)}for(let T=0,m=b.length;T<m;++T){let M=b[T],E=M.start,C=M.count;for(let I=E,P=E+C;I<P;I+=3)y(t.getX(I+0)),y(t.getX(I+1)),y(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new zt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new R,s=new R,r=new R,a=new R,l=new R,h=new R,c=new R,u=new R;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,g),a.add(c),l.add(c),h.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mt.fromBufferAttribute(t,e),mt.normalize(),t.setXYZ(e,mt.x,mt.y,mt.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,u=a.normalized,d=new h.constructor(l.length*c),f=0,p=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*c;for(let v=0;v<c;v++)d[p++]=h[f++]}return new zt(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new o,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],h=t(l,n);e.setAttribute(a,h)}let s=this.morphAttributes;for(let a in s){let l=[],h=s[a];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let h=r[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(i[l]=c,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let h in i){let c=i[h];this.setAttribute(h,c.clone(e))}let s=t.morphAttributes;for(let h in s){let c=[],u=s[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let h=0,c=r.length;h<c;h++){let u=r[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mo=new pt,Be=new $i,Li=new Ve,go=new R,Di=new R,Ui=new R,Ni=new R,ir=new R,Fi=new R,_o=new R,Oi=new R,ne=class extends qt{constructor(t=new _t,e=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Fi.set(0,0,0);for(let l=0,h=s.length;l<h;l++){let c=a[l],u=s[l];c!==0&&(ir.fromBufferAttribute(u,t),r?Fi.addScaledVector(ir,c):Fi.addScaledVector(ir.sub(e),c))}e.add(Fi)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Li.copy(n.boundingSphere),Li.applyMatrix4(s),Be.copy(t.ray).recast(t.near),!(Li.containsPoint(Be.origin)===!1&&(Be.intersectSphere(Li,go)===null||Be.origin.distanceToSquared(go)>(t.far-t.near)**2))&&(mo.copy(s).invert(),Be.copy(t.ray).applyMatrix4(mo),!(n.boundingBox!==null&&Be.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Be)))}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,h=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,_=d.length;p<_;p++){let g=d[p],v=r[g.materialIndex],b=Math.max(g.start,f.start),S=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let x=b,A=S;x<A;x+=3){let w=a.getX(x),y=a.getX(x+1),T=a.getX(x+2);i=Bi(this,v,t,n,h,c,u,w,y,T),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=p,v=_;g<v;g+=3){let b=a.getX(g),S=a.getX(g+1),x=a.getX(g+2);i=Bi(this,r,t,n,h,c,u,b,S,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,_=d.length;p<_;p++){let g=d[p],v=r[g.materialIndex],b=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=b,A=S;x<A;x+=3){let w=x,y=x+1,T=x+2;i=Bi(this,v,t,n,h,c,u,w,y,T),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,v=_;g<v;g+=3){let b=g,S=g+1,x=g+2;i=Bi(this,r,t,n,h,c,u,b,S,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Ra(o,t,e,n,i,s,r,a){let l;if(t.side===To?l=n.intersectTriangle(r,s,i,!0,a):l=n.intersectTriangle(i,s,r,t.side===qi,a),l===null)return null;Oi.copy(a),Oi.applyMatrix4(o.matrixWorld);let h=e.ray.origin.distanceTo(Oi);return h<e.near||h>e.far?null:{distance:h,point:Oi.clone(),object:o}}function Bi(o,t,e,n,i,s,r,a,l,h){o.getVertexPosition(a,Di),o.getVertexPosition(l,Ui),o.getVertexPosition(h,Ni);let c=Ra(o,t,e,n,Di,Ui,Ni,_o);if(c){let u=new R;Ae.getBarycoord(_o,Di,Ui,Ni,u),i&&(c.uv=Ae.getInterpolatedAttribute(i,a,l,h,u,new k)),s&&(c.uv1=Ae.getInterpolatedAttribute(s,a,l,h,u,new k)),r&&(c.normal=Ae.getInterpolatedAttribute(r,a,l,h,u,new R),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a,b:l,c:h,normal:new R,materialIndex:0};Ae.getNormal(Di,Ui,Ni,d.normal),c.face=d,c.barycoord=u}return c}var mn=class o extends _t{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],h=[],c=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,r,s,0),p("z","y","x",1,-1,n,e,-t,r,s,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(u,2));function p(_,g,v,b,S,x,A,w,y,T,m){let M=x/y,E=A/T,C=x/2,I=A/2,P=w/2,L=y+1,U=T+1,D=0,H=0,B=new R;for(let X=0;X<U;X++){let W=X*E-I;for(let it=0;it<L;it++){let j=it*M-C;B[_]=j*b,B[g]=W*S,B[v]=P,h.push(B.x,B.y,B.z),B[_]=0,B[g]=0,B[v]=w>0?1:-1,c.push(B.x,B.y,B.z),u.push(it/y),u.push(1-X/T),D+=1}}for(let X=0;X<T;X++)for(let W=0;W<y;W++){let it=d+W+L*X,j=d+W+L*(X+1),J=d+(W+1)+L*(X+1),nt=d+(W+1)+L*X;l.push(it,j,nt),l.push(j,J,nt),H+=6}a.addGroup(f,H,m),f+=H,d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Po(o){let t={};for(let e in o){t[e]={};for(let n in o[e]){let i=o[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function wt(o){let t={};for(let e=0;e<o.length;e++){let n=Po(o[e]);for(let i in n)t[i]=n[i]}return t}var Zn=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var gn=class extends Ce{constructor(t=null,e=1,n=1,i,s,r,a,l,h=fr,c=fr,u,d){super(null,r,a,l,h,c,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _n=class extends zt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},hn=new pt,xo=new pt,zi=[],yo=new ee,Ia=new pt,Bn=new ne,zn=new Ve,Jn=class extends ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _n(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ia)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ee),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hn),yo.copy(t.boundingBox).applyMatrix4(hn),this.boundingBox.union(yo)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ve),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hn),zn.copy(t.boundingSphere).applyMatrix4(hn),this.boundingSphere.union(zn)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Bn.geometry=this.geometry,Bn.material=this.material,Bn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zn.copy(this.boundingSphere),zn.applyMatrix4(n),t.ray.intersectsSphere(zn)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,hn),xo.multiplyMatrices(n,hn),Bn.matrixWorld=xo,Bn.raycast(t,zi);for(let r=0,a=zi.length;r<a;r++){let l=zi[r];l.instanceId=s,l.object=this,e.push(l)}zi.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new _n(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new gn(new Float32Array(i*this.count),i,this.count,Ao,Or));let s=this.morphTexture.source.data.data,r=0;for(let h=0;h<n.length;h++)r+=n[h];let a=this.geometry.morphTargetsRelative?1:1-r,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var $n=class extends Ce{constructor(t,e,n,i,s,r,a,l,h){super(t,e,n,i,s,r,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yt=class o extends _t{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};let h=this;i=Math.floor(i),s=Math.floor(s);let c=[],u=[],d=[],f=[],p=0,_=[],g=n/2,v=0;b(),r===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(f,2));function b(){let x=new R,A=new R,w=0,y=(e-t)/n;for(let T=0;T<=s;T++){let m=[],M=T/s,E=M*(e-t)+t;for(let C=0;C<=i;C++){let I=C/i,P=I*l+a,L=Math.sin(P),U=Math.cos(P);A.x=E*L,A.y=-M*n+g,A.z=E*U,u.push(A.x,A.y,A.z),x.set(L,y,U).normalize(),d.push(x.x,x.y,x.z),f.push(I,1-M),m.push(p++)}_.push(m)}for(let T=0;T<i;T++)for(let m=0;m<s;m++){let M=_[m][T],E=_[m+1][T],C=_[m+1][T+1],I=_[m][T+1];(t>0||m!==0)&&(c.push(M,E,I),w+=3),(e>0||m!==s-1)&&(c.push(E,C,I),w+=3)}h.addGroup(v,w,0),v+=w}function S(x){let A=p,w=new k,y=new R,T=0,m=x===!0?t:e,M=x===!0?1:-1;for(let C=1;C<=i;C++)u.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),p++;let E=p;for(let C=0;C<=i;C++){let P=C/i*l+a,L=Math.cos(P),U=Math.sin(P);y.x=m*U,y.y=g*M,y.z=m*L,u.push(y.x,y.y,y.z),d.push(0,M,0),w.x=L*.5+.5,w.y=U*.5*M+.5,f.push(w.x,w.y),p++}for(let C=0;C<i;C++){let I=A+C,P=E+C;x===!0?c.push(P,P+1,I):c.push(P+1,P,I),T+=3}h.addGroup(v,T,x===!0?1:2),v+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Kn=class o extends _t{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],r=[];a(i),h(n),c(),this.setAttribute("position",new st(s,3)),this.setAttribute("normal",new st(s.slice(),3)),this.setAttribute("uv",new st(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let S=new R,x=new R,A=new R;for(let w=0;w<e.length;w+=3)f(e[w+0],S),f(e[w+1],x),f(e[w+2],A),l(S,x,A,b)}function l(b,S,x,A){let w=A+1,y=[];for(let T=0;T<=w;T++){y[T]=[];let m=b.clone().lerp(x,T/w),M=S.clone().lerp(x,T/w),E=w-T;for(let C=0;C<=E;C++)C===0&&T===w?y[T][C]=m:y[T][C]=m.clone().lerp(M,C/E)}for(let T=0;T<w;T++)for(let m=0;m<2*(w-T)-1;m++){let M=Math.floor(m/2);m%2===0?(d(y[T][M+1]),d(y[T+1][M]),d(y[T][M])):(d(y[T][M+1]),d(y[T+1][M+1]),d(y[T+1][M]))}}function h(b){let S=new R;for(let x=0;x<s.length;x+=3)S.x=s[x+0],S.y=s[x+1],S.z=s[x+2],S.normalize().multiplyScalar(b),s[x+0]=S.x,s[x+1]=S.y,s[x+2]=S.z}function c(){let b=new R;for(let S=0;S<s.length;S+=3){b.x=s[S+0],b.y=s[S+1],b.z=s[S+2];let x=g(b)/2/Math.PI+.5,A=v(b)/Math.PI+.5;r.push(x,1-A)}p(),u()}function u(){for(let b=0;b<r.length;b+=6){let S=r[b+0],x=r[b+2],A=r[b+4],w=Math.max(S,x,A),y=Math.min(S,x,A);w>.9&&y<.1&&(S<.2&&(r[b+0]+=1),x<.2&&(r[b+2]+=1),A<.2&&(r[b+4]+=1))}}function d(b){s.push(b.x,b.y,b.z)}function f(b,S){let x=b*3;S.x=t[x+0],S.y=t[x+1],S.z=t[x+2]}function p(){let b=new R,S=new R,x=new R,A=new R,w=new k,y=new k,T=new k;for(let m=0,M=0;m<s.length;m+=9,M+=6){b.set(s[m+0],s[m+1],s[m+2]),S.set(s[m+3],s[m+4],s[m+5]),x.set(s[m+6],s[m+7],s[m+8]),w.set(r[M+0],r[M+1]),y.set(r[M+2],r[M+3]),T.set(r[M+4],r[M+5]),A.copy(b).add(S).add(x).divideScalar(3);let E=g(A);_(w,M+0,b,E),_(y,M+2,S,E),_(T,M+4,x,E)}}function _(b,S,x,A){A<0&&b.x===1&&(r[S]=b.x-1),x.x===0&&x.z===0&&(r[S]=A/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function v(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.vertices,t.indices,t.radius,t.details)}},jn=class o extends Kn{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new o(t.radius,t.detail)}};var Lt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;e?r=e:r=t*n[s-1];let a=0,l=s-1,h;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),h=n[i]-r,h<0)a=i+1;else if(h>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);let c=n[i],d=n[i+1]-c,f=(r-c)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),a=this.getPoint(s),l=e||(r.isVector2?new k:new R);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new R,i=[],s=[],r=[],a=new R,l=new pt;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new R)}s[0]=new R,r[0]=new R;let h=Number.MAX_VALUE,c=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),d<=h&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Q(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}r[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(Q(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},xn=class extends Lt{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new k){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ts=class extends xn{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function zr(){let o=0,t=0,e=0,n=0;function i(s,r,a,l){o=s,t=a,e=-3*s+3*r-2*a-l,n=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,h){i(r,a,h*(a-s),h*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,h,c,u){let d=(r-s)/h-(a-s)/(h+c)+(a-r)/c,f=(a-r)/c-(l-r)/(c+u)+(l-a)/u;d*=c,f*=c,i(r,a,d,f)},calc:function(s){let r=s*s,a=r*s;return o+t*s+e*r+n*a}}}var ki=new R,sr=new zr,rr=new zr,or=new zr,es=class extends Lt{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new R){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let h,c;this.closed||a>0?h=i[(a-1)%s]:(ki.subVectors(i[0],i[1]).add(i[0]),h=ki);let u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?c=i[(a+2)%s]:(ki.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=ki),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(c),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),sr.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,p,_,g),rr.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,p,_,g),or.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,p,_,g)}else this.curveType==="catmullrom"&&(sr.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),rr.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),or.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return n.set(sr.calc(l),rr.calc(l),or.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new R().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function vo(o,t,e,n,i){let s=(n-t)*.5,r=(i-e)*.5,a=o*o,l=o*a;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*a+s*o+e}function Pa(o,t){let e=1-o;return e*e*t}function La(o,t){return 2*(1-o)*o*t}function Da(o,t){return o*o*t}function Hn(o,t,e,n){return Pa(o,t)+La(o,e)+Da(o,n)}function Ua(o,t){let e=1-o;return e*e*e*t}function Na(o,t){let e=1-o;return 3*e*e*o*t}function Fa(o,t){return 3*(1-o)*o*o*t}function Oa(o,t){return o*o*o*t}function Wn(o,t,e,n,i){return Ua(o,t)+Na(o,e)+Fa(o,n)+Oa(o,i)}var Qn=class extends Lt{constructor(t=new k,e=new k,n=new k,i=new k){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new k){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Wn(t,i.x,s.x,r.x,a.x),Wn(t,i.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ns=class extends Lt{constructor(t=new R,e=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new R){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Wn(t,i.x,s.x,r.x,a.x),Wn(t,i.y,s.y,r.y,a.y),Wn(t,i.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ti=class extends Lt{constructor(t=new k,e=new k){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},is=class extends Lt{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ei=class extends Lt{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Hn(t,i.x,s.x,r.x),Hn(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ss=class extends Lt{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Hn(t,i.x,s.x,r.x),Hn(t,i.y,s.y,r.y),Hn(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ni=class extends Lt{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new k){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),a=s-r,l=i[r===0?r:r-1],h=i[r],c=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(vo(a,l.x,h.x,c.x,u.x),vo(a,l.y,h.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new k().fromArray(i))}return this}},br=Object.freeze({__proto__:null,ArcCurve:ts,CatmullRomCurve3:es,CubicBezierCurve:Qn,CubicBezierCurve3:ns,EllipseCurve:xn,LineCurve:ti,LineCurve3:is,QuadraticBezierCurve:ei,QuadraticBezierCurve3:ss,SplineCurve:ni}),rs=class extends Lt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new br[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],l=a.getLength(),h=l===0?0:1-r/l;return a.getPointAt(h,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new br[i.type]().fromJSON(i))}return this}},ii=class extends rs{constructor(t){super(),this.type="Path",this.currentPoint=new k,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ti(this.currentPoint.clone(),new k(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new ei(this.currentPoint.clone(),new k(t,e),new k(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let a=new Qn(this.currentPoint.clone(),new k(t,e),new k(n,i),new k(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ni(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,a,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,i,s,r,a,l),this}absellipse(t,e,n,i,s,r,a,l){let h=new xn(t,e,n,i,s,r,a,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},de=class extends ii{constructor(t){super(t),this.uuid=bn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ii().fromJSON(i))}return this}};function Ba(o,t,e=2){let n=t&&t.length,i=n?t[0]*e:o.length,s=Lo(o,0,i,e,!0),r=[];if(!s||s.next===s.prev)return r;let a,l,h;if(n&&(s=Ha(o,t,s,e)),o.length>80*e){a=1/0,l=1/0;let c=-1/0,u=-1/0;for(let d=e;d<i;d+=e){let f=o[d],p=o[d+1];f<a&&(a=f),p<l&&(l=p),f>c&&(c=f),p>u&&(u=p)}h=Math.max(c-a,u-l),h=h!==0?32767/h:0}return si(s,r,e,a,l,h,0),r}function Lo(o,t,e,n,i){let s;if(i===t0(o,t,e,n)>0)for(let r=t;r<e;r+=n)s=Mo(r/n|0,o[r],o[r+1],s);else for(let r=e-n;r>=t;r-=n)s=Mo(r/n|0,o[r],o[r+1],s);return s&&yn(s,s.next)&&(oi(s),s=s.next),s}function Ge(o,t){if(!o)return o;t||(t=o);let e=o,n;do if(n=!1,!e.steiner&&(yn(e,e.next)||ht(e.prev,e,e.next)===0)){if(oi(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function si(o,t,e,n,i,s,r){if(!o)return;!r&&s&&Za(o,n,i,s);let a=o;for(;o.prev!==o.next;){let l=o.prev,h=o.next;if(s?ka(o,n,i,s):za(o)){t.push(l.i,o.i,h.i),oi(o),o=h.next,a=h.next;continue}if(o=h,o===a){r?r===1?(o=Va(Ge(o),t),si(o,t,e,n,i,s,2)):r===2&&Ga(o,t,e,n,i,s):si(Ge(o),t,e,n,i,s,1);break}}}function za(o){let t=o.prev,e=o,n=o.next;if(ht(t,e,n)>=0)return!1;let i=t.x,s=e.x,r=n.x,a=t.y,l=e.y,h=n.y,c=Math.min(i,s,r),u=Math.min(a,l,h),d=Math.max(i,s,r),f=Math.max(a,l,h),p=n.next;for(;p!==t;){if(p.x>=c&&p.x<=d&&p.y>=u&&p.y<=f&&Gn(i,a,s,l,r,h,p.x,p.y)&&ht(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ka(o,t,e,n){let i=o.prev,s=o,r=o.next;if(ht(i,s,r)>=0)return!1;let a=i.x,l=s.x,h=r.x,c=i.y,u=s.y,d=r.y,f=Math.min(a,l,h),p=Math.min(c,u,d),_=Math.max(a,l,h),g=Math.max(c,u,d),v=Tr(f,p,t,e,n),b=Tr(_,g,t,e,n),S=o.prevZ,x=o.nextZ;for(;S&&S.z>=v&&x&&x.z<=b;){if(S.x>=f&&S.x<=_&&S.y>=p&&S.y<=g&&S!==i&&S!==r&&Gn(a,c,l,u,h,d,S.x,S.y)&&ht(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=f&&x.x<=_&&x.y>=p&&x.y<=g&&x!==i&&x!==r&&Gn(a,c,l,u,h,d,x.x,x.y)&&ht(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=v;){if(S.x>=f&&S.x<=_&&S.y>=p&&S.y<=g&&S!==i&&S!==r&&Gn(a,c,l,u,h,d,S.x,S.y)&&ht(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=b;){if(x.x>=f&&x.x<=_&&x.y>=p&&x.y<=g&&x!==i&&x!==r&&Gn(a,c,l,u,h,d,x.x,x.y)&&ht(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Va(o,t){let e=o;do{let n=e.prev,i=e.next.next;!yn(n,i)&&Uo(n,e,e.next,i)&&ri(n,i)&&ri(i,n)&&(t.push(n.i,e.i,i.i),oi(e),oi(e.next),e=o=i),e=e.next}while(e!==o);return Ge(e)}function Ga(o,t,e,n,i,s){let r=o;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Ka(r,a)){let l=No(r,a);r=Ge(r,r.next),l=Ge(l,l.next),si(r,t,e,n,i,s,0),si(l,t,e,n,i,s,0);return}a=a.next}r=r.next}while(r!==o)}function Ha(o,t,e,n){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s]*n,l=s<r-1?t[s+1]*n:o.length,h=Lo(o,a,l,n,!1);h===h.next&&(h.steiner=!0),i.push($a(h))}i.sort(Wa);for(let s=0;s<i.length;s++)e=Xa(i[s],e);return e}function Wa(o,t){let e=o.x-t.x;if(e===0&&(e=o.y-t.y,e===0)){let n=(o.next.y-o.y)/(o.next.x-o.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Xa(o,t){let e=qa(o,t);if(!e)return t;let n=No(e,o);return Ge(n,n.next),Ge(e,e.next)}function qa(o,t){let e=t,n=o.x,i=o.y,s=-1/0,r;if(yn(o,e))return e;do{if(yn(o,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,r=e.x<e.next.x?e:e.next,u===n))return r}e=e.next}while(e!==t);if(!r)return null;let a=r,l=r.x,h=r.y,c=1/0;e=r;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Do(i<h?n:s,i,l,h,i<h?s:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);ri(e,o)&&(u<c||u===c&&(e.x>r.x||e.x===r.x&&Ya(r,e)))&&(r=e,c=u)}e=e.next}while(e!==a);return r}function Ya(o,t){return ht(o.prev,o,t.prev)<0&&ht(t.next,o,o.next)<0}function Za(o,t,e,n){let i=o;do i.z===0&&(i.z=Tr(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==o);i.prevZ.nextZ=null,i.prevZ=null,Ja(i)}function Ja(o){let t,e=1;do{let n=o,i;o=null;let s=null;for(t=0;n;){t++;let r=n,a=0;for(let h=0;h<e&&(a++,r=r.nextZ,!!r);h++);let l=e;for(;a>0||l>0&&r;)a!==0&&(l===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,a--):(i=r,r=r.nextZ,l--),s?s.nextZ=i:o=i,i.prevZ=s,s=i;n=r}s.nextZ=null,e*=2}while(t>1);return o}function Tr(o,t,e,n,i){return o=(o-e)*i|0,t=(t-n)*i|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,o|t<<1}function $a(o){let t=o,e=o;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==o);return e}function Do(o,t,e,n,i,s,r,a){return(i-r)*(t-a)>=(o-r)*(s-a)&&(o-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(i-r)*(n-a)}function Gn(o,t,e,n,i,s,r,a){return!(o===r&&t===a)&&Do(o,t,e,n,i,s,r,a)}function Ka(o,t){return o.next.i!==t.i&&o.prev.i!==t.i&&!ja(o,t)&&(ri(o,t)&&ri(t,o)&&Qa(o,t)&&(ht(o.prev,o,t.prev)||ht(o,t.prev,t))||yn(o,t)&&ht(o.prev,o,o.next)>0&&ht(t.prev,t,t.next)>0)}function ht(o,t,e){return(t.y-o.y)*(e.x-t.x)-(t.x-o.x)*(e.y-t.y)}function yn(o,t){return o.x===t.x&&o.y===t.y}function Uo(o,t,e,n){let i=Gi(ht(o,t,e)),s=Gi(ht(o,t,n)),r=Gi(ht(e,n,o)),a=Gi(ht(e,n,t));return!!(i!==s&&r!==a||i===0&&Vi(o,e,t)||s===0&&Vi(o,n,t)||r===0&&Vi(e,o,n)||a===0&&Vi(e,t,n))}function Vi(o,t,e){return t.x<=Math.max(o.x,e.x)&&t.x>=Math.min(o.x,e.x)&&t.y<=Math.max(o.y,e.y)&&t.y>=Math.min(o.y,e.y)}function Gi(o){return o>0?1:o<0?-1:0}function ja(o,t){let e=o;do{if(e.i!==o.i&&e.next.i!==o.i&&e.i!==t.i&&e.next.i!==t.i&&Uo(e,e.next,o,t))return!0;e=e.next}while(e!==o);return!1}function ri(o,t){return ht(o.prev,o,o.next)<0?ht(o,t,o.next)>=0&&ht(o,o.prev,t)>=0:ht(o,t,o.prev)<0||ht(o,o.next,t)<0}function Qa(o,t){let e=o,n=!1,i=(o.x+t.x)/2,s=(o.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==o);return n}function No(o,t){let e=wr(o.i,o.x,o.y),n=wr(t.i,t.x,t.y),i=o.next,s=t.prev;return o.next=t,t.prev=o,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Mo(o,t,e,n){let i=wr(o,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function oi(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function wr(o,t,e){return{i:o,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function t0(o,t,e,n){let i=0;for(let s=t,r=e-n;s<e;s+=n)i+=(o[r]-o[s])*(o[s+1]+o[r+1]),r=s;return i}var Er=class{static triangulate(t,e,n=2){return Ba(t,e,n)}},Bt=class o{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return o.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];So(t),bo(n,t);let r=t.length;e.forEach(So);for(let l=0;l<e.length;l++)i.push(r),r+=e[l].length,bo(n,e[l]);let a=Er.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function So(o){let t=o.length;t>2&&o[t-1].equals(o[0])&&o.pop()}function bo(o,t){for(let e=0;e<t.length;e++)o.push(t[e].x),o.push(t[e].y)}var He=class o extends _t{constructor(t=new de([new k(.5,.5),new k(-.5,.5),new k(-.5,-.5),new k(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){let h=t[a];r(h)}this.setAttribute("position",new st(i,3)),this.setAttribute("uv",new st(s,2)),this.computeVertexNormals();function r(a){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,v=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:e0,S,x=!1,A,w,y,T;v&&(S=v.getSpacedPoints(c),x=!0,d=!1,A=v.computeFrenetFrames(c,!1),w=new R,y=new R,T=new R),d||(g=0,f=0,p=0,_=0);let m=a.extractPoints(h),M=m.shape,E=m.holes;if(!Bt.isClockWise(M)){M=M.reverse();for(let F=0,G=E.length;F<G;F++){let z=E[F];Bt.isClockWise(z)&&(E[F]=z.reverse())}}function I(F){let z=10000000000000001e-36,O=F[0];for(let N=1;N<=F.length;N++){let Y=N%F.length,q=F[Y],Z=q.x-O.x,$=q.y-O.y,rt=Z*Z+$*$,ut=Math.max(Math.abs(q.x),Math.abs(q.y),Math.abs(O.x),Math.abs(O.y)),Qt=z*ut*ut;if(rt<=Qt){F.splice(Y,1),N--;continue}O=q}}I(M),E.forEach(I);let P=E.length,L=M;for(let F=0;F<P;F++){let G=E[F];M=M.concat(G)}function U(F,G,z){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),F.clone().addScaledVector(G,z)}let D=M.length;function H(F,G,z){let O,N,Y,q=F.x-G.x,Z=F.y-G.y,$=z.x-F.x,rt=z.y-F.y,ut=q*q+Z*Z,Qt=q*rt-Z*$;if(Math.abs(Qt)>Number.EPSILON){let Tt=Math.sqrt(ut),te=Math.sqrt($*$+rt*rt),re=G.x-Z/Tt,Si=G.y+q/Tt,Ln=z.x-rt/te,da=z.y+$/te,to=((Ln-re)*rt-(da-Si)*$)/(q*rt-Z*$);O=re+q*to-F.x,N=Si+Z*to-F.y;let eo=O*O+N*N;if(eo<=2)return new k(O,N);Y=Math.sqrt(eo/2)}else{let Tt=!1;q>Number.EPSILON?$>Number.EPSILON&&(Tt=!0):q<-Number.EPSILON?$<-Number.EPSILON&&(Tt=!0):Math.sign(Z)===Math.sign(rt)&&(Tt=!0),Tt?(O=-Z,N=q,Y=Math.sqrt(ut)):(O=q,N=Z,Y=Math.sqrt(ut/2))}return new k(O/Y,N/Y)}let B=[];for(let F=0,G=L.length,z=G-1,O=F+1;F<G;F++,z++,O++)z===G&&(z=0),O===G&&(O=0),B[F]=H(L[F],L[z],L[O]);let X=[],W,it=B.concat();for(let F=0,G=P;F<G;F++){let z=E[F];W=[];for(let O=0,N=z.length,Y=N-1,q=O+1;O<N;O++,Y++,q++)Y===N&&(Y=0),q===N&&(q=0),W[O]=H(z[O],z[Y],z[q]);X.push(W),it=it.concat(W)}let j;if(g===0)j=Bt.triangulateShape(L,E);else{let F=[],G=[];for(let z=0;z<g;z++){let O=z/g,N=f*Math.cos(O*Math.PI/2),Y=p*Math.sin(O*Math.PI/2)+_;for(let q=0,Z=L.length;q<Z;q++){let $=U(L[q],B[q],Y);gt($.x,$.y,-N),O===0&&F.push($)}for(let q=0,Z=P;q<Z;q++){let $=E[q];W=X[q];let rt=[];for(let ut=0,Qt=$.length;ut<Qt;ut++){let Tt=U($[ut],W[ut],Y);gt(Tt.x,Tt.y,-N),O===0&&rt.push(Tt)}O===0&&G.push(rt)}}j=Bt.triangulateShape(F,G)}let J=j.length,nt=p+_;for(let F=0;F<D;F++){let G=d?U(M[F],it[F],nt):M[F];x?(y.copy(A.normals[0]).multiplyScalar(G.x),w.copy(A.binormals[0]).multiplyScalar(G.y),T.copy(S[0]).add(y).add(w),gt(T.x,T.y,T.z)):gt(G.x,G.y,0)}for(let F=1;F<=c;F++)for(let G=0;G<D;G++){let z=d?U(M[G],it[G],nt):M[G];x?(y.copy(A.normals[F]).multiplyScalar(z.x),w.copy(A.binormals[F]).multiplyScalar(z.y),T.copy(S[F]).add(y).add(w),gt(T.x,T.y,T.z)):gt(z.x,z.y,u/c*F)}for(let F=g-1;F>=0;F--){let G=F/g,z=f*Math.cos(G*Math.PI/2),O=p*Math.sin(G*Math.PI/2)+_;for(let N=0,Y=L.length;N<Y;N++){let q=U(L[N],B[N],O);gt(q.x,q.y,u+z)}for(let N=0,Y=E.length;N<Y;N++){let q=E[N];W=X[N];for(let Z=0,$=q.length;Z<$;Z++){let rt=U(q[Z],W[Z],O);x?gt(rt.x,rt.y+S[c-1].y,S[c-1].x+z):gt(rt.x,rt.y,u+z)}}}yt(),Et();function yt(){let F=i.length/3;if(d){let G=0,z=D*G;for(let O=0;O<J;O++){let N=j[O];Me(N[2]+z,N[1]+z,N[0]+z)}G=c+g*2,z=D*G;for(let O=0;O<J;O++){let N=j[O];Me(N[0]+z,N[1]+z,N[2]+z)}}else{for(let G=0;G<J;G++){let z=j[G];Me(z[2],z[1],z[0])}for(let G=0;G<J;G++){let z=j[G];Me(z[0]+D*c,z[1]+D*c,z[2]+D*c)}}n.addGroup(F,i.length/3-F,0)}function Et(){let F=i.length/3,G=0;jt(L,G),G+=L.length;for(let z=0,O=E.length;z<O;z++){let N=E[z];jt(N,G),G+=N.length}n.addGroup(F,i.length/3-F,1)}function jt(F,G){let z=F.length;for(;--z>=0;){let O=z,N=z-1;N<0&&(N=F.length-1);for(let Y=0,q=c+g*2;Y<q;Y++){let Z=D*Y,$=D*(Y+1),rt=G+O+Z,ut=G+N+Z,Qt=G+N+$,Tt=G+O+$;Ne(rt,ut,Qt,Tt)}}}function gt(F,G,z){l.push(F),l.push(G),l.push(z)}function Me(F,G,z){Nt(F),Nt(G),Nt(z);let O=i.length/3,N=b.generateTopUV(n,i,O-3,O-2,O-1);Rt(N[0]),Rt(N[1]),Rt(N[2])}function Ne(F,G,z,O){Nt(F),Nt(G),Nt(O),Nt(G),Nt(z),Nt(O);let N=i.length/3,Y=b.generateSideWallUV(n,i,N-6,N-3,N-2,N-1);Rt(Y[0]),Rt(Y[1]),Rt(Y[3]),Rt(Y[1]),Rt(Y[2]),Rt(Y[3])}function Nt(F){i.push(l[F*3+0]),i.push(l[F*3+1]),i.push(l[F*3+2])}function Rt(F){s.push(F.x),s.push(F.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return n0(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new br[i.type]().fromJSON(i)),new o(n,t.options)}},e0={generateTopUV:function(o,t,e,n,i){let s=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],h=t[i*3],c=t[i*3+1];return[new k(s,r),new k(a,l),new k(h,c)]},generateSideWallUV:function(o,t,e,n,i,s){let r=t[e*3],a=t[e*3+1],l=t[e*3+2],h=t[n*3],c=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],_=t[s*3],g=t[s*3+1],v=t[s*3+2];return Math.abs(a-c)<Math.abs(r-h)?[new k(r,1-l),new k(h,1-u),new k(d,1-p),new k(_,1-v)]:[new k(a,1-l),new k(c,1-u),new k(f,1-p),new k(g,1-v)]}};function n0(o,t,e){if(e.shapes=[],Array.isArray(o))for(let n=0,i=o.length;n<i;n++){let s=o[n];e.shapes.push(s.uuid)}else e.shapes.push(o.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ai=class o extends Kn{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new o(t.radius,t.detail)}};var vn=class o extends _t{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,a=Math.floor(n),l=Math.floor(i),h=a+1,c=l+1,u=t/a,d=e/l,f=[],p=[],_=[],g=[];for(let v=0;v<c;v++){let b=v*d-r;for(let S=0;S<h;S++){let x=S*u-s;p.push(x,-b,0),_.push(0,0,1),g.push(S/a),g.push(1-v/l)}}for(let v=0;v<l;v++)for(let b=0;b<a;b++){let S=b+h*v,x=b+h*(v+1),A=b+1+h*(v+1),w=b+1+h*v;f.push(S,x,w),f.push(x,A,w)}this.setIndex(f),this.setAttribute("position",new st(p,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.width,t.height,t.widthSegments,t.heightSegments)}};var ci=class o extends _t{constructor(t=new de([new k(0,.5),new k(-.5,-.5),new k(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],s=[],r=[],a=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(a,l,c),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new st(i,3)),this.setAttribute("normal",new st(s,3)),this.setAttribute("uv",new st(r,2));function h(c){let u=i.length/3,d=c.extractPoints(e),f=d.shape,p=d.holes;Bt.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,v=p.length;g<v;g++){let b=p[g];Bt.isClockWise(b)===!0&&(p[g]=b.reverse())}let _=Bt.triangulateShape(f,p);for(let g=0,v=p.length;g<v;g++){let b=p[g];f=f.concat(b)}for(let g=0,v=f.length;g<v;g++){let b=f[g];i.push(b.x,b.y,0),s.push(0,0,1),r.push(b.x,b.y)}for(let g=0,v=_.length;g<v;g++){let b=_[g],S=b[0]+u,x=b[1]+u,A=b[2]+u;n.push(S,x,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return i0(e,t)}static fromJSON(t,e){let n=[];for(let i=0,s=t.shapes.length;i<s;i++){let r=e[t.shapes[i]];n.push(r)}return new o(n,t.curveSegments)}};function i0(o,t){if(t.shapes=[],Array.isArray(o))for(let e=0,n=o.length;e<n;e++){let i=o[e];t.shapes.push(i.uuid)}else t.shapes.push(o.uuid);return t}var Mn=class o extends _t{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(r+a,Math.PI),h=0,c=[],u=new R,d=new R,f=[],p=[],_=[],g=[];for(let v=0;v<=n;v++){let b=[],S=v/n,x=0;v===0&&r===0?x=.5/e:v===n&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let w=A/e;u.x=-t*Math.cos(i+w*s)*Math.sin(r+S*a),u.y=t*Math.cos(r+S*a),u.z=t*Math.sin(i+w*s)*Math.sin(r+S*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(w+x,1-S),b.push(h++)}c.push(b)}for(let v=0;v<n;v++)for(let b=0;b<e;b++){let S=c[v][b+1],x=c[v][b],A=c[v+1][b],w=c[v+1][b+1];(v!==0||r>0)&&f.push(S,x,w),(v!==n-1||l<Math.PI)&&f.push(x,A,w)}this.setIndex(f),this.setAttribute("position",new st(p,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zt=class extends Yn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Co,this.normalScale=new k(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fe,this.combine=Nr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Hi(o,t){return!o||o.constructor===t?o:typeof t.BYTES_PER_ELEMENT=="number"?new t(o):Array.prototype.slice.call(o)}function s0(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}var We=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}for(;n<r;){let a=n+r>>>1;t<e[a]?r=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},os=class extends We{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dr,endingEnd:dr}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,a=i[s],l=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case pr:s=t,a=2*e-n;break;case mr:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pr:r=t,l=2*n-e;break;case mr:r=1,l=n+i[1]-i[0];break;default:r=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),_=p*p,g=_*p,v=-d*g+2*d*_-d*p,b=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,S=(-1-f)*g+(1.5+f)*_+.5*p,x=f*g-f*_;for(let A=0;A!==a;++A)s[A]=v*r[c+A]+b*r[h+A]+S*r[l+A]+x*r[u+A];return s}},as=class extends We{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(n-e)/(i-e),u=1-c;for(let d=0;d!==a;++d)s[d]=r[h+d]*u+r[l+d]*c;return s}},cs=class extends We{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Dt=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hi(e,this.TimeBufferType),this.values=Hi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Hi(t.times,Array),values:Hi(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new cs(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new as(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new os(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case qn:e=this.InterpolantFactoryMethodDiscrete;break;case Yi:e=this.InterpolantFactoryMethodLinear;break;case Wi:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qn;case this.InterpolantFactoryMethodLinear:return Yi;case this.InterpolantFactoryMethodSmooth:return Wi}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<t;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),t=!1;break}r=l}if(i!==void 0&&s0(i))for(let a=0,l=i.length;a!==l;++a){let h=i[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Wi,s=t.length-1,r=1;for(let a=1;a<s;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[d+p]||_!==e[f+p]){l=!0;break}}}if(l){if(a!==r){t[r]=t[a];let u=a*n,d=r*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,l=r*n,h=0;h!==n;++h)e[l+h]=e[a+h];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Dt.prototype.ValueTypeName="";Dt.prototype.TimeBufferType=Float32Array;Dt.prototype.ValueBufferType=Float32Array;Dt.prototype.DefaultInterpolation=Yi;var Re=class extends Dt{constructor(t,e,n){super(t,e,n)}};Re.prototype.ValueTypeName="bool";Re.prototype.ValueBufferType=Array;Re.prototype.DefaultInterpolation=qn;Re.prototype.InterpolantFactoryMethodLinear=void 0;Re.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Dt{constructor(t,e,n,i){super(t,e,n,i)}};ls.prototype.ValueTypeName="color";var hs=class extends Dt{constructor(t,e,n,i){super(t,e,n,i)}};hs.prototype.ValueTypeName="number";var us=class extends We{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),h=t*a;for(let c=h+a;h!==c;h+=4)Xt.slerpFlat(s,0,r,h-a,r,h,l);return s}},li=class extends Dt{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new us(this.times,this.values,this.getValueSize(),t)}};li.prototype.ValueTypeName="quaternion";li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ie=class extends Dt{constructor(t,e,n){super(t,e,n)}};Ie.prototype.ValueTypeName="string";Ie.prototype.ValueBufferType=Array;Ie.prototype.DefaultInterpolation=qn;Ie.prototype.InterpolantFactoryMethodLinear=void 0;Ie.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Dt{constructor(t,e,n,i){super(t,e,n,i)}};fs.prototype.ValueTypeName="vector";var ds=class{constructor(t,e,n){let i=this,s=!1,r=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(c){a++,s===!1&&i.onStart!==void 0&&i.onStart(c,r,a),s=!0},this.itemEnd=function(c){r++,i.onProgress!==void 0&&i.onProgress(c,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],p=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Fo=new ds,ps=class{constructor(t){this.manager=t!==void 0?t:Fo,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ps.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr="\\[\\]\\.:\\/",r0=new RegExp("["+kr+"]","g"),Vr="[^"+kr+"]",o0="[^"+kr.replace("\\.","")+"]",a0=/((?:WC+[\/:])*)/.source.replace("WC",Vr),c0=/(WCOD+)?/.source.replace("WCOD",o0),l0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vr),h0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vr),u0=new RegExp("^"+a0+c0+l0+h0+"$"),f0=["material","materials","bones","map"],Ar=class{constructor(t,e,n){let i=n||ct.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ct=class o{constructor(t,e,n){this.path=e,this.parsedPath=n||o.parseTrackName(e),this.node=o.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new o.Composite(t,e,n):new o(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(r0,"")}static parseTrackName(t){let e=u0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);f0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=o.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let r=t[i];if(r===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=Ar;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var x0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y0=`#ifdef USE_ALPHAHASH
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
#endif`,v0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T0=`#ifdef USE_AOMAP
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
#endif`,w0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,E0=`#ifdef USE_BATCHING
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
#endif`,A0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P0=`#ifdef USE_IRIDESCENCE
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
#endif`,L0=`#ifdef USE_BUMPMAP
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,V0=`#define PI 3.141592653589793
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
} // validated`,G0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,H0=`vec3 transformedNormal = objectNormal;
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
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",J0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tc=`#ifdef USE_ENVMAP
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
#endif`,ec=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ic=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rc=`#ifdef USE_GRADIENTMAP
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
}`,oc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ac=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lc=`uniform bool receiveShadow;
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
#endif`,hc=`#ifdef USE_ENVMAP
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
#endif`,uc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mc=`PhysicalMaterial material;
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
#endif`,gc=`struct PhysicalMaterial {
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
}`,_c=`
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
#endif`,xc=`#if defined( RE_IndirectDiffuse )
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
#endif`,yc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ec=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ac=`#if defined( USE_POINTS_UV )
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
#endif`,Cc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ic=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dc=`#ifdef USE_MORPHTARGETS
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
#endif`,Uc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Oc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kc=`#ifdef USE_NORMALMAP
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
#endif`,Vc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$c=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,el=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nl=`float getShadowMask() {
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
}`,il=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sl=`#ifdef USE_SKINNING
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
#endif`,rl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ol=`#ifdef USE_SKINNING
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
#endif`,al=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ll=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hl=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ul=`#ifdef USE_TRANSMISSION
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
#endif`,fl=`#ifdef USE_TRANSMISSION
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
#endif`,dl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ml=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_l=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xl=`uniform sampler2D t2D;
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
}`,yl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vl=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ml=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bl=`#include <common>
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
}`,Tl=`#if DEPTH_PACKING == 3200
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
}`,wl=`#define DISTANCE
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
}`,El=`#define DISTANCE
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
}`,Al=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rl=`uniform float scale;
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
}`,Il=`uniform vec3 diffuse;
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
}`,Pl=`#include <common>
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
}`,Ll=`uniform vec3 diffuse;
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
}`,Dl=`#define LAMBERT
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
}`,Ul=`#define LAMBERT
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
}`,Nl=`#define MATCAP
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
}`,Fl=`#define MATCAP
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
}`,Ol=`#define NORMAL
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
}`,Bl=`#define NORMAL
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
}`,zl=`#define PHONG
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
}`,kl=`#define PHONG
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
}`,Vl=`#define STANDARD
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
}`,Gl=`#define STANDARD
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
}`,Hl=`#define TOON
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
}`,Wl=`#define TOON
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
}`,Xl=`uniform float size;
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
}`,ql=`uniform vec3 diffuse;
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
}`,Yl=`#include <common>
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
}`,Zl=`uniform vec3 color;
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
}`,Jl=`uniform float rotation;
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
}`,$l=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:x0,alphahash_pars_fragment:y0,alphamap_fragment:v0,alphamap_pars_fragment:M0,alphatest_fragment:S0,alphatest_pars_fragment:b0,aomap_fragment:T0,aomap_pars_fragment:w0,batching_pars_vertex:E0,batching_vertex:A0,begin_vertex:C0,beginnormal_vertex:R0,bsdfs:I0,iridescence_fragment:P0,bumpmap_pars_fragment:L0,clipping_planes_fragment:D0,clipping_planes_pars_fragment:U0,clipping_planes_pars_vertex:N0,clipping_planes_vertex:F0,color_fragment:O0,color_pars_fragment:B0,color_pars_vertex:z0,color_vertex:k0,common:V0,cube_uv_reflection_fragment:G0,defaultnormal_vertex:H0,displacementmap_pars_vertex:W0,displacementmap_vertex:X0,emissivemap_fragment:q0,emissivemap_pars_fragment:Y0,colorspace_fragment:Z0,colorspace_pars_fragment:J0,envmap_fragment:$0,envmap_common_pars_fragment:K0,envmap_pars_fragment:j0,envmap_pars_vertex:Q0,envmap_physical_pars_fragment:hc,envmap_vertex:tc,fog_vertex:ec,fog_pars_vertex:nc,fog_fragment:ic,fog_pars_fragment:sc,gradientmap_pars_fragment:rc,lightmap_pars_fragment:oc,lights_lambert_fragment:ac,lights_lambert_pars_fragment:cc,lights_pars_begin:lc,lights_toon_fragment:uc,lights_toon_pars_fragment:fc,lights_phong_fragment:dc,lights_phong_pars_fragment:pc,lights_physical_fragment:mc,lights_physical_pars_fragment:gc,lights_fragment_begin:_c,lights_fragment_maps:xc,lights_fragment_end:yc,logdepthbuf_fragment:vc,logdepthbuf_pars_fragment:Mc,logdepthbuf_pars_vertex:Sc,logdepthbuf_vertex:bc,map_fragment:Tc,map_pars_fragment:wc,map_particle_fragment:Ec,map_particle_pars_fragment:Ac,metalnessmap_fragment:Cc,metalnessmap_pars_fragment:Rc,morphinstance_vertex:Ic,morphcolor_vertex:Pc,morphnormal_vertex:Lc,morphtarget_pars_vertex:Dc,morphtarget_vertex:Uc,normal_fragment_begin:Nc,normal_fragment_maps:Fc,normal_pars_fragment:Oc,normal_pars_vertex:Bc,normal_vertex:zc,normalmap_pars_fragment:kc,clearcoat_normal_fragment_begin:Vc,clearcoat_normal_fragment_maps:Gc,clearcoat_pars_fragment:Hc,iridescence_pars_fragment:Wc,opaque_fragment:Xc,packing:qc,premultiplied_alpha_fragment:Yc,project_vertex:Zc,dithering_fragment:Jc,dithering_pars_fragment:$c,roughnessmap_fragment:Kc,roughnessmap_pars_fragment:jc,shadowmap_pars_fragment:Qc,shadowmap_pars_vertex:tl,shadowmap_vertex:el,shadowmask_pars_fragment:nl,skinbase_vertex:il,skinning_pars_vertex:sl,skinning_vertex:rl,skinnormal_vertex:ol,specularmap_fragment:al,specularmap_pars_fragment:cl,tonemapping_fragment:ll,tonemapping_pars_fragment:hl,transmission_fragment:ul,transmission_pars_fragment:fl,uv_pars_fragment:dl,uv_pars_vertex:pl,uv_vertex:ml,worldpos_vertex:gl,background_vert:_l,background_frag:xl,backgroundCube_vert:yl,backgroundCube_frag:vl,cube_vert:Ml,cube_frag:Sl,depth_vert:bl,depth_frag:Tl,distanceRGBA_vert:wl,distanceRGBA_frag:El,equirect_vert:Al,equirect_frag:Cl,linedashed_vert:Rl,linedashed_frag:Il,meshbasic_vert:Pl,meshbasic_frag:Ll,meshlambert_vert:Dl,meshlambert_frag:Ul,meshmatcap_vert:Nl,meshmatcap_frag:Fl,meshnormal_vert:Ol,meshnormal_frag:Bl,meshphong_vert:zl,meshphong_frag:kl,meshphysical_vert:Vl,meshphysical_frag:Gl,meshtoon_vert:Hl,meshtoon_frag:Wl,points_vert:Xl,points_frag:ql,shadow_vert:Yl,shadow_frag:Zl,sprite_vert:Jl,sprite_frag:$l},V={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new k(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new k(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},Oo={basic:{uniforms:wt([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:wt([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new ot(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:wt([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:wt([V.common,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.roughnessmap,V.metalnessmap,V.fog,V.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:wt([V.common,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.gradientmap,V.fog,V.lights,{emissive:{value:new ot(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:wt([V.common,V.bumpmap,V.normalmap,V.displacementmap,V.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:wt([V.points,V.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:wt([V.common,V.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:wt([V.common,V.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:wt([V.common,V.bumpmap,V.normalmap,V.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:wt([V.sprite,V.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:wt([V.common,V.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:wt([V.lights,V.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Oo.physical={uniforms:wt([Oo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new k(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new k},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new k},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Xe=(1+Math.sqrt(5))/2,Tn=1/Xe,e9=[new R(-Xe,Tn,0),new R(Xe,Tn,0),new R(-Tn,0,Xe),new R(Tn,0,Xe),new R(0,Xe,-Tn),new R(0,Xe,Tn),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];var n9=new Float32Array(16),i9=new Float32Array(9),s9=new Float32Array(4);var r9={[Cr]:Rr,[Ir]:Dr,[Pr]:Ur,[Xn]:Lr,[Rr]:Cr,[Dr]:Ir,[Ur]:Pr,[Lr]:Xn};function zo(o){let t=[];function e(i){i.computeBoundingBox(),t.push({o:{geometry:i,matrixWorld:new pt},box:i.boundingBox})}function n(i,s,r){let a=new de(i.map(([l,h])=>new k(l,-h)));e(new He(a,{depth:r-s,bevelEnabled:!1}).rotateX(-Math.PI/2).translate(0,s,0))}n(o.boundary,-.5,.08);for(let[i,s,r,a,l]of o.obstacles)Array.isArray(r)?n(r,i,s):e(new Yt(l,l,s-i,10).translate(r,(i+s)/2,a));return{solid:t,plants:new Map}}var Bo=["#ff8764","#fbce66","#cb9aff"];function ko(o,t,e=1,n=0,i=0){let s,r=([h,,c])=>[h*e+n,c*e+i];function a(h,c){h.beginPath();for(let[u,d]of c)h.lineTo(u,d)}function l(h,c,u){let d=document.createElement("canvas");d.width=1260,d.height=900;let f=d.getContext("2d");f.setTransform(3,0,0,3,540,396),f.lineCap=f.lineJoin="round",f.fillStyle="#061721ed",f.fillRect(-180,-132,420,300);let p=(g,v)=>{a(f,g),f.closePath(),f.fillStyle=v,f.fill()},_=(g,v,b)=>{a(f,g),f.strokeStyle=v,f.lineWidth=b,f.stroke()};f.save(),f.translate(n,i),f.scale(e,e),p(o.boundary,"#1a4344"),_([...o.boundary,o.boundary[0]],"#538583",1);for(let{points:g,width:v}of o.roads)_(g,"#436461",v);if(o.plaza){p(o.plaza,"#516e6c"),p(o.track,"#915951"),p(o.pitch,"#366d59");for(let g of o.courts)p(g,"#427880");p(o.island,"#295345"),p(o.pond,"#247596")}else for(let g of o.lakes)p(g,"#19719a");for(let g of o.buildings)p(g.points.map(([v,b])=>[v+2,b+3]),"#102c33"),p(g.points,"#8aa6a6"),_([...g.points,g.points[0]],"#ccded5",.55);o.detail?.(f,p,_,u),f.restore();for(let g=-180;g<=240;g+=20)_([[g,-132],[g,168]],"#d6ffff18",.45);for(let g=-120;g<168;g+=20)_([[-180,g],[240,g]],"#d6ffff18",.45);for(let g of h){let v=c.roads[g].map(r);_(v,"#0b1624",u?4:7),_(v,Bo[g%3],u?2:4),f.setLineDash([.5,7]),_(v,"#fff",1.3),f.setLineDash([]);let[b,S]=v[0];f.beginPath(),f.arc(b,S,u?3:6,0,Math.PI*2),f.fillStyle=Bo[g%3],f.fill()}f.textAlign="center",f.lineWidth=u?2.8:4,f.strokeStyle="#081b26";for(let[g,v,b]of t.slice(0,u?t.length:3))f.font="bold "+(u?7:15)+"px system-ui",f.strokeText(g,v,b),f.fillStyle="#edfffe",f.fillText(g,v,b);return f.font="bold "+(u?7:13)+"px system-ui",f.fillStyle="#90d9d6",f.fillText("\u2191 N",213,-104),d}return function(c,u,d,f,p,_){let g=c.canvas,v=_?3:1;if(g.width!==420*v&&(g.width=420*v,g.height=300*v),!f||!p)return;let b=f.escape?[]:p.routes||[0,1,2],S=b.join()+_;(s?.key!==S||s.config!==f)&&(s={key:S,config:f,layer:l(b,f,_)}),c.save(),c.resetTransform(),c.clearRect(0,0,g.width,g.height),c.drawImage(s.layer,0,0,g.width,g.height),c.setTransform(v,0,0,v,180*v,132*v);function x(A,w,y,T=!1){let[m,M]=r(A);c.save(),c.translate(m,M),c.fillStyle=w,c.strokeStyle="#061b27",c.lineWidth=_?1:1.8,_||(y*=1.85),c.beginPath(),T?(c.rotate(Math.PI/4),c.rect(-y,-y,2*y,2*y)):c.arc(0,0,y,0,Math.PI*2),c.fill(),c.stroke(),c.restore()}for(let[A]of p.rifts||[])x(f.rifts[A][0],"#c362ff",3,!0);for(let[,,,A]of p.towers||[])x(A,"#69acf4",2.1,!0);for(let[,A]of p.crates||[])x(A,"#ffc445",2.4,!0);for(let A of window.__campusWorld?.getRemotePlayers?.()||[]){let w=A[6]==="zombie";x(A,w?"#ff405c":"#67ff9e",w?1.9:2.7,w)}if(!f.casual){let A=f.roads[0].at(-1);if(x(A,"#47ffe3",3.7,!f.escape),f.escape){let[w,y]=r(A),T=_?7:14;c.save(),c.translate(w,y),c.strokeStyle="#47ffe3",c.lineWidth=_?1:1.5,a(c,[[0,0],[-T*2,-T*2],[-T*3,-T*2]]),c.stroke(),c.textAlign="right",c.font="bold "+T+"px system-ui",c.lineWidth=_?3:5,c.strokeStyle="#091d29",c.fillStyle="#93ffed";let m=_?"\u51FA\u751F\u70B9 \xB7 \u5546\u5E97":"\u51FA\u751F\u70B9";c.strokeText(m,-T*3,-T*1.65),c.fillText(m,-T*3,-T*1.65),c.restore(),x(f.depot,"#a6ff93",2.4)}if(_){let[w,y]=r(f.depot);c.strokeStyle="#9affbb",c.lineWidth=1,a(c,[[w,y],[52,-33],[75,-33]]),c.stroke(),c.fillStyle="#091d29",c.fillRect(52,-39,33,11),c.fillStyle="#9affbb",c.font="bold 7px system-ui",c.fillText("\u5F39\u836F\u7BB1",56,-31)}}c.translate(...r([u[0],0,-u[1]])),c.rotate(-d),_||c.scale(1.8,1.8),a(c,[[-1,0],[-11,-16],[11,-16],[1,0]]),c.fillStyle="#bcffff60",c.fill(),a(c,[[0,-7],[4,4],[0,2],[-4,4]]),c.closePath(),c.strokeStyle="#062636",c.lineWidth=2,c.stroke(),c.fillStyle="#fff",c.fill(),c.restore()}}function Go(o,t=!1){let e=o[0].index!==null,n=new Set(Object.keys(o[0].attributes)),i=new Set(Object.keys(o[0].morphAttributes)),s={},r={},a=o[0].morphTargetsRelative,l=new _t,h=0;for(let c=0;c<o.length;++c){let u=o[c],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,c),h+=f}}if(e){let c=0,u=[];for(let d=0;d<o.length;++d){let f=o[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+c);c+=o[d].attributes.position.count}l.setIndex(u)}for(let c in s){let u=Vo(s[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in r){let u=r[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<r[c].length;++_)f.push(r[c][_][d]);let p=Vo(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}return l}function Vo(o){let t,e,n,i=-1,s=0;for(let h=0;h<o.length;++h){let c=o[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=c.gpuType),i!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*e}let r=new t(s),a=new zt(r,e,n),l=0;for(let h=0;h<o.length;++h){let c=o[h];if(c.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=c.count;d<f;d++)for(let p=0;p<e;p++){let _=c.getComponent(d,p);a.setComponent(d+u,p,_)}}else r.set(c.array,l);l+=c.count*e}return i!==void 0&&(a.gpuType=i),a}function pe(o){return()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296}function Ho(o,t,e){let n=document.createElement("canvas");n.width=o,n.height=t,e(n.getContext("2d"),o,t);let i=new $n(n);return i.colorSpace=Ct,i.anisotropy=8,i}function Wo(){let o=pe(173),t=Ho(1024,1024,(e,n,i)=>{e.fillStyle="#abaeac",e.fillRect(0,0,n,i);for(let s=0;s<8;s++)for(let r=-1;r<8;r++){let a=Math.floor(o()*15);e.fillStyle="rgb("+(220+a)+","+(213+a)+","+(200+a)+")",e.fillRect(s*128+1,r*128+1+64*(s%2),126,126)}for(let s=0;s<52e3;s++)e.fillStyle=o()<.5?"#ffffff38":"#6e607320",e.fillRect(o()*1024,o()*1024,o()*3,o()*3)});return t.wrapS=t.wrapT=fn,t.repeat.set(1/6.4,1/6.4),new Zt({map:t})}function Kl(){let t=new Uint8Array(16384).fill(255);for(let n=0;n<64;n++)for(let i=0;i<64;i++){let s=(i+n)%64,r=(i-n+64)%64;t[(n*64+i)*4+3]=Math.min(s,r,64-s,64-r)<3?255:0}let e=new gn(t,64,64);return e.wrapS=e.wrapT=fn,e.repeat.set(14,21),e.generateMipmaps=!0,e.minFilter=gs,e.magFilter=ms,e.needsUpdate=!0,new Zt({map:e,transparent:!0,depthWrite:!1,side:Sn})}function Xo(o){let t={chainLink:new vn,canopy:new Yt(1,1,1,24,1,!0,Math.PI/2,Math.PI).rotateX(Math.PI/2),dome:new Mn(1,36,12,0,Math.PI*2,0,Math.PI/2),box:new mn,window:new mn,lamp:new Yt(1,1,1,12),ball:new Mn(1,10,7),crown:new jn(1,0),leaf:new ai(1,0),cylinder:new Yt(1,1,1,10),disc:new Yt(1,1,1,56),cone:new Yt(.6,1,1,8)},e=new Map,n=new Map,i=new qt,s=new Zt,r=s.clone(),a=new ot,l=new Map;function h(b){return typeof b=="object"?b:(l.has(b)||l.set(b,new Zt({color:b})),l.get(b))}function c(b,S,x,A,w,y,T,m,M=0,E=!0,C=0,I=0){let P=["crown","leaf","cone","box","cylinder","window"].includes(b)?Math.floor(x/88)+","+Math.floor(w/88):"",L=b+(E?"s":"-")+P;e.has(L)||e.set(L,{shape:b,shadow:E,parts:[]}),i.position.set(x,A,w),i.rotation.set(I,M,C,"YXZ"),i.scale.set(y,T,m),i.updateMatrix(),e.get(L).parts.push([i.matrix.clone(),a.set(S).clone()])}function u(b,S,x,A,w,y,T,m=0,M=!0,E=0,C=0){c("box",b,S,x,A,w,y,T,m,M,E,C)}function d(b,S,x,A,w=A,y=!0){let T=new R(...S),m=new R(...x),M=m.clone().sub(T),E=new Xt().setFromUnitVectors(new R(0,1,0),M.clone().normalize()),C=new fe().setFromQuaternion(E,"YXZ");c("cylinder",b,...T.lerp(m,.5).toArray(),A,M.length(),w,C.y,y,C.z,C.x)}function f(b,S,x,A,w,y=.035,T=!1){let m=x[0]-S[0],M=x[1]-S[1];u(b,(S[0]+x[0])/2,A,(S[1]+x[1])/2,Math.hypot(m,M)+.03,y,w,Math.atan2(-M,m),T)}function p(b,S,x=0,A=0,w=!0){let y=new de(b.map(([E,C])=>new k(E,-C))),T=A?new He(y,{depth:A,bevelEnabled:!1}):new ci(y);if(T.rotateX(-Math.PI/2),typeof x=="function"){let E=T.attributes.position;for(let C=0;C<E.count;C++)E.setY(C,x(E.getX(C),E.getZ(C)));T.computeVertexNormals()}else T.translate(0,x,0);let m=h(S),M=m.uuid+!!A+w;n.has(M)||n.set(M,{m,shadow:!!A&&w,parts:[]}),n.get(M).parts.push(T)}function _(b,S,x,A,w,y=.04,T=0,m=2*Math.PI,M=80){let E=[],C=[];for(let I=0;I<=M;I++){let P=T+I*(m-T-1e-4)/M;E.push([b+x*Math.cos(P),S+x*Math.sin(P)]),C.push([b+(x-A)*Math.cos(P),S+(x-A)*Math.sin(P)])}p([...E,...C.reverse()],w,y)}function g(b,S,x,A,w,y,T,m="#ffffff",M="",E="Microsoft YaHei",C=800,I=!1,P=!1){let L=Ho(I?160:Math.max(128,Math.round(128*w/y)),I?128*b.length:128,(D,H,B)=>{if(M&&(D.fillStyle=M,D.fillRect(0,0,H,B)),D.fillStyle=m,D.textAlign="center",D.textBaseline="middle",D.font=C+' 100px "'+E+'", sans-serif',P){D.shadowColor="#493413",D.shadowBlur=5,D.shadowOffsetX=3,D.shadowOffsetY=5;let X=D.createLinearGradient(28,0,H-28,0);X.addColorStop(0,"#bb8027"),X.addColorStop(.38,"#ffed9e"),X.addColorStop(.68,m),X.addColorStop(1,"#b4791a"),D.fillStyle=X}I?[...b].forEach((X,W)=>D.fillText(X,H*.5,128*(W+.53),H*.95)):D.fillText(b,H*.5,B*.53,H*.95)}),U=new ne(new vn(w,y),new pn({map:L,transparent:!0,depthWrite:!1}));return U.position.set(S,x,A),U.rotation.y=T,o.add(U),U}function v(){for(let{shape:b,shadow:S,parts:x}of e.values()){let A=b==="chainLink"?Kl():b==="canopy"?new Zt({transparent:!0,opacity:.39,depthWrite:!1,side:Sn}):["window","lamp"].includes(b)?r:s,w=new Jn(t[b],A,x.length);x.forEach(([y,T],m)=>{w.setMatrixAt(m,y),w.setColorAt(m,T)}),w.castShadow=S,w.receiveShadow=!0,o.add(w)}for(let{m:b,shadow:S,parts:x}of n.values()){let A=new ne(Go(x),b);A.receiveShadow=!0,A.castShadow=S,o.add(A),x.forEach(w=>w.dispose())}e.clear(),n.clear()}return{box:u,stamp:c,strip:f,surface:p,beam:d,ring:_,label:g,finish:v,windows:r}}var me={source:"\xA9 OpenStreetMap contributors, ODbL 1.0",boundary:[[-47.4,-118.9],[-130,-84.8],[-167,-83.1],[-170.3,87.4],[-163.2,100.6],[-118.9,106.1],[-86.3,100],[-59.8,68.1],[10.4,67.6],[20.4,88.5],[37.5,153.4],[75.8,151.9],[103,131.2],[119.1,118.9],[131.8,123.8],[173,136],[219.8,140.1],[217.7,113.8],[202.3,109.2],[201.5,101.6],[201.3,89.9],[203.2,80.7],[203.3,71.2],[202.8,59.3],[198.7,25.7],[192.8,-7.9],[185.3,-32.4],[174.4,-33.3],[163,-34.4],[160.5,-34.7],[45.2,-48.9],[21.9,-96.8],[-24.6,-74.6]],buildings:[{id:1209543735,name:"\u529E\u516C\u5BA4",floors:5,kind:"arc",points:[[17.5,-32.9],[22.5,-30.7],[27.1,-27.5],[31.8,-23.2],[35.7,-17.3],[37.8,-11.6],[38.1,-5.9],[37.7,-.2],[36.5,3.9],[34.8,8.1],[32.6,11.2],[28.7,15.7],[27.2,17.6],[35.4,24.3],[41.5,15.5],[43.3,11],[45.5,5.4],[46.9,-2.1],[46.8,-8.4],[46,-12.9],[45.8,-14.3],[45.5,-16.2],[44.5,-18.8],[43.4,-21.4],[40.9,-25.6],[37.5,-30.2],[33.8,-34.3],[30.9,-36.3],[28.1,-38.7],[24.4,-40.5],[20.1,-41.4]]},{id:1209742918,name:"",floors:4,kind:"pond",points:[[-41,-16.4],[-25.3,-12.6],[-26,-8.4],[-25.9,-3.7],[-24.9,1.8],[-23.8,6.9],[-22.3,11.3],[-19.8,15],[-16.9,19],[-13.2,22.3],[-8.5,24.1],[-2.2,24.3],[5,24.2],[5.1,31.7],[-22.5,31.6],[-26.7,29.8],[-30.8,26.4],[-34.8,22],[-37.5,16.2],[-39.2,10.8],[-40.8,4.6]]},{id:1209543719,name:"\u793C\u5802",floors:3,kind:"hall",points:[[-20.7,-66.7],[-6.8,-37.2],[29,-53.8],[15.1,-83.3]]},{id:1209543717,name:"\u4F53\u80B2\u9986",floors:3,kind:"stadium",points:[[-71.8,-27.2],[-71.2,57.2],[-44.3,57.1],[-44.9,-27.4]]},{id:165903083,name:"\u4F53\u80B2\u9986",floors:3,kind:"gym",points:[[-38.6,63.2],[5,63.3],[5.1,31.7],[-22.5,31.6],[-38.6,31.6]]},{id:1209543718,name:"\u4FDD\u5B89\u5BBF\u820D",floors:3,kind:"block",points:[[-101.8,-87.9],[-95.4,-72.9],[-70.4,-83.6],[-46,-93.9],[-50,-103.1],[-55.9,-103],[-62,-104.9]]},{id:1209543720,name:"\u56FE\u4E66\u9986",floors:5,kind:"library",points:[[45.1,75.7],[42.2,77.9],[38.6,80.8],[36.2,83.8],[33.8,86.6],[34.4,89.3],[36.1,90.8],[42.4,91.4],[46.6,90.7],[52,88.4],[58.1,84.2],[59.3,82.9],[61.5,80.5],[63.4,76.7],[63.4,75],[62.9,73.5],[60.7,73],[57.6,72.8],[53.5,73],[49.2,74.1]]},{id:1209543721,name:"\u5B66\u751F\u996D\u5802",floors:3,kind:"block",points:[[52,110.3],[49.7,110.6],[47.7,112.4],[45.7,115.3],[43.9,119.5],[42.7,123],[42.6,127.1],[42.7,131.5],[43.6,135],[45.2,139],[47.2,142.3],[50.1,143.8],[52.1,144.4],[54.3,144.2],[56.3,143.4],[58.5,141.5],[60.5,139.1],[62.1,134],[63,129.4],[63.2,124.7],[62.7,120.5],[61.6,117.5],[60.2,114.7],[58.8,112.5],[57.2,110.9],[55.6,110.1],[53.9,109.8]]},{id:1209543722,name:"1\u53F7\u697C",floors:5,kind:"block",points:[[58,-30.2],[56.9,-23.1],[56,-16.9],[105.6,-9.5],[107.5,-23.1]]},{id:1209543723,name:"2\u53F7\u697C",floors:5,kind:"block",points:[[52.7,5],[50.5,19.1],[100.4,26.6],[102.6,12]]},{id:1209543724,name:"3\u53F7\u697C",floors:5,kind:"block",points:[[108.9,10.4],[106.9,23.3],[156.1,30.8],[157.1,24.1],[158.1,17.6]]},{id:1209543725,name:"\u5B9E\u9A8C\u697C",floors:5,kind:"block",points:[[114.2,-28.2],[111.8,-10.7],[162.1,-2.9],[164.8,-20.6]]},{id:1209543726,name:"\u4E2D\u5EAD",floors:5,kind:"bridge",points:[[109.1,-34.6],[108.3,-28.5],[107.5,-23.1],[105.6,-9.5],[104,2.2],[102.6,12],[100.4,26.6],[98.9,37.3],[97.4,47.8],[103.4,48.6],[104.8,38.3],[106.9,23.3],[108.9,10.4],[109.9,3.1],[111.8,-10.7],[114.2,-28.2],[115,-33.7]]},{id:1209543727,name:"4\u53F7\u697C",floors:5,kind:"block",points:[[49.8,41.5],[48.2,53.3],[157.7,67.9],[159.3,56],[103.4,48.6],[97.4,47.8]]},{id:1209543729,name:"\u5973\u751F\u5BBF\u820D",floors:6,kind:"block",points:[[76.5,84.5],[71.8,115.4],[107.5,120.8],[110.5,101.1],[155.8,108],[158.4,90.8],[109.8,83.5],[108.9,89.4],[104.1,88.7]]},{id:1209543730,name:"\u7537\u751F\u5BBF\u820DA\u5EA7",floors:7,kind:"block",points:[[171.4,67.1],[170.9,71],[170.3,76.8],[196.1,79.6],[197.1,69.9]]},{id:1209543731,name:"\u7537\u751F\u5BBF\u820DB\u5EA7",floors:7,kind:"block",points:[[169.6,85.1],[169,90.2],[168.4,96.2],[195.4,99.1],[196.6,88]]},{id:1209543732,name:"\u7537\u751F\u5BBF\u820DC\u5EA7",floors:7,kind:"block",points:[[167.2,111],[166.3,117.3],[165.7,121.8],[210.1,128.1],[211.6,117.3]]},{id:1209543733,name:"\u65B0\u697C",floors:6,kind:"block",points:[[168.2,14.2],[166.6,25.4],[161.5,62],[194.8,66.6],[198.2,41.8],[190.2,40.7],[193.4,17.7]]},{id:1209543736,name:"",floors:4,kind:"bridge",points:[[56.9,-23.1],[50.7,-20.9],[44.5,-18.8],[45.5,-16.2],[45.8,-14.3],[51,-15.7],[56,-16.9]]},{id:1215058093,name:"\u6559\u5E08\u996D\u5802",floors:3,kind:"block",points:[[46.6,90.7],[45.1,102.7],[61,105.1],[64.3,83.6],[59.3,82.9],[58.1,84.2],[52,88.4]]},{id:1215058094,name:"",floors:4,kind:"block",points:[[174.2,-27.1],[168.4,11.7],[188.6,14.7],[186.8,-5],[183.7,-5.5],[182.3,-20.5],[183.1,-26]]}],roads:[{id:512688588,width:7,points:[[-3.4,-10.8],[-12.3,-30.8],[-28.3,-66.3],[-37,-85.8],[-44.5,-102.7],[-51,-115],[-58.8,-129.9]]},{id:899711853,width:7,points:[[7.9,91.2],[15.7,83.5],[18.7,37.4],[6.7,11]]},{id:1209543716,width:7,points:[[4,-11.8],[.2,-11.9],[-3.4,-10.8],[-6.8,-8.4],[-9.2,-5],[-10.2,-1],[-9.9,3.1],[-8.1,6.8],[-5.2,9.8],[-1.5,11.6],[2.7,12],[6.7,11],[9.9,8.9],[12.3,5.9],[13.6,2.4],[13.8,-1.4],[12.7,-5],[10.6,-8.2],[7.6,-10.5]]},{id:1209543728,width:7,points:[[18.7,37.4],[25.4,50.8],[29.1,57.3],[31.8,61.2],[35,63.6],[38.3,65.8],[43.4,67.8],[49.1,68.8],[71.3,71.9],[79.2,73],[145.7,82.1],[157,83.7],[157.8,77.2],[161.6,46.7],[163.8,28.6],[163.4,10.5],[163.4,9.6],[168.8,-24.3],[168.7,-25.7],[168.3,-27.1],[167.6,-28.5],[166.2,-29.9],[164.1,-30.7],[43.9,-45.8],[38.9,-46.8],[35.9,-48.1],[32.1,-51]]},{id:1215058055,width:4,points:[[-28.3,-66.3],[15.4,-86.2],[32.1,-51],[36.1,-44.1],[37.6,-41.8],[39.5,-40],[42.4,-38.4],[44.7,-37.9],[108.3,-28.5]]},{id:1215058056,width:4,points:[[44.7,-37.9],[50.7,-20.9]]},{id:1215058064,width:4,points:[[51,-15.7],[51,-9.8],[50.4,-5.6],[45.3,29.6],[42.9,46.1],[40.9,58.4],[40.5,61.1],[40.7,63.8],[41.8,66],[43.4,67.8]]},{id:1215058065,width:4,points:[[109.9,3.1],[118,4.2],[163.4,10.5]]},{id:1215058066,width:4,points:[[50.4,-5.6],[104,2.2]]},{id:1215058067,width:4,points:[[104,2.2],[109.9,3.1]]},{id:1215058072,width:4,points:[[45.3,29.6],[98.9,37.3]]},{id:1215058073,width:4,points:[[98.9,37.3],[104.8,38.3]]},{id:1215058074,width:4,points:[[104.8,38.3],[161.6,46.7]]},{id:1215058079,width:4,points:[[40.5,61.1],[157.8,77.2]]},{id:1215058080,width:7,points:[[71.3,71.9],[69.8,81.6],[65.9,107.8],[43.8,105]]},{id:1215058081,width:7,points:[[65.9,107.8],[65.1,118.6],[65.1,129.5],[63,139.5],[58.2,165.4]]},{id:1215058082,width:4,points:[[-12.3,-30.8],[32.1,-51]]},{id:1215058083,width:4,points:[[157.8,77.2],[165.4,78.1],[163.9,89.4],[160.3,116.5],[166.3,117.3]]},{id:1215058084,width:4,points:[[163.9,89.4],[166.1,89.8],[169,90.2]]},{id:1215058085,width:4,points:[[165.4,78.1],[166.4,70.5],[170.9,71]]},{id:1215058087,width:4,points:[[86.7,78.3],[105.3,81],[137.7,85.6]]},{id:1215058089,width:4,points:[[105.3,81],[104.1,88.7]]},{id:1215058092,width:4,points:[[43.4,67.8],[45.1,75.7]]}],pond:[[-18.3,-22.9],[-12.9,-11.3],[-14,-9.7],[-15,-7.9],[-15.6,-6.2],[-16,-4.4],[-16.2,-2.3],[-16.1,1.1],[-15.5,3.9],[-14.2,7.2],[-12.6,9.9],[-10.5,12],[-8.2,14.1],[-5.4,15.7],[-2.2,16.9],[1.1,17.4],[.1,22.1],[-3.2,21.7],[-6.6,20.6],[-9.8,19],[-13,16.9],[-15.8,14],[-17.9,11.2],[-19.7,7.5],[-20.6,3.5],[-21.4,-1],[-21.4,-5.3],[-20.3,-9.3],[-19,-11.4],[-23.3,-20.8]],plaza:[[-5.6,-28.7],[.3,-15],[2.5,-15.1],[4.8,-14.8],[7.2,-14.3],[10.1,-12.9],[11.8,-11.2],[13.5,-9.3],[14.7,-7],[15.5,-4.8],[15.8,-2.5],[15.8,-.1],[15.6,2.1],[15.3,4.4],[14.6,6.2],[13.6,7.8],[12.3,9.6],[11.2,11.4],[17.6,24.3],[19.8,23.1],[22.4,21],[26.6,16.7],[30.6,10.9],[33.9,3.6],[34.7,-.2],[35,-3.1],[34.9,-5.8],[34.7,-7.9],[34.6,-10],[33.9,-12.6],[33.2,-14.9],[32.3,-17],[30.7,-19.6],[29,-22],[26.9,-24.4],[24.6,-26.5],[22.4,-28.3],[19.6,-30.3],[16.7,-31.6],[13.5,-32.6],[11.4,-33],[8.6,-33.1],[5.7,-32.8],[2.3,-31.9]],island:[[-2.6,-8.5],[-4.9,-6.8],[-6.6,-4.4],[-7.5,-1.6],[-7.5,1.3],[-6.5,4],[-4.8,6.3],[-2.5,8.1],[.3,9],[3.2,9],[5.9,8.2],[8.2,6.7],[9.9,4.6],[10.9,2.1],[11.2,-.6],[10.7,-3.3],[9.5,-5.7],[7.6,-7.6],[5.3,-9],[2.6,-9.6],[-.1,-9.4]],pitch:[[-155.7,-41.3],[-86.9,-42.2],[-86.1,65.5],[-155.3,65.3]],track:[[-166.5,-59.5],[-157.6,-59.7],[-152,-65.8],[-144.2,-71],[-134.9,-74.6],[-123,-77.1],[-111.7,-76.2],[-101.5,-72.1],[-91.7,-66.3],[-88.2,-62.6],[-84,-58.1],[-79.7,-49],[-76.2,-36.9],[-76.1,61.5],[-79.4,72.2],[-84.3,82.4],[-92.4,90.9],[-99.7,95.9],[-109.4,99.5],[-120.5,100.3],[-131.3,98.9],[-147.9,93.4],[-155.4,87.4],[-159.7,80.1],[-166.8,80.1]],courts:[[[-76.9,-47.2],[-83.9,-62.4],[-48.4,-78.4],[-41.5,-63.1]],[[-76.9,-47.2],[-41.5,-63.1],[-35.5,-49.6],[-70.7,-33.5]],[[-64.9,-35.8],[-36.7,-48.5],[-31.3,-36.6],[-49.2,-28.6],[-61.4,-28.3]],[[-136.7,-62.8],[-106.2,-63],[-106.1,-46.1],[-136.6,-46.5]],[[-139,71.1],[-105,70.7],[-105,90.8],[-138.7,90.7]]]};var Zo=me.roads[1].points,Ql=me.roads[3].points,En=Zo.at(-1),Ms=Zo.at(-2),Jo=Math.hypot(Ms[0]-En[0],Ms[1]-En[1]),qo=(Ms[0]-En[0])/Jo,Yo=(Ms[1]-En[1])/Jo,t1=(o,t=0)=>[En[0]+o*qo+t*Yo,En[1]+o*Yo-t*qo],St=[t1(10.8),...Ql.slice(0,7)],e1=Math.tan(8*Math.PI/180),Ss=[0];for(let o=1;o<St.length;o++){let[t,e]=St[o-1],[n,i]=St[o];Ss.push(Ss[o-1]+Math.hypot(n-t,i-e)*e1)}var Ye=Ss.at(-1),[bs,Ts]=me.roads[14].points,$o=Ts[0]-bs[0],Ko=Ts[1]-bs[1],n1=Ye+Math.hypot($o,Ko)*Math.tan(5*Math.PI/180),Je=me.buildings.find(o=>o.name==="4\u53F7\u697C"),wn=Ye-3,ui=me.buildings.find(o=>o.name==="1\u53F7\u697C"),fi=me.buildings.filter(o=>["2\u53F7\u697C","3\u53F7\u697C"].includes(o.name)),Le=o=>o===Je||o===ui||fi.includes(o);function Ze(o,t){let[e,n]=St[o],i=l=>{let[h,c]=St[l],[u,d]=St[l+1],f=Math.hypot(u-h,d-c);return[(d-c)/f,(h-u)/f]},s=i(Math.max(0,o-1)),r=i(Math.min(o,St.length-2)),a=t/(1+s[0]*r[0]+s[1]*r[1]);return[e+(s[0]+r[0])*a,n+(s[1]+r[1])*a]}var i1=[24,40,54,61,66,70,74,78],s1=[25,39,46,51,55,58,61,63],r1=[35.5,39,39,38,38,38.5,41,47],Pe=St.map(([o,t],e)=>{let n=Ss[e],i=i1[e],s=s1[e],r=Ye;return[[5.2,i,0],[e?11:6.5,i-.5,n],[...Ze(e,-4.3),n],[o,t,n],[...Ze(e,4.3),n],[r1[e],s,e?r:0],e?[160,s+14,r]:[42,s,r],[206,e?s+18:s,r],[225,e?s+18:s,0]]});for(let[o,t]of[[93,Ye],[155,Ye],[173,0]])Pe.push([5.2,11,25,40,46,56,166,215,225].map(e=>[e,o,e===5.2||e===225?0:t]));var An=[];function tt(o,t,e){if(!o[2]&&!t[2]&&!e[2])return;let[n,i,s]=o,r=t[0]-n,a=t[1]-i,l=e[0]-n,h=e[1]-i,c=r*h-a*l;if(c<=0)throw Error("Overlapping hill cross sections");let u=((t[2]-s)*h-(e[2]-s)*a)/c,d=((e[2]-s)*r-(t[2]-s)*l)/c,f=[o,t,e].map(([g,v])=>[g,v]),p=(g,v)=>s+u*(g-n)+d*(v-i),_=f.map(([g,v],b)=>{let[S,x]=f[(b+1)%3];return(A,w)=>(S-g)*(w-v)-(x-v)*(A-g)});An.push({points:f,height:p,edges:_,x0:Math.min(n,t[0],e[0]),x1:Math.max(n,t[0],e[0]),z0:Math.min(i,t[1],e[1]),z1:Math.max(i,t[1],e[1])})}function ys(o,t,e=!1){for(let n=1;n<t.length;n++){if(e&&n===6){tt(o[5],o[6],t[5]),tt(o[6],t[6],t[5]);continue}tt(o[n-1],o[n],t[n]),tt(o[n-1],t[n],t[n-1])}}var Jt=Pe[St.length-1],ge=Pe[St.length],hi=Pe[St.length+1];for(let o=1;o<Pe.length;o++){let t=Pe[o-1],e=Pe[o];e===ge||e===hi?(ys(t.slice(0,6),e.slice(0,6)),ys(t.slice(6),e.slice(6))):ys(t,e,o===1)}var Ut=Ye,kt=n1,qe=(o,t,e)=>o.map((n,i)=>n+e*(t[i]-n)),o1=o=>qe(Jt[5],Jt[6],(o-Jt[5][0])/(Jt[6][0]-Jt[5][0])),xs=(o,t,e)=>[o[0]+t,o[1]-t*$o/Ko,e],Gr=[[Jt[5],...[65,68,76,110,158].map(o1),Jt[6]],[qe(Jt[5],ge[5],.25),[65,71,Ut],xs(bs,-3.6,Ut),xs(bs,3.6,Ut),[110,73,Ut],[159,79,Ut],qe(Jt[6],ge[6],.25)],[qe(Jt[5],ge[5],.54),[64.7,81,Ut],xs(Ts,-3.6,kt),xs(Ts,3.6,kt),[110,82.8,kt],[159,89,kt],qe(Jt[6],ge[6],.8)],[ge[5],[63,93,Ut],[65,93,kt],[73,93,kt],[110,93,kt],[159,93,kt],ge[6]],[qe(ge[5],hi[5],.5),[63.5,124,Ut],[68,124,kt],[72,124,kt],[110,124,kt],[159,124,kt],qe(ge[6],hi[6],.5)],[hi[5],[64,155,Ut],[68,155,Ut],[72,155,Ut],[110,155,Ut],[159,155,Ut],hi[6]]];for(let o=1;o<Gr.length;o++)ys(Gr[o-1],Gr[o]);var Hr=Ye,Wr=-40,[,,,,,a1,Xr,ws,jo]=Pe[0],qr=[48,-2.9,0],Es=[53.2,-2.9,0],As=[48.6,25,Hr],Yr=[42,19,0];tt(a1,Yr,Xr);var di=[47.1,2,2.15],pi=[52.3,2,2.15];tt(Yr,qr,di);tt(Yr,di,Xr);tt(qr,Es,pi);tt(qr,pi,di);tt(di,pi,As);tt(di,As,Xr);var $e=[52.2,4,Hr],mi=[206,17,Hr],Zr=[225,17,0],Cs=[206,10.5,0],c1=[225,10.5,0];tt(Es,$e,pi);tt(pi,$e,As);var gi=wn,_i=[57.5,-31,gi],xi=[108,-24,gi],yi=[55.5,-15,gi],Cn=[106,-8,gi],Jr=[53,-31,0],$r=[57,Wr,0],Qo=[110,-33,0],Rs=[111.8,-10.7,0],ta=[162.1,-2.9,0],Ke=[161,9,gi];tt(Jr,$r,_i);tt($r,Qo,xi);tt($r,xi,_i);tt(Qo,Rs,xi);tt(xi,Rs,Cn);tt(_i,xi,Cn);tt(_i,Cn,yi);tt(Jr,_i,yi);tt(Jr,yi,Es);tt(Es,yi,$e);tt(yi,Cn,$e);tt(Cn,Rs,Ke);tt(Rs,ta,Ke);tt(Cn,Ke,$e);tt(ta,Cs,Ke);tt(Ke,Cs,mi);tt(Ke,mi,ws);tt($e,Ke,ws);tt($e,ws,As);tt(Cs,c1,Zr);tt(Cs,Zr,mi);tt(mi,Zr,jo);tt(mi,jo,ws);function l1(o,t){let e=[()=>o,...t];function n(i,s){let r=i.map(([a,l])=>[a,l,s(a,l)]);for(let a=2;a<r.length;a++){let[l,h]=r[0],[c,u]=r[a-1],[d,f]=r[a];(c-l)*(f-h)-(d-l)*(u-h)>1e-9&&tt(r[0],r[a-1],r[a])}}for(let i of An.splice(0)){let{points:s,height:r}=i;if(e.some(l=>s.every(h=>r(...h)<=l(...h)))){An.push(i);continue}let a=s;for(let l of e)if(n(vs(a,(h,c)=>l(h,c)-r(h,c)),r),a=vs(a,(h,c)=>r(h,c)-l(h,c)),a.length<3)break;if(!(a.length<3))for(let l of e){let h=a;for(let c of e)if(c!==l&&(h=vs(h,(u,d)=>l(u,d)-c(u,d))),h.length<3)break;n(h,l)}}}l1(wn,[o=>wn+(41-o)*.55,o=>wn+(o-162)*.55,(o,t)=>wn+(t-53.5-(o-48)*.134)*3/14.5,(o,t)=>wn+(t-54-(o-48)*.65)*.32]);function dt(o,t){if(o<5.2||o>225||t<Wr||t>173)return 0;for(let e of An)if(!(o<e.x0||o>e.x1||t<e.z0||t>e.z1)&&e.edges.every(n=>n(o,t)>=-1e-8))return Math.max(0,e.height(o,t));return 0}function Is(o){return o.kind==="arc"?0:Math.max(...o.points.map(([t,e])=>dt(t,e)))}function vs(o,t){let e=[],n=o.at(-1),i=t(...n);for(let s of o){let r=t(...s);if(i*r<0){let a=i/(i-r);e.push([n[0]+a*(s[0]-n[0]),n[1]+a*(s[1]-n[1])])}r>=0&&e.push(s),n=s,i=r}return e}function ea(o){for(let{points:t,height:e}of An)o(t,9353577,(n,i)=>e(n,i)-.032);return(t,e,n)=>{if(t.every(([c])=>c<5)||t.every(([c])=>c>225)||t.every(([,c])=>c<Wr)||t.every(([,c])=>c>173))return;let i=t.map(c=>c[0]),s=t.map(c=>c[1]),r=Math.min(...i),a=Math.max(...i),l=Math.min(...s),h=Math.max(...s);for(let{edges:c,height:u,x0:d,x1:f,z0:p,z1:_}of An){if(r>f||a<d||l>_||h<p)continue;let g=t;for(let v of c)if(g=vs(g,v),g.length<3)break;g.length>=3&&o(g,e,(v,b)=>u(v,b)+n)}}}function _e(o,t){return t?{box:(e,n,i,s,...r)=>o.box(e,n,i+t,s,...r),stamp:(e,n,i,s,r,...a)=>o.stamp(e,n,i,s+t,r,...a),label:(e,n,i,s,...r)=>o.label(e,n,i+t,s,...r),beam:(e,[n,i,s],[r,a,l],...h)=>o.beam(e,[n,i+t,s],[r,a+t,l],...h),surface:(e,n,i,...s)=>o.surface(e,n,i+t,...s)}:o}var Ps=Math.cos(.423),Ls=Math.sin(.423),De=(o,t)=>[-59+Ps*o+Ls*t,-49-Ls*o+Ps*t],Ds=[[3,-19.4],[3,-4.2],[6.7,11]].map(o=>De(...o)),na=Ds.map(([o,t])=>[[-15.45,-7.25],[15.45,-7.25],[15.45,7.25],[-15.45,7.25]].map(([e,n])=>[o+Ps*e+Ls*n,t-Ls*e+Ps*n])),xe=23.8,Ue=3.4,vi=1.65,Vt=[[xe,Ue+vi],[xe,19.35],[-7,19.35],[-14.6,15.8],[-14.6,-28.5],[xe,-28.5],[xe,Ue-vi]].map(o=>De(...o)),Kr=[De(xe-1,Ue),De(35.1,Ue)];function ia(o,t){let s=([c,u],d=.065)=>{o.stamp("cylinder",1204303,c,2.1,u,d,4.2,d),o.stamp("cylinder",2856054,c,4.235,u,d*1.2,.08,d*1.2),o.stamp("cylinder",10202789,c,.12,u,d*1.7,.24,d*1.7)};function r(c,u,d,f){let[p,_]=c,g=u[0]-p,v=u[1]-_,b=Math.hypot(g,v)/f,S=Math.atan2(-v,g);t.wall(c,u,d);for(let x of[.16,d/2,d-.07])o.strip(1204303,c,u,x,.062,.068);for(let x=0;x<f;x++){let A=(x+.5)/f;o.stamp("chainLink",2255961,p+g*A,d/2+.045,_+v*A,b,d-.21,1,S,!1),x>0&&s([p+g*x/f,_+v*x/f])}}for(let c=1;c<Vt.length;c++){let u=Vt[c-1],d=Vt[c];r(u,d,4.2,Math.ceil(Math.hypot(d[0]-u[0],d[1]-u[1])/2.8)),s(u,c===1?.113:.079)}s(Vt.at(-1),.113);let a=.423+Math.PI/2,[l,h]=De(xe,Ue);o.box(1204303,l,3.25,h,vi*2,.57,.18,a),t.wall(Vt[0],Vt.at(-1),3.54,2.965);for(let c of[-1,1]){let[u,d]=De(xe+.105*c,Ue);o.label("\u7BEE \u7403 \u573A",u,3.25,d,2.36,.43,a+(c<0?Math.PI:0));let f=De(xe,Ue+c*vi),p=De(xe+1.52,Ue+c*(vi+.54));r(f,p,2.65,1),o.stamp("cylinder",1204303,p[0],1.34,p[1],.046,2.68,.046),o.stamp("cylinder",16366414,p[0],1.19,p[1],.056,.36,.056)}o.strip(14801093,...Kr,.014,3.24,.035),o.strip(3641989,Vt[0],Vt.at(-1),.035,.26,.021)}var lt=me,$t={x:-47.8,z:-109.5},xt={x:1.9,z:-.25},Kt={x:-121.3,z:11.6},Ns=6.2,ye=o=>o.kind==="pond"||o.kind==="stadium",ve={west:-22,east:-12,z:5.4,width:4.4},In={count:20,rise:.175,run:.44,landingAt:10,landingDepth:2.2},jr=In.count*In.rise+2.45,at=Math.atan2(xt.x-$t.x,xt.z-$t.z),sa=180-at*180/Math.PI,se=[["\u5B54\u5B50\u5FB7\u5E7F\u573A",-8,-22,sa],["\u5317\u6821\u95E8",-48,-112,sa-9],["\u6559\u5B66\u533A",49,-6,99],["\u7530\u5F84\u573A",-162,-20,137],["\u7BEE\u7403\u573A",-48,-45,246],["\u56FE\u4E66\u9986",39,73,167],["\u5B66\u751F\u996D\u5802",69,110,218],["\u9C7C\u5858",-11,9,300]];function h1(o,t){return o<-27&&t<-23&&Rn(o,t,Vt)?"\u7BEE\u7403\u573A":o<-75&&t>-80?"\u7530\u5F84\u573A":t<-85?"\u5317\u6821\u95E8":o<0&&o>-73&&lt.buildings.some(e=>ye(e)&&Rn(o,t,e.points))?"\u67B6\u7A7A\u7BEE\u7403\u573A":o<-32&&t<-27?"\u7BEE\u7403\u573A":o<-32||o<8&&t>33?"\u4F53\u80B2\u9986":o<0&&t>-14&&t<24&&o<-9?"\u9C7C\u5858":t<-39&&o<34?"\u793C\u5802":t>104&&o<71?"\u5B66\u751F\u996D\u5802":t>80&&o>=71||o>160&&t>64?"\u5BBF\u820D\u533A":t>69&&o<71?"\u56FE\u4E66\u9986":t>35&&t<78&&o>40&&o<165&&ie(Je.points).some(([e,n])=>Us(o,t,e,n)<7)?"\u9AD8\u4E09\u697C":o>49&&o<115&&t<0&&ie(ui.points).some(([e,n])=>Us(o,t,e,n)<7)?"\u9AD8\u4E00\u697C":o>43&&o<165&&t>0&&t<38&&fi.some(e=>Rn(o,t,e.points)||ie(e.points).some(([n,i])=>Us(o,t,n,i)<7))?"\u9AD8\u4E8C\u697C":o>42||o>30&&t>25?"\u6559\u5B66\u533A":t<-29?"\u6797\u836B\u5927\u9053":se[0][0]}var ie=o=>o.map((t,e)=>[t,o[(e+1)%o.length]]),Qr=ie(lt.pond).flatMap(([o,t])=>{let{z:e,width:n}=ve,i=[0,1];for(let r of[e-n/2,e+n/2]){let a=(r-o[1])/(t[1]-o[1]);a>0&&a<1&&i.push(a)}i.sort((r,a)=>r-a);let s=r=>o.map((a,l)=>a+r*(t[l]-a));return i.slice(1).flatMap((r,a)=>Math.abs(s((i[a]+r)/2)[1]-e)<n/2?[]:[[s(i[a]),s(r)]])});function Rn(o,t,e){let n=!1;for(let i=0,s=e.length-1;i<e.length;s=i++){let[r,a]=e[i],[l,h]=e[s];a>t!=h>t&&o<(l-r)*(t-a)/(h-a)+r&&(n=!n)}return n}function Us(o,t,[e,n],[i,s]){let r=i-e,a=s-n,l=Math.min(1,Math.max(0,((o-e)*r+(t-n)*a)/(r*r+a*a||1)));return Math.hypot(o-e-l*r,t-n-l*a)}function ra(){let o=[],t=1/0,e=-1/0,n=1/0,i=-1/0;function s(p,_){for(let[g,v]of p)t=Math.min(t,g),e=Math.max(e,g),n=Math.min(n,v),i=Math.max(i,v);o.push({points:p,height:_})}function r(p,_){if(p<t||p>e||_<n||_>i)return dt(p,_);for(let g=o.length-1;g>=0;g--){let{points:v,height:b}=o[g];if(Rn(p,_,v))return Math.max(dt(p,_),typeof b=="function"?b(p,_):b)}return dt(p,_)}let a=new Map,l=(p,_)=>Math.floor(p/8)*1024+Math.floor(_/8);function h(p,_,g,v,b){for(let S=Math.floor((_-1)/8);S<=Math.floor((v+1)/8);S++)for(let x=Math.floor((g-1)/8);x<=Math.floor((b+1)/8);x++){let A=S*1024+x;a.has(A)||a.set(A,[]),a.get(A).push(p)}}function c(p,_,g,v=2){h({x:p,z:_,r:g,h:v},p-g,_-g,p+g,_+g)}function u(p,_,g=30,v=0){h({a:p,b:_,h:g,base:v},Math.min(p[0],_[0]),Math.min(p[1],_[1]),Math.max(p[0],_[0]),Math.max(p[1],_[1]))}function d(p,_,g=.32,v=0,b=!1){for(let S of a.get(l(p,_))||[])if(!(b?v>S.h||v<S.base:S.base>2)&&(S.a?Us(p,_,S.a,S.b)<g:(S.x-p)**2+(S.z-_)**2<(S.r+g)**2))return!0;return!1}for(let[p,_]of ie(lt.boundary))u(p,_,2.2+Math.max(dt(...p),dt(..._)));for(let[p,_]of Qr)u(p,_,3);for(let p of[-1,1]){let{west:_,east:g,z:v,width:b}=ve;u([_,v+p*b/2],[g,v+p*b/2],1.1)}for(let p of lt.buildings){let{points:_,kind:g}=p,v=Is(p),b=ye(p)?Ns:g==="arc"?jr:g==="bridge"||Le(p)?v+3.44:0;for(let[S,x]of ie(_))u(S,x,v+30,b)}function f(p,_,g){let v=Math.ceil(Math.hypot(_,g)/.13);for(let b=0;b<v;b++){let S=p.x+_/v,x=p.z+g/v;if(!d(S,x,.34,p.y)){p.x=S,p.z=x;continue}d(S,p.z,.34,p.y)||(p.x=S),d(p.x,x,.34,p.y)||(p.z=x)}}return{post:c,wall:u,move:f,blocked:d,addStep:s,groundHeight:r}}function oa(o,t){let e=Math.cos(at),n=Math.sin(at),i=(w,y,T)=>[$t.x+w*e+T*n,y,$t.z-w*n+T*e],s=(w,y)=>{let[T,,m]=i(w,0,y);return[T,m]},r=(w,y,T,m,M,E,C)=>o.box(w,...i(y,T,m),M,E,C,at),a=(w,y,T,m)=>o.beam(w,i(...y),i(...T),m),l=(w,y,T,m=0)=>t.wall(s(...w),s(...y),T,m),h=(w,y,T,m=15581813)=>o.strip(m,s(...w),s(...y),.069,T,.008),c=12237751,u=7963521,d=3161154,f=15054923;r(8883597,7.46,3.5,2.62,4.25,7,1.4);for(let w=0;w<3;w++)for(let y=0;y<8;y++)r((w+y)%3?12566975:c,6.08+w*1.38,.4375+y*.875,1.89,1.366,.86,.096);let p=(w,y,T,m,M,E=!0)=>o.label(w,...i(y,T,1.81),m,M,at+Math.PI,"#f6cf65","",E?"KaiTi":"Arial",800,E,!0),_=4.06,g=.7,v=.32;p("\u73E0\u6D77\u5E02\u7B2C\u4E8C\u4E2D\u5B66",7.65,_,.88,7*g),p("\u674E\u9752\u9C9C",8.43,_-g-v,.4,3*v),r(d,9.73,3.28,2.7,.36,6.56,1.25),r(c,10.08,3.64,2.71,.36,7.28,1.66),r(c,6.47,1.87,4.37,5.26,3.74,3.95),r(14079954,6.44,3.79,4.38,5.48,.19,4.14),r(d,4.6,1.9,2.37,1.4,2.6,.15);for(let w=0;w<2;w++)for(let y=0;y<2;y++)r(5403003,4.27+w*.66,1.32+y*1.24,2.28,.59,1.14,.05);for(let w=0;w<4;w++)r(d,3.82,1.96,2.95+w*.91,.09,2.21,.91),r(5994371,3.75,1.96,2.95+w*.91,.07,2.06,.83);for(let w of[1.85,3.34])l([5.33,w],[10.26,w],7.28);for(let w of[5.33,10.26])l([w,1.85],[w,3.34],7.28);for(let w of[2.28,6.35])l([3.74,w],[9.1,w],3.9);for(let w of[3.74,9.1])l([w,2.28],[w,6.35],3.9);a(2508916,[6.48,5.99,1.83],[6.48,5.99,1.69],.51);let b=w=>[6.48+.46*Math.cos(w),5.99+.376*Math.sin(w)-.13*Math.cos(w),1.65];for(let w=0;w<23;w++)a(f,b(.56+w*.199),b(.56+(w+1)*.199),.039);a(f,b(.56+23*.199),[6.76,5.81,1.65],.039),p("ZHUHAI NO.2",6.48,5.25,1.34,.31,!1),p("MIDDLE SCHOOL",6.48,4.93,1.48,.31,!1);let S=2.25,x=1.44,A=2.48;o.stamp("canopy",9419701,...i(S,A,3.35),x,1.12,6.3,at,!1);for(let w=0;w<=6;w++){let y=.2+w*1.05,T=m=>[S+x*Math.cos(m*Math.PI/16),A+1.12*Math.sin(m*Math.PI/16),y];for(let m=0;m<16;m++)a(u,T(m),T(m+1),.045);for(let m of[-1,1]){let M=S+m*x;w%2===0&&(a(u,[M,.06,y],[M,A,y],.054),t.post(...s(M,y),.078,A))}}for(let w of[S-x,S+x]){for(let y of[1.05,A])a(u,[w,y,.2],[w,y,6.5],.048);l([w,.2],[w,6.5],1.1)}for(let w of[.2,6.5])l([S-x,w],[S+x,w],3.63,A);for(let w of[1.55,2.95])a(u,[w,.05,5.9],[w,.94,5.9],.067),a(f,[w,.79,5.9],[w,.9,5.9],.071),t.post(...s(w,5.9),.08,.94);r(6448228,0,.024,-.65,11.4,.068,9.7);for(let w of[-1,1])for(let y=-8;y<=8;y+=2){let T=Math.max(-5,-2.5-y),m=Math.min(5,3.5-y);m>T&&h([T*w,T+y],[m*w,m+y],.102)}for(let w of[-2.5,3.5])h([-5,w],[5,w],.115);for(let w of[-5,5])h([w,-2.5],[w,3.5],.115);r(d,0,.063,-3.25,10.8,.014,.34);for(let w=-54;w<=54;w++)r(u,w*.098,.074,-3.25,.027,.012,.34);for(let w of[.26,.99])a(f,[-5.1,w,2.2],[-1.58,w,2.2],.044);for(let w=0;w<=12;w++){let y=-5.08+w*.29;a(f,[y,.14,2.2],[y,1.06,2.2],.023),w%4===0&&r(d,y,.13,2.2,.14,.16,.28)}l([-5.1,2.2],[-1.58,2.2],1.06);for(let w of[-1,1]){let y=w===1?[[4.86,-1.86],[4.43,-.8],[4.02,.28]]:[[-3.66,-1.84],[-2.84,-.61],[-2.03,.62]];for(let[T,[m,M]]of y.entries()){r(d,m,.1,M,.41,.085,.41);for(let E=0;E<4;E++){let C=.158*.69**E;o.stamp("cone",E%2?15855333:14109013,...i(m,.21+E*.139,M),C,.15,C)}if(o.stamp("ball",d,...i(m,.72,M),.056,.068,.056),T){let[E,C]=y[T-1],I=[(m+E)/2,.5,(M+C)/2];a(d,[E,.7,C],I,.012),a(d,I,[m,.7,M],.012),l([m,M],[E,C],.76)}}}for(let[w,y,T]of[[7.88,1.19,5.1],[4.66,1.69,1.55],[-7.15,1.63,3.72]]){r(c,w,.24,y,T,.44,1);for(let m=0;m<Math.ceil(T/.52);m++){let M=(m+.5)/Math.ceil(T/.52)-.5;o.stamp("crown",m%2?4944692:6390835,...i(w+T*M,.66,y),.47,.39,.51)}o.stamp("crown",7640128,...i(w,.99,y),.65,.66,.59),l([w-T/2,y],[w+T/2,y],1.27)}}function u1(o,t,e){let n=e.slice(3,12),i=n.slice(1).map(([g,v],b)=>{let S=g-n[b][0],x=v-n[b][1],A=Math.hypot(S,x);return[-x/A,S/A]}),s=n.map(([g,v],b)=>{let S=i[b-1]??i[0],x=i[b]??S,A=1+S[0]*x[0]+S[1]*x[1];return w=>[g+w*(S[0]+x[0])/A,v+w*(S[1]+x[1])/A]}),{count:r,rise:a,run:l,landingAt:h,landingDepth:c}=In,u=1.1,d=g=>u+(r-1-g)*l+(g<h?c-l:0),f=s.map(g=>g(-9.5));for(let g=0;g<r;g++){let v=s.map(x=>x(d(g))),b=[...v,...f.slice().reverse()],S=(g+1)*a;o.surface(b,g+1===h?15189671:14001298,g*a,a),t.addStep(b,S);for(let x=1;x<v.length;x++)o.strip(11828073,v[x-1],v[x],S-a/2,.024,a),o.strip(15253930,v[x-1],v[x],S+.004,.064,.009)}let p=5.25,_=s.map(g=>g(-9.5-p));for(let g=0;g<i.length;g++){let[v,b]=f[g],[S,x]=i[g],A=(y,T)=>r*a*Math.max(0,Math.min(1,1+((y-v)*S+(T-b)*x)/p)),w=[f[g],f[g+1],_[g+1],_[g]];o.surface(w,14735820,A),t.addStep(w,A)}for(let g of[0,2,6,8]){let v=s[g],b=g===0||g===8;b&&t.wall(v(u),v(-9.5),r*a);for(let S=0;S<r;S++){if(!b&&S+1===h)continue;let x=v(d(S)),A=v(d(S+1)),w=(S+1)*a;t.wall(x,A,w+.65),o.strip(14210248,x,A,w+.1,1.04,.29,!0);let y=S+1===h?Math.ceil(c/l):1;for(let T=0;T<y;T++){let m=(T+.5)/y;o.stamp("crown",S%2?4683838:5671747,x[0]+m*(A[0]-x[0]),w+.36,x[1]+m*(A[1]-x[1]),.59,.29,.5)}}}}function f1({stamp:o,box:t,label:e,beam:n},i,s){let[,u,d]=se[0],f=Math.atan2(u-26,d-15.8),p=(_,g,v,b)=>o("disc",_,26,g,15.8,v,b,v);i.post(26,15.8,3.65+.16,s+4.7),p(15330801,s/2,3.65-.15,s);for(let _=0;_<12;_++){let g=f+_*Math.PI/6,v=Math.sin(g),b=Math.cos(g),S=(x,A)=>[26+v*A,x,15.8+b*A];if(t(15330801,...S(s/2,3.65-.13),1.97,s,.28,g),!_){e("\u8BA9\u52E4\u594B\u6210\u4E3A\u4E8C\u4E2D\u4EBA\u7684\u4E60\u60EF",...S(s/2,3.65+.035),1.68,s-1.4,g,"#272535","","KaiTi",800,!0);continue}t(3424852,...S(s/2,3.65+.025),1.15,s-1,.07,g);for(let x=0;x<10;x++){let A=(s-1.1)/10;o("window",x%3?7638177:9612219,...S(.55+(x+.5)*A,3.65+.07),1.01,A-.085,.04,g,!1)}}p(13095130,s+.08,4.23,.36),p(8430763,s+.78,4.05,1.1);for(let _=0;_<40;_++){let g=_*Math.PI/20;t(15330801,26+4.06*Math.sin(g),s+.78,15.8+4.06*Math.cos(g),.085,1.12,.1,g)}p(15330801,s+1.4,4.22,.25),p(13029335,s+1.68,3.48,.38),o("dome",15856630,26,s+1.83,15.8,3.37,2.94,3.37);for(let _=0;_<12;_++){let g=_*Math.PI/6,v=b=>[26+3.38*Math.cos(b)*Math.sin(g),s+1.83+2.95*Math.sin(b),15.8+3.38*Math.cos(b)*Math.cos(g)];for(let b=0;b<10;b++)n(11253955,v(b*Math.PI/20),v((b+1)*Math.PI/20),.026)}}function d1({box:o,stamp:t,label:e},n,i){o(15198958,-2,i/2,23.54,14.4,i,.94),o(15198958,3.64,i/2+.43,23.54-.39,3.1,i+.86,.92),n.wall([-9.2,23.54-.47],[5.2,23.54-.47],i),n.wall([2.09,23.54-.85],[5.19,23.54-.85],i+.86),e("\u505A\u4E00\u4E2A\u6709\u9AD8\u5EA6\u8D23\u4EFB\u611F\u7684\u4EBA",3.64,i/2+.48,23.54-.88,1.46,i-1,Math.PI,"#791f2c","","KaiTi",800,!0),o(2703185,-3.51,i/2+.26,23.54-.56,10.78,i-1.46,.22);let l=[7771819,9546429,6718872,8822710,5797515],h=10.7/9,c=(i-1.55)/8;for(let u=0;u<9;u++)for(let d=0;d<8;d++){let f=-3.51+(u-4)*h,p=i/2+.26+(d-3.5)*c;t((u+d)%4?"box":"window",l[(u*u+3*d+d*u)%5],f,p,23.54-.7,h-.069,c-.083,.075,0,!1),d%2&&o(2703185,f,p+.24*c,23.54-.75,h,.041,.034,0,!1)}}function p1({box:o,stamp:t,label:e},n,i){let s=n.slice(1,11).reverse(),r=Ns,a=s.slice(1).map(([d,f],p)=>Math.hypot(d-s[p][0],f-s[p][1])),l="\u73B0\u4EE3\u5316\u3001\u5F00\u653E\u5F0F\u3001\u9AD8\u8D28\u91CF\u3001\u6709\u7279\u8272",h=a.reduce((d,f)=>d+f,0),c=1.64,u=0;for(let[d,f]of a.entries()){let[p,_]=s[d],g=(s[d+1][0]-p)/f,v=(s[d+1][1]-_)/f,b=Math.atan2(-v,g),S=(E,C,I)=>[p+E*g-I*v,C,_+E*v+I*g],x=(E,C,I,P,L,U,D)=>o(E,...S(C,I,P),L,U,D,b,!1),A=15264749,w=2372676,y=f/2,T=Math.round(f/2.2),m=f/T,M=(i-r)/3;x(w,y,(i+r)/2,.09,f+.12,i-r,.2);for(let E=0;E<T;E++){let C=m*(E+.5);for(let I=0;I<3;I++){let P=r+M*(I+.5);t("window",[4413545,5401468,7374488][(I+E+d)%3],...S(C,P,.22),m-.16,M-.44,.1,b,!1),x(w,C,P,.3,.075,M,.09);for(let L of[-.77,.77])x(w,C,P+L,.3,m,.07,.09)}x(A,E*m,(r+i)/2,.36,.19,i-r,.32)}for(let E=0;E<=3;E++)x(A,y,r+E*M,.38,f+.24,.32,.37);x(12963282,y,r-.19,.18,f+.28,.52,.94),x(A,y,r+M,.62,f+.38,1.54,.28);for(let E=0;E<l.length;E++){let C=(h-(l.length-1)*c)/2+E*c-u;C>=0&&C<f&&e(l[E],...S(C,r+M,.84),1.54,1.54,b,"#b21c22","","Microsoft YaHei",900)}x(5402184,y,i+.87,-1.25,f+.1,.64,1.22),x(A,y,i+2.56,-.34,f+.18,.39,.56),x(A,y,i+2.56,-3.5,f+.85,.39,.52),x(A,y,i+1.5,-.42,.26,2.1,.32);for(let E=0;E<T;E++)x(A,E*m,i+2.52,-1.92,.23,.34,3.85);u+=f}}function m1(o,t,e){let[,n,i]=Je.points,s=Math.hypot(i[0]-n[0],i[1]-n[1]),r=(i[0]-n[0])/s,a=(i[1]-n[1])/s,l=Math.atan2(-a,r),h=(f,p)=>[n[0]+f*r+p*a,n[1]+f*a-p*r],c=(f,p,_,g,v,b,S)=>{let[x,A]=h(p,_);o.box(f,x,g+e,A,v,b,S,l,!1)};o.surface(Je.points,7831426,e+.008);let u=2*Math.round(s/6),d=s/u;for(let f=2;f<=u-2;f++)c(16775646,f*d,3,.02,.085,.015,4.9);c(16775646,s/2,.55,.02,s-4*d,.015,.09);for(let f=6;f<s;f+=6)c(16765031,f,8.3,.02,2,.015,.12);for(let f of[3,4,8,14,21,24,25,31]){let p=(f+.5)*d,_=[15067110,4616845,3752781,12043723][f%4];c(_,p,3,.64,1.83,.78,4.28),c(3426134,p,2.85,1.21,1.65,.46,2.56),c(_,p,2.85,1.47,1.68,.09,2.55);for(let v of[-1,1]){c(16774092,p+v*.58,5.15,.75,.45,.17,.05),c(12988968,p+v*.58,.85,.75,.45,.17,.05);for(let b of[1.6,4.4]){let[S,x]=h(p+v*.85,b);o.stamp("cylinder",2369840,S,e+.32,x,.32,.22,.32,l,!1,Math.PI/2)}}let g=[h(p-.93,.85),h(p+.93,.85),h(p+.93,5.15),h(p-.93,5.15)];for(let[v,b]of ie(g))t.wall(v,b,e+1.52)}}function aa(o,t){let{box:e}=o,n=pe(451),i=16774885;for(let s of lt.buildings){let{kind:r,points:a,floors:l}=s,h=s===Je,c=h?"\u9AD8\u4E09\u697C":fi.includes(s)?"\u9AD8\u4E8C\u697C":s===ui?"\u9AD8\u4E00\u697C":s.name,u=Is(s),{box:d,stamp:f,surface:p,label:_}=_e(o,u);u&&r!=="bridge"&&o.surface(a,11252908,-.04,u+.04),h&&m1(o,t,u);let g=ye(s),v=r==="arc",b=r==="bridge"||v||Le(s)||g,S=r==="stadium"||r==="gym",x=v?3.18:S?4.45:3.44,A=g?Ns:v?jr:b?x:0,w=A+x*(l-Number(b)),y=v||r==="pond"||r==="gym",T=y?14936045:16774885,m=y?16054009:16776692,M=y?13357786:15914667,E=y?12108239:13134924,C=y?2438984:4285815;p(a,y?14278630:r==="hall"?14326903:16180942,A,w-A),p(a,m,w,.46),p(a,11912390,w+.46,.09);let P=ie(a),L=P.reduce((U,[D,H])=>U+D[0]*H[1]-D[1]*H[0],0)>0;for(let U=0;U<P.length;U++){let[D,H]=L?[P[U][1],P[U][0]]:P[U],B=Math.hypot(H[0]-D[0],H[1]-D[1]);if(B<.08)continue;let X=(H[0]-D[0])/B,W=(H[1]-D[1])/B,it=Math.atan2(-W,X),j=(O,N,Y)=>[D[0]+O*X-Y*W,N,D[1]+O*W+Y*X],J=(O,N,Y,q,Z,$,rt,ut=!1)=>d(O,...j(N,Y,q),Z,$,rt,it,ut),nt=B/2,yt=v&&U<12,Et=B>22,jt=Et&&!S&&r==="block"&&W<.5&&X<0,gt=yt?.87:.38;if(J(m,nt,w+.26,.11,B+.28,.58,gt*2,!0),J(y?6846600:7840675,nt,w-.08,.06,B+.1,.18,gt*1.4),r==="pond"&&(U===10||U===11))continue;if(b){let O=Le(s)&&B<15?1:Math.max(1,Math.round(B/6));for(let N=0;N<O;N++){let Y=r==="bridge"&&c==="\u4E2D\u5EAD"&&N===0&&D[1]>36&&D[1]<40?3.5:0,[q,,Z]=j(N*B/O+Y,0,-.4);if(g&&Math.abs(Z-ve.z)<ve.width/2+.42)continue;let $=v?0:dt(q,Z)-u;f("cylinder",T,q,(A+$)/2,Z,.37,A-$,.37),f("cylinder",9083023,q,$+.27,Z,.43,.54,.43),f("cylinder",M,q,A-.23,Z,.52,.46,.52),t.post(q,Z,.42,A+u)}}else J(9607828,nt,.24,.06,B,.48,.18);if(r==="pond"&&U>=1&&U<=9)continue;let Me=Math.max(1,Math.round(B/(S?4.6:3.65))),Ne=B/Me;(h?U===0||U===5:Le(s)&&Et)&&(J(2253161,nt,A+.24,.45,5.9,.86,.21,!0),_(c,...j(nt,A+.24,.57),5.4,.74,it)),h&&(U===0||U===5)&&(_("P  \u505C\u8F66\u533A",...j(nt,A-.48,.18),3.2,.55,it),J(3235465,nt,A-.48,.08,3.45,.62,.16));let Nt=r==="library"&&U===1||c==="\u5B66\u751F\u996D\u5802"&&U===21,Rt=Nt||Et&&!b,[F,,G]=j(nt,0,.18),z=Rt?dt(F,G)-u:0;for(let O=b?1:0;O<l;O++){let N=A+(O-Number(b))*x,Y=v?2.24:S?3.28:1.95,q=N+x*.55;if((yt||Et||r==="pond"||r==="library")&&(J(T,nt,N+.26,.12,B+.24,.56,gt*1.65,!0),J(9807782,nt,N+.62,.11,B+.12,.09,gt*1.52)),!(B<1.1)){for(let Z=0;Z<Me;Z++){let $=(Z+.5)*Ne,rt=Rt&&O===0&&Math.abs($-nt)<3.4,ut=Ne*(v?.965:S?.68:Et?.8:.67),Qt=y?[5533829,6718361,7902119,4612216]:[4682627,6657181,5473431,3562352],Tt=Qt[Math.floor(n()*Qt.length)],te=rt?2.9:Y,re=rt?z+1.45:q;J(C,$,re,.052,ut+.14,te+.13,.108);let Si=O>0&&(U+Z*7+O*5)%5<2||rt;if(f(Si?"window":"box",Tt,...j($,re,.135),ut,te,.075,it,!1),J(y?9546172:9357519,$,re+te*.337,.18,ut,te*.29,.025),J(3495014,$,re+te*.19,.207,ut,.065,.044),J(y?C:14018525,$,re,.211,.062,te,.056),rt)for(let Ln of[-1,1])J(M,$+Ln*.15,z+1.25,.24,.055,.68,.05);if(yt||S){J(m,$-Ne*.5,N+x/2,.24,S?.56:.23,x,.55,!0);for(let Ln of[-1,1])J(C,$+Ln*ut*.25,re,.198,.05,te,.035)}!v&&Z%4===0&&Et&&!S&&J(E,$-Ne*.5,N+x/2,.14,.48,x,.32,!0)}if(jt&&O>0){J(m,nt,N+.18,.8,B,.35,1.95,!0),J(12636872,nt,N+.69,1.68,B,.71,.13),J(4425613,nt,N+1.15,1.68,B,.09,.17);for(let Z=0;Z<=Me;Z+=2)J(T,Ne*Z,N+1.7,1.56,.3,3.45,.32,!0)}}}if(Rt&&(J(16379866,nt,z+3.16,1.15,8.8,.42,2.6,!0),J(2253161,nt,z+3.24,2.5,8.9,.79,.21,!0),c&&_(c,...j(nt,z+3.23,2.62),5.8,.77,it),Nt))for(let O of[-1,1]){let[N,,Y]=j(nt+3.48*O,0,2.04),q=dt(N,Y)-u;f("cylinder",m,N,(q+z+3.1)/2,Y,.186,z+3.1-q,.186),t.post(N,Y,.2,z+3.23+u)}if(Et)for(let O=4;O<B;O+=14)J(14014928,O,w+.96,-2.7,3,1,1.9,!0),J(8952217,O,w+1,-1.7,2.42,.58,.05)}if(v){f1(o,t,w),u1(o,t,a);for(let[U,D]of P.slice(3,9)){let H=D[0]-U[0],B=D[1]-U[1],X=Math.hypot(H,B),W=Math.atan2(-B,H);for(let[it,j,J,nt,yt]of[[1.3,3.35,m,A+.2,.45],[2.85,.23,E,A+.22,.31]])d(J,(U[0]+D[0])/2-B/X*it,nt,(U[1]+D[1])/2+H/X*it,X+.23,yt,j,W)}}r==="pond"&&(d1(o,t,w),p1(o,a,w)),r==="library"&&(f("cylinder",15726063,48,w+1,82,4.9,1.2,4.9),f("ball",8435642,48,w+1.58,82,4.78,3.45,4.78))}oa(o,t);for(let[s,r]of ie(lt.boundary)){let a=Math.ceil(Math.hypot(s[0]-r[0],s[1]-r[1])/5);for(let l=0;l<a;l++){let h=s[0]+(r[0]-s[0])*l/a,c=s[1]+(r[1]-s[1])*l/a;if(Math.hypot(h+51,c+116)<7)continue;let u=h+(r[0]-s[0])/a,d=c+(r[1]-s[1])/a,f=dt(h,c),p=dt(u,d),_=(f+p)/2;o.strip(15589833,[h,c],[u,d],_+.47,.32,.95+Math.abs(p-f),!0),o.beam(3434346,[h,f+1.27,c],[u,p+1.27,d],.075),e(i,h,f+.76,c,.48,1.53,.48)}}}function ca(o,t,e){let{box:n,stamp:i,beam:s,ring:r,label:a}=o,{x:l,z:h}=xt,c=Math.PI*2,u=pe(511),d=Math.sin(at),f=Math.cos(at),p=Math.PI+at,_=(m,M,E)=>[l-m*f-E*d,M,h+m*d-E*f],g=(m,M)=>{let[E,,C]=_(m,0,M);return[E,C]},v=16119021,b=13882834,S=11844281,x=13806178,A=(m,M,E,C,I,P,L,U=0)=>i("ball",m,..._(M,E,C),I,P,L,at,!0,U),w=(m,M,E,C)=>s(m,_(...M),_(...E),C),y=(m,M,E,C)=>i("disc",m,l,M,h,E,C,E,0,!1);r(l,h,12.2,3.1,5331298,.033),r(l,h,9.61,.085,16776174,.043),y(13092281,.053,9.32,.078),r(l,h,9.18,9.17,e,.096);for(let[m,M]of[[9.16,1.15],[7.55,.12],[5.95,.32],[3.7,.12]])r(l,h,m,M,14332827,.103);for(let m=0;m<72;m++){let M=c*m/72;n(11178368,l+8.58*Math.sin(M),.107,h+8.58*Math.cos(M),.022,.006,1.16,M,!1)}y(16052194,.215,3.25,.25),y(6771511,.32,3.12,.08),t.post(l,h,3.25,.88),t.post(l,h,1.05,5.32);for(let[m,M,E,C]of[[2.92,61,.43,14862642],[2.47,52,.5,10635826],[2,41,.56,9645621],[1.52,32,.57,7837234]])for(let I=0;I<M;I++){let P=c*I/M,L=m*Math.sin(P),U=m*Math.cos(P);i("crown",7636532,..._(L,E,U),.36,.23,.34,P);for(let D=0;D<3;D++)i("leaf",C,..._(L+u()*.33-.16,E+.18+u()*.1,U+u()*.33-.16),.15,.12,.14,P,!1)}for(let m of[-1,1]){i("cone",10049596,..._(m*2.56,.32,1.98),.35,.42,.35,0,!0,Math.PI),i("crown",8884796,..._(m*2.56,.94,1.98),.41,.68,.4);let M=m*5.4,E=-11.5;t.post(...g(M,E),.21,5),w(v,[M,0,E],[M,4.49,E],.078),i("cone",b,..._(M,.42,E),.21,.84,.21);for(let C of[-1,0,1]){let I=C?4.24:4.7;if(w(v,[M,3.94,E],[M+C*.39,I,E],.043),i("lamp",16772547,..._(M+C*.39,I+.13,E),.139,.27,.139),C)for(let P=0;P<4;P++)A(11805475,M+C*.37,3.98-P*.137,E,.061,.079,.061)}}for(let[m,M,E,C,I]of[[.65,1.94,.64,1.6,S],[1,2.04,.13,1.72,v],[1.23,1.68,.34,1.38,b],[1.44,1.8,.1,1.5,v]])n(I,l,m,h,M,E,C,at);a("\u5B54 \u5B50",..._(0,1.23,.702),1.26,.37,p,"#902c22","","KaiTi"),i("cone",v,l,2.6,h,.76,2.24,.54,at),A(v,0,3.67,0,.71,.63,.4);for(let m=-6;m<=6;m++){let M=m*.42;w(b,[.72*Math.sin(M),1.53,.51*Math.cos(M)],[.46*Math.sin(M),3.49,.32*Math.cos(M)],.042)}for(let m of[-1,1]){A(b,m*.36,1.56,.36,.21,.108,.26),w(b,[m*.27,4.17,.17],[-m*.23,3.64,.414],.086),A(v,m*.605,3.36,.07,.247,.76,.345,-m*.16),A(b,m*.54,3.04,.255,.265,.66,.24,m*.08),w(v,[m*.72,3.28,.18],[m*.28,3.71,.55],.215),w(b,[m*.4,3.59,.48],[m*.31,3.68,.55],.244),A(v,m*.139,3.78,.625,.129,.242,.106,-m*.76);for(let M=0;M<3;M++)w(b,[m*.22,3.65+M*.043,.715],[m*.031,3.82+M*.043,.715],.014);w(b,[m*.42,2,.46],[m*.33,3.53,.43],.105);for(let M=0;M<8;M++){let E=m*(.42-M*.011),C=2.06+M*.174,I=.563-M*.003;w(S,[E-.055,C,I],[E+.055,C,I],.015),w(S,[E+.055,C,I],[E+.055,C+.093,I],.015),w(S,[E+.055,C+.093,I],[E,C+.093,I],.015)}}A(b,0,4.28,0,.23,.3,.21),A(v,0,4.59,.06,.305,.393,.303),A(b,0,4.84,0,.318,.204,.304),A(v,0,5.065,-.04,.164,.129,.161),A(v,0,4.54,.355,.052,.114,.065);for(let m of[-1,1])A(v,m*.29,4.56,.045,.059,.104,.063),A(9475994,m*.113,4.63,.34,.065,.019,.018),A(b,m*.119,4.68,.34,.115,.032,.036,-m*.14),A(b,m*.084,4.413,.359,.112,.043,.052,-m*.42);for(let m=-3;m<=3;m++){let M=.293-Math.abs(m)*.041;A(m%2?v:b,m*.049,4.38-M,.32,.057,M,.094)}let T=8.62;n(4928041,..._(0,.345,T),2.88,.5,.79,at),n(7426106,..._(0,.14,T),3.02,.094,.9,at),n(11836016,..._(0,.73,T),3.14,.097,1.03,at,!0,0,-.32);for(let m of[-1,1])w(x,[m*1.55,.59,T+.5],[m*1.55,.92,T-.5],.132),A(9004606,m*1.55,.59,T+.51,.094,.094,.042);for(let m=-10;m<=10;m++)w(9730390,[m*.135,.666,T+.37],[m*.135,.905,T-.35],.009);a([...se[0][0]].join(" "),..._(0,.369,T+.407),2.71,.426,p,"#ffe1a1","","KaiTi");for(let m of[T-.36,T,T+.36])t.wall(g(-1.6,m),g(1.6,m),1.05)}var bt=Math.PI;function la(o,t,e=Wo()){let{surface:n,box:i,stamp:s,strip:r,beam:a,ring:l}=o,h=pe(89),c=ea(n),u=(m,M,E,C)=>{for(let I=1;I<m.length;I++){let[P,L]=m[I-1],[U,D]=m[I],H=Math.atan2(D-L,U-P),B=M*.5*Math.sin(H),X=M*.5*Math.cos(H),W=[[P+B,L-X],[P-B,L+X],[U-B,D+X],[U+B,D-X]];n(W,E,C),c(W,E,C),P>0&&L>-45&&c(Array.from({length:20},(it,j)=>[P+M*.5*Math.cos(j*bt/10),L+M*.5*Math.sin(j*bt/10)]),E,C-.002),s("disc",E===e?14473163:E,P,C-.023,L,M*.5,.042,M*.5,0,!1)}};i(8436336,0,-.34,0,1500,.5,1500,0,!1),n(lt.boundary,10341492,-.035);for(let[m,M]of lt.roads.entries())m!==2&&(u(M.points,M.width+1.3,15653823,-.026),u(M.points,M.width,m===0?e:M.width>5?11384500:14932165,-.019));for(let[m,M]of[[[[-11,-29],[-40,-24],[-69,-31],[-79,-30]],5],[[[7,14],[-16,26],[-43,21],[-42,-21]],4],[[[21,16],[42,30],[56,31]],8],[[[28,10],[32,1],[50,-6]],6],[[[-42,57],[-68,61],[-81,56]],5],[[[17,40],[13,70],[37,92],[39,129],[65,140]],4],[[[50,-5],[51,-21]],5],[[[23,47],[24,68],[40.5,79]],5],[[[59.8,118.7],[68,111],[70,104]],5]])u(m,M,e,-.011);u([[71.3,71.9],[69.5,56]],4.5,11384500,-.009),u([[86,35.4],[79.5,23.4]],3.2,e,-.009),u([[142,43.8],[136,27.6]],3.2,e,-.009);for(let{points:m,kind:M}of lt.buildings)M==="arc"||M==="bridge"?n(m,e,-.006):n(m,12433838,-.007);n(lt.plaza,e,.007);for(let m of[-1,1])for(let M=1;M<St.length;M++){let E=m*3.27,C=m*3.37;c([Ze(M-1,E),Ze(M,E),Ze(M,C),Ze(M-1,C)],16775913,.006)}n([[-12,-31],[6,-38],[19,-35],[36,-23],[42,-14],[41,12],[30,22],[18,26],[7,17],[-13,10],[-12,-6]],e,.003),n(((m,M,E,C=96)=>Array.from({length:C},(I,P)=>[m+E*Math.cos(P*2*bt/C),M+E*Math.sin(P*2*bt/C)]))(1.9,-.2,15.8),e,.01);for(let[m,M,E]of[[15.75,.38,11571316],[15,.11,13610375],[10.1,.3,15120492],[9.6,.09,11639933]])l(1.9,-.2,m,M,E,.024);for(let m of[24,24.7,31])l(5,-4,m,.17,12686710,.019,-1.89,.98);ca(o,t,e);let f=(m,M=0)=>[xt.x-m*Math.sin(at)+M*Math.cos(at),xt.z-m*Math.cos(at)-M*Math.sin(at)],p=Math.hypot($t.x-xt.x,$t.z-xt.z);r(5463660,f(11.6),f(p),.029,7,.015);for(let m of[-1,1])r(15593457,f(12,m*3.34),f(p,m*3.34),.042,.09,.008);for(let m=12.7;m<p-2;m+=4.25)r(16764504,f(m),f(m+2),.044,.17,.009);n(lt.pond,5356732,.025);for(let[m,M]of Qr)r(15000268,m,M,.155,.33,.32,!0),r(7951674,m,M,.83,.103,.11),s("cylinder",9791046,m[0],.54,m[1],.126,1.07,.126);let{west:_,east:g,z:v,width:b}=ve;i(14341319,(_+g)/2,.025,v,g-_,.09,b);for(let m of[-1,1]){let M=v+m*b/2;for(let E of[.27,.67,1.02])i(15986402,(_+g)/2,E,M,g-_,.12,.16);for(let E=_;E<=g;E+=2)i(15657436,E,.57,M,.24,1.14,.24)}for(let m of lt.buildings.filter(ye))n(m.points,5278850,.028);for(let[m,M]of[[-79,-71.5],[-45,-40],[-26,-22],[-12,-8]])r(14341319,[m,v],[M,v],.036,b,.018);for(let m=0;m<140;m++){let M=h()*2.48+.66,E=18+h()*3,C=1+Math.cos(M)*E,I=-1+Math.sin(M)*E;C<-.3&&i(10346705,C,.034,I,.32+h()*.26,.005,.067,0,!1)}let S=16446691,{x,z:A}=Kt;function w(m,M,E){let C=[];for(let I of[-1,1])for(let P=0;P<=60;P++){let L=bt*P/60;C.push([x+I*m*Math.cos(L),A+I*(43.2+m*Math.sin(L))])}n(C,E,M)}w(46,.013,13263689);for(let m=0;m<=8;m++){let M=45.6-1.17*m;for(let E of[-1,1])l(x,A+E*43.2,M,.075,S,.036,E===1?0:bt,E===1?bt:2*bt,48),i(S,x+E*(M-.035),.035,A,.075,.01,86.5,0,!1)}w(36,.021,4892035);for(let m=0;m<16;m++)i(m%2?7256405:7913822,x,.025,A-53.6+6.7*(m+.5),68,.01,6.7,0,!1);function y(m,M,E,C){for(let I of[-1,1])i(S,m+I*E/2,.044,M,.13,.015,C,0,!1),i(S,m,.044,M+I*C/2,E,.015,.13,0,!1)}y(x,A,68,107.2),i(S,x,.044,A,68,.013,.13,0,!1),l(x,A,9.15,.14,S,.05);for(let m of[-1,1]){let M=A+m*53.6;y(x,M-m*8.25,40.3,16.5),y(x,M-m*2.75,18.3,5.5);for(let E of[-1,1]){let C=x+E*3.66;i(S,C,1.24,M,.14,2.48,.14),t.post(C,M,.08,2.44),a(S,[C,2.45,M],[C,0,M+m*1.85],.06)}i(S,x,2.47,M,7.46,.14,.14);for(let E=0;E<=26;E++){let C=x-3.66+E*7.32/26;a(15722196,[C,2.44,M],[C,0,M+m*1.85],.014,.014,!1)}for(let E=0;E<10;E++)i(15722196,x,E*.244,M+m*1.85*(1-E/10),7.3,.023,.023,0,!1);for(let E of[-156.8,-85.8]){s("cylinder",5465207,E,10,M,.155,20,.155),i(4281953,E,20,M,4,2,.37);for(let C of[-1,1])for(let I=0;I<5;I++)i(S,E-1.6+I*.8,20+C*.43,M-m*.22,.67,.72,.12)}}ia(o,t);function T(m,M,E,C=30.9,I=14.5){let P=C/30.9,L=I/14.5,U=(H,B)=>[m+Math.cos(E)*H*P+Math.sin(E)*B*L,M-Math.sin(E)*H*P+Math.cos(E)*B*L],D=(H,B,X,W,it,j)=>{let[J,nt]=U(H,B);i(it,J,j,nt,X*P,.012,W*L,E,!1)};D(0,0,30.9,14.5,3838083,.046),D(0,0,27,13.2,14319968,.054),D(0,0,.09,13.2,S,.065),l(m,M,1.75*L,.082,S,.073,0,2*bt,32);for(let H of[-1,1]){D(H*11,0,5,4.6,4827811,.063),D(H*13.5,0,.1,13.2,S,.075),D(0,6.6*H,27,.1,S,.075),l(...U(8.6*H,0),1.75*L,.08,S,.078,0,2*bt,32);let B=(H>0?bt:0)-E-bt/2;l(...U(12*H,0),6*L,.08,S,.078,B,B+bt,36);for(let yt of[-1,1])D(12.75*H,yt*6,1.5,.08,S,.078);let[X,W]=U(H*14.4,0),[it,j]=U(H*12.4,0);a(2651762,[X,0,W],[X,3.2,W],.111),a(2651762,[X,3.2,W],[it,3.6,j],.094),t.post(X,W,.13,3),i(S,it,3.62,j,.14,1.12,1.86,E);let[J,nt]=U(H*(12.4-.4/P),0);l(J,nt,.26,.064,12930085,3.08,0,bt*2,26);for(let yt=0;yt<10;yt++){let Et=bt*yt/5,jt=Math.cos(Et),gt=Math.sin(Et);a(S,[J+jt*.226,3.08,nt+gt*.226],[J+jt*.16,2.67,nt+gt*.16],.013)}}}for(let[m,M]of lt.courts.entries()){let E=Ds[m]??M.reduce(([C,I],P)=>[C+P[0]/M.length,I+P[1]/M.length],[0,0]);T(...E,m<Ds.length?.423:0)}T(-32.8,-.45,bt/2,24,11.6),T(-24,21.6,-.72,18,9);for(let m of[-19,-3.8,14.7,30.5,46.3])T(-58.2,m,0,24.6,14)}function ha(o,t,e){let n=pe(22),i=y=>y[Math.floor(n()*y.length)],s=Math.PI*2,{box:r,beam:a,stamp:l,label:h}=o,c=[3904612,7648071,5348690,9550914,8632637],u=[16538982,16750206,16768846,16774096],d=[],f=[];function p(y,T,m,M){d.push(...y,...T,...m);let E=new ot(M);for(let C=0;C<3;C++)f.push(E.r,E.g,E.b)}function _(y,T,m){let M=dt(y,T),{stamp:E}=_e(o,M);t.post(y,T,.235,m+M);let C=n()-.5;for(let I=0;I<10;I++){let P=m*I/10,L=.264-I*.008;E("cone",I%2?9861204:10848613,y+C*I/10,P+m*.051,T,L,m*.115,L,0,!0,-C/m)}E("ball",6718526,y+C,m-.25,T,.34,.77,.34);for(let I=0;I<18;I++){let P=I*2.4,L=Math.sin(P),U=Math.cos(P),D=I/18,H=(2.7+n()*1.5)*(1-.39*D),B=i(D<.33?[2586699,3636033]:[6858291,5412409,9549884,8500811]),X=(W,it,j)=>[y+C+W*H*U-it*L,M+m+(3.6+D*2)*W-(5.65-2.4*D)*W*W+j,T+W*H*L+it*U];for(let W=0;W<14;W++){let it=W/14,j=.43*Math.pow(Math.sin(it*3.05),.59),J=(W+1)/14;for(let nt of[-1,1]){let yt=X(it,0,0),Et=X(it+.07,nt*j,-j*.72),jt=X(J+.054,nt*j,-j*.85);p(yt,Et,jt,B),p(yt,jt,X(J,0,0),B)}}}}function g(y,T,m){let M=dt(y,T),{stamp:E,beam:C}=_e(o,M),I=m*.036,P=i([3635021,4952902,4816967]);t.post(y,T,I,m+M),E("cone",8409914,y,m*.32,T,I,m*.66,I);for(let L=0;L<5;L++){let U=L*s/5+n()*.5,D=y+Math.cos(U)*m*.22,H=T+Math.sin(U)*m*.22,B=m*(.64+n()*.22);C(7950903,[y,m*.32,T],[D,B,H],I*.45),E("crown",P,D,B,H,m*.222,m*.217,m*.232,U);for(let X=0;X<3;X++){let W=m*(.128+n()*.082);E("crown",i(c),D+(n()-.5)*m*.37,B+n()*m*.19,H+(n()-.5)*m*.36,W,W*.93,W*1.14,n()*6)}}E("crown",i(c),y,m,T,m*.29,m*.235,m*.25)}function v(y,T,m,M=!0){let E=dt(y,T),{stamp:C}=_e(o,E);t.post(y,T,m,.6+E);for(let[I,P,L,U]of[[1,.194,.42,14137750],[1.05,.45,.11,16773074],[.94,.51,.08,6327876]])C("disc",U,y,P,T,m*I,L,m*I);for(let I=0;I<m*19;I++){let P=n()*s,L=Math.sqrt(n())*m*.92,U=y+L*Math.cos(P),D=T+L*Math.sin(P),H=.6+n()*.15;if(C("crown",i(c),U,H,D,.42,.32,.44,P),M)for(let B=0;B<3;B++)C("leaf",i(u),U+n()*.41-.2,H+.27,D+n()*.41-.2,.13,.107,.129,P,!1)}}function b(y,T,m){let M=dt(y,T),{box:E}=_e(o,M),C=(L,U,D)=>[y+L*Math.cos(m)+D*Math.sin(m),U,T-L*Math.sin(m)+D*Math.cos(m)];for(let L of[-1,0,1])E(13204028,...C(0,.52,L*.165),2.48,.085,.141,m),E(12216115,...C(0,.86+L*.157,-.24),2.48,.13,.07,m);for(let L of[-1,1])E(2775906,...C(L*.98,.28,0),.1,.54,.45,m),E(2775906,...C(L*.98,.7,-.27),.105,.86,.087,m);let I=C(-1.2,0,0),P=C(1.2,0,0);t.wall([I[0],I[2]],[P[0],P[2]],1.1+M)}function S(y,T){let m=dt(y,T),{stamp:M}=_e(o,m);t.post(y,T,.155,4.7+m),M("cylinder",2377818,y,2.15,T,.077,4.3,.077),M("cylinder",2507603,y,.32,T,.17,.65,.17),M("lamp",16770213,y,4.25,T,.222,.64,.222),M("cone",2705238,y,4.65,T,.41,.22,.41),M("ball",13933130,y,4.84,T,.086,.15,.086)}for(let[y,T,m]of[[-2,-30,8.4],[6,-32,8],[15,-28,8.6],[24,-22.5,8],[18,20,7.8],[5,18,7.3],[-31,-18,7.5]])_(y,T,m),v(y,T,1.67);for(let[y,T,m]of[[1,-31,6.3],[10,-32.8,6.2],[22,22,6],[-3,14.5,5.8],[-10,-11,6.6],[-24,-6,6.4],[-15,-21,6.6],[39,31,6.3],[51,36,7.2],[-33,-20,6],[28,62,7],[41,85,7]])g(y,T,m);for(let[y,T]of[[5,-25],[16,-21],[20,6],[14,10],[-10,-17],[32,26],[37,48],[-31,-27],[10.8,33],[25,61]])S(y,T);for(let[y,T,m]of[[7.7,-26,.13],[18,-24,-.65],[19,10,-2.6],[11,12,-2.65],[-12,-3,1.55],[34,34,1.5],[25,56,1.5]])b(y,T,m);for(let y=0;y<7;y++){let T=-15-y*4.5,m=-36-y*10;for(let M of[-1,1]){let E=T+M*5.3,C=m-M*2.4;_(E,C,7.6+n()*1.65),y%2===0&&S(E+1.2,C+3.2)}}for(let y=0;y<11;y++){let T=55+y*10;for(let m of[-8.8+(T-51)*.15,26.8+(T-53)*.144,63.5+(T-53)*.14])T>96&&T<114||(g(T,m,5+n()*2.7),y%3===0&&S(T+3,m))}for(let y=0;y<6;y++)g(22+y*2.4,30+y*6,6.2+n()*2);function x(y,T,m){let M=dt(y,T),{stamp:E,box:C,label:I}=_e(o,M);t.post(y,T,.26,2.73+M),E("cylinder",3164244,y,1.42,T,.094,2.84,.094),E("ball",16762202,y,2.85,T,.123,.123,.123);let L=[[Math.atan2(T-Kt.z,Kt.x-y),"\u7530 \u5F84 \u573A  \u2192","\u2190  \u7530 \u5F84 \u573A"],[m,"\u2190  \u6559 \u5B66 \u533A","\u6559 \u5B66 \u533A  \u2192"],[m,"\u56FE \u4E66 \u9986  \u2197","\u56FE \u4E66 \u9986  \u2196"]];for(let[U,[D,H,B]]of L.entries()){let X=2.46-U*.45;C(U===0?1342842:2578278,y,X,T,2.12,.404,.144,D);for(let W of[-1,1])I(W>0?H:B,y+W*.1*Math.sin(D),X,T+W*.1*Math.cos(D),1.89,.326,D+(W<0?Math.PI:0))}}x(9.5,-12.8,-2.4),x(24,28,-2.7);for(let[y,T,m]of[[30,76,1.5],[36,71,1.7],[63,113,1.24],[68,124,1.5],[61,1.2,1.24],[92,6,1.24],[126,11,1.4],[-21,-31,1.8],[20,-28,1.73]])v(y,T,m);for(let[y,T]of[[31,78],[37,72],[67,124],[61,111],[89,6.5],[124,10]])S(y,T);for(let y=0;y<32;y++)g(-178-n()*5,-83+y*6.4,7+n()*6),g(-166+y*6.3,116+n()*4,7+n()*8);for(let y=0;y<17;y++){let T=-216-n()*32,m=y*15-122,M=16+n()*32;r(i([14337707,12966109,15066846]),T,M/2,m,18,M,14,0,!1);for(let E=3;E<M-1;E+=3.3)r(8232106,T+9.1,E,m,.21,1.51,12,0,!1)}for(let y=0;y<215;y++){let T=n()*404-178,m=n()*285-125;Rn(T,m,lt.boundary)||Math.hypot(T+51,m+116)<12||(T>-160&&T<165&&m>126||m<-60||m>0)&&g(T,m,6+n()*9)}for(let y=0;y<46;y++){let T=n()*670-300,m=n()*66-225,M=19+n()*61,E=12+n()*20;r(i([10138817,13289919,12175823]),T,M/2,m,E,M,24,0,!1);for(let C=0;C<M-3;C+=4)r(7247527,T,C+1,m+12.1,E*.87,1.75,.3,0,!1)}for(let y=0;y<35;y++){let T=n()*3.68-.32,m=25+Math.cos(T)*(390+n()*107),M=Math.sin(T)*(358+n()*102);l("crown",i([6199662,7248755,6528632,5475688]),m,-33,M,98+n()*47,69+n()*67,102+n()*30,n()*6,!1)}let A=new _t;A.setAttribute("position",new st(d,3)),A.setAttribute("color",new st(f,3)),A.computeVertexNormals();let w=new ne(A,new Zt({vertexColors:!0,side:Sn}));w.castShadow=!0,w.receiveShadow=!0,e.add(w)}var je={boundary:[[-47.4,-118.9],[-130,-84.8],[-167,-83.1],[-170.3,87.4],[-163.2,100.6],[-118.9,106.1],[-86.3,100],[-59.8,68.1],[10.4,67.6],[20.4,88.5],[37.5,153.4],[75.8,151.9],[103,131.2],[119.1,118.9],[131.8,123.8],[173,136],[219.8,140.1],[217.7,113.8],[202.3,109.2],[201.5,101.6],[201.3,89.9],[203.2,80.7],[203.3,71.2],[202.8,59.3],[198.7,25.7],[192.8,-7.9],[185.3,-32.4],[174.4,-33.3],[163,-34.4],[160.5,-34.7],[45.2,-48.9],[21.9,-96.8],[-24.6,-74.6]],obstacles:[[0,60,[[-47.373288427315806,-118.83529689431923],[-129.9732884273158,-84.73529689431922],[-130.0267115726842,-84.86470310568077],[-47.42671157268419,-118.96470310568078]]],[0,60,[[-129.99678717318275,-84.73007376927188],[-166.99678717318275,-83.03007376927188],[-167.00321282681725,-83.16992623072811],[-130.00321282681725,-84.86992623072811]]],[0,60,[[-166.93001310765976,-83.09864541498696],[-170.23001310765977,87.40135458501304],[-170.36998689234025,87.39864541498697],[-167.06998689234024,-83.10135458501303]]],[0,60,[[-170.23835203292003,87.36684086619184],[-163.13835203292,100.56684086619182],[-163.26164796707997,100.63315913380816],[-170.36164796708,87.43315913380818]]],[0,60,[[-163.1913754705342,100.53053333539391],[-118.89137547053424,106.03053333539391],[-118.90862452946577,106.16946666460608],[-163.20862452946577,100.66946666460608]]],[0,60,[[-118.9128747099789,106.03119417289967],[-86.31287470997889,99.93119417289968],[-86.28712529002111,100.06880582710032],[-118.88712529002112,106.16880582710031]]],[0,60,[[-86.35384460249001,99.9552701578061],[-59.85384460249002,68.05527015780609],[-59.74615539750997,68.1447298421939],[-86.24615539750998,100.0447298421939]]],[0,60,[[-59.80049856285266,68.03000177548621],[10.399501437147338,67.53000177548621],[10.400498562852663,67.66999822451378],[-59.799501437147335,68.16999822451378]]],[0,60,[[10.463144281712282,67.56978742501803],[20.463144281712278,88.46978742501804],[20.33685571828772,88.53021257498196],[10.336855718287719,67.63021257498195]]],[0,60,[[20.467689810419586,88.48216493438868],[37.56768981041959,153.38216493438867],[37.43231018958041,153.41783506561134],[20.33231018958041,88.51783506561132]]],[0,60,[[37.497260585769986,153.33005362332705],[75.79726058576999,151.83005362332705],[75.80273941423,151.96994637667297],[37.502739414230014,153.46994637667297]]],[0,60,[[75.7576078326248,151.84429628248284],[102.9576078326248,131.14429628248283],[103.0423921673752,131.25570371751715],[75.8423921673752,151.95570371751717]]],[0,60,[[102.95750414507567,131.14437534436735],[119.05750414507567,118.84437534436735],[119.14249585492432,118.95562465563266],[103.04249585492433,131.25562465563263]]],[0,60,[[119.12519743945737,118.83469235079417],[131.82519743945738,123.73469235079416],[131.77480256054264,123.86530764920583],[119.07480256054262,118.96530764920584]]],[0,60,[[131.81987508927503,123.73288084605487],[173.01987508927502,135.93288084605487],[172.98012491072498,136.06711915394513],[131.780124910725,123.86711915394513]]],[0,60,[[173.00610907997648,135.9302670870977],[219.8061090799765,140.03026708709768],[219.79389092002353,140.1697329129023],[172.99389092002352,136.0697329129023]]],[0,60,[[219.73022208768958,140.1055716203746],[217.63022208768956,113.8055716203746],[217.76977791231042,113.7944283796254],[219.86977791231044,140.09442837962538]]],[0,60,[[217.67996557623374,113.86707176652179],[202.27996557623376,109.2670717665218],[202.32003442376626,109.13292823347821],[217.72003442376624,113.7329282334782]]],[0,60,[[202.23038461829552,109.20732793491626],[201.4303846182955,101.60732793491626],[201.5696153817045,101.59267206508373],[202.3696153817045,109.19267206508374]]],[0,60,[[201.43001022494892,101.60119640641112],[201.23001022494893,89.90119640641113],[201.3699897750511,89.89880359358888],[201.56998977505108,101.59880359358887]]],[0,60,[[201.2314466771509,89.88584224854203],[203.13144667715088,80.68584224854203],[203.2685533228491,80.71415775145798],[201.36855332284912,89.91415775145798]]],[0,60,[[203.13000387779408,80.69926319871362],[203.2300038777941,71.19926319871362],[203.36999612220592,71.20073680128638],[203.2699961222059,80.70073680128638]]],[0,60,[[203.230061707729,71.20293858370887],[202.730061707729,59.302938583708865],[202.86993829227103,59.29706141629113],[203.36993829227103,71.19706141629113]]],[0,60,[[202.73051539484365,59.30847877622443],[198.63051539484363,25.708478776224435],[198.76948460515635,25.691521223775563],[202.86948460515637,59.29152122377556]]],[0,60,[[198.63105484717687,25.71210644052549],[192.7310548471769,-7.887893559474513],[192.86894515282313,-7.912106440525488],[198.7689451528231,25.68789355947451]]],[0,60,[[192.7330660031145,-7.879510000953412],[185.2330660031145,-32.37951000095341],[185.36693399688554,-32.42048999904659],[192.86693399688554,-7.9204899990465885]]],[0,60,[[185.29423978557497,-32.330237403074584],[174.39423978557497,-33.23023740307458],[174.40576021442504,-33.36976259692541],[185.30576021442505,-32.46976259692541]]],[0,60,[[174.3932768397053,-33.23032361149104],[162.9932768397053,-34.33032361149104],[163.0067231602947,-34.46967638850896],[174.40672316029472,-33.36967638850896]]],[0,60,[[162.9916598345567,-34.330498621305914],[160.4916598345567,-34.63049862130592],[160.5083401654433,-34.76950137869409],[163.0083401654433,-34.46950137869408]]],[0,60,[[160.49144365684288,-34.6305249038016],[45.19144365684287,-48.830524903801596],[45.208556343157134,-48.9694750961984],[160.50855634315712,-34.769475096198406]]],[0,60,[[45.13705214664566,-48.86938027175039],[21.837052146645654,-96.76938027175039],[21.962947853354343,-96.8306197282496],[45.26294785335435,-48.93061972824961]]],[0,60,[[21.930158614845876,-96.73682992836336],[-24.569841385154124,-74.53682992836336],[-24.63015861484588,-74.66317007163663],[21.86984138515412,-96.86317007163663]]],[0,60,[[-24.66224034743217,-74.56796659319518],[-47.462240347432164,-118.86796659319519],[-47.33775965256783,-118.93203340680482],[-24.537759652567832,-74.63203340680481]]],[5.95,19.220000000000002,[[17.5,-32.9],[22.5,-30.7],[27.1,-27.5],[31.8,-23.2],[35.7,-17.3],[37.8,-11.6],[38.1,-5.9],[37.7,-.2],[36.5,3.9],[34.8,8.1],[32.6,11.2],[28.7,15.7],[27.2,17.6],[35.4,24.3],[41.5,15.5],[43.3,11],[45.5,5.4],[46.9,-2.1],[46.8,-8.4],[46,-12.9],[45.8,-14.3],[45.5,-16.2],[44.5,-18.8],[43.4,-21.4],[40.9,-25.6],[37.5,-30.2],[33.8,-34.3],[30.9,-36.3],[28.1,-38.7],[24.4,-40.5],[20.1,-41.4]]],[6.2,17.07,[[-41,-16.4],[-25.3,-12.6],[-26,-8.4],[-25.9,-3.7],[-24.9,1.8],[-23.8,6.9],[-22.3,11.3],[-19.8,15],[-16.9,19],[-13.2,22.3],[-8.5,24.1],[-2.2,24.3],[5,24.2],[5.1,31.7],[-22.5,31.6],[-26.7,29.8],[-30.8,26.4],[-34.8,22],[-37.5,16.2],[-39.2,10.8],[-40.8,4.6]]],[0,10.870000000000001,[[-20.7,-66.7],[-6.8,-37.2],[29,-53.8],[15.1,-83.3]]],[6.2,15.650000000000002,[[-71.8,-27.2],[-71.2,57.2],[-44.3,57.1],[-44.9,-27.4]]],[0,13.900000000000002,[[-38.6,63.2],[5,63.3],[5.1,31.7],[-22.5,31.6],[-38.6,31.6]]],[0,10.870000000000001,[[-101.8,-87.9],[-95.4,-72.9],[-70.4,-83.6],[-46,-93.9],[-50,-103.1],[-55.9,-103],[-62,-104.9]]],[0,26.020537459839378,[[45.1,75.7],[42.2,77.9],[38.6,80.8],[36.2,83.8],[33.8,86.6],[34.4,89.3],[36.1,90.8],[42.4,91.4],[46.6,90.7],[52,88.4],[58.1,84.2],[59.3,82.9],[61.5,80.5],[63.4,76.7],[63.4,75],[62.9,73.5],[60.7,73],[57.6,72.8],[53.5,73],[49.2,74.1]]],[0,19.140537459839376,[[52,110.3],[49.7,110.6],[47.7,112.4],[45.7,115.3],[43.9,119.5],[42.7,123],[42.6,127.1],[42.7,131.5],[43.6,135],[45.2,139],[47.2,142.3],[50.1,143.8],[52.1,144.4],[54.3,144.2],[56.3,143.4],[58.5,141.5],[60.5,139.1],[62.1,134],[63,129.4],[63.2,124.7],[62.7,120.5],[61.6,117.5],[60.2,114.7],[58.8,112.5],[57.2,110.9],[55.6,110.1],[53.9,109.8]]],[8.710537459839376,23.020537459839378,[[58,-30.2],[56.9,-23.1],[56,-16.9],[105.6,-9.5],[107.5,-23.1]]],[8.710537459839376,23.020537459839378,[[52.7,5],[50.5,19.1],[100.4,26.6],[102.6,12]]],[8.710537459839376,23.020537459839378,[[108.9,10.4],[106.9,23.3],[156.1,30.8],[157.1,24.1],[158.1,17.6]]],[0,17.75,[[114.2,-28.2],[111.8,-10.7],[162.1,-2.9],[164.8,-20.6]]],[8.710537459839376,23.020537459839378,[[109.1,-34.6],[108.3,-28.5],[107.5,-23.1],[105.6,-9.5],[104,2.2],[102.6,12],[100.4,26.6],[98.9,37.3],[97.4,47.8],[103.4,48.6],[104.8,38.3],[106.9,23.3],[108.9,10.4],[109.9,3.1],[111.8,-10.7],[114.2,-28.2],[115,-33.7]]],[8.710537459839376,23.020537459839378,[[49.8,41.5],[48.2,53.3],[157.7,67.9],[159.3,56],[103.4,48.6],[97.4,47.8]]],[0,30.319264430474696,[[76.5,84.5],[71.8,115.4],[107.5,120.8],[110.5,101.1],[155.8,108],[158.4,90.8],[109.8,83.5],[108.9,89.4],[104.1,88.7]]],[0,32.90053745983937,[[171.4,67.1],[170.9,71],[170.3,76.8],[196.1,79.6],[197.1,69.9]]],[0,32.90053745983937,[[169.6,85.1],[169,90.2],[168.4,96.2],[195.4,99.1],[196.6,88]]],[0,32.93734004429517,[[167.2,111],[166.3,117.3],[165.7,121.8],[210.1,128.1],[211.6,117.3]]],[0,29.460537459839376,[[168.2,14.2],[166.6,25.4],[161.5,62],[194.8,66.6],[198.2,41.8],[190.2,40.7],[193.4,17.7]]],[8.710537459839376,19.580537459839377,[[56.9,-23.1],[50.7,-20.9],[44.5,-18.8],[45.5,-16.2],[45.8,-14.3],[51,-15.7],[56,-16.9]]],[0,19.140537459839376,[[46.6,90.7],[45.1,102.7],[61,105.1],[64.3,83.6],[59.3,82.9],[58.1,84.2],[52,88.4]]],[0,21.420537459839377,[[174.2,-27.1],[168.4,11.7],[188.6,14.7],[186.8,-5],[183.7,-5.5],[182.3,-20.5],[183.1,-26]]],[0,1.1,[[-18.236539255724413,-22.92954207061105],[-12.83653925572441,-11.329542070611051],[-12.96346074427559,-11.27045792938895],[-18.36346074427559,-22.870457929388948]]],[0,1.1,[[-12.842317065306045,-11.260342982397907],[-13.942317065306044,-9.660342982397905],[-14.057682934693956,-9.739657017602093],[-12.957682934693956,-11.339657017602095]]],[0,1.1,[[-13.938808990671493,-9.666004994817495],[-14.938808990671493,-7.866004994817496],[-15.061191009328507,-7.933995005182505],[-14.061191009328507,-9.733995005182503]]],[0,1.1,[[-14.933990676649199,-7.876702591758541],[-15.533990676649198,-6.1767025917585405],[-15.666009323350801,-6.22329740824146],[-15.066009323350801,-7.92329740824146]]],[0,1.1,[[-15.531666905787123,-6.184814867952694],[-15.931666905787123,-4.384814867952694],[-16.06833309421288,-4.415185132047307],[-15.668333094212876,-6.215185132047306]]],[0,1.1,[[-15.930315316918424,-4.39336336351604],[-16.130315316918423,-2.29336336351604],[-16.269684683081575,-2.3066366364839594],[-16.069684683081576,-4.40663663648396]]],[0,1.1,[[-16.130030257187496,-2.302057933612132],[-16.030030257187498,1.0979420663878676],[-16.169969742812505,1.1020579336121326],[-16.269969742812503,-2.2979420663878676]]],[0,1.1,[[-16.031553831014584,1.085332963788839],[-15.581553831014581,3.185332963788839],[-15.71844616898542,3.2146670362111616],[-16.16844616898542,1.1146670362111613]]],[0,1.1,[[-13.902742555608569,7.564313832678879],[-12.539779592645607,9.86431383267888],[-12.660220407354393,9.935686167321121],[-14.023183370317355,7.635686167321122]]],[0,1.1,[[-12.550502525316942,9.850502525316942],[-10.450502525316942,11.950502525316942],[-10.549497474683058,12.049497474683058],[-12.649497474683058,9.949497474683058]]],[0,1.1,[[-10.452801144518507,11.94830601542503],[-8.152801144518506,14.04830601542503],[-8.247198855481493,14.151693984574969],[-10.547198855481493,12.05169398457497]]],[0,1.1,[[-8.16527027431502,14.039222980051287],[-5.365270274315022,15.639222980051287],[-5.434729725684979,15.760777019948712],[-8.234729725684979,14.160777019948712]]],[0,1.1,[[-5.375421359088813,15.634456957570166],[-2.175421359088813,16.834456957570165],[-2.2245786409111874,16.965543042429832],[-5.424578640911188,15.765543042429833]]],[0,1.1,[[-2.1895136234400407,16.830789914704265],[1.1104863765599597,17.330789914704265],[1.0895136234400404,17.46921008529573],[-2.2104863765599596,16.96921008529573]]],[0,1.1,[[1.1684674150289385,17.41456753511254],[.16846741502893858,22.114567535112542],[.031532584971061595,22.08543246488746],[1.0315325849710617,17.385432464887458]]],[0,1.1,[[.09157680427365335,22.16949136474236],[-3.208423195726347,21.769491364742358],[-3.1915768042736534,21.63050863525764],[.10842319572634666,22.030508635257643]]],[0,1.1,[[-3.2215474199790264,21.76660111629881],[-6.621547419979026,20.66660111629881],[-6.578452580020973,20.533398883701192],[-3.178452580020974,21.63339888370119]]],[0,1.1,[[-6.631304951684997,20.662609903369997],[-9.831304951684999,19.062609903369996],[-9.768695048315003,18.937390096630004],[-6.568695048315003,20.537390096630006]]],[0,1.1,[[-9.838405950904079,19.058523353758595],[-13.038405950904078,16.958523353758594],[-12.961594049095922,16.841476646241404],[-9.761594049095923,18.941476646241405]]],[0,1.1,[[-13.05035810224322,16.948621615958967],[-15.85035810224322,14.04862161595897],[-15.749641897756781,13.95137838404103],[-12.94964189775678,16.85137838404103]]],[0,1.1,[[-15.856,14.042],[-17.956,11.241999999999999],[-17.843999999999998,11.158],[-15.744000000000002,13.958]]],[0,1.1,[[-17.962946456212205,11.230622600319451],[-19.714297807563558,7.630622600319452],[-19.588404895139146,7.569377399680549],[-17.837053543787793,11.169377399680547]]],[0,1.1,[[-20.72225270887835,3.2122523334302246],[-21.468919375545013,-.9877476665697754],[-21.331080624454984,-1.0122523334302245],[-20.58441395778832,3.1877476665697757]]],[0,1.1,[[-21.47,-1],[-21.47,-5.3],[-21.33,-5.3],[-21.33,-1]]],[0,1.1,[[-21.467494377496266,-5.318560953811473],[-20.367494377496268,-9.318560953811474],[-20.232505622503734,-9.281439046188527],[-21.33250562250373,-5.2814390461885266]]],[0,1.1,[[-20.35951856026815,-9.336844823023142],[-19.05951856026815,-11.436844823023142],[-18.94048143973185,-11.363155176976859],[-20.24048143973185,-9.26315517697686]]],[0,1.1,[[-19.063655895245706,-11.370880813876965],[-23.363655895245707,-20.770880813876968],[-23.236344104754295,-20.829119186123034],[-18.936344104754294,-11.429119186123035]]],[0,1.1,[[-23.327106273904857,-20.864538747392515],[-18.327106273904857,-22.964538747392513],[-18.272893726095145,-22.835461252607484],[-23.272893726095145,-20.735461252607486]]],[0,1.1,[[-22,3.1300000000000003],[-12,3.1300000000000003],[-12,3.27],[-22,3.27]]],[0,.65,[[-18.3,-22.9],[-12.9,-11.3],[-14,-9.7],[-15,-7.9],[-15.6,-6.2],[-16,-4.4],[-16.2,-2.3],[-16.1,1.1],[-15.65,3.2],[-20.653333333333336,3.2],[-21.4,-1],[-21.4,-5.3],[-20.3,-9.3],[-19,-11.4],[-23.3,-20.8]]],[0,1.1,[[-22,7.53],[-12,7.53],[-12,7.670000000000001],[-22,7.670000000000001]]],[0,.65,[[-13.962962962962962,7.6000000000000005],[-12.6,9.9],[-10.5,12],[-8.2,14.1],[-5.4,15.7],[-2.2,16.9],[1.1,17.4],[.1,22.1],[-3.2,21.7],[-6.6,20.6],[-9.8,19],[-13,16.9],[-15.8,14],[-17.9,11.2],[-19.65135135135135,7.6000000000000005]]],[0,.88,1.9,-.25,3.25],[0,5.32,1.9,-.25,1.05],[0,5,11.577267521259344,7.981676215812852,.21],[0,5,1.7466967521384649,12.453798570277913,.21],[0,1.05,[[-.034978597451428395,-8.367386145022603],[-2.9477403068205783,-7.042312854810732],[-3.0057122632673474,-7.169746179595633],[-.09295055389819773,-8.494819469807503]]],[0,1.05,[[-.1840493426002635,-8.695071837326632],[-3.0968110519694134,-7.36999854711476],[-3.1547830084161825,-7.4974318718996615],[-.24202129904703285,-8.822505162111531]]],[0,1.05,[[-.33312008774909824,-9.02275752963066],[-3.245881797118248,-7.69768423941879],[-3.303853753565017,-7.825117564203691],[-.39109204419586746,-9.150190854415559]]],[0,2.44,-124.96,-42,.08],[0,2.44,-117.64,-42,.08],[0,2.44,-124.96,65.2,.08],[0,2.44,-117.64,65.2,.08],[0,4.2,[[-35.16085045806692,-54.19368357886303],[-29.29073076189839,-41.15406338682315],[-29.418391379163115,-41.09659368350402],[-35.28851107533164,-54.1362138755439]]],[0,4.2,[[-29.325826218871185,-41.06149822653122],[-57.41116201711094,-28.41816349632208],[-57.46863172043007,-28.545824113586804],[-29.38329592219032,-41.189158843795944]]],[0,4.2,[[-57.44087594508863,-28.412000652363897],[-65.82829121648034,-28.529325267109403],[-65.82633306384407,-28.669311572290493],[-57.43891779245238,-28.551986957544987]]],[0,4.2,[[-65.89114244879457,-28.57058356804038],[-84.07619857049148,-68.9660503168073],[-83.94853795322676,-69.02352002012643],[-65.76348183152984,-28.628053271359516]]],[0,4.2,[[-84.04110311351869,-69.05861547709922],[-49.02561952090809,-84.82173410177556],[-48.96814981758896,-84.69407348451084],[-83.98363341019956,-68.9309548598345]]],[0,4.2,[[-48.93305436061616,-84.78663864480276],[-36.51549346487504,-57.202826700103],[-36.643154082139766,-57.145356996783875],[-49.060714977880885,-84.72916894148364]]],[2.965,3.54,[[-35.28851107533164,-54.1362138755439],[-36.643154082139766,-57.145356996783875],[-36.51549346487504,-57.202826700103],[-35.16085045806692,-54.19368357886303]]],[0,2.65,[[-36.62776882764182,-57.22461982811721],[-35.46340812442716,-58.340981845031735],[-35.366518016158324,-58.23992588568419],[-36.530878719372986,-57.123563868769665]]],[0,2.65,[[-35.2303895076117,-54.23471555511756],[-33.62269109307802,-54.36626709598991],[-33.61127361125318,-54.22673344016172],[-35.21897202578686,-54.09518189928937]]],[0,3,-77.35888058006462,-62.01043826498269,.13],[0,3,-51.097267885606676,-73.83277723348994,.13],[0,3,-71.11931279113024,-48.150142676240996,.13],[0,3,-44.857700096672296,-59.97248164474825,.13],[0,3,-61.505857260199534,-35.8086892466478,.13],[0,3,-35.24424456574158,-47.631028215155055,.13],[0,3,-135.8,-54.6,.13],[0,3,-107,-54.6,.13],[0,3,-136.325,80.825,.13],[0,3,-107.52499999999999,80.825,.13],[0,3,-32.8,10.734466019417477,.13],[0,3,-32.8,-11.634466019417475,.13],[0,3,-30.306409223084792,16.068850906957742,.13],[0,3,-17.693590776915208,27.13114909304226,.13],[0,3,-69.66407766990292,-19,.13],[0,3,-46.73592233009709,-19,.13],[0,3,-69.66407766990292,-3.8,.13],[0,3,-46.73592233009709,-3.8,.13],[0,3,-69.66407766990292,14.7,.13],[0,3,-46.73592233009709,14.7,.13],[0,3,-69.66407766990292,30.5,.13],[0,3,-46.73592233009709,30.5,.13],[0,3,-69.66407766990292,46.3,.13],[0,3,-46.73592233009709,46.3,.13],[0,5.95,17.661095445706408,-33.2661260129691,.42],[0,5.95,22.72842579527944,-31.028362080714196,.42],[0,5.95,27.370005384828477,-27.79512216481252,.42],[0,5.95,32.133687669858496,-23.420573205499686,.42],[0,5.95,36.075337246726846,-17.438282143530945,.42],[0,5.95,38.199447131733,-11.621023533249105,.42],[0,5.95,38.49901870444017,-5.871998687407708,.42],[0,5.95,38.08389496280331,-.0876404986917144,.42],[0,5.95,36.87077872528926,4.050077103093273,.42],[0,5.95,35.126202857894086,8.331498802376448,.42],[0,5.95,32.90227563311593,11.461972215367137,.42],[0,5.95,29.01395310621337,15.947857715431608,.42],[0,5.95,27.453089357297248,17.290248846292922,.42],[0,5.95,31.553089357297246,20.640248846292923,.42],[0,5.95,35.07125766621326,24.072121791352377,.42],[0,5.95,38.12125766621327,19.672121791352374,.42],[0,5.95,41.1286093236459,15.351443729458358,.42],[0,5.95,42.92769940262386,10.853739051030802,.42],[0,5.95,45.10679190049382,5.326601154758846,.42],[0,5.95,46.50005038100656,-2.0936515933493105,.42],[0,5.95,46.40617499688563,-8.329986666113003,.42],[0,5.95,45.60402020253554,-12.843431457505076,.42],[0,5.95,45.40489481386837,-14.237614970610798,.42],[0,5.95,45.126661757518775,-16.05640836827645,.42],[0,5.95,44.131613099572576,-18.64414400366532,.42],[0,5.95,43.056282846236115,-21.195406456092925,.42],[0,5.95,40.57832954341347,-25.362243575566477,.42],[0,5.95,37.20304275298054,-29.932014191714146,.42],[0,5.95,33.572906817678536,-33.970714885633875,.42],[0,5.95,30.63968345061761,-35.99629735905388,.42],[0,5.95,27.92501371246028,-38.34030596450168,.42],[0,5.95,24.31805473835092,-40.10848374989885,.42],[0,5.95,20.482505677860797,-41.282998263242575,.42],[0,23.37,26,15.8,3.81],[0,3.5,[[30.843758596926687,-22.6518190271011],[39.686481848176875,-28.497008972842753],[39.76368247010176,-28.380218288392282],[30.920959218851575,-22.53502834265063]]],[0,.825,[[22.4014605495067,-17.07131692795907],[22.768516986351045,-17.313947454008723],[22.845717608275933,-17.19715676955825],[22.47866117143159,-16.9545262435086]]],[0,1,[[22.768516986351045,-17.313947454008723],[23.135573423195392,-17.556577980058375],[23.21277404512028,-17.439787295607903],[22.845717608275933,-17.19715676955825]]],[0,1.1749999999999998,[[23.135573423195392,-17.556577980058375],[23.50262986003974,-17.79920850610803],[23.579830481964628,-17.68241782165756],[23.21277404512028,-17.439787295607903]]],[0,1.35,[[23.50262986003974,-17.79920850610803],[23.86968629688409,-18.041839032157686],[23.94688691880898,-17.925048347707214],[23.579830481964628,-17.68241782165756]]],[0,1.525,[[23.86968629688409,-18.041839032157686],[24.236742733728434,-18.284469558207338],[24.313943355653322,-18.167678873756866],[23.94688691880898,-17.925048347707214]]],[0,1.6999999999999997,[[24.236742733728434,-18.284469558207338],[24.603799170572785,-18.52710008425699],[24.680999792497673,-18.41030939980652],[24.313943355653322,-18.167678873756866]]],[0,1.875,[[24.603799170572785,-18.52710008425699],[24.97085560741713,-18.769730610306645],[25.048056229342016,-18.652939925856174],[24.680999792497673,-18.41030939980652]]],[0,2.05,[[24.97085560741713,-18.769730610306645],[25.33791204426148,-19.012361136356297],[25.415112666186367,-18.895570451905826],[25.048056229342016,-18.652939925856174]]],[0,2.225,[[25.33791204426148,-19.012361136356297],[25.704968481105823,-19.254991662405953],[25.78216910303071,-19.13820097795548],[25.415112666186367,-18.895570451905826]]],[0,2.4,[[25.704968481105823,-19.254991662405953],[27.540250665327562,-20.46814429265422],[27.61745128725245,-20.35135360820375],[25.78216910303071,-19.13820097795548]]],[0,2.5749999999999997,[[27.540250665327562,-20.46814429265422],[27.90730710217191,-20.71077481870387],[27.984507724096797,-20.5939841342534],[27.61745128725245,-20.35135360820375]]],[0,2.7499999999999996,[[27.90730710217191,-20.71077481870387],[28.274363539016257,-20.953405344753527],[28.351564160941145,-20.836614660303056],[27.984507724096797,-20.5939841342534]]],[0,2.925,[[28.274363539016257,-20.953405344753527],[28.641419975860604,-21.19603587080318],[28.718620597785492,-21.079245186352708],[28.351564160941145,-20.836614660303056]]],[0,3.0999999999999996,[[28.641419975860604,-21.19603587080318],[29.00847641270495,-21.438666396852835],[29.08567703462984,-21.321875712402363],[28.718620597785492,-21.079245186352708]]],[0,3.275,[[29.00847641270495,-21.438666396852835],[29.375532849549298,-21.681296922902487],[29.452733471474186,-21.564506238452015],[29.08567703462984,-21.321875712402363]]],[0,3.4499999999999997,[[29.375532849549298,-21.681296922902487],[29.742589286393645,-21.923927448952142],[29.819789908318533,-21.80713676450167],[29.452733471474186,-21.564506238452015]]],[0,3.6249999999999996,[[29.742589286393645,-21.923927448952142],[30.109645723237993,-22.166557975001794],[30.18684634516288,-22.049767290551323],[29.819789908318533,-21.80713676450167]]],[0,3.8,[[30.109645723237993,-22.166557975001794],[30.47670216008234,-22.409188501051446],[30.553902782007228,-22.292397816600975],[30.18684634516288,-22.049767290551323]]],[0,3.9749999999999996,[[30.47670216008234,-22.409188501051446],[30.843758596926687,-22.6518190271011],[30.920959218851575,-22.53502834265063],[30.553902782007228,-22.292397816600975]]],[0,4.15,[[30.843758596926687,-22.6518190271011],[31.210815033771034,-22.894449553150753],[31.288015655695922,-22.777658868700282],[30.920959218851575,-22.53502834265063]]],[0,.825,[[26.670658788719212,-9.383128046103165],[27.10655068009445,-9.472753049767414],[27.13474664251882,-9.335621770684329],[26.698854751143582,-9.24599676702008]]],[0,1,[[27.10655068009445,-9.472753049767414],[27.54244257146969,-9.562378053431665],[27.57063853389406,-9.42524677434858],[27.13474664251882,-9.335621770684329]]],[0,1.1749999999999998,[[27.54244257146969,-9.562378053431665],[27.978334462844927,-9.652003057095914],[28.006530425269297,-9.514871778012829],[27.57063853389406,-9.42524677434858]]],[0,1.35,[[27.978334462844927,-9.652003057095914],[28.414226354220165,-9.741628060760165],[28.442422316644535,-9.60449678167708],[28.006530425269297,-9.514871778012829]]],[0,1.525,[[28.414226354220165,-9.741628060760165],[28.850118245595407,-9.831253064424414],[28.878314208019777,-9.694121785341329],[28.442422316644535,-9.60449678167708]]],[0,1.6999999999999997,[[28.850118245595407,-9.831253064424414],[29.286010136970642,-9.920878068088665],[29.31420609939501,-9.78374678900558],[28.878314208019777,-9.694121785341329]]],[0,1.875,[[29.286010136970642,-9.920878068088665],[29.721902028345884,-10.010503071752915],[29.750097990770254,-9.873371792669829],[29.31420609939501,-9.78374678900558]]],[0,2.05,[[29.721902028345884,-10.010503071752915],[30.157793919721126,-10.100128075417166],[30.185989882145495,-9.96299679633408],[29.750097990770254,-9.873371792669829]]],[0,2.225,[[30.157793919721126,-10.100128075417166],[30.593685811096364,-10.189753079081415],[30.621881773520734,-10.05262179999833],[30.185989882145495,-9.96299679633408]]],[0,2.5749999999999997,[[32.77314526797255,-10.637878097402666],[33.209037159347794,-10.727503101066915],[33.23723312177217,-10.59037182198383],[32.80134123039693,-10.50074681831958]]],[0,2.7499999999999996,[[33.209037159347794,-10.727503101066915],[33.644929050723036,-10.817128104731166],[33.67312501314741,-10.67999682564808],[33.23723312177217,-10.59037182198383]]],[0,2.925,[[33.644929050723036,-10.817128104731166],[34.08082094209827,-10.906753108395415],[34.10901690452265,-10.76962182931233],[33.67312501314741,-10.67999682564808]]],[0,3.0999999999999996,[[34.08082094209827,-10.906753108395415],[34.51671283347351,-10.996378112059666],[34.54490879589789,-10.85924683297658],[34.10901690452265,-10.76962182931233]]],[0,3.275,[[34.51671283347351,-10.996378112059666],[34.952604724848754,-11.086003115723916],[34.98080068727313,-10.94887183664083],[34.54490879589789,-10.85924683297658]]],[0,3.4499999999999997,[[34.952604724848754,-11.086003115723916],[35.38849661622399,-11.175628119388167],[35.416692578648366,-11.038496840305081],[34.98080068727313,-10.94887183664083]]],[0,3.6249999999999996,[[35.38849661622399,-11.175628119388167],[35.82438850759923,-11.265253123052418],[35.85258447002361,-11.128121843969332],[35.416692578648366,-11.038496840305081]]],[0,3.8,[[35.82438850759923,-11.265253123052418],[36.26028039897447,-11.354878126716667],[36.28847636139885,-11.217746847633581],[35.85258447002361,-11.128121843969332]]],[0,3.9749999999999996,[[36.26028039897447,-11.354878126716667],[36.69617229034971,-11.444503130380918],[36.724368252774084,-11.307371851297832],[36.28847636139885,-11.217746847633581]]],[0,4.15,[[36.69617229034971,-11.444503130380918],[37.13206418172495,-11.534128134045167],[37.160260144149326,-11.396996854962081],[36.724368252774084,-11.307371851297832]]],[0,.825,[[24.925046376194352,2.6139639075458234],[25.313617692510995,2.826694710540484],[25.24638780797357,2.9494959427211294],[24.857816491656926,2.7367651397264687]]],[0,1,[[25.313617692510995,2.826694710540484],[25.702189008827638,3.0394255135351447],[25.634959124290212,3.16222674571579],[25.24638780797357,2.9494959427211294]]],[0,1.1749999999999998,[[25.702189008827638,3.0394255135351447],[26.090760325144277,3.2521563165298053],[26.02353044060685,3.3749575487104506],[25.634959124290212,3.16222674571579]]],[0,1.35,[[26.090760325144277,3.2521563165298053],[26.479331641460917,3.464887119524467],[26.41210175692349,3.587688351705112],[26.02353044060685,3.3749575487104506]]],[0,1.525,[[26.479331641460917,3.464887119524467],[26.86790295777756,3.6776179225191274],[26.800673073240134,3.8004191546997728],[26.41210175692349,3.587688351705112]]],[0,1.6999999999999997,[[26.86790295777756,3.6776179225191274],[27.256474274094202,3.890348725513788],[27.189244389556777,4.013149957694433],[26.800673073240134,3.8004191546997728]]],[0,1.875,[[27.256474274094202,3.890348725513788],[27.64504559041084,4.103079528508449],[27.577815705873416,4.225880760689094],[27.189244389556777,4.013149957694433]]],[0,2.05,[[27.64504559041084,4.103079528508449],[28.033616906727485,4.31581033150311],[27.96638702219006,4.4386115636837555],[27.577815705873416,4.225880760689094]]],[0,2.225,[[28.033616906727485,4.31581033150311],[28.422188223044124,4.528541134497772],[28.354958338506698,4.651342366678417],[27.96638702219006,4.4386115636837555]]],[0,2.5749999999999997,[[30.36504480462733,5.592195149471076],[30.753616120943974,5.804925952465737],[30.68638623640655,5.927727184646383],[30.297814920089905,5.714996381651721]]],[0,2.7499999999999996,[[30.753616120943974,5.804925952465737],[31.142187437260617,6.017656755460399],[31.07495755272319,6.140457987641044],[30.68638623640655,5.927727184646383]]],[0,2.925,[[31.142187437260617,6.017656755460399],[31.530758753577256,6.2303875584550585],[31.46352886903983,6.353188790635704],[31.07495755272319,6.140457987641044]]],[0,3.0999999999999996,[[31.530758753577256,6.2303875584550585],[31.9193300698939,6.44311836144972],[31.852100185356473,6.565919593630365],[31.46352886903983,6.353188790635704]]],[0,3.275,[[31.9193300698939,6.44311836144972],[32.30790138621054,6.655849164444381],[32.24067150167311,6.778650396625026],[31.852100185356473,6.565919593630365]]],[0,3.4499999999999997,[[32.30790138621054,6.655849164444381],[32.69647270252718,6.868579967439041],[32.629242817989756,6.991381199619687],[32.24067150167311,6.778650396625026]]],[0,3.6249999999999996,[[32.69647270252718,6.868579967439041],[33.085044018843824,7.081310770433703],[33.0178141343064,7.204112002614348],[32.629242817989756,6.991381199619687]]],[0,3.8,[[33.085044018843824,7.081310770433703],[33.47361533516047,7.2940415734283635],[33.40638545062304,7.416842805609009],[33.0178141343064,7.204112002614348]]],[0,3.9749999999999996,[[33.47361533516047,7.2940415734283635],[33.8621866514771,7.506772376423025],[33.79495676693968,7.62957360860367],[33.40638545062304,7.416842805609009]]],[0,4.15,[[33.8621866514771,7.506772376423025],[34.250757967793746,7.719503179417686],[34.18352808325632,7.842304411598331],[33.79495676693968,7.62957360860367]]],[0,3.5,[[27.91458714662045,14.926678171945085],[35.924891424192516,21.868941879174212],[35.83320114881402,21.974738350764785],[27.82289687124195,15.03247464353566]]],[0,.825,[[20.267013628787495,8.298781123156523],[20.599516825215016,8.586950560060377],[20.50782654983652,8.69274703165095],[20.175323353409,8.4045775947471]]],[0,1,[[20.599516825215016,8.586950560060375],[20.932020021642536,8.875119996964225],[20.84032974626404,8.9809164685548],[20.50782654983652,8.692747031650951]]],[0,1.1749999999999998,[[20.932020021642536,8.875119996964226],[21.264523218070053,9.163289433868076],[21.172832942691556,9.269085905458649],[20.84032974626404,8.980916468554799]]],[0,1.35,[[21.264523218070053,9.163289433868075],[21.597026414497577,9.451458870771924],[21.50533613911908,9.5572553423625],[21.172832942691556,9.26908590545865]]],[0,1.525,[[21.597026414497577,9.451458870771926],[21.929529610925094,9.739628307675778],[21.837839335546597,9.84542477926635],[21.50533613911908,9.557255342362499]]],[0,1.6999999999999997,[[21.929529610925094,9.739628307675776],[22.262032807352615,10.027797744579626],[22.170342531974118,10.133594216170202],[21.837839335546597,9.845424779266352]]],[0,1.875,[[22.262032807352615,10.027797744579626],[22.594536003780135,10.315967181483476],[22.50284572840164,10.421763653074052],[22.170342531974118,10.133594216170202]]],[0,2.05,[[22.594536003780135,10.315967181483476],[22.927039200207656,10.60413661838733],[22.83534892482916,10.709933089977902],[22.50284572840164,10.421763653074052]]],[0,2.225,[[22.927039200207656,10.60413661838733],[23.259542396635172,10.89230605529118],[23.167852121256676,10.998102526881752],[22.83534892482916,10.709933089977902]]],[0,2.4,[[23.259542396635172,10.892306055291177],[24.92205837877277,12.33315323981043],[24.830368103394274,12.438949711401007],[23.167852121256676,10.998102526881754]]],[0,2.5749999999999997,[[24.92205837877277,12.33315323981043],[25.25456157520029,12.62132267671428],[25.162871299821795,12.727119148304856],[24.830368103394274,12.438949711401007]]],[0,2.7499999999999996,[[25.25456157520029,12.621322676714282],[25.587064771627812,12.909492113618132],[25.495374496249315,13.015288585208708],[25.162871299821795,12.727119148304855]]],[0,2.925,[[25.587064771627812,12.909492113618134],[25.91956796805533,13.197661550521984],[25.827877692676832,13.303458022112556],[25.495374496249315,13.015288585208706]]],[0,3.0999999999999996,[[25.91956796805533,13.197661550521982],[26.25207116448285,13.485830987425832],[26.160380889104353,13.591627459016408],[25.827877692676832,13.303458022112558]]],[0,3.275,[[26.25207116448285,13.485830987425832],[26.58457436091037,13.774000424329685],[26.492884085531873,13.879796895920258],[26.160380889104353,13.591627459016408]]],[0,3.4499999999999997,[[26.58457436091037,13.774000424329683],[26.91707755733789,14.062169861233533],[26.825387281959394,14.16796633282411],[26.492884085531873,13.87979689592026]]],[0,3.6249999999999996,[[26.91707755733789,14.062169861233533],[27.24958075376541,14.350339298137383],[27.157890478386914,14.45613576972796],[26.825387281959394,14.16796633282411]]],[0,3.8,[[27.24958075376541,14.350339298137385],[27.582083950192928,14.638508735041237],[27.49039367481443,14.74430520663181],[27.157890478386914,14.456135769727958]]],[0,3.9749999999999996,[[27.582083950192928,14.638508735041235],[27.91458714662045,14.926678171945085],[27.82289687124195,15.03247464353566],[27.49039367481443,14.744305206631811]]],[0,4.15,[[27.91458714662045,14.926678171945085],[28.24709034304797,15.214847608848935],[28.155400067669472,15.32064408043951],[27.82289687124195,15.03247464353566]]],[0,6.2,-25.394098257396156,-12.211225620757993,.42],[0,6.2,-30.62743159072949,-13.477892287424659,.42],[0,6.2,-35.86076492406282,-14.744558954091326,.42],[0,6.2,-26.394557569532857,-8.465759594922144,.42],[0,6.2,-26.299909492022824,-3.6914912874037697,.42],[0,6.2,-25.293547964039963,1.8715541752799933,.42],[0,6.2,-22.678604075271416,11.429069571115257,.42],[0,6.2,-20.13143558747657,15.223942964511195,.42],[0,6.2,-17.223844177357755,19.23478702858437,.42],[0,6.2,-13.46624593878336,22.598518173787404,.42],[0,6.2,-8.643058906642818,24.47354270067847,.42],[0,6.2,4.7000355508155165,31.70533285932246,.42],[0,6.2,-22.498550734150264,31.200002625472997,.42],[0,6.2,-16.978550734150264,31.220002625472997,.42],[0,6.2,-11.458550734150263,31.240002625472997,.42],[0,6.2,-5.938550734150263,31.260002625472996,.42],[0,6.2,-.41855073415026267,31.280002625472996,.42],[0,6.2,-26.54243228056833,29.43234198799278,.42],[0,6.2,-30.54466565216219,26.09209681584264,.42],[0,6.2,-34.50402397064162,21.730930882401474,.42],[0,6.2,-37.13736717556806,16.031188167936854,.42],[0,6.2,-38.81846029970433,10.679885649906916,.42],[0,6.2,-40.60001813935561,-16.403809351053756,.42],[0,6.2,-40.550018139355615,-11.153809351053754,.42],[0,6.2,-40.50001813935561,-5.903809351053755,.42],[0,6.2,-40.450018139355606,-.6538093510537547,.42],[0,16.52,[[-9.2,23],[5.2,23],[5.2,23.14],[-9.2,23.14]]],[0,17.38,[[2.09,22.619999999999997],[5.19,22.619999999999997],[5.19,22.759999999999998],[2.09,22.759999999999998]]],[0,6.2,-71.40001010720658,-27.202843530043555,.42],[0,6.2,-71.35715296434944,-21.174272101472127,.42],[0,6.2,-71.3142958214923,-15.145700672900697,.42],[0,6.2,-71.27143867863515,-9.117129244329265,.42],[0,6.2,-71.22858153577802,-3.0885578157578406,.42],[0,6.2,-71.14286725006373,8.968585041385024,.42],[0,6.2,-71.10001010720659,14.99715646995645,.42],[0,6.2,-71.05715296434944,21.025727898527872,.42],[0,6.2,-71.0142958214923,27.054299327099304,.42],[0,6.2,-70.97143867863515,33.08287075567073,.42],[0,6.2,-70.92858153577802,39.11144218424216,.42],[0,6.2,-70.88572439292088,45.1400136128136,.42],[0,6.2,-70.84286725006373,51.16858504138502,.42],[0,6.2,-71.2014869785729,56.80000276389115,.42],[0,6.2,-64.4764869785729,56.77500276389115,.42],[0,6.2,-57.75148697857289,56.75000276389115,.42],[0,6.2,-51.0264869785729,56.72500276389115,.42],[0,6.2,-44.69998991670074,57.102840165089,.42],[0,6.2,-44.74284705955788,51.067125879374714,.42],[0,6.2,-44.785704202415026,45.03141159366043,.42],[0,6.2,-44.82856134527216,38.995697307946145,.42],[0,6.2,-44.87141848812931,32.95998302223185,.42],[0,6.2,-44.91427563098645,26.924268736517575,.42],[0,6.2,-44.9571327738436,20.888554450803294,.42],[0,6.2,-44.99998991670074,14.852840165088994,.42],[0,6.2,-45.04284705955788,8.817125879374716,.42],[0,6.2,-45.12856134527217,-3.2543026920538534,.42],[0,6.2,-45.17141848812931,-9.290016977768152,.42],[0,6.2,-45.21427563098645,-15.325731263482416,.42],[0,6.2,-45.257132773843594,-21.361445549196706,.42],[0,6.2,-44.89702610449978,-27.000011055220828,.42],[0,6.2,-51.62202610449978,-26.950011055220827,.42],[0,6.2,-58.347026104499776,-26.900011055220826,.42],[0,6.2,-65.07202610449978,-26.85001105522083,.42],[0,11.500537459839377,41.83031134634964,75.57823523367331,.2],[0,11.500537459839377,36.41018413912998,79.9444488172669,.2],[0,11.500537459839377,64.28093478197968,118.3002908898598,.2],[0,11.500537459839377,61.168328157299975,112.07507764050038,.2],[0,8.710537459839376,58.39528409491351,-30.1387588021965,.42],[0,8.710537459839376,57.29585109469594,-23.042537744318334,.42],[0,8.710537459839376,56.05902413398595,-17.295621222392338,.42],[0,8.710537459839376,62.25902413398595,-16.370621222392337,.42],[0,8.710537459839376,68.45902413398596,-15.445621222392337,.42],[0,8.710537459839376,74.65902413398595,-14.520621222392336,.42],[0,8.710537459839376,80.85902413398595,-13.595621222392339,.42],[0,8.710537459839376,87.05902413398596,-12.670621222392338,.42],[0,8.710537459839376,93.25902413398595,-11.745621222392337,.42],[0,8.710537459839376,99.45902413398595,-10.820621222392337,.42],[0,8.710537459839376,105.20384731921641,-9.555344859815353,.42],[0,8.710537459839376,107.4432074961158,-22.70405226165242,.42],[0,8.710537459839376,101.2557074961158,-23.59155226165242,.42],[0,8.710537459839376,95.0682074961158,-24.47905226165242,.42],[0,8.710537459839376,88.8807074961158,-25.36655226165242,.42],[0,8.710537459839376,82.6932074961158,-26.25405226165242,.42],[0,8.710537459839376,76.5057074961158,-27.14155226165242,.42],[0,8.710537459839376,70.3182074961158,-28.029052261652417,.42],[0,8.710537459839376,64.1307074961158,-28.91655226165242,.42],[0,8.710537459839376,53.095218164430364,5.061665245513957,.42],[0,8.710537459839376,50.55945246705228,18.704442919212163,.42],[0,8.710537459839376,56.79695246705228,19.641942919212163,.42],[0,8.710537459839376,63.03445246705228,20.579442919212163,.42],[0,8.710537459839376,69.27195246705229,21.516942919212163,.42],[0,8.710537459839376,75.50945246705228,22.454442919212163,.42],[0,8.710537459839376,81.74695246705228,23.391942919212163,.42],[0,8.710537459839376,87.9844524670523,24.329442919212163,.42],[0,8.710537459839376,94.22195246705228,25.266942919212163,.42],[0,8.710537459839376,100.00446529049651,26.540398879389887,.42],[0,8.710537459839376,102.54443186441203,12.396121423691369,.42],[0,8.710537459839376,96.30693186441204,11.521121423691369,.42],[0,8.710537459839376,90.06943186441204,10.646121423691369,.42],[0,8.710537459839376,83.83193186441204,9.771121423691369,.42],[0,8.710537459839376,77.59443186441204,8.896121423691369,.42],[0,8.710537459839376,71.35693186441203,8.021121423691369,.42],[0,8.710537459839376,65.11943186441205,7.146121423691369,.42],[0,8.710537459839376,58.88193186441203,6.271121423691369,.42],[0,8.710537459839376,109.29527756305828,10.46128334310981,.42],[0,8.710537459839376,106.96027925759125,22.904568070201396,.42],[0,8.710537459839376,113.11027925759126,23.842068070201396,.42],[0,8.710537459839376,119.26027925759125,24.779568070201396,.42],[0,8.710537459839376,125.41027925759124,25.717068070201396,.42],[0,8.710537459839376,131.56027925759125,26.654568070201396,.42],[0,8.710537459839376,137.71027925759125,27.592068070201396,.42],[0,8.710537459839376,143.86027925759126,28.529568070201396,.42],[0,8.710537459839376,150.01027925759124,29.467068070201396,.42],[0,8.710537459839376,155.70438225316278,30.740952575098923,.42],[0,8.710537459839376,156.70465132093975,24.039177126298426,.42],[0,8.710537459839376,158.04208032795313,17.995784425653643,.42],[0,8.710537459839376,151.89208032795312,17.095784425653644,.42],[0,8.710537459839376,145.74208032795315,16.195784425653642,.42],[0,8.710537459839376,139.59208032795314,15.295784425653643,.42],[0,8.710537459839376,133.44208032795314,14.395784425653643,.42],[0,8.710537459839376,127.29208032795312,13.495784425653643,.42],[0,8.710537459839376,121.14208032795312,12.595784425653642,.42],[0,8.710537459839376,114.99208032795313,11.695784425653642,.42],[0,8.710537459839376,109.49660381224056,-34.54798638527993,.42],[0,8.710537459839376,108.69568138494155,-28.441380535564214,.42],[0,8.710537459839376,107.89615268078359,-23.04465514018465,.42],[0,8.710537459839376,106.94615268078358,-16.244655140184648,.42],[0,8.710537459839376,105.99631142615893,-9.44580356565348,.42],[0,8.710537459839376,105.19631142615893,-3.5958035656534806,.42],[0,8.710537459839376,104.39597979746446,2.2565685424949242,.42],[0,8.710537459839376,103.69597979746446,7.156568542494925,.42],[0,8.710537459839376,102.99553470950349,12.059601120610116,.42],[0,8.710537459839376,101.8955347095035,19.359601120610115,.42],[0,8.710537459839376,100.79612652535235,26.655531755890514,.42],[0,8.710537459839376,100.04612652535235,32.005531755890516,.42],[0,8.710537459839376,98.80100505063389,40.821391770309,.42],[0,8.710537459839376,98.54597979746447,42.60656854249492,.42],[0,8.710537459839376,97.45286548803641,47.403508839726946,.42],[0,8.710537459839376,103.00364455348578,48.546126444163114,.42],[0,8.710537459839376,103.70364455348579,43.396126444163116,.42],[0,8.710537459839376,104.88913075720069,34.77834474882608,.42],[0,8.710537459839376,105.10386330133026,33.244540862186234,.42],[0,8.710537459839376,105.80386330133027,28.244540862186238,.42],[0,8.710537459839376,106.50472243694173,23.23871665689019,.42],[0,8.710537459839376,107.50472243694173,16.78871665689019,.42],[0,8.710537459839376,108.50370104182883,10.3457124714834,.42],[0,8.710537459839376,109.50373815782358,3.0454422101351293,.42],[0,8.710537459839376,110.45373815782358,-3.85455778986487,.42],[0,8.710537459839376,111.40370938880957,-10.754348426677543,.42],[0,8.710537459839376,112.20370938880957,-16.587681760010874,.42],[0,8.710537459839376,113.00370938880958,-22.42101509334421,.42],[0,8.710537459839376,113.8041654242862,-28.257575938285644,.42],[0,8.710537459839376,114.93968080413144,-33.3045741604172,.42],[0,6.790537459839376,[[58.04558200818222,53.68460251613177],[59.88926590345192,53.93042703550106],[59.870762982639185,54.06919894159663],[58.027079087369486,53.82337442222734]]],[0,6.790537459839376,[[59.81062848999777,53.99056152814248],[60.37893248638914,49.728281555207154],[60.51770439248471,49.74678447601989],[59.94940039609334,54.009064448955215]]],[0,6.790537459839376,[[60.43906697903056,49.80691896866131],[58.59538308376086,49.561094449292014],[58.613886004573594,49.422322543196444],[60.45756989984329,49.66814706256574]]],[0,6.790537459839376,[[58.67402049721501,49.5009599566506],[58.10571650082364,53.76323992958592],[57.96694459472807,53.744737008773185],[58.53524859111944,49.48245703583786]]],[0,6.790537459839376,[[61.08724867484889,54.09015807168733],[62.930932570118586,54.33598259105662],[62.91242964930585,54.47475449715219],[61.06874575403615,54.2289299777829]]],[0,6.790537459839376,[[62.85229515666443,54.39611708369804],[63.420599153055804,50.13383711076271],[63.559371059151374,50.15234003157545],[62.99106706276,54.41462000451077]]],[0,6.790537459839376,[[63.48073364569722,50.212474524216866],[61.63704975042752,49.96665000484757],[61.65555267124026,49.827878098752],[63.49923656650996,50.073702618121295]]],[0,6.790537459839376,[[61.715687163881675,49.906515512206155],[61.147383167490304,54.16879548514148],[61.008611261394734,54.150292564328744],[61.576915257786105,49.88801259139342]]],[0,6.790537459839376,[[73.25391534151555,55.71238029390955],[75.09759923678526,55.95820481327884],[75.0790963159725,56.09697671937441],[73.2354124207028,55.85115220000512]]],[0,6.790537459839376,[[75.0189618233311,56.01833930592026],[75.58726581972248,51.75605933298493],[75.72603772581805,51.77456225379767],[75.15773372942667,56.03684222673299]]],[0,6.790537459839376,[[75.64740031236389,51.834696746439086],[73.80371641709418,51.58887222706979],[73.82221933790693,51.45010032097422],[75.66590323317664,51.695924840343515]]],[0,6.790537459839376,[[73.88235383054834,51.528737734428375],[73.31404983415696,55.7910177073637],[73.17527792806139,55.772514786550964],[73.74358192445277,51.51023481361564]]],[0,6.790537459839376,[[91.50391534151555,58.145713627242884],[93.34759923678526,58.39153814661218],[93.3290963159725,58.53031005270775],[91.4854124207028,58.284485533338454]]],[0,6.790537459839376,[[93.2689618233311,58.451672639253594],[93.83726581972248,54.18939266631827],[93.97603772581805,54.207895587131006],[93.40773372942667,58.47017556006633]]],[0,6.790537459839376,[[93.89740031236389,54.26803007977242],[92.05371641709418,54.02220556040313],[92.07221933790693,53.88343365430756],[93.91590323317664,54.12925817367685]]],[0,6.790537459839376,[[92.13235383054834,53.96207106776171],[91.56404983415696,58.22435104069704],[91.42527792806139,58.2058481198843],[91.99358192445277,53.94356814694898]]],[0,6.790537459839376,[[112.79558200818222,60.98460251613177],[114.63926590345193,61.23042703550107],[114.62076298263918,61.36919894159664],[112.77707908736947,61.12337442222734]]],[0,6.790537459839376,[[114.56062848999777,61.29056152814249],[115.12893248638915,57.028281555207165],[115.26770439248472,57.0467844760199],[114.69940039609334,61.309064448955226]]],[0,6.790537459839376,[[115.18906697903056,57.10691896866132],[113.34538308376085,56.86109444929202],[113.3638860045736,56.72232254319645],[115.2075698998433,56.96814706256575]]],[0,6.790537459839376,[[113.42402049721501,56.8009599566506],[112.85571650082363,61.063239929585926],[112.71694459472806,61.04473700877319],[113.28524859111944,56.782457035837865]]],[0,6.790537459839376,[[121.92058200818221,62.20126918279844],[123.76426590345191,62.447093702167734],[123.74576298263916,62.585865608263305],[121.90207908736946,62.34004108889401]]],[0,6.790537459839376,[[123.68562848999775,62.50722819480915],[124.25393248638913,58.24494822187383],[124.3927043924847,58.26345114268656],[123.82440039609332,62.52573111562189]]],[0,6.790537459839376,[[124.31406697903054,58.32358563532798],[122.47038308376084,58.07776111595869],[122.48888600457359,57.93898920986312],[124.33256989984329,58.18481372923241]]],[0,6.790537459839376,[[122.549020497215,58.01762662331727],[121.98071650082362,62.279906596252594],[121.84194459472805,62.26140367543986],[122.41024859111943,57.999123702504534]]],[0,6.790537459839376,[[124.96224867484888,62.606824738354],[126.8059325701186,62.85264925772329],[126.78742964930585,62.99142116381886],[124.94374575403613,62.74559664444957]]],[0,6.790537459839376,[[126.72729515666444,62.91278375036471],[127.29559915305582,58.650503777429385],[127.43437105915139,58.66900669824212],[126.86606706276001,62.931286671177446]]],[0,6.790537459839376,[[127.35573364569723,58.72914119088354],[125.51204975042751,58.483316671514245],[125.53055267124026,58.344544765418675],[127.37423656650998,58.59036928478797]]],[0,6.790537459839376,[[125.59068716388167,58.42318217887283],[125.02238316749029,62.68546215180815],[124.88361126139472,62.66695923099542],[125.4519152577861,58.40467925806009]]],[0,6.790537459839376,[[143.2122486748489,65.04015807168734],[145.05593257011859,65.28598259105664],[145.03742964930584,65.42475449715221],[143.19374575403614,65.17892997778291]]],[0,6.790537459839376,[[144.97729515666444,65.34611708369805],[145.5455991530558,61.08383711076272],[145.68437105915135,61.10234003157546],[145.11606706275998,65.3646200045108]]],[0,6.790537459839376,[[145.6057336456972,61.162474524216876],[143.7620497504275,60.91665000484758],[143.78055267124026,60.77787809875201],[145.62423656650995,61.023702618121305]]],[0,6.790537459839376,[[143.84068716388165,60.856515512206165],[143.2723831674903,65.1187954851415],[143.13361126139475,65.10029256432875],[143.7019152577861,60.83801259139343]]],[0,8.710537459839376,50.19637283527205,41.55374546918943,.42],[0,8.710537459839376,48.25286548803641,52.903508839726946,.42],[0,8.710537459839376,54.33619882136975,53.714619950838056,.42],[0,8.710537459839376,60.41953215470308,54.525731061949166,.42],[0,8.710537459839376,66.5028654880364,55.33684217306028,.42],[0,8.710537459839376,72.58619882136973,56.14795328417139,.42],[0,8.710537459839376,78.66953215470308,56.9590643952825,.42],[0,8.710537459839376,84.75286548803639,57.77017550639361,.42],[0,8.710537459839376,90.83619882136973,58.58128661750473,.42],[0,8.710537459839376,96.91953215470308,59.39239772861584,.42],[0,8.710537459839376,103.00286548803639,60.20350883972695,.42],[0,8.710537459839376,109.08619882136973,61.01461995083806,.42],[0,8.710537459839376,115.16953215470306,61.82573106194918,.42],[0,8.710537459839376,121.25286548803639,62.63684217306028,.42],[0,8.710537459839376,127.33619882136973,63.4479532841714,.42],[0,8.710537459839376,133.4195321547031,64.25906439528251,.42],[0,8.710537459839376,139.5028654880364,65.07017550639361,.42],[0,8.710537459839376,145.58619882136975,65.88128661750473,.42],[0,8.710537459839376,151.66953215470306,66.69239772861583,.42],[0,8.710537459839376,157.30356726974102,67.84669812030131,.42],[0,8.710537459839376,159.2475062600172,56.39654054932959,.42],[0,8.710537459839376,153.03639514890608,55.57431832710737,.42],[0,8.710537459839376,146.82528403779497,54.75209610488515,.42],[0,8.710537459839376,140.61417292668386,53.929873882662925,.42],[0,8.710537459839376,134.40306181557276,53.1076516604407,.42],[0,8.710537459839376,128.19195070446165,52.285429438218486,.42],[0,8.710537459839376,121.98083959335052,51.46320721599626,.42],[0,8.710537459839376,115.76972848223942,50.64098499377404,.42],[0,8.710537459839376,109.5586173711283,49.81876277155182,.42],[0,8.710537459839376,103.3471345119636,48.99649116027305,.42],[0,8.710537459839376,97.34751651238878,48.19654190639598,.42],[0,8.710537459839376,91.39751651238878,47.40904190639598,.42],[0,8.710537459839376,85.44751651238877,46.621541906395976,.42],[0,8.710537459839376,79.49751651238878,45.83404190639598,.42],[0,8.710537459839376,73.54751651238877,45.04654190639598,.42],[0,8.710537459839376,67.59751651238878,44.25904190639598,.42],[0,8.710537459839376,61.64751651238877,43.471541906395984,.42],[0,8.710537459839376,55.69751651238876,42.68404190639598,.42],[0,8.710537459839376,57.033763938068304,-22.723028901807503,.42],[0,8.710537459839376,50.828322813472155,-20.521142169748874,.42],[0,8.710537459839376,44.873338242481225,-18.94359163172355,.42],[0,8.710537459839376,45.89510518613163,-16.262385029389204,.42],[0,8.710537459839376,45.696010610620846,-14.686246303408268,.42],[0,8.710537459839376,50.90665081900987,-16.088954920792208,.42],[0,8.710537459839376,55.60414890530406,-16.957462255681666,.42],[0,7.28,[[-42.21135926015165,-110.08685149817255],[-37.723885751654805,-112.12829253590522],[-37.66591379520804,-112.00085921112031],[-42.15338730370489,-109.95941817338765]]],[0,7.28,[[-41.59437200939675,-108.73059682724754],[-37.1068985008999,-110.7720378649802],[-37.04892654445314,-110.6446045401953],[-41.536400052949986,-108.60316350246264]]],[0,7.28,[[-42.11865661953582,-110.05212081400349],[-41.50166936878092,-108.69586614307848],[-41.62910269356582,-108.6378941866317],[-42.24608994432072,-109.99414885755671]]],[0,7.28,[[-37.63118311103897,-112.09356185173615],[-37.01419586028407,-110.73730718081114],[-37.14162918506897,-110.67933522436437],[-37.758616435823875,-112.03558989528938]]],[0,3.9,[[-43.480581011122226,-109.03705335240205],[-38.601705147928904,-111.25655111350693],[-38.54373319148214,-111.12911778872203],[-43.42260905467546,-108.90962002761715]]],[0,3.9,[[-41.79525342013401,-105.33238455329817],[-36.91637755694068,-107.55188231440304],[-36.85840560049392,-107.42444898961814],[-41.737281463687246,-105.20495122851327]]],[0,3.9,[[-43.38787837050639,-109.00232266823299],[-41.70255077951818,-105.2976538691291],[-41.82998410430308,-105.23968191268233],[-43.515311695291295,-108.94435071178621]]],[0,3.9,[[-38.50900250731307,-111.22182042933787],[-36.82367491632485,-107.51715163023398],[-36.95110824110975,-107.4591796737872],[-38.63643583209797,-111.16384847289109]]],[0,2.48,-46.97989011167769,-109.65336156974931,.078],[0,2.48,-44.35840457324545,-110.84592753093999,.078],[0,2.48,-46.110310764976155,-107.74186169797579,.078],[0,2.48,-43.488825226543916,-108.93442765916647,.078],[0,2.48,-45.24073141827461,-105.83036182620229,.078],[0,2.48,-42.619245879842374,-107.02292778739297,.078],[0,2.48,-44.37115207157307,-103.91886195442879,.078],[0,2.48,-41.74966653314083,-105.11142791561947,.078],[0,1.1,[[-46.91617344928524,-109.6823475479727],[-44.30743540918062,-103.94784793265218],[-44.43486873396552,-103.8898759762054],[-47.04360677407014,-109.62437559152592]]],[0,1.1,[[-44.294687910853,-110.87491350916338],[-41.68594987074838,-105.14041389384286],[-41.813383195533284,-105.08244193739608],[-44.4221212356379,-110.8169415527166]]],[2.48,3.63,[[-47.00887608990107,-109.71707823214176],[-44.38739055146883,-110.90964419333244],[-44.32941859502207,-110.78221086854754],[-46.95090413345431,-109.58964490735686]]],[2.48,3.63,[[-44.40013804979645,-103.98257861682124],[-41.778652511364214,-105.17514457801192],[-41.72068055491745,-105.04771125322702],[-44.34216609334969,-103.85514529203634]]],[0,.94,-43.94602716819618,-104.77142797329701,.08],[0,.94,-42.67169392034718,-105.3511475377647,.08],[0,1.06,[[-51.5602120655098,-105.449357430926],[-48.356174185203734,-106.90693805015906],[-48.29820222875697,-106.77950472537415],[-51.50224010906304,-105.3219241061411]]],[0,.76,[[-50.67460505290133,-108.81978121894112],[-51.93032528685236,-109.59982397036309],[-51.856451407073216,-109.71874684405178],[-50.600731173122185,-108.9387040926298]]],[0,.76,[[-49.4283225447652,-108.03580724239424],[-50.67494039837445,-108.81999084784813],[-50.60039582764906,-108.93849446372279],[-49.35377797403981,-108.1543108582689]]],[0,.76,[[-44.16885338284258,-112.05968030884691],[-44.21638155552878,-113.20258934844766],[-44.07650245213372,-113.20840625771253],[-44.02897427944752,-112.06549721811177]]],[0,.76,[[-44.094755365788224,-110.90527173380862],[-44.16877000722181,-112.0581038260291],[-44.029057655068286,-112.06707370092958],[-43.9550430136347,-110.9142416087091]]],[0,1.27,[[-42.48465562625785,-110.68760860072994],[-37.842441651950764,-112.79944415700511],[-37.784469695504,-112.67201083222021],[-42.426683669811084,-110.56017527594504]]],[0,1.27,[[-43.59290688404925,-109.63413617602971],[-42.182037931073566,-110.27596855097609],[-42.1240659746268,-110.14853522619119],[-43.534934927602485,-109.50670285124481]]],[0,1.27,[[-55.35527145896422,-104.34911918392974],[-51.96918597182258,-105.88951688380104],[-51.91121401537582,-105.76208355901613],[-55.297299502517454,-104.22168585914484]]],[0,8.4,-2,-30,.235],[0,.6,-2,-30,1.67],[0,8,6,-32,.235],[0,.6,6,-32,1.67],[0,8.6,15,-28,.235],[0,.6,15,-28,1.67],[0,8,24,-22.5,.235],[0,.6,24,-22.5,1.67],[0,7.862342599653521,18,20,.235],[0,.6623425996535207,18,20,1.67],[0,7.3,5,18,.235],[0,.6,5,18,1.67],[0,7.5,-31,-18,.235],[0,.6,-31,-18,1.67],[0,6.3,1,-31,.22679999999999997],[0,6.2,10,-32.8,.22319999999999998],[0,6.594225124992281,22,22,.21599999999999997],[0,5.8,-3,14.5,.20879999999999999],[0,6.6,-10,-11,.23759999999999998],[0,6.4,-24,-6,.2304],[0,6.6,-15,-21,.23759999999999998],[0,12.389296811090528,39,31,.22679999999999997],[0,12.470537459839377,51,36,.2592],[0,6,-33,-20,.21599999999999997],[0,13.134081592360946,28,62,.252],[0,15.270537459839376,41,85,.252],[0,4.7,5,-25,.155],[0,4.7,16,-21,.155],[0,4.7,20,6,.155],[0,4.7,14,10,.155],[0,4.7,-10,-17,.155],[0,5.9867771322030245,32,26,.155],[0,12.170537459839377,37,48,.155],[0,4.7,-31,-27,.155],[0,6.235274821360286,10.8,33,.155],[0,10.604791984170156,25,61,.155],[0,1.1,[[6.501051337558875,-25.913848361416402],[8.880799882474367,-26.224970303703667],[8.898948662441125,-26.086151638583598],[6.519200117525633,-25.775029696296333]]],[0,1.1,[[17.087062490142657,-24.781949552781683],[18.99766360666039,-23.329502179015186],[18.912937509857343,-23.218050447218317],[17.00233639333961,-24.670497820984814]]],[0,1.1,[[20.06435160007024,9.44138056655007],[18.007818591984766,10.678583858921584],[17.93564839992976,10.55861943344993],[19.992181408015234,9.321416141078416]]],[0,1.1,[[12.090940772944235,11.495274104163622],[9.975143502836348,12.628147403259339],[9.909059227055765,12.504725895836378],[12.024856497163652,11.371852596740661]]],[0,1.1,[[-12.094938656856966,-1.8017151209189881],[-12.045031070129545,-4.201196154973445],[-11.905061343143034,-4.198284879081012],[-11.954968929870455,-1.798803845026555]]],[0,7.112798537825524,[[33.845290708936474,35.19204237980812],[34.01505999293896,32.7980544119584],[34.154709291063526,32.80795762019188],[33.98494000706104,35.2019455880416]]],[0,6.370624862034569,[[24.845290708936474,57.19204237980812],[25.01505999293896,54.7980544119584],[25.154709291063526,54.80795762019188],[24.98494000706104,57.2019455880416]]],[0,8.74888336493168,-20.3,-33.6,.235],[0,4.7,-19.1,-30.400000000000002,.155],[0,8.943697408679872,-9.7,-38.4,.235],[0,4.7,-8.5,-35.199999999999996,.155],[0,8.643420541076921,-24.8,-43.6,.235],[0,8.105089249880985,-14.2,-48.4,.235],[0,7.92322396535892,-29.3,-53.6,.235],[0,4.7,-28.1,-50.4,.155],[0,8.201741730421782,-18.7,-58.4,.235],[0,4.7,-17.5,-55.199999999999996,.155],[0,8.253100468660705,-33.8,-63.6,.235],[0,8.525230270205066,-23.2,-68.4,.235],[0,8.820723130949773,-38.3,-73.6,.235],[0,4.7,-37.099999999999994,-70.39999999999999,.155],[0,8.35346547132358,-27.7,-78.4,.235],[0,4.7,-26.5,-75.2,.155],[0,8.826032526395283,-42.8,-83.6,.235],[0,8.622345339739695,-32.2,-88.4,.235],[0,8.534944609110243,-47.3,-93.6,.235],[0,4.7,-46.099999999999994,-90.39999999999999,.155],[0,8.9003860225901,-36.7,-98.4,.235],[0,4.7,-35.5,-95.2,.155],[0,10.663811260869966,55,-8.200000000000001,.19415785683710127],[0,9.970537459839377,58,-8.200000000000001,.155],[0,12.513964193885457,55,27.088,.26076336242565884],[0,9.970537459839377,58,27.088,.155],[0,13.511224470454799,55,63.78,.22708293927870687],[0,11.820192632253171,58,63.78,.155],[0,10.286968180037345,65,-6.700000000000001,.18059150592712686],[0,11.352203229571003,65,28.528,.21893996771033852],[0,13.42175917611851,65,65.18,.22341529213087633],[0,11.803778871882947,75,-5.200000000000001,.23519669083356853],[0,12.28374014716899,75,29.968,.25247529674386604],[0,12.651168278817906,75,66.58,.19522712327633052],[0,11.510525535804462,85,-3.700000000000001,.22463957073474303],[0,9.970537459839377,88,-3.700000000000001,.155],[0,11.562134827010574,85,31.408,.22649750521816311],[0,9.970537459839377,88,31.408,.155],[0,12.501308356321914,85,67.98,.18938526951475068],[0,11.857434011563516,88,67.98,.155],[0,10.355086343677955,95,-2.200000000000001,.18304375981818882],[0,12.011045208306292,95,32.848,.24265827894480896],[0,13.409554213917058,95,69.38,.22163522383645176],[0,12.715381977114136,115,.7999999999999989,.26801440262189136],[0,9.970537459839377,118,.7999999999999989,.155],[0,12.577229438012708,115,35.728,.2630409112142399],[0,9.970537459839377,118,35.728,.155],[0,13.92133660391206,115,72.18,.23916559677282345],[0,11.89467539087386,118,72.18,.155],[0,11.250445203006509,125,2.299999999999999,.21527667875401674],[0,12.061587069801295,125,37.168,.24447778595862907],[0,14.417744859286728,125,73.58,.2565893974145874],[0,11.852980922826806,135,3.799999999999999,.23696796466754746],[0,10.615053907398377,135,38.608000000000004,.19240259211212396],[0,12.70830280059186,135,74.98,.19460258674984796],[0,11.006148495747016,145,5.299999999999999,.20648199729267505],[0,9.970537459839377,148,5.299999999999999,.155],[0,10.833917085466215,145,40.048,.2002816665225662],[0,9.970537459839377,148,40.048,.155],[0,14.213813764999122,145,76.38,.24835408491678532],[0,11.931916770184202,148,76.38,.155],[0,11.24523563745242,155,6.799999999999999,.22967856224728747],[0,11.873339011835174,155,41.488,.23770085587184875],[0,14.293310881500247,155,77.78,.2507690845591016],[0,9.434785184304381,22,30,.2541889223724604],[0,11.133254294078505,24.4,36,.28594101429618896],[0,10.382741482901594,26.8,42,.23179731550142169],[0,11.735919369050507,29.2,48,.2539369452472776],[0,12.494781051087909,31.6,54,.25162711523920295],[0,14.403791415753672,34,60,.28455771911032496],[0,2.73,9.5,-12.8,.26],[0,5.808189230988445,24,28,.26],[0,8.870537459839376,30,76,1.5],[0,8.437801579239302,36,71,1.7],[0,8.870537459839376,63,113,1.24],[0,9.729264430474695,68,124,1.5],[0,5.870537459839376,61,1.2,1.24],[0,5.870537459839376,92,6,1.24],[0,5.870537459839376,126,11,1.4],[0,.6,-21,-31,1.8],[0,.6,20,-28,1.73],[0,12.970537459839377,31,78,.155],[0,12.832285601070154,37,72,.155],[0,13.638436214777958,67,124,.155],[0,12.970537459839377,61,111,.155],[0,9.970537459839377,89,6.5,.155],[0,9.970537459839377,124,10,.155],[0,9.511690855491906,-182.62723955046386,-83,.3424208707977086],[0,14.011549031361938,-166,118.98307478800416,.5044157651290297],[0,7.114316635299474,-178.4076321562752,-76.6,.25611539887078105],[0,13.751841491088271,-159.7,119.8998984284699,.4950662936791777],[0,7.891775235999376,-180.0845704106614,-70.2,.2841039084959775],[0,8.1952761169523,-153.4,117.26958480849862,.2950299402102828],[0,10.980266608763486,-179.44462963100523,-63.8,.39528959791548546],[0,13.819025760516524,-147.1,116.96865980699658,.49748492737859484],[0,10.17810007976368,-181.9706741971895,-57.4,.3664116028714925],[0,7.233075773343444,-140.8,117.95568055287004,.26039072784036393],[0,10.820694350171834,-182.15435755159706,-51,.389544996606186],[0,11.680224006995559,-134.5,116.52123542502522,.4204880642518401],[0,10.655577496159822,-178.8086221991107,-44.599999999999994,.38360078986175355],[0,7.536080813035369,-128.2,118.5379440523684,.27129890926927325],[0,10.717386968899518,-180.3801997071132,-38.199999999999996,.38582593088038264],[0,10.809069043025374,-121.9,119.71045731380582,.38912648554891344],[0,8.202869594562799,-180.26211070548743,-31.799999999999997,.29530330540426075],[0,7.640424048528075,-115.6,117.82545733824372,.27505526574701067],[0,7.345881574321538,-182.10616488661617,-25.4,.26445173667557537],[0,8.804193681105971,-109.30000000000001,117.00165750458837,.31695097251981497],[0,12.292388484347612,-180.13546100538224,-19,.442525985436514],[0,8.207238292321563,-103,119.939802441746,.2954605785235762],[0,7.975465275812894,-179.45688687916845,-12.599999999999994,.28711674992926417],[0,13.38923073373735,-96.7,116.17266802862287,.48201230641454457],[0,12.99029627488926,-181.37361938785762,-6.199999999999989,.46765066589601334],[0,12.022656356915832,-90.4,118.31506139412522,.4328156288489699],[0,12.469175182748586,-178.69762447383255,.20000000000000284,.44889030657894907],[0,10.412813013419509,-84.10000000000001,118.31382091715932,.3748612684831023],[0,10.956505075562745,-181.06215714197606,6.6000000000000085,.3944341827202588],[0,7.997811054810882,-77.8,119.6978162266314,.2879211979731917],[0,7.283798404503614,-180.23426145967096,13,.26221674256213007],[0,11.84857333265245,-71.5,117.82794820144773,.42654863997548814],[0,11.444676995743066,-180.42727055680007,19.400000000000006,.4120083718467503],[0,11.168835198506713,-65.2,116.14714897051454,.4020780671462416],[0,7.469872050452977,-178.6133066257462,25.80000000000001,.2689153938163072],[0,7.7951445039361715,-58.900000000000006,118.43038191273808,.28062520214170217],[0,12.302224144805223,-179.83578092139214,32.2,.442880069212988],[0,14.696861600503325,-52.60000000000001,117.03464165702462,.5290870176181197],[0,8.671683229971677,-182.52189376112074,38.60000000000001,.31218059627898037],[0,14.476159339770675,-46.3,117.1489540822804,.5211417362317442],[0,9.970308632124215,-178.79513452481478,45,.3589311107564717],[0,13.86802307330072,-40,117.04437631741166,.49924883063882586],[0,11.127269052434713,-179.7877816548571,51.400000000000006,.40058168588764964],[0,10.24025065265596,-33.70000000000002,116.32399674132466,.3686490234956145],[0,11.483842567075044,-180.9534026561305,57.80000000000001,.41341833241470155],[0,14.093452429398894,-27.400000000000006,116.17293498292565,.5073642874583602],[0,7.668416627217084,-182.37935409601778,64.20000000000002,.27606299857981503],[0,7.561051255092025,-21.099999999999994,119.60834192112088,.27219784518331286],[0,10.471488059032708,-179.09928160440177,70.60000000000002,.37697357012517746],[0,14.90928248129785,-14.800000000000011,119.7293996848166,.5367341693267226],[0,7.720663063693792,-181.40561987366527,77,.27794387029297646],[0,13.037193959578872,-8.5,119.96732165291905,.46933898254483936],[0,11.155657217372209,-180.1620926586911,83.4,.4016036598253995],[0,9.976646041497588,-2.200000000000017,118.3353524543345,.35915925749391314],[0,7.303295471239835,-182.11621277686208,89.80000000000001,.262918636964634],[0,11.3923115786165,4.099999999999994,119.67876796796918,.410123216830194],[0,10.352512151468545,-180.21178210806102,96.20000000000002,.3726904374528676],[0,18.49664054166445,10.400000000000006,119.92487532272935,.39894033320993183],[0,7.029350959230214,-178.9013915946707,102.60000000000002,.2530566345322877],[0,21.745574384544284,16.69999999999999,118.33301289752126,.4851013292893767],[0,9.471964970696718,-179.458921241574,109,.3409907389450818],[0,16.40604239663878,23,117.74455032125115,.29287817772477864],[0,12.10561663703993,-180.29204011615366,115.4,.4358021989334374],[0,16.529540270183475,29.299999999999983,116.83288847282529,.29732410117238756],[0,13.031713081290945,48.44650786463171,-104.63037479668856,.469141670926474],[0,14.564013127237558,-122.49596973694861,-118.40756437159143,.524304472580552],[0,13.998730081832036,52.278705523349345,-81.48620416410267,.5039542829459532],[0,8.957319878507406,50.897900611162186,-101.44781462033279,.3224635156262666],[0,7.064661665121093,78.0488645164296,-102.72155633894727,.2543278199443593],[0,20.599271505687625,168.94685883633792,142.7702095976565,.443834425650537],[0,10.073211936978623,-176.13203792553395,2.645758823491633,.3626356297312304],[0,10.608074817806482,167.73822084628046,-63.325988709693775,.3818906934410333],[0,17.18793695506743,106.84829670656472,144.79550091084093,.31085013572406023],[0,10.381419660989195,55.28398225456476,-60.14575241249986,.373731107795611],[0,15.305105501648566,107.53807848412544,138.45586937386543,.2367461242703721],[0,6.929970413446426,-17.82210365869105,-121.9814138149377,.24947893488407133],[0,14.750818656524643,207.93322671297938,-91.44485974684358,.5310294716348871],[0,14.007987636141479,-16.64543185941875,-116.60120376269333,.5042875549010932],[0,10.377496354049072,42.42458832357079,-98.72162248007953,.37358986874576655],[0,10.95849956665188,56.76375983096659,-103.33992896485142,.39450598439946766],[0,13.80420337175019,37.058218753896654,-110.22600149968639,.49695132138300685],[0,10.802221679295645,217.53284746594727,52.983711186097935,.2718660261891782],[0,13.219566526589915,74.50529399234802,-75.72175465058535,.4759043949572369],[0,12.53141260938719,-143.69323042035103,145.1898947439622,.4511308539379388],[0,10.282446966220387,222.72178706806153,55.5876582977362,.33446737319324166],[0,13.921581408474594,-33.119545347988605,116.3689692679327,.5011769307050854],[0,11.221802313113585,18.46963932644576,-115.28508849209175,.40398488327208903],[0,7.585059736389667,211.81931330263615,-60.207273598061875,.27306215051002797],[0,11.044165024766698,-55.598537725396454,129.92269112961367,.3975899408916011],[0,10.936144930310547,-65.15876314602792,74.74395640310831,.3937012174911797],[0,6.3258895666804165,-135.34270026441664,-107.21301389858127,.22773202440049498],[0,12.299759319517761,76.70839237421751,-72.6642962929327,.4427913355026394],[0,12.352710557403043,124.19664914812893,-99.04330731602386,.4446975800665095],[0,14.843443755526096,164.57565297186375,-100.92000254546292,.5343639751989394],[0,9.261273356654716,223.22538372222334,19.76567581295967,.30559673060383646],[0,10.688954278361052,-177.00520201399922,135.65444568521343,.3848023540209978],[0,7.370556350564584,-85.06450895871967,106.10180749557912,.265340028620325],[0,13.045735584106296,34.25273795798421,-79.83668864355423,.46964648102782663],[0,11.910664082353115,220.49342217389494,23.789374008774757,.3581636150619015],[0,18.18861961094983,87.25004360824823,148.85994287091307,.35092790015973147],[0,12.281495908973739,-173.6324043897912,-63.30558169167489,.44213385272305455],[0,7.939836117904633,-80.63690323010087,-113.69708526530303,.2858341002445668],[0,12.049441901268438,-14.946502790786326,104.84377181855962,.4337799084456637],[0,14.491592537656247,82.83171696960926,149.46085511590354,.21843417403288184],[0,9.10497766197659,224.57621969562024,-95.75200670165941,.3277791958311572],[0,10.872607556171715,-35.44255212508142,103.0673417460639,.3914138720221817],[0,14.234277033945546,137.898719468154,-83.10063323006034,.5124339732220397],[0,8.317306305281818,-55.75632495991886,101.14295135368593,.29942302699014545],[0,9.517831173095374,220.0036592623219,58.63105705706403,.2643468045266345],[0,10.910826397296468,222.65216938965023,103.29965109587647,.3228855946585536],[0,6.926498627057299,3.315455340780318,-94.19137768447399,.24935395057406273],[0,15.97969441194859,85.34645805694163,153.2761810917873,.2758106040693819],[0,11.382345971418545,-168.45736559759825,146.52607390191406,.40976445497106756],[0,8.838364088907838,67.50691970996559,-98.96786614670418,.31818110720068216],[0,22.463252138557312,151.19200433138758,148.98176169022918,.5049361526956782],[0,10.402419132180512,86.2098307851702,-77.05852292361669,.3744870887584984],[0,13.918609082931653,-43.33555232454091,91.6694543347694,.5010699269855394],[0,8.543566117063165,-58.00769874639809,126.5728951303754,.3075683802142739],[0,22.711602310499416,19.31616225745529,103.8134152512066,.5198783346237614],[0,13.103006454650313,191.44045148044825,-111.68686403078027,.4717082323674112],[0,21.101960607945394,9.608398017473519,83.86937227565795,.5333682450084015],[0,13.628174069803208,-175.10819846764207,97.43904974660836,.49061426651291545],[0,6.445802137954161,-75.41910416912287,146.59960459452122,.23204887696634977],[0,12.534820608680727,210.24929018691182,33.809781366726384,.22010266136191783],[0,8.949339407728985,107.04543835576624,-70.22173525998369,.3221762186782434],[0,23.183985676232965,19.617622015997767,117.43175078765489,.5368841357901692],[0,8.675997787853703,-140.97389098163694,139.88439792767167,.3123359203627333],[0,6.4019154966808856,68.92363028973341,-97.43155527976342,.23046895788051186],[0,14.883042840136456,17.219626153819263,114.56588343018666,.23805019369069486],[0,15.092871190130952,12.947866093367338,78.2956661877688,.2456040142904967],[0,12.562984780641273,-169.64299544785172,-117.68197200493887,.4522674521030858],[0,6.611756237223744,40.92752289585769,-120.47125931247137,.23802322454005478],[0,6.524439439410344,-18.60263412166387,-85.62901468714699,.23487981981877235],[0,10.953836265485734,-143.94540697708726,146.47161778411828,.3943381055574864],[0,20.277350859516165,210.45146339107305,27.00410585384816,.5020019039763137],[0,6.048517452087253,164.9123181886971,-72.93494284735061,.2177466282751411],[0,13.471018630312756,-58.04072588030249,105.06381658604369,.4849566706912592],[0,17.11125466311545,7.509181948378682,82.72132308338769,.4974647663198411],[0,13.265511312754825,-59.34768664930016,155.23932520998642,.47755840725917365],[0,8.02583207655698,-176.3247184213251,41.09094899264164,.28892995475605127],[0,11.13516015582718,-143.96553178597242,-114.71783822169527,.40086576560977843],[0,15.23906500630229,198.8772567678243,21.163324929075316,.2679615754298866],[0,10.91443013283424,74.67833034414798,-95.94442357774824,.39291948478203265],[0,17.590125679410562,160.86260978877544,140.90367550845258,.32144787961430843],[0,13.619325678097084,-108.53279443923384,120.28870338341221,.490295724411495],[0,11.107729072216898,-99.90145891159773,138.4674273233395,.3998782465998083],[0,8.070244170958176,-107.31220849324018,106.05405042180791,.29052879015449434],[0,10.258821435738355,-7.72850039601326,97.39155770163052,.36931757168658075],[0,9.660220174351707,197.72210154216737,-83.77310125855729,.3477679262766614],[0,6.337650129105896,163.49946515634656,-104.81661830679514,.22815540464781223],[0,11.915946451714262,-101.74192977603525,154.1525660827756,.4289740722617134]],terrain:[[[[5.2,24],[6.5,23.5],[11,39.5]],[0,0,2.557746265717415]],[[[5.2,24],[11,39.5],[5.2,40]],[0,2.5577462657174146,0]],[[[6.5,23.5],[7.254495945363587,22.611310617091227],[14.818363829788819,39.25181996282673]],[0,-13877787807814457e-33,2.557746265717414]],[[[6.5,23.5],[14.818363829788819,39.25181996282673],[11,39.5]],[0,2.557746265717415,2.5577462657174146]],[[[7.254495945363587,22.611310617091227],[11.169071798452787,20.831957956596135],[18.7,37.4]],[0,27755575615628914e-33,2.557746265717414]],[[[7.254495945363587,22.611310617091227],[18.7,37.4],[14.818363829788819,39.25181996282673]],[0,2.557746265717414,2.5577462657174146]],[[[11.169071798452787,20.831957956596135],[15.083647651541987,19.052605296101042],[22.58163617021118,35.54818003717327]],[0,0,2.557746265717415]],[[[11.169071798452787,20.831957956596135],[22.58163617021118,35.54818003717327],[18.7,37.4]],[0,2.5577462657174155,2.5577462657174155]],[[[30.324740696263355,31.76441411428429],[15.083647651541987,19.052605296101042],[35.5,25]],[5.270537459839376,0,0]],[[[30.324740696263355,31.76441411428429],[35.5,25],[37.73043317305718,33.92173269222873]],[5.270537459839376,8881784197001252e-31,5.270537459839379]],[[[36.87901686488907,37.23099747235917],[30.324740696263355,31.76441411428429],[37.73043317305718,33.92173269222873]],[7.53707818415039,5.270537459839376,5.270537459839379]],[[[36.87901686488907,37.23099747235917],[37.73043317305718,33.92173269222873],[38.34775385542992,36.39101542171971]],[7.53707818415039,5.270537459839378,6.7292728393529195]],[[[36.87901686488907,37.23099747235917],[38.34775385542992,36.39101542171971],[39,39]],[7.53707818415039,6.7292728393529195,6.370537459839376]],[[[15.083647651541987,19.052605296101042],[30.324740696263348,31.764414114284286],[30.37810400981462,37.187320429436454]],[0,5.270537459839375,5.270537459839373]],[[[15.083647651541987,19.052605296101042],[30.37810400981462,37.187320429436454],[22.58163617021118,35.54818003717327]],[0,5.270537459839376,2.5577462657174155]],[[[30.324740696263348,31.764414114284286],[36.87901686488906,37.23099747235917],[36.88407235455039,38.555144388187564]],[5.270537459839376,7.537078184150392,7.534297664836662]],[[[30.324740696263348,31.764414114284286],[36.88407235455039,38.555144388187564],[30.37810400981462,37.187320429436454]],[5.270537459839376,7.53429766483666,5.2705374598393755]],[[[36.87901686488906,37.23099747235917],[39,39],[36.88407235455039,38.555144388187564]],[7.537078184150394,6.370537459839376,7.534297664836662]],[[[37.73043317305718,33.92173269222872],[35.5,25],[39.64223303567762,25]],[5.270537459839374,0,5.270537459839374]],[[[38.34775385542993,36.39101542171971],[37.73043317305718,33.92173269222872],[39.64223303567762,25]],[6.729272839352921,5.270537459839374,5.270537459839373]],[[[38.34775385542993,36.39101542171971],[39.64223303567762,25],[40.05200903055412,25]],[6.729272839352921,5.270537459839372,5.791932493034607]],[[[41,25],[42,25],[41,29.666666666666664]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[38.34775385542993,36.39101542171971],[40.05200903055412,25],[41,25]],[6.729272839352916,5.7919324930346106,5.2705374598393755]],[[[38.34775385542993,36.39101542171971],[41,25],[41,29.666666666666664]],[6.729272839352916,5.270537459839376,5.270537459839376]],[[[38.34775385542993,36.39101542171971],[41,29.666666666666664],[39,39]],[6.729272839352916,5.270537459839376,6.370537459839376]],[[[41,29.666666666666668],[42,25],[160,53]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[41,29.666666666666668],[160,53],[41,39.231404958677686]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[41,29.666666666666668],[41,39.231404958677686],[39,39]],[5.270537459839376,5.270537459839376,6.370537459839376]],[[[167.45454545454544,49.47893569844789],[167.45454545454544,25],[206,25]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[167.45454545454544,49.47893569844789],[206,25],[206,57]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[162,48.41463414634146],[42,25],[162,25]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[167.45454545454544,49.47893569844789],[162,48.41463414634146],[162,25]],[8.270537459839368,5.270537459839376,5.270537459839376]],[[[167.45454545454544,49.47893569844789],[162,25],[167.45454545454544,25]],[8.270537459839368,5.270537459839376,8.270537459839368]],[[[167.45454545454544,49.47893569844789],[206,57],[167.45454545454547,53.648221343873516]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[42,25],[162,48.41463414634147],[162,53.17391304347826]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[42,25],[162,53.17391304347826],[160,53]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[162,48.41463414634147],[167.45454545454544,49.47893569844789],[167.45454545454547,53.648221343873516]],[5.270537459839376,8.270537459839368,8.270537459839383]],[[[162,48.41463414634147],[167.45454545454547,53.648221343873516],[162,53.17391304347826]],[5.270537459839376,8.270537459839383,5.270537459839376]],[[[206,25],[225,25],[225,57]],[8.270537459839376,0,0]],[[[206,25],[225,57],[206,57]],[8.270537459839376,0,8.270537459839376]],[[[5.2,40],[11,39.5],[11,53.5]],[0,2.557746265717414,4.663280627778443]],[[[5.2,40],[11,53.5],[5.2,54]],[0,4.663280627778443,0]],[[[11,39.5],[14.818363829788819,39.25181996282673],[21.60574337137823,52.82657904600556]],[2.5577462657174146,2.5577462657174146,4.663280627778443]],[[[11,39.5],[21.60574337137823,52.82657904600556],[11,53.5]],[2.5577462657174146,4.663280627778443,4.663280627778443]],[[[14.818363829788819,39.25181996282673],[18.7,37.4],[25.4,50.8]],[2.5577462657174146,2.5577462657174146,4.663280627778443]],[[[14.818363829788819,39.25181996282673],[25.4,50.8],[21.60574337137823,52.82657904600556]],[2.5577462657174146,4.663280627778443,4.663280627778443]],[[[18.7,37.4],[22.58163617021118,35.54818003717327],[29.194256628621766,48.77342095399443]],[2.5577462657174146,2.5577462657174146,4.663280627778443]],[[[18.7,37.4],[29.194256628621766,48.77342095399443],[25.4,50.8]],[2.5577462657174146,4.663280627778443,4.663280627778443]],[[[30.378104009814628,40.51135901470674],[22.58163617021118,35.54818003717327],[30.378104009814624,37.187320429436454]],[5.270537459839377,2.557746265717414,5.270537459839376]],[[[36.88407235455039,44.653014695381394],[30.378104009814628,40.51135901470674],[30.378104009814624,37.187320429436454]],[7.534297664836659,5.270537459839377,5.2705374598393755]],[[[36.88407235455039,44.653014695381394],[30.378104009814624,37.187320429436454],[36.88407235455039,38.555144388187564]],[7.534297664836659,5.270537459839376,7.534297664836659]],[[[36.88407235455039,44.653014695381394],[36.88407235455039,38.555144388187564],[39,39]],[7.534297664836662,7.534297664836662,6.370537459839376]],[[[36.88407235455039,44.653014695381394],[39,39],[39,46]],[7.534297664836662,6.370537459839376,6.370537459839376]],[[[22.58163617021118,35.54818003717327],[30.37810400981462,40.51135901470674],[30.84498595922604,48.306534646503025]],[2.5577462657174146,5.2705374598393755,5.270537459839376]],[[[22.58163617021118,35.54818003717327],[30.84498595922604,48.306534646503025],[29.194256628621766,48.77342095399443]],[2.5577462657174146,5.2705374598393755,4.663280627778441]],[[[30.37810400981462,40.51135901470674],[36.88407235455039,44.653014695381394],[36.9299942297178,46.58547293772212]],[5.2705374598393755,7.534297664836661,7.509040633494583]],[[[30.37810400981462,40.51135901470674],[36.9299942297178,46.58547293772212],[30.84498595922604,48.306534646503025]],[5.2705374598393755,7.509040633494583,5.270537459839376]],[[[36.88407235455039,44.653014695381394],[39,46],[36.9299942297178,46.58547293772212]],[7.534297664836662,6.370537459839376,7.509040633494587]],[[[41,39.34710743801653],[41,39.231404958677686],[160,53]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[41,39.34710743801653],[160,53],[160,60]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[41,39.34710743801653],[39,39],[41,39.231404958677686]],[5.270537459839376,6.370537459839376,5.270537459839376]],[[[41,39.34710743801653],[160,60],[41,46.231404958677686]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[39,39],[41,39.34710743801653],[41,46.231404958677686]],[6.370537459839376,5.270537459839376,5.270537459839376]],[[[39,39],[41,46.231404958677686],[39,46]],[6.370537459839376,5.270537459839376,6.370537459839376]],[[[167.45454545454547,54.78260869565217],[167.45454545454544,53.648221343873516],[206,57]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[167.45454545454547,54.78260869565217],[206,57],[206,64]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[162,53.47826086956522],[160,53],[162,53.17391304347826]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[167.45454545454547,54.78260869565217],[162,53.47826086956522],[162,53.17391304347826]],[8.270537459839383,5.270537459839376,5.270537459839376]],[[[167.45454545454547,54.78260869565217],[162,53.17391304347826],[167.45454545454544,53.648221343873516]],[8.270537459839383,5.270537459839376,8.270537459839368]],[[[167.45454545454544,54.78260869565217],[206,64],[167.45454545454547,60.648221343873516]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[160,53],[162,53.47826086956522],[162,60.17391304347826]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[160,53],[162,60.17391304347826],[160,60]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[162,53.47826086956522],[167.45454545454544,54.78260869565217],[167.45454545454547,60.648221343873516]],[5.270537459839376,8.270537459839368,8.270537459839382]],[[[162,53.47826086956522],[167.45454545454547,60.648221343873516],[162,60.17391304347826]],[5.270537459839376,8.270537459839383,5.270537459839376]],[[[206,57],[225,57],[225,64]],[8.270537459839376,0,0]],[[[206,57],[225,64],[206,64]],[8.270537459839376,0,8.270537459839376]],[[[5.2,54],[11,53.5],[11,60.5]],[0,4.663280627778443,5.714428364627162]],[[[5.2,54],[11,60.5],[5.2,61]],[0,5.714428364627162,0]],[[[11,53.5],[21.60574337137823,52.82657904600556],[25.456739698080384,59.591842863185015]],[4.663280627778443,4.663280627778443,5.714428364627162]],[[[11,53.5],[25.456739698080384,59.591842863185015],[11,60.5]],[4.663280627778443,5.714428364627162,5.714428364627162]],[[[21.60574337137823,52.82657904600556],[25.4,50.8],[29.1,57.3]],[4.663280627778443,4.663280627778443,5.714428364627162]],[[[21.60574337137823,52.82657904600556],[29.1,57.3],[25.456739698080384,59.591842863185015]],[4.663280627778443,5.714428364627163,5.714428364627162]],[[[25.4,50.8],[29.194256628621766,48.77342095399443],[32.74326030191962,55.00815713681498]],[4.663280627778443,4.663280627778443,5.714428364627162]],[[[25.4,50.8],[32.74326030191962,55.00815713681498],[29.1,57.3]],[4.663280627778443,5.714428364627162,5.714428364627162]],[[[30.67664284967429,49.14825019426178],[29.194256628621766,48.77342095399443],[30.84498595922604,48.306534646503025]],[5.270537459839376,4.663280627778443,5.2705374598393755]],[[[36.593234464121494,50.64429185217788],[30.67664284967429,49.14825019426178],[30.84498595922604,48.306534646503025]],[7.694258504572553,5.2705374598393755,5.2705374598393755]],[[[36.593234464121494,50.64429185217788],[30.84498595922604,48.306534646503025],[36.929994229717806,46.58547293772212]],[7.694258504572553,5.270537459839376,7.509040633494585]],[[[36.593234464121494,50.64429185217788],[36.929994229717806,46.58547293772212],[39,46]],[7.694258504572555,7.509040633494584,6.370537459839376]],[[[36.593234464121494,50.64429185217788],[39,46],[38,51]],[7.694258504572555,6.370537459839376,6.920537459839377]],[[[31.244545709850733,52.375280150748026],[29.194256628621766,48.77342095399443],[30.67664284967429,49.14825019426178]],[5.2705374598393755,4.663280627778443,5.270537459839376]],[[[31.244545709850733,52.375280150748026],[30.67664284967429,49.14825019426178],[36.593234464121494,50.64429185217788]],[5.2705374598393755,5.270537459839376,7.694258504572554]],[[[31.244545709850733,52.375280150748026],[36.593234464121494,50.64429185217788],[36.697230216734006,51.99333547109653]],[5.2705374598393755,7.694258504572555,7.637060840635676]],[[[31.244545709850733,52.375280150748026],[36.697230216734006,51.99333547109653],[32.74326030191962,55.00815713681498]],[5.2705374598393755,7.637060840635675,5.714428364627162]],[[[36.593234464121494,50.64429185217788],[38,51],[36.697230216734006,51.99333547109653]],[7.694258504572555,6.920537459839377,7.637060840635673]],[[[41,46.31404958677686],[41,46.231404958677686],[160,60]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[41,46.31404958677686],[160,60],[160,65]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[41,46.31404958677686],[39,46],[41,46.231404958677686]],[5.270537459839376,6.370537459839376,5.270537459839376]],[[[41,49.45],[41,46.31404958677686],[160,65]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[41,49.45],[160,65],[44.539050535987755,51.750382848392036]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[39,46],[41,46.31404958677686],[41,49.45]],[6.370537459839376,5.270537459839376,5.270537459839376]],[[[39,46],[41,49.45],[39.39944593541685,51.16059215652324]],[6.370537459839376,5.270537459839377,6.150842195360109]],[[[39,46],[39.39944593541685,51.16059215652324],[38,51]],[6.370537459839376,6.150842195360109,6.920537459839377]],[[[41,49.449999999999996],[44.539050535987755,51.750382848392036],[39.39944593541685,51.16059215652324]],[5.270537459839375,5.270537459839375,6.150842195360109]],[[[167.45454545454547,61.458498023715414],[167.45454545454544,60.648221343873516],[206,64]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[167.45454545454547,61.458498023715414],[206,64],[206,69]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[162,60.391304347826086],[160,60],[162,60.17391304347826]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[167.45454545454547,61.458498023715414],[162,60.391304347826086],[162,60.17391304347826]],[8.270537459839383,5.270537459839375,5.270537459839375]],[[[167.45454545454547,61.458498023715414],[162,60.17391304347826],[167.45454545454544,60.648221343873516]],[8.270537459839383,5.2705374598393755,8.270537459839368]],[[[167.45454545454544,61.458498023715414],[206,69],[167.45454545454547,65.64822134387352]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[160,60],[162,60.391304347826086],[162,65.17391304347827]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[160,60],[162,65.17391304347827],[160,65]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[162,60.391304347826086],[167.45454545454544,61.458498023715414],[167.45454545454547,65.64822134387352]],[5.270537459839376,8.270537459839368,8.270537459839383]],[[[162,60.391304347826086],[167.45454545454547,65.64822134387352],[162,65.17391304347827]],[5.270537459839376,8.270537459839383,5.270537459839376]],[[[206,64],[225,64],[225,69]],[8.270537459839376,0,0]],[[[206,64],[225,69],[206,69]],[8.270537459839376,0,8.270537459839376]],[[[5.2,61],[11,60.5],[11,65.5]],[0,5.714428364627162,6.381072077508348]],[[[5.2,61],[11,65.5],[5.2,66]],[0,6.381072077508347,0]],[[[11,60.5],[25.456739698080384,59.591842863185015],[28.661764849020773,64.22132363676559]],[5.714428364627162,5.714428364627162,6.381072077508347]],[[[11,60.5],[28.661764849020773,64.22132363676559],[11,65.5]],[5.714428364627162,6.381072077508347,6.381072077508347]],[[[25.456739698080384,59.591842863185015],[29.1,57.3],[31.8,61.2]],[5.714428364627162,5.714428364627162,6.381072077508347]],[[[25.456739698080384,59.591842863185015],[31.8,61.2],[28.661764849020773,64.22132363676559]],[5.714428364627162,6.381072077508347,6.381072077508346]],[[[29.1,57.3],[32.74326030191962,55.00815713681498],[34.938235150979224,58.17867636323442]],[5.714428364627162,5.714428364627162,6.381072077508347]],[[[29.1,57.3],[34.938235150979224,58.17867636323442],[31.8,61.2]],[5.714428364627162,6.381072077508348,6.381072077508347]],[[[36.697230216734006,55.00202157077787],[32.74326030191962,55.00815713681498],[36.697230216734006,51.99333547109653]],[7.637060840635674,5.714428364627162,7.637060840635674]],[[[37.13638030753453,55.0013401203773],[36.697230216734006,55.00202157077787],[36.697230216734006,54.048585205865535]],[7.850599194392927,7.637060840635674,7.637060840635674]],[[[36.697230216734006,54.04858520586553],[36.697230216734006,51.99333547109653],[38,51]],[7.637060840635673,7.637060840635673,6.920537459839377]],[[[36.697230216734006,54.04858520586553],[38,51],[38,52.65625]],[7.637060840635673,6.920537459839377,6.920537459839377]],[[[37.13638030753453,55.0013401203773],[36.697230216734006,54.04858520586553],[38,52.65625]],[7.850599194392929,7.637060840635672,6.920537459839377]],[[[37.13638030753453,55.0013401203773],[38,52.65625],[38,55]],[7.850599194392929,6.920537459839377,7.670537459839377]],[[[32.74326030191962,55.00815713681498],[36.697230216734006,55.00202157077787],[36.843303059251205,56.20086466671654]],[5.714428364627162,7.637060840635673,7.556720777251215]],[[[32.74326030191962,55.00815713681498],[36.843303059251205,56.20086466671654],[34.938235150979224,58.17867636323442]],[5.714428364627162,7.556720777251216,6.381072077508347]],[[[36.697230216734006,55.00202157077787],[37.13638030753453,55.0013401203773],[37.48156775496058,55.538228245638265]],[7.637060840635674,7.850599194392927,7.950604405411822]],[[[36.697230216734006,55.00202157077787],[37.48156775496058,55.538228245638265],[36.843303059251205,56.20086466671654]],[7.637060840635674,7.950604405411821,7.556720777251216]],[[[37.13638030753453,55.0013401203773],[38,55],[37.48156775496058,55.538228245638265]],[7.850599194392929,7.670537459839377,7.950604405411822]],[[[123.66585956416478,63.63922518159808],[44.965742251223475,52.027732463295266],[44.539050535987755,51.750382848392036]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[123.66585956416478,63.63922518159808],[44.539050535987755,51.750382848392036],[160,65]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[123.66585956416478,63.63922518159808],[160,65],[160,68.508]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[39.361721843147166,51.20090978013646],[38,51],[39.39944593541685,51.16059215652324]],[6.171590446108436,6.920537459839377,6.150842195360109]],[[[123.66585956416475,63.63922518159808],[160,68.508],[160,69]],[5.270537459839376,5.2705374598393755,5.372330563287652]],[[[44.9657422512235,52.027732463295266],[39.361721843147166,51.20090978013646],[39.39944593541685,51.16059215652324]],[5.270537459839373,6.171590446108433,6.150842195360108]],[[[44.9657422512235,52.027732463295266],[39.39944593541685,51.16059215652324],[44.53905053598775,51.750382848392036]],[5.270537459839373,6.150842195360109,5.270537459839376]],[[[47.03100775193798,53.37015503875969],[44.965742251223496,52.02773246329527],[123.66585956416468,63.63922518159807]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[38,52.65625],[38,51],[39.361721843147166,51.20090978013647]],[6.920537459839377,6.920537459839377,6.171590446108436]],[[[47.031007751937985,53.37015503875969],[123.66585956416476,63.63922518159808],[160,69]],[5.270537459839376,5.270537459839376,5.372330563287651]],[[[47.031007751937985,53.37015503875969],[160,69],[48.83352480841229,56.24319137145715]],[5.270537459839376,5.372330563287653,5.814985538555908]],[[[38,52.65625],[39.361721843147166,51.20090978013647],[44.96574225122349,52.02773246329527]],[6.920537459839377,6.1715904461084365,5.270537459839377]],[[[38,52.65625],[44.96574225122349,52.02773246329527],[47.031007751937985,53.37015503875969]],[6.920537459839377,5.270537459839378,5.270537459839376]],[[[38,52.65625],[47.031007751937985,53.37015503875969],[48.833524808412285,56.243191371457144]],[6.920537459839377,5.2705374598393755,5.8149855385559075]],[[[38,52.65625],[48.833524808412285,56.243191371457144],[38,55]],[6.920537459839377,5.8149855385559075,7.670537459839377]],[[[167.45454545454547,66.29644268774703],[167.45454545454544,65.64822134387352],[206,69]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[167.45454545454547,66.29644268774703],[206,69],[206,73]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[162,65.34782608695652],[160,65],[162,65.17391304347827]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[167.45454545454547,66.29644268774703],[162,65.34782608695652],[162,65.17391304347827]],[8.270537459839383,5.270537459839376,5.270537459839376]],[[[167.45454545454547,66.29644268774703],[162,65.17391304347827],[167.45454545454544,65.64822134387352]],[8.270537459839383,5.2705374598393755,8.270537459839368]],[[[167.45454545454544,66.29644268774703],[206,73],[167.45454545454547,69.64822134387352]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[160,68.508],[160,65],[162,65.34782608695652]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[160,68.508],[162,65.34782608695652],[162,68.776]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[162,68.776],[162,65.34782608695652],[167.45454545454544,66.29644268774703]],[5.270537459839376,5.270537459839376,8.270537459839368]],[[[162,68.776],[167.45454545454544,66.29644268774703],[167.45454545454547,69.64822134387352]],[5.270537459839376,8.270537459839368,8.270537459839383]],[[[162,68.776],[167.45454545454547,69.64822134387352],[162.1470822998752,69.1867028086848]],[5.270537459839376,8.270537459839383,5.351432724770733]],[[[160,68.508],[162,68.776],[162.1470822998752,69.1867028086848]],[5.2705374598393755,5.2705374598393755,5.351432724770726]],[[[160,68.508],[162.1470822998752,69.1867028086848],[160,69]],[5.2705374598393755,5.351432724770726,5.372330563287652]],[[[206,69],[225,69],[225,73]],[8.270537459839376,0,0]],[[[206,69],[225,73],[206,73]],[8.270537459839376,0,8.270537459839376]],[[[5.2,66],[11,65.5],[11,69.5]],[0,6.381072077508347,6.943235416317911]],[[[5.2,66],[11,69.5],[5.2,70]],[0,6.943235416317912,0]],[[[11,65.5],[28.661764849020773,64.22132363676559],[32.51548193798062,67.11161145348547]],[6.381072077508347,6.381072077508347,6.943235416317912]],[[[11,65.5],[32.51548193798062,67.11161145348547],[11,69.5]],[6.381072077508347,6.943235416317911,6.943235416317912]],[[[28.661764849020773,64.22132363676559],[31.8,61.2],[35,63.6]],[6.381072077508347,6.381072077508347,6.943235416317912]],[[[28.661764849020773,64.22132363676559],[35,63.6],[32.51548193798062,67.11161145348547]],[6.381072077508347,6.943235416317912,6.943235416317912]],[[[31.8,61.2],[34.938235150979224,58.17867636323442],[37.48451806201938,60.08838854651454]],[6.381072077508347,6.381072077508347,6.943235416317912]],[[[31.8,61.2],[37.48451806201938,60.08838854651454],[35,63.6]],[6.381072077508347,6.943235416317911,6.943235416317912]],[[[36.99604675626015,58.07544599586352],[34.938235150979224,58.17867636323442],[36.843303059251205,56.20086466671654]],[7.472711743896293,6.381072077508347,7.556720777251215]],[[[36.99604675626015,58.07544599586352],[36.843303059251205,56.20086466671654],[37.48156775496058,55.538228245638265]],[7.472711743896293,7.556720777251215,7.950604405411821]],[[[36.99604675626015,58.07544599586352],[37.48156775496058,55.538228245638265],[38.350467289719624,57.10280373831775]],[7.472711743896293,7.950604405411821,8.270537459839375]],[[[36.99604675626015,58.07544599586352],[38.350467289719624,57.10280373831775],[38.5,58]],[7.472711743896293,8.270537459839375,8.270537459839375]],[[[37.48156775496058,55.538228245638265],[38,55],[38.350467289719624,57.10280373831775]],[7.950604405411822,7.670537459839377,8.270537459839375]],[[[34.938235150979224,58.17867636323442],[38.5,58],[37.48451806201938,60.08838854651454]],[6.381072077508347,8.270537459839376,6.943235416317912]],[[[49.01667193534644,56.53511002377778],[48.83352480841229,56.24319137145715],[160,69]],[5.8703049048962095,5.814985538555908,5.372330563287652]],[[[49.01667193534644,56.53511002377778],[160,69],[160,72]],[5.8703049048962095,5.372330563287651,5.993020218460066]],[[[49.01667193534643,56.53511002377778],[38,55],[48.83352480841229,56.243191371457144]],[5.8703049048962095,7.670537459839377,5.814985538555906]],[[[38.350467289719624,57.10280373831775],[39.99595998460947,58.17237398999615],[38.5,58]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[49.01667193534642,56.535110023777776],[160,72],[50.826863878414756,59.42037937693668]],[5.870304904896209,5.993020218460066,6.4170711737488455]],[[[38.350467289719624,57.10280373831775],[38,55],[49.01667193534643,56.53511002377778]],[8.270537459839375,7.670537459839377,5.8703049048962095]],[[[38.350467289719624,57.10280373831775],[49.01667193534643,56.53511002377778],[50.82686387841475,59.42037937693668]],[8.270537459839375,5.8703049048962095,6.417071173748846]],[[[38.350467289719624,57.10280373831775],[50.82686387841475,59.42037937693668],[39.99595998460947,58.17237398999615]],[8.270537459839375,6.417071173748847,8.270537459839375]],[[[167.45454545454547,70.13438735177866],[167.45454545454544,69.64822134387352],[206,73]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[167.45454545454547,70.13438735177866],[206,73],[206,76]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[167.45454545454547,70.13438735177866],[162.20011966778466,69.33480081901071],[162.1470822998752,69.1867028086848]],[8.270537459839383,5.380603277120942,5.351432724770736]],[[[167.45454545454547,70.13438735177866],[162.1470822998752,69.1867028086848],[167.45454545454544,69.64822134387352]],[8.270537459839383,5.351432724770732,8.270537459839368]],[[[162.20011966778466,69.33480081901071],[160,69],[162.1470822998752,69.1867028086848]],[5.380603277120941,5.372330563287652,5.351432724770726]],[[[167.45454545454544,70.13438735177866],[206,76],[167.45454545454547,72.64822134387352]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[162.20011966778466,69.33480081901071],[167.45454545454544,70.13438735177866],[167.45454545454547,72.64822134387352]],[5.38060327712094,8.270537459839368,8.270537459839382]],[[[162.20011966778466,69.33480081901071],[167.45454545454547,72.64822134387352],[163.25598512891665,72.28312914164493]],[5.38060327712094,8.270537459839382,5.961329280743533]],[[[160,69],[162.20011966778466,69.33480081901071],[163.25598512891665,72.28312914164492]],[5.372330563287652,5.380603277120941,5.9613292807435325]],[[[160,69],[163.25598512891665,72.28312914164492],[160,72]],[5.372330563287652,5.9613292807435325,5.993020218460066]],[[[206,73],[225,73],[225,76]],[8.270537459839376,0,0]],[[[206,73],[225,76],[206,76]],[8.270537459839376,0,8.270537459839376]],[[[5.2,70],[11,69.5],[11,73.5]],[0,6.943235416317911,7.50063532071549]],[[[5.2,70],[11,73.5],[5.2,74]],[0,7.5006353207154906,0]],[[[11,69.5],[32.51548193798062,67.11161145348547],[36.299582262155894,69.63434500293565]],[6.943235416317912,6.943235416317912,7.5006353207154906]],[[[11,69.5],[36.299582262155894,69.63434500293565],[11,73.5]],[6.943235416317912,7.5006353207154906,7.5006353207154906]],[[[32.51548193798062,67.11161145348547],[35,63.6],[38.3,65.8]],[6.943235416317912,6.943235416317911,7.50063532071549]],[[[32.51548193798062,67.11161145348547],[38.3,65.8],[36.299582262155894,69.63434500293565]],[6.943235416317912,7.5006353207154906,7.5006353207154906]],[[[35,63.6],[37.48451806201938,60.08838854651454],[40.3004177378441,61.96565499706435]],[6.943235416317912,6.943235416317912,7.5006353207154906]],[[[35,63.6],[40.3004177378441,61.96565499706435],[38.3,65.8]],[6.943235416317912,7.5006353207154906,7.5006353207154906]],[[[37.48451806201938,60.08838854651454],[38.5,58],[41,61]],[6.943235416317912,8.270537459839376,8.270537459839376]],[[[37.48451806201938,60.08838854651454],[41,61],[40.3004177378441,61.96565499706435]],[6.943235416317912,8.270537459839376,7.5006353207154906]],[[[40.06837434449375,58.219443323920935],[38.5,58],[39.99595998460946,58.17237398999615]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[51.03619689287281,59.75403577924969],[50.82686387841475,59.42037937693668],[160,72]],[6.480299955481735,6.417071173748846,5.993020218460066]],[[[51.03619689287281,59.75403577924969],[160,72],[160,75]],[6.480299955481735,5.993020218460066,6.613709873632479]],[[[51.036196892872795,59.75403577924969],[40.06837434449375,58.219443323920935],[39.99595998460946,58.17237398999615]],[6.480299955481736,8.270537459839383,8.270537459839383]],[[[51.036196892872795,59.75403577924969],[39.99595998460946,58.17237398999615],[50.82686387841475,59.42037937693668]],[6.480299955481736,8.270537459839378,6.417071173748846]],[[[38.5,58],[40.06837434449375,58.219443323920935],[45.08563535911601,61.48066298342541]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[38.5,58],[45.08563535911601,61.48066298342541],[41,61]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[51.036196892872795,59.75403577924969],[160,75],[52.680013606103316,62.37411924777686]],[6.480299955481735,6.61370987363248,6.976812789058483]],[[[40.06837434449375,58.219443323920935],[51.036196892872795,59.75403577924969],[52.680013606103316,62.37411924777686]],[8.270537459839376,6.480299955481736,6.9768127890584815]],[[[40.06837434449375,58.219443323920935],[52.680013606103316,62.37411924777686],[45.08563535911601,61.48066298342541]],[8.270537459839376,6.9768127890584815,8.270537459839378]],[[[167.45454545454547,73.13438735177866],[167.45454545454544,72.64822134387352],[206,76]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[167.45454545454547,73.13438735177866],[206,76],[206,79]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[167.45454545454547,73.13438735177866],[163.33641468729928,72.50771527850206],[163.25598512891665,72.28312914164493]],[8.270537459839383,6.0055655378539825,5.961329280743534]],[[[167.45454545454547,73.13438735177866],[163.25598512891665,72.28312914164493],[167.45454545454544,72.64822134387352]],[8.270537459839383,5.961329280743533,8.270537459839368]],[[[163.33641468729928,72.50771527850206],[160,72],[163.25598512891665,72.28312914164492]],[6.005565537853988,5.993020218460066,5.9613292807435325]],[[[167.45454545454544,73.13438735177866],[206,79],[167.45454545454547,75.64822134387352]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[163.33641468729928,72.50771527850206],[167.45454545454544,73.13438735177866],[167.45454545454547,75.64822134387352]],[6.005565537853982,8.270537459839368,8.270537459839383]],[[[163.33641468729928,72.50771527850206],[167.45454545454547,75.64822134387352],[164.36488795795813,75.37955547460506]],[6.005565537853982,8.270537459839383,6.571225836716349]],[[[160,72],[163.33641468729928,72.50771527850206],[164.3648879579581,75.37955547460506]],[5.993020218460066,6.005565537853988,6.5712258367163425]],[[[160,72],[164.3648879579581,75.37955547460506],[160,75]],[5.993020218460066,6.5712258367163425,6.61370987363248]],[[[206,76],[225,76],[225,79]],[8.270537459839376,0,0]],[[[206,76],[225,79],[206,79]],[8.270537459839376,0,8.270537459839376]],[[[5.2,74],[11,73.5],[11,77.5]],[0,7.5006353207154906,8.270537459839376]],[[[5.2,74],[11,77.5],[5.2,78]],[0,8.270537459839376,0]],[[[11,73.5],[36.299582262155894,69.63434500293565],[41.830123626080635,71.80318475349436]],[7.5006353207154906,7.5006353207154906,8.270537459839376]],[[[11,73.5],[41.830123626080635,71.80318475349436],[11,77.5]],[7.5006353207154906,8.270537459839376,8.270537459839376]],[[[36.299582262155894,69.63434500293565],[38.3,65.8],[43.4,67.8]],[7.5006353207154906,7.5006353207154906,8.270537459839376]],[[[36.299582262155894,69.63434500293565],[43.4,67.8],[41.830123626080635,71.80318475349436]],[7.5006353207154906,8.270537459839378,8.270537459839376]],[[[38.3,65.8],[40.3004177378441,61.96565499706435],[44.96987637391936,63.79681524650562]],[7.5006353207154906,7.5006353207154906,8.270537459839376]],[[[38.3,65.8],[44.96987637391936,63.79681524650562],[43.4,67.8]],[7.5006353207154906,8.270537459839376,8.270537459839376]],[[[40.3004177378441,61.96565499706435],[41,61],[47,63]],[7.5006353207154906,8.270537459839376,8.270537459839376]],[[[40.3004177378441,61.96565499706435],[47,63],[44.96987637391936,63.79681524650562]],[7.5006353207154906,8.270537459839376,8.270537459839376]],[[[45.21882640586796,61.56723716381418],[41,61],[45.08563535911602,61.48066298342541]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[52.814518337511345,62.588506667228415],[52.68001360610331,62.37411924777686],[160,75]],[7.017439779150113,6.976812789058483,6.61370987363248]],[[[52.814518337511345,62.588506667228415],[160,75],[160,77]],[7.017439779150113,6.613709873632481,7.027502977080757]],[[[52.81451833751133,62.588506667228415],[45.21882640586796,61.56723716381418],[45.08563535911602,61.48066298342541]],[7.017439779150113,8.270537459839378,8.270537459839378]],[[[52.81451833751133,62.588506667228415],[45.08563535911602,61.48066298342541],[52.68001360610331,62.37411924777686]],[7.017439779150113,8.270537459839376,6.976812789058483]],[[[41,61],[45.21882640586797,61.567237163814184],[47.52270815811606,63.06476030277544]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[41,61],[47.52270815811606,63.06476030277544],[47,63]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[52.81451833751132,62.588506667228415],[160,77],[53.58449758095894,63.815778461357745]],[7.017439779150114,7.027502977080756,7.250011070634393]],[[[45.21882640586797,61.567237163814184],[52.814518337511316,62.588506667228415],[53.58449758095895,63.815778461357745]],[8.270537459839376,7.0174397791501155,7.250011070634392]],[[[45.21882640586797,61.567237163814184],[53.58449758095895,63.815778461357745],[47.52270815811606,63.06476030277544]],[8.270537459839376,7.250011070634392,8.270537459839376]],[[[167.45454545454547,75.97233201581028],[167.45454545454544,75.64822134387352],[206,79]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[167.45454545454547,75.97233201581028],[206,79],[206,81]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[167.45454545454547,75.97233201581028],[164.43618208644804,75.57863244605844],[164.36488795795813,75.37955547460506]],[8.270537459839383,6.610437607385799,6.571225836716349]],[[[167.45454545454547,75.97233201581028],[164.36488795795813,75.37955547460506],[167.45454545454544,75.64822134387352]],[8.270537459839383,6.571225836716349,8.270537459839368]],[[[164.43618208644804,75.57863244605845],[160,75],[164.36488795795813,75.37955547460506]],[6.610437607385807,6.61370987363248,6.571225836716342]],[[[167.45454545454544,75.97233201581028],[206,81],[167.45454545454547,77.64822134387352]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[164.43618208644804,75.57863244605845],[167.45454545454544,75.97233201581028],[167.45454545454547,77.64822134387352]],[6.6104376073857996,8.270537459839368,8.270537459839383]],[[[164.43618208644804,75.57863244605845],[167.45454545454547,77.64822134387352],[165.10415651065244,77.44383969657848]],[6.6104376073857996,8.270537459839383,6.977823540698221]],[[[160,75],[164.43618208644804,75.57863244605845],[165.10415651065244,77.44383969657846]],[6.61370987363248,6.610437607385807,6.977823540698211]],[[[160,75],[165.10415651065244,77.44383969657846],[160,77]],[6.61370987363248,6.977823540698211,7.027502977080756]],[[[206,79],[225,79],[225,81]],[8.270537459839376,0,0]],[[[206,79],[225,81],[206,81]],[8.270537459839376,0,8.270537459839376]],[[[5.2,78],[11,77.5],[11,93]],[0,8.270537459839375,8.270537459839375]],[[[5.2,78],[11,93],[5.2,93]],[0,8.270537459839376,0]],[[[11,77.5],[41.830123626080635,71.80318475349436],[25,93]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[11,77.5],[25,93],[11,93]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[41.830123626080635,71.80318475349436],[43.4,67.8],[40,93]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[41.830123626080635,71.80318475349436],[40,93],[25,93]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[43.4,67.8],[44.96987637391936,63.79681524650562],[46,93]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[43.4,67.8],[46,93],[40,93]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[44.96987637391936,63.79681524650562],[47,63],[56,93]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[44.96987637391936,63.79681524650562],[56,93],[46,93]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[167.45454545454544,79.16859504132232],[167.45454545454544,77.64822134387352],[206,81]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[167.45454545454544,79.16859504132232],[206,81],[215,93]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[167.45454545454544,79.16859504132232],[165.52032175609048,78.60591178358996],[165.10415651065244,77.44383969657848]],[8.270537459839368,7.206714425689142,6.977823540698221]],[[[167.45454545454544,79.16859504132232],[165.10415651065244,77.44383969657848],[167.45454545454544,77.64822134387352]],[8.270537459839368,6.977823540698221,8.270537459839368]],[[[165.52032175609048,78.60591178358996],[160,77],[165.10415651065244,77.44383969657846]],[7.206714425689135,7.027502977080756,6.977823540698211]],[[[167.45454545454544,79.16859504132232],[215,93],[167.45454545454547,93]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[162.3722032113714,83.32587523032376],[167.45454545454544,84.00690909090909],[167.45454545454547,93]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[162.3722032113714,83.32587523032376],[167.45454545454547,93],[166,93]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[165.52032175609048,78.60591178358996],[167.45454545454544,79.16859504132232],[167.45454545454544,84.00690909090905]],[7.206714425689142,8.270537459839368,8.270537459839368]],[[[162.3722032113714,83.32587523032376],[160,77],[165.52032175609048,78.60591178358996]],[8.270537459839375,7.027502977080756,7.206714425689135]],[[[162.3722032113714,83.32587523032376],[165.52032175609048,78.60591178358996],[167.45454545454544,84.00690909090905]],[8.270537459839375,7.206714425689135,8.270537459839368]],[[[206,81],[225,81],[225,93]],[8.270537459839376,0,0]],[[[206,81],[225,93],[215,93]],[8.270537459839376,-17763568394002505e-31,8.270537459839375]],[[[5.2,93],[11,93],[11,155]],[0,8.270537459839376,8.270537459839376]],[[[5.2,93],[11,155],[5.2,155]],[0,8.270537459839376,0]],[[[11,93],[25,93],[25,155]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[11,93],[25,155],[11,155]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[25,93],[40,93],[40,155]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[25,93],[40,155],[25,155]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[40,93],[46,93],[46,155]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[40,93],[46,155],[40,155]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[46,93],[56,93],[56,155]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[46,93],[56,155],[46,155]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[166,93],[215,93],[215,155]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[166,93],[215,155],[166,155]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[215,93],[225,93],[225,155]],[8.270537459839376,0,0]],[[[215,93],[225,155],[215,155]],[8.270537459839376,0,8.270537459839376]],[[[5.2,155],[11,155],[11,173]],[0,8.270537459839376,-17763568394002505e-31]],[[[11,155],[25,155],[25,173]],[8.270537459839376,8.270537459839376,0]],[[[11,155],[25,173],[11,173]],[8.270537459839376,0,0]],[[[25,155],[40,155],[40,173]],[8.270537459839376,8.270537459839376,0]],[[[25,155],[40,173],[25,173]],[8.270537459839376,0,0]],[[[40,155],[46,155],[46,173]],[8.270537459839376,8.270537459839376,0]],[[[40,155],[46,173],[40,173]],[8.270537459839376,0,0]],[[[46,155],[56,155],[56,173]],[8.270537459839376,8.270537459839376,0]],[[[46,155],[56,173],[46,173]],[8.270537459839376,0,0]],[[[56,155],[166,155],[166,173]],[8.270537459839376,8.270537459839376,0]],[[[56,155],[166,173],[56,173]],[8.270537459839376,0,0]],[[[166,155],[215,155],[215,173]],[8.270537459839376,8.270537459839376,0]],[[[166,155],[215,173],[166,173]],[8.270537459839376,0,0]],[[[215,155],[225,155],[225,173]],[8.270537459839376,0,0]],[[[215,155],[225,173],[215,173]],[8.270537459839376,0,0]],[[[62.67430207587689,69.96635647816751],[65,70.278],[65,71]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[48.33783783783783,63.59459459459459],[47,63],[47.52270815811606,63.06476030277544]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[62.67430207587689,69.96635647816751],[55.42072380054226,66.74254391135212],[53.58449758095895,63.815778461357745]],[8.270537459839378,7.804640960959263,7.250011070634393]],[[[62.67430207587689,69.96635647816751],[53.58449758095895,63.815778461357745],[65,65.23008849557522]],[8.270537459839378,7.250011070634392,7.226141976165282]],[[[62.67430207587689,69.96635647816751],[65,65.23008849557522],[65,70.278]],[8.270537459839378,7.226141976165283,8.270537459839378]],[[[55.42072380054226,66.74254391135212],[48.33783783783783,63.59459459459459],[47.52270815811606,63.06476030277544]],[7.804640960959262,8.270537459839375,8.270537459839375]],[[[55.42072380054226,66.74254391135212],[47.52270815811606,63.06476030277544],[53.58449758095895,63.815778461357745]],[7.804640960959262,8.270537459839376,7.250011070634392]],[[[48.5209418628881,68.069806209627],[62.67430207587689,69.96635647816751],[65,71]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[48.5209418628881,68.069806209627],[65,71],[49.25,70.5]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[56.96317829457365,69.20106589147288],[48.5209418628881,68.069806209627],[47,63]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[56.96317829457365,69.20106589147288],[47,63],[48.33783783783783,63.59459459459459]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[56.96317829457365,69.20106589147288],[55.42072380054226,66.74254391135212],[62.67430207587689,69.96635647816751]],[8.270537459839378,7.804640960959263,8.270537459839378]],[[[56.96317829457365,69.20106589147288],[48.33783783783783,63.59459459459459],[55.42072380054226,66.74254391135212]],[8.270537459839378,8.270537459839376,7.804640960959263]],[[[67.36974236576442,70.59554547701242],[67.7365028676751,70.64469138426846],[67.7,71.34329896907217]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[67.36974236576442,70.59554547701242],[65,65.23008849557522],[68,65.60176991150442]],[8.270537459839375,7.226141976165282,7.219869165667877]],[[[67.36974236576442,70.59554547701242],[68,65.60176991150442],[67.7365028676751,70.64469138426846]],[8.270537459839375,7.219869165667877,8.270537459839375]],[[[65,70.278],[67.36974236576442,70.59554547701242],[67.7,71.34329896907217]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[65,70.278],[67.7,71.34329896907217],[65,71]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[65,70.278],[65,65.23008849557522],[67.36974236576442,70.59554547701242]],[8.270537459839378,7.226141976165283,8.270537459839375]],[[[73.90857186639288,71.47174863009664],[75.05592795898075,71.62549434650342],[74.89999999999999,72.45670103092785]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[73.90857186639288,71.47174863009664],[68,65.60176991150442],[76,66.59292035398231]],[8.270537459839375,7.219869165667876,7.203141671008129]],[[[73.90857186639288,71.47174863009664],[76,66.59292035398231],[75.05592795898075,71.62549434650342]],[8.270537459839375,7.203141671008129,8.270537459839375]],[[[67.7365028676751,70.64469138426846],[73.90857186639289,71.47174863009664],[74.89999999999999,72.45670103092785]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[67.7365028676751,70.64469138426846],[74.89999999999999,72.45670103092785],[67.7,71.34329896907217]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[67.7365028676751,70.64469138426846],[68,65.60176991150442],[73.90857186639289,71.47174863009664]],[8.270537459839375,7.219869165667877,8.270537459839375]],[[[76,66.59292035398231],[110,70.80530973451327],[110,73]],[7.2031416710081295,7.132049818704191,7.5861236667359275]],[[[75.05592795898075,71.62549434650342],[82.08942784399076,72.56798333109477],[74.89999999999999,72.45670103092785]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[75.05592795898075,71.62549434650342],[76,66.59292035398231],[110,73]],[8.270537459839375,7.20314167100813,7.5861236667359275]],[[[75.05592795898075,71.62549434650342],[110,73],[82.08942784399076,72.56798333109477]],[8.270537459839375,7.5861236667359275,8.270537459839378]],[[[110,70.80530973451327],[158,76.75221238938053],[159,79]],[7.132049818704191,7.031684850745693,7.4690202184600665]],[[[110,70.80530973451327],[159,79],[110,73]],[7.132049818704191,7.4690202184600665,7.5861236667359275]],[[[158,76.75221238938053],[160,77],[161.5,81]],[7.031684850745693,7.027502977080756,7.813502977080756]],[[[158,76.75221238938053],[161.5,81],[159,79]],[7.031684850745693,7.813502977080756,7.4690202184600665]],[[[49.25,70.5],[65,71],[64.7,81]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[49.25,70.5],[64.7,81],[51.86,79.2]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[65,71],[67.7,71.34329896907217],[66.2,81.04329896907215]],[8.270537459839376,8.270537459839376,9.129264430474695]],[[[65,71],[66.2,81.04329896907215],[64.7,81]],[8.270537459839376,9.129264430474695,8.270537459839376]],[[[67.7,71.34329896907217],[74.89999999999999,72.45670103092785],[73.39999999999999,82.15670103092783]],[8.270537459839376,8.270537459839376,9.129264430474695]],[[[67.7,71.34329896907217],[73.39999999999999,82.15670103092783],[66.2,81.04329896907215]],[8.270537459839376,9.129264430474695,9.129264430474695]],[[[74.89999999999999,72.45670103092785],[82.08942784399076,72.56798333109477],[110,78.73829163028041]],[8.270537459839376,8.270537459839376,8.773356417828428]],[[[74.89999999999999,72.45670103092785],[110,78.73829163028041],[110,82.8]],[8.270537459839376,8.773356417828428,9.129264430474695]],[[[82.08942784399076,72.56798333109477],[110,73],[110,78.73829163028041]],[8.270537459839378,7.5861236667359275,8.773356417828428]],[[[74.89999999999999,72.45670103092785],[110,82.8],[73.39999999999999,82.15670103092783]],[8.270537459839376,9.129264430474695,9.129264430474695]],[[[140.6789855282269,83.01762792758429],[159,85.6228037739093],[159,89]],[8.808187915039765,8.839255482027506,9.129264430474695]],[[[140.6789855282269,83.01762792758429],[110,73],[159,79]],[8.808187915039767,7.5861236667359275,7.469020218460066]],[[[140.6789855282269,83.01762792758429],[159,79],[159,85.6228037739093]],[8.808187915039767,7.4690202184600665,8.839255482027507]],[[[110,78.73829163028041],[140.67898552822686,83.01762792758429],[159,89]],[8.773356417828428,8.808187915039765,9.129264430474695]],[[[110,78.73829163028041],[159,89],[110,82.8]],[8.773356417828428,9.129264430474695,9.129264430474695]],[[[110,78.73829163028041],[110,73],[140.67898552822686,83.01762792758429]],[8.773356417828428,7.5861236667359275,8.808187915039767]],[[[161.24180867621823,83.17440236261324],[162.3722032113714,83.32587523032377],[164.8,89.8]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[161.24180867621823,83.17440236261324],[159,79],[161.5,81]],[8.270537459839375,7.4690202184600665,7.813502977080756]],[[[161.24180867621823,83.17440236261324],[161.5,81],[162.3722032113714,83.32587523032377]],[8.270537459839375,7.813502977080755,8.270537459839378]],[[[159,85.6228037739093],[161.24180867621823,83.17440236261324],[164.8,89.8]],[8.839255482027506,8.270537459839376,8.270537459839376]],[[[159,85.6228037739093],[164.8,89.8],[159,89]],[8.839255482027506,8.270537459839376,9.129264430474695]],[[[159,85.6228037739093],[159,79],[161.24180867621823,83.17440236261324]],[8.839255482027507,7.4690202184600665,8.270537459839375]],[[[51.86,79.2],[64.7,81],[63,93]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[51.86,79.2],[63,93],[56,93]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[64.7,81],[66.2,81.04329896907215],[65,93]],[8.270537459839376,9.129264430474695,9.129264430474695]],[[[64.7,81],[65,93],[63,93]],[8.270537459839376,9.129264430474695,8.270537459839376]],[[[66.2,81.04329896907215],[73.39999999999999,82.15670103092783],[73,93]],[9.129264430474695,9.129264430474695,9.129264430474695]],[[[66.2,81.04329896907215],[73,93],[65,93]],[9.129264430474695,9.129264430474695,9.129264430474695]],[[[73.39999999999999,82.15670103092783],[110,82.8],[110,93]],[9.129264430474695,9.129264430474695,9.129264430474695]],[[[73.39999999999999,82.15670103092783],[110,93],[73,93]],[9.129264430474695,9.129264430474695,9.129264430474695]],[[[110,82.8],[159,89],[159,93]],[9.129264430474695,9.129264430474695,9.129264430474695]],[[[110,82.8],[159,93],[110,93]],[9.129264430474695,9.129264430474695,9.129264430474695]],[[[159,89],[164.8,89.8],[166,93]],[9.129264430474695,8.270537459839376,8.270537459839376]],[[[159,89],[166,93],[159,93]],[9.129264430474695,8.270537459839376,9.129264430474695]],[[[56,93],[63,93],[63.5,124]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[56,93],[63.5,124],[56,124]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[63,93],[65,93],[68,124]],[8.270537459839376,9.129264430474695,9.129264430474695]],[[[63,93],[68,124],[63.5,124]],[8.270537459839376,9.129264430474695,8.270537459839376]],[[[65,93],[73,93],[72,124]],[9.129264430474695,9.129264430474695,9.129264430474695]],[[[65,93],[72,124],[68,124]],[9.129264430474695,9.129264430474695,9.129264430474695]],[[[73,93],[110,93],[110,124]],[9.129264430474695,9.129264430474695,9.129264430474695]],[[[73,93],[110,124],[72,124]],[9.129264430474695,9.129264430474695,9.129264430474695]],[[[110,93],[159,93],[159,124]],[9.129264430474695,9.129264430474695,9.129264430474695]],[[[110,93],[159,124],[110,124]],[9.129264430474695,9.129264430474695,9.129264430474695]],[[[159,93],[166,93],[166,124]],[9.129264430474695,8.270537459839376,8.270537459839376]],[[[159,93],[166,124],[159,124]],[9.129264430474695,8.270537459839376,9.129264430474695]],[[[56,124],[63.5,124],[64,155]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[56,124],[64,155],[56,155]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[63.5,124],[68,124],[68,155]],[8.270537459839376,9.129264430474695,8.270537459839376]],[[[63.5,124],[68,155],[64,155]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[68,124],[72,124],[72,155]],[9.129264430474695,9.129264430474695,8.270537459839376]],[[[68,124],[72,155],[68,155]],[9.129264430474695,8.270537459839376,8.270537459839376]],[[[72,124],[110,124],[110,155]],[9.129264430474695,9.129264430474695,8.270537459839376]],[[[72,124],[110,155],[72,155]],[9.129264430474695,8.270537459839376,8.270537459839376]],[[[110,124],[159,124],[159,155]],[9.129264430474695,9.129264430474695,8.270537459839376]],[[[110,124],[159,155],[110,155]],[9.129264430474695,8.270537459839376,8.270537459839376]],[[[159,124],[166,124],[166,155]],[9.129264430474695,8.270537459839376,8.270537459839376]],[[[159,124],[166,155],[159,155]],[9.129264430474695,8.270537459839376,8.270537459839376]],[[[39.64223303567762,25],[35.5,25],[42,19]],[5.270537459839374,8881784197001252e-31,0]],[[[39.64223303567762,25],[42,19],[42,22.823599725240882]],[5.270537459839374,17763568394002505e-31,5.270537459839378]],[[[40.05200903055412,25],[39.64223303567762,25],[41,23.746676648317802]],[5.791932493034608,5.270537459839374,5.270537459839373]],[[[41,25],[41,23.746676648317802],[42,22.823599725240882]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[41,25],[42,22.823599725240882],[42,25]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[41,25],[40.05200903055412,25],[41,23.746676648317802]],[5.270537459839376,5.791932493034611,5.270537459839376]],[[[42,19],[48,-2.9],[47.1,2]],[0,0,2.150000000000002]],[[[42,22.823599725240882],[42,19],[47.1,2]],[5.270537459839377,0,2.1500000000000057]],[[[42,22.823599725240882],[47.1,2],[44.49978046869131,13.726480239235261]],[5.270537459839377,2.149999999999995,5.270537459839375]],[[[42,22.823599725240882],[44.49978046869131,13.726480239235261],[42,25]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[48,-2.9],[53.2,-2.9],[52.3,2]],[0,0,2.15]],[[[48,-2.9],[52.3,2],[47.1,2]],[0,2.15,2.15]],[[[47.86477045038491,13.726480239235265],[47.1,2],[52.3,2]],[5.2705374598393755,2.1500000000000004,2.1500000000000004]],[[[47.86477045038491,13.726480239235265],[52.3,2],[50.41356622238389,13.726480239235267]],[5.2705374598393755,2.15,5.270537459839376]],[[[47.86477045038491,13.726480239235265],[50.41356622238389,13.726480239235267],[48.6,25]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[44.49978046869131,13.726480239235265],[47.1,2],[47.86477045038491,13.726480239235267]],[5.2705374598393755,2.1500000000000004,5.270537459839376]],[[[44.49978046869131,13.726480239235265],[47.86477045038491,13.726480239235267],[48.6,25]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[44.49978046869131,13.726480239235265],[48.6,25],[42,25]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[53.2,-2.9],[52.56273337912652,1.4971396840270166],[52.24901530330767,3.019693933846546]],[0,5.270537459839341,5.270537459839371]],[[[53.2,-2.9],[52.24901530330767,3.019693933846546],[52.3,2]],[0,5.2705374598393675,2.150000000000002]],[[[52.56273337912652,1.4971396840270166],[52.2,4],[52.24901530330767,3.019693933846546]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[50.41356622238389,13.726480239235268],[52.3,2],[52.24901530330767,3.019693933846545]],[5.27053745983941,2.150000000000013,5.2705374598393675]],[[[50.41356622238389,13.726480239235268],[52.24901530330767,3.019693933846545],[52.2,4]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[50.41356622238389,13.726480239235268],[52.2,4],[48.6,25]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[53,-31],[57,-40],[57.5,-31]],[0,0,5.270537459839376]],[[[107.99999999999999,-24.000000000000007],[57,-40],[110,-33]],[5.270537459839375,-17763568394002505e-31,-8881784197001252e-31]],[[[57.5,-31],[57,-40],[107.99999999999999,-24.000000000000004]],[5.270537459839377,0,5.270537459839376]],[[[110,-33],[111.8,-10.7],[108,-24]],[0,0,5.270537459839376]],[[[108,-24],[111.8,-10.7],[106,-8]],[5.270537459839376,-2220446049250313e-31,5.270537459839376]],[[[57.5,-31],[108,-24],[106,-8]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[57.5,-31],[106,-8],[55.5,-15]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[53,-31],[57.5,-31],[55.5,-15]],[0,5.270537459839376,5.270537459839376]],[[[53,-31],[55.5,-14.999999999999998],[53.2,-2.9]],[0,5.270537459839377,16653345369377348e-32]],[[[52.56273337912652,1.4971396840270148],[53.2,-2.9],[55.5,-15]],[5.270537459839289,-3552713678800501e-30,5.27053745983936]],[[[52.56273337912652,1.4971396840270148],[55.5,-14.99999999999999],[52.2,4]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[55.5,-15],[106,-8],[52.2,4]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[106,-8],[111.8,-10.7],[160.99999999999997,8.999999999999986]],[5.270537459839376,-8881784197001252e-31,5.270537459839369]],[[[160.99999999999997,8.999999999999993],[111.8,-10.7],[162.1,-2.9]],[5.270537459839376,-17763568394002505e-31,0]],[[[106,-8],[161,9],[52.2,4]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[162.1,-2.9],[206,10.5],[161,9]],[0,-17763568394002505e-31,5.270537459839376]],[[[161,9],[206,10.5],[206,14.64223303567762]],[5.270537459839376,4440892098500626e-31,5.2705374598393755]],[[[162.13793103448276,9.202298850574714],[162,9.12538295634839],[206,14.64223303567762]],[5.346399528804895,5.2705374598393755,5.2705374598393755]],[[[162.13793103448276,9.202298850574714],[206,14.64223303567762],[206,17]],[5.346399528804895,5.270537459839376,8.27053745983938]],[[[162,9.177777777777779],[161,9],[162,9.12538295634839]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[162.13793103448276,9.202298850574714],[162,9.177777777777779],[162,9.12538295634839]],[5.346399528804895,5.270537459839376,5.270537459839376]],[[[162.13793103448276,9.404597701149426],[162.13793103448276,9.202298850574712],[206,17]],[5.346399528804894,5.346399528804894,8.270537459839376]],[[[162.13793103448276,9.404597701149426],[206,17],[206,25]],[5.346399528804894,8.270537459839376,8.270537459839376]],[[[162,9.355555555555554],[161,9],[162,9.177777777777777]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[162.13793103448276,9.404597701149426],[162,9.355555555555554],[162,9.177777777777777]],[5.346399528804895,5.270537459839376,5.270537459839376]],[[[162.13793103448276,9.404597701149426],[162,9.177777777777777],[162.13793103448276,9.202298850574712]],[5.346399528804895,5.270537459839376,5.346399528804895]],[[[167.45454545454544,19.736966544508807],[162.13793103448276,9.404597701149426],[206,25]],[8.270537459839378,5.346399528804893,8.270537459839376]],[[[162,18.99219765929779],[52.2,4],[161,9]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[162,18.99219765929779],[161,9],[162,9.355555555555554]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[167.45454545454544,19.736966544508807],[162,18.99219765929779],[162,9.355555555555554]],[8.270537459839368,5.270537459839376,5.270537459839376]],[[[167.45454545454544,19.736966544508807],[162,9.355555555555554],[162.13793103448276,9.404597701149426]],[8.270537459839368,5.270537459839372,5.3463995288048904]],[[[167.45454545454547,19.736966544508807],[206,25],[167.45454545454547,25]],[8.270537459839376,8.270537459839376,8.270537459839376]],[[[52.2,4],[162,18.992197659297787],[162,25]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[52.2,4],[162,25],[48.6,25]],[5.270537459839376,5.270537459839376,5.270537459839376]],[[[162,18.992197659297787],[167.45454545454547,19.736966544508807],[167.45454545454547,25]],[5.270537459839376,8.270537459839383,8.270537459839383]],[[[162,18.992197659297787],[167.45454545454547,25],[162,25]],[5.270537459839376,8.270537459839383,5.270537459839376]],[[[206,10.5],[225,17],[206,17]],[0,0,8.270537459839376]],[[[206,17],[225,17],[225,25]],[8.270537459839376,0,0]],[[[206,17],[225,25],[206,25]],[8.270537459839376,0,8.270537459839376]]],steps:[[[[22.440060860469146,-17.012921585733835],[25.62197431472987,-12.199257642108641],[26.684756769931397,-9.314562406561622],[26.859300460706898,-5.998232281827065],[26.592155396240532,-2.191415113181263],[25.88926332938017,.21013278192495344],[24.89143143392564,2.675364523636146],[23.764866067251113,4.262797540313896],[20.221168491098247,8.351679358951811],[35.87904628650327,21.9218401149695],[40.08072837443088,17.073745398129944],[43.18960796592748,12.693051428293815],[45.48413532717365,7.024219124038587],[47.105037766106506,1.4861357910180035],[47.61752634788632,-5.816826499344287],[47.21130220014721,-13.535085306387218],[44.23308770143194,-21.618810374328692],[39.72508215913932,-28.438613630617517]],[.175,.175,.175,.175,.175,.175,.175,.175,.175,.175,.175,.175,.175,.175,.175,.175,.175,.175]],[[[22.80711729731349,-17.255552111783487],[26.01719100826987,-12.399286754182812],[27.120648661306635,-9.404187410225871],[27.300112207345848,-5.994380035480905],[27.02775714540757,-2.1133204028604293],[26.305370649796636,.3548334571435827],[25.280002750242282,2.8880953266308067],[24.11134190775107,4.534844695595704],[20.553671687525767,8.639848795855663],[35.87904628650327,21.9218401149695],[40.08072837443088,17.073745398129944],[43.18960796592748,12.693051428293815],[45.48413532717365,7.024219124038587],[47.105037766106506,1.4861357910180035],[47.61752634788632,-5.816826499344287],[47.21130220014721,-13.535085306387218],[44.23308770143194,-21.618810374328692],[39.72508215913932,-28.438613630617517]],[.35,.35,.35,.35,.35,.35,.35,.35,.35,.35,.35,.35,.35,.35,.35,.35,.35,.35]],[[[23.174173734157836,-17.49818263783314],[26.412407701809876,-12.599315866256983],[27.556540552681874,-9.493812413890122],[27.74092395398479,-5.990527789134746],[27.463358894574604,-2.0352256925395955],[26.7214779702131,.499534132362212],[25.668574066558925,3.1008261296254673],[24.457817748251024,4.806891850877512],[20.886174883953288,8.928018232759513],[35.87904628650327,21.9218401149695],[40.08072837443088,17.073745398129944],[43.18960796592748,12.693051428293815],[45.48413532717365,7.024219124038587],[47.105037766106506,1.4861357910180035],[47.61752634788632,-5.816826499344287],[47.21130220014721,-13.535085306387218],[44.23308770143194,-21.618810374328692],[39.72508215913932,-28.438613630617517]],[.5249999999999999,.5249999999999999,.5249999999999999,.5249999999999999,.5249999999999999,.5249999999999999,.5249999999999999,.5249999999999999,.5249999999999999,.5249999999999999,.5249999999999999,.5249999999999999,.5249999999999999,.5249999999999999,.5249999999999999,.5249999999999999,.5249999999999999,.5249999999999999]],[[[23.541230171002184,-17.740813163882795],[26.807624395349883,-12.799344978331153],[27.992432444057112,-9.583437417554372],[28.181735700623733,-5.9866755427885865],[27.898960643741646,-1.9571309822187617],[27.137585290629563,.6442348075808408],[26.057145382875564,3.313556932620128],[24.80429358875098,5.0789390061593185],[21.218678080380805,9.216187669663363],[35.87904628650327,21.9218401149695],[40.08072837443088,17.073745398129944],[43.18960796592748,12.693051428293815],[45.48413532717365,7.024219124038587],[47.105037766106506,1.4861357910180035],[47.61752634788632,-5.816826499344287],[47.21130220014721,-13.535085306387218],[44.23308770143194,-21.618810374328692],[39.72508215913932,-28.438613630617517]],[.7,.7,.7,.7,.7,.7,.7,.7,.7,.7,.7,.7,.7,.7,.7,.7,.7,.7]],[[[23.908286607846534,-17.98344368993245],[27.202841088889887,-12.999374090405325],[28.42832433543235,-9.673062421218622],[28.622547447262683,-5.982823296442427],[28.334562392908683,-1.8790362718979272],[27.553692611046028,.7889354827994706],[26.445716699192204,3.5262877356147895],[25.15076942925094,5.350986161441128],[21.55118127680833,9.504357106567213],[35.87904628650327,21.9218401149695],[40.08072837443088,17.073745398129944],[43.18960796592748,12.693051428293815],[45.48413532717365,7.024219124038587],[47.105037766106506,1.4861357910180035],[47.61752634788632,-5.816826499344287],[47.21130220014721,-13.535085306387218],[44.23308770143194,-21.618810374328692],[39.72508215913932,-28.438613630617517]],[.875,.875,.875,.875,.875,.875,.875,.875,.875,.875,.875,.875,.875,.875,.875,.875,.875,.875]],[[[24.275343044690878,-18.226074215982102],[27.59805778242989,-13.199403202479495],[28.864216226807592,-9.762687424882872],[29.063359193901626,-5.978971050096268],[28.77016414207572,-1.8009415615770936],[27.969799931462493,.9336361580180998],[26.834288015508847,3.73901853860945],[25.49724526975089,5.623033316722935],[21.883684473235846,9.792526543471064],[35.87904628650327,21.9218401149695],[40.08072837443088,17.073745398129944],[43.18960796592748,12.693051428293815],[45.48413532717365,7.024219124038587],[47.105037766106506,1.4861357910180035],[47.61752634788632,-5.816826499344287],[47.21130220014721,-13.535085306387218],[44.23308770143194,-21.618810374328692],[39.72508215913932,-28.438613630617517]],[1.0499999999999998,1.0499999999999998,1.0499999999999998,1.0499999999999998,1.0499999999999998,1.0499999999999998,1.0499999999999998,1.0499999999999998,1.0499999999999998,1.0499999999999998,1.0499999999999998,1.0499999999999998,1.0499999999999998,1.0499999999999998,1.0499999999999998,1.0499999999999998,1.0499999999999998,1.0499999999999998]],[[[24.64239948153523,-18.468704742031754],[27.993274475969898,-13.399432314553666],[29.300108118182827,-9.852312428547123],[29.504170940540572,-5.975118803750108],[29.20576589124276,-1.7228468512562598],[28.385907251878955,1.0783368332367287],[27.22285933182549,3.9517493416041107],[25.84372111025085,5.895080472004744],[22.216187669663366,10.080695980374914],[35.87904628650327,21.9218401149695],[40.08072837443088,17.073745398129944],[43.18960796592748,12.693051428293815],[45.48413532717365,7.024219124038587],[47.105037766106506,1.4861357910180035],[47.61752634788632,-5.816826499344287],[47.21130220014721,-13.535085306387218],[44.23308770143194,-21.618810374328692],[39.72508215913932,-28.438613630617517]],[1.2249999999999999,1.2249999999999999,1.2249999999999999,1.2249999999999999,1.2249999999999999,1.2249999999999999,1.2249999999999999,1.2249999999999999,1.2249999999999999,1.2249999999999999,1.2249999999999999,1.2249999999999999,1.2249999999999999,1.2249999999999999,1.2249999999999999,1.2249999999999999,1.2249999999999999,1.2249999999999999]],[[[25.009455918379572,-18.71133526808141],[28.3884911695099,-13.599461426627837],[29.73600000955807,-9.941937432211372],[29.944982687179518,-5.971266557403949],[29.641367640409797,-1.644752140935426],[28.80201457229542,1.223037508455358],[27.61143064814213,4.164480144598771],[26.190196950750806,6.167127627286551],[22.548690866090887,10.368865417278764],[35.87904628650327,21.9218401149695],[40.08072837443088,17.073745398129944],[43.18960796592748,12.693051428293815],[45.48413532717365,7.024219124038587],[47.105037766106506,1.4861357910180035],[47.61752634788632,-5.816826499344287],[47.21130220014721,-13.535085306387218],[44.23308770143194,-21.618810374328692],[39.72508215913932,-28.438613630617517]],[1.4,1.4,1.4,1.4,1.4,1.4,1.4,1.4,1.4,1.4,1.4,1.4,1.4,1.4,1.4,1.4,1.4,1.4]],[[[25.376512355223923,-18.95396579413106],[28.78370786304991,-13.79949053870201],[30.17189190093331,-10.031562435875623],[30.38579443381846,-5.967414311057789],[30.07696938957684,-1.566657430614592],[29.218121892711885,1.3677381836739877],[28.00000196445877,4.377210947593433],[26.536672791250766,6.43917478256836],[22.881194062518407,10.657034854182616],[35.87904628650327,21.9218401149695],[40.08072837443088,17.073745398129944],[43.18960796592748,12.693051428293815],[45.48413532717365,7.024219124038587],[47.105037766106506,1.4861357910180035],[47.61752634788632,-5.816826499344287],[47.21130220014721,-13.535085306387218],[44.23308770143194,-21.618810374328692],[39.72508215913932,-28.438613630617517]],[1.575,1.575,1.575,1.575,1.575,1.575,1.575,1.575,1.575,1.575,1.575,1.575,1.575,1.575,1.575,1.575,1.575,1.575]],[[[25.743568792068267,-19.196596320180717],[29.178924556589912,-13.999519650776179],[30.60778379230855,-10.121187439539872],[30.826606180457407,-5.96356206471163],[30.512571138743873,-1.4885627202937581],[29.634229213128346,1.512438858892617],[28.38857328077541,4.589941750588094],[26.883148631750718,6.711221937850167],[23.213697258945924,10.945204291086466],[35.87904628650327,21.9218401149695],[40.08072837443088,17.073745398129944],[43.18960796592748,12.693051428293815],[45.48413532717365,7.024219124038587],[47.105037766106506,1.4861357910180035],[47.61752634788632,-5.816826499344287],[47.21130220014721,-13.535085306387218],[44.23308770143194,-21.618810374328692],[39.72508215913932,-28.438613630617517]],[1.75,1.75,1.75,1.75,1.75,1.75,1.75,1.75,1.75,1.75,1.75,1.75,1.75,1.75,1.75,1.75,1.75,1.75]],[[[27.578850976290006,-20.409748950428984],[31.15500802428994,-14.999665211147034],[32.78724324918474,-10.569312457861123],[33.03066491365213,-5.944300832980833],[32.690579884579066,-1.0980891686895893],[31.714765815210665,2.235942234985763],[30.33142986235862,5.653595765561398],[28.6155278342505,8.071457714259207],[24.876213241083523,12.386051475605719],[35.87904628650327,21.9218401149695],[40.08072837443088,17.073745398129944],[43.18960796592748,12.693051428293815],[45.48413532717365,7.024219124038587],[47.105037766106506,1.4861357910180035],[47.61752634788632,-5.816826499344287],[47.21130220014721,-13.535085306387218],[44.23308770143194,-21.618810374328692],[39.72508215913932,-28.438613630617517]],[1.9249999999999998,1.9249999999999998,1.9249999999999998,1.9249999999999998,1.9249999999999998,1.9249999999999998,1.9249999999999998,1.9249999999999998,1.9249999999999998,1.9249999999999998,1.9249999999999998,1.9249999999999998,1.9249999999999998,1.9249999999999998,1.9249999999999998,1.9249999999999998,1.9249999999999998,1.9249999999999998]],[[[27.945907413134353,-20.652379476478636],[31.550224717829945,-15.199694323221205],[33.22313514055998,-10.658937461525372],[33.471476660291074,-5.940448586634674],[33.1261816337461,-1.0199944583687552],[32.13087313562713,2.3806429102043927],[30.72000117867526,5.86632656855606],[28.96200367475046,8.343504869541015],[25.208716437511043,12.674220912509568],[35.87904628650327,21.9218401149695],[40.08072837443088,17.073745398129944],[43.18960796592748,12.693051428293815],[45.48413532717365,7.024219124038587],[47.105037766106506,1.4861357910180035],[47.61752634788632,-5.816826499344287],[47.21130220014721,-13.535085306387218],[44.23308770143194,-21.618810374328692],[39.72508215913932,-28.438613630617517]],[2.0999999999999996,2.0999999999999996,2.0999999999999996,2.0999999999999996,2.0999999999999996,2.0999999999999996,2.0999999999999996,2.0999999999999996,2.0999999999999996,2.0999999999999996,2.0999999999999996,2.0999999999999996,2.0999999999999996,2.0999999999999996,2.0999999999999996,2.0999999999999996,2.0999999999999996,2.0999999999999996]],[[[28.3129638499787,-20.89501000252829],[31.945441411369952,-15.399723435295376],[33.659027031935224,-10.748562465189623],[33.912288406930024,-5.9365963402885145],[33.56178338291314,-.9418997480479214],[32.54698045604359,2.5253435854230215],[31.108572494991904,6.0790573715507215],[29.308479515250415,8.615552024822824],[25.541219633938564,12.96239034941342],[35.87904628650327,21.9218401149695],[40.08072837443088,17.073745398129944],[43.18960796592748,12.693051428293815],[45.48413532717365,7.024219124038587],[47.105037766106506,1.4861357910180035],[47.61752634788632,-5.816826499344287],[47.21130220014721,-13.535085306387218],[44.23308770143194,-21.618810374328692],[39.72508215913932,-28.438613630617517]],[2.275,2.275,2.275,2.275,2.275,2.275,2.275,2.275,2.275,2.275,2.275,2.275,2.275,2.275,2.275,2.275,2.275,2.275]],[[[28.680020286823048,-21.137640528577943],[32.340658104909956,-15.599752547369548],[34.09491892331046,-10.838187468853873],[34.35310015356897,-5.932744093942355],[33.997385132080176,-.8638050377270876],[32.96308777646006,2.6700442606416512],[31.497143811308543,6.291788174545381],[29.65495535575037,8.887599180104631],[25.87372283036608,13.25055978631727],[35.87904628650327,21.9218401149695],[40.08072837443088,17.073745398129944],[43.18960796592748,12.693051428293815],[45.48413532717365,7.024219124038587],[47.105037766106506,1.4861357910180035],[47.61752634788632,-5.816826499344287],[47.21130220014721,-13.535085306387218],[44.23308770143194,-21.618810374328692],[39.72508215913932,-28.438613630617517]],[2.4499999999999997,2.4499999999999997,2.4499999999999997,2.4499999999999997,2.4499999999999997,2.4499999999999997,2.4499999999999997,2.4499999999999997,2.4499999999999997,2.4499999999999997,2.4499999999999997,2.4499999999999997,2.4499999999999997,2.4499999999999997,2.4499999999999997,2.4499999999999997,2.4499999999999997,2.4499999999999997]],[[[29.047076723667395,-21.3802710546276],[32.73587479844996,-15.799781659443719],[34.5308108146857,-10.927812472518124],[34.79391190020791,-5.928891847596196],[34.43298688124722,-.7857103274062538],[33.37919509687652,2.81474493586028],[31.885715127625186,6.504518977540043],[30.001431196250326,9.159646335386439],[26.2062260267936,13.53872922322112],[35.87904628650327,21.9218401149695],[40.08072837443088,17.073745398129944],[43.18960796592748,12.693051428293815],[45.48413532717365,7.024219124038587],[47.105037766106506,1.4861357910180035],[47.61752634788632,-5.816826499344287],[47.21130220014721,-13.535085306387218],[44.23308770143194,-21.618810374328692],[39.72508215913932,-28.438613630617517]],[2.625,2.625,2.625,2.625,2.625,2.625,2.625,2.625,2.625,2.625,2.625,2.625,2.625,2.625,2.625,2.625,2.625,2.625]],[[[29.414133160511742,-21.62290158067725],[33.13109149198997,-15.99981077151789],[34.96670270606094,-11.017437476182373],[35.23472364684686,-5.925039601250036],[34.86858863041425,-.70761561708542],[33.79530241729299,2.9594456110789094],[32.274286443941826,6.717249780534703],[30.347907036750286,9.431693490668247],[26.53872922322112,13.826898660124971],[35.87904628650327,21.9218401149695],[40.08072837443088,17.073745398129944],[43.18960796592748,12.693051428293815],[45.48413532717365,7.024219124038587],[47.105037766106506,1.4861357910180035],[47.61752634788632,-5.816826499344287],[47.21130220014721,-13.535085306387218],[44.23308770143194,-21.618810374328692],[39.72508215913932,-28.438613630617517]],[2.8,2.8,2.8,2.8,2.8,2.8,2.8,2.8,2.8,2.8,2.8,2.8,2.8,2.8,2.8,2.8,2.8,2.8]],[[[29.78118959735609,-21.865532106726906],[33.52630818552997,-16.19983988359206],[35.40259459743618,-11.107062479846624],[35.6755353934858,-5.921187354903877],[35.30419037958129,-.6295209067645862],[34.211409737709445,3.1041462862975386],[32.66285776025847,6.929980583529364],[30.69438287725024,9.703740645950056],[26.871232419648642,14.115068097028821],[35.87904628650327,21.9218401149695],[40.08072837443088,17.073745398129944],[43.18960796592748,12.693051428293815],[45.48413532717365,7.024219124038587],[47.105037766106506,1.4861357910180035],[47.61752634788632,-5.816826499344287],[47.21130220014721,-13.535085306387218],[44.23308770143194,-21.618810374328692],[39.72508215913932,-28.438613630617517]],[2.9749999999999996,2.9749999999999996,2.9749999999999996,2.9749999999999996,2.9749999999999996,2.9749999999999996,2.9749999999999996,2.9749999999999996,2.9749999999999996,2.9749999999999996,2.9749999999999996,2.9749999999999996,2.9749999999999996,2.9749999999999996,2.9749999999999996,2.9749999999999996,2.9749999999999996,2.9749999999999996]],[[[30.148246034200437,-22.10816263277656],[33.92152487906998,-16.399868995666232],[35.83848648881142,-11.196687483510875],[36.116347140124745,-5.917335108557718],[35.739792128748334,-.5514261964437523],[34.62751705812591,3.2488469615161684],[33.05142907657511,7.1427113865240255],[31.040858717750197,9.975787801231863],[27.203735616076163,14.403237533932671],[35.87904628650327,21.9218401149695],[40.08072837443088,17.073745398129944],[43.18960796592748,12.693051428293815],[45.48413532717365,7.024219124038587],[47.105037766106506,1.4861357910180035],[47.61752634788632,-5.816826499344287],[47.21130220014721,-13.535085306387218],[44.23308770143194,-21.618810374328692],[39.72508215913932,-28.438613630617517]],[3.15,3.15,3.15,3.15,3.15,3.15,3.15,3.15,3.15,3.15,3.15,3.15,3.15,3.15,3.15,3.15,3.15,3.15]],[[[30.515302471044784,-22.35079315882621],[34.316741572609985,-16.5998981077404],[36.27437838018666,-11.286312487175124],[36.557158886763695,-5.913482862211558],[36.17539387791537,-.4733314861229185],[35.043624378542376,3.393547636734797],[33.440000392891754,7.355442189518686],[31.387334558250153,10.247834956513671],[27.53623881250368,14.691406970836523],[35.87904628650327,21.9218401149695],[40.08072837443088,17.073745398129944],[43.18960796592748,12.693051428293815],[45.48413532717365,7.024219124038587],[47.105037766106506,1.4861357910180035],[47.61752634788632,-5.816826499344287],[47.21130220014721,-13.535085306387218],[44.23308770143194,-21.618810374328692],[39.72508215913932,-28.438613630617517]],[3.3249999999999997,3.3249999999999997,3.3249999999999997,3.3249999999999997,3.3249999999999997,3.3249999999999997,3.3249999999999997,3.3249999999999997,3.3249999999999997,3.3249999999999997,3.3249999999999997,3.3249999999999997,3.3249999999999997,3.3249999999999997,3.3249999999999997,3.3249999999999997,3.3249999999999997,3.3249999999999997]],[[[30.88235890788913,-22.593423684875866],[34.71195826614999,-16.799927219814574],[36.710270271561896,-11.375937490839375],[36.99797063340264,-5.909630615865399],[36.61099562708241,-.3952367758020846],[35.45973169895884,3.5382483119534265],[33.82857170920839,7.568172992513348],[31.73381039875011,10.519882111795479],[27.8687420089312,14.979576407740373],[35.87904628650327,21.9218401149695],[40.08072837443088,17.073745398129944],[43.18960796592748,12.693051428293815],[45.48413532717365,7.024219124038587],[47.105037766106506,1.4861357910180035],[47.61752634788632,-5.816826499344287],[47.21130220014721,-13.535085306387218],[44.23308770143194,-21.618810374328692],[39.72508215913932,-28.438613630617517]],[3.5,3.5,3.5,3.5,3.5,3.5,3.5,3.5,3.5,3.5,3.5,3.5,3.5,3.5,3.5,3.5,3.5,3.5]],[[[39.72508215913932,-28.438613630617517],[44.23308770143194,-21.618810374328692],[48.94874143117064,-24.005521370668234],[44.1047328260321,-31.333636952800887]],[3.5,3.499999999999997,0,0]],[[[44.23308770143194,-21.618810374328692],[47.21130220014721,-13.535085306387218],[52.412284994965404,-14.604474554653839],[48.94874143117064,-24.005521370668234]],[3.5,3.5,23314683517128287e-31,11657341758564144e-31]],[[[47.21130220014721,-13.535085306387218],[47.61752634788632,-5.816826499344287],[52.87721196119191,-5.77086219635034],[52.412284994965404,-14.604474554653839]],[3.5,3.4999999999999982,0,0]],[[[47.61752634788632,-5.816826499344287],[47.105037766106506,1.4861357910180035],[52.302558636849575,2.4179476755279525],[52.87721196119191,-5.77086219635034]],[3.5,3.5,3497202527569243e-30,23314683517128287e-31]],[[[47.105037766106506,1.4861357910180035],[45.48413532717365,7.024219124038587],[50.44905221850646,8.750761271533595],[52.302558636849575,2.4179476755279525]],[3.5,3.5,0,0]],[[[45.48413532717365,7.024219124038587],[43.18960796592748,12.693051428293815],[47.82597026288741,15.231316691298293],[50.44905221850646,8.750761271533595]],[3.5,3.4999999999999996,0,0]],[[[43.18960796592748,12.693051428293815],[40.08072837443088,17.073745398129944],[44.214815107669,20.319762591833335],[47.82597026288741,15.231316691298293]],[3.5,3.499999999999997,0,0]],[[[40.08072837443088,17.073745398129944],[35.87904628650327,21.9218401149695],[39.84641397114981,25.360225441663168],[44.214815107669,20.319762591833335]],[3.5,3.4999999999999996,7771561172376096e-31,1942890293094024e-30]]]};var x1=[["\u5317\u6821\u95E8",-81,-100],["\u6559\u5B66\u533A",124,-37],["\u7530\u5F84\u573A",Kt.x,Kt.z-20],["\u793C\u5802",4,-57],["\u7BEE\u7403\u573A",-59,-51],["\u67B6\u7A7A\u7403\u573A",-57,30],["\u4F53\u80B2\u9986",-17,47],["\u9C7C\u5858",-19,-4],[se[0][0],xt.x-13,20],["\u5929\u6587\u53F0",29,26],["\u9AD8\u4E00\u697C",78,-18],["\u5B9E\u9A8C\u697C",138,-13],["\u9AD8\u4E8C\u697C",106,22],["\u9AD8\u4E09\u697C",102,64],["\u56FE\u4E66\u9986",47,85],["\u5B66\u751F\u996D\u5802",52,132],["\u5BBF\u820D\u533A",138,104]],ua=o=>ye(o)||o.kind==="arc"||o.kind==="bridge"||Le(o),Pn=o=>[...o,o[0]],Mi=o=>[1,-1].flatMap(t=>Array.from({length:41},(e,n)=>{let i=n*Math.PI/40;return[Kt.x+t*o*Math.cos(i),Kt.z+t*(43.2+o*Math.sin(i))]}));function y1(o){for(let[t,e]of je.terrain)for(let n=2;n<=Math.max(...e);n+=2){let i=[];for(let s=0;s<3;s++){let r=(s+1)%3;if(e[s]<n==e[r]<n)continue;let a=(n-e[s])/(e[r]-e[s]);i.push(t[s].map((l,h)=>l+(t[r][h]-l)*a))}i.length===2&&o(i,"#c2e28566",.43)}}function v1(o,t,e,n){let i="#688283",s="#bbded4",r=(u,d,f,p,_)=>{o.beginPath(),o.arc(u,d,f,0,2*Math.PI),o.strokeStyle=p,o.lineWidth=_,o.stroke()};if(n){o.save(),o.beginPath();for(let[u,d]of lt.boundary)o.lineTo(u,d);o.closePath(),o.clip(),y1(e),o.restore()}e(St,i,6.4),e(St,"#c9d8aa",.75);for(let u of lt.buildings.filter(ua))t(u.points,ye(u)?"#357575":"#709695b0"),o.setLineDash([2,1]),e(Pn(u.points),s,.65),o.setLineDash([]);for(let u=0;u<In.count;u+=n?3:6){let[d]=je.steps[u];e(d.slice(0,d.length/2),"#e9c698",n?.52:1)}if(r(26,15.8,3.8,s,1),r(xt.x,xt.z,11,i,3),r(xt.x,xt.z,9.3,s,.45),r(xt.x,xt.z,1.65,"#edbd70",3.2),o.save(),o.translate($t.x,$t.z),o.rotate(-at),o.fillStyle=s,o.fillRect(3.8,1.9,6.4,4.4),o.fillRect(.81,.2,2.88,6.3),o.restore(),n){for(let p of[39.2,42.4])e(Pn(Mi(p)),"#efdcc562",.34);let{x:u,z:d}=Kt,f=[[u-34,d-53.6],[u+34,d-53.6],[u+34,d+53.6],[u-34,d+53.6]];e(Pn(f),s,.47),e([[u-34,d],[u+34,d]],s,.47),r(u,d,9.15,s,.47);for(let p of[-19,-3.8,14.7,30.5,46.3])e([[-70.5,p-7],[-45.9,p-7],[-45.9,p+7],[-70.5,p+7],[-70.5,p-7]],"#8ccdc1",.45),e([[-58.2,p-7],[-58.2,p+7]],"#8ccdc1",.45),r(-58.2,p,1.65,"#8ccdc1",.45)}e(Pn(Mi(45.6)),"#e2b294",.7),e(Pn(Mi(36)),"#e2b294",.7);for(let u of fa)e(Pn(u),s,.45);e(Kr,i,3.24),e(Vt,"#8fbeba",.9);let{west:a,east:l,z:h,width:c}=ve;e([[-79,h],[-8,h]],"#34524f",c+1.4),e([[-79,h],[-8,h]],"#91a596",c),e([[a,h],[l,h]],s,c)}var fa=lt.courts.map((o,t)=>na[t]??o),M1={...lt,track:Mi(46),pitch:Mi(36),courts:fa,detail:v1,buildings:lt.buildings.filter(o=>!ua(o)),roads:[...lt.roads.filter((o,t)=>t!==2),{points:[[-11,-29],[-40,-24],[-69,-31],[-79,-30]],width:5},{points:[[21,16],[42,30],[56,31]],width:8},{points:[[28,10],[32,1],[50,-6]],width:6},{points:[[71.3,71.9],[69.5,56]],width:4.5}]},S1=ko(M1,x1);var tf=[[20,.08,-9],-1],ef=[[se[0][1],.08,se[0][2]],at],Fs=ra(),nf=(o,t)=>Fs.groundHeight(o,t)+.08;function b1(){let o=[],t=[];for(let[n,i]of[...je.terrain,...je.steps]){let s=o.length/3;for(let[a,[l,h]]of n.entries())o.push(l,i[a]+.08,h);let r=n.map(([a,l])=>new k(a,-l));for(let[a,l,h]of Bt.triangulateShape(r,[]))t.push(s+a,s+l,s+h)}let e=new _t;return e.setAttribute("position",new st(o,3)),e.setIndex(t),e.computeBoundingBox(),{o:{geometry:e,matrixWorld:new pt},box:e.boundingBox}}function sf(){let o=new Zn,t=Xo(o);la(t,Fs),aa(t,Fs),ha(t,Fs,o),t.finish(),o.updateMatrixWorld(!0),o.traverse(n=>{n.matrixAutoUpdate=!1});let e=zo(je);return e.solid.push(b1()),{scene:o,geometry:e,update(){}}}export{sf as build,ef as casualSpawn,nf as groundHeight,h1 as locationName,se as places,S1 as radar,tf as spawn};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
