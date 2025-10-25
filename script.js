// Hangul Data
const consonants = [
    { char: 'ㄱ', rom: 'g/k', example: '가방 (gabang) - bag', desc: 'Sounds like "g" at the beginning, "k" at the end' },
    { char: 'ㄴ', rom: 'n', example: '나무 (namu) - tree', desc: 'Sounds like "n" in "no"' },
    { char: 'ㄷ', rom: 'd/t', example: '다리 (dari) - bridge', desc: 'Sounds like "d" at the beginning, "t" at the end' },
    { char: 'ㄹ', rom: 'r/l', example: '라면 (ramyeon) - ramen', desc: 'Sounds like a mix between "r" and "l"' },
    { char: 'ㅁ', rom: 'm', example: '모자 (moja) - hat', desc: 'Sounds like "m" in "mom"' },
    { char: 'ㅂ', rom: 'b/p', example: '바다 (bada) - sea', desc: 'Sounds like "b" at the beginning, "p" at the end' },
    { char: 'ㅅ', rom: 's', example: '사과 (sagwa) - apple', desc: 'Sounds like "s" in "sun"' },
    { char: 'ㅇ', rom: '-/ng', example: '아이 (ai) - child', desc: 'Silent at the beginning, "ng" at the end' },
    { char: 'ㅈ', rom: 'j', example: '자동차 (jadongcha) - car', desc: 'Sounds like "j" in "joy"' },
    { char: 'ㅊ', rom: 'ch', example: '차 (cha) - tea', desc: 'Sounds like "ch" in "church"' },
    { char: 'ㅋ', rom: 'k', example: '코 (ko) - nose', desc: 'Aspirated "k" sound' },
    { char: 'ㅌ', rom: 't', example: '토끼 (tokki) - rabbit', desc: 'Aspirated "t" sound' },
    { char: 'ㅍ', rom: 'p', example: '포도 (podo) - grape', desc: 'Aspirated "p" sound' },
    { char: 'ㅎ', rom: 'h', example: '하늘 (haneul) - sky', desc: 'Sounds like "h" in "hello"' }
];

const vowels = [
    { char: 'ㅏ', rom: 'a', example: '아빠 (appa) - dad', desc: 'Sounds like "a" in "father"' },
    { char: 'ㅑ', rom: 'ya', example: '야구 (yagu) - baseball', desc: 'Sounds like "ya" in "yard"' },
    { char: 'ㅓ', rom: 'eo', example: '어머니 (eomeoni) - mother', desc: 'Sounds like "uh" in "up"' },
    { char: 'ㅕ', rom: 'yeo', example: '여자 (yeoja) - woman', desc: 'Sounds like "yuh"' },
    { char: 'ㅗ', rom: 'o', example: '오리 (ori) - duck', desc: 'Sounds like "o" in "go"' },
    { char: 'ㅛ', rom: 'yo', example: '요리 (yori) - cooking', desc: 'Sounds like "yo" in "yoga"' },
    { char: 'ㅜ', rom: 'u', example: '우유 (uyu) - milk', desc: 'Sounds like "oo" in "food"' },
    { char: 'ㅠ', rom: 'yu', example: '유리 (yuri) - glass', desc: 'Sounds like "you"' },
    { char: 'ㅡ', rom: 'eu', example: '으름 (eureum) - fruit', desc: 'Unique sound, like saying "oo" without rounding lips' },
    { char: 'ㅣ', rom: 'i', example: '이름 (ireum) - name', desc: 'Sounds like "ee" in "meet"' }
];

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    initializeCharacterGrids();
    initializeModal();
    initializeQuiz();
    initializeSyllableBuilder();
});

// Character Grids
function initializeCharacterGrids() {
    const consonantGrid = document.getElementById('consonantGrid');
    const vowelGrid = document.getElementById('vowelGrid');

    consonants.forEach(consonant => {
        const card = createCharacterCard(consonant, 'consonant');
        consonantGrid.appendChild(card);
    });

    vowels.forEach(vowel => {
        const card = createCharacterCard(vowel, 'vowel');
        vowelGrid.appendChild(card);
    });
}

