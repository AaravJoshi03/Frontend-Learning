async function fetchQuizData() {
  const response = await fetch(
    "https://opentdb.com/api.php?amount=5&category=18&difficulty=easy&type=multiple",
  );

  const data = await response.json();

  const transformedQuiz = data.results.map((question) => {
    return {
      question: question.question,

      answers: [
        {
          text: question.correct_answer,

          isCorrect: true,
        },

        ...question.incorrect_answers.map((answer) => {
          return {
            text: answer,

            isCorrect: false,
          };
        }),
      ].sort(() => Math.random() - 0.5), // shuffle options
    };
  });

  quizData = transformedQuiz;
  console.log(transformedQuiz);
  renderQuestion();
}

fetchQuizData();

let quizData = [];

const optionsContainer = document.getElementById("options-container");
const quesText = document.getElementById("question-text");

const scoreText = document.getElementById("score");
const nextBtn = document.getElementById("next-btn");
const questionNumberText = document.getElementById("question-counter");
const quizInfo = document.querySelector(".quiz-info");

const dividers = document.querySelectorAll(".divider");

//quiz completeion area selectors
const questionSection = document.querySelector(".question-section");

const optionsSection = document.querySelector(".options-section");

const controls = document.querySelector(".controls");
const completionContainer = document.getElementById("quiz-complete");
const finalScoreText = document.getElementById("final-score");
const restartBtn = document.getElementById("restart-btn");
const quizContainer = document.querySelector(".quiz-container");

//timer
const timer = document.getElementById("timer");
let timeLeft = 15; // seconds
let timerInterval;

let currentQuestionIndex = 0;
let score = 0;

function renderQuestion() {
  const currentQuestion = quizData[currentQuestionIndex];
  quesText.textContent = currentQuestion.question;
  optionsContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");

    button.textContent = answer.text;

    button.classList.add("option-btn");

    button.addEventListener("click", () => checkAnswer(answer));

    optionsContainer.appendChild(button);
  });
  startTimer();
}
function checkAnswer(option) {
  // clearInterval(timerInterval);

  if (option.isCorrect) {
    score++;
  } else {
    if (score > 0) {
      score--;
    }
  }

  scoreText.textContent = `Score: ${score}`;

  const allOptions = document.querySelectorAll(".option-btn");

  allOptions.forEach((button, index) => {
    button.disabled = true;

    const currentAnswer = quizData[currentQuestionIndex].answers[index];

    // highlight correct option
    if (currentAnswer.isCorrect) {
      button.classList.add("correct");
    }

    // highlight clicked wrong answer
    else if (button.textContent === option.text) {
      button.classList.add("incorrect");
    }
  });
}

const completionSection =
  document.getElementById("completion-section");

nextBtn.addEventListener("click", () => {
  if (currentQuestionIndex < quizData.length - 1) {
    currentQuestionIndex++;
    renderQuestion();
    questionNumberText.textContent = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
  } else {
    // show completion
    // quizContainer.classList.add('hidden');
    // completionContainer.classList.remove('hidden');
    clearInterval(timerInterval);
    questionSection.classList.add("hidden");
    optionsSection.classList.add("hidden");
    controls.classList.add("hidden");
    quizInfo.classList.add("hidden");
    timer.classList.add("hidden");

    dividers.forEach((divider) => {
      divider.classList.add("hidden");
    });
    quizSection.classList.add("hidden");
    completionSection.classList.remove("hidden");

    finalScoreText.textContent = `Your final score is ${score} out of ${quizData.length}`;
    saveUserScore();
  }
});

restartBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  questionSection.classList.remove("hidden");
  optionsSection.classList.remove("hidden");
  controls.classList.remove("hidden");
  timer.classList.remove("hidden");

  completionSection.classList.add("hidden");
  quizSection.classList.remove("hidden");
  quizInfo.classList.remove("hidden");

  dividers.forEach((divider) => {
    divider.classList.remove("hidden");
  });

  currentQuestionIndex = 0;
  score = 0;

  scoreText.textContent = `Score: 0`;
  questionNumberText.textContent = `Question 1 of ${quizData.length}`;
  renderQuestion();
});

