// ---------- Draw a dachshund wherever there's a [data-doxie] ----------

const template = document.getElementById("doxie-template");
document.querySelectorAll("[data-doxie]").forEach((slot) => {
  slot.appendChild(template.content.cloneNode(true));
});

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function setLength(slot, px) {
  const middle = slot.querySelector(".doxie-middle");
  if (middle) middle.style.setProperty("--length", `${Math.round(px)}px`);
}

// Room left for the stretchy middle once the head and tail are drawn.
function maxMiddle(slot) {
  const dog = slot.querySelector(".doxie");
  const rear = dog.querySelector(".doxie-rear").getBoundingClientRect().width;
  const front = dog.querySelector(".doxie-front").getBoundingClientRect().width;
  return Math.max(40, slot.clientWidth - rear - front - 8);
}

// ---------- Hero dog stretches as you scroll ----------

const heroSlot = document.querySelector("[data-stretch='scroll']");

function stretchHero() {
  const min = 40;
  const max = Math.min(maxMiddle(heroSlot), 900);
  const hero = document.querySelector(".hero");
  const runway = hero.offsetHeight - window.innerHeight;
  const progress = reduceMotion || runway <= 0 ? 0.35 : Math.min(Math.max(window.scrollY / runway, 0), 1);
  setLength(heroSlot, min + (max - min) * progress);
}

window.addEventListener("scroll", () => requestAnimationFrame(stretchHero), { passive: true });
window.addEventListener("resize", stretchHero);
stretchHero();

// ---------- Say hi ----------

const speech = document.querySelector("[data-speech]");
const barks = [
  "Woof!",
  "Did someone say walk?",
  "I was promised a snack.",
  "I am a very large dog. Inside.",
  "Belly rubs, please. Now.",
  "That squirrel knows what it did.",
  "Is that cheese?",
  "Arf! (Translation: I love you.)",
];
let lastBark = -1;

function bark() {
  let i;
  do { i = Math.floor(Math.random() * barks.length); } while (i === lastBark);
  lastBark = i;
  speech.textContent = barks[i];

  const dog = heroSlot.querySelector(".doxie");
  dog.classList.add("excited");
  clearTimeout(bark.timer);
  bark.timer = setTimeout(() => dog.classList.remove("excited"), 1500);
}

document.querySelector("[data-bark]").addEventListener("click", bark);
heroSlot.addEventListener("click", bark);

// ---------- Doxie-meter ----------

const meterSlot = document.querySelector(".meter-dog");
const meter = document.querySelector("[data-meter]");
const readout = document.querySelector("[data-readout]");

const verdicts = [
  [10, "Compact. Fits in a handbag (they will not consent to this)."],
  [30, "Classic doxie proportions. Chef's kiss."],
  [55, "Needs a slightly longer bed."],
  [80, "Front half has started the walk. Back half is still deciding."],
  [100, "Legally a limousine."],
];

function updateMeter() {
  const value = Number(meter.value);
  const max = maxMiddle(meterSlot);
  setLength(meterSlot, 40 + (max - 40) * (value / 100));

  const hotDogs = (1 + value * 0.04).toFixed(1);
  const verdict = verdicts.find(([limit]) => value <= limit)[1];
  readout.textContent = `${hotDogs} hot dogs long. ${verdict}`;
}

meter.addEventListener("input", updateMeter);
window.addEventListener("resize", updateMeter);
updateMeter();

// ---------- Fetch a fact ----------

const facts = [
  "\"Dachshund\" is German for \"badger dog\": Dachs (badger) + Hund (dog).",
  "In Germany they're often called Dackel or Teckel.",
  "The smooth coat is generally considered the original dachshund coat.",
  "Red is one of the most popular dachshund colors.",
  "Dachshunds have deep chests, which gave them plenty of lung power for working underground.",
  "Those big paddle-shaped front paws are built for digging.",
  "Waldi, a stripy dachshund, was the first official Olympic mascot (Munich, 1972).",
  "Dachshunds have a famously loud bark for their size, handy for being heard from inside a burrow.",
  "Miniature dachshunds weigh 11 pounds or less as adults.",
  "Because of their long backs, dachshunds are prone to disc problems, so ramps beat jumping.",
  "Picasso's dachshund, Lump, appears in several of his works.",
  "Dachshund races (\"wiener races\") are a popular, very silly, charity event in many towns.",
];
let factOrder = [];

