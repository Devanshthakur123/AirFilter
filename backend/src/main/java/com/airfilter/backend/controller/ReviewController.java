package com.airfilter.backend.controller;

import com.airfilter.backend.entity.Review;
import com.airfilter.backend.repository.ReviewRepository;
import org.springframework.data.domain.Sort;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    private final ReviewRepository repo;

    public ReviewController(ReviewRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Review> getAll() {
        return repo.findAll(Sort.by("id"));
    }
}