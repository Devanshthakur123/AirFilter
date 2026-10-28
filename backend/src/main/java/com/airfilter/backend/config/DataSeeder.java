package com.airfilter.backend.config;

import com.airfilter.backend.entity.Product;
import com.airfilter.backend.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private final ProductRepository repo;

    public DataSeeder(ProductRepository repo) {
        this.repo = repo;
    }

    @Override
    public void run(String... args) {
        if (repo.count() > 0) return;

        String desc = "Ceiling module with gel-seal gasket designed for ultra-clean environments.";

        repo.save(make("AERO-U15 Terminal Module", "ULPA Filters", "HEPA/ULPA Elements",
                "Cleanrooms (ISO 1-8)", "H14", "Low Pressure Drop", "/product-items/filter-1.png", desc));
        repo.save(make("AERO-H13 Panel Filter", "HEPA Filters", "Panel & Pleated",
                "Pharmaceutical Suites", "H13", "Anti-Microbial Treatment", "/product-items/filter-2.png", desc));
        repo.save(make("AERO-M10 Molecular Filter", "Molecular Filters", "Molecular Filters",
                "Microelectronics Fab", "U15", "High Temperature (>120°C)", "/product-items/filter-3.png", desc));
        repo.save(make("AERO-P09 Pocket Filter", "Pocket Filters", "Pocket Filters",
                "Hospital Operating Theaters", "F9", "Low Pressure Drop,Anti-Microbial Treatment", "/product-items/filter-1.png", desc));
        repo.save(make("AERO-U16 Terminal Module", "ULPA Filters", "HEPA/ULPA Elements",
                "Cleanrooms (ISO 1-8)", "U16", "High Temperature (>120°C)", "/product-items/filter-2.png", desc));
        repo.save(make("AERO-H14 Panel Filter", "HEPA Filters", "Panel & Pleated",
                "Cleanrooms (ISO 1-8)", "H14", "Low Pressure Drop", "/product-items/filter-3.png", desc));
    }

    private Product make(String name, String category, String type, String app,
                         String cls, String features, String image, String desc) {
        Product p = new Product();
        p.setName(name);
        p.setCategory(category);
        p.setProductType(type);
        p.setApplication(app);
        p.setFilterClass(cls);
        p.setFeatures(features);
        p.setImageUrl(image);
        p.setDescription(desc);
        return p;
    }
}