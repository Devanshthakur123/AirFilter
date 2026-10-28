package com.airfilter.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class IndustryChallenge {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private int sortOrder;
    private String iconUrl;   // /industry/icons/icon-1.png
    private String title;     // Aircraft Emissions
}