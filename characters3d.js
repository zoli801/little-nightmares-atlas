const characterCanvas = document.querySelector("#characterModelCanvas");
const characterStage = document.querySelector(".character-model-stage");
const characterStatus = document.querySelector("#characterModelStatus");
const characterTitle = document.querySelector("#characterModelTitle");
const characterText = document.querySelector("#characterModelText");
const characterImage = document.querySelector("#characterModelImage");
const characterDetails = document.querySelector("#characterModelDetails");
const characterControls = document.querySelector("#characterModelControls");

const characterModels = [
  {
    key: "low",
    title: "Low",
    accent: 0xd4f071,
    image: "assets/frames/frame_003.jpg",
    text: "Low собран как маленький проводник: маска-птица, лук, колчан и осторожная стойка на краю Spiral.",
    details: ["маска с клювом", "лук и тетива", "колчан", "плащ-перья"],
    build: buildLow,
  },
  {
    key: "alone",
    title: "Alone",
    accent: 0x8cbf7a,
    image: "assets/frames/frame_025.jpg",
    text: "Alone держится как инженер побега: зеленый костюм, очки, рыжие пучки и тяжелый ключ-инструмент.",
    details: ["защитные очки", "рыжие пучки", "гаечный ключ", "рабочий костюм"],
    build: buildAlone,
  },
  {
    key: "six",
    title: "Six",
    accent: 0xf0d35b,
    image: "assets/frames/frame_017.jpg",
    text: "Six показана как желтый сигнал памяти: дождевик, острый капюшон и маленький огонек в темноте.",
    details: ["желтый дождевик", "капюшон", "скрытое лицо", "маленький свет"],
    build: buildSix,
  },
  {
    key: "mono",
    title: "Mono",
    accent: 0x72a6d6,
    image: "assets/frames/frame_019.jpg",
    text: "Mono связан с экраном: бумажный пакет, длинное пальто и телевизионная рамка, которая тянет сцену в Pale City.",
    details: ["бумажный пакет", "синий сигнал", "телевизор", "длинное пальто"],
    build: buildMono,
  },
  {
    key: "monster-baby",
    title: "Monster Baby",
    accent: 0xe4ba61,
    image: "assets/frames/frame_005.jpg",
    text: "Monster Baby намеренно огромная: кукольная голова, стеклянный взгляд и руины, превращенные в песочницу.",
    details: ["гигантская голова", "стеклянные глаза", "руины", "масштаб-угроза"],
    build: buildMonsterBaby,
  },
  {
    key: "supervisor",
    title: "The Supervisor",
    accent: 0x9c72d0,
    image: "assets/frames/frame_009.jpg",
    text: "Supervisor сидит выше остальных: вытянутая фигура, стол, мониторы и свет фабричного контроля.",
    details: ["длинная шея", "рабочий стол", "мониторы", "надзор"],
    build: buildSupervisor,
  },
  {
    key: "patients",
    title: "Пациенты и Доктор",
    accent: 0xbfd3da,
    image: "assets/frames/frame_010.jpg",
    text: "Больничная модель собрана как диорама: каталка, лампа, завернутые пациенты и нависшая фигура доктора.",
    details: ["каталка", "операционный свет", "бинты", "холодные двери"],
    build: buildPatients,
  },
  {
    key: "bullies",
    title: "Bullies и школа",
    accent: 0xc96f3d,
    image: "assets/frames/frame_023.jpg",
    text: "Школьный мир держится на маленькой жестокости: фарфоровые головы, парты, трещины и стая силуэтов.",
    details: ["фарфор", "школьные парты", "трещины", "стая"],
    build: buildBullies,
  },
  {
    key: "residents",
    title: "Residents",
    accent: 0xb88657,
    image: "assets/frames/frame_014.jpg",
    text: "Residents объединены в давящую массу: руки, маски, столы и взрослые силуэты, которые заполняют коридор.",
    details: ["масса взрослых", "длинные руки", "столы", "коридор-ловушка"],
    build: buildResidents,
  },
  {
    key: "dark-double",
    title: "Темный двойник",
    accent: 0x9c72d0,
    image: "assets/frames/frame_022.jpg",
    text: "Темный двойник стоит как отражение у выхода: фиолетовая тень, зеркальная рама и повторяющийся жест.",
    details: ["тень", "зеркало", "фиолетовый свет", "искаженный силуэт"],
    build: buildDarkDouble,
  },
  {
    key: "thin-man",
    title: "The Thin Man и сигнал",
    accent: 0x75d6ff,
    image: "assets/frames/frame_016.jpg",
    text: "Thin Man вытянут в экран: шляпа, тонкий костюм, холодный луч и телевизионная петля.",
    details: ["шляпа", "экранный луч", "тонкий силуэт", "петля сигнала"],
    build: buildThinMan,
  },
  {
    key: "visitors",
    title: "Дети-Visitors",
    accent: 0xd4f071,
    image: "assets/frames/frame_021.jpg",
    text: "Visitors собраны как маленький хор беглецов: несколько детей, клетка, проход и общий масштаб мира.",
    details: ["группа детей", "клетка", "проход", "маршрут побега"],
    build: buildVisitors,
  },
];

