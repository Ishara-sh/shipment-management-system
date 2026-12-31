package com.example.shipmentapi;

import com.example.shipmentapi.model.Shipment;
import com.example.shipmentapi.repository.ShipmentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class ShipmentApiApplication {

    public static void main(String[] args) {
        SpringApplication.run(ShipmentApiApplication.class, args);
    }

    @Bean
    CommandLineRunner seedData(ShipmentRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                repository.save(new Shipment(
                        "Sandip Perera",
                        "Navod Gunasinghe",
                        "Colombo",
                        "PENDING"));

                repository.save(new Shipment(
                        "Amara Senarath",
                        "Dilini Fernando",
                        "Singapore",
                        "IN_TRANSIT"));

                repository.save(new Shipment(
                        "Ruwan Jayasuriya",
                        "Kasun Silva",
                        "Dubai",
                        "DELIVERED"));
            }
        };
    }
}