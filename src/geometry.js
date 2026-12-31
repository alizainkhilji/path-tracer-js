import {Vec3,vec} from './vec3.js';
export class Ray{constructor(origin,direction){this.origin=origin;this.direction=direction}at(t){return this.origin.add(this.direction.scale(t))}}
export class AABB{constructor(min,max){this.min=min;this.max=max}
 hit(ray,tMin,tMax){for(const ax of ['x','y','z']){const inv=1/ray.direction[ax];let t0=(this.min[ax]-ray.origin[ax])*inv,t1=(this.max[ax]-ray.origin[ax])*inv;if(inv<0)[t0,t1]=[t1,t0];tMin=Math.max(t0,tMin);tMax=Math.min(t1,tMax);if(tMax<=tMin)return false}return true}
 static surrounding(a,b){return new AABB(vec(Math.min(a.min.x,b.min.x),Math.min(a.min.y,b.min.y),Math.min(a.min.z,b.min.z)),vec(Math.max(a.max.x,b.max.x),Math.max(a.max.y,b.max.y),Math.max(a.max.z,b.max.z)))}}
export class Sphere{constructor(center,radius,material){this.center=center;this.radius=radius;this.material=material}
 boundingBox(){const r=vec(this.radius,this.radius,this.radius);return new AABB(this.center.sub(r),this.center.add(r))}
 hit(ray,tMin,tMax){const oc=ray.origin.sub(this.center);const a=ray.direction.dot(ray.direction),halfB=oc.dot(ray.direction),c=oc.dot(oc)-this.radius*this.radius;const disc=halfB*halfB-a*c;if(disc<0)return null;const sq=Math.sqrt(disc);
  for(const root of [(-halfB-sq)/a,(-halfB+sq)/a]){if(root>tMin&&root<tMax){const point=ray.at(root);const outward=point.sub(this.center).scale(1/this.radius);const frontFace=ray.direction.dot(outward)<0;return{t:root,point,material:this.material,frontFace,normal:frontFace?outward:outward.scale(-1)}}}return null}}
export class BVHNode{
 constructor(objects){this.box=objects.map(o=>o.boundingBox()).reduce((a,b)=>AABB.surrounding(a,b));
  if(objects.length===1){this.left=this.right=objects[0];return}
  const ext=this.box.max.sub(this.box.min);const axis=ext.x>=ext.y&&ext.x>=ext.z?'x':ext.y>=ext.z?'y':'z';
  const sorted=[...objects].sort((a,b)=>a.boundingBox().min[axis]-b.boundingBox().min[axis]);const mid=Math.floor(sorted.length/2);
  this.left=mid===1?sorted[0]:new BVHNode(sorted.slice(0,mid));this.right=sorted.length-mid===1?sorted[mid]:new BVHNode(sorted.slice(mid));}
 boundingBox(){return this.box}
 hit(ray,tMin,tMax){if(!this.box.hit(ray,tMin,tMax))return null;const l=this.left.hit(ray,tMin,tMax);const r=this.right.hit(ray,tMin,l?l.t:tMax);return r||l}}
export function hitBruteForce(objects,ray,tMin,tMax){let best=null,closest=tMax;for(const o of objects){const h=o.hit(ray,tMin,closest);if(h){best=h;closest=h.t}}return best}
