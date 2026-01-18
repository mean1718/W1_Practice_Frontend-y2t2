// DOMS ELEMENTS  ---------------------------------------------------------
const dom_quiz = document.querySelector("#quiz");
const dom_question = document.querySelector("#question");
const dom_choiceA = document.querySelector("#A");
const dom_choiceB = document.querySelector("#B");
const dom_choiceC = document.querySelector("#C");
const dom_choiceD = document.querySelector("#D");
const dom_score = document.querySelector("#scoreContainer");
const dom_start = document.querySelector("#start");

const progressFill = document.querySelector(".progress-fill");
const progressText = document.querySelector(".progress-text");

dom_start.addEventListener("click", onStart);

// DATA  ---------------------------------------------------------
let questions = [
  {
    title: "What does HTML stand for?",
    choiceA: "Hyper Tesla Motor Land",
    choiceB: "How To Move Left",
    choiceC: "How To Make Language",
    choiceD: "Hypertext Markup Language",
    correct: "D",
  },
  {
    title: "What does CSS stand for?",
    choiceA: "Cisco and Super Start",
    choiceB: "Chily So Sart",
    choiceC: "Cascading Style Sheets",
    choiceD: "I don't know!",
    correct: "C",
  },
  {
    title: "What does JS stand for?",
    choiceA: "Just Stop",
    choiceB: "Je Sart",
    choiceC: "Javascript",
    choiceD: "RonanBest",
    correct: "C",
  },
];
let runningQuestionIndex = 0;
let score = 0;

// FUNCTIONS ---------------------------------------------------------

// Hide a given element
function hide(element) {
  // TODO
  element.style.display = "none";
}

function show(element) {
  // TODO
  element.style.display = "block";
}

function onStart() {
  // Render the current question
  // Display the quiz view,
  runningQuestionIndex = 0;
  score = 0;

  hide(dom_start);
  hide(dom_score);
  show(dom_quiz);

  renderQuestion();
}

function renderQuestion() {
  // Render the current question on the quiz view
  const q = questions[runningQuestionIndex];

  dom_question.innerText = q.title;
  dom_choiceA.innerText = q.choiceA;
  dom_choiceB.innerText = q.choiceB;
  dom_choiceC.innerText = q.choiceC;
  dom_choiceD.innerText = q.choiceD;

  const progressPercent = ((runningQuestionIndex + 1) / questions.length) * 100;

  progressFill.style.width = progressPercent + "%";
  progressText.innerText = `Question ${runningQuestionIndex + 1} / ${questions.length}`;
}

function onPlayerSubmit(answer) {
  // Update the score, display the next question or the score view
  if (answer === questions[runningQuestionIndex].correct) {
    score++;
  }

  runningQuestionIndex++;

  if (runningQuestionIndex < questions.length) {
    renderQuestion();
  } else {
    renderScore();
  }
}

function renderScore() {
  // calculate the amount of question percent answered by the user
  // choose the image based on the scorePerCent
  hide(dom_quiz);
  show(dom_score);

  const percent = Math.round((score / questions.length) * 100);

  let emoji = "";
  if (percent < 20) emoji = "😞";
  else if (percent < 40) emoji = "😢";
  else if (percent < 60) emoji = "😐";
  else if (percent < 80) emoji = "🙂";
  else emoji = "😄";

  dom_score.innerHTML = `
    <h2>Your Score</h2>
    <p>${percent}%</p>
    <p>${emoji}</p>
    <br>
    <button onclick="onStart()">Restart Quiz</button>
  `;
}

// FUNCTIONS ---------------------------------------------------------
show(dom_start);
hide(dom_quiz);
hide(dom_score);
