package org.example;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.security.servlet.SecurityAutoConfiguration;

// Исключаем автоконфигурацию безопасности, чтобы форма входа больше никогда не появлялась
@SpringBootApplication(exclude = { SecurityAutoConfiguration.class })
public class NetworkMonitoringApplication {

    public static void main(String[] args) {
        SpringApplication.run(NetworkMonitoringApplication.class, args);
    }
}
