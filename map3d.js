const canvas = document.querySelector("#worldModelCanvas");
const stage = document.querySelector("#modelStage");
const statusEl = document.querySelector("#modelStatus");
const titleEl = document.querySelector("#modelPlaceTitle");
const textEl = document.querySelector("#modelPlaceText");
const imageEl = document.querySelector("#modelPlaceImage");
const detailsEl = document.querySelector("#modelPlaceDetails");
const resetButton = document.querySelector("#resetModel");
const spinButton = document.querySelector("#toggleSpin");
const placeButtons = [...document.querySelectorAll("[data-model-place]")];

const modelPlaces = [
  {
    key: "nowhere",
    title: "Nowhere",
    color: 0xd4f071,
    image: "assets/frames/frame_017.jpg",
    position: [0, 0.65, 0],
    text: "Центр модели: пространство детских страхов, где зеркала, экраны и комнаты складываются в один сон.",
    details: ["зеркальный портал", "центральная Spiral", "маршрут между снами", "пульсирующий выход"],
    type: "spiral",
  },
  {
    key: "necropolis",
    title: "Necropolis",
    color: 0xe4ba61,
    image: "assets/frames/frame_005.jpg",
    position: [-6.4, -0.05, -1.9],
    text: "Песчаные руины и гигантская Monster Baby. Здесь карта становится площадкой, а дети - почти игрушками.",
    details: ["песчаные руины", "сломанные колонны", "глаз Monster Baby", "укрытия от взгляда"],
    type: "ruins",
  },
  {
    key: "factory",
    title: "Candy Factory",
    color: 0x8cbf7a,
    image: "assets/frames/frame_008.jpg",
    position: [6.1, 0.05, -1.7],
    text: "Фабрика, камеры, ящики и Supervisor: сладкое пространство, которое на самом деле сортирует и перерабатывает.",
    details: ["конвейер", "трубы", "камеры надзора", "шкафы и ящики"],
    type: "factory",
  },
  {
    key: "carnevale",
    title: "Carnevale",
    color: 0xc96f3d,
    image: "assets/frames/frame_001.jpg",
    position: [5.8, -0.05, 4.3],
    text: "Грязный праздник на краю сна: огни, карусель и ощущение шоу, которое уже стало ловушкой.",
    details: ["колесо аттракциона", "лампочки", "сцена-шатер", "толпа в темноте"],
    type: "carnevale",
  },
  {
    key: "institute",
    title: "The Institute",
    color: 0x72a6d6,
    image: "assets/frames/frame_010.jpg",
    position: [-5.8, -0.02, 4.1],
    text: "Холодный медицинский узел: пациенты, двери, каталка и взрослый порядок, который зовет себя заботой.",
    details: ["каталка", "операционный свет", "палаты", "неподвижные пациенты"],
    type: "institute",
  },
  {
    key: "maw",
    title: "The Maw",
    color: 0x9c72d0,
    image: "assets/frames/frame_012.jpg",
    position: [-1.7, 0.2, -6.4],
    text: "Память первой игры: голод, столы, длинные руки и Six как сигнал побега из огромной утробы.",
    details: ["громадный корпус", "столы", "гостевой зал", "голодная утроба"],
    type: "maw",
  },
  {
    key: "pale-city",
    title: "Pale City",
    color: 0x6aaee8,
    image: "assets/frames/frame_019.jpg",
    position: [2.5, 0.1, -6.2],
    text: "Телевизионная линия Mono: синий свет, бумажный пакет, клетка и сигнал, который превращает взгляд в цепь.",
    details: ["телевышки", "окна-экраны", "клетка Mono", "синий сигнал"],
    type: "city",
  },
  {
    key: "tower",
    title: "Signal Tower",
    color: 0x75d6ff,
    image: "assets/frames/frame_016.jpg",
    position: [0.4, 0.35, 6.7],
    text: "Далекий источник искажения. Башня стоит напротив Maw, чтобы показать петлю экрана и памяти.",
    details: ["узкий шпиль", "световой луч", "телевизионная петля", "коридор в экран"],
    type: "tower",
  },
];

let selectedKey = "nowhere";

