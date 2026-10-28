package com.airfilter.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class ProductSpec {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String specType;     // "KEY" (upar wali chhoti table) ya "TECH" (Technical Specifications)
    private String label;        // Parameter
    @Column(length = 500)
    private String detail;       // Specification Details
    private String standard;     // Testing Standard (sirf TECH me)
    private Integer sortOrder;
}