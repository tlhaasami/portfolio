import * as THREE from "three";

/* A floodlit penalty shootout. The goal is filled with one target per project. */
const NIGHT = "#0b1230";
const RED = "#ff3b3f";
const GOLD = "#ffc83d";
const CHALK = "#f6f7fb";
const GOAL_W = 10.6;
const GOAL_H = 4.1;
const DEPTH = 2.4;
const SPOT = new THREE.Vector3(0, 0.36, 9);
const COLS = 4;

const ease = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
const clamp = (x) => Math.min(1, Math.max(0, x));

export function createStadium({ canvas, targets, fontFamily }) {
  const small = canvas.clientWidth < 900;
  let quality = Math.min(devicePixelRatio, small ? 1.5 : 1.75);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = true;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(NIGHT);
  scene.fog = new THREE.Fog(NIGHT, 40, 95);
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 140);

  scene.add(new THREE.HemisphereLight("#dfe8ff", "#1d5a35", 1.7));
  const key = new THREE.DirectionalLight("#ffffff", 2.6);
  key.position.set(-12, 20, 16);
  key.target.position.set(0, 0, 4);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(small ? 1024 : 1536);
  Object.assign(key.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 1, far: 50 });
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.04;
  const fill = new THREE.DirectionalLight("#b9ccff", 1.1);
  fill.position.set(14, 12, 10);
  scene.add(key, key.target, fill);

  const textures = [];
  const paint = (w, h, draw) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    textures.push(t);
    return t;
  };
  const mat = (color, roughness = 0.7) => new THREE.MeshStandardMaterial({ color, roughness });
  const add = (geometry, material, x = 0, y = 0, z = 0, parent = scene) => {
    const m = new THREE.Mesh(geometry, material);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  };

  /* ---------- pitch ---------- */
  const grass = paint(1024, 1024, (ctx, w, h) => {
    for (let i = 0; i < 12; i++) {
      ctx.fillStyle = i % 2 ? "#1f8f45" : "#259e4f";
      ctx.fillRect(0, (i * h) / 12, w, h / 12 + 1);
    }
    for (let i = 0; i < 16000; i++) {
      ctx.fillStyle = i % 2 ? "rgba(255,255,255,.035)" : "rgba(0,30,10,.07)";
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 5);
    }
  });
  const pitch = add(new THREE.PlaneGeometry(90, 48), new THREE.MeshStandardMaterial({ map: grass, roughness: 0.95 }), 0, 0, 12);
  pitch.rotation.x = -Math.PI / 2;
  pitch.receiveShadow = true;
  const chalk = new THREE.MeshBasicMaterial({ color: "#eaf5ec" });
  const line = (w, d, x, z) => (add(new THREE.PlaneGeometry(w, d), chalk, x, 0.012, z).rotation.x = -Math.PI / 2);
  line(90, 0.14, 0, 0);
  [-1, 1].forEach((s) => {
    line(0.14, 6, s * 9, 3);
    line(0.14, 17, s * 19, 8.5);
  });
  line(18.14, 0.14, 0, 6);
  line(38.14, 0.14, 0, 17);
  const spot = add(new THREE.CircleGeometry(0.2, 24), chalk, 0, 0.013, SPOT.z);
  spot.rotation.x = -Math.PI / 2;

  /* ---------- goal and net ---------- */
  const post = mat("#ffffff", 0.35);
  const bar = (len, x, y, z, axis) => {
    const m = add(new THREE.CylinderGeometry(0.1, 0.1, len, 16), post, x, y, z);
    if (axis) m.rotation[axis] = Math.PI / 2;
    m.castShadow = true;
  };
  bar(GOAL_H, -GOAL_W / 2, GOAL_H / 2, 0);
  bar(GOAL_H, GOAL_W / 2, GOAL_H / 2, 0);
  bar(GOAL_W + 0.2, 0, GOAL_H, 0, "z");

  const netPoints = [];
  const NX = 44;
  const NY = 17;
  const netAt = (i, j) => [-GOAL_W / 2 + (GOAL_W * i) / NX, (GOAL_H * j) / NY, -DEPTH];
  for (let i = 0; i <= NX; i++) {
    for (let j = 0; j <= NY; j++) {
      if (i < NX) netPoints.push(...netAt(i, j), ...netAt(i + 1, j));
      if (j < NY) netPoints.push(...netAt(i, j), ...netAt(i, j + 1));
    }
    const x = -GOAL_W / 2 + (GOAL_W * i) / NX;
    netPoints.push(x, GOAL_H, 0, x, GOAL_H, -DEPTH);
  }
  for (let j = 0; j <= NY; j++) {
    const y = (GOAL_H * j) / NY;
    [-1, 1].forEach((s) => netPoints.push((s * GOAL_W) / 2, y, 0, (s * GOAL_W) / 2, y, -DEPTH));
  }
  for (let k = 1; k < 9; k++) {
    const z = (-DEPTH * k) / 9;
    netPoints.push(-GOAL_W / 2, GOAL_H, z, GOAL_W / 2, GOAL_H, z);
    [-1, 1].forEach((s) => netPoints.push((s * GOAL_W) / 2, 0, z, (s * GOAL_W) / 2, GOAL_H, z));
  }
  const rest = new Float32Array(netPoints);
  const netGeometry = new THREE.BufferGeometry();
  netGeometry.setAttribute("position", new THREE.BufferAttribute(rest.slice(), 3));
  const net = new THREE.LineSegments(netGeometry, new THREE.LineBasicMaterial({ color: "#dfe6f5", transparent: true, opacity: 0.42 }));
  net.frustumCulled = false;
  scene.add(net);

  /* ---------- targets ---------- */
  const loader = new THREE.TextureLoader();
  const plates = targets.map((target, i) => {
    const col = i % COLS;
    const row = Math.floor(i / COLS);
    const g = new THREE.Group();
    g.position.set((col - 1.5) * 2.58, row ? 1.06 : 3.02, -0.35);
    scene.add(g);
    const frame = mat(CHALK, 0.5);
    const board = add(new THREE.BoxGeometry(2.46, 1.84, 0.1), frame, 0, 0, 0, g);
    board.castShadow = true;
    board.userData.index = i;
    const screen = new THREE.MeshBasicMaterial({ color: "#c9d0e2" });
    add(new THREE.PlaneGeometry(2.34, 1.316), screen, 0, 0.2, 0.056, g);
    loader.load(target.image, (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      textures.push(t);
      screen.map = t;
      screen.color.set("#ffffff");
      screen.needsUpdate = true;
    });
    const strip = (bg, fg) =>
      paint(768, 124, (ctx, w, h) => {
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = fg;
        let size = 96;
        do {
          ctx.font = `800 ${size}px ${fontFamily}`;
          size -= 2;
        } while (ctx.measureText(target.name).width > w - 40);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(target.name, w / 2, h * 0.54);
      });
    const idle = strip(CHALK, "#0b1230");
    const hit = strip(GOLD, "#0b1230");
    const label = new THREE.MeshBasicMaterial({ map: idle });
    add(new THREE.PlaneGeometry(2.34, 0.378), label, 0, -0.68, 0.056, g);
    return { g, board, frame, screen, label, idle, hit, scored: false, pulse: 0, lift: 0 };
  });

  /* ---------- keeper ---------- */
  const keeper = new THREE.Group();
  const body = new THREE.Group();
  keeper.add(body);
  keeper.position.set(0, 0, 0.9);
  scene.add(keeper);
  const kit = mat(RED);
  const skin = mat("#c98d62");
  const dark = mat("#141b3d");
  const part = (g, m, x, y, z, rz = 0, parent = body) => {
    const p = add(g, m, x, y, z, parent);
    p.rotation.z = rz;
    p.castShadow = true;
    return p;
  };
  part(new THREE.CapsuleGeometry(0.25, 0.42, 6, 16), kit, 0, 1.22, 0).scale.set(1.15, 1, 0.8);
  part(new THREE.SphereGeometry(0.19, 24, 18), skin, 0, 1.86, 0);
  part(new THREE.SphereGeometry(0.2, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), dark, 0, 1.9, -0.02);
  part(new THREE.CapsuleGeometry(0.2, 0.16, 4, 14), dark, 0, 0.88, 0).scale.set(1.35, 1, 0.9);
  const limbs = [-1, 1].map((s) => {
    const arm = new THREE.Group();
    arm.position.set(s * 0.32, 1.48, 0);
    body.add(arm);
    part(new THREE.CapsuleGeometry(0.085, 0.5, 4, 12), kit, 0, -0.3, 0, 0, arm);
    part(new THREE.SphereGeometry(0.14, 16, 12), mat(GOLD), 0, -0.68, 0, 0, arm);
    const leg = new THREE.Group();
    leg.position.set(s * 0.15, 0.82, 0);
    body.add(leg);
    part(new THREE.CapsuleGeometry(0.095, 0.5, 4, 12), kit, 0, -0.36, 0, 0, leg);
    part(new THREE.BoxGeometry(0.16, 0.11, 0.32), dark, 0, -0.76, 0.06, 0, leg);
    return { arm, leg, s };
  });

  /* ---------- ball ---------- */
  const ballSkin = paint(1024, 512, (ctx, w, h) => {
    const image = ctx.createImageData(w, h);
    const p = (1 + Math.sqrt(5)) / 2;
    const corners = [];
    [-1, 1].forEach((a) => [-p, p].forEach((b) => corners.push([0, a, b], [a, b, 0], [b, 0, a])));
    corners.forEach((v) => {
      const l = Math.hypot(...v);
      v.forEach((n, i) => (v[i] = n / l));
    });
    for (let y = 0; y < h; y++) {
      const t = (y / h) * Math.PI;
      for (let x = 0; x < w; x++) {
        const f = (x / w) * Math.PI * 2;
        const d = [-Math.cos(f) * Math.sin(t), Math.cos(t), Math.sin(f) * Math.sin(t)];
        let one = -1;
        let two = -1;
        for (const c of corners) {
          const k = d[0] * c[0] + d[1] * c[1] + d[2] * c[2];
          if (k > one) {
            two = one;
            one = k;
          } else if (k > two) two = k;
        }
        const seam = one - two < 0.022 && one < 0.93;
        const n = (y * w + x) * 4;
        const [r, g, b] = one > 0.925 ? [20, 27, 61] : seam ? [150, 158, 180] : [250, 250, 253];
        image.data.set([r, g, b, 255], n);
      }
    }
    ctx.putImageData(image, 0, 0);
  });
  const ball = add(new THREE.SphereGeometry(0.36, 40, 28), new THREE.MeshStandardMaterial({ map: ballSkin, roughness: 0.4 }));
  ball.castShadow = true;
  ball.position.copy(SPOT);

  /* ---------- stands, crowd and boards ---------- */
  const concrete = mat("#1b2553", 0.95);
  const partyColors = [RED, GOLD, CHALK].map((c) => new THREE.Color(c));
  const crowdColors = ["#a32c3c", "#a9822f", "#8d95b5", "#364d9e", "#2b3873", "#7d3b3a"].map((c) => new THREE.Color(c));
  const person = new THREE.CapsuleGeometry(0.21, 0.3, 2, 7);
  const head = new THREE.SphereGeometry(0.14, 8, 6);
  const skins = ["#8a6048", "#6d4634", "#a5795c", "#553628"].map((c) => new THREE.Color(c));
  const crowds = [];
  const dummy = new THREE.Object3D();
  function stand(x, z, turn, width, rows) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = turn;
    scene.add(g);
    for (let r = 0; r < rows; r++) {
      add(new THREE.BoxGeometry(width, 0.75 * (r + 1) + 1.2, 0.95), concrete, 0, (0.75 * (r + 1) + 1.2) / 2, -r * 0.95, g);
    }
    const perRow = Math.floor(width / 0.62);
    [0, 1, 2].forEach((phase) => {
      const spots = [];
      for (let r = 0; r < rows; r++) {
        for (let i = 0; i < perRow; i++) {
          const seed = (i * 73 + r * 151 + Math.round(Math.abs(x))) % 97;
          if ((i + r) % 3 === phase && seed > 9) spots.push([r, i, seed]);
        }
      }
      const people = new THREE.InstancedMesh(person, new THREE.MeshLambertMaterial(), spots.length);
      spots.forEach(([r, i, seed], n) => {
        dummy.position.set((i + 0.5) * 0.62 - width / 2, 0.75 * (r + 1) + 1.55, -r * 0.95);
        dummy.scale.setScalar(0.85 + (seed % 9) * 0.03);
        dummy.updateMatrix();
        people.setMatrixAt(n, dummy.matrix);
        people.setColorAt(n, crowdColors[seed % crowdColors.length]);
      });
      const heads = new THREE.InstancedMesh(head, new THREE.MeshLambertMaterial(), spots.length);
      spots.forEach(([r, i, seed], n) => {
        dummy.position.set((i + 0.5) * 0.62 - width / 2, 0.75 * (r + 1) + 1.98, -r * 0.95);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        heads.setMatrixAt(n, dummy.matrix);
        heads.setColorAt(n, skins[seed % skins.length]);
      });
      people.frustumCulled = false;
      heads.frustumCulled = false;
      people.add(heads);
      g.add(people);
      crowds.push({ people, phase: phase * 2.1 });
    });
  }
  stand(0, -9, 0, 64, 11);
  stand(-31, 8, Math.PI / 2, 38, 12);
  stand(31, 8, -Math.PI / 2, 38, 12);

  const slogan = paint(2048, 96, (ctx, w, h) => {
    ctx.fillStyle = RED;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#160a14";
    ctx.font = `800 66px ${fontFamily}`;
    ctx.textBaseline = "middle";
    ["Talha Sami", "Full stack", "Automation", "Mobile"].forEach((s, i) => ctx.fillText(s, 60 + i * 512, h * 0.54));
  });
  slogan.wrapS = THREE.RepeatWrapping;
  slogan.repeat.x = 2;
  add(new THREE.PlaneGeometry(56, 1.31), new THREE.MeshBasicMaterial({ map: slogan }), 0, 0.68, -6.6);

  const glow = paint(256, 256, (ctx) => {
    const r = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    r.addColorStop(0, "rgba(255,255,255,.95)");
    r.addColorStop(0.22, "rgba(214,226,255,.45)");
    r.addColorStop(1, "rgba(160,190,255,0)");
    ctx.fillStyle = r;
    ctx.fillRect(0, 0, 256, 256);
  });
  const lamp = new THREE.MeshBasicMaterial({ color: "#ffffff", fog: false });
  [[-22, -21], [20, -21], [-7, -22], [7, -22]].forEach(([x, z]) => {
    add(new THREE.CylinderGeometry(0.2, 0.3, 13, 10), concrete, x, 6.5, z);
    for (let i = 0; i < 8; i++) add(new THREE.CircleGeometry(0.42, 18), lamp, x - 1.65 + (i % 4) * 1.1, 12.3 + Math.floor(i / 4) * 1.1, z + 0.3);
    const s = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: glow, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, opacity: 0.8 })
    );
    s.scale.set(13, 9, 1);
    s.position.set(x, 12.8, z + 1);
    scene.add(s);
  });

  /* ---------- confetti ---------- */
  const COUNT = 220;
  const confetti = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(0.17, 0.1),
    new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }),
    COUNT
  );
  const bits = Array.from({ length: COUNT }, (_, i) => {
    confetti.setColorAt(i, partyColors[i % 3]);
    return { p: new THREE.Vector3(), v: new THREE.Vector3(), r: Math.random() * 6 };
  });
  confetti.visible = false;
  confetti.frustumCulled = false;
  scene.add(confetti);

  /* ---------- play ---------- */
  let shot = null;
  let focus = null;
  let near = 0;
  const look = new THREE.Vector3(0, 2.1, 0);
  const eye = new THREE.Vector3();
  const aim = new THREE.Vector3();
  let hover = null;
  let excitement = 0;
  let clock = 0;
  let last = 0;
  let running = false;
  let slow = 0;
  let px = 0;
  let py = 0;
  let dx = 0;
  let dy = 0;
  let ripple = null;
  const from = new THREE.Vector3();
  const end = new THREE.Vector3();
  const control = new THREE.Vector3();
  const FLIGHT = 0.72;

  function burst(at) {
    bits.forEach((b) => {
      b.p.copy(at);
      b.v.set((Math.random() - 0.5) * 9, 3 + Math.random() * 6, Math.random() * 7);
    });
    confetti.visible = true;
  }

  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(quality);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Fit the goal: full width on phones, the right-hand side on wide screens.
    const wide = w >= 900;
    const across = wide ? 20.5 : 12;
    camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(across / camera.aspect / 2 / 17.5));
    if (wide) camera.setViewOffset(w, h, -w * 0.18, -h * 0.01, w, h);
    else camera.setViewOffset(w, h, 0, h * 0.01, w, h);
    camera.updateProjectionMatrix();
  }

  function frame(now) {
    const elapsed = (now - last) / 1000 || 0.016;
    const dt = Math.min(0.05, elapsed);
    last = now;
    clock += dt;
    // Drop resolution on devices that cannot hold about 40 frames a second.
    slow = elapsed > 0.025 && elapsed < 0.5 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 45 && quality > 0.8) {
      quality = Math.max(0.8, quality * 0.8);
      slow = 0;
      resize();
    }

    let dive = 0;
    let runup = 0;
    if (shot) {
      shot.t += dt;
      runup = ease(shot.t / 0.28);
      const k = clamp((shot.t - 0.28) / FLIGHT);
      if (k < 1) {
        const a = 1 - k;
        ball.position.set(0, 0, 0);
        ball.position.addScaledVector(from, a * a).addScaledVector(control, 2 * a * k).addScaledVector(end, k * k);
        ball.rotation.x -= dt * 17 * (k > 0 ? 1 : 0);
        ball.rotation.y += dt * 9 * (k > 0 ? 1 : 0);
      } else {
        if (!shot.hit) {
          shot.hit = true;
          const plate = plates[shot.index];
          plate.pulse = 1;
          plate.scored = true;
          plate.label.map = plate.hit;
          plate.frame.color.set(GOLD);
          ripple = { t: 0, x: end.x, y: end.y };
          excitement = 1;
          burst(end);
        }
        const f = shot.t - 0.28 - FLIGHT;
        // Rolls clear so it never hides the target the camera moves in on.
        ball.position.x = end.x + shot.side * Math.min(3, f * 2.4);
        ball.position.z = Math.min(2.4, end.z + f * 2.6);
        ball.position.y = Math.max(0.36, Math.abs(Math.cos(f * 4.2)) * end.y * Math.exp(-f * 1.9));
        ball.rotation.x += dt * 5;
        if (f > 0.55 && shot.done) {
          shot.done();
          shot.done = null;
        }
      }
      dive = ease((shot.t - 0.36) / 0.5) * shot.side;
    }

    const sway = shot ? 0 : Math.sin(clock * 1.3) * 1.5;
    keeper.position.x += ((shot ? shot.keeperX + dive * 2.3 : sway) - keeper.position.x) * (shot ? 1 : 1 - Math.exp(-dt * 5));
    body.rotation.z = -dive * 1.25;
    body.position.y = shot ? Math.sin(Math.abs(dive) * Math.PI) * 0.75 + Math.abs(dive) * 0.22 : Math.abs(Math.sin(clock * 5)) * 0.05;
    limbs.forEach(({ arm, leg, s }) => {
      const ready = s * (0.95 + Math.sin(clock * 5) * 0.08);
      arm.rotation.z = ready + (s * 2.75 - ready) * Math.abs(dive);
      leg.rotation.z = s * (0.16 + Math.abs(dive) * 0.25);
    });

    plates.forEach((p, i) => {
      p.lift += ((hover === i && !shot ? 1 : 0) - p.lift) * (1 - Math.exp(-dt * 12));
      p.pulse = Math.max(0, p.pulse - dt * 1.6);
      p.g.position.z = -0.35 + p.lift * 0.35 - Math.sin(p.pulse * Math.PI) * 0.8;
      p.g.rotation.x = -Math.sin(p.pulse * Math.PI * 3) * p.pulse * 0.25;
      if (!p.scored) p.frame.color.set(hover === i && !shot ? RED : CHALK);
    });

    if (ripple) {
      ripple.t += dt;
      const a = netGeometry.attributes.position;
      const force = Math.sin(ripple.t * 11) * Math.exp(-ripple.t * 2.6) * 1.1;
      for (let i = 0; i < a.count; i++) {
        const z = rest[i * 3 + 2];
        const d = (rest[i * 3] - ripple.x) ** 2 + (rest[i * 3 + 1] - ripple.y) ** 2;
        a.setZ(i, z - force * Math.exp(-d / 3.2) * (z / -DEPTH));
      }
      a.needsUpdate = true;
      if (ripple.t > 2.2) ripple = null;
    }

    excitement = Math.max(0, excitement - dt * 0.32);
    crowds.forEach((c) => (c.people.position.y = Math.abs(Math.sin(clock * (2 + excitement * 6) + c.phase)) * (0.05 + excitement * 0.55)));
    slogan.offset.x = clock * 0.02;

    if (confetti.visible) {
      let alive = false;
      bits.forEach((b, i) => {
        b.v.y -= dt * 7;
        b.v.multiplyScalar(1 - dt * 0.9);
        b.p.addScaledVector(b.v, dt);
        if (b.p.y > 0) alive = true;
        dummy.position.copy(b.p);
        dummy.rotation.set(b.r + clock * 7, b.r * 2 + clock * 5, 0);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        confetti.setMatrixAt(i, dummy.matrix);
      });
      dummy.rotation.set(0, 0, 0);
      confetti.instanceMatrix.needsUpdate = true;
      confetti.visible = alive;
    }

    dx += (px - dx) * (1 - Math.exp(-dt * 3));
    dy += (py - dy) * (1 - Math.exp(-dt * 3));
    const push = shot ? runup * 1.4 : 0;
    near += ((focus === null ? 0 : 1) - near) * (1 - Math.exp(-dt * (focus === null ? 9 : 4.5)));
    if (focus !== null) look.copy(plates[focus].g.position);
    eye.set(dx * 0.9, 2.9 - dy * 0.4, 17.5 - push);
    aim.set(look.x + dx * 0.25, look.y - dy * 0.12, 5.1);
    camera.position.lerpVectors(eye, aim, near);
    eye.set(0, 2.1, 0);
    camera.lookAt(eye.lerp(look, near));
    renderer.render(scene, camera);
  }

  const ray = new THREE.Raycaster();
  const point = new THREE.Vector2();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  return {
    ready: () => renderer.compileAsync(scene, camera),
    shoot(index) {
      if (shot && shot.done) return Promise.reject(new Error("busy"));
      from.copy(SPOT);
      plates[index].g.getWorldPosition(end);
      end.z = 0.1;
      const side = index % COLS < 2 ? -1 : 1;
      control.set(end.x * 0.5 - side * 1.6, end.y + 1.6, 5);
      ball.position.copy(SPOT);
      hover = null;
      // Pull back to the penalty spot first when the camera is up close.
      const wait = near > 0.1 ? -0.55 : 0;
      focus = null;
      if (!plates[index].sharp) {
        plates[index].sharp = true;
        loader.load(targets[index].cover, (t) => {
          t.colorSpace = THREE.SRGBColorSpace;
          t.anisotropy = 8;
          textures.push(t);
          plates[index].screen.map = t;
          plates[index].screen.needsUpdate = true;
        });
      }
      return new Promise((done) => {
        shot = { index, t: wait, side: -side, keeperX: keeper.position.x * 0.3, done };
      });
    },
    focus(index) {
      focus = index;
    },
    reset() {
      shot = null;
      focus = null;
      ball.position.copy(SPOT);
    },
    highlight(index) {
      hover = index;
    },
    targetAt(x, y) {
      const r = canvas.getBoundingClientRect();
      point.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(point, camera);
      const [found] = ray.intersectObjects(plates.map((p) => p.board));
      return found ? found.object.userData.index : null;
    },
    setPointer(x, y) {
      px = x;
      py = y;
    },
    setRunning(next) {
      if (next === running) return;
      running = next;
      last = performance.now();
      renderer.setAnimationLoop(next ? frame : null);
    },
    dispose() {
      renderer.setAnimationLoop(null);
      observer.disconnect();
      scene.traverse((o) => {
        o.geometry?.dispose();
        if (o.material) [].concat(o.material).forEach((m) => m.dispose());
      });
      textures.forEach((t) => t.dispose());
      renderer.dispose();
    },
  };
}