function startModel() {
  if (!canvas || !stage) return;

  const THREE = window.THREE;
  if (!THREE) {
    stage.classList.add("model-fallback");
    statusEl.textContent = "3D библиотека не найдена. Проверь файл vendor/three.min.js.";
    return;
  }

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050706, 0.035);

  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 120);
  camera.position.set(0, 6.2, 14);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
  });
  renderer.setClearColor(0x040505, 1);
  if ("outputEncoding" in renderer && THREE.sRGBEncoding) renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const root = new THREE.Group();
  root.rotation.x = -0.24;
  scene.add(root);

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const clickable = [];
  const placeGroups = new Map();
  const billboards = [];

  let targetRotationX = -0.24;
  let targetRotationY = 0.3;
  let cameraDistance = 14;
  let autoSpin = true;
  let isDragging = false;
  let dragMoved = false;
  let lastPointer = { x: 0, y: 0 };
  let frameCount = 0;

  buildLights(THREE, scene);
  buildGround(THREE, scene);
  buildSpiralCore(THREE, root);
  buildPlaces(THREE, root, clickable, placeGroups, billboards);
  buildRoutes(THREE, root);
  buildDust(THREE, root);

  function resize() {
    const rect = stage.getBoundingClientRect();
    const width = Math.max(320, rect.width);
    const height = Math.max(460, rect.height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
  }

  function animate() {
    frameCount += 1;
    if (autoSpin && !isDragging) targetRotationY += 0.0018;

    root.rotation.x += (targetRotationX - root.rotation.x) * 0.08;
    root.rotation.y += (targetRotationY - root.rotation.y) * 0.08;
    camera.position.z += (cameraDistance - camera.position.z) * 0.07;

    const pulse = 1 + Math.sin(frameCount * 0.04) * 0.06;
    placeGroups.forEach((group, key) => {
      const selected = key === selectedKey;
      const scale = selected ? 1.45 * pulse : 1;
      group.userData.beacon.scale.setScalar(scale);
      group.userData.beacon.material.emissiveIntensity = selected ? 1.65 : 0.65;
      group.userData.ring.rotation.z += selected ? 0.018 : 0.006;
      group.userData.halo.material.opacity = selected ? 0.42 + Math.sin(frameCount * 0.05) * 0.08 : 0.18;
    });

    billboards.forEach((item) => item.quaternion.copy(camera.quaternion));
    try {
      renderer.render(scene, camera);
      if (frameCount === 1 || frameCount === 8 || frameCount % 120 === 0) {
        probeCanvasPixels(renderer, canvas, frameCount);
      }
    } catch (error) {
      canvas.dataset.rendered = "false";
      canvas.dataset.renderError = error.message || "render error";
      statusEl.textContent = `3D сцена остановлена: ${error.message || "ошибка рендера"}`;
      return;
    }
    requestAnimationFrame(animate);
  }

  function setSelected(key, rotateToNode = true) {
    const place = modelPlaces.find((item) => item.key === key);
    if (!place) return;
    selectedKey = key;
    titleEl.textContent = place.title;
    textEl.textContent = place.text;
    imageEl.src = place.image;
    imageEl.alt = place.title;
    detailsEl.innerHTML = place.details.map((detail) => `<span class="model-detail-chip">${detail}</span>`).join("");
    placeButtons.forEach((button) => {
      button.classList.toggle("active", button.dataset.modelPlace === key);
    });

    if (rotateToNode && key !== "nowhere") {
      const [x, , z] = place.position;
      targetRotationY = Math.atan2(x, z) + Math.PI;
      targetRotationX = -0.18;
      cameraDistance = 10.5;
    }
    if (key === "nowhere") cameraDistance = 13.4;
    statusEl.textContent = `3D сцена активна: выбран узел ${place.title}.`;
  }

  canvas.addEventListener("pointerdown", (event) => {
    isDragging = true;
    dragMoved = false;
    lastPointer = { x: event.clientX, y: event.clientY };
    canvas.setPointerCapture(event.pointerId);
  });

  canvas.addEventListener("pointermove", (event) => {
    if (!isDragging) return;
    const dx = event.clientX - lastPointer.x;
    const dy = event.clientY - lastPointer.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) dragMoved = true;
    targetRotationY += dx * 0.008;
    targetRotationX = clamp(targetRotationX + dy * 0.004, -0.9, 0.2);
    lastPointer = { x: event.clientX, y: event.clientY };
  });

  canvas.addEventListener("pointerup", (event) => {
    isDragging = false;
    canvas.releasePointerCapture(event.pointerId);
    if (!dragMoved) {
      selectFromPointer(event, raycaster, pointer, camera, clickable, setSelected);
    }
  });

  canvas.addEventListener(
    "wheel",
    (event) => {
      event.preventDefault();
      cameraDistance = clamp(cameraDistance + event.deltaY * 0.01, 8, 19);
    },
    { passive: false },
  );

  placeButtons.forEach((button) => {
    button.addEventListener("click", () => setSelected(button.dataset.modelPlace));
  });

  resetButton.addEventListener("click", () => {
    targetRotationX = -0.24;
    targetRotationY = 0.3;
    cameraDistance = 14;
    setSelected("nowhere", false);
  });

  spinButton.addEventListener("click", () => {
    autoSpin = !autoSpin;
    spinButton.classList.toggle("active", autoSpin);
    spinButton.textContent = autoSpin ? "Автовращение" : "Вращение выкл.";
  });

  window.addEventListener("resize", resize);
  resize();
  setSelected("nowhere", false);
  animate();
}

