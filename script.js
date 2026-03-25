// LOGIN SYSTEM
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    
    if (user === "admin" && pass === "123") {
        window.location.href = "admin.html";
    } else if (user !== "" && pass !== "") {
        window.location.href = "quiz.html";
    } else {
        document.getElementById("msg").innerText = "Enter details!";
    }
}

// QUIZ DATA
let questions = [
    {
        question: "Which of the following is a valid variable name in Java?",
        options: ["1name"," name_1","name-1","class"],
        answer: 1
    },
    {
        question: "Which data type is used to store decimal numbers?",
        options: ["int"," char","float","boolean"],
        answer: 1
    },
    {
        question: "Which keyword is used to define a class in Java?",
        options: ["function"," class","define", "object"],
        answer: 2
    }
    {
        question:"Which symbol is used for single-line comments in Java?"
        options:[/, //,/* */, ##]
        answer:2
   
];

let currentQuestion = 0;
let score = 0;
let time = 20;
let timer;

// LOAD QUESTION
function loadQuestion() {
    if (!document.getElementById("question")) return;

    let q = questions[currentQuestion];
    document.getElementById("question").innerText = q.question;

    for (let i = 0; i < 4; i++) {
        document.getElementById("opt" + i).innerText = q.options[i];
    }

    document.getElementById("result").innerText = "";
    document.getElementById("score").innerText = "Score: " + score;

    startTimer();
}

// CHECK ANSWER
function checkAnswer(option) {
    if (option === questions[currentQuestion].answer) {
        score++;
        document.getElementById("result").innerText = "Correct ✅";
    } else {
        document.getElementById("result").innerText = "Wrong ❌";
    }
    clearInterval(timer);
}

// NEXT QUESTION
function nextQuestion() {
    currentQuestion++;
    time = 20;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        document.querySelector(".quiz-container").innerHTML =
            "<h2>Quiz Finished 🎉</h2><h3>Your Score: " + score + "</h3>";
    }
}

// TIMER
function startTimer() {
    clearInterval(timer);
    timer = setInterval(function () {
        document.getElementById("timer").innerText = "Time: " + time;
        time--;

        if (time < 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}

loadQuestion();