const video = document.querySelector("#sourceVideo");
const youtubePlayer = document.querySelector("#youtubePlayer");

const characters = [
  {
    key: "low",
    name: "Low",
    group: "child",
    image: "assets/frames/frame_003.jpg",
    role: "Один из двух центральных детей Little Nightmares III.",
    description:
      "В клипе он считывается как тихий проводник через Spiral: маска, лук и настороженная пластика делают его похожим на ребенка, который уже видел выход, но не уверен, что сможет довести до него друга.",
    tags: ["Low", "лук", "Nowhere", "Spiral"],
  },
  {
    key: "alone",
    name: "Alone",
    group: "child",
    image: "assets/frames/frame_025.jpg",
    role: "Лучшая подруга Low, механик и второй центр клипа.",
    description:
      "Зеленый костюм, очки, рыжие пучки и ключ-инструмент сразу отделяют ее от мира кукол. Ее образ держит тему непослушания: чинить, ломать, открывать путь и не оставаться одной.",
    tags: ["Alone", "гаечный ключ", "кооперация", "выживание"],
  },
  {
    key: "six",
    name: "Six",
    group: "memory",
    image: "assets/frames/frame_017.jpg",
    role: "Девочка в желтом дождевике, главный символ первой игры.",
    description:
      "Появляется как яркая память и тревожный двойник свободы. В клипе ее желтый силуэт работает как маяк: каждый раз, когда мир давит детей в форму игрушек, Six напоминает о побеге из The Maw.",
    tags: ["Six", "желтый плащ", "The Maw", "память"],
  },
  {
    key: "mono",
    name: "Mono",
    group: "memory",
    image: "assets/frames/frame_019.jpg",
    role: "Мальчик с бумажным пакетом из Little Nightmares II.",
    description:
      "Его кадры связаны с водой, телевизорами, клетками и чужим взглядом. В атласе он отмечен как болезненная линия Pale City: связь, предательство, сигнал и превращение в часть башни.",
    tags: ["Mono", "Pale City", "телевизор", "Signal Tower"],
  },
  {
    key: "monster-baby",
    name: "Monster Baby",
    group: "resident",
    image: "assets/frames/frame_005.jpg",
    role: "Гигантская кукольная угроза Necropolis.",
    description:
      "Ее огромный масштаб превращает город в детскую площадку наоборот: дети становятся игрушками, руины - коробкой, а взгляд - оружием, от которого нужно прятаться.",
    tags: ["Necropolis", "гигант", "кукла", "погоня"],
  },
  {
    key: "supervisor",
    name: "The Supervisor",
    group: "resident",
    image: "assets/frames/frame_009.jpg",
    role: "Власть фабрики и наблюдающий взрослый силуэт.",
    description:
      "В клипе она сидит высоко и смотрит сверху, будто весь мир - рабочий цех. Это персонаж контроля: камеры, мебель, приказы, высота и длинная тень над детьми.",
    tags: ["Factory", "надзор", "власть", "камеры"],
  },
  {
    key: "patients",
    name: "Пациенты и Доктор",
    group: "resident",
    image: "assets/frames/frame_010.jpg",
    role: "Телесный кошмар больничных эпизодов.",
    description:
      "В этих кадрах тело становится материалом: руки, каталка, бледный свет, неподвижность. Клип использует их как образ мира, который лечит не боль, а самостоятельность.",
    tags: ["больница", "тело", "эксперимент", "страх"],
  },
  {
    key: "bullies",
    name: "Bullies и школьный мир",
    group: "resident",
    image: "assets/frames/frame_023.jpg",
    role: "Фарфоровая жестокость школы.",
    description:
      "Маленькие, резкие, похожие на разбитые игрушки. Они показывают, что детский страх в Little Nightmares не всегда приходит от гигантов: иногда он носит школьную форму.",
    tags: ["School", "фарфор", "стаи", "преследование"],
  },
  {
    key: "residents",
    name: "Residents",
    group: "resident",
    image: "assets/frames/frame_014.jpg",
    role: "Собирательный образ взрослых чудовищ мира.",
    description:
      "Клип не держит их в одном лице. Они появляются как руки, массы, мясо, гости, рабочие и надзиратели. Общая функция одна: заметить ребенка и вернуть его в систему.",
    tags: ["Residents", "погоня", "система", "масштаб"],
  },
  {
    key: "dark-double",
    name: "Темный двойник",
    group: "memory",
    image: "assets/frames/frame_022.jpg",
    role: "Искаженное отражение ребенка у выхода.",
    description:
      "Фиолетовые кадры с силуэтом и волосами сдвигают клип в область сна: это уже не просто монстр, а собственная тень, которая повторяет жесты героя и держит его на месте.",
    tags: ["Dark Six", "тень", "зеркало", "кошмар"],
  },
  {
    key: "thin-man",
    name: "The Thin Man и сигнал",
    group: "memory",
    image: "assets/frames/frame_016.jpg",
    role: "Далекая телевизионная угроза Pale City.",
    description:
      "Синий свет, вытянутый силуэт и экранная глубина связывают клип с темой передачи. Здесь кошмар не догоняет ногами: он тянет через изображение, звук и повторение.",
    tags: ["Thin Man", "Signal Tower", "экран", "петля"],
  },
  {
    key: "visitors",
    name: "Дети-Visitors",
    group: "child",
    image: "assets/frames/frame_021.jpg",
    role: "Общий хор маленьких беглецов.",
    description:
      "Клип постоянно возвращает к клеткам, проходам и маленьким фигурам на фоне огромного мира. Low, Alone, Six и Mono становятся частями одного правила: выжить можно только двигаясь.",
    tags: ["Visitors", "побег", "клетка", "дети"],
  },
];