function startTimer() {
  clearInterval(timerInterval); // stop old timer

  timeLeft = 15;
  timer.textContent = `Time Left: ${timeLeft}s`;

  timerInterval = setInterval(() => {
    timeLeft--;

    timer.textContent = `Time Left: ${timeLeft}s`;

    if (timeLeft === 0) {
      clearInterval(timerInterval);

      if (currentQuestionIndex < quizData.length - 1) {
        currentQuestionIndex++;

        renderQuestion();

        questionNumberText.textContent = `Question ${currentQuestionIndex + 1}
                 of ${quizData.length}`;

        startTimer(); // restart timer for next question
      } else {
        // completion screen
        questionSection.classList.add("hidden");
        optionsSection.classList.add("hidden");
        controls.classList.add("hidden");
        quizInfo.classList.add("hidden");
        timer.classList.add("hidden");

        dividers.forEach((divider) => {
          divider.classList.add("hidden");
        });

        quizSection.classList.add("hidden");
        completionSection.classList.remove("hidden");

        finalScoreText.textContent = `Your final score is ${score}
                 out of ${quizData.length}`;
        saveUserScore();
      }
    }
  }, 1000);
}

function saveUserScore() {
  // Store the user's score in local storage
  if (!currentUser) {
    return;
  }
  const users = JSON.parse(localStorage.getItem("quizUsers")) || {};

  if (!users[currentUser]) {
    users[currentUser] = [];
  }

  users[currentUser].push(score);
  localStorage.setItem(
    "quizUsers",

    JSON.stringify(users),
  );
  console.log(JSON.parse(localStorage.getItem("quizUsers")));
  
}

// History Section 
const viewHistoryBtn =
  document.getElementById("view-history-btn");

const historySection =
  document.getElementById("history-section");

const historyList =
  document.getElementById("history-list");

viewHistoryBtn.addEventListener("click", () => {

  completionSection.classList.add("hidden");
  historySection.classList.remove("hidden");

  const users = JSON.parse(localStorage.getItem("quizUsers")) || {};
  
  historyList.innerHTML = "";
  for (const user in users) {
    const userItem = document.createElement("li");
    userItem.textContent = `${user}: ${users[user].join(", ")}`;
    const userAttempts = document.createElement("p");
    userAttempts.textContent = `Attempts: ${users[user].length}`;
    const highestScore = document.createElement("p");
    highestScore.textContent = `Highest Score: ${Math.max(...users[user])}`;

    const averageScore = document.createElement("p");
    averageScore.textContent = `Average Score: ${
      users[user].reduce((a, b) => a + b, 0) / users[user].length
    }`;
    
    userItem.appendChild(highestScore);
    userItem.appendChild(userAttempts);
    userItem.appendChild(averageScore);
    historyList.appendChild(userItem);
  }
});

const backToLoginBtn = document.getElementById("back-to-login-btn");

backToLoginBtn.addEventListener("click", () => {
  historySection.classList.add("hidden");
  loginSection.classList.remove("hidden");

  completionSection.classList.add("hidden");
  
  usernameInput.value = "";
  currentUser = "";
  currentQuestionIndex = 0;

  score = 0;

  scoreText.textContent =
    "Score: 0";

  questionNumberText.textContent =
    "Question 1 of 5";
  
});

const usernameInput =
  document.getElementById("username-input");

const startBtn =
  document.getElementById("start-btn");

const loginSection =
  document.getElementById("login-section");

const quizSection =
  document.getElementById("quiz-section");

let currentUser = "" ;
startBtn.addEventListener("click", () => {

  const enteredUsername = usernameInput.value.trim();
  if(!enteredUsername) {
    return;
  }
  currentUser = enteredUsername;

  loginSection.classList.add("hidden");
  quizSection.classList.remove("hidden");

  questionSection.classList.remove("hidden");
  optionsSection.classList.remove("hidden");
  controls.classList.remove("hidden");
  timer.classList.remove("hidden");
  quizInfo.classList.remove("hidden");

  dividers.forEach((divider) => {
    divider.classList.remove("hidden");
  });


  fetchQuizData();
});

