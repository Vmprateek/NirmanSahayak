package com.style.nirmansahayak.model;

import java.util.List;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Data;
@Data
@Entity
public class ServiceName {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;   
    private String serviceName;
    private List<String> serviceImageUrl; 
}