const scenes = [
  {
    time: 0,
    code: "00:00",
    title: "Карусель как вход",
    place: "Carnevale / Nowhere",
    image: "assets/frames/frame_001.jpg",
    text:
      "Мир открывается как аттракцион с телами и теплым светом. Веселье сразу выглядит механикой переработки: карнавал здесь не праздник, а ловушка.",
  },
  {
    time: 16,
    code: "00:16",
    title: "Low и Alone на краю",
    place: "Spiral",
    image: "assets/frames/frame_003.jpg",
    text:
      "Два главных героя оказываются рядом: птицеподобная маска Low и зеленый костюм Alone задают дуэт - осторожность плюс инженерная дерзость.",
  },
  {
    time: 32,
    code: "00:32",
    title: "Взгляд Monster Baby",
    place: "Necropolis",
    image: "assets/frames/frame_005.jpg",
    text:
      "Огромная кукла нависает над руинами. Сцена строится на несоразмерности: детский рост почти исчезает рядом с игрушкой, которая стала богом города.",
  },
  {
    time: 56,
    code: "00:56",
    title: "Шкафы и фабричный живот",
    place: "Candy Factory",
    image: "assets/frames/frame_008.jpg",
    text:
      "Проходы становятся утробой фабрики: ящики, мягкие формы и теснота подчеркивают, что здесь детей не просто ловят, а сортируют.",
  },
  {
    time: 64,
    code: "01:04",
    title: "Надзор сверху",
    place: "Factory",
    image: "assets/frames/frame_009.jpg",
    text:
      "Supervisor появляется как чиновник кошмара. Ее высота, стол и жесткая поза переводят хор непослушания в конфликт с порядком.",
  },
  {
    time: 80,
    code: "01:20",
    title: "Окаменевший страх",
    place: "Necropolis / больничная память",
    image: "assets/frames/frame_011.jpg",
    text:
      "Кадр с руками и закрытым пространством связывает физическую опасность с внутренним оцепенением. Мир хочет не только поймать, но и остановить.",
  },
  {
    time: 96,
    code: "01:36",
    title: "Пианино в лесу",
    place: "Wilderness",
    image: "assets/frames/frame_013.jpg",
    text:
      "Тихий музыкальный предмет стоит среди разрушения. Это краткая передышка, но она не безопасная: музыка в Little Nightmares часто звучит как приманка.",
  },
  {
    time: 120,
    code: "02:00",
    title: "Сигнал и подвешенность",
    place: "Pale City",
    image: "assets/frames/frame_016.jpg",
    text:
      "Синий свет вытягивает фигуру из темноты. Эта часть клипа говорит языком Little Nightmares II: телевизор, башня и человек как тень передачи.",
  },
  {
    time: 136,
    code: "02:16",
    title: "Теперь не один",
    place: "Spiral",
    image: "assets/frames/frame_018.jpg",
    text:
      "Крупный жест Low и Alone разворачивает смысл клипа: бунт не одиночный. В мире, где все разобщает, прикосновение становится сопротивлением.",
  },
  {
    time: 168,
    code: "02:48",
    title: "Фиолетовая тень",
    place: "Зеркальный сон",
    image: "assets/frames/frame_022.jpg",
    text:
      "Цвет резко меняется, и сцена становится похожа на внутренний театр. Это зона двойников, где ребенок встречает не просто монстра, а свою испорченную форму.",
  },
  {
    time: 184,
    code: "03:04",
    title: "Арка выхода",
    place: "Nowhere",
    image: "assets/frames/frame_024.jpg",
    text:
      "Холодная синяя арка собирает карту в одну точку. Проход выглядит спасением, но в логике серии любой выход может оказаться следующим коридором.",
  },
  {
    time: 200,
    code: "03:20",
    title: "Финальное противостояние",
    place: "Spiral",
    image: "assets/frames/frame_026.jpg",
    text:
      "Low и Alone стоят против огромного силуэта. После всех отсылок клип возвращает центр детям: не монстр определяет сцену, а их отказ от покорности.",
  },
];

