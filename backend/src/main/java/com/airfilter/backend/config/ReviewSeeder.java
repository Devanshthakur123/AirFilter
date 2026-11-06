package com.airfilter.backend.config;

import com.airfilter.backend.entity.Review;
import com.airfilter.backend.repository.ReviewRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class ReviewSeeder implements CommandLineRunner {

    private final ReviewRepository repo;

    public ReviewSeeder(ReviewRepository repo) {
        this.repo = repo;
    }

    @Override
    public void run(String... args) {
        if (repo.count() > 0) return;

        repo.save(make("Kevin Wyatt", "/clients/kevin.jpg",
                "Look no further than here for all that you need, top service provided by Sam and Matt during the last 2 years. If they haven't got what you need they will do their best to find a solution."));
        repo.save(make("Philippa Jenkins", "/clients/philippa.jpg",
                "Just visited the shop for a tri walker for my 91 year old mum. Staff are very welcoming, amazing and extremely helpful. They helped mum pick out a walker and adjusted the brakes for her 5* service."));
        repo.save(make("Ernie Curl", "/clients/ernie.jpg",
                "The team helped us identify a suitable filtration solution for our industrial application. Their technical guidance, clear communication, and attention to our requirements made the selection process straightforward and helped us plan our filtration needs more effectively."));
    }

    private Review make(String name, String image, String message) {
        Review r = new Review();
        r.setName(name);
        r.setImageUrl(image);
        r.setRating(5);
        r.setMessage(message);
        return r;
    }
}