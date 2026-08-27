package org.example.controller;

import org.example.model.NetworkEvent;
import org.example.repository.NetworkEventRepository;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Random;



@RestController
@RequestMapping("/api/events")
@CrossOrigin(origins = "*")
public class NetworkEventController {

    private final NetworkEventRepository repository;
    private final Random random = new Random();

    public NetworkEventController(NetworkEventRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<NetworkEvent> getAllEvents() {
        // Генерируем новую точку при каждом запросе от карты
        generateMockEvent();
        return repository.findAll();
    }

    private void generateMockEvent() {
        String[] countries = {"Russia", "USA", "China", "Germany", "Brazil", "Japan"};
        double[][] coords = {
                {55.7558, 37.6173},  // Москва
                {40.7128, -74.0060}, // Нью-Йорк
                {39.9042, 116.4074}, // Пекин
                {52.5200, 13.4050},  // Берлин
                {-23.5505, -46.6333}, // Сан-Паулу
                {35.6762, 139.6503}  // Токио
        };
        String[] threats = {"DDOS_ATTACK", "MALWARE_DETECTION", "PHISHING_ATTEMPT", "SQL_INJECTION"};

        int index = random.nextInt(countries.length);

        // Вносим небольшую случайную погрешность в координаты, чтобы точки не накладывались ровно друг на друга
        double randomLat = coords[index][0] + (random.nextDouble() - 0.5) * 2;
        double randomLng = coords[index][1] + (random.nextDouble() - 0.5) * 2;

        NetworkEvent event = new NetworkEvent(
                "192.168." + random.nextInt(255) + "." + random.nextInt(255),
                countries[index],
                randomLat,
                randomLng,
                threats[random.nextInt(threats.length)],
                LocalDateTime.now()
        );
        repository.save(event);
    }
}

