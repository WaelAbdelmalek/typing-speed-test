const words = [
  "Hello",
  "Hey",
  "Good",
  "Bad",
  "Nice",
  "School",
  "Computer",
  "Pen",
  "Cycle",
  "Quote",
  "Paragraph",
  "Zoom",
  "Country",
  "Code",
  "Playing",
  "Football",
];

const lvls = {
  Easy: 4,
  Normal: 3,
  Hard: 2,
};

let defultLvlName = "Normal";
let defultlvlSeconds = lvls[defultLvlName];

const startBtn = document.querySelector(".start");
const lvlNameSpan = document.querySelector(".message .lvl");
const secondsSpan = document.querySelector(".message .seconds");
const theWord = document.querySelector(".the-word");
const upcomingWords = document.querySelector(".upcoming-words");
const input = document.querySelector(".input");
const timeLeftSpan = document.querySelector(".time span");
const scoreGot = document.querySelector(".score .got");
const scoreTotal = document.querySelector(".score .total");
const fininshMessage = document.querySelector(".finish");

const box = document.querySelector(".radioBox");
const radios = document.querySelectorAll('input[name="lvl"]');

let game = document.querySelector(".game");
game.style.display = "none";

let classicBtn = document.querySelector(".classic-mode .btnGame");
let testSpeedBtn = document.querySelector(".speed-test-mode .btnGame");
let modes = document.querySelector(".modes");

let easyWords = [];
let normalWords = [];
let hardWords = [];

let currentWords = [];
let currentWord = "";

let firstRound = true;
let isPlaying = false;

let timer = null;
let remainingTime = 0;
let inCorrect = 0;
let correct = 0;
let speedTestStartedAt = null;

let isSpeedMode = false;

classicBtn.addEventListener("click", () => {
  isSpeedMode = false;
  game.style.display = "block";
  modes.style.display = "none";
});
testSpeedBtn.addEventListener("click", () => {
  isSpeedMode = true;
  game.style.display = "block";
  modes.style.display = "none";
});

function splitWords() {
  easyWords = [];
  normalWords = [];
  hardWords = [];

  words.forEach((word) => {
    if (word.length < 4) {
      easyWords.push(word);
    } else if (word.length < 6) {
      normalWords.push(word);
    } else {
      hardWords.push(word);
    }
  });
}

function getSelectedWords() {
  if (defultLvlName === "Easy") return easyWords;
  if (defultLvlName === "Normal") return normalWords;

  return hardWords;
}

function updateLevelInfo() {
  defultlvlSeconds = lvls[defultLvlName];

  lvlNameSpan.textContent = defultLvlName;
  secondsSpan.textContent = defultlvlSeconds;
  timeLeftSpan.textContent = defultlvlSeconds;
  scoreTotal.textContent = getSelectedWords().length;
}

lvlNameSpan.addEventListener("click", () => {
  if (!isPlaying) {
    box.style.display = "block";
  }
});

radios.forEach((radio) => {
  radio.addEventListener("change", () => {
    if (isPlaying) return;

    defultLvlName = radio.value;

    updateLevelInfo();

    box.style.display = "none";
  });
});

startBtn.addEventListener("click", startGame);

function startGame() {
  if (isPlaying) return;

  isPlaying = true;

  startBtn.style.display = "none";
  box.style.display = "none";

  radios.forEach((radio) => {
    radio.disabled = true;
  });

  input.disabled = false;
  input.value = "";
  input.focus();

  currentWords = [...getSelectedWords()];

  firstRound = true;
  if (isSpeedMode) {
    speedTestStartedAt = Date.now();
  }

  generateWord();
}

function generateWord() {
  if (currentWords.length === 0) {
    if (isSpeedMode) {
      EndSpeedTest();
    } else {
      winGame();
    }

    return;
  }

  const randomIndex = Math.floor(Math.random() * currentWords.length);

  currentWord = currentWords.splice(randomIndex, 1)[0];

  theWord.textContent = currentWord;

  upcomingWords.textContent = "";

  currentWords.forEach((word) => {
    const div = document.createElement("div");

    div.textContent = word;

    upcomingWords.appendChild(div);
  });

  startplay();
}

