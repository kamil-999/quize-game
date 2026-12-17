//DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

// Quiz questions
const quizQuestions = [
  {
    question:
      "Which language is primarily used to add interactivity to web pages in the browser?",
    answers: [
      { text: "HTML", correct: false },
      { text: "CSS", correct: false },
      { text: "JavaScript", correct: true },
      { text: "SQL", correct: false },
    ],
  },
  {
    question:
      "Which programming language is known for using indentation to define code blocks?",
    answers: [
      { text: "Python", correct: true },
      { text: "C++", correct: false },
      { text: "Java", correct: false },
      { text: "PHP", correct: false },
    ],
  },
  {
    question:
      "Which language is commonly used for querying and managing relational databases?",
    answers: [
      { text: "Ruby", correct: false },
      { text: "SQL", correct: true },
      { text: "Swift", correct: false },
      { text: "Go", correct: false },
    ],
  },
  {
    question:
      "Which language is officially supported by Apple for building iOS and macOS apps?",
    answers: [
      { text: "Kotlin", correct: false },
      { text: "Swift", correct: true },
      { text: "Rust", correct: false },
      { text: "C#", correct: false },
    ],
  },
  {
    question: "Which language is strongly associated with the .NET framework?",
    answers: [
      { text: "C#", correct: true },
      { text: "R", correct: false },
      { text: "Perl", correct: false },
      { text: "Dart", correct: false },
    ],
  },
];
//QUIZ STATE VARS
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;
totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

//event listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);
//functions
function startQuiz() {
  console.log(
    Array.from(answersContainer.children).forEach((el) => console.log(el)),
  );
  //reset vars
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;
  startScreen.classList.remove("active");
  quizScreen.classList.add("active");
  showQuestion();
}
function showQuestion() {
  //reset answers disabled state
  answersDisabled = false;
  const currentQuestion = quizQuestions[currentQuestionIndex];
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  const progressPercentage =
    (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = `${progressPercentage}%`;
  questionText.textContent = currentQuestion.question;
  //explain this in a second
  answersContainer.innerHTML = "";
  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");
    //whats dataset? dataset is a property of the button element that allows you to store custom data attributes.
    //  In this case, we are storing whether the answer is correct or not in the button's dataset.
    //  This allows us to easily access this information later when the user selects an answer.

    button.dataset.correct = answer.correct;
    button.addEventListener("click", selectAnswer);
    answersContainer.appendChild(button);
  });
}
function selectAnswer(event) {
  //optionally disable answers after one is selected(optimizition cheick)
  if (answersDisabled) return;
  answersDisabled = true;
  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";
  //here array.from is used to covert the nodelist  returned by answersContainer.children into an array,
  // this is becouse nodelist does not have forEach method, but array does.
  // so we can use forEach to iterate over the buttons and add classes to
  // them based on whether they are correct or incorrect.
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });
  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }
  setTimeout(() => {
    currentQuestionIndex++;
    //check if there are more questions or if the quiz is over, then show results
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}
function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");
  finalScoreSpan.textContent = score;
  const percentage = (score / quizQuestions.length) * 100;

  if (percentage === 100) {
    resultMessage.textContent = "Perfect score! Well done!";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Great job!";
  } else if (percentage >= 50) {
    resultMessage.textContent = "Good effort!";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Better luck next time!";
  } else {
    resultMessage.textContent = "Keep practicing!";
  }
}
function restartQuiz() {
  resultScreen.classList.remove("active");

  startQuiz();
}
