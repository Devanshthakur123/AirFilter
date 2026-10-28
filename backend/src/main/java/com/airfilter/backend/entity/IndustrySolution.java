package com.airfilter.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class IndustrySolution {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private int sortOrder;
    private String title;
    @Column(columnDefinition = "TEXT") private String description;
    private String imageUrl;
    private String tags;      // "Chemical filtration, Odor control, Low pressure drop"
}