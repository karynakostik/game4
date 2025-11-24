const words = [
    { word: "Bread", translation: "Хліб" },
    { word: "Cheese", translation: "Сир" },
    { word: "Meat", translation: "М'ясо" },
    { word: "Vegetable", translation: "Овоч" },
    { word: "Fruit", translation: "Фрукт" },
    { word: "Milk", translation: "Молоко" },
    { word: "Sugar", translation: "Цукор" },
    { word: "Salt", translation: "Сіль" },
    { word: "Soup", translation: "Суп" },
    { word: "Salad", translation: "Салат" },
    { word: "Egg", translation: "Яйце" },
    { word: "Coffee", translation: "Кава" }
];

const TOTAL_WORDS = 10;
let selectedWords = [];
let currentStep = 0;
let correctCount = 0;
let incorrectCount = 0;
let currentWordIndex = 0;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function initializeQuiz() {
    shuffle(words);
    selectedWords = words.slice(0, TOTAL_WORDS);

    currentStep = 1;
    correctCount = 0;
    incorrectCount = 0;
    currentWordIndex = 0;

    $('#final-results').hide();
    $('#quiz-area').show();
    
    updateStats();
    loadNextWord();
}

function loadNextWord() {
    if (currentWordIndex < selectedWords.length) {
        const wordObj = selectedWords[currentWordIndex];
        
        $('#current-word').text(wordObj.word); 
        $('#translation-input').val('').prop('disabled', false).focus(); 
        $('#validation-message').text('').hide().removeClass('correct incorrect'); 
        
        $('#check-button').prop('disabled', false).text('Перевірити');
    } else {
        showResults();
    }
}

function updateStats() {
    $('#current-step').text(currentStep);
    $('#correct-count').text(correctCount);
    $('#incorrect-count').text(incorrectCount);
    $('#total-words-display').text(TOTAL_WORDS); 
}

function checkTranslation() {
    const userInput = $('#translation-input').val().trim();
    const currentWord = selectedWords[currentWordIndex];
    const validationMessage = $('#validation-message');

    if (userInput === "") {
        validationMessage.text('Будь ласка, введіть переклад.').addClass('incorrect').show();
        return;
    }

    if (userInput.toLowerCase() === currentWord.translation.toLowerCase()) {
        correctCount++;
        validationMessage.text('Вірно!').addClass('correct').removeClass('incorrect').show(); 
    } else {
        incorrectCount++;
        validationMessage.text(`Невірно. Правильно: ${currentWord.translation}`).addClass('incorrect').removeClass('correct').show();
    }
    
    $('#check-button').prop('disabled', true).text('Далі'); 
    $('#translation-input').prop('disabled', true);
    
    setTimeout(() => {
        currentWordIndex++;
        currentStep++;
        updateStats();
        loadNextWord();
    }, 2000);
}

function showResults() {
    const percentage = (correctCount / selectedWords.length) * 100;
    let level = '';

    if (percentage >= 90) {
        level = "Молодець! Ти дуже добре знаєш лексику стосовно їжі.";
    } else if (percentage >= 70) {
        level = "В тебе добре виходить, але треба трохи більше приділити уваги повторенню.";
    } else {
        level = "Ще багатенько треба вчити, але ти впораєшся!";
    }

    $('#final-correct').text(correctCount);
    $('#final-incorrect').text(incorrectCount);
    $('#language-level').text(level);
    
    $('#quiz-area').hide();
    $('#final-results').show();
}

$(document).ready(function() {
    
    initializeQuiz();

    $('#check-button').on('click', function() {
        if ($('#check-button:contains("Перевірити")').length > 0) {
             checkTranslation();
        } else {
             loadNextWord();
        }
    });

    $('#restart-button').on('click', function() {
        initializeQuiz();
    });
});