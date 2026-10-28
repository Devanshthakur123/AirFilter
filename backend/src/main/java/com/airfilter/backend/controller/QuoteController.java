package com.airfilter.backend.controller;

import com.airfilter.backend.entity.QuoteRequest;
import com.airfilter.backend.repository.QuoteRequestRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/quotes")
public class QuoteController {

    private final QuoteRequestRepository repo;

    public QuoteController(QuoteRequestRepository repo) {
        this.repo = repo;
    }

    @PostMapping
    public QuoteRequest submit(@RequestBody QuoteRequest request) {
        request.setId(null);
        return repo.save(request);
    }

    @GetMapping
    public List<QuoteRequest> getAll() {
        return repo.findAll();
    }
}