package com.airfilter.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Review {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String imageUrl;      // "/clients/kevin.png"
    private Integer rating = 5;   // 1 se 5 stars

    @Column(length = 2000)
    private String message;
}