function buildLights(THREE, scene) {
  scene.add(new THREE.HemisphereLight(0xc8f0ff, 0x21120c, 1.7));

  const key = new THREE.DirectionalLight(0xffe6b0, 2.5);
  key.position.set(-6, 10, 7);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  scene.add(key);

  const blue = new THREE.PointLight(0x78b8ff, 2.4, 22);
  blue.position.set(4, 4, -6);
  scene.add(blue);

  const acid = new THREE.PointLight(0xd4f071, 1.7, 18);
  acid.position.set(0, 3, 0);
  scene.add(acid);

  const rust = new THREE.PointLight(0xc96f3d, 1.45, 16);
  rust.position.set(-5, 2.5, 5);
  scene.add(rust);
}

function buildGround(THREE, scene) {
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(12.2, 128),
    new THREE.MeshStandardMaterial({
      color: 0x11150f,
      roughness: 0.9,
      metalness: 0.06,
      transparent: true,
      opacity: 0.72,
    }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -1.28;
  floor.receiveShadow = true;
  scene.add(floor);

  const outer = new THREE.Mesh(
    new THREE.RingGeometry(8.8, 9.05, 128),
    new THREE.MeshBasicMaterial({ color: 0xd4f071, transparent: true, opacity: 0.2, side: THREE.DoubleSide }),
  );
  outer.rotation.x = -Math.PI / 2;
  outer.position.y = -1.24;
  scene.add(outer);
}

function buildSpiralCore(THREE, root) {
  const core = new THREE.Group();
  core.position.y = 0.05;
  root.add(core);

  const orb = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.05, 3),
    new THREE.MeshStandardMaterial({
      color: 0x161c18,
      emissive: 0x4e7a46,
      emissiveIntensity: 1.2,
      roughness: 0.35,
      metalness: 0.22,
    }),
  );
  orb.castShadow = true;
  core.add(orb);

  for (let i = 0; i < 7; i += 1) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.25 + i * 0.31, 0.016, 10, 120),
      new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xd4f071 : 0x72a6d6,
        transparent: true,
        opacity: 0.48 - i * 0.04,
      }),
    );
    ring.rotation.x = Math.PI / 2 + i * 0.16;
    ring.rotation.y = i * 0.37;
    ring.position.y = i * 0.035;
    core.add(ring);
  }

  const mirror = new THREE.Mesh(
    new THREE.RingGeometry(0.92, 1.12, 64),
    new THREE.MeshBasicMaterial({ color: 0xf7f0df, transparent: true, opacity: 0.58, side: THREE.DoubleSide }),
  );
  mirror.position.set(0, 1.05, 0.05);
  mirror.rotation.y = Math.PI / 9;
  core.add(mirror);
}