function createCharacterCard(char, type) {
    const card = document.createElement('div');
    card.className = `character-card ${type}`;
    card.innerHTML = `
        <div class="character-symbol">${char.char}</div>
        <div class="character-romanization">${char.rom}</div>
    `;
    card.addEventListener('click', () => showCharacterModal(char));
    return card;
}

// Modal
function initializeModal() {
    const modal = document.getElementById('characterModal');
    const closeBtn = document.querySelector('.close');

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

function showCharacterModal(char) {
    const modal = document.getElementById('characterModal');
    document.getElementById('modalCharacter').textContent = char.char;
    document.getElementById('modalRomanization').textContent = char.rom;
    document.getElementById('modalExample').textContent = `Example: ${char.example}`;
    document.getElementById('modalDescription').textContent = char.desc;
    modal.style.display = 'block';
}

// Quiz
let currentQuestion = 0;
let score = 0;
let quizQuestions = [];

function initializeQuiz() {
    const startBtn = document.getElementById('startQuiz');
    const nextBtn = document.getElementById('nextQuestion');

    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', nextQuestion);
}

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    quizQuestions = generateQuizQuestions();

    document.getElementById('startQuiz').style.display = 'none';
    document.getElementById('nextQuestion').style.display = 'none';
    document.getElementById('quizResult').textContent = '';

    showQuestion();
}

function generateQuizQuestions() {
    const allChars = [...consonants, ...vowels];
    const questions = [];

    // Generate 10 questions
    for (let i = 0; i < 10; i++) {
        const correctChar = allChars[Math.floor(Math.random() * allChars.length)];
        const incorrectChars = allChars
            .filter(c => c.char !== correctChar.char)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3);

        const options = [correctChar, ...incorrectChars].sort(() => Math.random() - 0.5);

        questions.push({
            question: `What is the romanization of ${correctChar.char}?`,
            options: options.map(c => c.rom),
            correct: correctChar.rom,
            char: correctChar.char
        });
    }

    return questions;
}

function showQuestion() {
    if (currentQuestion >= quizQuestions.length) {
        showQuizResults();
        return;
    }

    const question = quizQuestions[currentQuestion];
    document.getElementById('quizQuestion').textContent = question.question;

    const optionsContainer = document.getElementById('quizOptions');
    optionsContainer.innerHTML = '';

    question.options.forEach(option => {
        const optionBtn = document.createElement('div');
        optionBtn.className = 'quiz-option';
        optionBtn.textContent = option;
        optionBtn.addEventListener('click', () => checkAnswer(option, question.correct, optionBtn));
        optionsContainer.appendChild(optionBtn);
    });

    document.getElementById('quizResult').textContent = '';
    document.getElementById('quizResult').className = 'quiz-result';
}

function checkAnswer(selected, correct, optionElement) {
    const allOptions = document.querySelectorAll('.quiz-option');
    allOptions.forEach(opt => opt.classList.add('disabled'));

    if (selected === correct) {
        score++;
        optionElement.classList.add('correct');
        document.getElementById('quizResult').textContent = 'Correct!';
        document.getElementById('quizResult').className = 'quiz-result correct';
    } else {
        optionElement.classList.add('incorrect');
        allOptions.forEach(opt => {
            if (opt.textContent === correct) {
                opt.classList.add('correct');
            }
        });
        document.getElementById('quizResult').textContent = `Incorrect! The correct answer is ${correct}`;
        document.getElementById('quizResult').className = 'quiz-result incorrect';
    }

    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {
        document.getElementById('nextQuestion').style.display = 'inline-block';
    } else {
        setTimeout(showQuizResults, 1500);
    }
}

function nextQuestion() {
    document.getElementById('nextQuestion').style.display = 'none';
    showQuestion();
}