function nextFact() {
  if (factOrder.length === 0) {
    factOrder = facts.map((_, i) => i).sort(() => Math.random() - 0.5);
  }
  document.querySelector("[data-fact]").textContent = facts[factOrder.pop()];
}

document.querySelector("[data-fetch]").addEventListener("click", nextFact);

// ---------- Quiz ----------

const questions = [
  {
    q: "What does \"Dachshund\" mean in German?",
    options: ["Sausage dog", "Badger dog", "Short dog", "Brave dog"],
    answer: 1,
    why: "Dachs = badger, Hund = dog.",
  },
  {
    q: "Which of these is NOT a dachshund coat type?",
    options: ["Smooth", "Wirehaired", "Curly", "Longhaired"],
    answer: 2,
    why: "Dachshunds come in smooth, wirehaired and longhaired coats.",
  },
  {
    q: "What's the usual top weight for a miniature dachshund?",
    options: ["5 lb", "11 lb", "20 lb", "32 lb"],
    answer: 1,
    why: "Miniatures are 11 lb and under as adults.",
  },
  {
    q: "Which Olympic Games had a dachshund mascot?",
    options: ["Munich 1972", "Los Angeles 1984", "Sydney 2000", "Paris 2024"],
    answer: 0,
    why: "Waldi the dachshund was the mascot of the 1972 Munich Games.",
  },
  {
    q: "What's the best way to protect a dachshund's back?",
    options: ["Lots of stairs", "Jumping practice", "Ramps and a healthy weight", "Longer naps"],
    answer: 2,
    why: "Ramps and staying trim reduce strain on that long spine. (Naps are good too.)",
  },
];

const quizBox = document.querySelector("[data-quiz]");
let current = 0;
let score = 0;

function showQuestion() {
  const { q, options } = questions[current];
  quizBox.innerHTML = `
    <p class="quiz-progress">Question ${current + 1} of ${questions.length}</p>
    <p class="quiz-question"></p>
    <div class="quiz-options"></div>
    <p class="quiz-feedback" aria-live="polite"></p>
  `;
  quizBox.querySelector(".quiz-question").textContent = q;
  const list = quizBox.querySelector(".quiz-options");
  options.forEach((text, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = text;
    btn.addEventListener("click", () => answer(i));
    list.appendChild(btn);
  });
}

function answer(choice) {
  const { answer: right, why } = questions[current];
  const buttons = quizBox.querySelectorAll(".quiz-options button");
  buttons.forEach((b, i) => {
    b.disabled = true;
    if (i === right) b.classList.add("right");
    else if (i === choice) b.classList.add("wrong");
  });
  if (choice === right) score++;

  quizBox.querySelector(".quiz-feedback").textContent =
    (choice === right ? "Good dog! " : "Not quite. ") + why;

  const next = document.createElement("button");
  next.type = "button";
  next.className = "quiz-next";
  next.textContent = current + 1 < questions.length ? "Next question" : "See my score";
  next.addEventListener("click", () => {
    current++;
    if (current < questions.length) showQuestion();
    else showScore();
  });
  quizBox.appendChild(next);
  next.focus();
}

function showScore() {
  const messages = [
    "Every expert was once a puppy.",
    "A promising pup.",
    "Solid sit-and-stay knowledge.",
    "Top dog material.",
    "Nearly a full-length doxie expert.",
    "Certified Long Dog Expert. 🏆",
  ];
  quizBox.innerHTML = `
    <p class="quiz-question">You scored ${score} out of ${questions.length}</p>
    <p>${messages[score]}</p>
  `;
  const again = document.createElement("button");
  again.type = "button";
  again.textContent = "Play again";
  again.addEventListener("click", () => {
    current = 0;
    score = 0;
    showQuestion();
  });
  quizBox.appendChild(again);
}

showQuestion();
