const questionBanks = {

    javascript: [
        {
            question: "Which keyword declares a variable in JavaScript?",
            options: ["var", "int", "float", "string"],
            answer: "var"
        },
        {
            question: "Which function is used to print to the browser console?",
            options: ["console.log()", "print()", "alert()", "document.write()"],
            answer: "console.log()"
        },
        {
            question: "Which symbol is used for comments in JavaScript?",
            options: ["//", "<!-- -->", "#", "**"],
            answer: "//"
        },
        {
            question: "Which method adds an element to the end of an array?",
            options: ["push()", "append()", "add()", "insert()"],
            answer: "push()"
        },
        {
            question: "Which keyword is used to create a block-scoped variable?",
            options: ["let", "var", "const", "function"],
            answer: "let"
        }
    ],

    python: [
        {
            question: "Which keyword is used to define a function in Python?",
            options: ["def", "function", "class", "loop"],
            answer: "def"
        },
        {
            question: "Which data structure stores key-value pairs?",
            options: ["Dictionary", "List", "Tuple", "Set"],
            answer: "Dictionary"
        },
        {
            question: "What is the correct way to print text in Python?",
            options: ["print('Hello')", "echo('Hello')", "console.log('Hello')", "System.out.println('Hello')"],
            answer: "print('Hello')"
        },
        {
            question: "Which Python library is commonly used for data science?",
            options: ["pandas", "requests", "flask", "pygame"],
            answer: "pandas"
        },
        {
            question: "What is the result of 3 + 2 in Python?",
            options: ["5", "6", "32", "3+2"],
            answer: "5"
        }
    ],

    java: [
        {
            question: "Which keyword is used to create a class in Java?",
            options: ["class", "function", "define", "struct"],
            answer: "class"
        },
        {
            question: "Which keyword is used to declare a constant in Java?",
            options: ["final", "const", "static", "let"],
            answer: "final"
        },
        {
            question: "Which method is the entry point of a Java program?",
            options: ["main()", "start()", "run()", "init()"],
            answer: "main()"
        },
        {
            question: "Which symbol is used to end a statement in Java?",
            options: [";", ":", ",", "."],
            answer: ";"
        },
        {
            question: "Which Java keyword is used for inheritance?",
            options: ["extends", "implements", "inherits", "inheritsFrom"],
            answer: "extends"
        }
    ],

    web: [
        {
            question: "Which language is used for web page styling?",
            options: ["HTML", "CSS", "Python", "Java"],
            answer: "CSS"
        },
        {
            question: "Which HTML tag creates a hyperlink?",
            options: ["<img>", "<a>", "<link>", "<h1>"],
            answer: "<a>"
        },
        {
            question: "Which HTML tag is used to define a paragraph?",
            options: ["<p>", "<div>", "<span>", "<section>"],
            answer: "<p>"
        },
        {
            question: "Which CSS property changes text color?",
            options: ["background-color", "color", "margin", "padding"],
            answer: "color"
        },
        {
            question: "Which language is used to structure web content?",
            options: ["HTML", "JavaScript", "SQL", "Ruby"],
            answer: "HTML"
        }
    ]

};

const TIME_PER_QUESTION = 15;

let quizData = [];
let currentQuestion = 0;
let score = 0;
let selectedAnswer = "";
let timer;
let timeLeft = TIME_PER_QUESTION;
let selectedLanguage = "";

const setup = document.getElementById("setup");
const quizEl = document.getElementById("quiz");
const question = document.getElementById("question");
const options = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");
const timerText = document.getElementById("timer");
const questionCounter = document.getElementById("questionCounter");
const languageSelect = document.getElementById("languageSelect");
const startBtn = document.getElementById("startBtn");

const result = document.getElementById("result");
const scoreText = document.getElementById("score");
const restartBtn = document.getElementById("restartBtn");

function updateTimerDisplay(){

    timerText.textContent = `Time: ${timeLeft}s`;

}

function startTimer(){

    clearInterval(timer);

    timeLeft = TIME_PER_QUESTION;

    updateTimerDisplay();

    timer = setInterval(() => {

        timeLeft--;

        updateTimerDisplay();

        if(timeLeft <= 0){

            clearInterval(timer);

            moveToNextQuestion();

        }

    }, 1000);

}

function showResults(){

    clearInterval(timer);

    quizEl.classList.add("hide");

    result.classList.remove("hide");

    scoreText.innerHTML =
    "Your Score : "+score+" / "+quizData.length;

}

function moveToNextQuestion(){

    if(selectedAnswer === quizData[currentQuestion].answer){

        score++;

    }

    currentQuestion++;

    if(currentQuestion < quizData.length){

        loadQuestion();

    }

    else{

        showResults();

    }

}

function loadQuestion(){

    quizEl.classList.remove("fade");
    void quizEl.offsetWidth; // force reflow so animation can restart
    quizEl.classList.add("fade");

    question.innerHTML = quizData[currentQuestion].question;
    questionCounter.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;

    options.innerHTML = "";

    selectedAnswer = "";

    quizData[currentQuestion].options.forEach(option => {

        const btn = document.createElement("button");

        btn.textContent = option;

        btn.classList.add("option");

        btn.onclick = function() {

            document.querySelectorAll(".option").forEach(item => {

                item.classList.remove("selected");

            });

            btn.classList.add("selected");

            selectedAnswer = option;

        }

        options.appendChild(btn);

    });

    if(currentQuestion===quizData.length-1){

        nextBtn.style.display="none";
        submitBtn.style.display="inline-block";

    }

    else{

        nextBtn.style.display="inline-block";
        submitBtn.style.display="none";

    }

    startTimer();

}

function shuffleQuestions(questions){

    const shuffled = [...questions];

    for(let i = shuffled.length - 1; i > 0; i--){

        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];

    }

    return shuffled;

}

function startQuiz(){

    const chosenLanguage = languageSelect.value;

    if(!chosenLanguage){

        alert("Please select a language.");
        return;

    }

    selectedLanguage = chosenLanguage;
    quizData = shuffleQuestions(questionBanks[chosenLanguage]);
    currentQuestion = 0;
    score = 0;
    selectedAnswer = "";

    setup.classList.add("hide");
    result.classList.add("hide");
    quizEl.classList.remove("hide");

    loadQuestion();

}

startBtn.onclick = startQuiz;

nextBtn.onclick=function(){

    if(selectedAnswer===""){

        alert("Please select an answer.");
        return;

    }

    moveToNextQuestion();

}

submitBtn.onclick=function(){

    if(selectedAnswer===""){

        alert("Please select an answer.");
        return;

    }

    moveToNextQuestion();

}

restartBtn.onclick=function(){

    currentQuestion = 0;
    score = 0;
    selectedAnswer = "";
    selectedLanguage = "";
    clearInterval(timer);

    result.classList.add("hide");
    quizEl.classList.add("hide");
    setup.classList.remove("hide");
    languageSelect.value = "";

}