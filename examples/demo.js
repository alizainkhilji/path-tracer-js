import {writeFileSync} from 'node:fs';
import {vec,Sphere,Lambertian,Metal,Dielectric,render,toPPM,Camera} from '../src/index.js';
const world=[
 new Sphere(vec(0,-100.5,-1),100,new Lambertian(vec(.8,.8,0))),
 new Sphere(vec(0,0,-1),.5,new Lambertian(vec(.1,.2,.5))),
 new Sphere(vec(-1,0,-1),.5,new Dielectric(1.5)),
 new Sphere(vec(1,0,-1),.5,new Metal(vec(.8,.6,.2),0))];
const img=render(world,{width:320,height:180,samples:32,depth:20,camera:new Camera({aspect:320/180})});
writeFileSync(new URL('./render.ppm',import.meta.url),toPPM(img));
console.log('Rendered examples/render.ppm (320x180, 32 samples/pixel) — diffuse, glass and metal spheres');
