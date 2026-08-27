var isMonitoringActive = true;
var monitorInterval = null;

window.onload = function() {
    // Логика кнопки Стоп/Старт
    document.getElementById('toggle-btn').onclick = function() {
        var btn = document.getElementById('toggle-btn');
        var status = document.getElementById('status-text');
        if (isMonitoringActive) {
            clearInterval(monitorInterval);
            isMonitoringActive = false;
            btn.innerText = "Запустить"; btn.className = "btn-start";
            status.innerText = "ПРИОСТАНОВЛЕН"; status.style.color = "#ff0055";
        } else {
            monitorInterval = setInterval(updateMonitors, 2000);
            isMonitoringActive = true;
            btn.innerText = "Остановить"; btn.className = "btn-stop";
            status.innerText = "АКТИВЕН"; status.style.color = "#00ff66";
        }
    };

    monitorInterval = setInterval(updateMonitors, 2000);
};

function addLogToScreen(event) {
    var container = document.getElementById('log-container');
    var entry = document.createElement('div');
    entry.className = 'log-entry';
    entry.innerHTML = '[' + new Date().toLocaleTimeString() + '] УГРОЗА: <span style="color:#ff0055;font-weight:bold;">' + event.trafficType + '</span> | IP: ' + event.ipAddress + ' | Страна: ' + event.country + ' (' + event.latitude.toFixed(2) + ', ' + event.longitude.toFixed(2) + ')';
    container.insertBefore(entry, container.firstChild);
    if (container.children.length > 50) container.removeChild(container.lastChild);
}

function drawAttackOnMap(country) {
    var svgCanvas = document.getElementById('cyber-svg');
    if (!svgCanvas) return;

    var svgNs = "http://w3.org";
    var x = 450; var y = 200;

    // Привязываем круги строго к нарисованным в HTML блокам
    if (country === "Russia" || country === "Germany" || country === "Japan" || country === "China") {
        x = 500 + Math.random() * 200; y = 60 + Math.random() * 80;
    } else if (country === "USA") {
        x = 130 + Math.random() * 100; y = 80 + Math.random() * 60;
    } else if (country === "Brazil") {
        x = 190 + Math.random() * 70; y = 210 + Math.random() * 80;
    }

    var marker = document.createElementNS(svgNs, "circle");
    marker.setAttribute("cx", x); marker.setAttribute("cy", y);
    marker.setAttribute("r", "5"); marker.setAttribute("fill", "#ff0055");
    svgCanvas.appendChild(marker);

    var pulse = document.createElementNS(svgNs, "circle");
    pulse.setAttribute("cx", x); pulse.setAttribute("cy", y);
    pulse.setAttribute("r", "5"); pulse.setAttribute("fill", "none");
    pulse.setAttribute("stroke", "#ff0055"); pulse.setAttribute("stroke-width", "1.5");
    svgCanvas.appendChild(pulse);

    var r = 5; var op = 1;
    var anim = setInterval(function() {
        r += 2; op -= 0.05;
        if (r > 35) { clearInterval(anim); try { svgCanvas.removeChild(pulse); } catch(e){} }
        else { pulse.setAttribute("r", r); pulse.setAttribute("opacity", op); }
    }, 40);

    setTimeout(function() { try { svgCanvas.removeChild(marker); } catch(e){} }, 4000);
}

function updateMonitors() {
    fetch('/api/events')
        .then(function(res) { return res.json(); })
        .then(function(events) {
            events.forEach(function(event) {
                addLogToScreen(event);
                drawAttackOnMap(event.country);
            });
        })
        .catch(function(err) { console.log("Waiting backend..."); });
}
