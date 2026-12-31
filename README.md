# Path Tracer JS

A physically-based **path tracer written from scratch** in dependency-free JavaScript — the same rendering model behind film CGI, small enough to read in one sitting. No WebGL, no GPU, no libraries: rays, materials and light transport are all implemented by hand.

## Engine features

- **Monte Carlo path tracing** — recursive light transport with multi-sample anti-aliasing and gamma correction
- **BVH acceleration** — bounding-volume hierarchy with AABB slab tests, verified ray-for-ray against brute force
- **Real materials** — Lambertian diffuse, fuzzy metal reflection, and dielectric glass with Snell refraction + Schlick Fresnel approximation
- **Positionable camera** — look-from / look-at / vertical FOV
- **Deterministic rendering** — seeded RNG, so renders are reproducible and testable
- **PPM output** — zero-dependency image export

## Run it

```bash
npm test     # vector math, BVH vs brute force, materials, deterministic render
npm run demo # renders examples/render.ppm — diffuse, glass and metal spheres
```

## Usage

```js
import { vec, Sphere, Lambertian, Metal, Dielectric, render, toPPM } from "./src/index.js";

const world = [
  new Sphere(vec(0, -100.5, -1), 100, new Lambertian(vec(0.8, 0.8, 0))),
  new Sphere(vec(0, 0, -1), 0.5, new Lambertian(vec(0.1, 0.2, 0.5))),
  new Sphere(vec(-1, 0, -1), 0.5, new Dielectric(1.5)),
  new Sphere(vec(1, 0, -1), 0.5, new Metal(vec(0.8, 0.6, 0.2), 0)),
];
const image = render(world, { width: 640, height: 360, samples: 64, depth: 24 });
console.log(toPPM(image));
```

## Architecture

| File | Role |
|---|---|
| `src/vec3.js` | Vector math, reflection/refraction, seeded RNG |
| `src/geometry.js` | Rays, spheres, AABB slab test, BVH tree |
| `src/materials.js` | Diffuse, metal and glass scattering models |
| `src/renderer.js` | Camera, recursive ray colour, sampler, PPM writer |

## Author

**Ali Zain** — Developer from Burewala, Pakistan

- Portfolio: https://alizain.indevs.in
- GitHub: https://github.com/A322-sketch
- WhatsApp: https://wa.me/923035559246

For websites, web applications or custom software, contact on WhatsApp. Text and voice notes are both welcome.

## License

MIT — see [LICENSE](LICENSE).