const places = {
  nowhere: {
    title: "Nowhere",
    image: "assets/frames/frame_017.jpg",
    description:
      "Общий слой мира Little Nightmares: не страна на карте, а пространство детских страхов, где комнаты, суда, города и фабрики соединяются логикой сна.",
    appears: "В клипе - через зеркала, телевизоры, внезапные переходы и повторяющийся мотив выхода.",
    danger: "Главная опасность - потерять себя и стать частью механизма.",
  },
  necropolis: {
    title: "Necropolis",
    image: "assets/frames/frame_005.jpg",
    description:
      "Песчаные руины Little Nightmares III, где Low и Alone прячутся от Monster Baby. В клипе это зона гигантского взгляда и окаменения.",
    appears: "Кадры с огромной куклой, зеленым светом, руинами и маленькими силуэтами детей.",
    danger: "Масштаб, открытое пространство и невозможность спорить с тем, кто размером с дом.",
  },
  factory: {
    title: "Candy Factory",
    image: "assets/frames/frame_008.jpg",
    description:
      "Фабричный участок Spiral: сладость тут выглядит липкой и телесной. Клип связывает его с ящиками, трубами, камерами и Supervisor.",
    appears: "Сцены со шкафами, рабочими поверхностями, надзором и ощущением конвейера.",
    danger: "Сортировка, переработка и превращение живого в продукт.",
  },
  carnevale: {
    title: "Carnevale",
    image: "assets/frames/frame_001.jpg",
    description:
      "Грязный парк развлечений и карнавальная сторона Spiral. В клипе он дает первые кадры: огни, движение, толпа и чужое веселье.",
    appears: "Карусель, лампочки, проходы аттракциона и ощущение шоу, которое нельзя остановить.",
    danger: "Праздник маскирует ловушку, а игра превращается в ритуал.",
  },
  institute: {
    title: "The Institute",
    image: "assets/frames/frame_010.jpg",
    description:
      "Больнично-институциональная линия Little Nightmares III и шире всей серии. В клипе она звучит через пациенты, каталку, двери и холодный свет.",
    appears: "Бледные тела, медицинская неподвижность, закрытые комнаты.",
    danger: "Взрослый порядок, который объясняет насилие заботой.",
  },
  maw: {
    title: "The Maw",
    image: "assets/frames/frame_012.jpg",
    description:
      "Великая утроба первой Little Nightmares, связанная с Six, голодом и взрослыми, которые пожирают все вокруг. В клипе это скорее память, чем основная сцена.",
    appears: "Six, длинные руки, столы, темные коридоры и мотив аппетита.",
    danger: "Голод, потребление и превращение ребенка в добычу.",
  },
  "pale-city": {
    title: "Pale City",
    image: "assets/frames/frame_019.jpg",
    description:
      "Мир Mono и телевизионного сигнала. В клипе его можно прочесть в синем свете, экранах, воде, клетке и удаленной фигуре Thin Man.",
    appears: "Телевизионные кадры, подвешенные силуэты, бумажный пакет Mono.",
    danger: "Сигнал, который превращает взгляд в цепь.",
  },
  nest: {
    title: "The Nest",
    image: "assets/frames/frame_021.jpg",
    description:
      "Особняк Very Little Nightmares и один из старых узлов желтого дождевика. В атласе он отмечает линию девочки в желтом и побегов через дом-ловушку.",
    appears: "Клетки, высокие окна, маленький силуэт на фоне недоступной архитектуры.",
    danger: "Красивый дом, который ведет себя как клетка.",
  },
  tower: {
    title: "Signal Tower",
    image: "assets/frames/frame_016.jpg",
    description:
      "Башня Little Nightmares II работает не как обычное здание, а как источник искажения. В клипе она присутствует через синий свет и экранную глубину.",
    appears: "Телевизионный холод, вытянутые фигуры, коридор в изображении.",
    danger: "Петля: чем дольше смотришь, тем труднее выйти.",
  },
};

