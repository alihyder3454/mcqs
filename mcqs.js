
var mcqsQuestions = [
  { question: "JS is easy or not?", options: ["Yes", "No", "May be", "Kabhi bhi nahi"], answer: "b" },
  { question: "HTML is easy or not?", options: ["Yes", "No", "May be", "Kabhi bhi nahi"], answer: "a" },
  { question: "Result: 2 + '2'", options: ["4", "22", "2,2", "error"], answer: "b" },
  { question: "Result: 2 - '2'", options: ["4", "22", "2,2", "0"], answer: "d" },
  { question: "Full form of HTML?", options: ["Hyper Text Markup Language", "Text Markup", "Markup Language", "None"], answer: "a" },
  { question: "CSS full form?", options: ["Cascading Style Sheets", "Style Sheets", "Sheets Style", "None"], answer: "a" },
  { question: "Biggest heading tag?", options: ["<h1>", "<h6>", "<h3>", "None"], answer: "a" },
  { question: "Smallest heading tag?", options: ["<h6>", "<h5>", "<h1>", "None"], answer: "a" }
];

var index = 0;
var score = 0;
var userAnswers = [];

function loadQuestion() {
  document.getElementById("scoreText").textContent = "";

  let q = mcqsQuestions[index];
  document.getElementById("questionText").textContent = `Q${index + 1}: ${q.question}`;

  let optionsList = document.getElementById("optionsList");
  optionsList.innerHTML = "";

  ["a", "b", "c", "d"].forEach((opt, i) => {
    let li = document.createElement("li");
    li.className = "list-group-item list-group-item-action";
    li.textContent = opt + ") " + q.options[i];
    li.onclick = () => selectAnswer(opt);
    optionsList.appendChild(li);
  });

  updateProgress();
}

function selectAnswer(option) {
  userAnswers[index] = option;

  if (option === mcqsQuestions[index].answer) {
    score++;
  }

  nextQuestion();
}

function nextQuestion() {
  index++;
  if (index < mcqsQuestions.length) {
    loadQuestion();
  } else {
    showScore();
  }
}

function showScore() {
  document.getElementById("questionText").textContent = "Test Completed";
  document.getElementById("optionsList").innerHTML = "";
  document.getElementById("scoreText").textContent = `Your Score: ${score}/${mcqsQuestions.length}`;
  document.getElementById("nextBtn").style.display = "none";
  updateProgress(100);
}

function updateProgress() {
  let percentage = ((index) / mcqsQuestions.length) * 100;
  document.getElementById("progressBar").style.width = percentage + "%";
}

loadQuestion();
