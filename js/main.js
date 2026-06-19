
// Функция для обновления времени
function upDateClock () {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const timeString = `${hours}:${minutes}`;
    const timeElement = document.querySelector('.welcome-section__time');
    if (timeElement) {
        timeElement.textContent = timeString;
    }
}

// функция для обновления приветствия
function upDateGreeting () {
    const now = new Date();
    const hour = now.getHours();
    let greeting;

    if (hour >= 6 && hour < 12) {
        greeting = "Доброе утро";
    } else if (hour >= 12 && hour < 18) {
        greeting = "Добрый день";
    } else if (hour >= 18 && hour < 22) {
        greeting = "Добрый вечер";
    } else {
        greeting = "Доброй ночи";
    }

    const greetingElement = document.querySelector('.welcome-section__greeting');
    if (greetingElement) {
        greetingElement.textContent = `${greeting}, Павел`;
    }
}
upDateClock();
upDateGreeting();
setInterval(() => {
    upDateClock();
}, 1000);


