package org.example.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "network_events")
public class NetworkEvent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String ipAddress;
    private String country;
    private double latitude;  // Широта
    private double longitude; // Долгота
    private String trafficType; // Тип угрозы
    private LocalDateTime timestamp;

    public NetworkEvent() {}

    public NetworkEvent(String ipAddress, String country, double latitude, double longitude, String trafficType, LocalDateTime timestamp) {
        this.ipAddress = ipAddress;
        this.country = country;
        this.latitude = latitude;
        this.longitude = longitude;
        this.trafficType = trafficType;
        this.timestamp = timestamp;
    }

    public Long getId() { return id; }
    public String getIpAddress() { return ipAddress; }
    public String getCountry() { return country; }
    public double getLatitude() { return latitude; }
    public double getLongitude() { return longitude; }
    public String getTrafficType() { return trafficType; }
    public LocalDateTime getTimestamp() { return timestamp; }
}
