// ============================================
// ANIWIN Character Matching Test
// Visual Novel Flow + Four-choice Score Logic
// ============================================

const TRANSITION_MS = 520;
const QUESTION_ANIM_MS = 320;
const TYPE_SPEED = 28;

let favoriteCharacter = "";
let favoriteReason = "";

const questions = [
  {
    text: "새로운 그림을 시작할 때 나는...",
    options: [
      { text: "먼저 어떤 그림을 그릴지 천천히 구상한다.", character: "AIN" },
      { text: "일단 그리기 시작하면서 생각한다.", character: "WAY" },
      { text: "재미있는 설정이나 아이디어부터 떠올린다.", character: "IVO" },
      { text: "이번엔 지난번보다 더 잘 그리고 싶다.", character: "NEO" }
    ]
  },
  {
    text: "그림이 잘 안 풀릴 때 나는...",
    options: [
      { text: "계속 그리면서 해결해본다.", character: "WAY" },
      { text: "다른 자료를 찾아보며 새로운 아이디어를 얻는다.", character: "IVO" },
      { text: "부족한 부분을 연습해서 다시 도전한다.", character: "NEO" },
      { text: "잠시 쉬면서 마음을 정리한다.", character: "AIN" }
    ]
  },
  {
    text: "친구와 함께 그림을 그린다면?",
    options: [
      { text: "서로 아이디어를 주고받는 시간이 가장 재밌다.", character: "IVO" },
      { text: "서로 응원하면서 함께 성장하고 싶다.", character: "NEO" },
      { text: "친구의 이야기를 먼저 들어준다.", character: "AIN" },
      { text: "같이 바로 그리기 시작한다.", character: "WAY" }
    ]
  },
  {
    text: "가장 끌리는 한마디는?",
    options: [
      { text: "분명 더 멋진 모습이 될 거야.", character: "NEO" },
      { text: "괜찮아, 천천히 해도 돼.", character: "AIN" },
      { text: "일단 해보자!", character: "WAY" },
      { text: "재밌는 방법이 하나 떠올랐어!", character: "IVO" }
    ]
  },
  {
    text: "가장 좋아하는 시간은?",
    options: [
      { text: "어제보다 성장했다고 느끼는 순간.", character: "NEO" },
      { text: "상상을 마음껏 펼치는 시간.", character: "IVO" },
      { text: "새로운 도전을 시작하는 순간.", character: "WAY" },
      { text: "조용히 그림에 집중하는 시간.", character: "AIN" }
    ]
  },
  {
    text: "만약 새로운 친구를 만난다면?",
    options: [
      { text: "같이 재미있는 걸 해보고 싶다.", character: "IVO" },
      { text: "먼저 다가가 말을 건다.", character: "WAY" },
      { text: "먼저 상대를 알아가고 싶다.", character: "AIN" },
      { text: "오래 함께할 친구가 되었으면 좋겠다.", character: "NEO" }
    ]
  },
  {
    text: "그림을 그리는 가장 큰 이유는?",
    options: [
      { text: "그리고 있는 과정 자체가 즐거워서.", character: "WAY" },
      { text: "내 마음을 표현할 수 있어서.", character: "AIN" },
      { text: "계속 성장하는 내가 보여서.", character: "NEO" },
      { text: "상상을 현실로 만들 수 있어서.", character: "IVO" }
    ]
  },
  {
    text: "애니윈 친구와 함께 떠난다면\n가장 먼저 하고 싶은 일은?",
    options: [
      { text: "조용히 서로의 이야기를 나눈다.", character: "AIN" },
      { text: "서로의 꿈을 응원하며 함께 성장한다.", character: "NEO" },
      { text: "재미있는 아이디어를 함께 만든다.", character: "IVO" },
      { text: "함께 새로운 곳으로 모험을 떠난다.", character: "WAY" }
    ]
  }
];

