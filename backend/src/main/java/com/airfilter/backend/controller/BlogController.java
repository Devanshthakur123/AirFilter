package com.airfilter.backend.controller;

import com.airfilter.backend.entity.BlogPost;
import com.airfilter.backend.repository.BlogPostRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/blogs")
public class BlogController {

    private final BlogPostRepository repo;

    public BlogController(BlogPostRepository repo) {
        this.repo = repo;
    }

    // /api/blogs?page=0&size=6  (naya blog pehle)
    @GetMapping
    public Page<BlogPost> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "6") int size) {
        return repo.findAll(PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "id")));
    }

    // /api/blogs/understanding-hepa-filtration  ya  /api/blogs/5
    @GetMapping("/{key}")
    public ResponseEntity<BlogPost> getOne(@PathVariable String key) {
        Optional<BlogPost> found = repo.findBySlug(key);
        if (found.isEmpty() && key.matches("\\d+")) {
            found = repo.findById(Long.parseLong(key));
        }
        return found.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public BlogPost add(@RequestBody BlogPost post) {
        post.setId(null);
        return repo.save(post);
    }

    @PutMapping("/{id}")
    public ResponseEntity<BlogPost> update(@PathVariable Long id, @RequestBody BlogPost in) {
        return repo.findById(id).map(p -> {
            p.setSlug(in.getSlug());
            p.setTitle(in.getTitle());
            p.setCategory(in.getCategory());
            p.setPublishedOn(in.getPublishedOn());
            p.setReadTime(in.getReadTime());
            p.setImageUrl(in.getImageUrl());
            p.setContent(in.getContent());
            return ResponseEntity.ok(repo.save(p));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}