let questions = [
  {
    question: "Which language is used to structure a web page?",
    options: ["HTML", "CSS", "JavaScript", "Python"],
    answer: "HTML"
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["Java", "CSS", "C", "SQL"],
    answer: "CSS"
  },
  {
    question: "Which language is used to add interactivity?",
    options: ["HTML", "CSS", "JavaScript", "MongoDB"],
    answer: "JavaScript"
  }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = "";

function loadQuestion() {
  let q = questions[currentQuestion];
  document.getElementById("question").innerText = q.question;

  let optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach(function(option) {
    let btn = document.createElement("div");
    btn.className = "option";
    btn.innerText = option;
    btn.onclick = function() {
      selectedAnswer = option;
      btn.style.background = "#bfdbfe";
    };
    optionsDiv.appendChild(btn);
  });
}

function nextQuestion() {
  if (selectedAnswer === "") {
    alert("Please select an answer");
    return;
  }

  if (selectedAnswer === questions[currentQuestion].answer) {
    score++;
  }

  selectedAnswer = "";
  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    document.getElementById("scoreText").innerText =
      "Your Score: " + score + " / " + questions.length;
    document.getElementById("result").scrollIntoView();
  }
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  selectedAnswer = "";
  document.getElementById("scoreText").innerText = "Score will be shown here";
  loadQuestion();
  document.getElementById("take").scrollIntoView();
}

loadQuestion();