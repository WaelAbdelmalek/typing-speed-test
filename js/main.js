const words = [
  "Hello",
  "Hey",
  "Good",
  "Bad",
  "Nice",
  "Schoole",
  "Computer",
  "Pen",
  "Cycle",
  "Qout",
  "Paragraph",
  "Zoom",
  "Countre",
  "Code",
  "Plying",
  "Football",
];

const lvls = {
  Easy: 4,
  Normal: 3,
  Hard: 2,
};

let defultLvlName = "Normal";
let defultlvlSeconds = lvls[defultLvlName];

let startBtn = document.querySelector(".start");
let lvlNameSpan = document.querySelector(".message .lvl");
let secondsSpan = document.querySelector(".message .seconds");
let theWord = document.querySelector(".the-word");
let upcomingWords = document.querySelector(".upcoming-words");
let input = document.querySelector(".input");
let timeLeftSpan = document.querySelector(".time span");
let scoreGot = document.querySelector(".score .got");
let scoreTotal = document.querySelector(".score .total");
let fininshMessage = document.querySelector(".finish");

let box = document.querySelector(".radioBox");
let radios = document.querySelectorAll(`input[name="lvl"]`);

let easyWords = [];
let normalWords = [];
let hardWords = [];

lvlNameSpan.innerHTML = defultLvlName;
secondsSpan.innerHTML = defultlvlSeconds;
timeLeftSpan.innerHTML = defultlvlSeconds;

/* =============================
   تقسيم الكلمات حسب المستوى
============================= */

for (let i = 0; i < words.length; i++) {
  if (words[i].length < 4) {
    easyWords.push(words[i]);
  } else if (words[i].length < 6) {
    normalWords.push(words[i]);
  } else {
    hardWords.push(words[i]);
  }
}

scoreTotal.innerHTML = normalWords.length;

/* =============================
   اختيار المستوى
============================= */

lvlNameSpan.onclick = () => {
  box.style.display = "block";
};

radios.forEach((ele) => {
  ele.addEventListener("change", () => {
    defultLvlName = ele.value;
    defultlvlSeconds = lvls[defultLvlName];

    lvlNameSpan.innerHTML = defultLvlName;
    secondsSpan.innerHTML = defultlvlSeconds;
    timeLeftSpan.innerHTML = defultlvlSeconds;

    box.style.display = "none";

    if (defultLvlName === "Easy") {
      scoreTotal.innerHTML = easyWords.length;
    } else if (defultLvlName === "Normal") {
      scoreTotal.innerHTML = normalWords.length;
    } else {
      scoreTotal.innerHTML = hardWords.length;
    }
  });
});

/* =============================
   منع paste
============================= */

input.onpaste = () => false;

/* =============================
   زر البداية
============================= */

startBtn.onclick = function () {
  this.remove();
  input.focus();

  if (defultLvlName === "Easy") genEasyWords();
  else if (defultLvlName === "Normal") genNormalWords();
  else genHardWords();
};

/* =============================
   توليد الكلمات
============================= */

function genEasyWords() {
  generateWord(easyWords);
}

function genNormalWords() {
  generateWord(normalWords);
}

function genHardWords() {
  generateWord(hardWords);
}
let firstRound = true;

function generateWord(arr) {
  let randomWord = arr[Math.floor(Math.random() * arr.length)];
  let index = arr.indexOf(randomWord);

  arr.splice(index, 1);

  theWord.innerHTML = randomWord;
  upcomingWords.innerHTML = "";

  arr.forEach((word) => {
    let div = document.createElement("div");
    div.textContent = word;
    upcomingWords.appendChild(div);
  });

  startplay();
  firstRound = false;
}

/* =============================
   تشغيل الجولة
============================= */

function startplay() {
  if (firstRound) {
    timeLeftSpan.innerHTML = defultlvlSeconds + 3;
  } else {
    timeLeftSpan.innerHTML = defultlvlSeconds;
  }
  let start = setInterval(() => {
    timeLeftSpan.innerHTML--;

    if (timeLeftSpan.innerHTML === "0") {
      clearInterval(start);

      if (theWord.innerHTML.toLowerCase() === input.value.toLowerCase()) {
        input.value = "";
        scoreGot.innerHTML++;

        if (defultLvlName === "Easy") nextLevel(easyWords, genEasyWords);
        else if (defultLvlName === "Normal")
          nextLevel(normalWords, genNormalWords);
        else nextLevel(hardWords, genHardWords);
      } else {
        gameOver();
      }
    }
  }, 1000);
}

/* =============================
   الانتقال للكلمة التالية
============================= */

function nextLevel(arr, generator) {
  if (arr.length > 0) {
    generator();
  } else {
    let spanwin = document.createElement("span");
    spanwin.className = "good";
    spanwin.textContent = "You Win, Congratz 🎉";
    fininshMessage.appendChild(spanwin);
    upcomingWords.remove();
  }
}

/* =============================
   خسارة اللعبة
============================= */

function gameOver() {
  let spanlose = document.createElement("span");
  spanlose.className = "bad";
  spanlose.textContent = "Game Over ❌";
  fininshMessage.appendChild(spanlose);
}