function buildPlaces(THREE, root, clickable, placeGroups, billboards) {
  modelPlaces.forEach((place) => {
    const group = new THREE.Group();
    group.position.set(...place.position);
    group.userData.key = place.key;
    root.add(group);

    if (place.key !== "nowhere") {
      addIslandBase(THREE, group, place.color);
      addPlaceArchitecture(THREE, group, place.type, place.color);
      addScenePlaque(THREE, group, place, billboards);
    }

    const beacon = new THREE.Mesh(
      new THREE.SphereGeometry(place.key === "nowhere" ? 0.2 : 0.26, 28, 18),
      new THREE.MeshStandardMaterial({
        color: place.color,
        emissive: place.color,
        emissiveIntensity: 0.65,
        roughness: 0.25,
      }),
    );
    beacon.position.y = place.key === "nowhere" ? 1.55 : 1.36;
    beacon.userData.key = place.key;
    group.add(beacon);
    clickable.push(beacon);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(place.key === "nowhere" ? 1.34 : 0.86, 0.015, 8, 88),
      new THREE.MeshBasicMaterial({ color: place.color, transparent: true, opacity: 0.78 }),
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = place.key === "nowhere" ? 0.06 : 0.1;
    group.add(ring);

    const halo = new THREE.Mesh(
      new THREE.CircleGeometry(place.key === "nowhere" ? 1.55 : 1.05, 64),
      new THREE.MeshBasicMaterial({ color: place.color, transparent: true, opacity: 0.18, depthWrite: false }),
    );
    halo.rotation.x = -Math.PI / 2;
    halo.position.y = -0.02;
    group.add(halo);

    const label = createTextSprite(THREE, place.title, place.color);
    label.position.set(0, place.key === "nowhere" ? 2.05 : 1.95, 0);
    group.add(label);
    billboards.push(label);

    group.userData.beacon = beacon;
    group.userData.ring = ring;
    group.userData.halo = halo;
    placeGroups.set(place.key, group);
  });
}

function addIslandBase(THREE, group, color) {
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(1.18, 1.48, 0.42, 8),
    new THREE.MeshStandardMaterial({ color, roughness: 0.86, metalness: 0.12 }),
  );
  base.position.y = -0.33;
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  const underside = new THREE.Mesh(
    new THREE.ConeGeometry(1.36, 0.88, 8),
    new THREE.MeshStandardMaterial({ color: 0x11130f, roughness: 0.9, metalness: 0.04 }),
  );
  underside.position.y = -0.96;
  underside.rotation.y = 0.3;
  group.add(underside);
}

