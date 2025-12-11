const questions = [
  { title: "URL چیست؟", answer: "نشانی" },
  { title: "سرور چیست؟", answer: "میزبان" },
  { title: "کلاینت چیست؟", answer: "کاربر" },
  { title: "فرانت‌اند چیست؟", answer: "ظاهر" },
  { title: "فریم‌ورک چیست؟", answer: "چارچوب" },
  { title: "لایبرری چیست؟", answer: "کتابخانه" },
  { title: "حلقه چیست؟", answer: "تکرار" },
  { title: "آرایه چیست؟", answer: "لیست" },
];

const questionNumbers = document.querySelector(".question-numbers");
const questionTitle = document.querySelector(".question");
const answerContainer = document.querySelector(".answer-container");
const continueBtn = document.querySelector(".continue");
const resultModale = document.querySelector(".result");
const backBtn = document.querySelector(".back");

let questionIndex = 0;
let score = 0;

const windowLoaded = () => {
  quiztionGnrator();
  questionNumberGnrator();
  continueBtn.removeAttribute("disabled");
  document.querySelector("#loader").remove();
};

const questionNumberGnrator = () => {
  questionNumbers.innerHTML = `سوال ${questionIndex + 1} از ${
    questions.length
  }`;
};

const quiztionGnrator = () => {
  if (questionIndex < questions.length) {
    const { title, answer } = questions[questionIndex];
    questionTitle.innerHTML = title;
    answerInputGnrator([...answer]);
    questionNumberGnrator();

    if (questionIndex + 1 === questions.length) {
      continueBtn.innerHTML = "نمایش نتیجه";
    }
  } else {
    showResultModale();
  }
};

const answerInputGnrator = (answerChars) => {
  answerContainer.innerHTML = "";
  answerChars.forEach((ـ, index) => {
    answerContainer.insertAdjacentHTML(
      "beforeend",
      `<input type="text" class="answer-input" data-index="${index}" maxlength="1">`
    );
  });

  document.querySelectorAll(".answer-input").forEach((input, index) => {
    if (index === 0) {
      input.focus();
    }
    input.addEventListener("input", nextInput);
    input.addEventListener("keyup", prevInput);
    input.addEventListener("keydown", continueAnswer);
  });
};

const nextInput = (event) => {
  const answerInputs = document.querySelectorAll(".answer-input");
  const { target } = event;
  const { index } = target.dataset;

  if (target.value.length === 1 && +index + 1 < answerInputs.length) {
    answerInputs[+index + 1].focus();
  }
};

const prevInput = (event) => {
  const answerInputs = document.querySelectorAll(".answer-input");
  const { target, key } = event;
  const { index } = target.dataset;

  if (key === "Backspace" && +index - 1 >= 0) {
    answerInputs[+index - 1].focus();
  }
};

const continueAnswer = (event) => {
  if (event.key === "Enter") continueResulte();
};

const showResultModale = () => {
  const userScore = document.querySelector(".user-score");
  const allScore = document.querySelector(".all-score");
  const answerInputs = document.querySelectorAll(".answer-input");

  userScore.innerHTML = score;
  allScore.innerHTML = questions.length;

  answerInputs.forEach((input) => input.setAttribute("disabled", true));
  resultModale.classList.remove("result--hidden");
};

const hideResultModale = () => {
  resultModale.classList.add("result--hidden");
};

const continueResulte = () => {
  let answer = "";
  const answerInputs = document.querySelectorAll(".answer-input");
  answerInputs.forEach((input) => {
    answer += input.value;
    input.value = "";
  });

  if (answer === questions[questionIndex]?.answer) {
    score++;
  }
  questionIndex++;
  quiztionGnrator();
};

window.addEventListener("load", windowLoaded);
continueBtn.addEventListener("click", continueResulte);
backBtn.addEventListener("click", hideResultModale);
