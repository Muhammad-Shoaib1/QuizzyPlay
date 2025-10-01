const questions = [
  {
    question: "What is the chemical symbol for water?",
    answers: [
      { text: "H2O", correct: true },
      { text: "O2", correct: false },
      { text: "CO2", correct: false },
      { text: "H2", correct: false }
    ]
  },
  {
    question: "Who wrote *Romeo and Juliet*?",
    answers: [
      { text: "William Shakespeare", correct: true },
      { text: "Charles Dickens", correct: false },
      { text: "J.K. Rowling", correct: false },
      { text: "Mark Twain", correct: false }
    ]
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Mars", correct: true },
      { text: "Venus", correct: false },
      { text: "Saturn", correct: false },
      { text: "Jupiter", correct: false }
    ]
  },
  {
    question: "What is the largest mammal in the world?",
    answers: [
      { text: "Blue Whale", correct: true },
      { text: "Elephant", correct: false },
      { text: "Giraffe", correct: false },
      { text: "Polar Bear", correct: false }
    ]
  },
  {
    question: "How many continents are there on Earth?",
    answers: [
      { text: "7", correct: true },
      { text: "6", correct: false },
      { text: "8", correct: false },
      { text: "5", correct: false }
    ]
  },
  {
    question: "What is the square root of 64?",
    answers: [
      { text: "8", correct: true },
      { text: "6", correct: false },
      { text: "4", correct: false },
      { text: "7", correct: false }
    ]
  },
  {
    question: "Which gas do plants use for photosynthesis?",
    answers: [
      { text: "Carbon Dioxide", correct: true },
      { text: "Oxygen", correct: false },
      { text: "Nitrogen", correct: false },
      { text: "Hydrogen", correct: false }
    ]
  },
  {
    question: "Who painted the *Mona Lisa*?",
    answers: [
      { text: "Leonardo da Vinci", correct: true },
      { text: "Vincent van Gogh", correct: false },
      { text: "Pablo Picasso", correct: false },
      { text: "Claude Monet", correct: false }
    ]
  },
  {
    question: "What is the capital city of Japan?",
    answers: [
      { text: "Tokyo", correct: true },
      { text: "Beijing", correct: false },
      { text: "Seoul", correct: false },
      { text: "Bangkok", correct: false }
    ]
  },
  {
    question: "Which organ pumps blood through the body?",
    answers: [
      { text: "Heart", correct: true },
      { text: "Brain", correct: false },
      { text: "Lungs", correct: false },
      { text: "Liver", correct: false }
    ]
  },
  {
    question: "What is the boiling point of water in Celsius?",
    answers: [
      { text: "100°C", correct: true },
      { text: "90°C", correct: false },
      { text: "120°C", correct: false },
      { text: "80°C", correct: false }
    ]
  },
  {
    question: "Who discovered gravity?",
    answers: [
      { text: "Isaac Newton", correct: true },
      { text: "Albert Einstein", correct: false },
      { text: "Galileo Galilei", correct: false },
      { text: "Marie Curie", correct: false }
    ]
  },
  {
    question: "Which is the smallest continent?",
    answers: [
      { text: "Australia", correct: true },
      { text: "Europe", correct: false },
      { text: "Antarctica", correct: false },
      { text: "South America", correct: false }
    ]
  },
  {
    question: "What is the main ingredient in guacamole?",
    answers: [
      { text: "Avocado", correct: true },
      { text: "Tomato", correct: false },
      { text: "Potato", correct: false },
      { text: "Onion", correct: false }
    ]
  },
  {
    question: "Which country is known as the Land of the Rising Sun?",
    answers: [
      { text: "Japan", correct: true },
      { text: "China", correct: false },
      { text: "South Korea", correct: false },
      { text: "Thailand", correct: false }
    ]
  },
  {
    question: "How many legs do insects have?",
    answers: [
      { text: "6", correct: true },
      { text: "4", correct: false },
      { text: "8", correct: false },
      { text: "10", correct: false }
    ]
  },
  {
    question: "Which year did World War II end?",
    answers: [
      { text: "1945", correct: true },
      { text: "1939", correct: false },
      { text: "1940", correct: false },
      { text: "1950", correct: false }
    ]
  },
  {
    question: "What is the largest desert in the world?",
    answers: [
      { text: "Sahara", correct: true },
      { text: "Gobi", correct: false },
      { text: "Kalahari", correct: false },
      { text: "Arctic", correct: false }
    ]
  },
  {
    question: "What is the freezing point of water in Celsius?",
    answers: [
      { text: "0°C", correct: true },
      { text: "-1°C", correct: false },
      { text: "32°C", correct: false },
      { text: "-10°C", correct: false }
    ]
  },
  {
    question: "Which is the longest river in the world?",
    answers: [
      { text: "Nile", correct: true },
      { text: "Amazon", correct: false },
      { text: "Yangtze", correct: false },
      { text: "Mississippi", correct: false }
    ]
  }
];


let shuffledQuestions = [];
const questionElement = document.getElementById("question");
let QanswerBtns = document.querySelector(".QanswerBtns");
const nextBtn = document.getElementById("next");

let currentQuestionIndex = 0;
let score = 0;

function shuffleQuestions() {
  // Shuffle the questions array
  let array = [...questions];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array.slice(0, 5); // Select 5 random questions
}

function startQuiz() {
  shuffledQuestions = shuffleQuestions(); // Get a new set of 5 questions
  currentQuestionIndex = 0;
  score = 0;
  nextBtn.textContent = "Next"; // Reset button text
  showQuestion();
}

function showQuestion() {
  resetState();
  const currentQuestion = shuffledQuestions[currentQuestionIndex];
  const questionNumber = currentQuestionIndex + 1;
  questionElement.innerHTML = `<h2>${questionNumber}. ${currentQuestion.question}</h2>`;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("btn");
    if (answer.correct) {
      button.dataset.correct = true;
    }
    button.addEventListener("click", (e) => selectAnswer(e, currentQuestion.answers));
    QanswerBtns.appendChild(button);
  });
}

function resetState() {
  nextBtn.style.display = "none";
  QanswerBtns.innerHTML = ""; // Clear previous answers
}

function selectAnswer(e, answers) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";

  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
    highlightCorrectAnswer(answers); // Highlight the correct answer
  }

  // Disable all buttons after an answer is selected
  Array.from(QanswerBtns.children).forEach((button) => {
    button.disabled = true;
  });

  nextBtn.style.display = "block";
}

function highlightCorrectAnswer(answers) {
  const correctAnswer = answers.find((answer) => answer.correct);
  Array.from(QanswerBtns.children).forEach((button) => {
    if (button.textContent === correctAnswer.text) {
      button.classList.add("correct");
    }
  });
}

function showFinalScore() {
  resetState();
  questionElement.innerHTML = `<h2>Game Over!</h2>
    <h3>You scored ${score} out of ${shuffledQuestions.length}</h3>`;
  nextBtn.textContent = "Play Again";
  nextBtn.style.display = "block";
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < shuffledQuestions.length) {
    showQuestion();
  } else {
    showFinalScore();
  }
}

// Event listener for the "Next" button
nextBtn.addEventListener("click", () => {
  if (nextBtn.textContent === "Play Again") {
    startQuiz();
  } else {
    nextQuestion();
  }
});

// Initialize the quiz
startQuiz();
