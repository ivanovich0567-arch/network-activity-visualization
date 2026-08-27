document.addEventListener('DOMContentLoaded', () => {
    // Находим контейнер для точек внутри SVG-карты
    const dotsContainer = document.querySelector('#cyber-svg .dots');

    // Находим консоль логов из правого виджета
    const logConsole = document.getElementById('log-console');

    /**
     * Рисует точку атаки на карте и отправляет запись в лог-панель.
     */
    function drawAttack(lon, lat, country = "UNKNOWN", description = "Infiltration attempt") {
        if (!isFinite(lat) || !isFinite(lon)) return; // Защита от NaN

        const scaleX = 900 / 360;
        const scaleY = 500 / 180;

        let x = ((lon + 180) * scaleX);
        let y = ((-lat + 90) * scaleY); // Инвертирование широты

        x = (x * 0.81) + 85;  // Сжимаем по ширине и сдвигаем вправо
        y = (y * 0.72) + 65;  // Сжимаем по высоте и сдвигаем вниз

        // Создаём круг
        const dot = document.createElementNS('http://w3.org', 'circle');
        dot.setAttribute('cx', x);
        dot.setAttribute('cy', y);
        dot.setAttribute('r', Math.random() > 0.7 ? 5 : 3); // Случайный размер узла атаки
        dot.setAttribute('fill', '#FF0055'); // Хакерский ярко-красный цвет
        dot.setAttribute('class', 'attack-dot');

        if (dotsContainer) {
            dotsContainer.appendChild(dot);
        }

        // Вывод реальной атаки в правый виджет логов
        if (logConsole) {
            const time = new Date().toLocaleTimeString();
            const logLine = document.createElement('div');
            logLine.className = 'log-line neon-red';
            logLine.textContent = `[${time}] [ATTACK] [${country}] ${description} (Lat:${lat.toFixed(2)}, Lon:${lon.toFixed(2)})`;

            logConsole.appendChild(logLine);

            if (logConsole.children.length > 18) {
                logConsole.removeChild(logConsole.firstChild);
            }
            logConsole.scrollTop = logConsole.scrollHeight;
        }

        // Автоматическое удаление точки через 5 секунд
        setTimeout(() => {
            if (dot.parentNode) {
                dot.remove();
            }
        }, 5000);
    }

    // Загружаем данные атак с бэкенда Spring Boot
    fetch('/api/events')
        .then(res => res.json())
        .then(events => {
            events.forEach((event, index) => {
                setTimeout(() => {
                    drawAttack(
                        event.longitude,
                        event.latitude,
                        event.country || "SRC_IP_HIDDEN",
                        event.description || "Malicious Packet"
                    );
                }, index * 250);
            });
        })
        .catch(err => console.error("Ошибка загрузки точек атак с бэкенда:", err));


    // --- ИНТЕРАКТИВНЫЙ КЛИК ПО МАТЕРИКАМ (С ЗАЩИТОЙ ОТ ПЕРЕХВАТА) ---
    // Ищем пути строго внутри SVG, игнорируя любые сторонние плагины и переводчики
    const mapPaths = document.querySelectorAll('#cyber-svg .cyber-map path');

    mapPaths.forEach((path, index) => {
        // Добавляем стиль указателя, чтобы было видно, что элемент кликабельный
        path.style.pointerEvents = 'auto';

        path.addEventListener('click', (event) => {
            // Останавливаем дальнейшее всплытие клика, чтобы сторонние плагины его не забирали
            event.stopPropagation();
            event.preventDefault();

            const sectorNames = [
                "Северная Америка", "Гренландия", "Южная Америка",
                "Африка (Континент)", "Мадагаскар", "Евразия",
                "Исландия", "Великобритания", "Ирландия",
                "Япония", "Сахалин", "Индонезия (Запад)",
                "Индонезия (Центр)", "Индонезия (Юг)", "Филиппины",
                "Австралия", "Новая Зеландия"
            ];

            const sector = sectorNames[index] || `Сектор Мониторинга #${index}`;
            const threats = Math.floor(Math.random() * 200) + 50;
            const integrity = (Math.random() * 15 + 80).toFixed(1);

            alert(
                `[ GEO-SPATIAL MONITORING SUB-SYSTEM ]\n` +
                `--------------------------------------------------------\n` +
                `АНАЛИЗ СЕКТОРА: ${sector.toUpperCase()}\n` +
                `Текущий статус: АНОМАЛЬНАЯ АКТИВНОСТЬ\n` +
                `Зафиксировано инцидентов (24ч): ${threats}\n` +
                `Целостность периметра: ${integrity}%\n` +
                `--------------------------------------------------------\n` +
                `Рекомендация: Проверить правила фильтрации пограничных шлюзов.`
            );
        });
    });
});