function addPlaceArchitecture(THREE, group, type, color) {
  const dark = new THREE.MeshStandardMaterial({ color: 0x20251f, roughness: 0.78, metalness: 0.14 });
  const mid = new THREE.MeshStandardMaterial({ color: 0x31362e, roughness: 0.75, metalness: 0.12 });
  const glow = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.32, roughness: 0.55 });

  if (type === "ruins") {
    addBox(THREE, group, [-0.58, 0.28, 0.12], [0.22, 1.0, 0.28], dark);
    addBox(THREE, group, [-0.2, 0.42, -0.12], [0.22, 1.34, 0.22], mid);
    addBox(THREE, group, [0.36, 0.2, 0.2], [0.22, 0.72, 0.22], dark);
    addSphere(THREE, group, [0.5, 0.96, -0.22], 0.22, glow);
    addBox(THREE, group, [0.18, 0.03, 0.55], [1.0, 0.08, 0.22], mid);
    addBox(THREE, group, [-0.62, 0.7, -0.34], [0.12, 0.38, 0.16], glow);
    addBox(THREE, group, [-0.4, 0.9, -0.34], [0.54, 0.08, 0.16], glow);
    addBox(THREE, group, [-0.18, 0.66, -0.34], [0.12, 0.46, 0.16], glow);
    addBox(THREE, group, [0.72, 0.05, 0.16], [0.16, 0.18, 0.16], dark);
    addBox(THREE, group, [-0.76, 0.02, 0.48], [0.22, 0.12, 0.18], mid);
  } else if (type === "factory") {
    addBox(THREE, group, [-0.48, 0.25, 0.06], [0.42, 0.9, 0.42], dark);
    addBox(THREE, group, [0.08, 0.42, 0.05], [0.48, 1.26, 0.44], mid);
    addBox(THREE, group, [0.56, 0.18, 0.04], [0.32, 0.6, 0.36], dark);
    addPipe(THREE, group, color, [-0.12, 0.75, 0.26], 0.42);
    addPipe(THREE, group, color, [0.42, 0.9, -0.18], 0.32);
    addBox(THREE, group, [0, 0.04, 0.56], [1.25, 0.08, 0.14], glow);
    [-0.42, -0.12, 0.2, 0.52].forEach((x, index) => {
      addBox(THREE, group, [x, 0.16, 0.58], [0.16, 0.12 + index * 0.02, 0.14], index % 2 ? glow : mid);
    });
    addBox(THREE, group, [-0.54, 0.98, -0.18], [0.12, 0.5, 0.12], glow);
    addBox(THREE, group, [0.54, 1.06, 0.2], [0.1, 0.42, 0.1], glow);
    addSphere(THREE, group, [0.78, 0.76, 0.32], 0.08, glow);
  } else if (type === "carnevale") {
    addFerrisWheel(THREE, group, color);
    addBox(THREE, group, [-0.52, 0.18, 0.12], [0.46, 0.36, 0.46], dark);
    addCone(THREE, group, [-0.52, 0.52, 0.12], 0.34, 0.46, glow);
    addBox(THREE, group, [0.5, 0.16, 0.18], [0.5, 0.3, 0.5], mid);
    addCone(THREE, group, [0.5, 0.48, 0.18], 0.38, 0.42, dark);
    [-0.7, -0.36, -0.02, 0.32, 0.66].forEach((x, index) => {
      addSphere(THREE, group, [x, 0.86 + Math.sin(index) * 0.05, 0.5], 0.045, glow);
    });
    addBox(THREE, group, [0.03, 0.32, 0.62], [1.48, 0.04, 0.04], glow);
    addBox(THREE, group, [-0.04, 0.05, -0.46], [0.86, 0.1, 0.18], dark);
  } else if (type === "institute") {
    addBox(THREE, group, [-0.34, 0.22, 0.12], [0.58, 0.62, 0.48], dark);
    addBox(THREE, group, [0.34, 0.16, -0.16], [0.64, 0.24, 0.78], glow);
    addBox(THREE, group, [0.34, 0.38, -0.16], [0.09, 0.24, 0.86], mid);
    addBox(THREE, group, [0.34, 0.66, -0.16], [0.54, 0.08, 0.54], mid);
    addSphere(THREE, group, [-0.06, 0.74, 0.44], 0.12, glow);
    [-0.58, -0.34, -0.1].forEach((x) => {
      addBox(THREE, group, [x, 0.36, 0.38], [0.1, 0.32, 0.04], glow);
    });
    addBox(THREE, group, [0.62, 0.06, 0.42], [0.46, 0.07, 0.16], mid);
    addSphere(THREE, group, [0.42, 0.19, 0.42], 0.09, glow);
  } else if (type === "maw") {
    addBox(THREE, group, [0, 0.48, 0], [1.22, 0.42, 0.52], dark);
    addBox(THREE, group, [0.18, 0.95, 0], [0.18, 1.06, 0.26], glow);
    addBox(THREE, group, [-0.36, 0.82, 0.03], [0.14, 0.78, 0.2], mid);
    addBox(THREE, group, [0.44, 0.18, 0.5], [0.64, 0.12, 0.22], mid);
    addSphere(THREE, group, [-0.5, 0.24, -0.36], 0.14, glow);
    [-0.5, -0.18, 0.14, 0.46].forEach((x) => {
      addBox(THREE, group, [x, 0.28, 0.62], [0.18, 0.12, 0.12], glow);
    });
    addBox(THREE, group, [-0.08, 0.12, 0.62], [1.16, 0.05, 0.04], glow);
    addCone(THREE, group, [-0.64, 0.42, 0.08], 0.09, 0.32, dark);
  } else if (type === "city") {
    [-0.55, -0.22, 0.14, 0.48].forEach((x, index) => {
      addBox(THREE, group, [x, 0.25 + index * 0.08, 0.08], [0.22, 0.62 + index * 0.18, 0.26], index % 2 ? glow : dark);
      addBox(THREE, group, [x, 0.48 + index * 0.1, 0.24], [0.14, 0.08, 0.035], glow);
    });
    addBox(THREE, group, [0.02, 0.08, 0.55], [0.44, 0.52, 0.2], mid);
    [-0.48, -0.12, 0.26, 0.58].forEach((x, index) => {
      addBox(THREE, group, [x, 0.82 + index * 0.08, -0.12], [0.18, 0.06, 0.035], glow);
      addBox(THREE, group, [x, 0.96 + index * 0.08, -0.12], [0.12, 0.06, 0.035], glow);
    });
    addBox(THREE, group, [-0.02, 0.62, 0.62], [0.32, 0.22, 0.04], glow);
  } else if (type === "tower") {
    addBox(THREE, group, [0, 0.78, 0], [0.38, 1.95, 0.38], dark);
    addBox(THREE, group, [0, 1.88, 0], [0.58, 0.2, 0.58], glow);
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.22, 3.8, 28),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.25, depthWrite: false }),
    );
    beam.position.y = 2.0;
    group.add(beam);
    [0.48, 0.68, 0.88].forEach((radius, index) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.01, 8, 48),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.36 - index * 0.08 }),
      );
      ring.position.y = 1.9 + index * 0.1;
      ring.rotation.x = Math.PI / 2;
      group.add(ring);
    });
    addBox(THREE, group, [0.42, 0.54, 0.36], [0.32, 0.22, 0.04], glow);
  }
}

