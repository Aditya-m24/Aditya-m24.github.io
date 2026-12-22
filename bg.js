/* 3D animated background (three.js). Skips itself if three.js can't load or the visitor prefers reduced motion. */
(function () {
  if (typeof THREE === 'undefined' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('bg'), alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
  camera.position.z = 9;
  const group = new THREE.Group();
  scene.add(group);

  const mat = (color, opacity) => new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity });
  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(2.2, 0.55, 160, 20), mat(0x6366f1, 0.35));
  knot.position.set(3.5, 0, -2);
  group.add(knot);

  const shapes = [[0x22d3ee, -8.3, 3.6, -1], [0xf472b6, -8.2, -3.8, 0], [0x22d3ee, 8.2, -3.8, 1]].map(([c, x, y, z], i) => {
    const m = new THREE.Mesh(i % 2 ? new THREE.OctahedronGeometry(0.9) : new THREE.IcosahedronGeometry(0.9), mat(c, 0.5));
    m.position.set(x, y, z);
    group.add(m);
    return m;
  });

  const n = innerWidth < 800 ? 300 : 700, pos = new Float32Array(n * 3);
  for (let i = 0; i < pos.length; i++) pos[i] = (Math.random() - 0.5) * 30;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const stars = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0x9aa6bf, size: 0.04, transparent: true, opacity: 0.8 }));
  scene.add(stars);

  /* Recolour the 3D scene for dark or light mode */
  window.setBgTheme = function (t) {
    const l = t === 'light';
    knot.material.color.setHex(l ? 0x4f46e5 : 0x6366f1);
    shapes[0].material.color.setHex(l ? 0x0891b2 : 0x22d3ee);
    shapes[1].material.color.setHex(l ? 0xdb2777 : 0xf472b6);
    shapes[2].material.color.setHex(l ? 0x0891b2 : 0x22d3ee);
    stars.material.color.setHex(l ? 0x64748b : 0x9aa6bf);
  };
  window.setBgTheme(document.documentElement.getAttribute('data-theme') || 'dark');

  function resize() {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    /* keep the small shapes in the corners so they never sit on the text */
    const halfW = 9 * Math.tan(Math.PI / 6) * camera.aspect, sx = Math.min(8.3, halfW * 0.88);
    shapes[0].position.set(-sx, 3.6, -1);
    shapes[1].position.set(-sx, -3.8, 0);
    shapes[2].position.set(sx, -3.8, 1);
    shapes.forEach(s => { s.material.opacity = w < 800 ? 0.3 : 0.5; });
    knot.position.x = w < 800 ? 0 : 3.5;
    knot.material.opacity = w < 800 ? 0.2 : 0.35;
  }
  addEventListener('resize', resize);
  resize();

  let mx = 0, my = 0, t = 0;
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; });

  (function loop() {
    t += 0.005;
    knot.rotation.x = t;
    knot.rotation.y = t * 1.2;
    shapes.forEach((s, i) => { s.rotation.x = t * (1 + i * 0.3); s.rotation.y = t * 0.8; s.position.y += Math.sin(t * 2 + i) * 0.004; });
    stars.rotation.y = t * 0.15;
    group.rotation.y += (scrollY * 0.0006 - group.rotation.y) * 0.05;   /* scroll rotates the scene */
    camera.position.x += (mx * 2 - camera.position.x) * 0.04;           /* mouse moves the camera */
    camera.position.y += (-my * 2 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
    requestAnimationFrame(loop);
  })();
})();