const characters = {
  AIN: {
    name: "AIN",
    description: "길이 보이지 않을 때\n방향을 함께 찾아주는 친구.",
    extra: "당신은 빠르게 달리기보다\n나에게 맞는 방향을 차분히 찾아가는 타입이에요.\n작은 고민도 성장의 실마리로 바꾸는 힘을 가지고 있어요.",
    initial: "A",
    image: "images/ain.png"
  },
  WAY: {
    name: "WAY",
    description: "멈추지 않고\n앞으로 나아가게 만드는\n의지를 가진 친구.",
    extra: "당신은 목표가 생기면\n쉽게 포기하지 않고 다시 시도하는 타입이에요.\n망설임보다 한 걸음 더 나아가는 용기가 빛나요.",
    initial: "W",
    image: "images/way.png"
  },
  IVO: {
    name: "IVO",
    description: "새로운 상상과\n아이디어를 떠올리게 하는 친구.",
    extra: "당신은 정해진 답보다\n나만의 방식과 새로운 이야기를 만드는 데 강한 타입이에요.\n창작하는 순간의 반짝임을 누구보다 잘 알아요.",
    initial: "I",
    image: "images/ivo.png"
  },
  NEO: {
    name: "NEO",
    description: "어제보다 더 나은 내일로\n성장하게 만드는 친구.",
    extra: "당신은 지금보다 더 잘하고 싶다는 마음이 큰 타입이에요.\n오늘의 작은 한 걸음이 내일의 큰 변화를 만든다고 믿어요.",
    initial: "N",
    image: "images/neo.png"
  }
};

const startScreen = document.getElementById("start-screen");
const introScreen = document.getElementById("intro-screen");
const quizScreen = document.getElementById("quiz-screen");
const preludeScreen = document.getElementById("prelude-screen");
const resultScreen = document.getElementById("result-screen");
const screens = [startScreen, introScreen, quizScreen, preludeScreen, resultScreen];

const startBtn = document.getElementById("start-btn");
const retryBtn = document.getElementById("retry-btn");
const introBox = document.getElementById("intro-box");
const introDialogue = document.getElementById("intro-dialogue");
const introInputWrap = document.getElementById("intro-input-wrap");
const introInput = document.getElementById("intro-input");
const introNextBtn = document.getElementById("intro-next-btn");
const preludeBox = document.getElementById("prelude-box");
const preludeDialogue = document.getElementById("prelude-dialogue");
const preludeNextBtn = document.getElementById("prelude-next-btn");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");
const questionCard = document.getElementById("question-card");
const questionText = document.getElementById("question-text");
const answerButtons = document.querySelectorAll("[data-choice]");
const resultCard = document.getElementById("result-card");
const resultName = document.getElementById("result-name");
const resultDescription = document.getElementById("result-description");
const resultExtra = document.getElementById("result-extra");
const resultCharacter = document.getElementById("result-character");
const resultCharacterImage = document.getElementById("result-character-image");
const resultCharacterFallback = document.getElementById("result-character-fallback");

let introStep = 0;
let preludeStep = 0;
let currentQuestionIndex = 0;
let scores = { AIN: 0, WAY: 0, IVO: 0, NEO: 0 };
let isTransitioning = false;
let typingTimer = null;

const introSteps = [
  {
    type: "dialogue",
    dialogue: "안녕.\n\n널 만나게 되어 정말 반가워.\n\n사실...\n오랫동안 기다리고 있었어.\n\n오늘은 너와 조금 친해지고 싶어.",
    buttonLabel: "응, 좋아"
  },
  {
    type: "input",
    dialogue: "괜찮다면\n먼저 하나만 물어봐도 될까?\n\n네가 가장 좋아하는 캐릭터는 누구야?",
    field: "favoriteCharacter",
    placeholder: "최애 캐릭터 이름을 입력해 주세요",
    buttonLabel: "다음"
  },
  {
    type: "input",
    dialogue: () => `<span class="highlight-name">${escapeHtml(getFavoriteDisplayName())}</span>...\n\n멋있다!\n\n그 캐릭터가 좋은 이유는 뭐야?`,
    field: "favoriteReason",
    placeholder: "좋아하는 이유를 입력해 주세요",
    buttonLabel: "다음"
  },
  {
    type: "dialogue",
    dialogue: () => `응.\n\n<span class="highlight-name">${escapeHtml(getFavoriteDisplayName())}</span>...\n\n기억할게.\n\n그리고 이제 조금 알 것 같아.\n\n너와 가장 잘 맞는 친구를 찾아볼까?`,
    buttonLabel: "테스트 시작하기"
  }
];

const preludeSteps = [
  {
    dialogue: "......\n\n이제 알 것 같아.",
    buttonLabel: "다음"
  },
  {
    dialogue: () => `나도...\n<span class="highlight-name">${escapeHtml(getFavoriteDisplayName())}</span>처럼,\n\n너에게\n오래 기억되는\n특별한 존재가 되고 싶어.`,
    buttonLabel: "다음"
  },
  {
    dialogue: "혹시...\n\n내가\n\n너에게도\n\n그런 특별한 존재가\n\n될 수 있을까?",
    buttonLabel: "다음"
  },
  {
    dialogue: "앞으로\n\n너와 함께하고 싶어.\n\n그러니까...",
    buttonLabel: "다음"
  },
  {
    dialogue: "내 이름은...",
    buttonLabel: "확인하기",
    flashToResult: true
  }
];

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getFavoriteDisplayName() {
  return favoriteCharacter.trim() || "너의 최애캐";
}

