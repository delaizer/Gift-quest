
const levels = [
    {
        question: "Що завжди приходить після ночі?",
        answers: ["ранок"],
        emoji: "🌅"
    },
    {
        question: "Що можна побачити в небі вночі, але неможливо доторкнутися?",
        answers: ["зорі", "зірки"],
        emoji: "⭐"
    },
    {
        question: "Яка планета відома як Червона планета?",
        answers: ["марс"],
        emoji: "🪐"
    },
    {
        question: "Що стає більшим, коли ним діляться з іншими?",
        answers: ["щастя"],
        emoji: "💗"
    },
    {
        question: "Що робить навіть звичайний день особливим?",
        answers: ["посмішка", "усмішка"],
        emoji: "🌸"
    }
];

const gifts = [
    { emoji: "💝", name: "Серце" },
    { emoji: "🧸", name: "Ведмедик" },
    { emoji: "🎁", name: "Подарунок" },
    { emoji: "🌹", name: "Троянда" },
    { emoji: "🎂", name: "Торт" },
    { emoji: "💐", name: "Букет" },
    { emoji: "🚀", name: "Ракета" }
];

let currentLevel = 0;

const welcome = document.getElementById("welcome");
const game = document.getElementById("game");
const reward = document.getElementById("reward");

const startBtn = document.getElementById("startBtn");
const checkBtn = document.getElementById("checkBtn");
const restartBtn = document.getElementById("restartBtn");

const question = document.getElementById("question");
const answerInput = document.getElementById("answerInput");
const message = document.getElementById("message");

const levelText = document.getElementById("levelText");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");

const levelEmoji = document.getElementById("levelEmoji");

function showScreen(screen) {
    welcome.classList.add("hidden");
    game.classList.add("hidden");
    reward.classList.add("hidden");

    screen.classList.remove("hidden");
}

function startGame() {
    currentLevel = 0;

    showScreen(game);
    loadLevel();
}

function loadLevel() {
    const level = levels[currentLevel];

    question.textContent = level.question;
    levelEmoji.textContent = level.emoji;

    levelText.textContent =
        `Рівень ${currentLevel + 1} / ${levels.length}`;

    const progress = (currentLevel / levels.length) * 100;

    progressBar.style.width = `${progress}%`;
    progressText.textContent = `${progress}%`;

    answerInput.value = "";
    message.textContent = "";

    answerInput.focus();
}

function checkAnswer() {
    const userAnswer = answerInput.value
        .trim()
        .toLowerCase()
        .replace(/[’‘`]/g, "'");

    if (!userAnswer) {
        message.textContent = "Спочатку введи відповідь 💗";
        message.style.color = "#c16b9b";
        return;
    }

    const correctAnswers = levels[currentLevel].answers;

    if (correctAnswers.includes(userAnswer)) {
        message.textContent = "Правильно! Чудова робота ✨";
        message.style.color = "#639b7b";

        currentLevel++;

        setTimeout(() => {
            if (currentLevel < levels.length) {
                loadLevel();
            } else {
                showReward();
            }
        }, 900);

    } else {
        message.textContent = "Не зовсім... Спробуй ще раз 💫";
        message.style.color = "#c16b9b";
    }
}

function showReward() {
    showScreen(reward);

    progressBar.style.width = "100%";
    progressText.textContent = "100%";

    const randomIndex = secureRandomIndex(gifts.length);
    const selectedGift = gifts[randomIndex];

    document.getElementById("gift").textContent =
        selectedGift.emoji;

    document.getElementById("giftName").textContent =
        selectedGift.name;
}

// Рівномірний випадковий вибір подарунка
function secureRandomIndex(max) {
    const range = 2 ** 32;
    const limit = range - (range % max);
    const randomValues = new Uint32Array(1);

    let value;

    do {
        crypto.getRandomValues(randomValues);
        value = randomValues[0];
    } while (value >= limit);

    return value % max;
}

function restartGame() {
    currentLevel = 0;
    showScreen(welcome);
}

startBtn.addEventListener("click", startGame);
checkBtn.addEventListener("click", checkAnswer);
restartBtn.addEventListener("click", restartGame);

answerInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        checkAnswer();
    }
});

// Створення декоративних зірочок
function createStars() {
    const starsContainer = document.getElementById("stars");

    for (let i = 0; i < 45; i++) {
        const star = document.createElement("span");

        star.className = "star";
        star.textContent = "✦";

        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;

        star.style.fontSize =
            `${Math.random() * 12 + 7}px`;

        star.style.animationDelay =
            `${Math.random() * 3}s`;

        starsContainer.appendChild(star);
    }
}

createStars();
