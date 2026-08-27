/**
 * Модуль симуляции киберактивности
 */
class MatrixSimulation {
    constructor() {
        this.logTemplates = [
            "[INFO] Connection routed via proxy node: ",
            "[WARN] Port scan detected on cluster ",
            "[SUCCESS] Handshake established with sub-grid ",
            "[ERROR] Intrusion attempt blocked at sector ",
            "[INFO] Synchronizing encrypted ledger #0"
        ];
    }

    // Инициализация симуляции
    start() {
        // Запуск логов
        setInterval(() => this.generateLog(), 1500);
        // Запуск шкал загрузки и пинга
        setInterval(() => this.updateMetrics(), 2500);
        // Запуск генерации точек атак
        setInterval(() => this.spawnAttackDot(), 1800);
    }

    // Текстовые логи в правую консоль
    generateLog() {
        const logConsole = document.getElementById('log-console');
        if (!logConsole) return;

        const time = new Date().toLocaleTimeString();
        const randomIdx = Math.floor(Math.random() * this.logTemplates.length);
        const sector = Math.floor(Math.random() * 900 + 100);

        const text = `${this.logTemplates[randomIdx]}${sector}`;
        const line = document.createElement('div');
        line.className = 'log-line';
        line.textContent = `[${time}] ${text}`;

        if (text.includes('ERROR') || text.includes('WARN')) {
            line.classList.add('neon-red');
        }

        logConsole.appendChild(line);

        if (logConsole.children.length > 18) {
            logConsole.removeChild(logConsole.firstChild);
        }
    }

    // Анимация шкал в левом виджете + расчет пинга
    updateMetrics() {
        const cpuBar = document.getElementById('cpu-bar');
        const cpuText = document.getElementById('cpu-text');
        const netBar = document.getElementById('net-bar');
        const netText = document.getElementById('net-text');
        const pingText = document.getElementById('ping-text');

        // Обновление шкал процессора
        if (cpuBar && cpuText) {
            const cpuVal = Math.floor(Math.random() * 30) + 40;
            cpuBar.style.width = `${cpuVal}%`;
            cpuText.textContent = `${cpuVal}%`;
        }

        // Обновление шкал сети
        if (netBar && netText) {
            const netVal = Math.floor(Math.random() * 40) + 15;
            netBar.style.width = `${netVal}%`;
            netText.textContent = `${netVal}%`;
        }

        // ДОБАВЛЕНО: Расчет прыжков задержки пинга
        if (pingText) {
            // Генерируем случайную задержку от 16 до 35 мс
            const randomPing = Math.floor(Math.random() * 20) + 16;
            pingText.textContent = `${randomPing} ms`;

            // Если пинг условно "подскочил" выше 30мс, подсвечиваем предупреждающим цветом
            pingText.style.color = randomPing > 30 ? '#ffcc00' : '#00ff66';
        }
    }

    // Спавн точек атак на SVG карте
    spawnAttackDot() {
        // Подключаемся к общему классу .dots для стабильности отображения
        const dotsContainer = document.querySelector('#cyber-svg .dots') || document.getElementById('dots-container');
        if (!dotsContainer) return;

        const x = Math.floor(Math.random() * 800) + 50;
        const y = Math.floor(Math.random() * 350) + 80;

        const circle = document.createElementNS("http://w3.org", "circle");
        circle.setAttribute("cx", x);
        circle.setAttribute("cy", y);
        circle.setAttribute("r", "3");
        circle.setAttribute("class", "attack-dot");

        dotsContainer.appendChild(circle);

        setTimeout(() => {
            if (circle.parentNode) circle.remove();
        }, 4000);
    }
}

// Запускаем симуляцию автоматически после загрузки скрипта
document.addEventListener("DOMContentLoaded", () => {
    const simulator = new MatrixSimulation();
    simulator.start();
});
