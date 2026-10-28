package com.airfilter.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class BlogPost {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String slug;          // URL: /blog/understanding-hepa-filtration

    private String title;
    private String category;      // "Technology"
    private String publishedOn;   // "September 02, 2026"
    private String readTime;      // "6 min read"
    private String imageUrl;      // "/blog/hepa-detail.jpg"

    @Column(columnDefinition = "TEXT")
    private String content;       // "## Heading" = heading, baaki paragraph
}