function startCharacterModels() {
  if (!characterCanvas || !characterStage) return;

  const THREE = window.THREE;
  if (!THREE) {
    characterStatus.textContent = "3D библиотека не найдена. Проверь vendor/three.min.js.";
    return;
  }

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050706, 0.035);

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 90);
  camera.position.set(0, 2.35, 6.4);
  camera.lookAt(0, 1.05, 0);

  const renderer = new THREE.WebGLRenderer({
    canvas: characterCanvas,
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
  });
  renderer.setClearColor(0x030404, 0);
  if ("outputEncoding" in renderer && THREE.sRGBEncoding) renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const root = new THREE.Group();
  const model = new THREE.Group();
  scene.add(root);
  root.add(model);

  buildCharacterLights(THREE, scene);
  buildCharacterSet(THREE, scene);

  let selectedKey = "low";
  let targetRotationX = 0.02;
  let targetRotationY = 0.24;
  let distance = 6.4;
  let isDragging = false;
  let lastPointer = { x: 0, y: 0 };
  let frameCount = 0;

  createCharacterControls(setCharacter);

  function resize() {
    const rect = characterStage.getBoundingClientRect();
    const width = Math.max(320, rect.width);
    const height = Math.max(420, rect.height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
  }

  function setCharacter(key) {
    const config = characterModels.find((item) => item.key === key) || characterModels[0];
    selectedKey = config.key;
    while (model.children.length) model.remove(model.children[0]);

    const mats = createCharacterMaterials(THREE, config.accent);
    buildPedestal(THREE, model, mats, config.accent);
    config.build(THREE, model, mats);

    characterTitle.textContent = config.title;
    characterText.textContent = config.text;
    characterImage.src = config.image;
    characterImage.alt = config.title;
    characterDetails.innerHTML = config.details.map((detail) => `<span class="character-detail-chip">${detail}</span>`).join("");
    characterCanvas.dataset.character = config.key;
    characterStatus.textContent = `3D модель активна: ${config.title}.`;

    document.querySelectorAll(".character-model-button").forEach((button) => {
      const isActive = button.dataset.characterModel === config.key;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  function animate() {
    frameCount += 1;
    targetRotationY += 0.0012;
    root.rotation.x += (targetRotationX - root.rotation.x) * 0.07;
    root.rotation.y += (targetRotationY - root.rotation.y) * 0.07;
    camera.position.z += (distance - camera.position.z) * 0.08;
    model.children.forEach((child) => {
      if (child.userData.float) child.position.y = child.userData.baseY + Math.sin(frameCount * child.userData.speed) * child.userData.float;
      if (child.userData.spin) child.rotation.y += child.userData.spin;
      if (child.userData.pulse) child.scale.setScalar(1 + Math.sin(frameCount * child.userData.speed) * child.userData.pulse);
    });

    try {
      renderer.render(scene, camera);
      if (frameCount === 1 || frameCount === 8 || frameCount % 120 === 0) {
        probeCharacterPixels(renderer, characterCanvas, frameCount);
      }
    } catch (error) {
      characterCanvas.dataset.rendered = "false";
      characterCanvas.dataset.renderError = error.message || "render error";
      characterStatus.textContent = `3D модель остановлена: ${error.message || "ошибка рендера"}`;
      return;
    }
    requestAnimationFrame(animate);
  }

  characterCanvas.addEventListener("pointerdown", (event) => {
    isDragging = true;
    lastPointer = { x: event.clientX, y: event.clientY };
    characterCanvas.setPointerCapture(event.pointerId);
  });

  characterCanvas.addEventListener("pointermove", (event) => {
    if (!isDragging) return;
    const dx = event.clientX - lastPointer.x;
    const dy = event.clientY - lastPointer.y;
    targetRotationY += dx * 0.01;
    targetRotationX = clampCharacter(targetRotationX + dy * 0.005, -0.58, 0.36);
    lastPointer = { x: event.clientX, y: event.clientY };
  });

  characterCanvas.addEventListener("pointerup", (event) => {
    isDragging = false;
    characterCanvas.releasePointerCapture(event.pointerId);
  });

  characterCanvas.addEventListener(
    "wheel",
    (event) => {
      event.preventDefault();
      distance = clampCharacter(distance + event.deltaY * 0.008, 4.6, 8.4);
    },
    { passive: false },
  );

  window.addEventListener("atlas:select-character", (event) => {
    if (event.detail?.key && event.detail.key !== selectedKey) {
      setCharacter(event.detail.key);
      targetRotationY += 0.5;
    }
  });

  window.addEventListener("resize", resize);
  resize();
  setCharacter("low");
  animate();
}

function createCharacterControls(setCharacter) {
  characterControls.innerHTML = "";
  characterModels.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "character-model-button";
    button.dataset.characterModel = item.key;
    button.textContent = item.title;
    button.addEventListener("click", () => setCharacter(item.key));
    characterControls.append(button);
  });
}

function createCharacterMaterials(THREE, accent) {
  return {
    accent: material(THREE, accent, { emissive: accent, emissiveIntensity: 0.2 }),
    accentGlow: material(THREE, accent, { emissive: accent, emissiveIntensity: 1.35, roughness: 0.38 }),
    cloth: material(THREE, 0x20251f, { roughness: 0.82 }),
    dark: material(THREE, 0x0a0c0c, { roughness: 0.74 }),
    black: material(THREE, 0x020303, { roughness: 0.65 }),
    paper: material(THREE, 0xa98b58, { roughness: 0.9 }),
    skin: material(THREE, 0xd8c5aa, { roughness: 0.72 }),
    porcelain: material(THREE, 0xdedbd1, { roughness: 0.54 }),
    rust: material(THREE, 0xc96f3d, { roughness: 0.78 }),
    green: material(THREE, 0x597d48, { roughness: 0.82 }),
    yellow: material(THREE, 0xf0d35b, { roughness: 0.76, emissive: 0x7c5d10, emissiveIntensity: 0.16 }),
    violet: material(THREE, 0x4d315f, { roughness: 0.7, emissive: 0x6c3fa0, emissiveIntensity: 0.25 }),
    blue: material(THREE, 0x426f96, { roughness: 0.62, emissive: 0x1c5f9c, emissiveIntensity: 0.24 }),
    metal: material(THREE, 0x8b9289, { roughness: 0.42, metalness: 0.42 }),
    glass: material(THREE, 0x78c3ff, { roughness: 0.18, metalness: 0.02, emissive: 0x2c78b6, emissiveIntensity: 0.62, transparent: true, opacity: 0.72 }),
  };
}

function buildCharacterLights(THREE, scene) {
  scene.add(new THREE.HemisphereLight(0xb9d8ff, 0x140c08, 1.5));

  const key = new THREE.DirectionalLight(0xf7f0df, 2.4);
  key.position.set(-4.5, 6.4, 5.2);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  scene.add(key);

  const green = new THREE.PointLight(0xd4f071, 2.1, 12);
  green.position.set(-2.8, 2.8, 2.6);
  scene.add(green);

  const violet = new THREE.PointLight(0x9c72d0, 1.8, 13);
  violet.position.set(3.2, 2.4, -2.4);
  scene.add(violet);
}

function buildCharacterSet(THREE, scene) {
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(4.4, 96),
    material(THREE, 0x0c100e, { roughness: 0.92, transparent: true, opacity: 0.68 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.05;
  floor.receiveShadow = true;
  scene.add(floor);

  const back = new THREE.Mesh(
    new THREE.PlaneGeometry(7.8, 4.8),
    new THREE.MeshBasicMaterial({ color: 0x060707, transparent: true, opacity: 0.38, side: THREE.DoubleSide }),
  );
  back.position.set(0, 2.2, -2.25);
  scene.add(back);
}

function buildPedestal(THREE, group, mats, accent) {
  addCylinder(THREE, group, 1.15, 1.35, 0.18, [0, 0.02, 0], mats.dark, [0, 0, 0], 64);
  const ring = addTorus(THREE, group, 1.22, 0.015, [0, 0.15, 0], mats.accentGlow, [Math.PI / 2, 0, 0]);
  ring.userData.spin = 0.006;
  const glow = new THREE.Mesh(
    new THREE.CircleGeometry(1.45, 64),
    new THREE.MeshBasicMaterial({ color: accent, transparent: true, opacity: 0.12, depthWrite: false }),
  );
  glow.rotation.x = -Math.PI / 2;
  glow.position.y = 0.125;
  group.add(glow);
}

function buildLow(THREE, group, mats) {
  addChildBody(THREE, group, mats.cloth, mats.dark, 1);
  addBox(THREE, group, [0, 1.32, -0.1], [0.56, 0.34, 0.22], mats.dark);
  addSphere(THREE, group, [0, 1.64, 0.02], 0.34, mats.dark, [1, 1.06, 0.9]);
  addCone(THREE, group, [0, 1.62, 0.42], 0.14, 0.48, mats.accent, [Math.PI / 2, 0, 0], 32);
  addBox(THREE, group, [-0.12, 1.68, 0.31], [0.08, 0.04, 0.035], mats.accentGlow);
  addBox(THREE, group, [0.12, 1.68, 0.31], [0.08, 0.04, 0.035], mats.accentGlow);
  addCone(THREE, group, [-0.28, 1.76, -0.03], 0.08, 0.3, mats.dark, [0.7, 0, 0.5], 16);
  addCone(THREE, group, [0.28, 1.76, -0.03], 0.08, 0.3, mats.dark, [0.7, 0, -0.5], 16);
  addBox(THREE, group, [0, 1.06, -0.27], [0.74, 0.72, 0.045], mats.dark, [-0.12, 0, 0]);
  addTorus(THREE, group, 0.28, 0.014, [-0.54, 1.06, 0.2], mats.accent, [0.16, 0.25, Math.PI / 2], 36, Math.PI * 1.25);
  addCylinder(THREE, group, 0.012, 0.012, 0.64, [-0.54, 1.06, 0.2], mats.paper, [0.16, 0.25, 0], 10);
  addCylinder(THREE, group, 0.04, 0.05, 0.5, [0.42, 1.08, -0.22], mats.paper, [0.8, 0.2, -0.35], 16);
  addCone(THREE, group, [0.52, 1.3, -0.32], 0.08, 0.18, mats.accent, [-0.8, 0, 0], 16);
}

function buildAlone(THREE, group, mats) {
  addChildBody(THREE, group, mats.green, mats.dark, 1.04);
  addSphere(THREE, group, [0, 1.62, 0], 0.32, mats.skin, [0.94, 1.05, 0.92]);
  addSphere(THREE, group, [-0.34, 1.66, -0.02], 0.15, mats.rust, [1.05, 0.9, 1.05]);
  addSphere(THREE, group, [0.34, 1.66, -0.02], 0.15, mats.rust, [1.05, 0.9, 1.05]);
  addCylinder(THREE, group, 0.045, 0.045, 0.42, [-0.3, 1.62, 0.03], mats.rust, [0, 0, 0.65], 16);
  addCylinder(THREE, group, 0.045, 0.045, 0.42, [0.3, 1.62, 0.03], mats.rust, [0, 0, -0.65], 16);
  addTorus(THREE, group, 0.105, 0.018, [-0.11, 1.66, 0.29], mats.glass, [Math.PI / 2, 0, 0], 28);
  addTorus(THREE, group, 0.105, 0.018, [0.11, 1.66, 0.29], mats.glass, [Math.PI / 2, 0, 0], 28);
  addBox(THREE, group, [0, 1.66, 0.29], [0.08, 0.025, 0.025], mats.metal);
  addCylinder(THREE, group, 0.035, 0.035, 0.74, [0.54, 0.88, 0.16], mats.metal, [0.25, 0, -0.42], 18);
  addTorus(THREE, group, 0.13, 0.025, [0.68, 1.2, 0.05], mats.metal, [0.7, 0, -0.42], 24, Math.PI * 1.4);
  addBox(THREE, group, [0.57, 1.12, 0.08], [0.12, 0.04, 0.09], mats.metal, [0, 0, -0.42]);
  addBox(THREE, group, [0, 1.15, -0.23], [0.5, 0.32, 0.08], mats.green);
}

function buildSix(THREE, group, mats) {
  addCylinder(THREE, group, 0.18, 0.2, 0.62, [-0.2, 0.5, 0], mats.dark, [0, 0, -0.02], 18);
  addCylinder(THREE, group, 0.18, 0.2, 0.62, [0.2, 0.5, 0], mats.dark, [0, 0, 0.02], 18);
  addCone(THREE, group, [0, 1.04, 0], 0.54, 1.25, mats.yellow, [0, 0, 0], 5);
  addSphere(THREE, group, [0, 1.59, 0.02], 0.29, mats.yellow, [1, 0.9, 0.96]);
  addCone(THREE, group, [0, 1.78, 0.1], 0.35, 0.58, mats.yellow, [-0.28, 0, 0], 5);
  addSphere(THREE, group, [0, 1.57, 0.22], 0.19, mats.black, [1, 0.72, 0.55]);
  addCylinder(THREE, group, 0.045, 0.045, 0.55, [-0.52, 1.02, 0.08], mats.yellow, [0.08, 0, -0.62], 16);
  const light = addSphere(THREE, group, [-0.72, 0.86, 0.22], 0.08, mats.accentGlow);
  light.userData.pulse = 0.12;
  light.userData.speed = 0.08;
}

function buildMono(THREE, group, mats) {
  addChildBody(THREE, group, mats.cloth, mats.dark, 1.06);
  addBox(THREE, group, [0, 1.62, 0], [0.58, 0.62, 0.48], mats.paper);
  addBox(THREE, group, [-0.16, 1.7, 0.255], [0.09, 0.05, 0.035], mats.dark);
  addBox(THREE, group, [0.16, 1.7, 0.255], [0.09, 0.05, 0.035], mats.dark);
  addBox(THREE, group, [0, 1.91, 0.02], [0.46, 0.035, 0.44], mats.dark);
  addBox(THREE, group, [-0.29, 1.58, 0.02], [0.025, 0.45, 0.45], mats.dark);
  addBox(THREE, group, [0.48, 1.05, 0.16], [0.54, 0.34, 0.08], mats.blue, [0, -0.22, 0]);
  addBox(THREE, group, [0.48, 1.05, 0.22], [0.38, 0.2, 0.045], mats.glass, [0, -0.22, 0]);
  addCylinder(THREE, group, 0.012, 0.012, 0.42, [0.48, 1.27, 0.13], mats.blue, [0, 0, Math.PI / 2], 8);
  addCylinder(THREE, group, 0.012, 0.012, 0.42, [0.48, 0.83, 0.13], mats.blue, [0, 0, Math.PI / 2], 8);
}

function buildMonsterBaby(THREE, group, mats) {
  addCylinder(THREE, group, 0.52, 0.72, 0.78, [0, 0.72, 0], mats.porcelain, [0, 0, 0], 42);
  addSphere(THREE, group, [0, 1.52, 0.04], 0.72, mats.porcelain, [1.05, 1.0, 0.92]);
  addSphere(THREE, group, [-0.22, 1.64, 0.61], 0.12, mats.glass);
  addSphere(THREE, group, [0.22, 1.64, 0.61], 0.12, mats.glass);
  addBox(THREE, group, [0, 1.32, 0.67], [0.36, 0.035, 0.035], mats.dark);
  addCylinder(THREE, group, 0.09, 0.09, 0.92, [-0.66, 0.8, 0.1], mats.porcelain, [0.2, 0, -0.35], 18);
  addCylinder(THREE, group, 0.09, 0.09, 0.92, [0.66, 0.8, 0.1], mats.porcelain, [0.2, 0, 0.35], 18);
  [-0.7, -0.3, 0.28, 0.68].forEach((x, index) => {
    addBox(THREE, group, [x, 0.24, -0.66 + index * 0.05], [0.25, 0.28 + index * 0.05, 0.25], index % 2 ? mats.accent : mats.rust);
  });
}

function buildSupervisor(THREE, group, mats) {
  addBox(THREE, group, [0, 0.72, 0.05], [0.74, 0.92, 0.42], mats.violet);
  addCylinder(THREE, group, 0.08, 0.1, 0.62, [0, 1.45, 0.02], mats.skin, [0.08, 0, 0], 18);
  addSphere(THREE, group, [0, 1.86, 0.04], 0.27, mats.skin, [0.82, 1.2, 0.75]);
  addBox(THREE, group, [0, 2.08, 0.02], [0.62, 0.16, 0.42], mats.dark);
  addBox(THREE, group, [0, 0.72, 0.6], [1.45, 0.16, 0.54], mats.paper);
  [-0.46, 0, 0.46].forEach((x) => {
    addBox(THREE, group, [x, 1.02, 0.85], [0.34, 0.26, 0.055], mats.glass);
    addCylinder(THREE, group, 0.014, 0.014, 0.3, [x, 0.83, 0.78], mats.metal, [0.4, 0, 0], 8);
  });
  addCylinder(THREE, group, 0.055, 0.055, 0.84, [-0.58, 1.08, 0.34], mats.skin, [0.55, 0, -0.52], 18);
  addCylinder(THREE, group, 0.055, 0.055, 0.84, [0.58, 1.08, 0.34], mats.skin, [0.55, 0, 0.52], 18);
}

function buildPatients(THREE, group, mats) {
  addBox(THREE, group, [0, 0.64, 0.06], [1.45, 0.16, 0.62], mats.metal);
  addCylinder(THREE, group, 0.045, 0.045, 0.54, [-0.58, 0.36, -0.18], mats.metal, [0, 0, 0], 12);
  addCylinder(THREE, group, 0.045, 0.045, 0.54, [0.58, 0.36, -0.18], mats.metal, [0, 0, 0], 12);
  addCylinder(THREE, group, 0.045, 0.045, 0.54, [-0.58, 0.36, 0.3], mats.metal, [0, 0, 0], 12);
  addCylinder(THREE, group, 0.045, 0.045, 0.54, [0.58, 0.36, 0.3], mats.metal, [0, 0, 0], 12);
  addCylinder(THREE, group, 0.22, 0.22, 0.98, [0, 0.84, 0.06], mats.porcelain, [0, 0, Math.PI / 2], 24);
  for (let i = -3; i <= 3; i += 1) {
    addTorus(THREE, group, 0.23, 0.01, [i * 0.13, 0.84, 0.06], mats.accent, [0, Math.PI / 2, 0], 18);
  }
  addSphere(THREE, group, [-0.62, 0.84, 0.06], 0.18, mats.porcelain, [0.86, 1, 1]);
  addCylinder(THREE, group, 0.03, 0.03, 1.2, [-0.92, 1.16, -0.34], mats.dark, [0, 0, -0.12], 12);
  const lamp = addCone(THREE, group, [-0.76, 1.9, 0.08], 0.3, 0.38, mats.accentGlow, [Math.PI, 0, 0], 32);
  lamp.userData.pulse = 0.08;
  lamp.userData.speed = 0.06;
}

function buildBullies(THREE, group, mats) {
  [-0.54, 0, 0.54].forEach((x, index) => {
    addCylinder(THREE, group, 0.19, 0.22, 0.58, [x, 0.66, 0], mats.cloth, [0, 0, 0], 16);
    addSphere(THREE, group, [x, 1.08, 0.04], 0.24, mats.porcelain, [0.9, 1.05, 0.92]);
    addBox(THREE, group, [x - 0.06, 1.13, 0.25], [0.06, 0.03, 0.035], mats.dark);
    addBox(THREE, group, [x + 0.08, 1.14, 0.25], [0.06, 0.03, 0.035], mats.dark);
    addCylinder(THREE, group, 0.012, 0.012, 0.38, [x + 0.03, 1.15, 0.27], mats.rust, [0.2, 0, 0.8 + index * 0.3], 8);
    addBox(THREE, group, [x, 0.52, 0.46], [0.52, 0.08, 0.34], mats.paper);
  });
  addCylinder(THREE, group, 0.035, 0.035, 1.3, [0, 1.02, -0.42], mats.rust, [0.65, 0, Math.PI / 2], 10);
}

function buildResidents(THREE, group, mats) {
  [-0.66, -0.22, 0.28, 0.68].forEach((x, index) => {
    const height = 0.95 + index * 0.18;
    addCylinder(THREE, group, 0.26, 0.36, height, [x, 0.54 + height * 0.24, -0.06 + index * 0.02], mats.cloth, [0, 0, (index - 1.5) * 0.08], 22);
    addSphere(THREE, group, [x, 1.23 + index * 0.14, 0.05], 0.24 + index * 0.02, mats.skin, [1, 0.9, 0.82]);
    addCylinder(THREE, group, 0.05, 0.06, 0.86, [x - 0.28, 0.92, 0.26], mats.skin, [0.65, 0, -0.38], 14);
    addCylinder(THREE, group, 0.05, 0.06, 0.86, [x + 0.28, 0.9, 0.26], mats.skin, [0.65, 0, 0.38], 14);
  });
  addBox(THREE, group, [0, 0.44, 0.62], [1.6, 0.14, 0.42], mats.paper);
}

function buildDarkDouble(THREE, group, mats) {
  addChildBody(THREE, group, mats.violet, mats.black, 1);
  addSphere(THREE, group, [0, 1.62, 0.02], 0.32, mats.black, [0.95, 1.05, 0.9]);
  addBox(THREE, group, [0, 1.12, -0.32], [0.72, 0.9, 0.035], mats.black, [-0.08, 0, 0]);
  addTorus(THREE, group, 0.74, 0.025, [0, 1.18, -0.46], mats.accentGlow, [0, 0, 0], 64);
  for (let i = 0; i < 6; i += 1) {
    const angle = (i / 6) * Math.PI * 2;
    addCylinder(
      THREE,
      group,
      0.018,
      0.03,
      1.1,
      [Math.cos(angle) * 0.4, 0.72 + (i % 2) * 0.12, Math.sin(angle) * 0.18 - 0.36],
      mats.violet,
      [0.8, angle, 0.4],
      10,
    );
  }
  const pulse = addSphere(THREE, group, [0, 1.48, 0.28], 0.08, mats.accentGlow);
  pulse.userData.pulse = 0.2;
  pulse.userData.speed = 0.075;
}

function buildThinMan(THREE, group, mats) {
  addCylinder(THREE, group, 0.18, 0.24, 1.32, [0, 0.92, 0], mats.dark, [0, 0, 0], 20);
  addCylinder(THREE, group, 0.07, 0.08, 0.72, [-0.17, 0.38, 0], mats.dark, [0, 0, 0.08], 14);
  addCylinder(THREE, group, 0.07, 0.08, 0.72, [0.17, 0.38, 0], mats.dark, [0, 0, -0.08], 14);
  addCylinder(THREE, group, 0.055, 0.055, 0.9, [-0.34, 1.04, 0.08], mats.dark, [0.36, 0, -0.23], 14);
  addCylinder(THREE, group, 0.055, 0.055, 0.9, [0.34, 1.04, 0.08], mats.dark, [0.36, 0, 0.23], 14);
  addSphere(THREE, group, [0, 1.75, 0.03], 0.22, mats.skin, [0.82, 1.18, 0.76]);
  addCylinder(THREE, group, 0.28, 0.28, 0.08, [0, 2.02, 0.03], mats.dark, [0, 0, 0], 40);
  addCylinder(THREE, group, 0.18, 0.16, 0.22, [0, 2.14, 0.03], mats.dark, [0, 0, 0], 40);
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.5, 3.2, 32),
    new THREE.MeshBasicMaterial({ color: 0x75d6ff, transparent: true, opacity: 0.18, depthWrite: false }),
  );
  beam.position.set(0, 1.28, -0.88);
  beam.rotation.x = Math.PI / 2;
  group.add(beam);
  beam.userData.pulse = 0.1;
  beam.userData.speed = 0.045;
}

function buildVisitors(THREE, group, mats) {
  const configs = [
    [-0.66, mats.dark, mats.accent, "low"],
    [-0.22, mats.green, mats.rust, "alone"],
    [0.22, mats.yellow, mats.yellow, "six"],
    [0.66, mats.cloth, mats.paper, "mono"],
  ];
  configs.forEach(([x, bodyMat, headMat, type]) => {
    addCylinder(THREE, group, 0.12, 0.16, 0.48, [x, 0.52, 0], bodyMat, [0, 0, 0], 14);
    if (type === "mono") {
      addBox(THREE, group, [x, 0.94, 0], [0.26, 0.28, 0.22], headMat);
    } else if (type === "six") {
      addCone(THREE, group, [x, 0.86, 0], 0.2, 0.44, headMat, [0, 0, 0], 5);
    } else {
      addSphere(THREE, group, [x, 0.9, 0], 0.16, headMat, [0.9, 1, 0.9]);
    }
    addCylinder(THREE, group, 0.035, 0.035, 0.42, [x - 0.11, 0.34, 0], mats.dark, [0, 0, 0.03], 10);
    addCylinder(THREE, group, 0.035, 0.035, 0.42, [x + 0.11, 0.34, 0], mats.dark, [0, 0, -0.03], 10);
  });
  addBox(THREE, group, [0, 0.88, -0.48], [1.72, 1.0, 0.055], mats.metal);
  [-0.72, -0.36, 0, 0.36, 0.72].forEach((x) => {
    addCylinder(THREE, group, 0.01, 0.01, 0.98, [x, 0.88, -0.44], mats.accent, [0, 0, 0], 8);
  });
}

function addChildBody(THREE, group, bodyMat, darkMat, scale) {
  addCylinder(THREE, group, 0.22 * scale, 0.29 * scale, 0.72 * scale, [0, 0.82 * scale, 0], bodyMat, [0, 0, 0], 20);
  addCylinder(THREE, group, 0.07 * scale, 0.08 * scale, 0.58 * scale, [-0.18 * scale, 0.38 * scale, 0], darkMat, [0, 0, 0.05], 14);
  addCylinder(THREE, group, 0.07 * scale, 0.08 * scale, 0.58 * scale, [0.18 * scale, 0.38 * scale, 0], darkMat, [0, 0, -0.05], 14);
  addCylinder(THREE, group, 0.055 * scale, 0.065 * scale, 0.62 * scale, [-0.32 * scale, 0.9 * scale, 0.05], bodyMat, [0.25, 0, -0.42], 14);
  addCylinder(THREE, group, 0.055 * scale, 0.065 * scale, 0.62 * scale, [0.32 * scale, 0.9 * scale, 0.05], bodyMat, [0.25, 0, 0.42], 14);
}

function material(THREE, color, options = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: options.roughness ?? 0.7,
    metalness: options.metalness ?? 0.08,
    emissive: options.emissive ?? 0x000000,
    emissiveIntensity: options.emissiveIntensity ?? 0,
    transparent: options.transparent ?? false,
    opacity: options.opacity ?? 1,
  });
}