function addScenePlaque(THREE, group, place, billboards) {
  const plaque = new THREE.Mesh(
    new THREE.PlaneGeometry(1.64, 0.92),
    new THREE.MeshBasicMaterial({ color: 0x050706, transparent: true, opacity: 0.82, side: THREE.DoubleSide }),
  );
  plaque.position.set(0, 1.2, -0.72);
  group.add(plaque);
  billboards.push(plaque);

  const glow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.78, 1.06),
    new THREE.MeshBasicMaterial({ color: place.color, transparent: true, opacity: 0.18, side: THREE.DoubleSide }),
  );
  glow.position.set(0, 1.2, -0.735);
  group.add(glow);
  billboards.push(glow);

  const marks = [
    [-0.46, 1.32, -0.7, 0.48, 0.05],
    [0.18, 1.2, -0.7, 0.68, 0.05],
    [-0.14, 1.08, -0.7, 0.92, 0.05],
  ];
  marks.forEach(([x, y, z, width, height]) => {
    const mark = new THREE.Mesh(
      new THREE.PlaneGeometry(width, height),
      new THREE.MeshBasicMaterial({ color: place.color, transparent: true, opacity: 0.72, side: THREE.DoubleSide }),
    );
    mark.position.set(x, y, z);
    group.add(mark);
    billboards.push(mark);
  });
}

function addBox(THREE, group, position, scale, material) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...scale), material);
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);
}

function addSphere(THREE, group, position, radius, material) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 24, 16), material);
  mesh.position.set(...position);
  mesh.castShadow = true;
  group.add(mesh);
}

function addCone(THREE, group, position, radius, height, material) {
  const mesh = new THREE.Mesh(new THREE.ConeGeometry(radius, height, 5), material);
  mesh.position.set(...position);
  mesh.castShadow = true;
  group.add(mesh);
}

function addPipe(THREE, group, color, position, radius) {
  const pipe = new THREE.Mesh(
    new THREE.TorusGeometry(radius, 0.045, 10, 42, Math.PI * 1.35),
    new THREE.MeshStandardMaterial({ color, roughness: 0.5, metalness: 0.35 }),
  );
  pipe.position.set(...position);
  pipe.rotation.x = Math.PI / 2;
  group.add(pipe);
}