const galleryFrames = Array.from({ length: 29 }, (_, index) => {
  const time = index * 8;
  return {
    image: `assets/frames/frame_${String(index + 1).padStart(3, "0")}.jpg`,
    label: `${String(Math.floor(time / 60)).padStart(2, "0")}:${String(time % 60).padStart(2, "0")}`,
  };
});

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function renderQuickJumps() {
  const container = document.querySelector("#quickJumps");
  scenes.slice(0, 12).forEach((scene) => {
    const button = createElement("button", "jump-button");
    button.type = "button";
    button.innerHTML = `<strong>${scene.code}</strong><span>${scene.title}</span>`;
    button.addEventListener("click", () => seekTo(scene.time));
    container.append(button);
  });
}

function renderCharacters(filter = "all") {
  const grid = document.querySelector("#characterGrid");
  grid.innerHTML = "";
  characters
    .filter((character) => filter === "all" || character.group === filter)
    .forEach((character) => {
      const card = createElement("article", "character-card");
      card.tabIndex = 0;
      card.dataset.character = character.key;
      const tags = character.tags.map((tag) => `<span class="tag">${tag}</span>`).join("");
      card.innerHTML = `
        <img src="${character.image}" alt="${character.name}" loading="lazy" />
        <div class="card-body">
          <p class="eyebrow">${character.role}</p>
          <h3>${character.name}</h3>
          <p>${character.description}</p>
          <div class="tag-row">${tags}</div>
        </div>
      `;
      card.addEventListener("click", () => selectCharacterModel(character.key));
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectCharacterModel(character.key);
        }
      });
      grid.append(card);
    });
}

function selectCharacterModel(key) {
  window.dispatchEvent(new CustomEvent("atlas:select-character", { detail: { key } }));
  document.querySelector("#characters")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderScenes() {
  const track = document.querySelector("#sceneTrack");
  scenes.forEach((scene) => {
    const card = createElement("button", "scene-card");
    card.type = "button";
    card.innerHTML = `
      <img src="${scene.image}" alt="${scene.title}" loading="lazy" />
      <span class="card-body">
        <span class="timecode">${scene.code} - ${scene.place}</span>
        <strong>${scene.title}</strong>
        <span>${scene.text}</span>
      </span>
    `;
    card.addEventListener("click", () => {
      seekTo(scene.time);
      openScene(scene);
    });
    track.append(card);
  });
}

function renderGallery() {
  const grid = document.querySelector("#galleryGrid");
  galleryFrames.forEach((frame, index) => {
    const item = createElement("button", "gallery-item");
    item.type = "button";
    item.innerHTML = `<img src="${frame.image}" alt="Кадр ${index + 1}" loading="lazy" /><span>${frame.label}</span>`;
    item.addEventListener("click", () => seekTo(index * 8));
    grid.append(item);
  });
}

function renderMap(placeKey = "nowhere") {
  const place = places[placeKey];
  const detail = document.querySelector("#mapDetail");
  detail.innerHTML = `
    <p class="eyebrow">Узел карты</p>
    <h3>${place.title}</h3>
    <p>${place.description}</p>
    <img src="${place.image}" alt="${place.title}" loading="lazy" />
    <div class="stat-list">
      <div><strong>Как видно в клипе</strong><span>${place.appears}</span></div>
      <div><strong>Что угрожает героям</strong><span>${place.danger}</span></div>
    </div>
  `;
  document.querySelectorAll(".map-node").forEach((node) => {
    node.classList.toggle("active", node.dataset.place === placeKey);
  });
}

function seekTo(seconds) {
  if (youtubePlayer) {
    const start = Math.max(0, Math.floor(seconds));
    youtubePlayer.src = `https://www.youtube-nocookie.com/embed/VW6YOXjDrmU?rel=0&start=${start}`;
  }
  if (!video) return;
  try {
    video.currentTime = seconds;
    video.pause();
  } catch {
    // GitHub Pages использует YouTube iframe, локальный mp4 может отсутствовать.
  }
}

function openScene(scene) {
  const dialog = document.querySelector("#sceneDialog");
  document.querySelector("#dialogImage").src = scene.image;
  document.querySelector("#dialogImage").alt = scene.title;
  document.querySelector("#dialogMeta").textContent = `${scene.code} - ${scene.place}`;
  document.querySelector("#dialogTitle").textContent = scene.title;
  document.querySelector("#dialogText").textContent = scene.text;
  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  }
}

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderCharacters(button.dataset.filter);
  });
});

document.querySelectorAll(".map-node").forEach((node) => {
  node.addEventListener("click", () => renderMap(node.dataset.place));
});

document.querySelector("#dialogClose").addEventListener("click", () => {
  document.querySelector("#sceneDialog").close();
});

renderQuickJumps();
renderCharacters();
renderScenes();
renderGallery();
renderMap();
