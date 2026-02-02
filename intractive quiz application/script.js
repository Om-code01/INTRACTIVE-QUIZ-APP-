// script.js

// 1. Quiz Data (Array of Objects)
const quizData = [
    {
        question: "What does HTML stand for?",
        choices: ["Hyper Text Markup Language", "High Tech Multi Language", "Hyperlink and Text Markup", "Home Tool Markup Language"],
        correctAnswer: "Hyper Text Markup Language"
    },
    {
        question: "Which language runs in a web browser?",
        choices: ["Java", "C++", "Python", "JavaScript"],
        correctAnswer: "JavaScript"
    },
    {
        question: "What does CSS stand for?",
        choices: ["Current Style Sheets", "Cascading Style Sheets", "Computer Style Systems", "Creative Style Solutions"],
        correctAnswer: "Cascading Style Sheets"
    },
    {
        question: "What is the result of '5' + 2 in JavaScript?",
        choices: ["7", "52", "Error", "Undefined"],
        correctAnswer: "52"
    },
    {
        question: "Which HTML tag is used to define an internal style sheet?",
        choices: ["<style>", "<script>", "<css>", "<link>"],
        correctAnswer: "<style>"
    },
    {
        question: "What is the correct way to declare a JavaScript variable?",
        choices: ["var myVar;", "variable myVar;", "v myVar;", "declare myVar;"],
        correctAnswer: "var myVar;"
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        choices: ["//", "/*", "#", "--"],
        correctAnswer: "//"
    },
    {
        question: "What does DOM stand for?",
        choices: ["Document Object Model", "Data Object Management", "Digital Online Media", "Document Orientation Method"],
        correctAnswer: "Document Object Model"
    },
    {
        question: "Which CSS property is used to change text color?",
        choices: ["color", "text-color", "font-color", "text-style"],
        correctAnswer: "color"
    },
    {
        question: "What is the correct HTML tag for creating a hyperlink?",
        choices: ["<a>", "<link>", "<href>", "<url>"],
        correctAnswer: "<a>"
    },
    {
        question: "Which JavaScript method is used to write into an HTML element?",
        choices: ["innerHTML", "writeHTML", "document.write", "displayHTML"],
        correctAnswer: "innerHTML"
    },
    {
        question: "What is the purpose of the 'box-sizing' CSS property?",
        choices: ["Controls how element size is calculated", "Sets the box shadow", "Defines border style", "Creates boxes"],
        correctAnswer: "Controls how element size is calculated"
    },
    {
        question: "Which JavaScript keyword is used to define a constant?",
        choices: ["const", "let", "var", "constant"],
        correctAnswer: "const"
    },
    {
        question: "What does JSON stand for?",
        choices: ["JavaScript Object Notation", "Java Serialized Object Notation", "JavaScript Online Network", "Java Source Object Name"],
        correctAnswer: "JavaScript Object Notation"
    },
    {
        question: "Which CSS property is used to make text bold?",
        choices: ["font-weight", "text-bold", "font-style", "text-weight"],
        correctAnswer: "font-weight"
    }
];

// 2. Global State Variables
let currentQuestionIndex = 0;
let score = 0;
let answeredQuestions = []; // To track results for the summary page
let answerSelected = false;

// 3. DOM Element References
const quizContainer = document.getElementById('quiz-container');
const resultsContainer = document.getElementById('results-container');
const questionElement = document.getElementById('question');
const questionNumberElement = document.getElementById('question-number');
const choicesContainer = document.getElementById('answer-choices');
const nextButton = document.getElementById('next-btn');
const finalScoreElement = document.getElementById('final-score');
const summaryList = document.getElementById('summary-list');
const restartButton = document.getElementById('restart-btn');

// 4. Function to Start/Reset the Quiz
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    answeredQuestions = [];
    answerSelected = false;
    
    // Show quiz, hide results
    quizContainer.classList.remove('hidden');
    resultsContainer.classList.add('hidden');
    
    // Set up initial button text/state
    nextButton.textContent = "Next Question";
    nextButton.disabled = true;

    // Display the first question
    displayQuestion();
}

// 5. Function to Display the Current Question
function displayQuestion() {
    // Clear previous choices
    choicesContainer.innerHTML = '';
    
    // Update question number text
    questionNumberElement.textContent = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
    
    const currentQuestion = quizData[currentQuestionIndex];
    questionElement.textContent = currentQuestion.question;
    
    // Create answer buttons
    currentQuestion.choices.forEach(choice => {
        const button = document.createElement('button');
        button.textContent = choice;
        button.classList.add('answer-btn');
        button.addEventListener('click', () => selectAnswer(button, choice, currentQuestion.correctAnswer));
        choicesContainer.appendChild(button);
    });
}

// 6. Function to Handle Answer Selection
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Prevent double-clicking
    if (answerSelected) return;
    answerSelected = true;

    const isCorrect = selectedAnswer === correctAnswer;
    
    // Highlight selected answer
    selectedButton.classList.add('selected');

    // Apply color confirmation and disable all buttons
    Array.from(choicesContainer.children).forEach(button => {
        button.disabled = true;
        
        // Show correct/incorrect background (Green/Red)
        if (button.textContent === correctAnswer) {
            button.classList.add('correct');
        } else if (button === selectedButton && !isCorrect) {
            button.classList.add('incorrect');
        }
    });

    // Update score and store result
    if (isCorrect) {
        score++;
    }
    
    answeredQuestions.push({
        question: quizData[currentQuestionIndex].question,
        userAnswer: selectedAnswer,
        correctAnswer: correctAnswer,
        isCorrect: isCorrect
    });
    
    // Enable the Next/View Results button
    nextButton.disabled = false;
}

// 7. Function to Handle Moving to the Next Question
function nextQuestion() {
    currentQuestionIndex++;
    answerSelected = false;
    nextButton.disabled = true;

    if (currentQuestionIndex < quizData.length) {
        // Still more questions
        displayQuestion();
        
        // Check if it's the last question to update the button text
        if (currentQuestionIndex === quizData.length - 1) {
            nextButton.textContent = "View Results";
        }
    } else {
        // Quiz is finished, show results
        showResults();
    }
}

// 8. Function to Display the Final Results Page
function showResults() {
    quizContainer.classList.add('hidden');
    resultsContainer.classList.remove('hidden');
    
    // Display the final score
    finalScoreElement.textContent = `You scored ${score} out of ${quizData.length}.`;
    
    // Clear previous summary
    summaryList.innerHTML = '';
    
    // Display summary of answers
    answeredQuestions.forEach(item => {
        const listItem = document.createElement('li');
        const status = item.isCorrect ? '✅ Correct' : `❌ Incorrect (Correct: ${item.correctAnswer})`;
        listItem.innerHTML = `<strong>${item.question}</strong>: ${status}`;
        summaryList.appendChild(listItem);
    });
}

// 9. Event Listeners
nextButton.addEventListener('click', nextQuestion);
restartButton.addEventListener('click', startQuiz);

// Initialize the quiz on page load
startQuiz();