function showScreen(target) {
  const current = screens.find((screen) => screen.classList.contains("active"));
  if (current && current !== target) {
    current.classList.add("screen--leaving");
    current.classList.remove("active");
    setTimeout(() => current.classList.remove("screen--leaving"), TRANSITION_MS);
  }
  screens.forEach((screen) => {
    if (screen !== target) screen.classList.remove("active");
  });
  target.classList.add("active");
}

function animateBox(box) {
  box.classList.remove("vn-animate");
  void box.offsetWidth;
  box.classList.add("vn-animate");
}

function typeHtml(element, html, onComplete) {
  clearTimeout(typingTimer);
  element.innerHTML = "";

  const tokens = html.split(/(<[^>]+>)/g).filter(Boolean);
  let tokenIndex = 0;
  let charIndex = 0;
  let output = "";

  function tick() {
    if (tokenIndex >= tokens.length) {
      if (onComplete) onComplete();
      return;
    }

    const token = tokens[tokenIndex];
    if (token.startsWith("<") && token.endsWith(">")) {
      output += token;
      tokenIndex++;
      typingTimer = setTimeout(tick, 0);
      return;
    }

    output += token.charAt(charIndex);
    element.innerHTML = output;
    charIndex++;

    if (charIndex >= token.length) {
      tokenIndex++;
      charIndex = 0;
    }

    typingTimer = setTimeout(tick, TYPE_SPEED);
  }

  tick();
}

function setButtonEnabled(button, enabled) {
  button.disabled = !enabled;
  button.classList.toggle("is-disabled", !enabled);
}

function updateIntroButtonState() {
  const step = introSteps[introStep];
  if (!step || step.type !== "input") {
    setButtonEnabled(introNextBtn, true);
    return;
  }
  setButtonEnabled(introNextBtn, introInput.value.trim().length > 0);
}

function resetApp() {
  favoriteCharacter = "";
  favoriteReason = "";
  introStep = 0;
  preludeStep = 0;
  currentQuestionIndex = 0;
  scores = { AIN: 0, WAY: 0, IVO: 0, NEO: 0 };
  isTransitioning = false;
  introInput.value = "";
  setAnswerButtonsEnabled(true);
  setButtonEnabled(introNextBtn, true);
}

function goToIntro() {
  resetApp();
  showScreen(introScreen);
  setTimeout(renderIntroStep, TRANSITION_MS);
}

function getDialogue(step) {
  return typeof step.dialogue === "function" ? step.dialogue() : escapeHtml(step.dialogue);
}

function renderIntroStep() {
  const step = introSteps[introStep];
  introNextBtn.textContent = step.buttonLabel;
  introInputWrap.classList.toggle("hidden", step.type !== "input");
  setButtonEnabled(introNextBtn, step.type !== "input" ? true : false);

  if (step.type === "input") {
    introInput.value = step.field === "favoriteCharacter" ? favoriteCharacter : favoriteReason;
    introInput.placeholder = step.placeholder;
    setTimeout(() => introInput.focus(), 280);
  }

  animateBox(introBox);
  typeHtml(introDialogue, getDialogue(step), () => {
    if (step.type === "input") updateIntroButtonState();
  });
}

function handleIntroNext() {
  const step = introSteps[introStep];
  if (step.type === "input") {
    const value = introInput.value.trim();
    if (!value) return;
    if (step.field === "favoriteCharacter") favoriteCharacter = value;
    if (step.field === "favoriteReason") favoriteReason = value;
  }

  introStep++;
  if (introStep < introSteps.length) renderIntroStep();
  else startQuiz();
}

function setAnswerButtonsEnabled(enabled) {
  answerButtons.forEach((button) => { button.disabled = !enabled; });
}

function startQuiz() {
  currentQuestionIndex = 0;
  scores = { AIN: 0, WAY: 0, IVO: 0, NEO: 0 };
  isTransitioning = false;
  showScreen(quizScreen);
  showQuestion(false);
  setTimeout(animateQuestionCard, TRANSITION_MS);
}

function animateQuestionCard() {
  questionCard.classList.remove("is-entering", "is-exiting");
  void questionCard.offsetWidth;
  questionCard.classList.add("is-entering");
}

