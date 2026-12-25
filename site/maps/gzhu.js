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
var Xn=0,js=1;var Vi=1;var Hi=100;var Gi=204,Wi=205;var ls=0,cs=1,hs=2,Ke=3,us=4,ds=5,fs=6,ps=7,ms=0;var gs=300;var Qe=1e3,qe=1001,Xi=1002,qi=1003;var tr=1006;var er=1008;var nr=1009;var _s=1015;var ir=1023;var sr=1028;var je=2300,qn=2301,Gn=2302,Yi=2400,Zi=2401,Ji=2402;var rr=0;var xs="",dt="srgb",$i="srgb-linear",Ki="linear",Wn="srgb";var le=7680;var Qi=519;var ji=35044;var Ye=2e3,ts=2001;var ce=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}},at=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wc=Math.PI/180,Ir=180/Math.PI;function Ue(){let o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(at[o&255]+at[o>>8&255]+at[o>>16&255]+at[o>>24&255]+"-"+at[t&255]+at[t>>8&255]+"-"+at[t>>16&15|64]+at[t>>24&255]+"-"+at[e&63|128]+at[e>>8&255]+"-"+at[e>>16&255]+at[e>>24&255]+at[n&255]+at[n>>8&255]+at[n>>16&255]+at[n>>24&255]).toLowerCase()}function H(o,t,e){return Math.max(t,Math.min(e,o))}function Pr(o,t){return(o%t+t)%t}function _i(o,t,e){return(1-e)*o+e*t}function ze(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function ut(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}var I=class o{constructor(t=0,e=0){o.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=H(this.x,t.x,e.x),this.y=H(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=H(this.x,t,e),this.y=H(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(H(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rt=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let l=n[i+0],h=n[i+1],c=n[i+2],u=n[i+3],f=s[r+0],d=s[r+1],p=s[r+2],m=s[r+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=m;return}if(u!==m||l!==f||h!==d||c!==p){let g=1-a,y=l*f+h*d+c*p+u*m,x=y>=0?1:-1,v=1-y*y;if(v>Number.EPSILON){let S=Math.sqrt(v),T=Math.atan2(S,y*x);g=Math.sin(g*T)/S,a=Math.sin(a*T)/S}let _=a*x;if(l=l*g+f*_,h=h*g+d*_,c=c*g+p*_,u=u*g+m*_,g===1-a){let S=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=S,h*=S,c*=S,u*=S}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,r){let a=n[i],l=n[i+1],h=n[i+2],c=n[i+3],u=s[r],f=s[r+1],d=s[r+2],p=s[r+3];return t[e]=a*p+c*u+l*d-h*f,t[e+1]=l*p+c*f+h*u-a*d,t[e+2]=h*p+c*d+a*f-l*u,t[e+3]=c*p-a*u-l*f-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,h=a(n/2),c=a(i/2),u=a(s/2),f=l(n/2),d=l(i/2),p=l(s/2);switch(r){case"XYZ":this._x=f*c*u+h*d*p,this._y=h*d*u-f*c*p,this._z=h*c*p+f*d*u,this._w=h*c*u-f*d*p;break;case"YXZ":this._x=f*c*u+h*d*p,this._y=h*d*u-f*c*p,this._z=h*c*p-f*d*u,this._w=h*c*u+f*d*p;break;case"ZXY":this._x=f*c*u-h*d*p,this._y=h*d*u+f*c*p,this._z=h*c*p+f*d*u,this._w=h*c*u-f*d*p;break;case"ZYX":this._x=f*c*u-h*d*p,this._y=h*d*u+f*c*p,this._z=h*c*p-f*d*u,this._w=h*c*u+f*d*p;break;case"YZX":this._x=f*c*u+h*d*p,this._y=h*d*u+f*c*p,this._z=h*c*p-f*d*u,this._w=h*c*u-f*d*p;break;case"XZY":this._x=f*c*u-h*d*p,this._y=h*d*u-f*c*p,this._z=h*c*p+f*d*u,this._w=h*c*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],h=e[2],c=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-l)*d,this._y=(s-h)*d,this._z=(r-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(c-l)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+h)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-h)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(r-i)/d,this._x=(s+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(H(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+r*a+i*h-s*l,this._y=i*c+r*l+s*a-n*h,this._z=s*c+r*h+n*l-i*a,this._w=r*c-n*a-i*l-s*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*r+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),u=Math.sin((1-e)*c)/h,f=Math.sin(e*c)/h;return this._w=r*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},M=class o{constructor(t=0,e=0,n=0){o.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ls.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ls.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,l=t.w,h=2*(r*i-a*n),c=2*(a*e-s*i),u=2*(s*n-r*e);return this.x=e+l*h+r*u-a*c,this.y=n+l*c+a*h-s*u,this.z=i+l*u+s*c-r*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=H(this.x,t.x,e.x),this.y=H(this.y,t.y,e.y),this.z=H(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=H(this.x,t,e),this.y=H(this.y,t,e),this.z=H(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xi.copy(this).projectOnVector(t),this.sub(xi)}reflect(t){return this.sub(xi.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(H(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xi=new M,Ls=new Rt,k=class o{constructor(t,e,n,i,s,r,a,l,h){o.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,h)}set(t,e,n,i,s,r,a,l,h){let c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=s,c[5]=l,c[6]=n,c[7]=r,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],l=n[6],h=n[1],c=n[4],u=n[7],f=n[2],d=n[5],p=n[8],m=i[0],g=i[3],y=i[6],x=i[1],v=i[4],_=i[7],S=i[2],T=i[5],w=i[8];return s[0]=r*m+a*x+l*S,s[3]=r*g+a*v+l*T,s[6]=r*y+a*_+l*w,s[1]=h*m+c*x+u*S,s[4]=h*g+c*v+u*T,s[7]=h*y+c*_+u*w,s[2]=f*m+d*x+p*S,s[5]=f*g+d*v+p*T,s[8]=f*y+d*_+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*r*c-e*a*h-n*s*c+n*a*l+i*s*h-i*r*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=c*r-a*h,f=a*l-c*s,d=h*s-r*l,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=u*m,t[1]=(i*h-c*n)*m,t[2]=(a*n-i*r)*m,t[3]=f*m,t[4]=(c*e-i*l)*m,t[5]=(i*s-a*e)*m,t[6]=d*m,t[7]=(n*l-h*e)*m,t[8]=(r*e-n*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){let l=Math.cos(s),h=Math.sin(s);return this.set(n*l,n*h,-n*(l*r+h*a)+r+t,-i*h,i*l,-i*(-h*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(yi.makeScale(t,e)),this}rotate(t){return this.premultiply(yi.makeRotation(-t)),this}translate(t,e){return this.premultiply(yi.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yi=new k;function or(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function es(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}var Ds={};function ns(o){o in Ds||(Ds[o]=!0,console.warn(o))}var Us=new k().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ns=new k().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lr(){let o={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Wn&&(i.r=Gt(i.r),i.g=Gt(i.g),i.b=Gt(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Wn&&(i.r=Ae(i.r),i.g=Ae(i.g),i.b=Ae(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===xs?Ki:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return ns("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return ns("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[$i]:{primaries:t,whitePoint:n,transfer:Ki,toXYZ:Us,fromXYZ:Ns,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dt},outputColorSpaceConfig:{drawingBufferColorSpace:dt}},[dt]:{primaries:t,whitePoint:n,transfer:Wn,toXYZ:Us,fromXYZ:Ns,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dt}}}),o}var St=Lr();function Gt(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Ae(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}var ge,Yn=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ge===void 0&&(ge=es("canvas")),ge.width=t.width,ge.height=t.height;let i=ge.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ge}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=es("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Gt(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gt(e[n]/255)*255):e[n]=Gt(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dr=0,Zn=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dr++}),this.uuid=Ue(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(vi(i[r].image)):s.push(vi(i[r]))}else s=vi(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function vi(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Yn.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ur=0,Mi=new M,te=class o extends ce{constructor(t=o.DEFAULT_IMAGE,e=o.DEFAULT_MAPPING,n=qe,i=qe,s=tr,r=er,a=ir,l=nr,h=o.DEFAULT_ANISOTROPY,c=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ur++}),this.uuid=Ue(),this.name="",this.source=new Zn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new I(0,0),this.repeat=new I(1,1),this.center=new I(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new k,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mi).x}get height(){return this.source.getSize(Mi).y}get depth(){return this.source.getSize(Mi).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gs)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qe:t.x=t.x-Math.floor(t.x);break;case qe:t.x=t.x<0?0:1;break;case Xi:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qe:t.y=t.y-Math.floor(t.y);break;case qe:t.y=t.y<0?0:1;break;case Xi:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};te.DEFAULT_IMAGE=null;te.DEFAULT_MAPPING=gs;te.DEFAULT_ANISOTROPY=1;var Ce=class o{constructor(t=0,e=0,n=0,i=1){o.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,h=l[0],c=l[4],u=l[8],f=l[1],d=l[5],p=l[9],m=l[2],g=l[6],y=l[10];if(Math.abs(c-f)<.01&&Math.abs(u-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+m)<.1&&Math.abs(p+g)<.1&&Math.abs(h+d+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(h+1)/2,_=(d+1)/2,S=(y+1)/2,T=(c+f)/4,w=(u+m)/4,b=(p+g)/4;return v>_&&v>S?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=T/n,s=w/n):_>S?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=T/i,s=b/i):S<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(S),n=w/s,i=b/s),this.set(n,i,s,e),this}let x=Math.sqrt((g-p)*(g-p)+(u-m)*(u-m)+(f-c)*(f-c));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(u-m)/x,this.z=(f-c)/x,this.w=Math.acos((h+d+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=H(this.x,t.x,e.x),this.y=H(this.y,t.y,e.y),this.z=H(this.z,t.z,e.z),this.w=H(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=H(this.x,t,e),this.y=H(this.y,t,e),this.z=H(this.z,t,e),this.w=H(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Dt=class{constructor(t=new M(1/0,1/0,1/0),e=new M(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Et.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Et.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Et.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Et):Et.fromBufferAttribute(s,r),Et.applyMatrix4(t.matrixWorld),this.expandByPoint(Et);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sn.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sn.copy(n.boundingBox)),Sn.applyMatrix4(t.matrixWorld),this.union(Sn)}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Et),Et.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ke),bn.subVectors(this.max,ke),_e.subVectors(t.a,ke),xe.subVectors(t.b,ke),ye.subVectors(t.c,ke),Zt.subVectors(xe,_e),Jt.subVectors(ye,xe),re.subVectors(_e,ye);let e=[0,-Zt.z,Zt.y,0,-Jt.z,Jt.y,0,-re.z,re.y,Zt.z,0,-Zt.x,Jt.z,0,-Jt.x,re.z,0,-re.x,-Zt.y,Zt.x,0,-Jt.y,Jt.x,0,-re.y,re.x,0];return!Si(e,_e,xe,ye,bn)||(e=[1,0,0,0,1,0,0,0,1],!Si(e,_e,xe,ye,bn))?!1:(Tn.crossVectors(Zt,Jt),e=[Tn.x,Tn.y,Tn.z],Si(e,_e,xe,ye,bn))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Et).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Et).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bt),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Bt=[new M,new M,new M,new M,new M,new M,new M,new M],Et=new M,Sn=new Dt,_e=new M,xe=new M,ye=new M,Zt=new M,Jt=new M,re=new M,ke=new M,bn=new M,Tn=new M,oe=new M;function Si(o,t,e,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){oe.fromArray(o,s);let a=i.x*Math.abs(oe.x)+i.y*Math.abs(oe.y)+i.z*Math.abs(oe.z),l=t.dot(oe),h=e.dot(oe),c=n.dot(oe);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var Nr=new Dt,Ve=new M,bi=new M,Wt=class{constructor(t=new M,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Nr.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ve.subVectors(t,this.center);let e=Ve.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ve,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bi.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ve.copy(t.center).add(bi)),this.expandByPoint(Ve.copy(t.center).sub(bi))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zt=new M,Ti=new M,wn=new M,$t=new M,wi=new M,En=new M,Ei=new M,Jn=class{constructor(t=new M,e=new M(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zt)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zt.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zt.copy(this.origin).addScaledVector(this.direction,e),zt.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ti.copy(t).add(e).multiplyScalar(.5),wn.copy(e).sub(t).normalize(),$t.copy(this.origin).sub(Ti);let s=t.distanceTo(e)*.5,r=-this.direction.dot(wn),a=$t.dot(this.direction),l=-$t.dot(wn),h=$t.lengthSq(),c=Math.abs(1-r*r),u,f,d,p;if(c>0)if(u=r*l-a,f=r*a-l,p=s*c,u>=0)if(f>=-p)if(f<=p){let m=1/c;u*=m,f*=m,d=u*(u+r*f+2*a)+f*(r*u+f+2*l)+h}else f=s,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+h;else f=-s,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+h;else f<=-p?(u=Math.max(0,-(-r*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+h):f<=p?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+h):(u=Math.max(0,-(r*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+h);else f=r>0?-s:s,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ti).addScaledVector(wn,f),d}intersectSphere(t,e){zt.subVectors(t.center,this.origin);let n=zt.dot(this.direction),i=zt.dot(zt)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,i=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,i=(t.min.x-f.x)*h),c>=0?(s=(t.min.y-f.y)*c,r=(t.max.y-f.y)*c):(s=(t.max.y-f.y)*c,r=(t.min.y-f.y)*c),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,zt)!==null}intersectTriangle(t,e,n,i,s){wi.subVectors(e,t),En.subVectors(n,t),Ei.crossVectors(wi,En);let r=this.direction.dot(Ei),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;$t.subVectors(this.origin,t);let l=a*this.direction.dot(En.crossVectors($t,En));if(l<0)return null;let h=a*this.direction.dot(wi.cross($t));if(h<0||l+h>r)return null;let c=-a*$t.dot(Ei);return c<0?null:this.at(c/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class o{constructor(t,e,n,i,s,r,a,l,h,c,u,f,d,p,m,g){o.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,h,c,u,f,d,p,m,g)}set(t,e,n,i,s,r,a,l,h,c,u,f,d,p,m,g){let y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=i,y[1]=s,y[5]=r,y[9]=a,y[13]=l,y[2]=h,y[6]=c,y[10]=u,y[14]=f,y[3]=d,y[7]=p,y[11]=m,y[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new o().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ve.setFromMatrixColumn(t,0).length(),s=1/ve.setFromMatrixColumn(t,1).length(),r=1/ve.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),h=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=r*c,d=r*u,p=a*c,m=a*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=d+p*h,e[5]=f-m*h,e[9]=-a*l,e[2]=m-f*h,e[6]=p+d*h,e[10]=r*l}else if(t.order==="YXZ"){let f=l*c,d=l*u,p=h*c,m=h*u;e[0]=f+m*a,e[4]=p*a-d,e[8]=r*h,e[1]=r*u,e[5]=r*c,e[9]=-a,e[2]=d*a-p,e[6]=m+f*a,e[10]=r*l}else if(t.order==="ZXY"){let f=l*c,d=l*u,p=h*c,m=h*u;e[0]=f-m*a,e[4]=-r*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=r*c,e[9]=m-f*a,e[2]=-r*h,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){let f=r*c,d=r*u,p=a*c,m=a*u;e[0]=l*c,e[4]=p*h-d,e[8]=f*h+m,e[1]=l*u,e[5]=m*h+f,e[9]=d*h-p,e[2]=-h,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){let f=r*l,d=r*h,p=a*l,m=a*h;e[0]=l*c,e[4]=m-f*u,e[8]=p*u+d,e[1]=u,e[5]=r*c,e[9]=-a*c,e[2]=-h*c,e[6]=d*u+p,e[10]=f-m*u}else if(t.order==="XZY"){let f=r*l,d=r*h,p=a*l,m=a*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=f*u+m,e[5]=r*c,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*c,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fr,t,Or)}lookAt(t,e,n){let i=this.elements;return mt.subVectors(t,e),mt.lengthSq()===0&&(mt.z=1),mt.normalize(),Kt.crossVectors(n,mt),Kt.lengthSq()===0&&(Math.abs(n.z)===1?mt.x+=1e-4:mt.z+=1e-4,mt.normalize(),Kt.crossVectors(n,mt)),Kt.normalize(),An.crossVectors(mt,Kt),i[0]=Kt.x,i[4]=An.x,i[8]=mt.x,i[1]=Kt.y,i[5]=An.y,i[9]=mt.y,i[2]=Kt.z,i[6]=An.z,i[10]=mt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],l=n[8],h=n[12],c=n[1],u=n[5],f=n[9],d=n[13],p=n[2],m=n[6],g=n[10],y=n[14],x=n[3],v=n[7],_=n[11],S=n[15],T=i[0],w=i[4],b=i[8],A=i[12],E=i[1],D=i[5],F=i[9],B=i[13],V=i[2],O=i[6],J=i[10],tt=i[14],Tt=i[3],Q=i[7],et=i[11],j=i[15];return s[0]=r*T+a*E+l*V+h*Tt,s[4]=r*w+a*D+l*O+h*Q,s[8]=r*b+a*F+l*J+h*et,s[12]=r*A+a*B+l*tt+h*j,s[1]=c*T+u*E+f*V+d*Tt,s[5]=c*w+u*D+f*O+d*Q,s[9]=c*b+u*F+f*J+d*et,s[13]=c*A+u*B+f*tt+d*j,s[2]=p*T+m*E+g*V+y*Tt,s[6]=p*w+m*D+g*O+y*Q,s[10]=p*b+m*F+g*J+y*et,s[14]=p*A+m*B+g*tt+y*j,s[3]=x*T+v*E+_*V+S*Tt,s[7]=x*w+v*D+_*O+S*Q,s[11]=x*b+v*F+_*J+S*et,s[15]=x*A+v*B+_*tt+S*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],l=t[9],h=t[13],c=t[2],u=t[6],f=t[10],d=t[14],p=t[3],m=t[7],g=t[11],y=t[15];return p*(+s*l*u-i*h*u-s*a*f+n*h*f+i*a*d-n*l*d)+m*(+e*l*d-e*h*f+s*r*f-i*r*d+i*h*c-s*l*c)+g*(+e*h*u-e*a*d-s*r*u+n*r*d+s*a*c-n*h*c)+y*(-i*a*c-e*l*u+e*a*f+i*r*u-n*r*f+n*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=t[9],f=t[10],d=t[11],p=t[12],m=t[13],g=t[14],y=t[15],x=u*g*h-m*f*h+m*l*d-a*g*d-u*l*y+a*f*y,v=p*f*h-c*g*h-p*l*d+r*g*d+c*l*y-r*f*y,_=c*m*h-p*u*h+p*a*d-r*m*d-c*a*y+r*u*y,S=p*u*l-c*m*l-p*a*f+r*m*f+c*a*g-r*u*g,T=e*x+n*v+i*_+s*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return t[0]=x*w,t[1]=(m*f*s-u*g*s-m*i*d+n*g*d+u*i*y-n*f*y)*w,t[2]=(a*g*s-m*l*s+m*i*h-n*g*h-a*i*y+n*l*y)*w,t[3]=(u*l*s-a*f*s-u*i*h+n*f*h+a*i*d-n*l*d)*w,t[4]=v*w,t[5]=(c*g*s-p*f*s+p*i*d-e*g*d-c*i*y+e*f*y)*w,t[6]=(p*l*s-r*g*s-p*i*h+e*g*h+r*i*y-e*l*y)*w,t[7]=(r*f*s-c*l*s+c*i*h-e*f*h-r*i*d+e*l*d)*w,t[8]=_*w,t[9]=(p*u*s-c*m*s-p*n*d+e*m*d+c*n*y-e*u*y)*w,t[10]=(r*m*s-p*a*s+p*n*h-e*m*h-r*n*y+e*a*y)*w,t[11]=(c*a*s-r*u*s-c*n*h+e*u*h+r*n*d-e*a*d)*w,t[12]=S*w,t[13]=(c*m*i-p*u*i+p*n*f-e*m*f-c*n*g+e*u*g)*w,t[14]=(p*a*i-r*m*i-p*n*l+e*m*l+r*n*g-e*a*g)*w,t[15]=(r*u*i-c*a*i+c*n*l-e*u*l-r*n*f+e*a*f)*w,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,l=t.z,h=s*r,c=s*a;return this.set(h*r+n,h*a-i*l,h*l+i*a,0,h*a+i*l,c*a+n,c*l-i*r,0,h*l-i*a,c*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,h=s+s,c=r+r,u=a+a,f=s*h,d=s*c,p=s*u,m=r*c,g=r*u,y=a*u,x=l*h,v=l*c,_=l*u,S=n.x,T=n.y,w=n.z;return i[0]=(1-(m+y))*S,i[1]=(d+_)*S,i[2]=(p-v)*S,i[3]=0,i[4]=(d-_)*T,i[5]=(1-(f+y))*T,i[6]=(g+x)*T,i[7]=0,i[8]=(p+v)*w,i[9]=(g-x)*w,i[10]=(1-(f+m))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=ve.set(i[0],i[1],i[2]).length(),r=ve.set(i[4],i[5],i[6]).length(),a=ve.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],At.copy(this);let h=1/s,c=1/r,u=1/a;return At.elements[0]*=h,At.elements[1]*=h,At.elements[2]*=h,At.elements[4]*=c,At.elements[5]*=c,At.elements[6]*=c,At.elements[8]*=u,At.elements[9]*=u,At.elements[10]*=u,e.setFromRotationMatrix(At),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,i,s,r,a=Ye,l=!1){let h=this.elements,c=2*s/(e-t),u=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),p,m;if(l)p=s/(r-s),m=r*s/(r-s);else if(a===Ye)p=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(a===ts)p=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=u,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=m,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=Ye,l=!1){let h=this.elements,c=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),p,m;if(l)p=1/(r-s),m=r/(r-s);else if(a===Ye)p=-2/(r-s),m=-(r+s)/(r-s);else if(a===ts)p=-1/(r-s),m=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=u,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=p,h[14]=m,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ve=new M,At=new ot,Fr=new M(0,0,0),Or=new M(1,1,1),Kt=new M,An=new M,mt=new M,Fs=new ot,Os=new Rt,Xt=class o{constructor(t=0,e=0,n=0,i=o.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],a=i[8],l=i[1],h=i[5],c=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-H(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(H(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(H(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-H(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fs.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fs,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Os.setFromEuler(this),this.setFromQuaternion(Os,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xt.DEFAULT_ORDER="XYZ";var $n=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Br=0,Bs=new M,Me=new Rt,kt=new ot,Cn=new M,He=new M,zr=new M,kr=new Rt,zs=new M(1,0,0),ks=new M(0,1,0),Vs=new M(0,0,1),Hs={type:"added"},Vr={type:"removed"},Se={type:"childadded",child:null},Ai={type:"childremoved",child:null},It=class o extends ce{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Br++}),this.uuid=Ue(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=o.DEFAULT_UP.clone();let t=new M,e=new Xt,n=new Rt,i=new M(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ot},normalMatrix:{value:new k}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=o.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=o.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $n,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Me.setFromAxisAngle(t,e),this.quaternion.multiply(Me),this}rotateOnWorldAxis(t,e){return Me.setFromAxisAngle(t,e),this.quaternion.premultiply(Me),this}rotateX(t){return this.rotateOnAxis(zs,t)}rotateY(t){return this.rotateOnAxis(ks,t)}rotateZ(t){return this.rotateOnAxis(Vs,t)}translateOnAxis(t,e){return Bs.copy(t).applyQuaternion(this.quaternion),this.position.add(Bs.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zs,t)}translateY(t){return this.translateOnAxis(ks,t)}translateZ(t){return this.translateOnAxis(Vs,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kt.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Cn.copy(t):Cn.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),He.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kt.lookAt(He,Cn,this.up):kt.lookAt(Cn,He,this.up),this.quaternion.setFromRotationMatrix(kt),i&&(kt.extractRotation(i.matrixWorld),Me.setFromRotationMatrix(kt),this.quaternion.premultiply(Me.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hs),Se.child=t,this.dispatchEvent(Se),Se.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vr),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kt.multiply(t.parent.matrixWorld)),t.applyMatrix4(kt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hs),Se.child=t,this.dispatchEvent(Se),Se.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(He,t,zr),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(He,kr,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=r(t.geometries),l=r(t.materials),h=r(t.textures),c=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),p=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};It.DEFAULT_UP=new M(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ct=new M,Vt=new M,Ci=new M,Ht=new M,be=new M,Te=new M,Gs=new M,Ri=new M,Ii=new M,Pi=new M,Li=new Ce,Di=new Ce,Ui=new Ce,jt=class o{constructor(t=new M,e=new M,n=new M){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ct.subVectors(t,e),i.cross(Ct);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Ct.subVectors(i,e),Vt.subVectors(n,e),Ci.subVectors(t,e);let r=Ct.dot(Ct),a=Ct.dot(Vt),l=Ct.dot(Ci),h=Vt.dot(Vt),c=Vt.dot(Ci),u=r*h-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(h*l-a*c)*f,p=(r*c-a*l)*f;return s.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ht)===null?!1:Ht.x>=0&&Ht.y>=0&&Ht.x+Ht.y<=1}static getInterpolation(t,e,n,i,s,r,a,l){return this.getBarycoord(t,e,n,i,Ht)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ht.x),l.addScaledVector(r,Ht.y),l.addScaledVector(a,Ht.z),l)}static getInterpolatedAttribute(t,e,n,i,s,r){return Li.setScalar(0),Di.setScalar(0),Ui.setScalar(0),Li.fromBufferAttribute(t,e),Di.fromBufferAttribute(t,n),Ui.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Li,s.x),r.addScaledVector(Di,s.y),r.addScaledVector(Ui,s.z),r}static isFrontFacing(t,e,n,i){return Ct.subVectors(n,e),Vt.subVectors(t,e),Ct.cross(Vt).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ct.subVectors(this.c,this.b),Vt.subVectors(this.a,this.b),Ct.cross(Vt).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return o.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return o.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return o.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return o.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return o.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,a;be.subVectors(i,n),Te.subVectors(s,n),Ri.subVectors(t,n);let l=be.dot(Ri),h=Te.dot(Ri);if(l<=0&&h<=0)return e.copy(n);Ii.subVectors(t,i);let c=be.dot(Ii),u=Te.dot(Ii);if(c>=0&&u<=c)return e.copy(i);let f=l*u-c*h;if(f<=0&&l>=0&&c<=0)return r=l/(l-c),e.copy(n).addScaledVector(be,r);Pi.subVectors(t,s);let d=be.dot(Pi),p=Te.dot(Pi);if(p>=0&&d<=p)return e.copy(s);let m=d*h-l*p;if(m<=0&&h>=0&&p<=0)return a=h/(h-p),e.copy(n).addScaledVector(Te,a);let g=c*p-d*u;if(g<=0&&u-c>=0&&d-p>=0)return Gs.subVectors(s,i),a=(u-c)/(u-c+(d-p)),e.copy(i).addScaledVector(Gs,a);let y=1/(g+m+f);return r=m*y,a=f*y,e.copy(n).addScaledVector(be,r).addScaledVector(Te,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ar={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qt={h:0,s:0,l:0},Rn={h:0,s:0,l:0};function Ni(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}var Z=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,St.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=St.workingColorSpace){return this.r=t,this.g=e,this.b=n,St.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=St.workingColorSpace){if(t=Pr(t,1),e=H(e,0,1),n=H(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Ni(r,s,t+1/3),this.g=Ni(r,s,t),this.b=Ni(r,s,t-1/3)}return St.colorSpaceToWorking(this,i),this}setStyle(t,e=dt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dt){let n=ar[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gt(t.r),this.g=Gt(t.g),this.b=Gt(t.b),this}copyLinearToSRGB(t){return this.r=Ae(t.r),this.g=Ae(t.g),this.b=Ae(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dt){return St.workingToColorSpace(lt.copy(this),t),Math.round(H(lt.r*255,0,255))*65536+Math.round(H(lt.g*255,0,255))*256+Math.round(H(lt.b*255,0,255))}getHexString(t=dt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=St.workingColorSpace){St.workingToColorSpace(lt.copy(this),e);let n=lt.r,i=lt.g,s=lt.b,r=Math.max(n,i,s),a=Math.min(n,i,s),l,h,c=(a+r)/2;if(a===r)l=0,h=0;else{let u=r-a;switch(h=c<=.5?u/(r+a):u/(2-r-a),r){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=St.workingColorSpace){return St.workingToColorSpace(lt.copy(this),e),t.r=lt.r,t.g=lt.g,t.b=lt.b,t}getStyle(t=dt){St.workingToColorSpace(lt.copy(this),t);let e=lt.r,n=lt.g,i=lt.b;return t!==dt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Qt),this.setHSL(Qt.h+t,Qt.s+e,Qt.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qt),t.getHSL(Rn);let n=_i(Qt.h,Rn.h,e),i=_i(Qt.s,Rn.s,e),s=_i(Qt.l,Rn.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},lt=new Z;Z.NAMES=ar;var Hr=0,tn=class extends ce{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hr++}),this.uuid=Ue(),this.name="",this.type="Material",this.blending=Vi,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gi,this.blendDst=Wi,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Z(0,0,0),this.blendAlpha=0,this.depthFunc=Ke,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qi,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=le,this.stencilZFail=le,this.stencilZPass=le,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Gi&&(n.blendSrc=this.blendSrc),this.blendDst!==Wi&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ke&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qi&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==le&&(n.stencilFail=this.stencilFail),this.stencilZFail!==le&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==le&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let a in s){let l=s[a];delete l.metadata,r.push(l)}return r}if(e){let s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Re=class extends tn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Z(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xt,this.combine=ms,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var nt=new M,In=new I,Gr=0,bt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gr++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ji,this.updateRanges=[],this.gpuType=_s,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyMatrix3(t),this.setXY(e,In.x,In.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nt.fromBufferAttribute(this,e),nt.applyMatrix3(t),this.setXYZ(e,nt.x,nt.y,nt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nt.fromBufferAttribute(this,e),nt.applyMatrix4(t),this.setXYZ(e,nt.x,nt.y,nt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nt.fromBufferAttribute(this,e),nt.applyNormalMatrix(t),this.setXYZ(e,nt.x,nt.y,nt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nt.fromBufferAttribute(this,e),nt.transformDirection(t),this.setXYZ(e,nt.x,nt.y,nt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ze(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ut(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ze(e,this.array)),e}setX(t,e){return this.normalized&&(e=ut(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ze(e,this.array)),e}setY(t,e){return this.normalized&&(e=ut(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ze(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ut(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ze(e,this.array)),e}setW(t,e){return this.normalized&&(e=ut(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ut(e,this.array),n=ut(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ut(e,this.array),n=ut(n,this.array),i=ut(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ut(e,this.array),n=ut(n,this.array),i=ut(i,this.array),s=ut(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ji&&(t.usage=this.usage),t}};var Kn=class extends bt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qn=class extends bt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var q=class extends bt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wr=0,Mt=new ot,Fi=new It,we=new M,gt=new Dt,Ge=new Dt,st=new M,_t=class o extends ce{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wr++}),this.uuid=Ue(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(or(t)?Qn:Kn)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new k().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mt.makeRotationFromQuaternion(t),this.applyMatrix4(Mt),this}rotateX(t){return Mt.makeRotationX(t),this.applyMatrix4(Mt),this}rotateY(t){return Mt.makeRotationY(t),this.applyMatrix4(Mt),this}rotateZ(t){return Mt.makeRotationZ(t),this.applyMatrix4(Mt),this}translate(t,e,n){return Mt.makeTranslation(t,e,n),this.applyMatrix4(Mt),this}scale(t,e,n){return Mt.makeScale(t,e,n),this.applyMatrix4(Mt),this}lookAt(t){return Fi.lookAt(t),Fi.updateMatrix(),this.applyMatrix4(Fi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(we).negate(),this.translate(we.x,we.y,we.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new q(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dt);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new M(-1/0,-1/0,-1/0),new M(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];gt.setFromBufferAttribute(s),this.morphTargetsRelative?(st.addVectors(this.boundingBox.min,gt.min),this.boundingBox.expandByPoint(st),st.addVectors(this.boundingBox.max,gt.max),this.boundingBox.expandByPoint(st)):(this.boundingBox.expandByPoint(gt.min),this.boundingBox.expandByPoint(gt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wt);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new M,1/0);return}if(t){let n=this.boundingSphere.center;if(gt.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];Ge.setFromBufferAttribute(a),this.morphTargetsRelative?(st.addVectors(gt.min,Ge.min),gt.expandByPoint(st),st.addVectors(gt.max,Ge.max),gt.expandByPoint(st)):(gt.expandByPoint(Ge.min),gt.expandByPoint(Ge.max))}gt.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)st.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(st));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)st.fromBufferAttribute(a,h),l&&(we.fromBufferAttribute(t,h),st.add(we)),i=Math.max(i,n.distanceToSquared(st))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bt(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],l=[];for(let b=0;b<n.count;b++)a[b]=new M,l[b]=new M;let h=new M,c=new M,u=new M,f=new I,d=new I,p=new I,m=new M,g=new M;function y(b,A,E){h.fromBufferAttribute(n,b),c.fromBufferAttribute(n,A),u.fromBufferAttribute(n,E),f.fromBufferAttribute(s,b),d.fromBufferAttribute(s,A),p.fromBufferAttribute(s,E),c.sub(h),u.sub(h),d.sub(f),p.sub(f);let D=1/(d.x*p.y-p.x*d.y);isFinite(D)&&(m.copy(c).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(D),g.copy(u).multiplyScalar(d.x).addScaledVector(c,-p.x).multiplyScalar(D),a[b].add(m),a[A].add(m),a[E].add(m),l[b].add(g),l[A].add(g),l[E].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let b=0,A=x.length;b<A;++b){let E=x[b],D=E.start,F=E.count;for(let B=D,V=D+F;B<V;B+=3)y(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let v=new M,_=new M,S=new M,T=new M;function w(b){S.fromBufferAttribute(i,b),T.copy(S);let A=a[b];v.copy(A),v.sub(S.multiplyScalar(S.dot(A))).normalize(),_.crossVectors(T,A);let D=_.dot(l[b])<0?-1:1;r.setXYZW(b,v.x,v.y,v.z,D)}for(let b=0,A=x.length;b<A;++b){let E=x[b],D=E.start,F=E.count;for(let B=D,V=D+F;B<V;B+=3)w(t.getX(B+0)),w(t.getX(B+1)),w(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new M,s=new M,r=new M,a=new M,l=new M,h=new M,c=new M,u=new M;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),m=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),h.fromBufferAttribute(n,g),a.add(c),l.add(c),h.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)st.fromBufferAttribute(t,e),st.normalize(),t.setXYZ(e,st.x,st.y,st.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,u=a.normalized,f=new h.constructor(l.length*c),d=0,p=0;for(let m=0,g=l.length;m<g;m++){a.isInterleavedBufferAttribute?d=l[m]*a.data.stride+a.offset:d=l[m]*c;for(let y=0;y<c;y++)f[p++]=h[d++]}return new bt(f,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new o,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],h=t(l,n);e.setAttribute(a,h)}let s=this.morphAttributes;for(let a in s){let l=[],h=s[a];for(let c=0,u=h.length;c<u;c++){let f=h[c],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let h=r[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,f=h.length;u<f;u++){let d=h[u];c.push(d.toJSON(t.data))}c.length>0&&(i[l]=c,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let h in i){let c=i[h];this.setAttribute(h,c.clone(e))}let s=t.morphAttributes;for(let h in s){let c=[],u=s[h];for(let f=0,d=u.length;f<d;f++)c.push(u[f].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let h=0,c=r.length;h<c;h++){let u=r[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ws=new ot,ae=new Jn,Pn=new Wt,Xs=new M,Ln=new M,Dn=new M,Un=new M,Oi=new M,Nn=new M,qs=new M,Fn=new M,ee=class extends It{constructor(t=new _t,e=new Re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Nn.set(0,0,0);for(let l=0,h=s.length;l<h;l++){let c=a[l],u=s[l];c!==0&&(Oi.fromBufferAttribute(u,t),r?Nn.addScaledVector(Oi,c):Nn.addScaledVector(Oi.sub(e),c))}e.add(Nn)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pn.copy(n.boundingSphere),Pn.applyMatrix4(s),ae.copy(t.ray).recast(t.near),!(Pn.containsPoint(ae.origin)===!1&&(ae.intersectSphere(Pn,Xs)===null||ae.origin.distanceToSquared(Xs)>(t.far-t.near)**2))&&(Ws.copy(s).invert(),ae.copy(t.ray).applyMatrix4(Ws),!(n.boundingBox!==null&&ae.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ae)))}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,h=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,m=f.length;p<m;p++){let g=f[p],y=r[g.materialIndex],x=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=x,S=v;_<S;_+=3){let T=a.getX(_),w=a.getX(_+1),b=a.getX(_+2);i=On(this,y,t,n,h,c,u,T,w,b),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let g=p,y=m;g<y;g+=3){let x=a.getX(g),v=a.getX(g+1),_=a.getX(g+2);i=On(this,r,t,n,h,c,u,x,v,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,m=f.length;p<m;p++){let g=f[p],y=r[g.materialIndex],x=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=x,S=v;_<S;_+=3){let T=_,w=_+1,b=_+2;i=On(this,y,t,n,h,c,u,T,w,b),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let g=p,y=m;g<y;g+=3){let x=g,v=g+1,_=g+2;i=On(this,r,t,n,h,c,u,x,v,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Xr(o,t,e,n,i,s,r,a){let l;if(t.side===js?l=n.intersectTriangle(r,s,i,!0,a):l=n.intersectTriangle(i,s,r,t.side===Xn,a),l===null)return null;Fn.copy(a),Fn.applyMatrix4(o.matrixWorld);let h=e.ray.origin.distanceTo(Fn);return h<e.near||h>e.far?null:{distance:h,point:Fn.clone(),object:o}}function On(o,t,e,n,i,s,r,a,l,h){o.getVertexPosition(a,Ln),o.getVertexPosition(l,Dn),o.getVertexPosition(h,Un);let c=Xr(o,t,e,n,Ln,Dn,Un,qs);if(c){let u=new M;jt.getBarycoord(qs,Ln,Dn,Un,u),i&&(c.uv=jt.getInterpolatedAttribute(i,a,l,h,u,new I)),s&&(c.uv1=jt.getInterpolatedAttribute(s,a,l,h,u,new I)),r&&(c.normal=jt.getInterpolatedAttribute(r,a,l,h,u,new M),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let f={a,b:l,c:h,normal:new M,materialIndex:0};jt.getNormal(Ln,Dn,Un,f.normal),c.face=f,c.barycoord=u}return c}var Ie=class o extends _t{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],h=[],c=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,r,s,0),p("z","y","x",1,-1,n,e,-t,r,s,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new q(h,3)),this.setAttribute("normal",new q(c,3)),this.setAttribute("uv",new q(u,2));function p(m,g,y,x,v,_,S,T,w,b,A){let E=_/w,D=S/b,F=_/2,B=S/2,V=T/2,O=w+1,J=b+1,tt=0,Tt=0,Q=new M;for(let et=0;et<J;et++){let j=et*D-B;for(let wt=0;wt<O;wt++){let vt=wt*E-F;Q[m]=vt*x,Q[g]=j*v,Q[y]=V,h.push(Q.x,Q.y,Q.z),Q[m]=0,Q[g]=0,Q[y]=T>0?1:-1,c.push(Q.x,Q.y,Q.z),u.push(wt/w),u.push(1-et/b),tt+=1}}for(let et=0;et<b;et++)for(let j=0;j<w;j++){let wt=f+j+O*et,vt=f+j+O*(et+1),me=f+(j+1)+O*(et+1),Be=f+(j+1)+O*et;l.push(wt,vt,Be),l.push(vt,me,Be),Tt+=6}a.addGroup(d,Tt,A),d+=Tt,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function lr(o){let t={};for(let e in o){t[e]={};for(let n in o[e]){let i=o[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function ct(o){let t={};for(let e=0;e<o.length;e++){let n=lr(o[e]);for(let i in n)t[i]=n[i]}return t}var en=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}};var jn=class extends te{constructor(t=null,e=1,n=1,i,s,r,a,l,h=qi,c=qi,u,f){super(null,r,a,l,h,c,i,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pe=class extends bt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ee=new ot,Ys=new ot,Bn=[],Zs=new Dt,qr=new ot,We=new ee,Xe=new Wt,nn=class extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pe(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,qr)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Dt),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ee),Zs.copy(t.boundingBox).applyMatrix4(Ee),this.boundingBox.union(Zs)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wt),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ee),Xe.copy(t.boundingSphere).applyMatrix4(Ee),this.boundingSphere.union(Xe)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(We.geometry=this.geometry,We.material=this.material,We.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xe.copy(this.boundingSphere),Xe.applyMatrix4(n),t.ray.intersectsSphere(Xe)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ee),Ys.multiplyMatrices(n,Ee),We.matrixWorld=Ys,We.raycast(t,Bn);for(let r=0,a=Bn.length;r<a;r++){let l=Bn[r];l.instanceId=s,l.object=this,e.push(l)}Bn.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Pe(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new jn(new Float32Array(i*this.count),i,this.count,sr,_s));let s=this.morphTexture.source.data.data,r=0;for(let h=0;h<n.length;h++)r+=n[h];let a=this.geometry.morphTargetsRelative?1:1-r,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var sn=class extends te{constructor(t,e,n,i,s,r,a,l,h){super(t,e,n,i,s,r,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ut=class o extends _t{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};let h=this;i=Math.floor(i),s=Math.floor(s);let c=[],u=[],f=[],d=[],p=0,m=[],g=n/2,y=0;x(),r===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new q(u,3)),this.setAttribute("normal",new q(f,3)),this.setAttribute("uv",new q(d,2));function x(){let _=new M,S=new M,T=0,w=(e-t)/n;for(let b=0;b<=s;b++){let A=[],E=b/s,D=E*(e-t)+t;for(let F=0;F<=i;F++){let B=F/i,V=B*l+a,O=Math.sin(V),J=Math.cos(V);S.x=D*O,S.y=-E*n+g,S.z=D*J,u.push(S.x,S.y,S.z),_.set(O,w,J).normalize(),f.push(_.x,_.y,_.z),d.push(B,1-E),A.push(p++)}m.push(A)}for(let b=0;b<i;b++)for(let A=0;A<s;A++){let E=m[A][b],D=m[A+1][b],F=m[A+1][b+1],B=m[A][b+1];(t>0||A!==0)&&(c.push(E,D,B),T+=3),(e>0||A!==s-1)&&(c.push(D,F,B),T+=3)}h.addGroup(y,T,0),y+=T}function v(_){let S=p,T=new I,w=new M,b=0,A=_===!0?t:e,E=_===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,g*E,0),f.push(0,E,0),d.push(.5,.5),p++;let D=p;for(let F=0;F<=i;F++){let V=F/i*l+a,O=Math.cos(V),J=Math.sin(V);w.x=A*J,w.y=g*E,w.z=A*O,u.push(w.x,w.y,w.z),f.push(0,E,0),T.x=O*.5+.5,T.y=J*.5*E+.5,d.push(T.x,T.y),p++}for(let F=0;F<i;F++){let B=S+F,V=D+F;_===!0?c.push(V,V+1,B):c.push(V+1,V,B),b+=3}h.addGroup(y,b,_===!0?1:2),y+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var rn=class o extends _t{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],r=[];a(i),h(n),c(),this.setAttribute("position",new q(s,3)),this.setAttribute("normal",new q(s.slice(),3)),this.setAttribute("uv",new q(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let v=new M,_=new M,S=new M;for(let T=0;T<e.length;T+=3)d(e[T+0],v),d(e[T+1],_),d(e[T+2],S),l(v,_,S,x)}function l(x,v,_,S){let T=S+1,w=[];for(let b=0;b<=T;b++){w[b]=[];let A=x.clone().lerp(_,b/T),E=v.clone().lerp(_,b/T),D=T-b;for(let F=0;F<=D;F++)F===0&&b===T?w[b][F]=A:w[b][F]=A.clone().lerp(E,F/D)}for(let b=0;b<T;b++)for(let A=0;A<2*(T-b)-1;A++){let E=Math.floor(A/2);A%2===0?(f(w[b][E+1]),f(w[b+1][E]),f(w[b][E])):(f(w[b][E+1]),f(w[b+1][E+1]),f(w[b+1][E]))}}function h(x){let v=new M;for(let _=0;_<s.length;_+=3)v.x=s[_+0],v.y=s[_+1],v.z=s[_+2],v.normalize().multiplyScalar(x),s[_+0]=v.x,s[_+1]=v.y,s[_+2]=v.z}function c(){let x=new M;for(let v=0;v<s.length;v+=3){x.x=s[v+0],x.y=s[v+1],x.z=s[v+2];let _=g(x)/2/Math.PI+.5,S=y(x)/Math.PI+.5;r.push(_,1-S)}p(),u()}function u(){for(let x=0;x<r.length;x+=6){let v=r[x+0],_=r[x+2],S=r[x+4],T=Math.max(v,_,S),w=Math.min(v,_,S);T>.9&&w<.1&&(v<.2&&(r[x+0]+=1),_<.2&&(r[x+2]+=1),S<.2&&(r[x+4]+=1))}}function f(x){s.push(x.x,x.y,x.z)}function d(x,v){let _=x*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function p(){let x=new M,v=new M,_=new M,S=new M,T=new I,w=new I,b=new I;for(let A=0,E=0;A<s.length;A+=9,E+=6){x.set(s[A+0],s[A+1],s[A+2]),v.set(s[A+3],s[A+4],s[A+5]),_.set(s[A+6],s[A+7],s[A+8]),T.set(r[E+0],r[E+1]),w.set(r[E+2],r[E+3]),b.set(r[E+4],r[E+5]),S.copy(x).add(v).add(_).divideScalar(3);let D=g(S);m(T,E+0,x,D),m(w,E+2,v,D),m(b,E+4,_,D)}}function m(x,v,_,S){S<0&&x.x===1&&(r[v]=x.x-1),_.x===0&&_.z===0&&(r[v]=S/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function y(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.vertices,t.indices,t.radius,t.details)}},on=class o extends rn{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new o(t.radius,t.detail)}};var xt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;e?r=e:r=t*n[s-1];let a=0,l=s-1,h;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),h=n[i]-r,h<0)a=i+1;else if(h>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);let c=n[i],f=n[i+1]-c,d=(r-c)/f;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),a=this.getPoint(s),l=e||(r.isVector2?new I:new M);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new M,i=[],s=[],r=[],a=new M,l=new ot;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new M)}s[0]=new M,r[0]=new M;let h=Number.MAX_VALUE,c=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),f<=h&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(H(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,p))}r[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(H(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Le=class extends xt{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new I){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=h-this.aY;l=f*c-d*u+this.aX,h=f*u+d*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ti=class extends Le{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function ys(){let o=0,t=0,e=0,n=0;function i(s,r,a,l){o=s,t=a,e=-3*s+3*r-2*a-l,n=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,h){i(r,a,h*(a-s),h*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,h,c,u){let f=(r-s)/h-(a-s)/(h+c)+(a-r)/c,d=(a-r)/c-(l-r)/(c+u)+(l-a)/u;f*=c,d*=c,i(r,a,f,d)},calc:function(s){let r=s*s,a=r*s;return o+t*s+e*r+n*a}}}var zn=new M,Bi=new ys,zi=new ys,ki=new ys,ei=class extends xt{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new M){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let h,c;this.closed||a>0?h=i[(a-1)%s]:(zn.subVectors(i[0],i[1]).add(i[0]),h=zn);let u=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?c=i[(a+2)%s]:(zn.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=zn),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(c),d);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),Bi.initNonuniformCatmullRom(h.x,u.x,f.x,c.x,p,m,g),zi.initNonuniformCatmullRom(h.y,u.y,f.y,c.y,p,m,g),ki.initNonuniformCatmullRom(h.z,u.z,f.z,c.z,p,m,g)}else this.curveType==="catmullrom"&&(Bi.initCatmullRom(h.x,u.x,f.x,c.x,this.tension),zi.initCatmullRom(h.y,u.y,f.y,c.y,this.tension),ki.initCatmullRom(h.z,u.z,f.z,c.z,this.tension));return n.set(Bi.calc(l),zi.calc(l),ki.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new M().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Js(o,t,e,n,i){let s=(n-t)*.5,r=(i-e)*.5,a=o*o,l=o*a;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*a+s*o+e}function Yr(o,t){let e=1-o;return e*e*t}function Zr(o,t){return 2*(1-o)*o*t}function Jr(o,t){return o*o*t}function Je(o,t,e,n){return Yr(o,t)+Zr(o,e)+Jr(o,n)}function $r(o,t){let e=1-o;return e*e*e*t}function Kr(o,t){let e=1-o;return 3*e*e*o*t}function Qr(o,t){return 3*(1-o)*o*o*t}function jr(o,t){return o*o*o*t}function $e(o,t,e,n,i){return $r(o,t)+Kr(o,e)+Qr(o,n)+jr(o,i)}var an=class extends xt{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set($e(t,i.x,s.x,r.x,a.x),$e(t,i.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ni=class extends xt{constructor(t=new M,e=new M,n=new M,i=new M){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new M){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set($e(t,i.x,s.x,r.x,a.x),$e(t,i.y,s.y,r.y,a.y),$e(t,i.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ln=class extends xt{constructor(t=new I,e=new I){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ii=class extends xt{constructor(t=new M,e=new M){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new M){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new M){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cn=class extends xt{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Je(t,i.x,s.x,r.x),Je(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},si=class extends xt{constructor(t=new M,e=new M,n=new M){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new M){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Je(t,i.x,s.x,r.x),Je(t,i.y,s.y,r.y),Je(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hn=class extends xt{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new I){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),a=s-r,l=i[r===0?r:r-1],h=i[r],c=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(Js(a,l.x,h.x,c.x,u.x),Js(a,l.y,h.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new I().fromArray(i))}return this}},is=Object.freeze({__proto__:null,ArcCurve:ti,CatmullRomCurve3:ei,CubicBezierCurve:an,CubicBezierCurve3:ni,EllipseCurve:Le,LineCurve:ln,LineCurve3:ii,QuadraticBezierCurve:cn,QuadraticBezierCurve3:si,SplineCurve:hn}),ri=class extends xt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new is[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],l=a.getLength(),h=l===0?0:1-r/l;return a.getPointAt(h,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new is[i.type]().fromJSON(i))}return this}},un=class extends ri{constructor(t){super(),this.type="Path",this.currentPoint=new I,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ln(this.currentPoint.clone(),new I(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new cn(this.currentPoint.clone(),new I(t,e),new I(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let a=new an(this.currentPoint.clone(),new I(t,e),new I(n,i),new I(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new hn(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,a,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,i,s,r,a,l),this}absellipse(t,e,n,i,s,r,a,l){let h=new Le(t,e,n,i,s,r,a,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},qt=class extends un{constructor(t){super(t),this.uuid=Ue(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new un().fromJSON(i))}return this}};function to(o,t,e=2){let n=t&&t.length,i=n?t[0]*e:o.length,s=cr(o,0,i,e,!0),r=[];if(!s||s.next===s.prev)return r;let a,l,h;if(n&&(s=ro(o,t,s,e)),o.length>80*e){a=1/0,l=1/0;let c=-1/0,u=-1/0;for(let f=e;f<i;f+=e){let d=o[f],p=o[f+1];d<a&&(a=d),p<l&&(l=p),d>c&&(c=d),p>u&&(u=p)}h=Math.max(c-a,u-l),h=h!==0?32767/h:0}return dn(s,r,e,a,l,h,0),r}function cr(o,t,e,n,i){let s;if(i===_o(o,t,e,n)>0)for(let r=t;r<e;r+=n)s=$s(r/n|0,o[r],o[r+1],s);else for(let r=e-n;r>=t;r-=n)s=$s(r/n|0,o[r],o[r+1],s);return s&&De(s,s.next)&&(pn(s),s=s.next),s}function he(o,t){if(!o)return o;t||(t=o);let e=o,n;do if(n=!1,!e.steiner&&(De(e,e.next)||K(e.prev,e,e.next)===0)){if(pn(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function dn(o,t,e,n,i,s,r){if(!o)return;!r&&s&&ho(o,n,i,s);let a=o;for(;o.prev!==o.next;){let l=o.prev,h=o.next;if(s?no(o,n,i,s):eo(o)){t.push(l.i,o.i,h.i),pn(o),o=h.next,a=h.next;continue}if(o=h,o===a){r?r===1?(o=io(he(o),t),dn(o,t,e,n,i,s,2)):r===2&&so(o,t,e,n,i,s):dn(he(o),t,e,n,i,s,1);break}}}function eo(o){let t=o.prev,e=o,n=o.next;if(K(t,e,n)>=0)return!1;let i=t.x,s=e.x,r=n.x,a=t.y,l=e.y,h=n.y,c=Math.min(i,s,r),u=Math.min(a,l,h),f=Math.max(i,s,r),d=Math.max(a,l,h),p=n.next;for(;p!==t;){if(p.x>=c&&p.x<=f&&p.y>=u&&p.y<=d&&Ze(i,a,s,l,r,h,p.x,p.y)&&K(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function no(o,t,e,n){let i=o.prev,s=o,r=o.next;if(K(i,s,r)>=0)return!1;let a=i.x,l=s.x,h=r.x,c=i.y,u=s.y,f=r.y,d=Math.min(a,l,h),p=Math.min(c,u,f),m=Math.max(a,l,h),g=Math.max(c,u,f),y=ss(d,p,t,e,n),x=ss(m,g,t,e,n),v=o.prevZ,_=o.nextZ;for(;v&&v.z>=y&&_&&_.z<=x;){if(v.x>=d&&v.x<=m&&v.y>=p&&v.y<=g&&v!==i&&v!==r&&Ze(a,c,l,u,h,f,v.x,v.y)&&K(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=m&&_.y>=p&&_.y<=g&&_!==i&&_!==r&&Ze(a,c,l,u,h,f,_.x,_.y)&&K(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=y;){if(v.x>=d&&v.x<=m&&v.y>=p&&v.y<=g&&v!==i&&v!==r&&Ze(a,c,l,u,h,f,v.x,v.y)&&K(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=x;){if(_.x>=d&&_.x<=m&&_.y>=p&&_.y<=g&&_!==i&&_!==r&&Ze(a,c,l,u,h,f,_.x,_.y)&&K(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function io(o,t){let e=o;do{let n=e.prev,i=e.next.next;!De(n,i)&&ur(n,e,e.next,i)&&fn(n,i)&&fn(i,n)&&(t.push(n.i,e.i,i.i),pn(e),pn(e.next),e=o=i),e=e.next}while(e!==o);return he(e)}function so(o,t,e,n,i,s){let r=o;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&po(r,a)){let l=dr(r,a);r=he(r,r.next),l=he(l,l.next),dn(r,t,e,n,i,s,0),dn(l,t,e,n,i,s,0);return}a=a.next}r=r.next}while(r!==o)}function ro(o,t,e,n){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s]*n,l=s<r-1?t[s+1]*n:o.length,h=cr(o,a,l,n,!1);h===h.next&&(h.steiner=!0),i.push(fo(h))}i.sort(oo);for(let s=0;s<i.length;s++)e=ao(i[s],e);return e}function oo(o,t){let e=o.x-t.x;if(e===0&&(e=o.y-t.y,e===0)){let n=(o.next.y-o.y)/(o.next.x-o.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function ao(o,t){let e=lo(o,t);if(!e)return t;let n=dr(e,o);return he(n,n.next),he(e,e.next)}function lo(o,t){let e=t,n=o.x,i=o.y,s=-1/0,r;if(De(o,e))return e;do{if(De(o,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,r=e.x<e.next.x?e:e.next,u===n))return r}e=e.next}while(e!==t);if(!r)return null;let a=r,l=r.x,h=r.y,c=1/0;e=r;do{if(n>=e.x&&e.x>=l&&n!==e.x&&hr(i<h?n:s,i,l,h,i<h?s:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);fn(e,o)&&(u<c||u===c&&(e.x>r.x||e.x===r.x&&co(r,e)))&&(r=e,c=u)}e=e.next}while(e!==a);return r}function co(o,t){return K(o.prev,o,t.prev)<0&&K(t.next,o,o.next)<0}function ho(o,t,e,n){let i=o;do i.z===0&&(i.z=ss(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==o);i.prevZ.nextZ=null,i.prevZ=null,uo(i)}function uo(o){let t,e=1;do{let n=o,i;o=null;let s=null;for(t=0;n;){t++;let r=n,a=0;for(let h=0;h<e&&(a++,r=r.nextZ,!!r);h++);let l=e;for(;a>0||l>0&&r;)a!==0&&(l===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,a--):(i=r,r=r.nextZ,l--),s?s.nextZ=i:o=i,i.prevZ=s,s=i;n=r}s.nextZ=null,e*=2}while(t>1);return o}function ss(o,t,e,n,i){return o=(o-e)*i|0,t=(t-n)*i|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,o|t<<1}function fo(o){let t=o,e=o;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==o);return e}function hr(o,t,e,n,i,s,r,a){return(i-r)*(t-a)>=(o-r)*(s-a)&&(o-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(i-r)*(n-a)}function Ze(o,t,e,n,i,s,r,a){return!(o===r&&t===a)&&hr(o,t,e,n,i,s,r,a)}function po(o,t){return o.next.i!==t.i&&o.prev.i!==t.i&&!mo(o,t)&&(fn(o,t)&&fn(t,o)&&go(o,t)&&(K(o.prev,o,t.prev)||K(o,t.prev,t))||De(o,t)&&K(o.prev,o,o.next)>0&&K(t.prev,t,t.next)>0)}function K(o,t,e){return(t.y-o.y)*(e.x-t.x)-(t.x-o.x)*(e.y-t.y)}function De(o,t){return o.x===t.x&&o.y===t.y}function ur(o,t,e,n){let i=Vn(K(o,t,e)),s=Vn(K(o,t,n)),r=Vn(K(e,n,o)),a=Vn(K(e,n,t));return!!(i!==s&&r!==a||i===0&&kn(o,e,t)||s===0&&kn(o,n,t)||r===0&&kn(e,o,n)||a===0&&kn(e,t,n))}function kn(o,t,e){return t.x<=Math.max(o.x,e.x)&&t.x>=Math.min(o.x,e.x)&&t.y<=Math.max(o.y,e.y)&&t.y>=Math.min(o.y,e.y)}function Vn(o){return o>0?1:o<0?-1:0}function mo(o,t){let e=o;do{if(e.i!==o.i&&e.next.i!==o.i&&e.i!==t.i&&e.next.i!==t.i&&ur(e,e.next,o,t))return!0;e=e.next}while(e!==o);return!1}function fn(o,t){return K(o.prev,o,o.next)<0?K(o,t,o.next)>=0&&K(o,o.prev,t)>=0:K(o,t,o.prev)<0||K(o,o.next,t)<0}function go(o,t){let e=o,n=!1,i=(o.x+t.x)/2,s=(o.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==o);return n}function dr(o,t){let e=rs(o.i,o.x,o.y),n=rs(t.i,t.x,t.y),i=o.next,s=t.prev;return o.next=t,t.prev=o,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function $s(o,t,e,n){let i=rs(o,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function pn(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function rs(o,t,e){return{i:o,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _o(o,t,e,n){let i=0;for(let s=t,r=e-n;s<e;s+=n)i+=(o[r]-o[s])*(o[s+1]+o[r+1]),r=s;return i}var os=class{static triangulate(t,e,n=2){return to(t,e,n)}},Lt=class o{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return o.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Ks(t),Qs(n,t);let r=t.length;e.forEach(Ks);for(let l=0;l<e.length;l++)i.push(r),r+=e[l].length,Qs(n,e[l]);let a=os.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Ks(o){let t=o.length;t>2&&o[t-1].equals(o[0])&&o.pop()}function Qs(o,t){for(let e=0;e<t.length;e++)o.push(t[e].x),o.push(t[e].y)}var ue=class o extends _t{constructor(t=new qt([new I(.5,.5),new I(-.5,.5),new I(-.5,-.5),new I(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){let h=t[a];r(h)}this.setAttribute("position",new q(i,3)),this.setAttribute("uv",new q(s,2)),this.computeVertexNormals();function r(a){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,y=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:xo,v,_=!1,S,T,w,b;y&&(v=y.getSpacedPoints(c),_=!0,f=!1,S=y.computeFrenetFrames(c,!1),T=new M,w=new M,b=new M),f||(g=0,d=0,p=0,m=0);let A=a.extractPoints(h),E=A.shape,D=A.holes;if(!Lt.isClockWise(E)){E=E.reverse();for(let C=0,P=D.length;C<P;C++){let L=D[C];Lt.isClockWise(L)&&(D[C]=L.reverse())}}function B(C){let L=10000000000000001e-36,N=C[0];for(let U=1;U<=C.length;U++){let W=U%C.length,z=C[W],Y=z.x-N.x,$=z.y-N.y,it=Y*Y+$*$,ft=Math.max(Math.abs(z.x),Math.abs(z.y),Math.abs(N.x),Math.abs(N.y)),se=L*ft*ft;if(it<=se){C.splice(W,1),U--;continue}N=z}}B(E),D.forEach(B);let V=D.length,O=E;for(let C=0;C<V;C++){let P=D[C];E=E.concat(P)}function J(C,P,L){return P||console.error("THREE.ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(P,L)}let tt=E.length;function Tt(C,P,L){let N,U,W,z=C.x-P.x,Y=C.y-P.y,$=L.x-C.x,it=L.y-C.y,ft=z*z+Y*Y,se=z*it-Y*$;if(Math.abs(se)>Number.EPSILON){let pt=Math.sqrt(ft),As=Math.sqrt($*$+it*it),Cs=P.x-Y/pt,Rs=P.y+z/pt,Cr=L.x-it/As,Rr=L.y+$/As,Is=((Cr-Cs)*it-(Rr-Rs)*$)/(z*it-Y*$);N=Cs+z*Is-C.x,U=Rs+Y*Is-C.y;let Ps=N*N+U*U;if(Ps<=2)return new I(N,U);W=Math.sqrt(Ps/2)}else{let pt=!1;z>Number.EPSILON?$>Number.EPSILON&&(pt=!0):z<-Number.EPSILON?$<-Number.EPSILON&&(pt=!0):Math.sign(Y)===Math.sign(it)&&(pt=!0),pt?(N=-Y,U=z,W=Math.sqrt(ft)):(N=z,U=Y,W=Math.sqrt(ft/2))}return new I(N/W,U/W)}let Q=[];for(let C=0,P=O.length,L=P-1,N=C+1;C<P;C++,L++,N++)L===P&&(L=0),N===P&&(N=0),Q[C]=Tt(O[C],O[L],O[N]);let et=[],j,wt=Q.concat();for(let C=0,P=V;C<P;C++){let L=D[C];j=[];for(let N=0,U=L.length,W=U-1,z=N+1;N<U;N++,W++,z++)W===U&&(W=0),z===U&&(z=0),j[N]=Tt(L[N],L[W],L[z]);et.push(j),wt=wt.concat(j)}let vt;if(g===0)vt=Lt.triangulateShape(O,D);else{let C=[],P=[];for(let L=0;L<g;L++){let N=L/g,U=d*Math.cos(N*Math.PI/2),W=p*Math.sin(N*Math.PI/2)+m;for(let z=0,Y=O.length;z<Y;z++){let $=J(O[z],Q[z],W);Nt($.x,$.y,-U),N===0&&C.push($)}for(let z=0,Y=V;z<Y;z++){let $=D[z];j=et[z];let it=[];for(let ft=0,se=$.length;ft<se;ft++){let pt=J($[ft],j[ft],W);Nt(pt.x,pt.y,-U),N===0&&it.push(pt)}N===0&&P.push(it)}}vt=Lt.triangulateShape(C,P)}let me=vt.length,Be=p+m;for(let C=0;C<tt;C++){let P=f?J(E[C],wt[C],Be):E[C];_?(w.copy(S.normals[0]).multiplyScalar(P.x),T.copy(S.binormals[0]).multiplyScalar(P.y),b.copy(v[0]).add(w).add(T),Nt(b.x,b.y,b.z)):Nt(P.x,P.y,0)}for(let C=1;C<=c;C++)for(let P=0;P<tt;P++){let L=f?J(E[P],wt[P],Be):E[P];_?(w.copy(S.normals[C]).multiplyScalar(L.x),T.copy(S.binormals[C]).multiplyScalar(L.y),b.copy(v[C]).add(w).add(T),Nt(b.x,b.y,b.z)):Nt(L.x,L.y,u/c*C)}for(let C=g-1;C>=0;C--){let P=C/g,L=d*Math.cos(P*Math.PI/2),N=p*Math.sin(P*Math.PI/2)+m;for(let U=0,W=O.length;U<W;U++){let z=J(O[U],Q[U],N);Nt(z.x,z.y,u+L)}for(let U=0,W=D.length;U<W;U++){let z=D[U];j=et[U];for(let Y=0,$=z.length;Y<$;Y++){let it=J(z[Y],j[Y],N);_?Nt(it.x,it.y+v[c-1].y,v[c-1].x+L):Nt(it.x,it.y,u+L)}}}wr(),Er();function wr(){let C=i.length/3;if(f){let P=0,L=tt*P;for(let N=0;N<me;N++){let U=vt[N];Mn(U[2]+L,U[1]+L,U[0]+L)}P=c+g*2,L=tt*P;for(let N=0;N<me;N++){let U=vt[N];Mn(U[0]+L,U[1]+L,U[2]+L)}}else{for(let P=0;P<me;P++){let L=vt[P];Mn(L[2],L[1],L[0])}for(let P=0;P<me;P++){let L=vt[P];Mn(L[0]+tt*c,L[1]+tt*c,L[2]+tt*c)}}n.addGroup(C,i.length/3-C,0)}function Er(){let C=i.length/3,P=0;Es(O,P),P+=O.length;for(let L=0,N=D.length;L<N;L++){let U=D[L];Es(U,P),P+=U.length}n.addGroup(C,i.length/3-C,1)}function Es(C,P){let L=C.length;for(;--L>=0;){let N=L,U=L-1;U<0&&(U=C.length-1);for(let W=0,z=c+g*2;W<z;W++){let Y=tt*W,$=tt*(W+1),it=P+N+Y,ft=P+U+Y,se=P+U+$,pt=P+N+$;Ar(it,ft,se,pt)}}}function Nt(C,P,L){l.push(C),l.push(P),l.push(L)}function Mn(C,P,L){Ft(C),Ft(P),Ft(L);let N=i.length/3,U=x.generateTopUV(n,i,N-3,N-2,N-1);Ot(U[0]),Ot(U[1]),Ot(U[2])}function Ar(C,P,L,N){Ft(C),Ft(P),Ft(N),Ft(P),Ft(L),Ft(N);let U=i.length/3,W=x.generateSideWallUV(n,i,U-6,U-3,U-2,U-1);Ot(W[0]),Ot(W[1]),Ot(W[3]),Ot(W[1]),Ot(W[2]),Ot(W[3])}function Ft(C){i.push(l[C*3+0]),i.push(l[C*3+1]),i.push(l[C*3+2])}function Ot(C){s.push(C.x),s.push(C.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return yo(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new is[i.type]().fromJSON(i)),new o(n,t.options)}},xo={generateTopUV:function(o,t,e,n,i){let s=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],h=t[i*3],c=t[i*3+1];return[new I(s,r),new I(a,l),new I(h,c)]},generateSideWallUV:function(o,t,e,n,i,s){let r=t[e*3],a=t[e*3+1],l=t[e*3+2],h=t[n*3],c=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],m=t[s*3],g=t[s*3+1],y=t[s*3+2];return Math.abs(a-c)<Math.abs(r-h)?[new I(r,1-l),new I(h,1-u),new I(f,1-p),new I(m,1-y)]:[new I(a,1-l),new I(c,1-u),new I(d,1-p),new I(g,1-y)]}};function yo(o,t,e){if(e.shapes=[],Array.isArray(o))for(let n=0,i=o.length;n<i;n++){let s=o[n];e.shapes.push(s.uuid)}else e.shapes.push(o.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var mn=class o extends rn{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new o(t.radius,t.detail)}};var gn=class o extends _t{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,a=Math.floor(n),l=Math.floor(i),h=a+1,c=l+1,u=t/a,f=e/l,d=[],p=[],m=[],g=[];for(let y=0;y<c;y++){let x=y*f-r;for(let v=0;v<h;v++){let _=v*u-s;p.push(_,-x,0),m.push(0,0,1),g.push(v/a),g.push(1-y/l)}}for(let y=0;y<l;y++)for(let x=0;x<a;x++){let v=x+h*y,_=x+h*(y+1),S=x+1+h*(y+1),T=x+1+h*y;d.push(v,_,T),d.push(_,S,T)}this.setIndex(d),this.setAttribute("position",new q(p,3)),this.setAttribute("normal",new q(m,3)),this.setAttribute("uv",new q(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.width,t.height,t.widthSegments,t.heightSegments)}};var _n=class o extends _t{constructor(t=new qt([new I(0,.5),new I(-.5,-.5),new I(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],s=[],r=[],a=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(a,l,c),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new q(i,3)),this.setAttribute("normal",new q(s,3)),this.setAttribute("uv",new q(r,2));function h(c){let u=i.length/3,f=c.extractPoints(e),d=f.shape,p=f.holes;Lt.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,y=p.length;g<y;g++){let x=p[g];Lt.isClockWise(x)===!0&&(p[g]=x.reverse())}let m=Lt.triangulateShape(d,p);for(let g=0,y=p.length;g<y;g++){let x=p[g];d=d.concat(x)}for(let g=0,y=d.length;g<y;g++){let x=d[g];i.push(x.x,x.y,0),s.push(0,0,1),r.push(x.x,x.y)}for(let g=0,y=m.length;g<y;g++){let x=m[g],v=x[0]+u,_=x[1]+u,S=x[2]+u;n.push(v,_,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return vo(e,t)}static fromJSON(t,e){let n=[];for(let i=0,s=t.shapes.length;i<s;i++){let r=e[t.shapes[i]];n.push(r)}return new o(n,t.curveSegments)}};function vo(o,t){if(t.shapes=[],Array.isArray(o))for(let e=0,n=o.length;e<n;e++){let i=o[e];t.shapes.push(i.uuid)}else t.shapes.push(o.uuid);return t}var xn=class o extends _t{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(r+a,Math.PI),h=0,c=[],u=new M,f=new M,d=[],p=[],m=[],g=[];for(let y=0;y<=n;y++){let x=[],v=y/n,_=0;y===0&&r===0?_=.5/e:y===n&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let T=S/e;u.x=-t*Math.cos(i+T*s)*Math.sin(r+v*a),u.y=t*Math.cos(r+v*a),u.z=t*Math.sin(i+T*s)*Math.sin(r+v*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),g.push(T+_,1-v),x.push(h++)}c.push(x)}for(let y=0;y<n;y++)for(let x=0;x<e;x++){let v=c[y][x+1],_=c[y][x],S=c[y+1][x],T=c[y+1][x+1];(y!==0||r>0)&&d.push(v,_,T),(y!==n-1||l<Math.PI)&&d.push(_,S,T)}this.setIndex(d),this.setAttribute("position",new q(p,3)),this.setAttribute("normal",new q(m,3)),this.setAttribute("uv",new q(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var de=class extends tn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Z(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rr,this.normalScale=new I(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xt,this.combine=ms,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Hn(o,t){return!o||o.constructor===t?o:typeof t.BYTES_PER_ELEMENT=="number"?new t(o):Array.prototype.slice.call(o)}function Mo(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}var fe=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}for(;n<r;){let a=n+r>>>1;t<e[a]?r=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oi=class extends fe{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yi,endingEnd:Yi}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,a=i[s],l=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case Zi:s=t,a=2*e-n;break;case Ji:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zi:r=t,l=2*n-e;break;case Ji:r=1,l=n+i[1]-i[0];break;default:r=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),m=p*p,g=m*p,y=-f*g+2*f*m-f*p,x=(1+f)*g+(-1.5-2*f)*m+(-.5+f)*p+1,v=(-1-d)*g+(1.5+d)*m+.5*p,_=d*g-d*m;for(let S=0;S!==a;++S)s[S]=y*r[c+S]+x*r[h+S]+v*r[l+S]+_*r[u+S];return s}},ai=class extends fe{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(n-e)/(i-e),u=1-c;for(let f=0;f!==a;++f)s[f]=r[h+f]*u+r[l+f]*c;return s}},li=class extends fe{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},yt=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hn(e,this.TimeBufferType),this.values=Hn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Hn(t.times,Array),values:Hn(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new li(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ai(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oi(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case je:e=this.InterpolantFactoryMethodDiscrete;break;case qn:e=this.InterpolantFactoryMethodLinear;break;case Gn:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return je;case this.InterpolantFactoryMethodLinear:return qn;case this.InterpolantFactoryMethodSmooth:return Gn}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<t;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),t=!1;break}r=l}if(i!==void 0&&Mo(i))for(let a=0,l=i.length;a!==l;++a){let h=i[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Gn,s=t.length-1,r=1;for(let a=1;a<s;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let m=e[u+p];if(m!==e[f+p]||m!==e[d+p]){l=!0;break}}}if(l){if(a!==r){t[r]=t[a];let u=a*n,f=r*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,l=r*n,h=0;h!==n;++h)e[l+h]=e[a+h];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};yt.prototype.ValueTypeName="";yt.prototype.TimeBufferType=Float32Array;yt.prototype.ValueBufferType=Float32Array;yt.prototype.DefaultInterpolation=qn;var ne=class extends yt{constructor(t,e,n){super(t,e,n)}};ne.prototype.ValueTypeName="bool";ne.prototype.ValueBufferType=Array;ne.prototype.DefaultInterpolation=je;ne.prototype.InterpolantFactoryMethodLinear=void 0;ne.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends yt{constructor(t,e,n,i){super(t,e,n,i)}};ci.prototype.ValueTypeName="color";var hi=class extends yt{constructor(t,e,n,i){super(t,e,n,i)}};hi.prototype.ValueTypeName="number";var ui=class extends fe{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),h=t*a;for(let c=h+a;h!==c;h+=4)Rt.slerpFlat(s,0,r,h-a,r,h,l);return s}},yn=class extends yt{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ui(this.times,this.values,this.getValueSize(),t)}};yn.prototype.ValueTypeName="quaternion";yn.prototype.InterpolantFactoryMethodSmooth=void 0;var ie=class extends yt{constructor(t,e,n){super(t,e,n)}};ie.prototype.ValueTypeName="string";ie.prototype.ValueBufferType=Array;ie.prototype.DefaultInterpolation=je;ie.prototype.InterpolantFactoryMethodLinear=void 0;ie.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends yt{constructor(t,e,n,i){super(t,e,n,i)}};di.prototype.ValueTypeName="vector";var fi=class{constructor(t,e,n){let i=this,s=!1,r=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(c){a++,s===!1&&i.onStart!==void 0&&i.onStart(c,r,a),s=!0},this.itemEnd=function(c){r++,i.onProgress!==void 0&&i.onProgress(c,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,f=h.length;u<f;u+=2){let d=h[u],p=h[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},fr=new fi,pi=class{constructor(t){this.manager=t!==void 0?t:fr,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var vs="\\[\\]\\.:\\/",So=new RegExp("["+vs+"]","g"),Ms="[^"+vs+"]",bo="[^"+vs.replace("\\.","")+"]",To=/((?:WC+[\/:])*)/.source.replace("WC",Ms),wo=/(WCOD+)?/.source.replace("WCOD",bo),Eo=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ms),Ao=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ms),Co=new RegExp("^"+To+wo+Eo+Ao+"$"),Ro=["material","materials","bones","map"],as=class{constructor(t,e,n){let i=n||X.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},X=class o{constructor(t,e,n){this.path=e,this.parsedPath=n||o.parseTrackName(e),this.node=o.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new o.Composite(t,e,n):new o(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(So,"")}static parseTrackName(t){let e=Co.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Ro.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=o.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let r=t[i];if(r===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};X.Composite=as;X.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};X.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};X.prototype.GetterByBindingType=[X.prototype._getValue_direct,X.prototype._getValue_array,X.prototype._getValue_arrayElement,X.prototype._getValue_toArray];X.prototype.SetterByBindingTypeAndVersioning=[[X.prototype._setValue_direct,X.prototype._setValue_direct_setNeedsUpdate,X.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[X.prototype._setValue_array,X.prototype._setValue_array_setNeedsUpdate,X.prototype._setValue_array_setMatrixWorldNeedsUpdate],[X.prototype._setValue_arrayElement,X.prototype._setValue_arrayElement_setNeedsUpdate,X.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[X.prototype._setValue_fromArray,X.prototype._setValue_fromArray_setNeedsUpdate,X.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ec=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var No=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fo=`#ifdef USE_ALPHAHASH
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
#endif`,Oo=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bo=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zo=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ko=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vo=`#ifdef USE_AOMAP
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
#endif`,Ho=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Go=`#ifdef USE_BATCHING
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
#endif`,Wo=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xo=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qo=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yo=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zo=`#ifdef USE_IRIDESCENCE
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
#endif`,Jo=`#ifdef USE_BUMPMAP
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
#endif`,$o=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ko=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jo=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ta=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ea=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,na=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ia=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sa=`#define PI 3.141592653589793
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
} // validated`,ra=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,oa=`vec3 transformedNormal = objectNormal;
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
#endif`,aa=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,la=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ca=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ha=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ua="gl_FragColor = linearToOutputTexel( gl_FragColor );",da=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fa=`#ifdef USE_ENVMAP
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
#endif`,pa=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,ma=`#ifdef USE_ENVMAP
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
#endif`,ga=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_a=`#ifdef USE_ENVMAP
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
#endif`,xa=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ya=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,va=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ma=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sa=`#ifdef USE_GRADIENTMAP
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
}`,ba=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ta=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wa=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ea=`uniform bool receiveShadow;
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
#endif`,Aa=`#ifdef USE_ENVMAP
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
#endif`,Ca=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ra=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ia=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pa=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,La=`PhysicalMaterial material;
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
#endif`,Da=`struct PhysicalMaterial {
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
}`,Ua=`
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
#endif`,Na=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fa=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Oa=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ba=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,za=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ka=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Va=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ha=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ga=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wa=`#if defined( USE_POINTS_UV )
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
#endif`,Xa=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qa=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ya=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Za=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ja=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$a=`#ifdef USE_MORPHTARGETS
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
#endif`,Ka=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qa=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ja=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,el=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,il=`#ifdef USE_NORMALMAP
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
#endif`,sl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ol=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,al=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ll=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ul=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ml=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_l=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yl=`float getShadowMask() {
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
}`,vl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ml=`#ifdef USE_SKINNING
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
#endif`,Sl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bl=`#ifdef USE_SKINNING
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
#endif`,Tl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,El=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Al=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cl=`#ifdef USE_TRANSMISSION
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
#endif`,Rl=`#ifdef USE_TRANSMISSION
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
#endif`,Il=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ll=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ul=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nl=`uniform sampler2D t2D;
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
}`,Fl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ol=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kl=`#include <common>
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
}`,Vl=`#if DEPTH_PACKING == 3200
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
}`,Hl=`#define DISTANCE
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
}`,Gl=`#define DISTANCE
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
}`,Wl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ql=`uniform float scale;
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
}`,Yl=`uniform vec3 diffuse;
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
}`,Zl=`#include <common>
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
}`,Jl=`uniform vec3 diffuse;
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
}`,$l=`#define LAMBERT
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
}`,Kl=`#define LAMBERT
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
}`,Ql=`#define MATCAP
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
}`,jl=`#define MATCAP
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
}`,tc=`#define NORMAL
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
}`,ec=`#define NORMAL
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
}`,nc=`#define PHONG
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
}`,ic=`#define PHONG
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
}`,sc=`#define STANDARD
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
}`,rc=`#define STANDARD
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
}`,oc=`#define TOON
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
}`,ac=`#define TOON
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
}`,lc=`uniform float size;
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
}`,cc=`uniform vec3 diffuse;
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
}`,hc=`#include <common>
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
}`,uc=`uniform vec3 color;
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
}`,dc=`uniform float rotation;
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
}`,fc=`uniform vec3 diffuse;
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
}`,G={alphahash_fragment:No,alphahash_pars_fragment:Fo,alphamap_fragment:Oo,alphamap_pars_fragment:Bo,alphatest_fragment:zo,alphatest_pars_fragment:ko,aomap_fragment:Vo,aomap_pars_fragment:Ho,batching_pars_vertex:Go,batching_vertex:Wo,begin_vertex:Xo,beginnormal_vertex:qo,bsdfs:Yo,iridescence_fragment:Zo,bumpmap_pars_fragment:Jo,clipping_planes_fragment:$o,clipping_planes_pars_fragment:Ko,clipping_planes_pars_vertex:Qo,clipping_planes_vertex:jo,color_fragment:ta,color_pars_fragment:ea,color_pars_vertex:na,color_vertex:ia,common:sa,cube_uv_reflection_fragment:ra,defaultnormal_vertex:oa,displacementmap_pars_vertex:aa,displacementmap_vertex:la,emissivemap_fragment:ca,emissivemap_pars_fragment:ha,colorspace_fragment:ua,colorspace_pars_fragment:da,envmap_fragment:fa,envmap_common_pars_fragment:pa,envmap_pars_fragment:ma,envmap_pars_vertex:ga,envmap_physical_pars_fragment:Aa,envmap_vertex:_a,fog_vertex:xa,fog_pars_vertex:ya,fog_fragment:va,fog_pars_fragment:Ma,gradientmap_pars_fragment:Sa,lightmap_pars_fragment:ba,lights_lambert_fragment:Ta,lights_lambert_pars_fragment:wa,lights_pars_begin:Ea,lights_toon_fragment:Ca,lights_toon_pars_fragment:Ra,lights_phong_fragment:Ia,lights_phong_pars_fragment:Pa,lights_physical_fragment:La,lights_physical_pars_fragment:Da,lights_fragment_begin:Ua,lights_fragment_maps:Na,lights_fragment_end:Fa,logdepthbuf_fragment:Oa,logdepthbuf_pars_fragment:Ba,logdepthbuf_pars_vertex:za,logdepthbuf_vertex:ka,map_fragment:Va,map_pars_fragment:Ha,map_particle_fragment:Ga,map_particle_pars_fragment:Wa,metalnessmap_fragment:Xa,metalnessmap_pars_fragment:qa,morphinstance_vertex:Ya,morphcolor_vertex:Za,morphnormal_vertex:Ja,morphtarget_pars_vertex:$a,morphtarget_vertex:Ka,normal_fragment_begin:Qa,normal_fragment_maps:ja,normal_pars_fragment:tl,normal_pars_vertex:el,normal_vertex:nl,normalmap_pars_fragment:il,clearcoat_normal_fragment_begin:sl,clearcoat_normal_fragment_maps:rl,clearcoat_pars_fragment:ol,iridescence_pars_fragment:al,opaque_fragment:ll,packing:cl,premultiplied_alpha_fragment:hl,project_vertex:ul,dithering_fragment:dl,dithering_pars_fragment:fl,roughnessmap_fragment:pl,roughnessmap_pars_fragment:ml,shadowmap_pars_fragment:gl,shadowmap_pars_vertex:_l,shadowmap_vertex:xl,shadowmask_pars_fragment:yl,skinbase_vertex:vl,skinning_pars_vertex:Ml,skinning_vertex:Sl,skinnormal_vertex:bl,specularmap_fragment:Tl,specularmap_pars_fragment:wl,tonemapping_fragment:El,tonemapping_pars_fragment:Al,transmission_fragment:Cl,transmission_pars_fragment:Rl,uv_pars_fragment:Il,uv_pars_vertex:Pl,uv_vertex:Ll,worldpos_vertex:Dl,background_vert:Ul,background_frag:Nl,backgroundCube_vert:Fl,backgroundCube_frag:Ol,cube_vert:Bl,cube_frag:zl,depth_vert:kl,depth_frag:Vl,distanceRGBA_vert:Hl,distanceRGBA_frag:Gl,equirect_vert:Wl,equirect_frag:Xl,linedashed_vert:ql,linedashed_frag:Yl,meshbasic_vert:Zl,meshbasic_frag:Jl,meshlambert_vert:$l,meshlambert_frag:Kl,meshmatcap_vert:Ql,meshmatcap_frag:jl,meshnormal_vert:tc,meshnormal_frag:ec,meshphong_vert:nc,meshphong_frag:ic,meshphysical_vert:sc,meshphysical_frag:rc,meshtoon_vert:oc,meshtoon_frag:ac,points_vert:lc,points_frag:cc,shadow_vert:hc,shadow_frag:uc,sprite_vert:dc,sprite_frag:fc},R={common:{diffuse:{value:new Z(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new k},alphaMap:{value:null},alphaMapTransform:{value:new k},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new k}},envmap:{envMap:{value:null},envMapRotation:{value:new k},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new k}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new k}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new k},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new k},normalScale:{value:new I(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new k},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new k}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new k}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new k}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Z(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Z(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new k},alphaTest:{value:0},uvTransform:{value:new k}},sprite:{diffuse:{value:new Z(16777215)},opacity:{value:1},center:{value:new I(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new k},alphaMap:{value:null},alphaMapTransform:{value:new k},alphaTest:{value:0}}},pr={basic:{uniforms:ct([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:ct([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.fog,R.lights,{emissive:{value:new Z(0)}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:ct([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.fog,R.lights,{emissive:{value:new Z(0)},specular:{value:new Z(1118481)},shininess:{value:30}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:ct([R.common,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.roughnessmap,R.metalnessmap,R.fog,R.lights,{emissive:{value:new Z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},toon:{uniforms:ct([R.common,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.gradientmap,R.fog,R.lights,{emissive:{value:new Z(0)}}]),vertexShader:G.meshtoon_vert,fragmentShader:G.meshtoon_frag},matcap:{uniforms:ct([R.common,R.bumpmap,R.normalmap,R.displacementmap,R.fog,{matcap:{value:null}}]),vertexShader:G.meshmatcap_vert,fragmentShader:G.meshmatcap_frag},points:{uniforms:ct([R.points,R.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},dashed:{uniforms:ct([R.common,R.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G.linedashed_vert,fragmentShader:G.linedashed_frag},depth:{uniforms:ct([R.common,R.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},normal:{uniforms:ct([R.common,R.bumpmap,R.normalmap,R.displacementmap,{opacity:{value:1}}]),vertexShader:G.meshnormal_vert,fragmentShader:G.meshnormal_frag},sprite:{uniforms:ct([R.sprite,R.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag},background:{uniforms:{uvTransform:{value:new k},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G.background_vert,fragmentShader:G.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new k}},vertexShader:G.backgroundCube_vert,fragmentShader:G.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G.cube_vert,fragmentShader:G.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G.equirect_vert,fragmentShader:G.equirect_frag},distanceRGBA:{uniforms:ct([R.common,R.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G.distanceRGBA_vert,fragmentShader:G.distanceRGBA_frag},shadow:{uniforms:ct([R.lights,R.fog,{color:{value:new Z(0)},opacity:{value:1}}]),vertexShader:G.shadow_vert,fragmentShader:G.shadow_frag}};pr.physical={uniforms:ct([pr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new k},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new k},clearcoatNormalScale:{value:new I(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new k},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new k},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new k},sheen:{value:0},sheenColor:{value:new Z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new k},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new k},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new k},transmissionSamplerSize:{value:new I},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new k},attenuationDistance:{value:0},attenuationColor:{value:new Z(0)},specularColor:{value:new Z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new k},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new k},anisotropyVector:{value:new I},anisotropyMap:{value:null},anisotropyMapTransform:{value:new k}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};var pe=(1+Math.sqrt(5))/2,Ne=1/pe,s0=[new M(-pe,Ne,0),new M(pe,Ne,0),new M(-Ne,0,pe),new M(Ne,0,pe),new M(0,pe,-Ne),new M(0,pe,Ne),new M(-1,1,-1),new M(1,1,-1),new M(-1,1,1),new M(1,1,1)];var r0=new Float32Array(16),o0=new Float32Array(9),a0=new Float32Array(4);var l0={[ls]:cs,[hs]:fs,[us]:ps,[Ke]:ds,[cs]:ls,[fs]:hs,[ps]:us,[ds]:Ke};function gr(o,t=!1){let e=o[0].index!==null,n=new Set(Object.keys(o[0].attributes)),i=new Set(Object.keys(o[0].morphAttributes)),s={},r={},a=o[0].morphTargetsRelative,l=new _t,h=0;for(let c=0;c<o.length;++c){let u=o[c],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,c),h+=d}}if(e){let c=0,u=[];for(let f=0;f<o.length;++f){let d=o[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+c);c+=o[f].attributes.position.count}l.setIndex(u)}for(let c in s){let u=mr(s[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in r){let u=r[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<u;++f){let d=[];for(let m=0;m<r[c].length;++m)d.push(r[c][m][f]);let p=mr(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}return l}function mr(o){let t,e,n,i=-1,s=0;for(let h=0;h<o.length;++h){let c=o[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=c.gpuType),i!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*e}let r=new t(s),a=new bt(r,e,n),l=0;for(let h=0;h<o.length;++h){let c=o[h];if(c.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=c.count;f<d;f++)for(let p=0;p<e;p++){let m=c.getComponent(f,p);a.setComponent(f+u,p,m)}}else r.set(c.array,l);l+=c.count*e}return i!==void 0&&(a.gpuType=i),a}function bs(o){return()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296}function _r(o,t,e){let n=document.createElement("canvas");n.width=o,n.height=t,e(n.getContext("2d"),o,t);let i=new sn(n);return i.colorSpace=dt,i.anisotropy=8,i}function xr(){let o=bs(173),t=_r(1024,1024,(e,n,i)=>{e.fillStyle="#abaeac",e.fillRect(0,0,n,i);for(let s=0;s<8;s++)for(let r=-1;r<8;r++){let a=Math.floor(o()*15);e.fillStyle="rgb("+(220+a)+","+(213+a)+","+(200+a)+")",e.fillRect(s*128+1,r*128+1+64*(s%2),126,126)}for(let s=0;s<52e3;s++)e.fillStyle=o()<.5?"#ffffff38":"#6e607320",e.fillRect(o()*1024,o()*1024,o()*3,o()*3)});return t.wrapS=t.wrapT=Qe,t.repeat.set(1/6.4,1/6.4),new de({map:t})}function yr(o){let t={box:new Ie,window:new Ie,lamp:new Ut(1,1,1,12),ball:new xn(1,10,7),crown:new on(1,0),leaf:new mn(1,0),cylinder:new Ut(1,1,1,10),disc:new Ut(1,1,1,56),cone:new Ut(.6,1,1,8)},e=new Map,n=new Map,i=new It,s=new de,r=s.clone(),a=new Z,l=new Map;function h(x){return typeof x=="object"?x:(l.has(x)||l.set(x,new de({color:x})),l.get(x))}function c(x,v,_,S,T,w,b,A,E=0,D=!0,F=0,B=0){let V=["crown","leaf","cone","box","cylinder","window"].includes(x)?Math.floor(_/88)+","+Math.floor(T/88):"",O=x+(D?"s":"-")+V;e.has(O)||e.set(O,{shape:x,shadow:D,parts:[]}),i.position.set(_,S,T),i.rotation.set(B,E,F,"YXZ"),i.scale.set(w,b,A),i.updateMatrix(),e.get(O).parts.push([i.matrix.clone(),a.set(v).clone()])}function u(x,v,_,S,T,w,b,A=0,E=!0,D=0,F=0){c("box",x,v,_,S,T,w,b,A,E,D,F)}function f(x,v,_,S,T=S,w=!0){let b=new M(...v),A=new M(..._),E=A.clone().sub(b),D=new Rt().setFromUnitVectors(new M(0,1,0),E.clone().normalize()),F=new Xt().setFromQuaternion(D,"YXZ");c("cylinder",x,...b.lerp(A,.5).toArray(),S,E.length(),T,F.y,w,F.z,F.x)}function d(x,v,_,S,T,w=.035,b=!1){let A=_[0]-v[0],E=_[1]-v[1];u(x,(v[0]+_[0])/2,S,(v[1]+_[1])/2,Math.hypot(A,E)+.03,w,T,Math.atan2(-E,A),b)}function p(x,v,_=0,S=0,T=!0){let w=new qt(x.map(([D,F])=>new I(D,-F))),b=S?new ue(w,{depth:S,bevelEnabled:!1}):new _n(w);b.rotateX(-Math.PI/2),b.translate(0,_,0);let A=h(v),E=A.uuid+!!S+T;n.has(E)||n.set(E,{m:A,shadow:!!S&&T,parts:[]}),n.get(E).parts.push(b)}function m(x,v,_,S,T,w=.04,b=0,A=2*Math.PI,E=80){let D=[],F=[];for(let B=0;B<=E;B++){let V=b+B*(A-b-1e-4)/E;D.push([x+_*Math.cos(V),v+_*Math.sin(V)]),F.push([x+(_-S)*Math.cos(V),v+(_-S)*Math.sin(V)])}p([...D,...F.reverse()],T,w)}function g(x,v,_,S,T,w,b,A="#ffffff",E="",D="Microsoft YaHei",F=800){let B=_r(Math.max(128,Math.round(128*T/w)),128,(O,J,tt)=>{E&&(O.fillStyle=E,O.fillRect(0,0,J,tt)),O.fillStyle=A,O.textAlign="center",O.textBaseline="middle",O.font=F+' 100px "'+D+'", sans-serif',O.fillText(x,J*.5,tt*.53,J*.95)}),V=new ee(new gn(T,w),new Re({map:B,transparent:!0,depthWrite:!1}));return V.position.set(v,_,S),V.rotation.y=b,o.add(V),V}function y(){for(let{shape:x,shadow:v,parts:_}of e.values()){let S=new nn(t[x],["window","lamp"].includes(x)?r:s,_.length);_.forEach(([T,w],b)=>{S.setMatrixAt(b,T),S.setColorAt(b,w)}),S.userData.detail=["crown","leaf","cone","cylinder","window"].includes(x),S.castShadow=v,S.receiveShadow=!0,o.add(S)}for(let{m:x,shadow:v,parts:_}of n.values()){let S=new ee(gr(_),x);S.receiveShadow=!0,S.castShadow=v,o.add(S),_.forEach(T=>T.dispose())}e.clear(),n.clear()}return{box:u,stamp:c,strip:d,surface:p,beam:f,ring:m,label:g,finish:y,windows:r}}function Mr(o){let t=[];function e(i){i.computeBoundingBox(),t.push({o:{geometry:i,matrixWorld:new ot},box:i.boundingBox})}function n(i,s,r){let a=new qt(i.map(([l,h])=>new I(l,-h)));e(new ue(a,{depth:r-s,bevelEnabled:!1}).rotateX(-Math.PI/2).translate(0,s,0))}n(o.boundary,-.5,.08);for(let[i,s,r,a,l]of o.obstacles)Array.isArray(r)?n(r,i,s):e(new Ut(l,l,s-i,10).translate(r,(i+s)/2,a));return{solid:t,plants:new Map}}var vr=["#ff8764","#fbce66","#cb9aff"];function Ts(o,t,e=1,n=0,i=0){let s,r=([h,,c])=>[h*e+n,c*e+i];function a(h,c){h.beginPath();for(let[u,f]of c)h.lineTo(u,f)}function l(h,c,u){let f=document.createElement("canvas");f.width=1260,f.height=900;let d=f.getContext("2d");d.setTransform(3,0,0,3,540,396),d.lineCap=d.lineJoin="round",d.fillStyle="#061721ed",d.fillRect(-180,-132,420,300);let p=(g,y)=>{a(d,g),d.closePath(),d.fillStyle=y,d.fill()},m=(g,y,x)=>{a(d,g),d.strokeStyle=y,d.lineWidth=x,d.stroke()};d.save(),d.translate(n,i),d.scale(e,e),p(o.boundary,"#1a4344"),m([...o.boundary,o.boundary[0]],"#538583",1);for(let{points:g,width:y}of o.roads)m(g,"#436461",y);if(o.plaza){p(o.plaza,"#516e6c"),p(o.track,"#915951"),p(o.pitch,"#366d59");for(let g of o.courts)p(g,"#427880");p(o.island,"#295345"),p(o.pond,"#247596")}else for(let g of o.lakes)p(g,"#19719a");for(let g of o.buildings)p(g.points.map(([y,x])=>[y+2,x+3]),"#102c33"),p(g.points,"#8aa6a6"),m([...g.points,g.points[0]],"#ccded5",.55);d.restore();for(let g=-180;g<=240;g+=20)m([[g,-132],[g,168]],"#d6ffff18",.45);for(let g=-120;g<168;g+=20)m([[-180,g],[240,g]],"#d6ffff18",.45);for(let g of h){let y=c.roads[g].map(r);m(y,"#0b1624",u?4:7),m(y,vr[g%3],u?2:4),d.setLineDash([.5,7]),m(y,"#fff",1.3),d.setLineDash([]);let[x,v]=y[0];d.beginPath(),d.arc(x,v,u?3:6,0,Math.PI*2),d.fillStyle=vr[g%3],d.fill()}d.textAlign="center",d.lineWidth=u?2.8:4,d.strokeStyle="#081b26";for(let[g,y,x]of t.slice(0,u?t.length:3))d.font="bold "+(u?7:15)+"px system-ui",d.strokeText(g,y,x),d.fillStyle="#edfffe",d.fillText(g,y,x);return d.font="bold "+(u?7:13)+"px system-ui",d.fillStyle="#90d9d6",d.fillText("\u2191 N",213,-104),f}return function(c,u,f,d,p,m){let g=c.canvas,y=m?3:1;if(g.width!==420*y&&(g.width=420*y,g.height=300*y),!d||!p)return;let x=d.escape?[]:p.routes||[0,1,2],v=x.join()+m;(s?.key!==v||s.config!==d)&&(s={key:v,config:d,layer:l(x,d,m)}),c.save(),c.resetTransform(),c.clearRect(0,0,g.width,g.height),c.drawImage(s.layer,0,0,g.width,g.height),c.setTransform(y,0,0,y,180*y,132*y);function _(T,w,b,A=!1){let[E,D]=r(T);c.save(),c.translate(E,D),c.fillStyle=w,c.strokeStyle="#061b27",c.lineWidth=m?1:1.8,m||(b*=1.85),c.beginPath(),A?(c.rotate(Math.PI/4),c.rect(-b,-b,2*b,2*b)):c.arc(0,0,b,0,Math.PI*2),c.fill(),c.stroke(),c.restore()}for(let[T]of p.rifts||[])_(d.rifts[T][0],"#c362ff",3,!0);for(let[,,,T]of p.towers||[])_(T,"#69acf4",2.1,!0);for(let[,T]of p.crates||[])_(T,"#ffc445",2.4,!0);for(let T of window.__campusWorld?.getRemotePlayers?.()||[]){let w=T[6]==="zombie";_(T,w?"#ff405c":"#67ff9e",w?1.9:2.7,w)}let S=d.roads[0].at(-1);if(_(S,"#47ffe3",3.7,!d.escape),d.escape){let[T,w]=r(S),b=m?7:14;c.save(),c.translate(T,w),c.strokeStyle="#47ffe3",c.lineWidth=m?1:1.5,a(c,[[0,0],[-b*2,-b*2],[-b*3,-b*2]]),c.stroke(),c.textAlign="right",c.font="bold "+b+"px system-ui",c.lineWidth=m?3:5,c.strokeStyle="#091d29",c.fillStyle="#93ffed";let A=m?"\u51FA\u751F\u70B9 \xB7 \u5546\u5E97":"\u51FA\u751F\u70B9";c.strokeText(A,-b*3,-b*1.65),c.fillText(A,-b*3,-b*1.65),c.restore(),_(d.depot,"#a6ff93",2.4)}if(m){let[T,w]=r(d.depot);c.strokeStyle="#9affbb",c.lineWidth=1,a(c,[[T,w],[52,-33],[75,-33]]),c.stroke(),c.fillStyle="#091d29",c.fillRect(52,-39,33,11),c.fillStyle="#9affbb",c.font="bold 7px system-ui",c.fillText("\u5F39\u836F\u7BB1",56,-31)}c.translate(...r([u[0],0,-u[1]])),c.rotate(-f),m||c.scale(1.8,1.8),a(c,[[-1,0],[-11,-16],[11,-16],[1,0]]),c.fillStyle="#bcffff60",c.fill(),a(c,[[0,-7],[4,4],[0,2],[-4,4]]),c.closePath(),c.strokeStyle="#062636",c.lineWidth=2,c.stroke(),c.fillStyle="#fff",c.fill(),c.restore()}}var rt={outer:57,network:[[3,[[296.7,138.3],[307.8,133.1],[317.1,124.9],[323.4,117.4],[328.1,108.3]]],[1.7,[[157.5,-153],[177.2,-150.4],[199.9,-155.2],[214.8,-155.7],[222.5,-158.7],[227.5,-164.8]]],[3,[[178,96.1],[174,95.6]]],[3,[[137.5,-293],[141.8,-292],[168.1,-265.7]]],[3,[[287.7,133.5],[280.4,132.6],[261.5,125.1]]],[1.7,[[434.1,318.3],[424.5,279.7]]],[1.7,[[461.1,-163.4],[460.6,-173.6],[468,-177.2]]],[1.7,[[309.1,-234.8],[317,-238.8],[325.1,-245.6],[343.8,-272.3]]],[1.7,[[274.4,-243.3],[272.8,-234.4],[277.3,-225.4],[274.8,-210.7],[275.7,-204.1]]],[3,[[-230.9,-135.3],[-171.3,-124.8],[-163.1,-121.4],[-155.5,-116]]],[3,[[177.1,-256],[179,-252.5],[177.7,-248.8]]],[3,[[405,-320.3],[399.6,-313.1]]],[3,[[141.7,341.1],[144,335.8],[145.1,292.5]]],[3,[[-246.4,-141.8],[-242.2,-138.4]]],[3,[[-144.7,-125.4],[-241.4,-137.7]]],[3,[[139.7,224.4],[140.4,298.3],[138.6,332.3]]],[3,[[138.6,332.3],[141.7,341.1]]],[1.7,[[-438.2,27.3],[-452.4,31.6],[-458.4,35.4],[-520.2,134.9],[-524.9,152.4],[-525.4,173.6],[-508.2,316.6],[-505.9,330.1],[-502.4,339],[-497.8,341.2],[-487.3,338.3],[-472.3,346.4],[-462.7,340],[-429.6,331.4]]],[3,[[145.1,292.5],[145.9,227.2]]],[3,[[-165.4,-205.7],[-179.2,-199.6]]],[3,[[168.9,-266.5],[142.7,-292.7],[138.1,-293.7]]],[3,[[-41.6,-237],[132.2,-273.3]]],[3,[[143.7,176.5],[139.9,131.1],[121.6,94]]],[3,[[-5.5,-41.8],[-20.7,-54]]],[3,[[-20.7,-54],[-27.4,-58.9]]],[3,[[-27.4,-58.9],[-42.7,-68.7]]],[3,[[-31.8,-84.3],[9.2,-107.4]]],[3,[[47.4,-93],[63.8,-65.6],[91.5,-36.4]]],[1.7,[[75.1,1.6],[88.2,-10.2],[106.5,-23.3]]],[3,[[91.5,-36.4],[106.5,-23.3]]],[1.7,[[91.9,-16.9],[70.9,-.6]]],[1.7,[[104,-25.3],[91.9,-16.9]]],[3,[[-48.2,-72.4],[-54.9,-76.5]]],[3,[[124,142.2],[128.4,154.4],[136.8,188.9],[140,217.8]]],[3,[[189,-259],[184,-254.7],[177.9,-256.7]]],[1.7,[[227.5,-164.8],[221.3,-158.8],[214.6,-156.5],[199.8,-156],[177.2,-151.2],[157.9,-153.7]]],[3,[[327.5,103.1],[316.2,119.3],[304.1,129.4],[296.6,132.5]]],[3,[[147.3,23.6],[142.8,9.6],[136.7,-2.6],[107.2,-27.4]]],[3,[[143.3,14.4],[165.4,86.8],[171.1,96.7],[177.3,99.7]]],[1.7,[[377.2,-318],[377.8,-315.1],[364.2,-290.3],[343.3,-273],[323.5,-245.2],[309.6,-235.6]]],[1.7,[[262.6,-199.9],[254.7,-208],[249.4,-219.5],[250.6,-229.6],[255.4,-236.2]]],[3,[[106.5,-23.3],[140.5,5.8],[143.3,14.4]]],[3,[[107.2,-27.4],[86.5,-45.5],[72.4,-60.3],[65.8,-68.2],[50.5,-94.6]]],[3,[[146,220.2],[144.5,187.8]]],[3,[[261.1,130.7],[277.8,137.8],[287.6,139.4]]],[3,[[261.8,-113.8],[266.2,-125.2]]],[1.7,[[242.3,-20.1],[235.2,-26.6],[228.8,-27.4],[222.6,-23.8],[211,-10.6],[206.6,-9.3],[201.7,-10.9],[193,-22.1],[178.1,-56.7],[172.2,-63.9],[165.5,-67.2],[157.5,-64.4],[143.1,-47.3],[135.3,-41.1],[107.2,-27.4]]],[3,[[192.9,196.8],[193.8,202.5]]],[3,[[192.9,196.8],[181.8,217.6],[172.9,225],[165.1,227.3],[146,220.2]]],[3,[[194.6,200.6],[193.7,194.9]]],[1.7,[[303.2,-114.8],[303.6,-119.3],[302.4,-123.5],[301.1,-116.7],[302,-113.6],[303.2,-114.8]]],[3,[[197.1,374.3],[197,379.9]]],[1.7,[[468,-177.2],[474.7,-180.4],[485.2,-179.9],[495.1,-186.9],[494.6,-190.4]]],[1.7,[[465.8,-156.8],[485.2,-165.6]]],[1.7,[[-434.9,325.2],[-480.1,333.2],[-497.4,338],[-502.1,336.3],[-507.1,319],[-524.3,177.2],[-523.9,152.7],[-519.7,138],[-461,42.1],[-455.6,36.5]]],[3,[[174,95.6],[170,91.9],[165.4,82.6],[147.3,23.6]]],[3,[[-42.7,-68.7],[-48.2,-72.4]]],[3,[[-48.2,-72.4],[-31.8,-84.3]]],[3,[[-54.9,-76.5],[-128.9,-120.8],[-135.7,-124.1],[-144.7,-125.4]]],[3,[[-254.4,-136.8],[-276.8,-124.1],[-282,-116]]],[1.7,[[220.1,385.5],[221.6,378],[229.5,362],[239.7,273.3]]],[1.7,[[229.5,362],[234.2,360.5],[246.2,309.5],[249.3,305.9],[251.3,283.1]]],[3,[[-240.7,-145.9],[-254.4,-136.8]]],[3,[[-235.7,-150.1],[-240.2,-146.3]]],[3,[[-240.1,-140],[-233.5,-145.2]]],[3,[[-233.1,-145.6],[-229.1,-149.5]]],[1.7,[[219.5,387.2],[217.8,394.3],[219.7,399.7]]],[1.7,[[237.7,398.9],[226.7,407.3]]],[1.7,[[226.7,407.3],[229.5,411.7]]],[3,[[145.9,227.2],[146,220.2]]],[3,[[150.9,228.8],[164.3,233.6],[175.3,230.8],[184.5,220.8],[193.8,202.5]]],[3,[[140,217.8],[139.7,224.4]]],[3,[[140,217.8],[127.6,216.5]]],[3,[[-53.8,-67.9],[-48.2,-72.4]]],[3,[[-428.2,23.2],[-434.1,25.9]]],[1.7,[[-455.6,36.5],[-452,34.8],[-437.8,33.8]]],[3,[[-241.4,-137.7],[-230.9,-135.3]]],[3,[[-243.3,-137.7],[-254.4,-136.8]]],[1.7,[[302.4,-123.5],[303.1,-139.6],[307,-146],[315.1,-149.1],[330.3,-148.9],[337.3,-155.5],[340.4,-166.3],[338.3,-178.9]]],[1.7,[[494.6,-190.4],[496,-191.3],[497.8,-199.3]]],[1.7,[[399.8,-322.8],[382.9,-330.9]]],[1.7,[[372,-340.1],[364.9,-348.7],[358.1,-364.3]]],[1.7,[[304.3,-210.6],[300.9,-205],[295.8,-201.7],[274.9,-204],[268.8,-202.9],[260.3,-198.2],[254.2,-175.6],[257.2,-162]]],[1.7,[[340,-162.5],[351.8,-159.2]]],[1.7,[[210.4,39.6],[234.3,39.4]]],[1.7,[[205.2,39.6],[181.9,39.7]]],[1.7,[[235.8,20.1],[210.4,21.1]]],[1.7,[[210.2,78.3],[223.7,78.2]]],[1.7,[[106.5,-23.3],[138.3,-39],[155.7,-59.6],[161.9,-63.8],[166.8,-64],[173.2,-60.1],[179.4,-51.4],[184.9,-39.7]]],[3,[[255.5,-89.2],[261.8,-113.8]]],[3,[[265.3,-125.4],[262.4,-120],[254.4,-89.1]]],[3,[[233.7,125.2],[233.8,130.8]]],[3,[[194.6,200.6],[214.5,155.3],[225.1,138.8],[233.8,130.8]]],[3,[[233.7,125.2],[225.2,133.1],[216.5,145.4],[193.7,194.9]]],[3,[[242.3,-20.1],[235.5,58.7]]],[3,[[242.6,-16.1],[255.5,-89.2]]],[3,[[235.5,58.7],[233.7,125.2]]],[1.7,[[184.9,-39.7],[194.6,-16.1],[199.4,-9.7],[203.8,-6.6],[211.5,-8],[222.3,-20.3],[228.6,-24.3],[233.8,-24.3],[237.2,-22.6],[242.6,-16.1]]],[1.7,[[274.9,-79.2],[269.3,-42.9],[266.1,-9],[264,84.9],[261.1,130.7]]],[3,[[287.6,139.4],[296.7,138.3]]],[3,[[296.6,132.5],[287.7,133.5]]],[3,[[193.8,202.5],[198,264.7],[197.1,374.3]]],[3,[[177.3,99.7],[180.9,133.1],[192.9,196.8]]],[3,[[193.7,194.9],[182.3,136.2],[178.2,99.1]]],[3,[[197.7,378.2],[198.7,260.6],[194.6,200.6]]],[3,[[261.5,125.1],[247.5,120.9],[241.5,121.6],[233.7,125.2]]],[3,[[233.8,130.8],[240.5,127.8],[248.1,126.8],[261.1,130.7]]],[1.7,[[198.1,278.6],[201.2,277.8],[214.1,259.3],[220.5,257.7],[265.6,295.9],[270.2,309.6],[272.1,334.7],[270.9,376.1],[264.4,399.5]]],[3,[[178,96.1],[177.7,30.9],[184.5,-23.5],[193.5,-62.6],[205.3,-101.1],[215.7,-126.7],[224.3,-133.8]]],[3,[[223.8,-134.4],[204.8,-103.4],[192.9,-64.3],[185.1,-30.5],[180.6,-5.3],[177.5,24.7],[176.6,84]]],[3,[[176.6,84],[177.1,96.6]]],[3,[[145.9,227.2],[150.9,228.8]]],[1.7,[[309.1,97.5],[297.4,97.4]]],[1.7,[[297.4,97.4],[280.5,97.4]]],[1.7,[[303.2,41.3],[297.3,41.3]]],[1.7,[[280.5,21.3],[266,21.3]]],[1.7,[[280.5,42.1],[265.7,42.2]]],[1.7,[[321.2,78.4],[309.1,78.3]]],[1.7,[[155.9,-67.3],[155.9,-66.6],[157.9,-68.8],[155.9,-67.3]]],[1.7,[[153.2,-140.9],[153.1,-141],[151.7,-139.5],[151.8,-139.4],[153.2,-140.9]]],[1.7,[[215.9,-129.9],[216,-129.7],[217.6,-131.1],[217.5,-131.2],[215.9,-129.9]]],[1.7,[[165.4,-180],[175,-179.2],[196.3,-171.9],[206,-173],[217.7,-177.4]]],[1.7,[[189.9,-151.8],[189.9,-151.6],[191.9,-152.2],[191.9,-152.3],[189.9,-151.8]]],[1.7,[[163.7,-220.9],[150.9,-226.3],[140.5,-237.3],[77.7,-257.5]]],[1.7,[[270.6,377.8],[259.2,371.8],[253.7,376.6],[252.1,380.2]]],[3,[[-58.4,-235.9],[-104.9,-225.3],[-152.1,-210.7]]],[3,[[-207.1,-174.6],[-197.7,-183.5],[-185.1,-192.1],[-147.6,-209.3]]],[3,[[39.3,-116.5],[36.1,-123.8],[26.8,-133.4],[24,-141],[24.9,-146.4],[38.3,-175.4],[37.3,-179.7],[31.5,-184.7],[17.7,-190.1],[-4.6,-194.6],[-134.1,-208.7]]],[3,[[-147.6,-209.3],[-6.2,-193.9],[11.4,-190.6],[25.5,-185.8],[32.5,-181.3],[34.9,-175.4],[21.6,-146.5],[20.6,-140.9],[23.4,-133.2],[31.7,-124.5],[33.6,-120.6]]],[3,[[327.4,-117.1],[313.3,-67.5],[307,-55.4],[299.5,-48.8]]],[3,[[213.9,-195.5],[215.2,-181.9],[220.5,-170.9],[229.2,-162.4],[244.2,-154.1],[252.5,-147.2],[259.9,-137.6],[265.3,-125.4]]],[3,[[214.8,-195.8],[173.7,-239.7]]],[1.7,[[61.1,-258.3],[77.7,-257.5]]],[1.7,[[166.2,-266],[156.8,-257.2]]],[3,[[-52.1,-234.8],[-41.6,-237]]],[3,[[-48.5,-238],[-58.4,-235.9]]],[3,[[127.5,-274.6],[-48.5,-238]]],[3,[[33.6,-120.6],[7.6,-112.6],[-15.5,-102.4],[-41.2,-87],[-60.5,-71.5]]],[3,[[127.8,220.8],[132.7,221.3]]],[3,[[39.3,-116.5],[68.3,-123.8],[138,-131.3],[146.7,-136.9],[156.2,-148.2],[163.3,-163.4],[165.5,-177.7],[162.1,-200.5],[162.4,-214.3],[166.2,-227.8],[173.7,-239.7]]],[3,[[173.2,-239],[213.9,-195.5]]],[1.7,[[201.6,-230.8],[183.9,-249.6]]],[1.7,[[163.9,-190.1],[174.9,-189.5],[189.5,-191.1],[206.3,-187.1],[214,-187.6]]],[3,[[35.9,-115.6],[47.4,-93]]],[3,[[50.5,-94.6],[39.3,-116.5]]],[1.7,[[148.4,-281.8],[151.5,-281.3],[176.7,-254.8],[177.7,-248.8]]],[3,[[169.7,-243.4],[140.1,-275]]],[1.7,[[205.2,21.1],[194,21.2]]],[1.7,[[234.9,.7],[223.6,.8]]],[1.7,[[-192.4,-184.4],[-195.4,-182],[-191.8,-184.4],[-192.4,-184.4]]],[1.7,[[-196.7,-171.1],[-207.1,-174.6]]],[1.7,[[-212.4,-168.4],[-196.7,-171.1]]],[1.7,[[-81.8,-200],[-77.5,-202.6]]],[1.7,[[-160.8,-170.4],[-118.5,-173.3],[-87.2,-179.4],[-75.6,-183.3],[-67.9,-187.7],[-68.4,-191.1],[-75.5,-195.1]]],[1.7,[[-76.9,-195.6],[-81.8,-199.7]]],[1.7,[[-182.1,-170.6],[-163.2,-170.3]]],[3,[[-229.1,-149.5],[-212.4,-168.4]]],[1.7,[[309,41.3],[303.2,41.3]]],[3,[[177.7,-248.8],[172.7,-243.8],[169.7,-243.4]]],[1.7,[[190.2,-220.8],[235.6,-263.1]]],[1.7,[[235.6,-263.1],[190.2,-220.8]]],[3,[[177.9,-256.7],[171.4,-263.8]]],[1.7,[[189,-259],[184.4,-255.9],[179.8,-256.7],[154,-283.8],[153.5,-285.9]]],[3,[[170.5,-263.1],[177.1,-256]]],[1.7,[[-207.3,-186.1],[-210.3,-183.6],[-206.7,-186],[-207.3,-186.1]]],[3,[[-179.2,-199.6],[-197.8,-189],[-208.1,-180.9],[-235.7,-150.1]]],[3,[[-165.4,-205.7],[-190.7,-203.7]]],[3,[[-190.7,-203.7],[-181.5,-202.1],[-179.2,-199.6]]],[3,[[-225,-203.9],[-190.7,-203.7]]],[3,[[-225,-203.9],[-232.2,-204]]],[1.7,[[224.9,-252.8],[207.1,-271.8]]],[3,[[357.9,34.6],[374.6,-41.5],[384.9,-120.2],[389.9,-140.1],[393.1,-165],[396.2,-175.3],[406.5,-196.9],[407.6,-217.3],[404.7,-226.2],[399.5,-233.7],[353.3,-268.4],[320.7,-307.8],[308,-316.6],[293.9,-321.7]]],[3,[[300,-318.4],[312.8,-312],[322.3,-304.2],[355.9,-264.1],[397.7,-233.5],[403.1,-226.3],[406.1,-217],[405.1,-197.2],[394.9,-175.9],[391.7,-165.3],[388.5,-140.3],[383.6,-122.2],[373.4,-44.7],[359.9,19.5]]],[3,[[195.7,-263.1],[191.6,-261.1]]],[3,[[232.4,-224],[199.6,-259.3]]],[1.7,[[206,-273],[175.8,-305.2]]],[3,[[211.2,-241.1],[229.1,-221.5]]],[1.7,[[190.9,-289.1],[201.9,-299.3]]],[3,[[522.3,-193.4],[526.7,-212],[526.3,-217.9],[523.3,-223.9],[473.6,-259.6]]],[3,[[175.8,-305.2],[187.1,-320.4],[210.2,-360.5],[222.2,-373.3],[235.5,-383.4]]],[3,[[256.6,-240.7],[217.8,-282.2]]],[3,[[183.4,-317.8],[255.9,-240.3]]],[1.7,[[77.7,-257.5],[75.9,-259.4],[78.5,-261.9]]],[1.7,[[280,-281.6],[283,-248.4]]],[3,[[256.6,-240.7],[272.8,-247.3],[289.8,-248.1],[301,-244],[308.9,-235.3]]],[3,[[309.6,-235.6],[303.7,-242.8],[297.2,-246.9],[289.9,-248.9],[276.5,-248.8],[265.2,-245.9],[256.9,-241.9],[232.4,-224]]],[3,[[322.6,-405.4],[303.1,-371],[298.1,-359.6],[295.3,-342],[297.4,-325.4]]],[3,[[300,-318.4],[296.2,-338],[298.2,-356.9],[302.5,-368.3],[322.4,-403.4]]],[1.7,[[265.9,-280.6],[262,-317.9]]],[1.7,[[261.2,-317.6],[265.1,-280]]],[1.7,[[306.5,-271.9],[299.9,-276.8],[288.5,-280.9],[265.9,-280.6]]],[1.7,[[265.1,-280],[288,-280.2],[297.6,-277],[306.5,-271.9]]],[3,[[239.1,-385.9],[269.5,-406.2],[283.7,-411.5],[295,-412.5],[303.8,-411.5],[313.3,-408.5],[322.4,-403.4]]],[3,[[235.5,-383.4],[239.1,-385.9]]],[3,[[234.4,-384.9],[221.4,-375.1],[208.8,-361.5],[185.8,-321.4],[174.5,-306.6]]],[3,[[238.1,-387.4],[234.4,-384.9]]],[1.7,[[-47.2,-121.3],[-27.5,-109.8],[-20.4,-99.8]]],[1.7,[[-47.2,-121.3],[-47.6,-125.8],[-55,-130.8],[-52.9,-133],[-27.5,-144.7],[-17.5,-153.1],[14.8,-157.5],[17.5,-163.6],[24,-170.7]]],[3,[[312.2,-214.1],[337,-227.3],[349,-237.2],[364.5,-263],[395.8,-305.5]]],[3,[[400.5,-312.8],[405.7,-319.9]]],[1.7,[[343.8,-272.3],[364.9,-289.7],[378.8,-315],[381.2,-315.7]]],[1.7,[[469,-89.9],[450.2,-124],[442.5,-131.5],[439.4,-142.7],[442.3,-153.7],[454.7,-169.5],[461.1,-181.8],[464.6,-193.5],[466.3,-207.8]]],[1.7,[[370.2,-18],[422,199.4]]],[1.7,[[347.4,-33],[368.6,-110.6]]],[1.7,[[336.5,-183.2],[331.9,-188.4],[311.6,-200],[304.3,-210.6]]],[1.7,[[346.8,68.6],[402.1,300.9]]],[1.7,[[407,136.7],[416.7,102.4]]],[3,[[246.5,-153.4],[223.8,-134.4]]],[3,[[224.3,-133.8],[246.5,-153.4]]],[1.7,[[357.7,-70.7],[369.2,-22.2]]],[1.7,[[416.7,102.4],[417.2,90.9]]],[1.7,[[421.2,112.6],[418.5,103.3],[416.7,102.4]]],[3,[[392,-10.8],[368.6,-110.6],[345.7,-145.1]]],[3,[[324.5,-105.8],[356.9,30.5]]],[3,[[359.9,19.5],[327.4,-117.1]]],[1.7,[[304.7,-211],[311.4,-214.2]]],[3,[[345.4,-144.3],[366.5,-115],[391.8,-1]]],[1.7,[[477.9,-256.5],[473,-250.3],[467.2,-246.4],[405.9,-223.4]]],[1.7,[[406.2,-222.7],[467.5,-245.7],[473.6,-249.8],[478.6,-256.1]]],[1.7,[[393.5,-7.4],[348,159.2]]],[1.7,[[348.5,161.4],[394.1,-5.5]]],[1.7,[[431.1,155.3],[436.1,175.3],[435.1,200.5]]],[3,[[514.9,-173.8],[507.2,-155.8],[492.3,-134]]],[3,[[493.4,-133.1],[507.5,-153.6],[516.2,-173.4]]],[3,[[423.5,204],[453.4,14.7],[470.5,-63.4]]],[3,[[390.5,337.9],[380.9,364],[358.9,386.4],[343.3,394.9],[327.6,400.8],[311.2,404.5],[291.2,405.9],[274.1,404.4],[257.8,400.7],[214.2,383.2],[186.1,375.1],[172,363.4],[149.4,340.4],[138.6,332.3]]],[1.7,[[474.4,-89.2],[472,-86.6],[469,-89.9]]],[1.7,[[469,-89.9],[470.1,-71.6]]],[1.7,[[357.9,34.6],[369.1,81.9]]],[1.7,[[372.6,73.1],[360.9,23.6]]],[3,[[328.1,108.3],[342.8,78.9],[357.9,34.6]]],[3,[[359.9,19.5],[345.8,64.4],[327.5,103.1]]],[1.7,[[373.5,180.8],[362.6,220.7]]],[1.7,[[383.8,224],[372.9,263.9]]],[3,[[141.7,341.1],[157.5,355.2],[194.5,379.2],[215.5,385.6],[257.3,402.4],[273.8,406.1],[291.2,407.6],[308.9,406.6],[325.7,403.2],[344.1,396.5],[358.5,388.7],[381.9,369.8],[391.7,342.9]]],[3,[[492.3,-134],[485.4,-126.5],[477.7,-102.2],[458.2,-22.1],[422,199.4]]],[3,[[392.3,341],[300.2,-46]]],[3,[[445.2,74.7],[454.4,17.4]]],[3,[[454.4,17.4],[470.5,-63.4]]],[3,[[434.3,212.6],[438.5,213.7]]],[3,[[426.5,219.9],[429.1,216.2]]],[3,[[408.4,285.3],[412.8,274.4],[419.5,240.1]]],[3,[[438.5,213.7],[445,224],[453.8,257.1]]],[3,[[454.6,251.6],[442.5,195.6],[438.3,160.1],[438.9,119.3],[445.2,74.7]]],[3,[[419.5,240.1],[426.5,219.9]]],[1.7,[[314,-69.3],[345.8,64.4]]],[1.7,[[424.5,279.7],[422.6,272.1]]],[1.7,[[430.5,226.4],[422.6,272.1]]],[1.7,[[435.1,200.5],[430.5,226.4]]],[3,[[300.2,-46],[307.2,-52.6],[312.9,-62.9],[325,-103.6]]],[3,[[266.2,-125.2],[260.6,-138],[253.1,-147.8],[244.7,-154.7],[229.7,-163.1],[221.2,-171.4],[215.6,-183.7],[214.8,-195.8]]],[3,[[299.2,-45.7],[390.5,337.9]]],[3,[[472.6,-258.1],[522.7,-221.6],[524.9,-212.2],[519.4,-189.2]]],[3,[[322.6,-405.4],[313,-410.6],[303.9,-413.3],[292.2,-414.3],[282.3,-413],[268.1,-407.5],[238.1,-387.4]]],[3,[[395.1,-305.9],[363.9,-263.4],[348.5,-237.6],[336.7,-227.9],[311.4,-214.2]]],[1.7,[[246.5,-153.4],[257.2,-162]]],[1.7,[[449,-133.8],[464.6,-124.2],[476.4,-97.1]]],[1.7,[[459.1,-127.2],[458.4,-132.8],[466.8,-151.3]]],[1.7,[[466.8,-151.3],[484.3,-149.8]]],[1.7,[[466.8,-151.3],[464.9,-159.5],[461.1,-163.4]]],[3,[[470.5,-63.4],[484.7,-120.8],[493.4,-133.1]]],[3,[[325,-103.6],[328,-114.9],[344,-139.8],[352.6,-159.1],[352.5,-172.1],[345.3,-184.4]]],[3,[[344.9,-183.6],[351.8,-171.9],[351.8,-159.2],[343.3,-140.2],[329.5,-124.3],[327.4,-117.1]]],[3,[[345.3,-184.4],[318,-201.1],[314,-206.7],[312.2,-214.1]]],[3,[[311.4,-214.2],[313.3,-206.4],[317.5,-200.5],[344.9,-183.6]]],[3,[[309.8,-233],[311.2,-228.4]]],[3,[[519.4,-189.2],[514.9,-173.8]]],[3,[[422,199.4],[409.8,269.3],[402.1,300.9],[390.5,337.9]]],[3,[[390.5,337.9],[391.7,342.9]]],[3,[[408.4,285.3],[423.5,204]]],[3,[[391.7,342.9],[408.4,285.3]]],[1.7,[[257.2,-162],[265.2,-147.6]]],[1.7,[[265.2,-147.6],[266.8,-132.5],[270.9,-119.2],[301,-118.3]]],[1.7,[[265.2,-147.6],[257.2,-143]]],[1.7,[[265.2,-147.6],[257.2,-162]]],[1.7,[[323.3,55.5],[344.4,-22]]],[1.7,[[344.4,-22],[347.4,-33]]],[3,[[356.9,30.5],[357.9,34.6]]],[3,[[360.9,23.6],[359.9,19.5]]],[1.7,[[344.9,-183.6],[338.3,-178.9]]],[3,[[344.9,-183.6],[392.6,-201.8],[417.4,-206.6],[463.5,-207.5],[517.1,-194.1]]],[3,[[522.3,-193.4],[463.6,-208.1],[419,-207.3],[392.4,-202.5],[345.3,-184.4]]],[3,[[419.5,101.9],[394.1,-5.5]]],[3,[[431.1,155.3],[421.2,112.6]]],[3,[[416.7,102.4],[429.3,152.8],[431.1,155.3]]],[3,[[391.8,-1],[416.7,102.4]]],[3,[[196.5,-256.9],[202.2,-250.7]]],[3,[[202.2,-250.7],[211.2,-241.1]]],[3,[[435.5,-291.5],[403.4,-307.1]]],[3,[[439.1,-289.2],[435.5,-291.5]]],[3,[[-246.8,-135.7],[-243.3,-137.7]]],[3,[[-273.9,-116],[-269.3,-124],[-246.8,-135.7]]],[3,[[172.5,-240.4],[169.7,-243.4]]],[3,[[9.2,-107.4],[35.9,-115.6]]],[3,[[33.6,-120.6],[35.9,-115.6]]],[3,[[140.1,-275],[175.8,-305.2]]],[3,[[206,-273],[195.7,-263.1]]],[3,[[216.8,-283.3],[183.9,-318.5]]],[3,[[216.8,-283.3],[206,-273]]],[1.7,[[497.8,-73.6],[492.3,-81],[477.6,-92.1]]],[1.7,[[484.3,-149.8],[487.4,-152.4],[490.7,-152.6],[493.6,-147.7],[500.8,-150.3],[502.4,-149.1]]],[1.7,[[499.5,-135.1],[496.9,-133.2],[484.4,-110.3],[483.2,-114.5]]],[1.7,[[510.1,-141.9],[500.4,-135.7]]],[1.7,[[502.4,-149.1],[510.1,-141.9]]],[3,[[421.2,112.6],[419.5,101.9]]],[3,[[394.1,-5.5],[392,-10.8]]],[1.7,[[367.9,382.4],[372.7,385.9],[391.2,377.7],[394.2,352.5],[393.1,345.9]]],[1.7,[[391.7,342.9],[393.1,345.9],[392.3,341]]],[3,[[-212.4,-168.4],[-207.1,-174.6]]],[1.7,[[-194.8,-171],[-182.1,-170.6]]],[3,[[-154,-210],[-165.4,-205.7]]],[3,[[-138.7,-212.5],[-100,-224.1],[-52.1,-234.8]]],[3,[[-145.6,-210],[-152.1,-210.7]]],[3,[[-134.1,-208.7],[-145.6,-210]]],[3,[[-154,-210],[-147.6,-209.3]]],[3,[[-145.6,-210],[-138.7,-212.5]]],[3,[[172.5,-240.4],[165,-228.3],[161,-214.5],[160.7,-200.4],[164.1,-177.7],[162,-163.7],[155,-148.9],[143.6,-136.1],[139.2,-133.1],[125.8,-131.1],[47.8,-124.1],[33.6,-120.6]]],[3,[[132.7,221.3],[139.7,224.4]]],[3,[[138.6,332.3],[79,321.8]]],[3,[[-434.1,25.9],[-438.2,27.3],[-437.8,33.8]]],[3,[[66.1,326.9],[131.5,338],[141.7,341.1]]],[3,[[144.5,187.8],[143.7,176.5]]],[3,[[403.4,-307.1],[398,-309.6]]],[3,[[400.5,-306.6],[435.2,-289.5]]],[3,[[435.2,-289.5],[438.7,-287.3]]],[3,[[473.6,-259.6],[439.1,-289.2]]],[3,[[438.7,-287.3],[472.6,-258.1]]],[3,[[183.9,-249.6],[191.5,-256.7]]],[3,[[232.4,-224],[229.1,-221.5]]],[3,[[312.2,-214.1],[312.3,-226.2],[309.6,-235.6]]],[3,[[394.2,-311.4],[378.4,-319.3],[367.1,-327.8],[357.1,-339.5],[351,-350.4]]],[3,[[349.3,-349.7],[357,-336.6],[365.6,-326.9],[375.6,-319],[393.6,-309.9]]],[3,[[229.6,-220.9],[256.6,-240.7]]],[3,[[311.2,-228.4],[311.4,-214.2]]],[3,[[182.8,-250.8],[172.5,-240.4]]],[3,[[351,-350.4],[339.5,-386.4],[333.1,-396.1],[322.6,-405.4]]],[3,[[297.4,-325.4],[308.3,-281.6],[296.5,-246.3]]],[3,[[293.9,-321.7],[273.9,-322.5],[254.7,-316.4],[242.8,-308.2],[216.8,-283.3]]],[3,[[229.1,-221.5],[218.6,-209.9],[213.9,-195.5]]],[3,[[265.3,-125.4],[271.5,-88.1],[278.7,-64.4],[282.7,-56.2],[288.9,-48.1],[294.4,-45.2],[299.2,-45.7]]],[3,[[254.4,-89.1],[242.3,-20.1]]],[3,[[235.5,58.7],[242.6,-16.1]]],[3,[[173.7,-239.7],[183.9,-249.6]]],[3,[[214.8,-195.8],[219.3,-209.5],[229.6,-220.9]]],[3,[[217.8,-282.2],[244.4,-307.5],[258.5,-316.5],[278.5,-321.3],[289,-320.9],[300,-318.4]]],[3,[[296.5,-246.3],[309.1,-281.1],[300,-318.4]]],[3,[[322.4,-403.4],[330.9,-396],[337.6,-386.4],[349.3,-349.7]]],[3,[[298.5,-48.5],[294.5,-48.2],[289.1,-51.1],[283,-58.9],[279.1,-67],[272.1,-90.1],[266.2,-125.2]]],[3,[[132.2,-273.3],[140.1,-275]]],[3,[[174.5,-306.6],[140.6,-277.7],[127.5,-274.6]]],[3,[[199.6,-264.5],[217.8,-282.2]]],[3,[[193.3,-260.4],[182.8,-250.8]]]],stops:[["\u534E\u5357\u5E08\u8303\u5927\u5B66",401.6,-384.1,0],["\u661F\u6D77\u97F3\u4E50\u5B66\u9662",407,-422.4,0],["\u4E2D\u5C71\u5927\u5B66",497.8,-507.9,0],["\u5E7F\u4E1C\u5916\u8BED\u5916\u8D38\u5927\u5B66",562.6,-496,0],["\u5E7F\u5DDE\u4E2D\u533B\u836F\u5927\u5B66",627.5,-433.1,0],["\u5E7F\u4E1C\u836F\u79D1\u5927\u5B66",661.7,-418.5,0],["\u534E\u5357\u7406\u5DE5\u5927\u5B66",629.2,-327,0],["\u5E7F\u4E1C\u5DE5\u4E1A\u5927\u5B66",527.6,-50.6,0],["\u5E7F\u5DDE\u7F8E\u672F\u5B66\u9662",412.8,35,0]],offset:[-240,190],boundary:[[-572.7,243],[-546.7,310.6],[-510.3,367.9],[-473.5,386.3],[-289.7,376.7],[-139.6,380],[-95.9,373.2],[156.5,389.9],[211.5,405.6],[237,431.7],[284.5,455.1],[327.5,450.5],[378.6,430.9],[423.3,398.2],[439.5,361],[509.2,-113.3],[530.9,-153.8],[555.5,-263.7],[572.7,-294],[572.2,-312.7],[483.6,-317.5],[433.4,-307.7],[375.7,-335.5],[358.2,-367.1],[383.7,-440.1],[371.1,-463.8],[358.5,-467.9],[218.9,-401],[136.9,-293.8],[-168.4,-236],[-229.2,-211.5],[-250.1,-173.6],[-285.2,-147.9],[-333.7,-128.8],[-391.1,-50.9],[-463.9,3.5],[-542.8,133.7],[-578.2,158.2]],roads:[{width:8.8,points:[[-312.8,-107.2],[-342.4,-28],[-409.2,52.4],[-424.4,104.8],[-430.4,164.8],[-426,248],[-412.4,310.4],[-393.6,333.6],[-290,346.8],[-231.2,350.8],[-166,351.6],[-74,343.2],[34,323.2],[128,292.4]]},{width:1.92,points:[[-318.8,-107.2],[-347.6,-30.4],[-414,49.6],[-430,103.2],[-436,164.8],[-431.6,248],[-418,310.4],[-399.2,338],[-292.8,352.4],[-231.2,356],[-166,356.8],[-72.8,348.4],[35.2,328.4]]},{width:13.6,points:[[-96,-44],[-148,2],[-178,54.8],[-191.6,95.2],[-192,128.4],[-184.4,148.4],[-160.4,174.8],[-130.4,191.2],[-76.8,202.4],[0,210.4],[91.6,219.6],[160,226.4]]},{width:8,points:[[-112.8,-86],[-36.4,-17.6],[22,25.6],[94,77.6],[142,120.4]]},{width:5.6,points:[[-145.6,26.8],[-129.2,49.2],[-115.6,65.6],[-89.6,86.4],[-64.4,109.6],[-34.4,128],[4,134.8],[60.8,136.8],[88.8,123.2]]},{width:5.2,points:[[-144,13.2],[-150.8,26],[-162.4,48.8],[-172.4,71.6],[-179.2,96.8],[-180,129.2],[-174.4,144.4]]},{width:4.4,points:[[-174.4,144.4],[-150.8,164.4],[-120.4,178],[-114.8,184.4],[-82,191.2]]},{width:5,points:[[-298,284],[-258,318.8],[-231.2,323.6],[-202,316],[-174,287.6],[-128,287.6],[-63.2,307.2],[-15.2,316.4],[31.2,285.6],[66,240.4],[82.4,207.2]]},{width:5,points:[[-298,284],[-326.4,222],[-403.2,214.8],[-408.4,164.8],[-402.4,100.8],[-392,68],[-373.6,26],[-334,20.4],[-300,21.6],[-279.2,4],[-238.4,4],[-200.8,4],[-171.2,25.2]]},{width:4.2,points:[[-279.2,4],[-283.6,-62.8],[-276.4,-100.4],[-240,-108.8],[-188,-99.6],[-154,-66],[-147.2,-35.2],[-159.2,-6.4],[-171.2,25.2]]},{width:4.8,points:[[91.6,219.6],[90,175.2],[88.8,123.2],[67.2,81.2],[54,51.2]]},{width:4.6,points:[[-403.2,214.8],[-358,215.2],[-312.8,216.8],[-240,216.8],[-197.6,213.6],[-159.6,205.2],[-118.4,206.4],[-76.8,212.8],[-10,220.8],[46,226.4],[92,231.2]]},{width:4.6,points:[[-298,284],[-303.6,240],[-312.8,216.8],[-312.8,181.2],[-312.8,148],[-310.8,107.6],[-307.6,77.6],[-318.8,46],[-334,20.4]]},{width:3.92,points:[[-402.4,100.8],[-359.2,104.8],[-324.8,106.8],[-310.8,107.6]]},{width:3.92,points:[[-392,68],[-373.6,86.4],[-333.2,86],[-307.6,77.6]]},{width:4.32,points:[[-186.4,248],[-156,246],[-104,248.4],[-64.8,252.4],[-27.2,246.4],[-9.2,240.4],[53.6,236.8],[66,240.4]]},{width:4.24,points:[[-144,13.2],[-114.4,-10],[-95.2,-18.8],[-61.6,-12],[-33.2,3.2],[3.2,22.8],[22,25.6]]},{width:3.84,points:[[-33.2,3.2],[-16.4,29.6],[2,43.2],[9.6,63.2],[2.4,82.8]]},{width:4.08,points:[[-34.4,128],[-34.8,140.4],[-35.6,173.6],[-37.6,206.4]]},{width:2.96,points:[[-171.2,25.2],[-158.8,-10],[-149.2,-26.4],[-114.8,-10.4]]},{width:3.36,points:[[-150.8,26],[-138.4,33.2],[-119.6,47.6],[-96.8,71.2],[-89.6,86.4]]},{width:2.88,points:[[-129.2,49.2],[-120.8,58],[-105.2,73.2],[-89.6,86.4]]},{width:3.36,points:[[-74,65.6],[-58.4,78],[-42,88],[-34.8,93.2],[-19.6,106]]},{width:2.88,points:[[3.2,22.8],[9.6,63.2],[2.4,82.8],[-16,104],[-24.8,129.6]]},{width:3.2,points:[[-115.2,158.8],[-93.2,160.8],[-82.8,163.6],[-35.6,173.6]]},{width:3.28,points:[[-34.8,153.6],[-18.8,156.4],[15.2,159.2],[63.6,161.6]]},{width:2.72,points:[[-273.6,148],[-270,141.2],[-263.6,133.2],[-254,127.2],[-240,124.8],[-226,127.6],[-216.8,133.2],[-209.6,141.6],[-206.8,148]]},{width:3.52,points:[[-373.6,26],[-332,27.2],[-318.8,46],[-307.6,77.6]]},{width:11.2,points:[[-231.2,331.6],[-232.4,312],[-233.2,297.2],[-234.4,282],[-236,260],[-237.2,234],[-238.8,202.8],[-239.6,170.8]]},{width:3.2,points:[[-303.6,234.4],[-252.8,234.4],[-236.8,234.4],[-186.4,236.4]]},{width:2.92,points:[[-300,250],[-306.4,250],[-313.2,249.2],[-319.6,247.2],[-325.2,244],[-330,239.6],[-333.6,234],[-336.4,228],[-337.6,221.6],[-338.4,215.2],[-338.4,208.4],[-338.4,202],[-338.4,195.2],[-338.4,188.8],[-338.4,182],[-338.4,175.6],[-338.4,168.8],[-338.4,162.4],[-338.4,155.6],[-338.4,149.2],[-338.4,142.4],[-338.4,136],[-338.4,129.2],[-338.4,122.8],[-338.4,116],[-337.6,109.6],[-336,103.2],[-334,96.8],[-331.6,90.8],[-328.8,84.8],[-325.6,79.2],[-322,73.6],[-318.4,68],[-314.4,62.8],[-310.8,57.2],[-306.8,52],[-302,47.6],[-297.2,43.2],[-292.8,38],[-290,32.4],[-286.8,26.4],[-283.2,20.8],[-278,16.8],[-272,14],[-265.6,12.8],[-259.2,12.4],[-255.2,12.4]]},{width:3.44,points:[[-186.4,236.4],[-192,216.8],[-203.6,205.2],[-216.4,206.4],[-230,204.4]]},{width:7.2,points:[[-264.8,186.8],[-254,184.4],[-239.6,184]]},{width:3.52,points:[[-264.8,186.8],[-258.8,179.2],[-256.4,171.6],[-260.4,166.8],[-271.2,166],[-273.6,157.2],[-273.6,148]]},{width:3.12,points:[[-206.8,148],[-201.2,146.4],[-195.2,150.4],[-193.2,154]]},{width:2.56,points:[[-307.6,77.6],[-284.8,91.2],[-290,110.8],[-295.6,120.4],[-297.2,136],[-305.2,148],[-301.2,161.2],[-304.8,175.2],[-302.4,194.4],[-286.8,210.4],[-269.2,208],[-248.4,207.2],[-247.6,189.2],[-255.2,182.4]]},{width:3.68,points:[[-302.4,148],[-312.8,148],[-322,151.2],[-323.2,165.2]]},{width:1.84,points:[[-51.6,3.6],[-63.6,27.6],[-72,42.4],[-82.8,58.8],[-93.2,73.2],[-96,81.6]]},{width:1.84,points:[[-33.2,16.8],[-43.6,22.4],[-55.2,38],[-64,51.2],[-74,65.6],[-80.8,77.6],[-84.4,91.2]]},{width:2.4,points:[[-82.8,58.8],[-78.4,62],[-74,65.6]]},{width:1.84,points:[[-280.8,73.2],[-293.6,58.8],[-300.8,34],[-311.2,23.2],[-326.8,1.2],[-347.6,-19.6]]},{width:3.44,points:[[-240,184],[-223.6,185.2],[-210.8,184.4],[-205.2,184],[-208.8,166.4],[-206.8,148]]},{width:5.6,points:[[-177.2,143.2],[-174.4,144.4],[-167.6,138],[-162.4,133.2],[-172.4,71.6]]},{width:4,points:[[-403.2,164.8],[-359.6,165.2],[-344,165.2],[-323.2,165.2],[-312.8,165.2]]},{width:3.28,points:[[-356.8,154.4],[-356.8,129.2],[-353.6,111.6],[-333.2,86]]},{width:3.52,points:[[-138.4,242.8],[-138.4,256.8],[-138.4,287.6]]},{width:3.52,points:[[-118.4,206.4],[-118.4,241.2],[-90.4,248.4],[-90.4,295.2]]},{width:3.6,points:[[-18,220.4],[-16,233.6],[-19.2,246.4],[-20.8,275.2]]},{width:3.28,points:[[-118.4,206.4],[-87.2,210.4],[-77.6,212.4]]},{width:2.96,points:[[-75.2,100.8],[-64.4,109.6],[-44.4,123.2],[-34.4,128]]},{width:2.48,points:[[-114.4,-10],[-132,4.8],[-144,13.2],[-138.4,33.2]]},{width:2.48,points:[[-70.8,-13.2],[-81.2,-2],[-97.2,15.6],[-113.6,31.6],[-132.4,45.2]]},{width:2.56,points:[[-144,13.2],[-158.8,-10],[-124,-38]]},{width:2.64,points:[[-10.4,15.2],[-25.6,29.2],[-43.6,48.8],[-58.4,78]]},{width:2.72,points:[[4,134.8],[14,107.6],[23.2,90.8],[41.6,80]]},{width:2.88,points:[[-64.4,109.6],[-72.8,126],[-82.8,163.6],[-82,191.2]]},{width:2.96,points:[[60.8,136.8],[63.6,161.6],[63.2,177.6],[90,175.2]]},{width:2.88,points:[[-200.8,4],[-185.2,-9.6],[-160.4,-10]]},{width:4,points:[[-356,148],[-312.8,148]]},{width:4,points:[[-302.4,148],[-273.6,148]]},{width:4,points:[[-264.4,186.8],[-254.4,189.6],[-240,190],[-226.4,190.4],[-218.8,205.6]]},{width:4,points:[[-269.2,216.8],[-253.6,204.8],[-240,190]]},{width:4,points:[[-138.4,246.8],[-183.2,246],[-183.6,237.4],[-197.2,237.4],[-200.4,212.8]]},{width:4,points:[[-118.4,241.2],[-118.4,246.8]]},{width:4,points:[[-231.2,323.6],[-231.2,342]]}],lakes:[[[-277.2,154.8],[-279.2,146.8],[-276.4,135.2],[-270.4,125.6],[-264.8,119.6],[-254.4,117.6],[-244,119.6],[-233.2,118],[-223.6,124],[-210.8,126.8],[-204.8,131.2],[-206,112.4],[-204.8,100.8],[-208.8,94],[-217.6,92],[-220.8,80.4],[-230.8,80],[-241.2,81.6],[-254.8,79.2],[-261.6,69.2],[-269.6,67.2],[-272,74.8],[-271.2,86],[-273.2,96.4],[-280.8,110.4],[-288.4,118.8],[-285.2,124.4],[-288,131.2],[-292.8,140.8],[-298.8,144.8],[-304.4,150],[-300,154],[-296.4,160],[-297.2,170.4],[-300.4,178.8],[-298,188.4],[-296.4,199.2],[-288.8,206],[-277.2,204.4],[-270,202],[-260.8,204.4],[-253.6,201.2],[-250.8,193.2],[-258.8,192.4],[-270.4,196.8],[-280.8,193.6],[-282.4,184.4],[-278,178],[-268,174],[-260.8,170.8],[-265.6,168.8],[-275.6,169.2]],[[-196.8,168],[-193.6,176],[-196,183.6],[-215.2,192.8],[-228.8,196.4],[-217.2,201.2],[-201.6,195.6],[-193.2,186.4],[-186,183.6],[-181.6,178],[-189.2,170.4],[-195.6,162.4],[-201.6,155.6]],[[411.2,-250.5],[421.4,-246.9],[427.5,-248.1],[432.1,-254.4],[430.7,-262.1],[433.2,-271.2],[427.1,-271],[426.1,-269.4],[428.6,-264.7],[427.3,-254.4],[421.3,-249.1]],[[391.7,-216.2],[390.3,-212.6],[380.4,-209.6],[376.9,-204.5],[369.6,-202.9],[365.9,-200.4],[354.5,-198.9],[350.8,-194.2],[342.5,-188.6],[350.7,-191.9],[354.6,-197.5],[360.7,-197.7],[370.1,-201.5],[379.3,-202.9],[384,-209],[393.9,-209.7],[395,-210.7],[393.4,-213.1],[394,-217.1]],[[446.9,196.1],[451.9,207.4],[455.5,179.7],[452.3,168.7]],[[236.2,98.2],[236.1,107.2],[239.1,103.8],[240.5,96.8],[238.6,74.5],[240,49],[241.2,44.4],[243.7,44.8],[247.1,34],[253.1,47.5],[250.9,33.7],[248,26.5],[248.2,2],[251,-14.3],[253,-14.7],[255,-12.7],[259.1,-3.1],[253.1,-26.5],[253,-36.9],[255.2,-42.5],[258.5,-34.8],[259.6,-20.3],[259.9,-31.7],[261.7,-33.2],[263.5,-15.8],[263.3,-43.6],[265.3,-53.2],[267.8,-49.8],[267.4,-63.7],[269.4,-85.7],[265.9,-56.9],[261.7,-51.3],[257.2,-57.3],[256.3,-62.2],[254.4,-61.7],[250.9,-52.4],[250.1,-33.5],[247.7,-29.2],[246.1,-32],[244.7,-22.7],[247.2,-6.9],[246.2,21],[238.5,45.5],[237.6,93.4]],[[206.2,135.2],[204,136.1],[202.1,141.3],[199,142.6],[196.9,155.6],[194.4,158.1],[192.1,155.6],[190,146],[184.9,100.9],[181.7,89.7],[180.9,75.3],[181.4,29.4],[187.6,-22.4],[180.6,26.1],[179.6,80.6],[183.8,126.4],[195.4,178.2],[207,148.5]],[[281,388],[279.5,387.5],[278,395.3],[280.2,398.3],[283.7,399.7],[293.6,395.8],[301.6,396.8],[310.7,392.1],[315.1,408.7],[319,408.9],[317.1,397.3],[316.2,332.3],[310.3,306.5],[309.4,314],[311.2,333.7],[308.7,340.5],[303.2,320.9],[297.6,313.8],[295.7,308.9],[293.4,293.2],[293.1,275.2],[290.9,275.2],[292.8,309.5],[296,321],[301.7,328],[304.1,335.4],[308.1,378],[306.2,379.3],[302.8,376],[306.6,388.8],[303.8,389.4],[301.3,384.5],[301,388.4],[303.2,393],[302,394.8],[299.5,394.3],[297,390.2],[295.5,394.4],[290.6,394.6],[287.1,397.5],[284.4,397.6],[281,393.1]]],buildings:[{id:"library-main",obstacle:0,floors:5},{id:"library-annex",obstacle:1,floors:5},{id:"dexin-pavilion",obstacle:2,floors:1},{id:"admin-west",obstacle:3,floors:6},{id:"admin-east",obstacle:4,floors:6},{id:"motto-tower",obstacle:5,floors:1},{id:"performing-arts",obstacle:6,floors:3},{id:"gymnasium",obstacle:7,floors:3},{id:"wenqing",obstacle:8,floors:5},{id:"wenxin",obstacle:9,floors:5},{id:"wenjun-west",obstacle:10,floors:5},{id:"wenjun-east",obstacle:11,floors:5},{id:"wenyi",obstacle:12,floors:6},{id:"arts-music",obstacle:13,floors:5},{id:"wenyuan",obstacle:14,floors:7},{id:"wenji",obstacle:15,floors:7},{id:"science-south",obstacle:16,floors:6},{id:"science-north",obstacle:17,floors:6},{id:"science-lab",obstacle:18,floors:7},{id:"electronic-info",obstacle:19,floors:6},{id:"innovation-bldg",obstacle:20,floors:8},{id:"engineering-complex",obstacle:21,floors:6},{id:"commercial-center",obstacle:22,floors:3},{id:"juyuan-dorms-1",obstacle:23,floors:7},{id:"juyuan-dorms-2",obstacle:24,floors:7},{id:"juyuan-dorms-3",obstacle:25,floors:7},{id:"juyuan-dorms-4",obstacle:26,floors:7},{id:"juyuan-dorms-5",obstacle:27,floors:7},{id:"juyuan-canteen",obstacle:28,floors:3},{id:"zhuyuan-dorms-1",obstacle:29,floors:7},{id:"zhuyuan-dorms-2",obstacle:30,floors:7},{id:"zhuyuan-dorms-3",obstacle:31,floors:7},{id:"zhuyuan-dorms-4",obstacle:32,floors:7},{id:"zhuyuan-dorms-5",obstacle:33,floors:7},{id:"lanyuan-dorms-1",obstacle:34,floors:7},{id:"lanyuan-dorms-2",obstacle:35,floors:7},{id:"lanyuan-dorms-3",obstacle:36,floors:7},{id:"lanyuan-dorms-4",obstacle:37,floors:7},{id:"lanyuan-dorms-5",obstacle:38,floors:7},{id:"lanyuan-canteen",obstacle:39,floors:3},{id:"meiyuan-dorms-1",obstacle:40,floors:7},{id:"meiyuan-dorms-2",obstacle:41,floors:7},{id:"meiyuan-dorms-3",obstacle:42,floors:7},{id:"meiyuan-dorms-4",obstacle:43,floors:7},{id:"meiyuan-dorms-5",obstacle:44,floors:7},{id:"meiyuan-dorms-6",obstacle:45,floors:7},{id:"meiyuan-dorms-7",obstacle:46,floors:7},{id:"meiyuan-dorms-8",obstacle:47,floors:7},{id:"meiyuan-dorms-9",obstacle:48,floors:7},{id:"meiyuan-dorms-10",obstacle:49,floors:7},{id:"meiyuan-canteen",obstacle:50,floors:3},{id:"campus-clinic",obstacle:51,floors:4},{id:"parcel-stations",obstacle:52,floors:1},{id:"central-parcel-station",obstacle:53,floors:1}],obstacles:[[0,14.3,[[-268.4,163.2],[-248.4,163.2],[-248.4,156.8],[-231.6,156.8],[-231.6,163.2],[-223.6,163.2],[-223.6,180.8],[-212.4,180.8],[-212.4,162.8],[-211.6,162.8],[-211.2,154],[-212,149.6],[-213.2,145.6],[-215.6,141.2],[-218,137.6],[-221.2,134.4],[-224.8,132],[-228.8,130],[-233.2,128.4],[-237.6,127.6],[-242.4,127.6],[-246.8,128.4],[-251.2,129.6],[-255.2,132],[-258.8,134.4],[-262,137.6],[-264.4,141.2],[-266.8,145.2],[-268,149.6],[-268.8,154]]],[0,11.83,[[-211.6,180.8],[-198,180.8],[-198,169.6],[-211.6,169.6]]],[0,5.5,[[-298.6,141.4],[-295.4,141.4],[-295.4,144.6],[-298.6,144.6]]],[0,13.53,[[-292,261.6],[-260.8,261.6],[-260.8,238.4],[-292,238.4]]],[0,13.53,[[-218,261.6],[-186.8,261.6],[-186.8,238.4],[-218,238.4]]],[0,22,[[-274,188.8],[-270,188.8],[-270,184.8],[-274,184.8]]],[0,12.93,[[-38,298.4],[-7.2,304],[-2.8,278.8],[-33.2,273.2]]],[0,13.31,[[-259.2,50],[-220.8,50],[-220.8,19.6],[-259.2,19.6]]],[0,11.44,[[-176,274.4],[-143.2,274.4],[-143.2,253.6],[-176,253.6]]],[0,11.44,[[-130.8,274.4],[-97.2,274.4],[-97.2,253.6],[-130.8,253.6]]],[0,11.44,[[-154.8,236.4],[-124.4,236.4],[-124.4,218.8],[-154.8,218.8]]],[0,11.44,[[-116,236.4],[-84.8,236.8],[-84.8,219.2],[-116,218.8]]],[0,13.48,[[-80.4,291.2],[-47.6,297.6],[-44,278.4],[-77.2,272.4]]],[0,11.66,[[12.8,262.4],[42.4,262.4],[42.4,244],[12.8,244]]],[0,16.23,[[-192.8,236.4],[-157.6,236.4],[-157.6,215.6],[-192.8,215.6]]],[0,16.23,[[-62.4,240.4],[-31.2,240.4],[-31.2,222],[-62.4,222]]],[0,13.42,[[-396.4,202.8],[-360.4,203.2],[-360.4,183.2],[-396.4,182.8]]],[0,13.75,[[-396.4,145.6],[-360.4,146],[-360.4,126.8],[-396.4,126.4]]],[0,15.73,[[-340,285.2],[-304.8,285.2],[-304.8,264.4],[-340,264.4]]],[0,13.53,[[-398,256],[-360.4,256.4],[-360.4,234],[-398,233.6]]],[0,19.14,[[-358,179.2],[-330,179.2],[-330,151.2],[-358,151.2]]],[0,13.48,[[-379.6,54.4],[-341.6,75.2],[-328.4,51.6],[-366.4,30.8]]],[0,9.08,[[-168,96.4],[-155.6,146],[-120,136.8],[-132.4,87.2]]],[0,13.48,[[-138.4,33.2],[-124.4,49.6],[-120,45.6],[-134,29.2]]],[0,13.68,[[-104,43.6],[-100.8,47.2],[-89.2,36.8],[-84.8,42],[-96,52.4],[-92.4,56],[-76.8,41.6],[-88.4,29.2]]],[0,13.68,[[-98.4,21.2],[-101.6,17.6],[-113.2,28],[-118,22.8],[-106.4,12.4],[-110,8.8],[-125.6,23.2],[-114,35.6]]],[0,13.68,[[-83.6,24.8],[-80.4,28.4],[-68.8,18],[-64.4,23.2],[-75.6,33.6],[-72,37.2],[-56.4,22.8],[-68,10.4]]],[0,13.68,[[-78,2.4],[-81.6,-1.2],[-92.8,9.2],[-97.6,4],[-86,-6.4],[-89.6,-10],[-105.2,4.4],[-93.6,16.8]]],[0,8.36,[[-120.4,61.6],[-105.2,79.2],[-94,69.2],[-109.2,51.6]]],[0,13.68,[[-78.8,170.4],[-79.2,175.2],[-64,177.6],[-65.2,184.4],[-80.4,182],[-81.2,187.2],[-59.6,190],[-57.6,173.6]]],[0,13.68,[[-90.4,186.4],[-89.6,181.6],[-104.8,179.2],[-103.6,172.4],[-88.4,174.8],[-87.6,170],[-108.8,166.8],[-111.6,183.2]]],[0,13.68,[[-73.2,143.2],[-74,148],[-59.2,151.6],[-60.4,158.4],[-75.6,154.8],[-76.8,159.6],[-55.6,164.4],[-52,148]]],[0,13.68,[[-86.4,158],[-85.6,153.2],[-100.4,149.6],[-99.2,142.8],[-84,146.4],[-82.8,141.6],[-104,136.8],[-107.6,153.2]]],[0,13.68,[[-79.6,128.8],[-78.4,124],[-92.8,119.2],[-90.4,112.4],[-76,117.6],[-74.4,112.8],[-94.8,106],[-100,122]]],[0,13.68,[[-42.8,92.4],[-45.2,96.8],[-32,104.4],[-35.2,110.4],[-48.8,102.8],[-51.2,107.2],[-32.4,117.6],[-24,103.2]]],[0,13.68,[[-61.6,100.8],[-59.2,96.8],[-72.4,88.8],[-68.8,82.8],[-55.6,90.8],[-52.8,86.4],[-71.2,75.6],[-80,90]]],[0,13.48,[[-34.4,82.8],[-16.4,94.8],[-12.8,89.6],[-31.2,78]]],[0,13.68,[[-46,78],[-43.2,74],[-55.2,64.4],[-50.8,58.8],[-38.8,68.8],[-35.6,64.8],[-52.4,51.2],[-62.8,64.4]]],[0,13.68,[[-28,56.4],[-24.8,52.8],[-36.8,42.8],[-32,37.2],[-20.4,47.6],[-17.2,43.6],[-33.6,29.6],[-44.4,42.4]]],[0,9.02,[[-24.8,65.6],[-2.4,83.6],[9.2,69.2],[-13.2,51.2]]],[0,13.48,[[56.8,198.4],[78.4,200.4],[78.8,194.4],[57.6,192.4]]],[0,13.68,[[30.8,182.4],[30.4,187.2],[45.6,188.4],[45.2,195.2],[30,194.4],[29.6,199.2],[50.8,200.8],[52,184]]],[0,13.68,[[3.6,180.4],[3.2,185.2],[18.4,186.4],[18,193.2],[2.8,192.4],[2.4,197.2],[23.6,198.8],[24.8,182]]],[0,13.68,[[-5.2,197.2],[-4.8,192],[-20,191.2],[-19.6,184],[-4.4,185.2],[-4,180.4],[-25.2,178.8],[-26.4,195.6]]],[0,13.48,[[32.8,172],[54.4,173.6],[54.8,167.6],[33.6,166]]],[0,13.48,[[4,170],[25.6,171.6],[26,166],[4.8,164]]],[0,13.48,[[-23.2,168.4],[-1.6,170],[-1.2,164],[-22.4,162.4]]],[0,13.68,[[57.2,159.2],[57.6,154.4],[42.4,153.6],[42.8,146.4],[58,147.6],[58.4,142.8],[36.8,141.2],[36,158]]],[0,13.68,[[7.2,139.2],[6.8,144],[22,145.2],[21.6,152],[6.4,151.2],[6,156],[27.2,157.6],[28.4,140.8]]],[0,13.68,[[-.8,156],[0,151.2],[-15.6,149.2],[-14.8,142.4],[.8,144],[1.2,139.2],[-20,136.8],[-22,153.2]]],[0,8.36,[[62.8,170.4],[86,170.4],[86,155.2],[62.8,155.2]]],[0,9.62,[[-63.2,132.8],[-47.2,138.4],[-44,128.4],[-60,123.2]]],[0,3.41,[[-68,-5.6],[-54.8,.4],[-51.6,-6.8],[-64.4,-12.8]]],[0,3.3,[[-42.4,124.8],[-29.2,128.4],[-27.2,121.6],[-40.4,117.6]]],[0,6,[[-243,335.5],[-241,335.5],[-241,338.5],[-243,338.5]]],[0,6,[[-221.4,335.5],[-219.4,335.5],[-219.4,338.5],[-221.4,338.5]]],[5.2,6,[[-243.2,335.3],[-219.2,335.3],[-219.2,338.7],[-243.2,338.7]]],[0,15,[[272.9,165.3],[272.9,179.7],[271.8,184.1],[271.6,193.9],[272.9,200.9],[272.9,207.4],[279.9,207.9],[281.8,207.4],[282.4,197.3],[281.8,165.3]]],[0,3.4,[[238.2,153.5],[238.1,190.8],[247.5,191.1],[247.5,153.8],[244.2,153.7],[243.6,152.2],[242.9,152.8],[242,145.8],[241.1,147.9],[241,153.6]]],[0,15,[[159.7,-23.9],[159.7,-10.9],[158.4,-11],[158.3,26.2],[163.8,26.3],[163.9,16.7],[164.8,16.7],[164.9,-28.3],[163.6,-28.3],[163.6,-27],[160.4,-27.1],[160.4,-23.9]]],[0,4.6,[[-132.4,-196.1],[-129.5,-194.9],[-128.4,-193.3],[-129.7,-191.4],[-132.9,-190],[-129.7,-187.2],[-120.7,-186.1],[-97.1,-191],[-97.6,-191.9],[-95.2,-192.7],[-99.9,-194.9],[-121.4,-197.1],[-131.3,-199.2],[-137,-199.1],[-140,-197.9],[-137.9,-196.5]]],[0,4.6,[[-117.3,-180.2],[-108.7,-179.3],[-99.8,-181],[-85.7,-184.8],[-73.8,-189.8],[-76.4,-190.3],[-76.3,-191.2],[-78.1,-191.8],[-83.1,-191.8],[-85,-192.7],[-88.6,-192.2],[-88.1,-191.3],[-89.8,-190.6],[-95.4,-190.5],[-119.1,-185],[-119.6,-183.7],[-121.6,-182.9]]],[0,4.6,[[-166.9,-180.4],[-170.1,-179.3],[-175.1,-179.6],[-178.2,-178],[-176.8,-177.8],[-179.1,-176.6],[-176.2,-175.5],[-168.7,-175.2],[-142.6,-175.7],[-122.7,-177.3],[-124.1,-178],[-121.3,-178.3],[-121.9,-179],[-120.8,-179.7],[-127.6,-182.1],[-135.8,-182.6]]],[0,6.9,[[299.3,265.8],[299.4,298.2],[307.8,297.9],[307.7,265.5]]],[0,3.4,[[59,-250.2],[50,-250.6],[39,-249.6],[31.1,-247.3],[29.3,-246.1],[28.7,-244.5],[31,-243],[35.3,-242],[46.9,-241.8],[59.8,-243.8],[63.5,-245.2],[65.6,-247.2],[63.8,-249.1]]],[0,3,[[273,97.2],[275,98.8],[277.5,94.4],[278.6,87.3],[278.4,77.6],[277.2,71],[275.7,68],[274.3,67.4],[274.3,65.1],[269.3,65.1],[269.3,85.5],[272,85.5],[272,100.8],[273,100.8]]],[0,13.6,[[410.8,-128.3],[407.6,-125.4],[406.5,-121.7],[405.6,-112.1],[408.7,-108.8],[408.4,-102.4],[407.1,-104],[405.7,-103.2],[403.4,-96],[403.2,-91.7],[405.3,-86.2],[408.7,-93.8],[408.9,-89.7],[410.4,-90.9],[411.8,-112.1],[414.2,-122.2],[416,-124.4],[415.2,-126.8],[413.4,-126],[412.8,-126.9],[411.8,-126.1]]],[0,13.2,[[133.5,37.1],[144.3,57.2],[147.2,43.9],[141.2,23.8],[140.6,26.7],[140.5,26.1],[135.3,33.6],[136,34.2]]],[0,5.8,[[352,-66.7],[352.8,-69.5],[353.2,-67.8],[354.6,-73.1],[347.7,-100.7],[340.5,-74.7],[342,-68.3],[346.4,-84.3],[349.7,-70.4],[349.7,-63],[350.9,-58.2],[351.9,-60.6]]],[0,13.1,[[191.2,252],[191.2,243.9],[164.7,243.9],[164.7,252]]],[0,13.1,[[183.7,333.3],[183.7,325.2],[157.3,325.2],[157.3,333.3]]],[0,13,[[146.2,-28.1],[146.2,-24.5],[146.8,-24.5],[146.2,-11.9],[148.5,-11.9],[148.5,-13],[155.3,-13],[155.3,-11],[157.9,-11],[157.9,-13],[159.5,-13],[159.5,-27.2],[157.9,-27.2],[157.9,-28.5],[156.1,-28.5],[156.1,-27.4],[155.4,-27.4],[154.6,-29.6],[151.7,-29.6],[150.9,-27.4],[150.2,-28.1]]],[0,12.8,[[454.2,-212.9],[466.9,-211.8],[484.2,-208.3],[497.7,-204.5],[498.2,-205.7],[497.6,-209.6],[494.8,-210.6],[457.5,-218.8],[457.6,-216.8],[459.5,-216.3],[459,-214.1],[456.7,-214.3]]],[0,12.5,[[445.4,-2.9],[438.9,38.4],[442.3,46.8],[448.7,4.9]]],[0,4.6,[[94.1,-246.7],[85.6,-245.5],[83.6,-243.9],[83.7,-241.9],[86.8,-239.3],[95.2,-236.9],[103.9,-236.9],[109.4,-239.3],[109.3,-241.5],[106.4,-243.9],[100.6,-246]]],[0,12.1,[[326.8,-46.8],[331.2,-63.1],[329.9,-68.3],[325.6,-52],[321.5,-68.4],[318.7,-57.9],[325,-32.5],[327.8,-43]]],[0,12.1,[[451.6,-47],[455.2,-38.3],[460.8,-74],[457.2,-82.7]]],[0,3,[[306.3,15.9],[307.1,9.1],[306.3,6.5],[305.1,6.5],[304.2,-2.6],[302.6,-2.6],[302.6,-9.2],[298.1,-9.2],[298.1,15.9]]],[0,3,[[224.4,-191.3],[222.8,-190.2],[226.3,-185.1],[226.9,-182.8],[230.1,-179.8],[226.7,-178.5],[226.1,-177],[226.8,-175.6],[228.2,-174.9],[229.7,-175.5],[230.4,-176.9],[229.9,-178.4],[230.7,-179],[241.2,-164.6],[240.8,-165.8],[243.7,-167.8],[244.8,-167],[233,-184.3],[232.1,-187],[230.5,-188],[226.9,-193],[223.9,-191.9]]],[0,11.4,[[320.2,-1.8],[318.8,3.3],[320.9,12.8],[321.1,35],[322.6,34.9],[322.6,30.5],[324,30.4],[324,34.3],[326.9,34],[329.5,25],[328.4,20.5],[326.2,28.4],[322.5,28.7],[322.5,18.3],[323.8,18.2],[323.8,20.2],[325.4,20],[329.2,6.6],[328.3,2.6],[324.5,16],[322.5,16.1],[322.3,7.2],[324.1,7],[326.8,-2.4],[325.9,-6.1],[323.3,3.2],[321.4,3.4]]],[0,11.3,[[183.9,192.7],[183.9,186.6],[185.5,186.7],[185.6,175.5],[184.7,175.5],[184.7,172.4],[183.9,172.4],[183.5,169.2],[179.1,169],[179.1,171.2],[178.3,171.1],[177.8,190.8],[179.4,194],[180.3,192.6]]],[0,9.2,[[320,141.9],[320,156.1],[328.1,156.2],[328.1,134.7],[322.6,134.6],[322.6,141.9]]],[0,11,[[319.3,-175.8],[318,-171.2],[320.5,-165.6],[323.8,-163.6],[325.9,-163.3],[330.3,-165.4],[331.7,-168],[331.8,-170.4],[328.7,-176],[325.3,-177.7],[322.9,-177.8]]],[0,6.9,[[105.7,-197.6],[113.7,-196.8],[117.9,-194.8],[118,-181.8],[119.7,-182.3],[121,-184],[123.9,-194.6],[123,-196],[119.4,-197.6],[103.6,-199.3],[65.4,-198.8],[73.5,-197.3]]],[0,6.9,[[-80.5,-205.9],[-61.9,-204],[-51.1,-204],[-51.2,-209.7],[-57.3,-209.7],[-57.3,-208.9],[-58.9,-208.6],[-73.2,-208.6],[-73.2,-209.5],[-83.1,-209.5],[-83.1,-208.6],[-84.5,-208.6],[-84.4,-206.3]]],[0,4.6,[[-145.4,-188.3],[-159.4,-187.4],[-171.3,-181.6],[-167.4,-181],[-138.6,-183.5],[-139.4,-184.8],[-137.5,-186]]],[0,6.9,[[145.8,-198.8],[146.7,-199.4],[145.2,-200.7],[142.9,-198.8],[141.3,-198.9],[144.4,-201.4],[143.1,-202.7],[137.5,-199.5],[133,-200.2],[135.4,-201],[131.9,-200.5],[130.2,-201.3],[130.1,-201.8],[141.4,-204.8],[140.1,-206.8],[140.7,-207.4],[140,-207],[135.5,-209.1],[132.2,-208.3],[132.9,-209.8],[131.5,-210.7],[122.9,-201.9],[125.5,-199.5],[131.8,-198.1],[148.2,-198.1]]],[0,6.9,[[110,-148.7],[116.2,-149.2],[121.7,-150.8],[144.4,-151],[144.4,-152.3],[135.4,-152.9],[136.9,-154],[140.8,-153.5],[142.1,-154.7],[140.7,-155.8],[136.9,-155.3],[135.3,-155.8],[135.4,-156.5],[143.2,-156.5],[143.2,-158.1],[133.8,-158.3],[133.8,-159.3],[130.9,-159.3],[130.9,-153.4],[130.2,-152.8],[122.5,-152.8],[119.8,-154.2],[116.2,-154.1],[115.7,-150.9],[101.9,-149.6],[102,-148.7]]],[0,10.6,[[163.5,150.2],[178.3,150.7],[178.3,141.5],[163.5,141]]],[0,10.3,[[186.4,341.1],[186.4,363.6],[192.1,363.6],[192.1,341.1]]],[0,8,[[266.1,36.4],[279.2,36.4],[279.2,26.9],[266.1,26.9]]],[0,10,[[440.8,-255.5],[439.2,-255.5],[439.1,-254.5],[437.9,-254.5],[437.9,-252.7],[435.7,-252.7],[435.7,-250.8],[433.5,-250.8],[433.5,-249.2],[431.9,-248.1],[431.8,-247],[427.3,-243.2],[422.7,-243.2],[422.7,-241.7],[426.1,-237.8],[429.8,-237.8],[429.8,-240.5],[433.3,-240.5],[433.3,-243.2],[436.7,-243.2],[436.8,-245.9],[440.9,-246]]],[0,8,[[266.1,55.5],[279.2,55.5],[279.2,46.8],[266.1,46.8]]],[0,8,[[279.2,17.4],[279.2,8.4],[266.7,8.4],[266.7,17.4]]],[0,9.5,[[330.6,145.7],[330.6,156.2],[341,156.3],[341,145.8]]],[0,9.2,[[318.2,156],[318.2,142.8],[314.9,142.7],[314.9,146],[311.2,145.9],[311.2,149.6],[307,149.5],[307,155.6]]],[0,9.3,[[207.8,-208],[208,-206.2],[212.2,-206.4],[213.5,-205.4],[219.9,-217.3],[215.8,-219.8],[214.4,-218.1],[214.3,-219.6],[212.4,-219.5],[212.5,-221.3],[209.7,-221.3],[210,-208]]],[0,9.3,[[245.8,-130.2],[247.8,-127.2],[249.5,-128.1],[248.7,-129.3],[250.1,-130.2],[251.2,-128],[257.5,-131.5],[253.8,-137.4],[249.5,-141.4],[244.7,-136],[246.8,-134],[245.7,-133],[244.6,-134],[243.4,-132.8]]],[0,9.2,[[335.1,-17.7],[338,-5.9],[342.4,-21.3],[339.3,-34.5]]],[0,9.2,[[172.6,273.4],[185,273.4],[185,265.1],[172.6,265.1]]],[0,9.2,[[167.5,313.8],[180,313.8],[180,305.6],[167.5,305.6]]],[0,9.2,[[167.6,293.7],[180,293.7],[180,285.5],[167.6,285.5]]],[0,10.3,[[268.4,-1.5],[279.2,-1.5],[279.2,-10.9],[268.4,-10.9]]],[0,3.4,[[222,-46.9],[220.8,-52.6],[217.2,-37.6],[216.7,-39.8],[214.7,-33.3],[216.6,-24.1],[218,-28.4],[218.5,-26.1],[222.2,-36.9]]],[0,3,[[66.7,-235.3],[55.6,-234.7],[53.8,-233.9],[53.6,-232.8],[59.5,-231.1],[54,-230.8],[78,-230.8],[78,-235.3]]],[0,9.1,[[155.3,187.2],[155.3,206.8],[160.4,206.7],[160.4,187.1]]],[0,9,[[354.8,174.9],[356.6,182.3],[357.9,177.8],[356.9,173.6],[359.1,165.9],[360.3,171.1],[361.6,166.6],[360.4,161.3],[362.3,154.3],[365.3,167.2],[366.6,162.8],[362.8,146.7]]],[0,9,[[365.6,219.4],[367.4,226.8],[368.6,222.3],[367.7,218.1],[369.9,210.3],[371.1,215.6],[372.4,211],[371.1,205.8],[373.1,198.7],[376.1,211.6],[377.4,207.2],[373.6,191.1]]],[0,9,[[431.1,-5.3],[431.1,2.5],[432.2,2.5],[432.1,9],[430.7,9],[430.7,15.7],[436,15.8],[435,2.2],[436.8,2.3],[436.8,-5.1]]],[0,9,[[438.5,-115.6],[438.4,-107.9],[439.5,-107.8],[439.5,-101.3],[438,-101.3],[438,-94.6],[443.3,-94.5],[442.4,-108.1],[444.1,-108],[444.1,-115.4]]],[0,9,[[445,-98.6],[445,-90.9],[446.1,-90.9],[446.1,-84.3],[444.6,-84.4],[444.6,-77.6],[449.9,-77.5],[448.9,-91.1],[450.7,-91.1],[450.7,-98.5]]],[0,9,[[417.3,-38.9],[417.3,-31.2],[418.3,-31.1],[418.3,-24.6],[416.8,-24.6],[416.8,-17.9],[422.1,-17.8],[421.2,-31.4],[422.9,-31.3],[422.9,-38.7]]],[0,9,[[424,-22],[424,-14.3],[425,-14.3],[425,-7.7],[423.5,-7.8],[423.5,-1],[428.8,-.9],[427.9,-14.5],[429.6,-14.5],[429.6,-21.8]]],[0,8,[[211.2,-53.8],[210.6,-51.8],[211.8,-46],[217.8,-65.4],[216.6,-71.1],[215.4,-65.9],[214.5,-70.5],[215.2,-78],[214.1,-78.1],[213.4,-69.7],[211.8,-64.1],[210.6,-62.7],[209.3,-62.7],[209.1,-58.6],[211.2,-59.9],[212.3,-54.1],[211.6,-51.8]]],[0,6.9,[[198.2,-32.3],[198.2,-26.9],[200.1,-19.2],[205.3,-35.9],[202.9,-47.3],[198.4,-31.5]]],[0,8,[[309.7,64.8],[309.7,74.2],[319.9,74.3],[319.9,65]]],[0,8,[[309.7,83.9],[309.7,93.2],[319.9,93.4],[319.9,84]]],[0,6.9,[[192.4,-45],[192.3,-39.7],[194.2,-32],[199.5,-48.7],[197.1,-60],[192.6,-44.1]]],[0,3,[[326.8,292.3],[326.7,386.4],[325.9,386.4],[325.9,391.1],[326.7,391.1],[326.7,389.3],[327.6,389.3],[327.7,292.3]]],[0,8,[[231.3,-271.3],[231,-270.8],[232.2,-270.3],[236.4,-274.3],[235.8,-275],[236.8,-275.8],[237.4,-275.2],[241.6,-279.1],[241.3,-280.3],[240.6,-279.7],[240,-280.3],[240.7,-280.9],[239.9,-281.5],[235.3,-277.5],[234,-278.9],[238.1,-282.8],[237.8,-284],[237.1,-283.3],[236.6,-283.9],[237.2,-284.6],[236.4,-285.2],[226.6,-276.3],[227,-275.1],[227.7,-275.7],[227.6,-275],[228.3,-275.1],[227.6,-274.5]]],[0,8,[[298.5,64.8],[298.5,74.1],[308.1,74.1],[308.1,64.7]]],[0,4.6,[[177.6,-203.1],[169.3,-203.1],[169.3,-198.9],[166.1,-198.9],[167.7,-191.5],[172.8,-191.1],[173.3,-192.4],[175.5,-192.4],[175.8,-195.2],[173.8,-195.2],[173.9,-197.6],[176,-198.9]]],[0,8,[[298.4,45.8],[298.4,55.2],[308,55.2],[308,45.9]]],[0,8,[[298.5,102.8],[298.5,112.1],[308.1,112.2],[308.1,102.9]]],[0,8,[[298.5,84],[298.5,93.3],[308.1,93.3],[308.1,84]]],[0,8,[[298.4,27],[298.4,36.3],[308,36.3],[308,27]]],[0,5.8,[[140.5,-262.9],[142.6,-262.1],[142.3,-261.5],[146.2,-257.3],[148.1,-257.8],[150.5,-260],[142.5,-268.9],[141.9,-268.4],[141.1,-269.2],[131.1,-265.7]]],[0,3,[[227,-56],[225.5,-57.6],[224.2,-56.1],[223.1,-51.7],[224.2,-36.2],[225.7,-34.6],[227,-36],[228.1,-40.3]]],[0,6.9,[[288.9,-398.1],[288.9,-389.9],[291.2,-388.8],[295,-388.8],[297.3,-389.9],[297.3,-398.1],[295,-399.2],[291.2,-399.2]]],[0,9.2,[[211,-41.8],[207.1,-29.2],[209.6,-17.4],[213.7,-30]]],[0,3,[[337.5,-88.9],[339.3,-81.6],[345.2,-103.2],[343.3,-109.9]]],[0,8.2,[[423.2,-262.2],[424.4,-264.9],[423.2,-265.4],[423.8,-266.7],[420.6,-268.1],[416,-255.8],[417,-255.4],[416.7,-254.6],[420.2,-253.2],[420.6,-254.2],[424.2,-255.6],[425,-260]]],[0,4.6,[[268.5,-285.6],[274.2,-286.2],[273.3,-295.1],[270.9,-294.9],[270.1,-303.1],[266.8,-302.8]]],[0,6.9,[[68.9,-191],[70.3,-189.5],[117.9,-189.5],[117.9,-191],[115.3,-191.1]]],[0,8,[[459.1,-237.9],[462.7,-237.9],[462.7,-233.5],[465.5,-233.5],[465.5,-234.5],[470.6,-234.5],[470.6,-240.6],[471.6,-240.8],[471.5,-243],[467.1,-242.9],[467.1,-242],[463.1,-241.9],[463.1,-240.5],[459.1,-240.4]]],[0,7.9,[[163.5,160.3],[163.5,169.3],[171.7,169.6],[171.7,160.6]]],[0,7.9,[[163.6,179.5],[163.6,188.5],[171.8,188.8],[171.8,179.8]]],[0,7.9,[[163.5,198.6],[163.5,207.6],[171.7,207.9],[171.7,198.9]]],[0,7.9,[[146.6,103.1],[147.6,108.7],[151.5,98.1],[157,98.1],[157,91.4],[151,91.3]]],[0,7.8,[[186.9,253.6],[186.9,272.4],[190.7,272.4],[190.7,253.6]]],[0,3.4,[[256.3,157.7],[256.2,218.7],[257.4,218.7],[257.4,157.7]]],[0,12.6,[[277.1,-23.2],[277.1,-32.6],[269.6,-32.6],[269.6,-23.2]]],[0,7.7,[[320.2,-343.4],[327,-347.8],[326.3,-348.6],[328.3,-350],[325.5,-353.7],[323.6,-352.3],[321.8,-354.7],[317.4,-351.4],[319.1,-349.2],[317,-347.6]]],[0,7.7,[[342.1,99.9],[341.5,95.9],[338.2,103.1],[339.1,109],[341.8,102.9],[346.6,115.7],[347.7,109.4],[342.8,96.1]]],[0,7.7,[[380.3,269.6],[378.6,275.8],[383.9,297.7],[385.6,291.5]]],[0,7.6,[[247.3,-105.5],[252.9,-122.4],[259.2,-125.6],[258.5,-127.7],[251.5,-125.6],[245.9,-112]]],[0,6.9,[[148.9,-178.4],[148.1,-177],[150.4,-176.1],[150.4,-174.9],[147.4,-176],[147.4,-172.9],[146,-173.6],[144.6,-172.8],[146.4,-172],[146.4,-170.9],[142.1,-170.9],[144.2,-169.3],[150.3,-168.4],[155.6,-170.9],[153.7,-170.9],[153.7,-174.9],[155.7,-174.2],[155.7,-175.9],[152.7,-177.7]]],[0,7.6,[[330.7,126.5],[330.8,137.3],[337.1,137.1],[337,126.2]]],[0,7.6,[[362.8,199.5],[360,187.4],[358.9,191.4],[362.9,208.4],[367.6,191.5],[366.4,186.5]]],[0,7.5,[[398.6,296.8],[397.2,290.6],[391.3,310.2],[391.3,316.9],[392.4,316.7]]],[0,3,[[203.4,213.4],[203.5,220.6],[203.9,206.6],[205.4,195.5],[208.7,186.4],[210.7,184.5],[212.8,184.6],[210.9,184],[210.9,182.4],[212.4,182.4],[212.9,180],[212.2,179.7],[210.2,180.1],[208.2,182.2],[204.7,191.7],[202.7,205.5],[202.4,221.3]]],[0,7.4,[[317.2,-341.5],[315.9,-340.4],[317.4,-338.4],[315.6,-337],[315.8,-334.5],[314.7,-334.5],[314.8,-330],[323.4,-330.4],[324.9,-331.5]]],[0,7.4,[[-54.7,-106.8],[-49.2,-108.6],[-52.5,-119.1],[-58,-117.4]]],[0,7.3,[[348.4,142.3],[349.2,145.6],[353.5,130.1],[352.4,125.2],[348.6,138.8],[346.4,129.6],[345.1,134.3],[347.6,145.1]]],[0,8,[[309.7,45.8],[309.7,55.2],[317.3,55],[315.6,45.7]]],[0,6.9,[[266.8,-328.4],[266.8,-326.5],[270.3,-326.5],[270.4,-328.3],[272.2,-328.3],[272.2,-336],[264.9,-336.1],[264.8,-328.4]]],[0,7.3,[[432,-126.3],[432,-124.3],[433.1,-124.3],[433.1,-118.6],[431.6,-118.7],[431.6,-111.9],[436.9,-111.8],[435.9,-124.4],[437.7,-124.4],[437.7,-126.2]]],[0,7.3,[[239,300.3],[237.1,315.4],[240.4,321.8],[242.3,306.8]]],[0,7.2,[[310.4,-15.2],[311.4,-19.3],[307.3,-35.3],[311.2,-40.9],[310.7,-46.3],[306,-39.5],[305.5,-36.8]]],[0,6.9,[[74.7,-187.5],[77.3,-186],[117.8,-186],[117.8,-187.5],[115.2,-187.6]]],[0,3,[[229.2,-81.4],[227.7,-79.9],[230.5,-40.2],[231.9,-41.7]]],[0,7.1,[[318.7,-377.4],[322.3,-378.4],[323.9,-381.4],[322.7,-384.5],[319.3,-386],[315.7,-384.9],[314.1,-382],[315.4,-378.8]]],[0,5.8,[[213.1,-250.1],[214.7,-248.4],[220.4,-253.7],[217.8,-256.5],[218.9,-257.6],[218.3,-258.2],[217.7,-257.6],[215.8,-259.5],[209.8,-253.7],[212.8,-250.4],[213.6,-251.1]]],[0,7,[[316.8,-16],[313.4,-3.9],[315.5,5.3],[318.9,-6.9]]],[0,12.6,[[278.5,-33.8],[278.5,-23.2],[283.8,-23.2],[283.8,-33.8]]],[0,6.9,[[87.2,-258.2],[87.2,-257.4],[125.4,-257.4],[126.9,-258.3],[105,-259.3]]],[0,6.7,[[366.9,-173.7],[366.7,-166.7],[374.4,-166.6],[374.5,-173.5]]],[0,6.7,[[334.6,-54.8],[329.4,-35.6],[330.7,-30.2],[335.9,-49.5]]],[0,6.9,[[106.3,-252.1],[114.9,-252.1],[114.9,-253.3],[138.9,-252.5],[139,-254.3],[108.5,-254.4],[108.5,-253.7],[106.3,-253.7]]],[0,6.7,[[171.4,66.7],[170,63.5],[168.9,66.6],[168.8,71],[169.6,74.2],[171.1,74.4],[171.3,80.9],[172.4,82.8],[173.4,79.8],[173,72.8],[173.8,68],[173.1,65.8],[172,68]]],[0,6.6,[[333.2,37.8],[327.3,60.3],[328.4,64.8],[334.3,42.3]]],[0,4.6,[[254.3,-279.4],[256,-279],[257.2,-280.7],[262.7,-281.2],[262.5,-283.8],[259.5,-284],[259.5,-284.7],[253.8,-284.2],[250.2,-280.9],[250.8,-280.3],[249.7,-278.4],[251.9,-277.1]]],[0,6.6,[[356.3,-298.1],[356,-299.7],[357.3,-299.7],[357.3,-301.5],[356,-301.5],[356,-303.9],[353.9,-304],[352.8,-307.1],[351,-306.6],[352.7,-303.3],[347.4,-303.4],[347.3,-301.4],[354.5,-301.3],[354.5,-299.3],[350.2,-299.3],[350.2,-300.3],[348.5,-300.4],[348.5,-297],[354,-296.9],[354,-295.8],[354.6,-295.9]]],[0,6.6,[[352.8,-151.8],[351.8,-145.1],[361.5,-144.9],[361.6,-149.1],[357.3,-149.2],[357.4,-151.7]]],[0,6.5,[[366.7,-180],[366.6,-176.2],[379.5,-175.9],[379.6,-179.8]]],[0,6.5,[[233.1,-137.3],[234.1,-136.1],[233.8,-133.2],[232.3,-132.1],[236.2,-127.1],[238.6,-129.1],[237,-131],[239.2,-132.7],[239.3,-134.7],[236.1,-139.7]]],[0,6.5,[[254.1,-336.6],[246.7,-336.6],[246.7,-335.6],[245.9,-335.6],[245.9,-331.3],[246.7,-331.3],[246.7,-330.4],[254.1,-330.3]]],[0,6.4,[[443.8,-271],[446.8,-276.1],[438.8,-279.5],[436.5,-274.1]]],[0,6.4,[[373.7,243.4],[370.7,230.7],[369.6,234.9],[373.6,252],[376.1,243],[375.1,238.6]]],[0,6.4,[[398.1,-248.4],[398.4,-245.6],[402,-244.6],[401.4,-243.8],[402.6,-242.8],[405.5,-243.6],[407.2,-246],[407,-248.5],[402.3,-251],[401.7,-249.4],[399.7,-249],[399.7,-249.8]]],[0,15,[[196.3,-240.5],[200.9,-235.8],[206.8,-241.5],[202.2,-246.2],[200.2,-244.3],[201.8,-242.6],[199.5,-240.4],[198,-242.1]]],[0,6.3,[[407.8,-262],[406.9,-259.9],[408.3,-259.2],[407.7,-257.7],[406.6,-258.2],[405.9,-256.6],[408.4,-255.5],[408,-254.7],[413.4,-253.4],[413.7,-257],[415.2,-256.3],[416,-258.4]]],[0,6.3,[[444.4,-71.6],[442.2,-57.4],[446.5,-47.4],[447.3,-53.1],[444.3,-60.3],[445.6,-68.9]]],[0,6.3,[[422.2,-120.5],[429.2,-120.4],[429.2,-127],[422.2,-127]]],[0,6.2,[[168.1,126.9],[168.1,131.7],[176.3,131.7],[176.3,125.5],[171.9,125.5],[171.9,126.9]]],[0,6.2,[[468.3,-227.9],[476.5,-224.7],[475.8,-223],[471,-224.9],[473,-222.6],[475.8,-222.6],[478.3,-225.9],[477.3,-229.6],[475.2,-231.1],[471.6,-231]]],[0,3.4,[[269.9,-303.9],[269.4,-309.5],[271.7,-310],[271.3,-314.6],[265.7,-314],[266.7,-303.6]]],[0,6.2,[[410.6,-228.5],[411.1,-226.9],[419.9,-230],[419.4,-233.9],[421.9,-237.2],[418.8,-241.8],[417.5,-240.9],[420,-237.1],[418.6,-235.3],[412.3,-237.3],[411.7,-235.6],[418.2,-233.6],[418.2,-231.2]]],[0,6.2,[[181.5,-305],[180.7,-306],[178.7,-304.3],[185.4,-296.5],[186.9,-297.8],[182,-303.5],[187.4,-308.2],[190.6,-304.6],[191.8,-305.6],[187.6,-310.3],[184.8,-307.9],[184,-308.8],[181.8,-306.9],[182.6,-306]]],[0,6.2,[[367,-151.9],[367,-148.1],[365.2,-148.2],[365.2,-145.3],[372.8,-145.1],[373,-151.8]]],[0,4.6,[[260.8,-275],[255.1,-273],[254.6,-272],[262,-264.7],[262.7,-265.6],[261.8,-274.5]]],[0,3,[[321.6,203],[321.6,219.5],[324.3,219.5],[324.3,203]]],[0,6.1,[[-128.4,-163.3],[-138.2,-158.7],[-127.5,-158],[-122.1,-162.8]]],[0,6.1,[[438.2,-30.9],[436.1,-16.7],[437,-14.7],[438.3,-23.1],[441.6,-15.2],[442.5,-20.9]]],[0,6.1,[[148.2,77.6],[144.8,86.7],[146.3,95.2],[149.7,86.1]]],[0,6.1,[[186.6,-119.5],[187.4,-109.6],[191.4,-114.5],[190.6,-124.1]]],[0,6.1,[[447.9,-248.7],[445.4,-247.6],[444.3,-244.7],[445.6,-242],[448.3,-241],[451,-242.2],[452.1,-245.1],[450.7,-247.8]]],[0,6,[[385.2,-142.7],[386.2,-148.6],[382.5,-148],[378.8,-148.6],[379,-144.7],[380.1,-142.8],[384.7,-140.4]]],[0,6.9,[[282,-393],[282,-391.4],[286.2,-391.4],[286.2,-397.4],[277.9,-397.3],[278,-393.1]]],[0,3,[[296.1,16.6],[296.1,2.2],[294.6,2.2],[292.7,9.5],[292.7,16.6]]],[0,3,[[-69.2,-172.5],[-78.6,-169.1],[-70.2,-167.6],[-60.9,-171]]],[0,6,[[229.9,313.1],[228.9,336.3],[230.6,337.5],[231.6,314.3]]],[0,5.9,[[362.7,-166.4],[362.8,-173.1],[356.6,-173.2],[356.5,-166.5]]],[0,5.9,[[390,-184.7],[385.9,-176.2],[390.2,-174.2],[393.7,-181.5],[390.6,-183],[391.2,-184.1]]],[0,6.9,[[142.7,-249.8],[123.4,-249.6],[123.5,-248.8],[120.8,-248.8],[120.8,-247.2],[129.5,-247.3],[129.5,-248.5],[143.6,-247.9],[143.6,-249.3]]],[0,4.6,[[140.7,-240.4],[142.4,-242.6],[142.9,-245],[131,-245.6],[131,-245],[127.7,-245]]],[0,5.8,[[372.9,-162.8],[362.7,-163],[362.7,-163.7],[357.7,-163.8],[357.7,-165.1],[356.6,-165.1],[356.6,-161.7],[373.8,-160.5],[373.9,-164.2],[372.9,-164.3]]],[0,5.8,[[310.6,-274.4],[310.5,-272.5],[309.4,-270.8],[312.7,-268.5],[313.1,-269.1],[315.9,-267.6],[318.5,-273.9]]],[0,5.8,[[220.3,266.9],[223.2,291.4],[223.6,290.9],[226,308.7],[226.6,307.5],[221.2,267.2]]],[0,4.6,[[181,-167],[185.7,-166.9],[185.7,-171.8],[182.7,-172.7],[182.7,-173.3],[179,-173.3],[178.9,-167.7]]],[0,5.8,[[120,-124.2],[122.7,-119.2],[132,-123.6],[129.2,-125.3]]],[0,6.9,[[81.1,-184.5],[87.9,-183.3],[117.9,-183.4],[117.8,-184.5]]],[0,5.8,[[317.9,-293.3],[319.9,-290.8],[323.9,-294],[318.8,-300.4],[315.8,-298]]],[0,5.8,[[361.2,-175.7],[361.2,-176.9],[357.8,-176.9],[356.5,-180],[357.8,-180.5],[356.6,-183.2],[357.7,-183.7],[357.2,-184.7],[351.7,-182.5],[354.4,-175.8]]],[0,3,[[213.7,246.3],[215,244.4],[215.5,248.7],[214.1,251.2],[215.6,249],[216.9,246.1],[219.1,237.9],[220.1,231.8],[220.7,225.4],[220,231.1],[218.9,229.2],[219.3,225.5],[219.3,224],[217.3,237.8]]],[0,5.7,[[483.2,-237.6],[483.2,-235.1],[482.3,-235],[482.4,-231.3],[488.2,-231.4],[489.2,-237.8]]],[0,5.7,[[245.5,-99.8],[244.2,-94.3],[247.9,-78.3],[249.1,-82]]],[0,11.5,[[190.1,-225.6],[197,-232.1],[194.4,-234.9],[193.6,-234.2],[192.7,-235.2],[192.3,-234.8],[193.3,-233.9],[191.6,-232.3],[192.7,-231.1],[190.3,-228.7],[187.2,-232],[185.6,-230.5]]],[0,5.7,[[329.5,-266.4],[330.3,-266.4],[330.3,-263.2],[326.5,-263.2],[326.5,-261.7],[332.8,-261.7],[332.8,-263.2],[331.5,-263.2],[331.5,-266.4],[335.7,-266.4],[335.7,-267.9],[334.4,-267.9],[334.4,-271.7],[340.1,-271.7],[340.1,-272.9],[329.8,-272.3],[329.8,-271.2],[333.3,-271.2],[333.3,-267.9],[329.5,-267.9]]],[0,5.7,[[366.1,-305.2],[366.1,-306.4],[361,-306.5],[361,-308.5],[369.2,-308.4],[369.2,-309.9],[361.1,-310],[361.1,-311.6],[366.2,-311.5],[366.2,-313.1],[359.9,-313.2],[359.3,-306.5],[360.6,-305.3]]],[0,5.6,[[388.7,-290.3],[388.7,-288.4],[396.1,-288.3],[396.1,-290.1],[400.3,-290],[400.3,-291.2],[397,-292.2],[397,-293.9],[396,-293.9],[396,-294.6],[390.5,-294.7],[390.5,-292.6],[395,-292.5],[395,-290.2]]],[0,5.6,[[491.1,-234.7],[490.4,-229.3],[491.6,-229.4],[491.6,-228.3],[496.5,-228.5],[496,-232],[497.1,-232],[497.1,-234.8]]],[0,5.6,[[498.1,-229.5],[497.4,-224.2],[498.5,-224.2],[498.5,-223.3],[503.5,-223.2],[503.2,-227],[504.3,-227],[504.3,-229.5]]],[0,5.6,[[399.8,-201.3],[392.3,-199],[393.7,-194.6],[401.2,-196.9]]],[0,5.6,[[328.3,-31.3],[326.9,-26.1],[330.2,-12.6],[331.6,-17.8]]],[0,5.6,[[198.8,-68.1],[199.5,-64.9],[199.9,-66.5],[200.5,-63.9],[203.7,-74],[203,-81.5]]],[0,5.6,[[196.6,-299.9],[193.2,-303.7],[192.3,-302.9],[195,-299.9],[191.4,-296.8],[192.1,-295.9],[191.1,-295.1],[190.4,-296],[188.2,-294.1],[190,-292],[190.7,-292.6],[191.2,-291.9],[192.3,-292.8],[191.7,-293.5],[195.5,-295.6],[194.9,-296.3],[198.3,-299.2],[197.2,-300.4]]],[0,3,[[169.1,-177.5],[169.1,-171.2],[174.9,-171.2],[174.9,-177]]],[0,5.5,[[368.5,169.8],[366.5,176.8],[368.8,186.6],[370.8,179.7]]],[0,5.5,[[193.9,-221.2],[199.2,-215.5],[202.5,-218.6],[197.2,-224.2]]],[0,5.5,[[334.8,-348.3],[332.9,-350.7],[331.4,-349.5],[334.1,-346.1],[339.8,-350.5],[338.6,-352.4],[338.4,-355.6],[331.7,-355.6],[331.7,-353.7],[336,-353.7],[337,-350]]],[0,5.5,[[380.9,-189.6],[387.4,-190.2],[387.7,-193.2],[386.4,-196.1],[378.9,-193.3],[379.3,-192.1],[381.6,-193],[382.3,-191.1],[380.5,-190.5]]],[0,5.4,[[388.4,-265.3],[388.4,-271.8],[379.6,-272],[379.6,-270],[387.2,-269.8],[387.2,-267],[382.9,-267.1],[382.9,-268.9],[381.7,-268.9],[381.7,-265.5]]],[0,5.4,[[415.5,-201.3],[415.5,-196.4],[417.6,-196.4],[417.6,-195.3],[425.6,-195.3],[425.7,-197.6],[416.7,-196.9],[416.7,-198.1],[418.7,-199.2],[421.6,-199.2],[422.6,-201.3]]],[0,5.4,[[504.3,-206.1],[507.1,-205.3],[510,-216.6],[507.2,-217.3]]],[0,5.4,[[301.2,-254.2],[301.5,-252],[300.6,-252],[300.5,-251],[306.4,-250.9],[306.5,-251.9],[302.6,-251.9],[302.6,-254.2],[307.8,-254.1],[307.8,-257.4],[309.1,-257.3],[309,-258.3],[302,-258.4],[302.7,-255.2],[301.3,-255.2]]],[0,3.4,[[158.1,-229.7],[157.4,-230.7],[154.7,-230.5],[153,-230.8],[153,-231.6],[147.4,-231.5],[148,-230.8],[149.9,-230.8],[149.9,-229.4],[151.8,-229.4],[152.7,-228.2],[152.2,-227.2],[153.6,-226.3],[154.2,-227.3],[155.2,-227],[155.3,-225.9],[157,-226],[156.9,-227.1],[157.8,-227.5],[158.5,-226.7],[159.8,-227.8],[159.1,-228.6],[159.6,-229.3]]],[0,3,[[308.2,-401.2],[301.9,-399.7],[303,-398.5],[301.9,-397.9],[303.6,-394.8],[304.8,-395.5],[305.3,-393.6],[309.8,-398.4],[308.2,-400]]],[0,5.4,[[383.5,-223.3],[381.2,-221.8],[381.8,-217.5],[384.1,-216.1],[387.3,-218.3],[388.2,-217.7],[389.2,-219.3]]],[0,5.4,[[420.9,-163.6],[414.4,-163.5],[414.4,-160.7],[412.4,-160.7],[412.4,-159.4],[417.7,-158.6],[421,-159.5]]],[0,3,[[17.6,358.3],[17.5,362.1],[22.8,362.2],[22.8,363.6],[26,363.6],[26,359.7],[23.1,359.6],[23.2,358.4]]],[0,15,[[203.3,-260.8],[204.9,-259.1],[208.9,-262.2],[211.6,-259.2],[213.6,-261],[208.9,-266.3]]],[0,5.3,[[408.4,-281.2],[407.9,-280.1],[410,-279.2],[409.1,-277],[407.1,-277.9],[406.3,-276.1],[408,-275.3],[406.5,-273.7],[407.3,-273.4],[406.9,-272.5],[405,-273.3],[404.2,-271.4],[406.4,-271],[405.3,-268.4],[403.3,-269.3],[402.8,-268.1],[406.4,-266.5],[406.9,-267.6],[406.1,-267.9],[408.5,-271.5],[407.3,-272],[408.8,-275.3],[409.9,-274.8],[410.9,-278.7],[411.7,-278.3],[412.3,-279.5]]],[0,5.3,[[513.4,-218.1],[513,-216.2],[514.2,-215.9],[512.6,-213],[518.8,-211.3],[519.9,-215.8],[518.9,-216.7]]],[0,5.3,[[435.2,-74.5],[437.7,-68.3],[439.2,-77.4],[436.7,-83.6]]],[0,5.3,[[428.4,-91.1],[430.9,-84.9],[432.4,-94.1],[429.9,-100.2]]],[0,5.3,[[429.6,-37.6],[432.1,-31.5],[433.5,-40.6],[431.1,-46.7]]],[0,5.3,[[422.6,-53.6],[425.1,-47.4],[426.6,-56.6],[424.1,-62.7]]],[0,5.2,[[473.8,-244],[477.9,-244],[477.9,-245.2],[481.2,-245.2],[481.2,-242.7],[485.5,-242.7],[485.5,-245.3],[482.2,-245.3],[482.2,-247.8],[477.8,-247.8],[477.8,-246.3],[473.8,-246.3]]],[0,5.2,[[356.6,-156.2],[355.7,-156.8],[355.6,-154.1],[362.8,-154],[362.8,-155.2],[372.5,-155],[372.5,-154.3],[373.6,-154.3],[373.6,-156.6]]],[0,5.2,[[380.2,254.3],[384.2,250.7],[383.8,243.4],[379.8,247]]],[0,5.2,[[409.4,-290.8],[408.8,-289.6],[413.6,-287.5],[412.6,-285.1],[407.3,-287.4],[407.8,-288.5],[406.5,-289.1],[405.3,-286.4],[413.5,-282.9],[415.8,-288]]],[0,6.9,[[214.2,-347.4],[214.2,-345.9],[215.3,-345.9],[215.7,-344.3],[221.3,-344.9],[222.1,-343.9],[218.5,-341],[219.5,-339.8],[224.6,-343.9],[222.3,-346.7]]],[0,5.1,[[294.9,-73.5],[294.9,-61],[298.9,-61],[298.9,-66.9],[296,-66.9],[296,-73.5]]],[0,5.1,[[372.2,-106.5],[373,-109.5],[370.7,-118.7],[372.3,-124.1],[375.6,-124.1],[376.1,-127.9],[371.6,-128],[371.6,-127],[374.9,-126.9],[374.9,-125.1],[371.8,-125.2],[369.5,-119.9]]],[0,5.1,[[378.1,252.8],[375.4,262.7],[376.8,268.5],[379.5,258.5]]],[0,5.1,[[279.8,-341.7],[279.4,-330.1],[281.5,-329.4],[282.1,-329.9],[282.1,-341.7]]],[0,5,[[308.1,-240.3],[315.1,-240.1],[314.6,-243.4],[319.5,-243.4],[319.4,-244.4],[308.8,-244.4],[308.7,-243.3],[309.6,-243.3],[309.6,-241.3],[308.1,-241.3]]],[0,5,[[329.8,-364.4],[328.6,-371.7],[326.2,-378.7],[325.2,-375.1],[325.5,-370.9],[327.2,-367.1]]],[0,5,[[435.3,-264.8],[439.7,-264.8],[439.7,-260.5],[435.4,-260.5],[435.4,-258.8],[441.3,-258.8],[441.3,-266.8],[435.3,-266.8]]],[0,5,[[378.5,230.8],[379,233.2],[380.3,228.7],[379.7,226.3],[380.6,223.2],[379.7,219.2],[376.6,230.1],[377.5,234.1]]],[0,4.9,[[358.5,-136.8],[361.9,-136.8],[362,-140.8],[357.2,-140.9],[354.4,-138.2],[357.1,-135.4]]],[0,5.8,[[154.4,-233.1],[159.5,-235.8],[158.8,-236.6],[154.5,-234.2],[153.9,-236.2],[157.3,-237.8],[158.2,-238.9],[157.4,-239.6],[153,-236.6],[147.6,-237.4],[147.2,-236.5],[148.5,-235.8],[152.3,-235.8],[152.6,-233.8],[147.7,-234.1],[147.4,-233.1]]],[0,4.9,[[385.6,-186.9],[379.2,-187],[379.1,-182.7],[385.5,-182.6]]],[0,4.9,[[384.8,255.1],[387.8,264.5],[389,259],[386,249.6]]],[0,3,[[235.5,-336.3],[236,-335.2],[238.5,-334.6],[239.8,-335.7],[239.5,-337.1],[240.5,-337.9],[236.9,-341.2],[235,-341.1],[233.8,-338.8]]],[0,4.9,[[361,-181.9],[368.1,-184.8],[367.7,-185.7],[366.5,-185.2],[365.8,-186.8],[367.8,-187.6],[367.4,-188.7],[358.9,-185.3],[359.4,-184.2],[361.3,-185],[362,-183.3],[360.6,-182.7]]],[0,4.9,[[371,-185.8],[378.1,-188.7],[377.7,-189.7],[376.5,-189.2],[375.8,-190.8],[377.8,-191.6],[377.4,-192.7],[368.9,-189.3],[369.4,-188.2],[371.3,-188.9],[372,-187.3],[370.6,-186.7]]],[0,4.8,[[316.7,-247.3],[323.7,-247.1],[323.2,-250.4],[325.8,-250.3],[325.9,-251.2],[317.4,-251.4],[318.1,-248.2],[316.7,-248.2]]],[0,4.8,[[363.4,-238.8],[368,-241],[367.4,-242.2],[364.6,-240.9],[362,-245.8],[363.1,-246.3],[362.7,-247.2],[357.5,-244.8],[358.3,-243.1],[361.4,-244.5],[362.2,-243],[359.1,-241.5],[359.7,-240.3],[362.8,-241.9]]],[0,4.8,[[63.7,-203.6],[63.8,-199.6],[70.3,-199.6],[70.2,-203.6]]],[0,4.8,[[336,34.7],[334.9,39.1],[337.9,50.8],[339,46.5]]],[0,5.8,[[308.3,-386.4],[302.9,-389.5],[299.6,-383.9],[304,-381.3],[304.6,-382.9],[302.1,-384.4],[303.7,-387.1],[307.1,-384.3]]],[0,4.8,[[321.5,-254],[328.5,-253.8],[328.1,-257.1],[329.4,-257.1],[329.3,-258.1],[322.3,-258.1],[323,-254.9],[321.6,-254.9]]],[0,4.8,[[308.2,-247.3],[315.3,-247.1],[314.8,-250.4],[316.1,-250.4],[316,-251.3],[309,-251.4],[309.7,-248.2],[308.3,-248.2]]],[0,4.7,[[313.4,-254],[320.5,-253.8],[319.8,-257],[321.2,-257.1],[321.2,-258],[314.2,-258.1],[314.8,-254.9],[313.4,-254.9]]],[0,4.7,[[304,-260.6],[311.2,-260.5],[311.2,-261.5],[310.3,-261.6],[310.7,-264.7],[304.6,-264.8],[305.1,-261.5],[304,-261.5]]],[0,11.5,[[225.5,-247.8],[224.2,-249.3],[223.6,-248.7],[223,-249.4],[217.7,-244.5],[217.8,-242.7],[218.9,-241.6]]],[0,4.7,[[308.2,-288.6],[315.3,-288.6],[315.3,-289.6],[314.1,-289.6],[314.6,-292.5],[307.3,-292.5],[307.3,-291.6],[308.8,-291.6]]],[0,4.7,[[310.5,-275.4],[317.6,-275.4],[317.6,-276.4],[316.5,-276.4],[316.9,-279.4],[309.7,-279.4],[309.7,-278.4],[311.2,-278.4]]],[0,4.7,[[306.9,-295],[314,-295],[314,-296],[312.9,-296],[313.3,-298.9],[306.1,-298.9],[306.1,-298],[307.5,-298]]],[0,4.7,[[310.1,-282],[317.2,-282],[317.2,-282.9],[316,-282.9],[316.5,-285.9],[309.2,-285.9],[309.2,-285],[310.7,-285]]],[0,4.7,[[228.8,273.4],[228,288.2],[229.6,289.6],[230.4,274.8]]],[0,4.7,[[226.4,271.4],[225.6,286.2],[227.2,287.5],[228,272.8]]],[0,4.6,[[355,-208.2],[349.8,-205.6],[351.8,-201.8],[356.9,-204.3]]],[0,4.6,[[366.2,-141.1],[366.1,-137.1],[372.2,-137],[372.2,-141]]],[0,4.6,[[369.3,-134.8],[369.2,-130.8],[375.2,-130.7],[375.3,-134.7]]],[0,6.9,[[216.2,-351.7],[216.2,-352.4],[218.6,-352.5],[218.6,-355.7],[216.3,-356.1],[215.9,-351.7],[211.9,-351.2],[211.9,-349.9],[220.2,-349.4],[220.1,-351.4]]],[0,6.9,[[214.2,-335.8],[212,-338.7],[206.1,-338.6],[205.6,-337.5],[205.6,-336.9],[208.3,-336.9],[207.6,-336.1],[208,-335],[206.4,-333.8],[207.7,-332.1],[210.1,-333.9],[208.6,-336.9],[211.3,-336.9],[213,-334.8]]],[0,3.4,[[145.8,-207],[145.8,-205.1],[147,-205.1],[147.3,-218.9],[146.1,-218.9],[144.7,-213.1]]],[0,4.6,[[320.9,-268.8],[327.5,-268.8],[326.9,-272],[328.2,-272],[328.2,-273],[321.7,-273],[322.3,-270],[320.9,-270]]],[0,4.6,[[318.8,-262.2],[325.4,-262.2],[324.8,-265.3],[326,-265.3],[326,-266.3],[319.6,-266.3],[320.2,-263.4],[318.8,-263.4]]],[0,4.6,[[334.5,-12.9],[331.6,-2.1],[333.5,5.5],[334.3,2.4],[333.2,-2.3],[335.3,-10]]],[0,4.6,[[366.9,-219.9],[369,-217.1],[368,-216.6],[368.4,-215.8],[373.6,-218.4],[372.5,-222.5]]],[0,8,[[203,-163.6],[196.9,-163.6],[196.9,-158.1],[203.7,-158.1],[203,-159.6],[198.3,-159.6],[198.3,-162],[203.7,-162]]],[0,13.8,[[436.8,-200.6],[437.1,-197.6],[445.1,-199.4],[444.6,-202.1]]],[0,13.8,[[452.7,-202.6],[452.6,-199.6],[459.5,-198.5],[459.3,-202.4]]],[0,8,[[188,-163.3],[188,-162],[193.4,-162],[193.4,-159.2],[188,-159.1],[188.1,-157.7],[194.8,-157.7],[194.8,-163.6]]],[0,4.5,[[329.2,-288],[323.8,-283.9],[325.3,-283.9],[325.2,-282.5],[327.2,-281.8],[330.1,-284],[332.2,-284]]],[0,5.8,[[261.2,-364.7],[262,-364.6],[262,-367.5],[260.2,-370.3],[255.3,-369.6],[255.3,-368.6],[256.7,-368.6],[258,-365.7]]],[0,3,[[323.2,179.9],[323.2,188.8],[325.8,188.7],[325.8,179.9]]],[0,4.5,[[367.3,-124.8],[368.8,-126.3],[364.8,-129.2],[366.8,-129.8],[366.9,-131.5],[364.8,-131.6],[364.3,-129.7],[361.9,-132.2],[362.5,-132.8],[361.1,-134.2],[359.6,-132.7]]],[0,4.5,[[348.5,-233.1],[349,-232.2],[352.1,-233.7],[353.4,-231.2],[350.5,-229.7],[351,-228.8],[355.1,-230.9],[356.6,-228.3],[352.4,-226.2],[352.9,-225.3],[358.7,-228.2],[358.4,-229.1],[357.6,-228.7],[355.5,-232.3],[354.3,-231.6],[352.5,-235]]],[0,6.9,[[205.8,-325.2],[206.6,-324.5],[207.3,-325.4],[205.6,-326.5],[205.6,-328],[198.9,-328],[198,-326.9],[198.8,-324.8],[201.2,-324.8],[201.2,-326],[202.2,-326],[202.6,-324.8]]],[0,4.5,[[382.3,-277.2],[382.3,-275.2],[393.5,-275.1],[393.5,-277.2]]],[0,8,[[204.9,-163.3],[204.9,-162],[210.3,-162],[210.3,-159.5],[204.9,-159.3],[204.9,-158],[211.6,-158],[211.6,-163.5]]],[0,3,[[320.1,180],[320.1,188.7],[322.6,188.8],[322.6,180]]],[0,4.4,[[336.9,-34.5],[338.2,-39.3],[336,-48.4],[334.7,-43.6]]],[0,3.4,[[243.4,-301.2],[237,-295.1],[238.8,-293.2],[245.2,-299.4]]],[0,10.3,[[209.2,-226.4],[209.2,-228.1],[205.7,-228.1],[204.7,-229.3],[208.4,-232.7],[207.2,-234],[202.2,-229.3],[204.9,-226.3]]],[0,4.4,[[305.8,-301.9],[305.9,-301.2],[312.8,-301.9],[312.8,-302.9],[307.2,-302.9],[306.7,-304.8],[311.5,-304.8],[311.5,-306.2],[304.7,-306],[305.5,-302.9],[304.7,-302.9],[304.7,-301.9]]],[0,14.9,[[189.1,-277.4],[187.9,-281.9],[188.6,-282.3],[187.3,-283.7],[183.5,-280.2],[187.6,-276]]],[0,6.9,[[204.9,-317.8],[198.8,-317.7],[197.9,-315.8],[198.9,-314.5],[201.1,-314.5],[201.1,-315.7],[202.2,-315.8],[202.5,-314.5],[204.9,-314.5],[204.9,-316],[206.4,-316],[206.9,-316.9]]],[0,4.4,[[222.9,268.2],[222.7,271.8],[223.8,272.7],[223.5,277.1],[224.3,277.8],[224.1,281.7],[225,282.5],[225.7,270.6]]],[0,3,[[162.9,-239.6],[165,-236.9],[168.4,-240.3],[168.2,-241.6],[165.1,-244.6],[164,-243.6],[165.1,-242.4]]],[0,4.6,[[366.3,-236.8],[368.3,-232.9],[370.9,-234.2],[370.1,-235.7],[371.3,-236.5],[369.4,-240.1],[366.9,-238.8],[367.4,-237.8],[365.3,-237.4]]],[0,6.9,[[224.8,-323.6],[226.3,-323.6],[226.2,-325.2],[219.3,-325.2],[218.8,-324.5],[217.2,-325.9],[215.9,-325.3],[217.3,-323.1],[224.8,-322.7]]],[0,14.9,[[191.1,-274.5],[191.3,-272.4],[195.5,-267.9],[199.9,-272],[198.2,-272.9],[195,-269.9],[195.4,-270.7],[193,-274]]],[0,11.5,[[221.8,-236.9],[224.6,-234.7],[229.5,-239.3],[229.4,-240.5],[228.5,-241.6],[224.2,-237.7],[223.5,-238.5]]],[0,4.3,[[176,-252.8],[174.7,-254.2],[169,-249.1],[170.1,-248],[168.8,-246.8],[170.1,-245.5],[173,-248.1],[172,-249.2]]],[0,4.3,[[300.3,-249.5],[299.4,-250.3],[298.7,-248.1],[303.9,-244.6],[305.5,-249.5]]],[0,4.3,[[328,-218.8],[330.3,-214.3],[333.4,-215.8],[334.3,-214.1],[331.2,-212.6],[331.7,-211.4],[335.8,-213.5],[333.9,-217.3],[330.9,-215.7],[329.5,-218.4],[332.2,-219.7],[331.8,-220.6]]],[0,4.3,[[323.4,-211.9],[325.3,-208.1],[329.2,-210],[328.7,-211.1],[325.7,-209.7],[324.8,-211.4],[327.8,-212.9],[325.5,-217.4],[321.6,-215.4],[322.1,-214.3],[325.2,-215.8],[326.4,-213.4]]],[0,4.2,[[376,-116.5],[376.4,-108.1],[378.4,-107.9],[378.9,-116.3]]],[0,4.2,[[392.1,284.7],[394.1,290.9],[395.3,284.8],[393.4,278.7]]],[0,9.2,[[202.6,-195.2],[201.4,-190.8],[202.9,-190.8],[202.9,-190.1],[209.8,-190.4],[210,-193],[205.1,-191.7],[205.1,-192.3],[203.6,-192.3],[203.9,-194.1],[202.9,-194.1]]],[0,4.2,[[178.6,164],[181.9,164.1],[181.9,159.7],[181,159.7],[181,157.4],[178.6,157.3]]],[0,4.2,[[449.6,-234.2],[457,-234.1],[457,-236.7],[449.6,-236.8]]],[0,6.9,[[81.5,-232.4],[81.5,-231.5],[90.7,-231.7],[96.9,-229.9],[96.8,-228.9],[99.6,-228.9],[99.7,-230.2],[92.4,-232.4]]],[0,3,[[155.1,-131.4],[156.7,-126],[160,-126.9],[158.4,-132.3]]],[0,6.9,[[229.6,-326.9],[230.2,-327.9],[231.7,-327.9],[231.7,-329.4],[224.7,-329.4],[224.2,-328.8],[222.6,-330.1],[221.3,-329.6],[222.7,-327.3],[229.6,-327.6]]],[0,4.1,[[400.6,-281.9],[399.8,-276.9],[405.4,-276.8],[405.4,-278.2],[401.4,-278.3],[401.5,-280.6],[406.6,-280.5],[406.6,-281.9]]],[0,4.1,[[397.7,-273.6],[396.9,-268.6],[402.5,-268.5],[402.5,-269.9],[398.5,-269.9],[398.5,-272.2],[403.7,-272.2],[403.7,-273.5]]],[0,4.1,[[210.9,-246.6],[205.2,-252.6],[203.5,-251.1],[209.2,-245.1]]],[0,4.1,[[342.1,-219.1],[336,-216.1],[336.6,-214.8],[338.4,-215.8],[339.3,-212.7],[344.3,-215.2],[343.7,-216.4],[340.2,-214.6],[339.4,-216.2],[342.7,-217.9]]],[0,4,[[390.4,276.9],[392.4,283],[393.5,277.3],[391.6,271.2]]],[0,3,[[-48.4,-186.7],[-51.7,-184.6],[-42.8,-184.2],[-39.9,-185.8]]],[0,6.9,[[204.1,-322.1],[196.4,-322.3],[196.1,-320.9],[196.4,-320.2],[205,-320],[204.8,-321.9]]],[0,4,[[230.7,304],[230.2,308.2],[233.8,314.2],[234.3,310]]],[0,3,[[320.1,220],[320.1,226.8],[322.7,226.8],[322.7,220]]],[0,5.8,[[321,-318.8],[318.8,-318.5],[318.7,-316.8],[326.9,-317.5],[326.9,-314.8],[329.2,-315.4],[329.2,-316.4],[327.1,-318.5],[321.9,-318.6],[321.9,-319.4]]],[0,3,[[234.8,-360.3],[232.9,-361.3],[232.8,-363.7],[232.2,-363.7],[232.2,-361.6],[226.8,-361.5],[226.2,-360.8],[227,-359.9],[232.5,-360.5],[233.1,-359.7],[232.4,-359.2],[233.8,-357.2],[236,-359]]],[0,3.9,[[315.9,-206.8],[322.8,-210.2],[322.3,-211.2],[319.8,-210],[318.7,-212.3],[320.9,-213.4],[320.2,-214.7],[316.8,-213],[318.6,-209.4],[315.4,-207.8]]],[0,5.8,[[158.9,-244.5],[159.4,-245.1],[159.8,-244.1],[161.5,-243.7],[162.7,-245],[164.3,-244.4],[164.4,-245.4],[161,-248.6],[157.8,-245.6],[157.8,-244.6]]],[0,3.9,[[338.9,-225.1],[340,-222.1],[345.1,-224.6],[343.6,-227.5]]],[0,3.9,[[388.7,268.5],[390.6,274.5],[391.7,269.1],[389.8,263.1]]],[0,3.9,[[388.1,-262.3],[382.2,-262.4],[382.2,-261.5],[387,-258.1],[388.1,-258.1]]],[0,8,[[234.2,-247.8],[228.4,-253.1],[226.8,-251.6],[232.5,-246.3]]],[0,3.4,[[183.9,-131.6],[185.1,-127.7],[189.1,-128.9],[187.8,-132.8]]],[0,3.8,[[388.3,-286],[388.3,-284],[396.4,-283.9],[396.4,-285.9]]],[0,15,[[209,-234.7],[210.9,-232.6],[212.8,-232.5],[214.8,-234.5],[212,-237.6]]],[0,3.8,[[509.8,-204.7],[514.7,-203.3],[514,-200.9],[512.1,-201.3],[511.9,-200.5],[515.7,-199.5],[516.9,-203.9],[510.1,-205.7]]],[0,3.8,[[228.4,291.8],[228.5,300.1],[229.4,305.2],[230.3,301.7],[229.6,292.6]]],[0,3.8,[[337,-341.6],[338.6,-339.6],[343.6,-343.3],[342.1,-345.3]]],[0,3.8,[[423.6,-278.5],[430.3,-275.7],[432.1,-279.9],[430.8,-280.4],[429.7,-277.8],[424.3,-280.1]]],[0,3,[[211.3,100.9],[211.3,105.7],[214.7,105.7],[214.7,100.9]]],[0,3.8,[[326.7,-196.3],[332.6,-199.4],[331.8,-200.9],[328.4,-198.3],[327.5,-200.2],[330.2,-201.6],[329.8,-202.5],[325.4,-200.3],[327.2,-198.5],[325.9,-197.8]]],[0,3.8,[[343.8,-204.6],[349.7,-207.7],[349,-209.1],[345.6,-206.6],[344.6,-208.5],[347.4,-209.9],[346.9,-210.7],[342.5,-208.6],[344.3,-206.7],[343,-206.1]]],[0,3.8,[[478,-223.1],[481.8,-221.6],[483.2,-225.4],[479.5,-226.8]]],[0,3.7,[[178.5,-74.7],[177.8,-67.1],[179.5,-64.5],[180.3,-72.1]]],[0,3,[[323.3,220.1],[323.3,226.7],[325.6,226.7],[325.6,220.1]]],[0,3,[[243.5,-367.1],[241.6,-368],[241.6,-370.4],[240.9,-370.4],[240.9,-368],[234.9,-368.4],[234.9,-367.3],[241.2,-367.3],[241.8,-366.5],[241.1,-366],[242.5,-364],[244.6,-365.8]]],[0,3.7,[[321,-5.2],[321.1,1.2],[323.4,1],[323.4,-5.4]]],[0,3.7,[[240.6,-140.9],[241,-139.2],[244.9,-140.5],[248.2,-144],[246.8,-145.2],[243.8,-142]]],[0,3,[[319.2,377.8],[319.3,389.3],[320.1,389.3],[320.1,391.1],[320.9,391.1],[320.1,377.8]]],[0,3.7,[[317,-204.4],[317.4,-203.5],[320.9,-205.3],[322.7,-201.8],[326,-203.4],[325.4,-204.6],[323,-203.4],[321.8,-205.7],[324.4,-207],[324,-207.9]]],[0,3.6,[[427.7,-53.3],[426.6,-46.3],[428.2,-42.8],[429.2,-49.8]]],[0,3.6,[[435.1,-37.2],[434.1,-30.2],[435.6,-26.7],[436.7,-33.7]]],[0,3.6,[[440.6,-73.2],[439.5,-66.2],[441.1,-62.7],[442.1,-69.7]]],[0,3.6,[[433.4,-89.3],[432.3,-82.3],[433.9,-78.8],[434.9,-85.8]]],[0,3,[[-115.3,-162.9],[-100,-161],[-98.6,-161.8],[-113.9,-163.6]]],[0,3,[[187.5,64],[188.1,84.5],[185,84.5],[185,85.4],[188.3,85.3],[188.3,64]]],[0,3.6,[[308.8,-180.9],[308.8,-179],[316.5,-178.9],[316.5,-180.8]]],[0,3.6,[[446.8,-176.2],[445,-175.6],[445.6,-172.6],[449.9,-172.4],[450.3,-174.5]]],[0,8,[[209.1,-172.3],[209.3,-170.8],[215.2,-170.8],[215.2,-169.4],[216.2,-169.5],[216,-172.7],[215.3,-173]]],[0,70,[[-573.04,243.13],[-547.04,310.73],[-546.36,310.47],[-572.36,242.87]]],[0,70,[[-547,310.79],[-510.6,368.09],[-510,367.71],[-546.4,310.41]]],[0,70,[[-510.46,368.22],[-473.66,386.62],[-473.34,385.98],[-510.14,367.58]]],[0,70,[[-473.48,386.66],[-289.68,377.06],[-289.72,376.34],[-473.52,385.94]]],[0,70,[[-289.71,377.06],[-139.61,380.36],[-139.59,379.64],[-289.69,376.34]]],[0,70,[[-139.54,380.36],[-95.84,373.56],[-95.96,372.84],[-139.66,379.64]]],[0,70,[[-95.92,373.56],[156.48,390.26],[156.52,389.54],[-95.88,372.84]]],[0,70,[[156.4,390.25],[211.4,405.95],[211.6,405.25],[156.6,389.55]]],[0,70,[[211.24,405.85],[236.74,431.95],[237.26,431.45],[211.76,405.35]]],[0,70,[[236.84,432.02],[284.34,455.42],[284.66,454.78],[237.16,431.38]]],[0,70,[[284.54,455.46],[327.54,450.86],[327.46,450.14],[284.46,454.74]]],[0,70,[[327.63,450.84],[378.73,431.24],[378.47,430.56],[327.37,450.16]]],[0,70,[[378.81,431.19],[423.51,398.49],[423.09,397.91],[378.39,430.61]]],[0,70,[[423.63,398.34],[439.83,361.14],[439.17,360.86],[422.97,398.06]]],[0,70,[[439.86,361.05],[509.56,-113.25],[508.84,-113.35],[439.14,360.95]]],[0,70,[[509.52,-113.13],[531.22,-153.63],[530.58,-153.97],[508.88,-113.47]]],[0,70,[[531.25,-153.72],[555.85,-263.62],[555.15,-263.78],[530.55,-153.88]]],[0,70,[[555.81,-263.52],[573.01,-293.82],[572.39,-294.18],[555.19,-263.88]]],[0,70,[[573.06,-294.01],[572.56,-312.71],[571.84,-312.69],[572.34,-293.99]]],[0,70,[[572.22,-313.06],[483.62,-317.86],[483.58,-317.14],[572.18,-312.34]]],[0,70,[[483.53,-317.85],[433.33,-308.05],[433.47,-307.35],[483.67,-317.15]]],[0,70,[[433.56,-308.02],[375.86,-335.82],[375.54,-335.18],[433.24,-307.38]]],[0,70,[[376.01,-335.67],[358.51,-367.27],[357.89,-366.93],[375.39,-335.33]]],[0,70,[[358.54,-366.98],[384.04,-439.98],[383.36,-440.22],[357.86,-367.22]]],[0,70,[[384.02,-440.27],[371.42,-463.97],[370.78,-463.63],[383.38,-439.93]]],[0,70,[[371.21,-464.14],[358.61,-468.24],[358.39,-467.56],[370.99,-463.46]]],[0,70,[[358.34,-468.22],[218.74,-401.32],[219.06,-400.68],[358.66,-467.58]]],[0,70,[[218.61,-401.22],[136.61,-294.02],[137.19,-293.58],[219.19,-400.78]]],[0,70,[[136.83,-294.15],[-168.47,-236.35],[-168.33,-235.65],[136.97,-293.45]]],[0,70,[[-168.53,-236.33],[-229.33,-211.83],[-229.07,-211.17],[-168.27,-235.67]]],[0,70,[[-229.52,-211.67],[-250.42,-173.77],[-249.78,-173.43],[-228.88,-211.33]]],[0,70,[[-250.31,-173.89],[-285.41,-148.19],[-284.99,-147.61],[-249.89,-173.31]]],[0,70,[[-285.33,-148.23],[-333.83,-129.13],[-333.57,-128.47],[-285.07,-147.57]]],[0,70,[[-333.99,-129.01],[-391.39,-51.11],[-390.81,-50.69],[-333.41,-128.59]]],[0,70,[[-391.32,-51.19],[-464.12,3.21],[-463.68,3.79],[-390.88,-50.61]]],[0,70,[[-464.21,3.31],[-543.11,133.51],[-542.49,133.89],[-463.59,3.69]]],[0,70,[[-543,133.4],[-578.4,157.9],[-578,158.5],[-542.6,134]]],[0,70,[[-578.56,158.22],[-573.06,243.02],[-572.34,242.98],[-577.84,158.18]]]],walls:375};var[Fe,Oe]=rt.offset,mi=o=>o.map(([t,e])=>[t-Fe,e-Oe]),br=[...rt.roads,...rt.network.map(([o,t])=>({width:o,points:t}))],Pt={...rt,boundary:mi(rt.boundary),lakes:rt.lakes.map(mi),obstacles:rt.obstacles.map(([o,t,e])=>[o,t,mi(e)]),roads:br.map(o=>({width:o.width,points:mi(o.points)}))},y0=[[-242.8,.08,183.5],-2.78],mc=[["\u56FE\u4E66\u9986\u5357\u5E7F\u573A",-2.8,-6.5,154],["\u5E7F\u5DDE\u5927\u5B66\u6B63\u95E8",8.8,140,0],["\u6821\u8BAD\u5854",-24,-3,270],["\u535A\u96C5\u6865",-49,-42,90],["\u4F55\u4E16\u6770\u4F53\u80B2\u9986",0,-132,0],["\u5317\u533A\u7530\u5F84\u573A",0,-208,0],["\u81F3\u5584\u6E56",-63,-36,90],["\u7406\u79D1\u697C\u7FA4",-122,-25,0],["\u6587\u79D1\u697C\u7FA4",101,55,0],["\u83CA\u82D1",94,-174,140],["\u7AF9\u82D1",154,-27,90],["\u5170\u82D1",206,-173,180],["\u6885\u82D1",204,-17,90],["\u6F14\u827A\u4E2D\u5FC3",220,120,0],["\u884C\u653F\u697C",4,60,90],...rt.stops].map(([o,t,e,n])=>[o,t+Fe,e+Oe,n]);function v0(o,t){let e="",n=1/0;for(let[i,s,r]of mc){let a=(s-o)**2+(r-t)**2;a<n&&(e=i,n=a)}return e}var gc=Pt.buildings.map(({obstacle:o,...t})=>{let[,e,n]=Pt.obstacles[o];return{...t,points:n,h:e}}),vn=.56,_c=[["\u56FE\u4E66\u9986",0,-41],["\u6587\u79D1\u697C",116,53],["\u7406\u79D1\u697C",-135,-20],["\u6B63\u95E8",9,147],["\u5317\u533A\u7530\u5F84\u573A",0,-245],["\u4F53\u80B2\u9986",0,-157],["\u81F3\u5584\u6E56",-55,-55],["\u6F14\u827A\u4E2D\u5FC3",222,99],["\u83CA\u82D1",139,-176],["\u7AF9\u82D1",153,-34],["\u5170\u82D1",206,-127],["\u6885\u82D1",273,-19],["\u884C\u653F\u697C",-36,62],["\u6821\u8BAD\u5854",-41,-4],["\u5546\u4E2D",96,-74]],xc=Pt.obstacles.slice(Pt.outer,Pt.walls).map(([,o,t])=>({h:o,points:t})),Tr={...rt,roads:br,buildings:[...rt.buildings.map(o=>({points:rt.obstacles[o.obstacle][2]})),...rt.obstacles.slice(rt.outer,rt.walls).map(([,o,t])=>({h:o,points:t}))]},yc=Ts(Tr,_c.map(([o,t,e])=>[o,t*vn-4,e*vn+56]),vn,-4-Fe*vn,56-Oe*vn),vc=["\u534E\u5E08","\u661F\u6D77","\u4E2D\u5927","\u5E7F\u5916","\u5E7F\u4E2D\u533B","\u5E7F\u836F","\u534E\u5DE5","\u5E7F\u5DE5","\u5E7F\u7F8E"],ws=rt.stops.map(([,o,t],e)=>[vc[e],(o+Fe)*.295+30,(t+Oe)*.295+18]);ws[4][1]-=8;ws[5][1]+=8;var Mc=Ts(Tr,[["\u5E7F\u5DDE\u5927\u5B66",-53,58],["\u5927\u5B66\u57CE",78,-9],["\u5E7F\u5DE5",114,73],...ws.filter(([o])=>o!=="\u5E7F\u5DE5"),["\u56FE\u4E66\u9986",-51,51],["\u6B63\u95E8",-38,122],["\u6587\u79D1\u697C",-9,92],["\u7406\u79D1\u697C",-81,65]],.295,30,18);function M0(o,t,e,n,i,s){let r=t[0]-Fe,a=-t[1]-Oe;(!s&&r>-280&&r<370&&a>-304&&a<180?yc:Mc)(o,t,e,n,i,s),o.save(),o.resetTransform(),o.fillStyle="#c6d9e8",o.font=s?"16px sans-serif":"10px sans-serif",o.fillText("\xA9 OpenStreetMap contributors",8,o.canvas.height-7),o.restore()}var Sr=4815494,ht=15916990,gi=11292984,Yt=7426877;function Sc(o){for(let{points:n,id:i,h:s,floors:r}of gc){if(i==="motto-tower"||i==="dexin-pavilion")continue;let a=i==="library-main",l=i.includes("dorms"),h=i==="performing-arts",c=i==="gymnasium",u=a?15385995:l?15777674:15788245,f=l?12022605:a?11758416:h?12482387:c?6521225:13942172;o.surface(n,f,0,s-.24),o.surface(n,u,s-.24,.24);let d=s/r;for(let p=0;p<n.length;p++){let m=n[p],g=n[(p+1)%n.length],y=Math.hypot(m[0]-g[0],m[1]-g[1]);if(y<.25)continue;let x=Math.atan2(m[1]-g[1],g[0]-m[0]),v=(m[0]+g[0])/2,_=(m[1]+g[1])/2;for(let T=0;T<r;T++)o.stamp("window",T===0?3298656:Sr,v,d*(T+.5),_,y*(a?.99:.89),d*.61,.11,x,!1),l||o.stamp("window",u,v,d*(T+.87),_,y,.12,a?.87:.42,x,!1);let S=Math.ceil(y/(a?2.15:l?2.9:3.3));for(let T=0;T<S;T++){let w=T/S;o.stamp("window",T%4===0&&!a?gi:u,m[0]*(1-w)+g[0]*w,s/2,m[1]*(1-w)+g[1]*w,.26,s,.47,x,!1)}a&&o.box(ht,v,s-.29,_,y+.2,.49,1.16,x)}}for(let{h:n,points:i}of xc){o.surface(i,n>8?11572604:14006935,0,n-.2),o.surface(i,15655118,n-.2,.2);for(let s=0;s<i.length;s++){let r=i[s],a=i[(s+1)%i.length],l=Math.hypot(r[0]-a[0],r[1]-a[1]);if(!(l<2.4))for(let h=1.65;h<n-.3;h+=2.3)o.stamp("window",Sr,(r[0]+a[0])/2,h,(r[1]+a[1])/2,l*.8,.85,.1,Math.atan2(r[1]-a[1],a[0]-r[0]),!1)}}for(let[n,i,s]of rt.stops){o.label(n,i,6,s,10,1.7,0,"#f3e5bb","#195065"),o.label(n,i,6,s-.02,10,1.7,Math.PI,"#f3e5bb","#195065");for(let r of[-1,1])o.box(3424586,i+4.9*r,3,s,.1,6,.1)}for(let n=-4;n<=4;n++)o.box(ht,n*1.92,5.2,-32.86,.31,10.4,.72),o.box(8404265,n*1.92,5.2,-32.44,.09,10.4,.13);o.box(6830123,0,11.38,-32.6,16.7,2.24,1.25),o.label("\u5E7F\u5DDE\u5927\u5B66\u56FE\u4E66\u9986",0,11.48,-31.94,11.4,1.78,0,"#ffe3a0"),o.box(Yt,0,4.2,-31.38,14,.33,3.9),o.box(ht,0,4.46,-31.38,14.1,.18,4.08);for(let n of[-6,6])o.box(ht,n,2.1,-30,.34,4.2,.34);for(let n of[-18,18])o.box(14265464,n,14.74,-33,13,.85,9);for(let n of[-2,19.6])o.box(gi,n,3,147,2,6,3);o.box(ht,8.8,5.6,147,24,.8,3.4),o.label("\u5E7F \u5DDE \u5927 \u5B66",8.8,5.63,148.72,5.2,.75,0,"#972c1c"),o.label("\u5E7F \u5DDE \u5927 \u5B66",8.8,5.63,145.28,5.2,.75,Math.PI,"#972c1c");let t=-32,e=-3.2;o.box(gi,t,10,e,3.78,20,3.78);for(let n of[-1,1])for(let i of[-1,1])o.box(ht,t+n*1.84,10,e+i*1.84,.46,20,.46);for(let n of[1,15,20,21.7])o.box(ht,t,n,e,4.6,.57,4.6);o.box(Yt,t,21,e,3,1.4,3);for(let n=0;n<4;n++){let i=n*Math.PI/2,s=(r,a,l)=>[t+Math.cos(i)*r+Math.sin(i)*l,17.6+a,e-Math.sin(i)*r+Math.cos(i)*l];o.stamp("disc",Yt,...s(0,0,1.92),1.68,.18,1.68,i,!0,0,Math.PI/2),o.stamp("disc",16772555,...s(0,0,2.04),1.48,.06,1.48,i,!1,0,Math.PI/2);for(let r=0;r<12;r++){let a=r*Math.PI/6;o.box(Yt,...s(1.27*Math.sin(a),1.27*Math.cos(a),2.1),.078,.24,.06,i,!1,-a)}o.beam(Yt,s(0,0,2.15),s(.87,.54,2.15),.055),o.beam(Yt,s(0,0,2.15),s(-.64,.37,2.15),.08)}o.stamp("cylinder",gi,-57,1.7,-47,1.54,3.4,1.54);for(let[n,i]of[[3.57,2.66],[4.8,1.92]])o.stamp("cone",3297114,-57,n,-47,i,1.32,i)}function bc(o){o.box(4361119,0,-.25,0,3e3,.2,3e3,0,!1),o.surface(Pt.boundary,9090675,-.15,.21,!1);for(let[,,e]of Pt.obstacles.slice(Pt.walls))o.surface(e,11838856,.06,.92,!1);for(let{points:e,width:n}of Pt.roads){let i=n>=4.1;for(let s=1;s<e.length;s++){let r=e[s-1],a=e[s];o.strip(i?7699581:12826012,r,a,.066,n,.02),i&&o.strip(15392690,r,a,.078,.085,.008)}}for(let e of Pt.lakes)o.surface(e,4824751,.087);o.box(13741176,-48.8,.086,-42,27.2,.034,3.82,0,!1);for(let e of[-43.84,-40.16]){o.box(ht,-48.8,.95,e,27.2,.13,.14);for(let n=-62;n<=-36;n+=2)o.box(ht,n,.55,e,.2,1,.2)}let t=xr();o.surface([[-28,-26.8],[-10,-26.8],[-10,-33],[10,-33],[10,-26.8],[16,-26.8],[16,-7.8],[40,-7.8],[40,1.4],[11,1.4],[10,8],[-9,8],[-10,1.4],[-37,1.4],[-37,-10],[-26,-10],[-15,-19],[-28,-19]],t,.094),o.surface([[-6,7],[6,7],[14,142],[2,142]],t,.091);for(let e of[3.8,4.2,7.6,7.78])o.ring(0,0,e,.12,Yt,.109);for(let e of[-1,1]){o.strip(Yt,[e*5,8],[8+e*5,142],.103,.24,.01),o.strip(Yt,[e*3.7,-31],[e*3.7,-7],.103,.12,.01);for(let n=14;n<137;n+=12){let i=(n-8)*.06+e*6.5;o.stamp("lamp",4212801,i,2.3,n,.079,4.6,.079),o.stamp("lamp",16772536,i,4.68,n,.22,.72,.22),o.box(5466722,i,5.09,n,.56,.14,.56)}}for(let e of[-1,1]){for(let n=0;n<5;n++){let i=18-n;o.ring(0,-241+e*16,i,.1,ht,.094,e>0?0:Math.PI,e>0?Math.PI:Math.PI*2,36),o.box(ht,i*e,.09,-241,.1,.01,32,0,!1)}o.stamp("disc",12279879,0,.073,-241+e*16,18.4,.016,18.4,0,!1),o.stamp("disc",6465401,0,.079,-241+e*16,13.5,.017,13.5,0,!1)}o.box(12279879,0,.072,-241,36.8,.016,32,0,!1),o.box(6465401,0,.08,-241,27,.016,32,0,!1),o.ring(0,-241,4,.09,ht,.098),o.box(ht,0,.09,-241,27,.014,.12,0,!1);for(let e=0;e<5;e++){let n=40+e*8;o.box(4884369,n,.078,-230,7,.02,16,0,!1),o.box(ht,n,.09,-230,7,.01,.12,0,!1),o.ring(n,-230,1.32,.08,ht,.096)}}function Tc(o){let t=bs(2026);function e(n,i){let s=3.2+t()*2.1,r=1.27+t()*.8;o.stamp("cylinder",6637617,n,s*.4,i,.135,s*.8,.135,0,!1),o.stamp("crown",t()>.25?3765846:6389313,n,s,i,r,r*1.3,r,t()),o.stamp("leaf",t()>.3?7777369:14984337,n+.25,s+.98,i-.26,r*.93,r,r*.97,t())}for(let n of[-1,1]){for(let i=0;i<15;i++)e((i*8+12)*.06+n*10,12+8*i);for(let i=0;i<4;i++)e(n*(9+4*i),-13);for(let i=0;i<12;i++)e(n*25,-201-7*i)}for(let{points:n,width:i}of Pt.roads)if(!(i<4.1))for(let s=1;s<n.length;s++){let[r,a]=n[s-1],[l,h]=n[s],c=Math.hypot(l-r,h-a);for(let u=5;u<c;u+=10){let f=r+((l-r)*u+(h-a)*(2+i/2))/c,d=a+((h-a)*u-(l-r)*(2+i/2))/c;Math.abs(f)<62&&d>-85&&d<165||f>342||f<-180||d<-290||e(f,d)}}}function S0(){let o=new en,t=yr(o);bc(t),Sc(t),Tc(t),t.finish();let e=o.children.filter(s=>s.userData.detail||s.isInstancedMesh&&s.geometry.type==="BoxGeometry"||s.material.map?.isCanvasTexture&&s.geometry.type==="PlaneGeometry");for(let s of e)s.isInstancedMesh?s.computeBoundingSphere():s.boundingSphere=new Wt(s.position.clone(),6);o.position.set(Fe,0,Oe),o.updateMatrixWorld(!0),o.traverse(s=>{s.matrixAutoUpdate=!1});let n=new M;function i(s,r,a){n.copy(s.position).sub(o.position);let l=a===3?54:a===2?92:158;for(let h of e){let c=h.boundingSphere;h.visible=c.center.distanceToSquared(n)<(l+c.radius)**2}}return{scene:o,geometry:Mr(rt),update:i}}export{S0 as build,v0 as locationName,mc as places,M0 as radar,y0 as spawn};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
