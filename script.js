const questions = [
    {
        question: "Жасушаның негізгі бөлігі?",
        answers: ["Ядро", "Қан", "Сүйек"],
        correct: 0
    },
    {
        question: "Фотосинтез қайда жүреді?",
        answers: ["Жапырақта", "Жүректе", "Асқазанда"],
        correct: 0
    }
];

let current = 0;
let score = 0;

function startTest() {
    document.querySelector(".card").style.display = "none";
    document.getElementById("quiz").classList.remove("hidden");
    showQuestion();
}

function showQuestion() {
    let q = questions[current];
    document.getElementById("question").innerText = q.question;

    let answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    q.answers.forEach((ans, index) => {
        let btn = document.createElement("button");
        btn.innerText = ans;
        btn.onclick = () => {
            if (index === q.correct) score++;
        };
        answersDiv.appendChild(btn);
    });
}

function nextQuestion() {
    current++;
    if (current < questions.length) {
        showQuestion();
    } else {
        document.getElementById("quiz").classList.add("hidden");
        document.getElementById("result").classList.remove("hidden");
        document.getElementById("score").innerText = score + " дұрыс жауап";
    }
}