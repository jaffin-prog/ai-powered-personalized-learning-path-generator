// assessment.js
document.addEventListener('DOMContentLoaded', () => {
    const questions = [
        { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "Hyper Tool Multi Language"], answer: 0 },
        { q: "Which CSS property is used to change the text color?", options: ["font-color", "text-color", "color", "foreground-color"], answer: 2 },
        { q: "Which operator is used for strict equality in JS?", options: ["==", "===", "!=", "="], answer: 1 },
        { q: "What is the correct way to declare a JS variable?", options: ["variable x = 5;", "let x = 5;", "v x = 5;", "declare x = 5;"], answer: 1 },
        { q: "Which HTML element is used for the largest heading?", options: ["<head>", "<h6>", "<heading>", "<h1>"], answer: 3 },
        { q: "How do you add a comment in JavaScript?", options: ["// comment", "<!-- comment -->", "/* comment", "** comment"], answer: 0 },
        { q: "Which property is used to change the background color in CSS?", options: ["bgcolor", "color", "background-color", "bg-color"], answer: 2 },
        { q: "What is the purpose of the 'key' prop in React lists?", options: ["Styling", "Performance and identity", "Encryption", "Routing"], answer: 1 },
        { q: "Which method converts a JSON string to a JS object?", options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.toObject()"], answer: 1 },
        { q: "What does CSS stand for?", options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"], answer: 1 }
    ];

    let currentQ = 0, userAnswers = new Array(questions.length).fill(null), timeLeft = 900, timerInterval;

    const intro = document.getElementById('assessment-intro');
    const quiz = document.getElementById('assessment-quiz');
    const results = document.getElementById('assessment-results');

    document.getElementById('start-assessment').addEventListener('click', () => {
        intro.classList.add('d-none');
        quiz.classList.remove('d-none');
        startTimer();
        renderQ();
    });

    function startTimer() {
        timerInterval = setInterval(() => {
            timeLeft--;
            let m = Math.floor(timeLeft / 60), s = timeLeft % 60;
            document.getElementById('timer').innerText = `${m}:${s.toString().padStart(2, '0')}`;
            if (timeLeft <= 0) submitExam();
        }, 1000);
    }

    function renderQ() {
        const q = questions[currentQ];
        document.getElementById('question-number').innerText = currentQ + 1;
        document.getElementById('question-text').innerText = q.q;
        document.getElementById('question-progress').style.width = `${((currentQ + 1) / questions.length) * 100}%`;
        
        const optCont = document.getElementById('options-container');
        optCont.innerHTML = q.options.map((opt, i) => `
            <div class="form-check mb-3 p-3 border rounded ${userAnswers[currentQ] === i ? 'border-primary bg-light' : ''}">
                <input class="form-check-input" type="radio" name="q${currentQ}" id="opt${i}" value="${i}" ${userAnswers[currentQ] === i ? 'checked' : ''}>
                <label class="form-check-label w-100" for="opt${i}">${opt}</label>
            </div>
        `).join('');

        optCont.querySelectorAll('input').forEach(inp => inp.addEventListener('change', (e) => {
            userAnswers[currentQ] = parseInt(e.target.value);
            renderQ();
        }));

        document.getElementById('prev-question').disabled = currentQ === 0;
        document.getElementById('next-question').innerText = currentQ === questions.length - 1 ? 'Submit' : 'Next';
    }

    document.getElementById('next-question').addEventListener('click', () => {
        if (currentQ < questions.length - 1) { currentQ++; renderQ(); }
        else submitExam();
    });
    document.getElementById('prev-question').addEventListener('click', () => { if (currentQ > 0) { currentQ--; renderQ(); } });
    document.getElementById('submit-assessment').addEventListener('click', submitExam);

    function submitExam() {
        clearInterval(timerInterval);
        quiz.classList.add('d-none');
        results.classList.remove('d-none');

        let score = userAnswers.filter((a, i) => a === questions[i].answer).length;
        let pct = Math.round((score / questions.length) * 100);
        
        document.getElementById('score-percentage').innerText = pct + '%';
        document.getElementById('correct-answers').innerText = score;
        document.getElementById('total-questions-result').innerText = questions.length;
        document.getElementById('correct-count').innerText = score;
        document.getElementById('incorrect-count').innerText = questions.length - score;
        
        let level = pct < 40 ? 'Beginner' : pct < 70 ? 'Intermediate' : 'Advanced';
        document.getElementById('skill-level').innerText = level;
    }

    document.getElementById('retake-assessment').addEventListener('click', () => {
        results.classList.add('d-none'); intro.classList.remove('d-none');
        currentQ = 0; userAnswers.fill(null); timeLeft = 900;
    });
});