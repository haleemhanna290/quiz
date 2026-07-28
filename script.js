const questions = [
  {
    question: "Which HTTP status code indicates a 'Not Found' error?",
    answers: [
      { text: 404, correct: true },
      { text: 204, correct: false },
      { text: 504, correct: false },
      { text: 400, correct: false },
    ],
  },
  {
    question:
      "What is the term for a block of code in a program that calls itself to solve a smaller instance of the same problem?",
    answers: [
      { text: "function", correct: false },
      { text: "recursion", correct: true },
      { text: "object", correct: false },
      { text: "promise", correct: false },
    ],
  },
  {
    question:
      " In Object-Oriented Programming (OOP), what mechanism allows a class to inherit properties and behaviors from another class?",
    answers: [
      { text: "polymorphism", correct: false },
      { text: "encapsulation", correct: false },
      { text: "inheritance", correct: true },
      { text: "abstraction", correct: false },
    ],
  },
  {
    question:
      " What is the term for a variable defined inside a function that cannot be accessed outside of that function?",
    answers: [
      { text: "local variable", correct: true },
      { text: "block variable", correct: false },
      { text: "global variable", correct: false },
      { text: "function variable", correct: false },
    ]
  }
];

const questionElement = document.getElementById("question");
const answerBtn = document.getElementById("ans-btn");
const nextBtn = document.getElementById("next-btn");

let score = 0;
let currentQuestionIndex = 0;

function startQuiz() {
  score = 0;
  currentQuestionIndex = 0;
  nextBtn.innerHTML = "Next";
  showQuestion();
}
function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + "." + currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerBtn.appendChild(button);
    if(answer.correct){
      button.dataset.correct=answer.correct;
    }
    button.addEventListener("click",selectAnswer)
  });
}
function resetState(){
  nextBtn.style.display="none";
  while(answerBtn.firstChild){
    answerBtn.removeChild(answerBtn.firstChild)
  }
}
function selectAnswer(e){
  const selectedBtn=e.target;
  const isCorrect=selectedBtn.dataset.correct ==="true";
  if(isCorrect){
    selectedBtn.classList.add("correct");
    score++;
  }else{
    selectedBtn.classList.add("incorrect")
  }
  Array.from(answerBtn.children).forEach(button=>{
    if(button.dataset.correct === "true"){
      button.classList.add("correct");
    }
    button.disabled=true;
  })
  nextBtn.style.display="block"
  }
  function showScore(){
    resetState();
    questionElement.innerHTML = `you scored ${score} out of ${questions.length}!`
    nextBtn.innerHTML="Play Again";
    nextBtn.style.display="block"
  }
  function handleNextBtn(){
    currentQuestionIndex++;
    if(currentQuestionIndex<questions.length){
      showQuestion()
    }else{
      showScore();
    }
  }
  nextBtn.addEventListener("click",()=>{
    if(currentQuestionIndex<questions.length){
      handleNextBtn();
    }else{
      startQuiz();
    }
  })
startQuiz();

