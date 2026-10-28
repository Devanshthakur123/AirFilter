package com.airfilter.backend.controller;

import com.airfilter.backend.entity.Industry;
import com.airfilter.backend.repository.IndustryRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/industries")
public class IndustryController {

    private final IndustryRepository repo;

    public IndustryController(IndustryRepository repo) {
        this.repo = repo;
    }

    @GetMapping("/{slug}")
    public ResponseEntity<Industry> getOne(@PathVariable String slug) {
        return repo.findBySlug(slug)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}