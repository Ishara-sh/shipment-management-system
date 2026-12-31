package com.example.shipmentapi.repository;

import com.example.shipmentapi.model.Shipment;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ShipmentRepository extends MongoRepository<Shipment, String> {
}
