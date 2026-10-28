package com.airfilter.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.Fetch;
import org.hibernate.annotations.FetchMode;
import java.util.ArrayList;
import java.util.List;

@Entity
@Data
public class Industry {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String slug;            // airports, hospitals, offices...

    private String title;           // AIRPORT
    @Column(columnDefinition = "TEXT") private String bannerText;
    private String bannerImage;

    private String challengeLabel;  // THE CHALLENGE
    private String challengeHeading;
    @Column(columnDefinition = "TEXT") private String challengeText;
    private String challengeImage;
    @Column(columnDefinition = "TEXT") private String noteText;

    private String solutionLabel;   // SYSTEMS & PRODUCTS
    private String solutionHeading;
    @Column(columnDefinition = "TEXT") private String solutionText;
    private String standardsText;   // ISO 16890 & EN 1822 Compliant

    private String ctaLabel;        // GET IN TOUCH
    private String ctaHeading;
    @Column(columnDefinition = "TEXT") private String ctaText;
    private String ctaImage;

    @OneToMany(cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    @JoinColumn(name = "industry_id")
    @OrderBy("sortOrder")
    @Fetch(FetchMode.SUBSELECT)
    private List<IndustryChallenge> challenges = new ArrayList<>();

    @OneToMany(cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    @JoinColumn(name = "industry_id")
    @OrderBy("sortOrder")
    @Fetch(FetchMode.SUBSELECT)
    private List<IndustrySolution> solutions = new ArrayList<>();
}