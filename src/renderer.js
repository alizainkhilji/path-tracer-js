import {Vec3,vec,mulberry32} from './vec3.js';
import {Ray,BVHNode} from './geometry.js';
export function rayColor(ray,world,depth,rng){
 if(depth<=0)return vec(0,0,0);
 const hit=world.hit(ray,0.001,Infinity);
 if(hit){const s=hit.material.scatter(ray,hit,rng);if(!s)return vec(0,0,0);return rayColor(s.scattered,world,depth-1,rng).mul(s.attenuation)}
 const unit=ray.direction.unit();const t=0.5*(unit.y+1);return vec(1,1,1).scale(1-t).add(vec(0.5,0.7,1).scale(t));}
export class Camera{constructor({lookFrom=vec(0,0,3),lookAt=vec(0,0,-1),vUp=vec(0,1,0),vfov=60,aspect=16/9}={}){
 const theta=vfov*Math.PI/180,h=Math.tan(theta/2),viewportH=2*h,viewportW=aspect*viewportH;
 this.w=lookFrom.sub(lookAt).unit();this.u=vUp.cross(this.w).unit();this.v=this.w.cross(this.u);this.origin=lookFrom;
 this.horizontal=this.u.scale(viewportW);this.vertical=this.v.scale(viewportH);
 this.lowerLeft=this.origin.sub(this.horizontal.scale(.5)).sub(this.vertical.scale(.5)).sub(this.w);}
 ray(s,t){return new Ray(this.origin,this.lowerLeft.add(this.horizontal.scale(s)).add(this.vertical.scale(t)).sub(this.origin))}}
export function render(objects,{width=160,height=90,samples=16,depth=12,seed=42,camera=new Camera({aspect:width/height})}={}){
 const world=objects instanceof BVHNode?objects:new BVHNode(objects);const rng=mulberry32(seed);const pixels=new Float64Array(width*height*3);
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){let c=vec(0,0,0);
  for(let s=0;s<samples;s++){const u=(x+rng())/(width-1),v=1-(y+rng())/(height-1);c=c.add(rayColor(camera.ray(u,v),world,depth,rng))}
  c=c.scale(1/samples);const i=(y*width+x)*3;pixels[i]=c.x;pixels[i+1]=c.y;pixels[i+2]=c.z}
 return{width,height,pixels}}
export function toPPM({width,height,pixels}){let out=`P3\n${width} ${height}\n255\n`;
 for(let i=0;i<pixels.length;i+=3){const f=v=>Math.round(255*Math.max(0,Math.min(.999,Math.sqrt(v))));out+=`${f(pixels[i])} ${f(pixels[i+1])} ${f(pixels[i+2])}\n`}return out}
