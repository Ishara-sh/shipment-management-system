package com.example.shipmentapi.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "shipments")
public class Shipment {
    @Id
    private String id;
    private String sender;
    private String receiver;
    private String destination;
    private String status;

    public Shipment() {}

    public Shipment(String sender, String receiver, String destination, String status) {
        this.sender = sender;
        this.receiver = receiver;
        this.destination = destination;
        this.status = status;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getSender() { return sender; }
    public void setSender(String sender) { this.sender = sender; }
    public String getReceiver() { return receiver; }
    public void setReceiver(String receiver) { this.receiver = receiver; }
    public String getDestination() { return destination; }
    public void setDestination(String destination) { this.destination = destination; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
