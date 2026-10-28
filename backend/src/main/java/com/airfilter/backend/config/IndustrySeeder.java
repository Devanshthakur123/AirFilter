package com.airfilter.backend.config;

import com.airfilter.backend.entity.*;
import com.airfilter.backend.repository.IndustryRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class IndustrySeeder implements CommandLineRunner {

    private final IndustryRepository repo;

    public IndustrySeeder(IndustryRepository repo) {
        this.repo = repo;
    }

    @Override
    public void run(String... args) {
        seed("airports", "AIRPORT", "Airport", new String[]{
                "Aircraft Emissions", "Vehicle Exhaust", "Unpleasant Odors", "Indoor Air Pollution"});
        seed("data-centers", "DATA CENTERS / TELECOM", "Data Center", generic());
        seed("semiconductor", "SEMICONDUCTOR", "Semiconductor", generic());
        seed("hospitals", "HOSPITALS", "Hospital", generic());
        seed("pharmaceutical", "PHARMACEUTICAL", "Pharmaceutical", generic());
        seed("offices", "OFFICE BUILDINGS", "Office Building", generic());
        seed("residential", "RESIDENTIAL", "Residential", generic());
        seed("manufacturing", "MANUFACTURING", "Manufacturing", generic());
    }

    private String[] generic() {
        return new String[]{"Challenge One", "Challenge Two", "Challenge Three", "Challenge Four"};
    }

    private void seed(String slug, String title, String area, String[] challenges) {
        if (repo.findBySlug(slug).isPresent()) return;

        Industry i = new Industry();
        i.setSlug(slug);
        i.setTitle(title);
        i.setBannerText("No matter where you go, Purafil is there. Our specialty is the design and manufacture of filtration solutions to improve air quality and protect people and environments from contaminants.");
        i.setBannerImage("/industry/airports/banner.jpg");

        i.setChallengeLabel("THE CHALLENGE");
        i.setChallengeHeading("Air Quality Challenges Beyond the Terminal");
        i.setChallengeText("Aircraft emissions, vehicle exhaust and airport operations can introduce unwanted pollutants and odors into " + area.toLowerCase() + " environments, directly affecting passenger wellness and infrastructure longevity.");
        i.setChallengeImage("/industry/airports/challenge.jpg");
        i.setNoteText("Cleaner air starts with understanding the source.");

        i.setSolutionLabel("SYSTEMS & PRODUCTS");
        i.setSolutionHeading("Engineered Filtration for " + area + " Environments");
        i.setSolutionText("Advanced filtration technologies designed to help control particulate and gaseous pollutants, odors and other airborne contaminants.");
        i.setStandardsText("ISO 16890 & EN 1822 Compliant");

        i.setCtaLabel("GET IN TOUCH");
        i.setCtaHeading("Ready to Improve " + area + " Air Quality?");
        i.setCtaText("Talk to our specialists to find the right filtration solution for your " + area.toLowerCase() + " environment.");
        i.setCtaImage("/industry/airports/cta.jpg");

        for (int n = 0; n < challenges.length; n++) {
            IndustryChallenge c = new IndustryChallenge();
            c.setSortOrder(n + 1);
            c.setIconUrl("/industry/icons/icon-" + (n + 1) + ".png");
            c.setTitle(challenges[n]);
            i.getChallenges().add(c);
        }

        i.getSolutions().add(sol(1, "Purafil Side Access (PSA)",
                "The PSA is designed to remove both particulate and gaseous pollutants for contaminant control. Connected with a new or existing HVAC system, a full range of sizes controls odor, corrosion, and air pollutants for a variety of indoor settings.",
                "/industry/airports/solution-1.jpg", "Chemical filtration, Odor control, Low pressure drop"));
        i.getSolutions().add(sol(2, "Select CP Blend",
                "A blend of Select and activated carbon media. Removes sulfur oxides and other odorous pollutants from makeup air. Automobiles and other sources of fossil fuel combustion produce these pollutants.",
                "/industry/airports/solution-2.jpg", "Chemical filtration, Odor control, Low pressure drop"));
        i.getSolutions().add(sol(3, "PuraGRID",
                "The PuraGRID is a modern new filter design that supplies a large amount of chemical filtration with a minimal amount of pressure drop. This filter offers increased operational performance and energy savings for many indoor applications.",
                "/industry/airports/solution-3.jpg", "Odor reduction, Exhaust pollutant control, Improved indoor air quality"));

        repo.save(i);
    }

    private IndustrySolution sol(int order, String title, String desc, String img, String tags) {
        IndustrySolution s = new IndustrySolution();
        s.setSortOrder(order);
        s.setTitle(title);
        s.setDescription(desc);
        s.setImageUrl(img);
        s.setTags(tags);
        return s;
    }
}