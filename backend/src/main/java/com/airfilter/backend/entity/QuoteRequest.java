package com.airfilter.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Data
public class QuoteRequest {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String email;
    private String phone;
    private String industry;

    @Column(length = 2000)
    private String requirement;

    private LocalDateTime createdAt = LocalDateTime.now();
}