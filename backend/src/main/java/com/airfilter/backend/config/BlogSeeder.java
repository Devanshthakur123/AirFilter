package com.airfilter.backend.config;

import com.airfilter.backend.entity.BlogPost;
import com.airfilter.backend.repository.BlogPostRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class BlogSeeder implements CommandLineRunner {

    private final BlogPostRepository repo;

    public BlogSeeder(BlogPostRepository repo) {
        this.repo = repo;
    }

    @Override
    public void run(String... args) {
        if (repo.count() > 0) return;

        String hepa = """
## What Is HEPA Filtration?

High Efficiency Particulate Air (HEPA) filtration is a critical technology used in environments where air quality is paramount. Originally developed during the Manhattan Project to capture radioactive particles, HEPA filters are now standard in cleanrooms, pharmaceutical manufacturing, healthcare facilities, and high-tech manufacturing.

It's a common misconception that HEPA filters act simply like a sieve, where particles smaller than the mesh size pass through. In reality, modern filtration media relies on complex fluid dynamics and multiple capture mechanisms to trap particulate matter across a wide spectrum of sizes.

## How HEPA Filters Work

HEPA filters consist of randomly arranged borosilicate glass or synthetic microfibers. When air flows through this dense matrix, particles are captured via four primary mechanisms, depending on their size and velocity.

## Understanding Filtration Efficiency

Efficiency is measured at the Most Penetrating Particle Size (MPPS). Particles larger than 0.3 microns are easily captured by impaction and interception, while particles significantly smaller are highly susceptible to Brownian motion, causing them to collide with fibers via diffusion. Thus, a filter rated at 99.97% for 0.3-micron particles is actually more efficient for particles both larger and smaller than that specific size.

## Pressure Drop & Airflow

Pressure drop (often referred to as resistance to airflow) is a critical engineering consideration. As the filter captures particulate matter over time, resistance increases. To maintain the required airflow (CFM), the HVAC system's blower must work harder, consuming more energy.

Designing an effective filtration system requires balancing the need for high efficiency with acceptable pressure drop and energy consumption limits. Deep-pleat designs and extended media surface areas are common strategies to reduce initial resistance and extend filter life.
""";

        String sample = """
## Overview

This article explains the key points engineers should consider when planning and maintaining air filtration systems for critical environments.

## Why It Matters

Clean air directly affects product quality, worker safety and regulatory compliance. Choosing the right filter class and replacing it on schedule keeps systems efficient and costs predictable.
""";

        repo.save(make("understanding-hepa-filtration",
                "Understanding HEPA Filtration: Efficiency, Pressure Drop & Performance",
                "Technology", "September 02, 2026", "6 min read", "/blog/hepa-detail.jpg", hepa));
        repo.save(make("select-right-air-filter",
                "How to Select the Right Air Filter for Your Application",
                "Technology", "August 2026", "4 min read", "/blog/blog1.jpg", sample));
        repo.save(make("air-quality-pharmaceutical",
                "Why Air Quality Matters in Pharmaceutical Manufacturing",
                "Industry", "August 2026", "5 min read", "/blog/blog2.jpg", sample));
        repo.save(make("hepa-vs-ulpa",
                "HEPA vs ULPA: Understanding the Difference",
                "Engineering", "July 2026", "7 min read", "/blog/blog3.jpg", sample));
    }

    private BlogPost make(String slug, String title, String category, String date,
                          String read, String image, String content) {
        BlogPost b = new BlogPost();
        b.setSlug(slug);
        b.setTitle(title);
        b.setCategory(category);
        b.setPublishedOn(date);
        b.setReadTime(read);
        b.setImageUrl(image);
        b.setContent(content);
        return b;
    }
}