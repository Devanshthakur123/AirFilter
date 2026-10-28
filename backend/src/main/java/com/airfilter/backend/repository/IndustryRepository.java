package com.airfilter.backend.repository;

import com.airfilter.backend.entity.Industry;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface IndustryRepository extends JpaRepository<Industry, Long> {
    Optional<Industry> findBySlug(String slug);
}