import {Vec3,randomUnitVector,randomInUnitSphere} from './vec3.js';
import {Ray} from './geometry.js';
export class Lambertian{constructor(albedo){this.albedo=albedo}
 scatter(ray,hit,rng){let dir=hit.normal.add(randomUnitVector(rng));if(dir.nearZero())dir=hit.normal;return{attenuation:this.albedo,scattered:new Ray(hit.point,dir)}}}
export class Metal{constructor(albedo,fuzz=0){this.albedo=albedo;this.fuzz=Math.min(fuzz,1)}
 scatter(ray,hit,rng){const reflected=Vec3.reflect(ray.direction.unit(),hit.normal);const dir=reflected.add(randomInUnitSphere(rng).scale(this.fuzz));if(dir.dot(hit.normal)<=0)return null;return{attenuation:this.albedo,scattered:new Ray(hit.point,dir)}}}
export class Dielectric{constructor(refractionIndex=1.5){this.ir=refractionIndex}
 static reflectance(cosine,ratio){let r0=(1-ratio)/(1+ratio);r0*=r0;return r0+(1-r0)*Math.pow(1-cosine,5)}
 scatter(ray,hit,rng){const ratio=hit.frontFace?1/this.ir:this.ir;const unit=ray.direction.unit();const cos=Math.min(unit.scale(-1).dot(hit.normal),1);const sin=Math.sqrt(1-cos*cos);
  const cannotRefract=ratio*sin>1;const dir=(cannotRefract||Dielectric.reflectance(cos,ratio)>rng())?Vec3.reflect(unit,hit.normal):Vec3.refract(unit,hit.normal,ratio);
  return{attenuation:new Vec3(1,1,1),scattered:new Ray(hit.point,dir)}}}
