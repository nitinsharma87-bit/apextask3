

const quizQuestions = [
  {
    question: "What does HTML stand for?",
    options: ["Hyperlinks and Text Markup Language", "Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinking Text Management Language"],
    correct: 1
  },
  {
    question: "Which HTML element is used for the largest heading?",
    options: ["<head>", "<h6>", "<h1>", "<header>"],
    correct: 2
  },
  {
    question: "Which tag is used to create a hyperlink?",
    options: ["<a>", "<link>", "<href>", "<hyper>"],
    correct: 0
  },
  {
    question: "What is the correct HTML element for inserting a line break?",
    options: ["<break>", "<br>", "<lb>", "<line>"],
    correct: 1
  },
  {
    question: "Which attribute is used to provide an image's alternative text?",
    options: ["alt", "src", "title", "href"],
    correct: 0
  }
];

let currentQuestion = 0;
let score = 0;


function loadQuestion() {
  const q = quizQuestions[currentQuestion];
  document.getElementById('question-text').textContent = q.question;

  const optionsDiv = document.getElementById('options');
  optionsDiv.innerHTML = '';

  q.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.textContent = option;
    button.onclick = () => checkQuizAnswer(index);
    optionsDiv.appendChild(button);
  });

  document.getElementById('quiz-feedback').textContent = '';
  document.getElementById('next-button').style.display = 'none';
}


function checkQuizAnswer(selected) {
  const correct = quizQuestions[currentQuestion].correct;
  const feedback = document.getElementById('quiz-feedback');

  if (selected === correct) {
    feedback.textContent = "Correct!";
    feedback.style.color = "green";
    score++;
  } else {
    feedback.textContent = 'Wrong! Correct answer: "${quizQuestions[currentQuestion].options[correct]}"';
    feedback.style.color = "red";
  }

  
  Array.from(document.getElementById('options').children).forEach(btn => btn.disabled = true);

  document.getElementById('next-button').style.display = 'inline-block';
}


function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < quizQuestions.length) {
    loadQuestion();
  } else {
    showFinalResult();
  }
}


function showFinalResult() {
  const quizContainer = document.getElementById('quiz-container');
  quizContainer.innerHTML = `
    <h3>Quiz Completed!</h3>
    <p>Your Score: ${score} / ${quizQuestions.length}</p>
  `;
}


function fetchJoke() {
  fetch('https://official-joke-api.appspot.com/jokes/random')
    .then(response => response.json())
    .then(data => {
      document.getElementById('joke').textContent = `${data.setup} - ${data.punchline}`;
    })
    .catch(error => {
      document.getElementById('joke').textContent = "Failed to load joke.";
    });
}


window.onload = loadQuestion;