function startplay() {
  clearInterval(timer);

  remainingTime = defultlvlSeconds;

  if (firstRound) {
    remainingTime += 3;
    firstRound = false;
  }

  timeLeftSpan.textContent = remainingTime;

  timer = setInterval(() => {
    remainingTime--;

    timeLeftSpan.textContent = remainingTime;
    if (remainingTime <= 0) {
      if (isSpeedMode) {
        inCorrectFun();
      } else {
        gameOver();
      }
    }
  }, 1000);
}

input.addEventListener("input", () => {
  if (!isPlaying) return;

  if (input.value.toLowerCase() === currentWord.toLowerCase()) {
    correctWord();
  }
});

function correctWord() {
  clearInterval(timer);

  scoreGot.textContent = Number(scoreGot.textContent) + 1;

  input.value = "";
  if (isSpeedMode) {
    correct += 1;
  }
  generateWord();
}

function inCorrectFun() {
  inCorrect += 1;
  clearInterval(timer);
  scoreGot.textContent = Number(scoreGot.textContent);
  input.value = "";
  generateWord();
}

function winGame() {
  endGame();

  const spanWin = document.createElement("span");

  spanWin.className = "good";
  spanWin.textContent = "You Win, Congratz 🎉";

  fininshMessage.appendChild(spanWin);
}

function EndSpeedTest() {
  endGame();

  const attempts = correct + inCorrect;
  const accuracy = attempts === 0 ? 0 : (correct / attempts) * 100;
  const elapsedMinutes = speedTestStartedAt
    ? (Date.now() - speedTestStartedAt) / 60000
    : 0;
  const wordsPerMinute = elapsedMinutes === 0 ? 0 : correct / elapsedMinutes;
  const endDiv = document.createElement("div");
  endDiv.className = "done";

  [
    ["scoreSpan", `Your Score is ${correct} from ${attempts} attempts`],
    ["currncySpan", `Your Accuracy is ${accuracy.toFixed(2)}%`],
    ["speedSpan", `Your Speed is ${wordsPerMinute.toFixed(2)} Words Per Minute`],
    ["wrongsSpan", `Your Wrongs is ${inCorrect}`],
  ].forEach(([className, text]) => {
    const line = document.createElement("span");
    line.className = className;
    line.textContent = text;
    endDiv.appendChild(line);
  });

  fininshMessage.appendChild(endDiv);
}

function gameOver() {
  endGame();

  const spanLose = document.createElement("span");

  spanLose.className = "bad";
  spanLose.textContent = "Game Over ❌";

  fininshMessage.appendChild(spanLose);
}

function endGame() {
  clearInterval(timer);
  isPlaying = false;

  input.disabled = true;

  radios.forEach((radio) => {
    radio.disabled = false;
  });
  const btnAgain = document.createElement("button");

  btnAgain.className = "btnAgain";
  btnAgain.textContent = "Again";

  btnAgain.addEventListener("click", resetGame);

  const homePage = document.createElement("button");

  homePage.className = "btnHomePage";
  homePage.textContent = "to Home Page";

  homePage.addEventListener("click", homeFun);

  fininshMessage.appendChild(btnAgain);
  fininshMessage.appendChild(homePage);
}
function homeFun() {
  isSpeedMode = false;
  game.style.display = "none";
  modes.style.display = "flex";
  resetGame();
}
function resetGame() {
  clearInterval(timer);
  restGameSpeed();
  timer = null;

  isPlaying = false;
  firstRound = true;

  currentWord = "";
  currentWords = [];

  input.value = "";
  input.disabled = true;

  scoreGot.textContent = "0";

  theWord.textContent = "";
  upcomingWords.textContent = "";
  fininshMessage.textContent = "";

  splitWords();

  updateLevelInfo();

  startBtn.style.display = "block";

  radios.forEach((radio) => {
    radio.disabled = false;
  });

  box.style.display = "none";
}

function restGameSpeed() {
  inCorrect = 0;
  correct = 0;
  speedTestStartedAt = null;
}

function AllGame() {
  radios.forEach((radio) => {
    radio.checked = radio.value === defultLvlName;
  });

  resetGame();
}

AllGame();