function showQuestion(animate = true) {
  const question = questions[currentQuestionIndex];
  const number = currentQuestionIndex + 1;
  progressText.textContent = `${String(number).padStart(2, "0")} / ${String(questions.length).padStart(2, "0")}`;
  progressFill.style.width = `${(number / questions.length) * 100}%`;
  questionText.textContent = question.text;

  answerButtons.forEach((button, index) => {
    const option = question.options[index];
    button.textContent = option ? option.text : "";
    button.setAttribute("aria-label", option ? option.text : "");
  });

  if (animate) animateQuestionCard();
}

function handleAnswer(choiceIndex) {
  if (isTransitioning) return;
  isTransitioning = true;
  setAnswerButtonsEnabled(false);

  const question = questions[currentQuestionIndex];
  const option = question.options[choiceIndex];

  if (option && scores[option.character] !== undefined) {
    scores[option.character] += 1;
  }

  currentQuestionIndex++;
  questionCard.classList.remove("is-entering");
  questionCard.classList.add("is-exiting");

  setTimeout(() => {
    if (currentQuestionIndex < questions.length) {
      showQuestion(true);
      questionCard.classList.remove("is-exiting");
      isTransitioning = false;
      setAnswerButtonsEnabled(true);
    } else {
      goToPrelude();
    }
  }, QUESTION_ANIM_MS);
}

function goToPrelude() {
  preludeStep = 0;
  isTransitioning = false;
  preludeScreen.classList.remove("flash-out");
  showScreen(preludeScreen);
  setTimeout(renderPreludeStep, TRANSITION_MS);
}

function renderPreludeStep() {
  const step = preludeSteps[preludeStep];
  preludeNextBtn.textContent = step.buttonLabel;
  setButtonEnabled(preludeNextBtn, false);
  animateBox(preludeBox);
  typeHtml(preludeDialogue, getDialogue(step), () => setButtonEnabled(preludeNextBtn, true));
}

function handlePreludeNext() {
  if (preludeNextBtn.disabled) return;

  const step = preludeSteps[preludeStep];

  // 마지막 대사 "내 이름은..." 이후에는 이름을 여기서 보여주지 않고,
  // 전체 화면이 하얗게 빛난 뒤 결과 화면에서만 캐릭터 이름을 공개한다.
  if (step && step.flashToResult) {
    setButtonEnabled(preludeNextBtn, false);
    preludeScreen.classList.add("flash-out");

    setTimeout(() => {
      showResult();
      preludeScreen.classList.remove("flash-out");
    }, 920);
    return;
  }

  preludeStep++;
  if (preludeStep < preludeSteps.length) renderPreludeStep();
  else showResult();
}

function getTopCharacter() {
  const max = Math.max(...Object.values(scores));
  const tied = Object.keys(scores).filter((key) => scores[key] === max);
  return tied[Math.floor(Math.random() * tied.length)];
}

function showResult() {
  const top = getTopCharacter();
  const result = characters[top];
  resultName.textContent = result.name;
  resultDescription.textContent = result.description;
  resultExtra.textContent = result.extra;

  // 결과 캐릭터 이미지: images/ain.png, way.png, ivo.png, neo.png
  // 이미지가 아직 없거나 불러오기에 실패하면 기존 이니셜 폴백을 표시한다.
  resultCharacterFallback.textContent = result.initial;
  resultCharacterFallback.hidden = false;
  resultCharacterImage.hidden = true;
  resultCharacterImage.alt = `${result.name} 캐릭터`;
  resultCharacterImage.onload = () => {
    resultCharacterImage.hidden = false;
    resultCharacterFallback.hidden = true;
    resultCharacter.classList.remove("is-revealed");
    void resultCharacter.offsetWidth;
    resultCharacter.classList.add("is-revealed");
  };
  resultCharacterImage.onerror = () => {
    resultCharacterImage.hidden = true;
    resultCharacterFallback.hidden = false;
    resultCharacter.classList.remove("is-revealed");
    void resultCharacter.offsetWidth;
    resultCharacter.classList.add("is-revealed");
  };
  resultCharacterImage.src = `${result.image}?v=${Date.now()}`;

  resultCard.classList.remove("is-replay");
  void resultCard.offsetWidth;
  resultCard.classList.add("is-replay");
  showScreen(resultScreen);
}

function goToStart() {
  clearTimeout(typingTimer);
  resetApp();
  showScreen(startScreen);
}

startBtn.addEventListener("click", goToIntro);
retryBtn.addEventListener("click", goToStart);
introNextBtn.addEventListener("click", handleIntroNext);
preludeNextBtn.addEventListener("click", handlePreludeNext);
introInput.addEventListener("input", updateIntroButtonState);
introInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !introNextBtn.disabled) handleIntroNext();
});
answerButtons.forEach((button) => button.addEventListener("click", () => handleAnswer(Number(button.dataset.choice))));