function addFerrisWheel(THREE, group, color) {
  const wheel = new THREE.Mesh(
    new THREE.TorusGeometry(0.55, 0.018, 8, 56),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.88 }),
  );
  wheel.position.set(0.04, 0.72, -0.02);
  group.add(wheel);

  for (let i = 0; i < 10; i += 1) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.56, 0.018), new THREE.MeshBasicMaterial({ color }));
    spoke.position.copy(wheel.position);
    spoke.rotation.z = (i / 10) * Math.PI;
    group.add(spoke);
  }
}

function buildRoutes(THREE, root) {
  const center = new THREE.Vector3(0, 0.25, 0);
  modelPlaces
    .filter((place) => place.key !== "nowhere")
    .forEach((place, index) => {
      const end = new THREE.Vector3(...place.position);
      end.y += 0.12;
      const mid = center.clone().lerp(end, 0.5);
      mid.y += 1.1 + (index % 2) * 0.22;
      const curve = new THREE.CatmullRomCurve3([center, mid, end]);
      const route = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 50, 0.02, 8, false),
        new THREE.MeshBasicMaterial({ color: place.color, transparent: true, opacity: 0.56 }),
      );
      root.add(route);
    });
}

function buildDust(THREE, root) {
  const geometry = new THREE.BufferGeometry();
  const count = 560;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const radius = 2.3 + Math.random() * 9.3;
    const angle = Math.random() * Math.PI * 2;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = -0.45 + Math.random() * 3.8;
    positions[i * 3 + 2] = Math.sin(angle) * radius;
  }
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  root.add(
    new THREE.Points(
      geometry,
      new THREE.PointsMaterial({
        color: 0xf7f0df,
        size: 0.038,
        transparent: true,
        opacity: 0.46,
        depthWrite: false,
      }),
    ),
  );
}

function createTextSprite(THREE, text, color) {
  const labelCanvas = document.createElement("canvas");
  labelCanvas.width = 512;
  labelCanvas.height = 128;
  const context = labelCanvas.getContext("2d");
  context.fillStyle = "rgba(4, 5, 5, 0.76)";
  roundRect(context, 18, 28, 476, 72, 16);
  context.fill();
  context.strokeStyle = `#${color.toString(16).padStart(6, "0")}`;
  context.lineWidth = 4;
  roundRect(context, 18, 28, 476, 72, 16);
  context.stroke();
  context.fillStyle = "#f7f0df";
  context.font = "700 42px Inter, Arial, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(text, 256, 64, 440);

  const texture = new THREE.CanvasTexture(labelCanvas);
  if (THREE.sRGBEncoding) texture.encoding = THREE.sRGBEncoding;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false }));
  sprite.scale.set(2.1, 0.52, 1);
  return sprite;
}

function roundRect(context, x, y, width, height, radius) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.lineTo(x + width - radius, y);
  context.quadraticCurveTo(x + width, y, x + width, y + radius);
  context.lineTo(x + width, y + height - radius);
  context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  context.lineTo(x + radius, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - radius);
  context.lineTo(x, y + radius);
  context.quadraticCurveTo(x, y, x + radius, y);
  context.closePath();
}

function selectFromPointer(event, raycaster, pointer, camera, clickable, setSelected) {
  const rect = canvas.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(clickable, false);
  if (hits.length > 0) setSelected(hits[0].object.userData.key);
}

function probeCanvasPixels(renderer, targetCanvas, frameCount) {
  const gl = renderer.getContext();
  const width = targetCanvas.width;
  const height = targetCanvas.height;
  if (!width || !height) return;
  const samples = [
    [0.5, 0.5],
    [0.28, 0.38],
    [0.72, 0.4],
    [0.34, 0.68],
    [0.65, 0.72],
  ];
  const pixel = new Uint8Array(4);
  let sum = 0;
  samples.forEach(([x, y]) => {
    gl.readPixels(Math.floor(width * x), Math.floor(height * y), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
    sum += pixel[0] + pixel[1] + pixel[2] + pixel[3];
  });
  targetCanvas.dataset.rendered = sum > 0 ? "true" : "false";
  targetCanvas.dataset.pixelSum = String(sum);
  targetCanvas.dataset.frameCount = String(frameCount);
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

startModel();