function addBox(THREE, group, position, size, mat, rotation = [0, 0, 0]) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), mat);
  return addMesh(group, mesh, position, rotation);
}

function addSphere(THREE, group, position, radius, mat, scale = [1, 1, 1]) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 32, 22), mat);
  mesh.scale.set(...scale);
  return addMesh(group, mesh, position, [0, 0, 0]);
}

function addCylinder(THREE, group, radiusTop, radiusBottom, height, position, mat, rotation = [0, 0, 0], segments = 24) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radiusTop, radiusBottom, height, segments), mat);
  return addMesh(group, mesh, position, rotation);
}

function addCone(THREE, group, position, radius, height, mat, rotation = [0, 0, 0], segments = 24) {
  const mesh = new THREE.Mesh(new THREE.ConeGeometry(radius, height, segments), mat);
  return addMesh(group, mesh, position, rotation);
}

function addTorus(THREE, group, radius, tube, position, mat, rotation = [0, 0, 0], segments = 48, arc = Math.PI * 2) {
  const mesh = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 10, segments, arc), mat);
  return addMesh(group, mesh, position, rotation);
}

function addMesh(group, mesh, position, rotation) {
  mesh.position.set(...position);
  mesh.rotation.set(...rotation);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

function probeCharacterPixels(renderer, targetCanvas, frameCount) {
  const gl = renderer.getContext();
  const width = targetCanvas.width;
  const height = targetCanvas.height;
  if (!width || !height) return;
  const points = [
    [0.5, 0.5],
    [0.4, 0.36],
    [0.58, 0.44],
    [0.46, 0.7],
    [0.66, 0.62],
  ];
  const pixel = new Uint8Array(4);
  let sum = 0;
  points.forEach(([x, y]) => {
    gl.readPixels(Math.floor(width * x), Math.floor(height * y), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
    sum += pixel[0] + pixel[1] + pixel[2] + pixel[3];
  });
  targetCanvas.dataset.rendered = sum > 0 ? "true" : "false";
  targetCanvas.dataset.pixelSum = String(sum);
  targetCanvas.dataset.frameCount = String(frameCount);
}

function clampCharacter(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

startCharacterModels();
