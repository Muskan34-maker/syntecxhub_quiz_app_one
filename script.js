const questions = [
  {
    q: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlinks Text Markup"],
    answer: 0
  },
  {
    q: "Which language is used for styling web pages?",
    options: ["HTML", "CSS", "Java"],
    answer: 1
  },
  {
    q: "Which is used for web interactivity?",
    options: ["CSS", "HTML", "JavaScript"],
    answer: 2
  },
  {
    q: "Which company developed JavaScript?",
    options: ["Microsoft", "Netscape", "Google"],
    answer: 1
  },
  {
    q: "Which hook is used for state in React?",
    options: ["useData", "useState", "useEffect"],
    answer: 1
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");

// sounds
const correctSound = new Audio("done.mp3");
const wrongSound = new Audio("no.mp3");
const finishSound = new Audio("tick.mp3");

loadQuestion();

function loadQuestion() {
  answered = false;
  nextBtn.innerText = "Next";
  resultEl.innerText = "";

  questionEl.innerText = questions[currentQuestion].q;
  optionsEl.innerHTML = "";

  questions[currentQuestion].options.forEach((option, index) => {
    const btn = document.createElement("div");
    btn.classList.add("option");
    btn.innerText = option;

    btn.onclick = () => checkAnswer(btn, index);
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(selected, index) {
  if (answered) return;
  answered = true;

  const correctIndex = questions[currentQuestion].answer;
  const options = document.querySelectorAll(".option");

  options.forEach((opt, i) => {
    if (i === correctIndex) opt.classList.add("correct");
    if (i === index && i !== correctIndex) opt.classList.add("wrong");
  });

  if (index === correctIndex) {
    score++;
    correctSound.play();
  } else {
    wrongSound.play();
  }

  nextBtn.innerText = "Next Question";
}

nextBtn.onclick = () => {
  if (!answered) return;

  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    finishSound.play();
    showResult();
  }
};

function showResult() {
  questionEl.innerText = "🎉 Quiz Completed!";
  optionsEl.innerHTML = "";
  nextBtn.innerText = "Restart Quiz";

  resultEl.innerText = `Your Score: ${score} / ${questions.length}`;

  nextBtn.onclick = () => {
    currentQuestion = 0;
    score = 0;
    loadQuestion();
  };
}
