package com.airfilter.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.util.ArrayList;
import java.util.List;

@Entity
@Data
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String category;
    private String productType;
    private String application;
    private String filterClass;
    private String features;
    private String imageUrl;

    @Column(length = 2000)
    private String description;

    // Detail page ke liye
    private String modelNumber;                // "DPH-H14"
    @Column(length = 1000)
    private String gallery;                    // "/a.jpg,/b.jpg,/c.jpg" (comma se alag)
    private String brochureUrl;                // "/brochures/brochure.pdf"
    private String certification;              // "ISO 9001 Quality Assured • ..."

    @OneToMany(cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    @JoinColumn(name = "product_id")
    @OrderBy("sortOrder ASC")
    private List<ProductSpec> specs = new ArrayList<>();
}