function showQuizResults() {
    document.getElementById('quizQuestion').textContent = 'Quiz Complete!';
    document.getElementById('quizOptions').innerHTML = '';

    const percentage = (score / quizQuestions.length * 100).toFixed(0);
    let message = '';

    if (percentage >= 90) {
        message = 'Outstanding!';
    } else if (percentage >= 70) {
        message = 'Great job!';
    } else if (percentage >= 50) {
        message = 'Good effort!';
    } else {
        message = 'Keep practicing!';
    }

    document.getElementById('quizResult').innerHTML = `
        <div style="font-size: 2rem; margin: 2rem 0;">${message}</div>
        <div>You scored ${score} out of ${quizQuestions.length} (${percentage}%)</div>
    `;
    document.getElementById('quizResult').className = 'quiz-result';
    document.getElementById('startQuiz').style.display = 'inline-block';
    document.getElementById('nextQuestion').style.display = 'none';
}

// Syllable Builder
function initializeSyllableBuilder() {
    const initialSelect = document.getElementById('initialConsonant');
    const vowelSelect = document.getElementById('vowelSelect');
    const finalSelect = document.getElementById('finalConsonant');

    // Populate selects
    consonants.forEach(c => {
        const option = document.createElement('option');
        option.value = c.char;
        option.textContent = `${c.char} (${c.rom})`;
        initialSelect.appendChild(option.cloneNode(true));
        finalSelect.appendChild(option);
    });

    // Add "None" option for final consonant
    const noneOption = document.createElement('option');
    noneOption.value = '';
    noneOption.textContent = 'None';
    finalSelect.insertBefore(noneOption, finalSelect.firstChild);
    finalSelect.value = '';

    vowels.forEach(v => {
        const option = document.createElement('option');
        option.value = v.char;
        option.textContent = `${v.char} (${v.rom})`;
        vowelSelect.appendChild(option);
    });

    // Event listeners
    initialSelect.addEventListener('change', updateSyllable);
    vowelSelect.addEventListener('change', updateSyllable);
    finalSelect.addEventListener('change', updateSyllable);

    updateSyllable();
}

function updateSyllable() {
    const initial = document.getElementById('initialConsonant').value;
    const vowel = document.getElementById('vowelSelect').value;
    const final = document.getElementById('finalConsonant').value;

    if (!initial || !vowel) {
        document.getElementById('resultSyllable').textContent = '?';
        document.getElementById('resultRomanization').textContent = 'Select characters above';
        return;
    }

    // This is a simplified syllable builder
    // In reality, Korean syllable formation is more complex
    const syllable = combineSyllable(initial, vowel, final);
    document.getElementById('resultSyllable').textContent = syllable;

    // Get romanizations
    const initialRom = consonants.find(c => c.char === initial)?.rom.split('/')[0] || '';
    const vowelRom = vowels.find(v => v.char === vowel)?.rom || '';
    const finalRom = final ? consonants.find(c => c.char === final)?.rom.split('/')[1] || '' : '';

    document.getElementById('resultRomanization').textContent =
        `${initialRom}${vowelRom}${finalRom}`;
}

function combineSyllable(initial, vowel, final) {
    // Korean Unicode syllable formula
    // 가 starts at 0xAC00
    // Structure: (initial * 21 * 28) + (vowel * 28) + (final + 1) + 0xAC00

    const consonantList = ['ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ', 'ㅆ',
                           'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
    const vowelList = ['ㅏ', 'ㅐ', 'ㅑ', 'ㅒ', 'ㅓ', 'ㅔ', 'ㅕ', 'ㅖ', 'ㅗ', 'ㅘ', 'ㅙ',
                       'ㅚ', 'ㅛ', 'ㅜ', 'ㅝ', 'ㅞ', 'ㅟ', 'ㅠ', 'ㅡ', 'ㅢ', 'ㅣ'];
    const finalList = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ',
                       'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ',
                       'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];

    const initialIndex = consonantList.indexOf(initial);
    const vowelIndex = vowelList.indexOf(vowel);
    const finalIndex = finalList.indexOf(final);

    if (initialIndex === -1 || vowelIndex === -1 || finalIndex === -1) {
        return '?';
    }

    const code = 0xAC00 + (initialIndex * 21 * 28) + (vowelIndex * 28) + finalIndex;
    return String.fromCharCode(code);
}

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
