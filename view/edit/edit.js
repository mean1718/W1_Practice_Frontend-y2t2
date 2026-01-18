// Dom elements
const dom_edition_view = document.querySelector("#edition-view");
const dom_questions_list = document.querySelector("#questions-list");
const dom_dialog = document.querySelector("#question-dialog");
const dom_save_btn = document.querySelector("#save-question-btn");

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
    choiceA: "Cisco Super Style",
    choiceB: "Chilly So Sart",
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

let editIndex = null;

function show(element) {
  element.classList.remove("hidden");
}
function hide(element) {
  element.classList.add("hidden");
}

// Render questions list
function renderEditionView() {
  dom_questions_list.innerHTML = "";
  questions.forEach((q, index) => {
    const item = document.createElement("div");
    item.className = "question-item";
    item.innerHTML = `
      <span>${q.title}</span>
      <div class="actions">
        <button class="edit" onclick="openEditDialog(${index})">📝</button>
        <button class="delete" onclick="deleteQuestion(${index})">🗑</button>
      </div>
    `;
    dom_questions_list.appendChild(item);
  });
}

// Select correct answer
function setCorrect(choice) {
  document.querySelector("#edit-correct").value = choice;
  document
    .querySelectorAll(".bonus-inputs input")
    .forEach((i) => i.classList.remove("is-correct"));
  document.querySelector(`#edit-${choice}`).classList.add("is-correct");
}

// Open modal
function openEditDialog(index = null) {
  editIndex = index;

  // Reset correct highlight
  document
    .querySelectorAll(".bonus-inputs input")
    .forEach((i) => i.classList.remove("is-correct"));

  if (index !== null) {
    // Edit
    const q = questions[index];
    document.querySelector("#edit-title").value = q.title;
    document.querySelector("#edit-A").value = q.choiceA;
    document.querySelector("#edit-B").value = q.choiceB;
    document.querySelector("#edit-C").value = q.choiceC;
    document.querySelector("#edit-D").value = q.choiceD;
    setCorrect(q.correct);

    document.querySelector("#dialog-title").textContent = "Edit question";
    dom_save_btn.textContent = "Update";
  } else {
    // Create
    document.querySelector("#edit-title").value = "";
    document.querySelector("#edit-A").value = "";
    document.querySelector("#edit-B").value = "";
    document.querySelector("#edit-C").value = "";
    document.querySelector("#edit-D").value = "";
    document.querySelector("#edit-correct").value = "";

    document.querySelector("#dialog-title").textContent = "Create new question";
    dom_save_btn.textContent = "Create";
  }

  show(dom_dialog);
}

// Save question
function saveQuestion() {
  const newQ = {
    title: document.querySelector("#edit-title").value,
    choiceA: document.querySelector("#edit-A").value,
    choiceB: document.querySelector("#edit-B").value,
    choiceC: document.querySelector("#edit-C").value,
    choiceD: document.querySelector("#edit-D").value,
    correct: document.querySelector("#edit-correct").value,
  };

  if (editIndex !== null) questions[editIndex] = newQ;
  else questions.push(newQ);

  hide(dom_dialog);
  renderEditionView();
}

// Delete question
function deleteQuestion(index) {
  questions.splice(index, 1);
  renderEditionView();
}

renderEditionView();

// Save button
dom_save_btn.addEventListener("click", saveQuestion);
