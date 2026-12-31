export class Vec3{
 constructor(x=0,y=0,z=0){this.x=x;this.y=y;this.z=z}
 add(v){return new Vec3(this.x+v.x,this.y+v.y,this.z+v.z)}
 sub(v){return new Vec3(this.x-v.x,this.y-v.y,this.z-v.z)}
 scale(s){return new Vec3(this.x*s,this.y*s,this.z*s)}
 mul(v){return new Vec3(this.x*v.x,this.y*v.y,this.z*v.z)}
 dot(v){return this.x*v.x+this.y*v.y+this.z*v.z}
 cross(v){return new Vec3(this.y*v.z-this.z*v.y,this.z*v.x-this.x*v.z,this.x*v.y-this.y*v.x)}
 length(){return Math.hypot(this.x,this.y,this.z)}
 unit(){return this.scale(1/this.length())}
 nearZero(){return Math.abs(this.x)<1e-8&&Math.abs(this.y)<1e-8&&Math.abs(this.z)<1e-8}
 static reflect(v,n){return v.sub(n.scale(2*v.dot(n)))}
 static refract(uv,n,eta){const cos=Math.min(uv.scale(-1).dot(n),1);const perp=uv.add(n.scale(cos)).scale(eta);const par=n.scale(-Math.sqrt(Math.abs(1-perp.dot(perp))));return perp.add(par)}
}
export const vec=(x,y,z)=>new Vec3(x,y,z);
export function mulberry32(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export function randomInUnitSphere(rng){while(true){const v=vec(rng()*2-1,rng()*2-1,rng()*2-1);if(v.dot(v)<1)return v}}
export function randomUnitVector(rng){return randomInUnitSphere(rng).unit()}
