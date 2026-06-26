//Секция задач
let tasks = [];

function loadTasks() {
    const stored = localStorage.getItem('tasks');
    if (stored) {
        tasks = JSON.parse(stored);
    } else {
        tasks = [];
    }
    renderTasks();
}

// сохранение в localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

//Отрисовка списка
function renderTasks() {
    const taskList = document.getElementById('tasks-list');
    taskList.innerHTML = '';
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = 'task-item';
        li.dataset.id = task.id;
        if (task.done) {
            li.classList.add('task-done');
        }


        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = task.text;

        const toggleBtn = document.createElement('button');
        toggleBtn.className = 'task-toggle';
        toggleBtn.textContent = '✓';

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'task-delete';
        deleteBtn.textContent = '✕';
        
        li.appendChild(span);
        li.appendChild(toggleBtn);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

// Вешаем обработчик событий на кнопки списков задач
document.getElementById('tasks-list').addEventListener('click', function(event) {
    const target = event.target;

    const taskItem = target.closest('.task-item');
    if (!taskItem) return;

    const id = Number(taskItem.dataset.id);

    // Если клик по кнопке удаления
    if (target.classList.contains('task-delete')) {
        deleteTask(id);
        return;
    }

    // // Если клик по кнопке переключения ИЛИ по самому тексту
    // if (target.classList.contains('task-toggle') || target.classList.contains('task-item')) {}
        toggleTask(id);

});

// Добавление задач
function addTask() {
    const input = document.getElementById('task-input');
    const text = input.value.trim();
    if(text === '') return;

    const newTask = {
        id: Date.now(),
        text: text,
        done: false
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();
    input.value = '';
}

// обработчики для добавления задач
document.getElementById('add-task-btn').addEventListener('click', addTask);
document.getElementById('task-input').addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
})


// Функция выполнения задачи
function toggleTask(id) {
    const task = tasks.find(task => task.id === id);
    if (task) {
        task.done = !task.done;
        saveTasks();
        renderTasks();
    } 
}

// Функция удаления задачи
function deleteTask(id) {
    const index = tasks.findIndex(task => task.id === id);
    if (index !== -1) {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
    }
}

renderTasks()

// Секция погоды
// Функция для обновления времени
function upDateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const timeString = `${hours}:${minutes}`;
    const timeElement = document.querySelector('.welcome-section__time');
    if (timeElement) {
        timeElement.textContent = timeString;
    }
}

// узнаем имя пользователя
function getUserName () {
    let name = localStorage.getItem('userName');
    if(!name) {
        name = promt('Добро пожаловать! Как вас зовут?', 'Гость');
        if(name === null || name.trim() === '') {
            name = 'Гость';
        }
        localStorage.setItem('userName', name);
    }
    return name;
}

// функция для обновления приветствия
function upDateGreeting() {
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
        const userName = getUserName();
        greetingElement.textContent = `${greeting}, ${userName}`;
    }
}

// получение координат
function getWeather() {
    if (!navigator.geolocation) {
        console.warn("Нет доступа к местоположению");
        return;
    }

    navigator.geolocation.getCurrentPosition(
        // Первая функция — успех
        function (position) {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            fetchWeather(lat, lon);
        },
        function (error) {
            console.error("Ошибка получения геолокации:", error.message);
        }
    );
}

// запрос к API
async function fetchWeather(lat, lon) {
    const apiKey = 'bae85499ff37b1729c4a104d1c87c962';
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=ru`;

    try {
        // Отправляем запрос и ждём ответ
        const response = await fetch(url);
        
        // Проверяем, успешен ли ответ 
        if (!response.ok) {
            throw new Error(`Ошибка HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        
        displayWeather(data);
    } catch (error) {
        console.error('Ошибка при получении погоды:', error);
        showWeatherError();
    }
}

// отображение данных
function displayWeather(data) {
    // Находим контейнер для виджета погоды
    const container = document.querySelector(".widget--weather");
    if (!container) return;

    // Извлекаем нужные поля из объекта data
    const city = data.name;
    const temp = Math.round(data.main.temp);
    const humidity = data.main.humidity;
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;
    
    // Формируем URL для иконки (OpenWeatherMap предоставляет их)
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    // Вставляем HTML-разметку в контейнер
    container.innerHTML = `
    <div class = "weather-info">
    <div class = "weather-header">
    <span class = "weather-city">${city}</span>
    <img src = "${iconUrl}" alt = "${description}" class = "weather-icon">
    </div>
    <div class = "weather-temp">${temp}</div>
    <div class = "weather-description">${description}</div>
            <div class = "weather-humidity">Влажность: ${humidity}%</div>
        </div>
        `;
}

// Отображение ошибки
function showWeatherError() {
    const container = document.querySelector(".widget--weather");
    if(container) {
        container.innerHTML = `<p>🌧 Не удалось загрузить погоду. Проверьте интернет или ключ API.</p>`;
    }
}

upDateClock();
upDateGreeting();
setInterval(() => {
    upDateClock();
}, 1000);
getWeather();

// получение цитат
async function getRandomQuote() {
    const apiKey = 'Pz9zahc2UbjvSOON90EDson39Al7d6KqXugqDaE0';
    const url = `https://api.api-ninjas.com/v2/randomquotes?categories=success,wisdom`;
    try {
        const response = await fetch(url, {
            headers: {
                'X-Api-Key': apiKey}
            });
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
            const quote = data[0];
            return { text: quote.quote, author: quote.author };
        } else {
            throw new Error('Нет цитат');
        }
    } catch (error) {
        console.error('Ошибка получения цитаты:', error);
        return { text: 'Что-то пошло не так', author: 'Неизвестный автор' };
    }
}

// отображение цитат
function displayQuote(quote) {
    document.getElementById('quote-text').textContent = quote.text;
    document.getElementById('quote-author').textContent = quote.author;
}

// запуск цитаты 
async function loadQuote() {
    const quote = await getRandomQuote();
    displayQuote(quote);
}

loadQuote();
document.getElementById('refresh-quote').addEventListener('click', loadQuote);