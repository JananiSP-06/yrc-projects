package com.disasterready.entity;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OrderBy;
import jakarta.persistence.Table;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "disasters")
public class Disaster {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name", nullable = false, unique = true, length = 120)
    private String name;

    @Column(name = "slug", nullable = false, unique = true, length = 120)
    private String slug;

    @Column(name = "description", nullable = false, columnDefinition = "TEXT")
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(name = "category", nullable = false, length = 20)
    private DisasterCategory category;

    /** Frontend illustration key. "svg:floods" means the frontend's built-in cartoon for the slug "floods". */
    @Column(name = "illustration_url", nullable = false, length = 255)
    private String illustrationUrl;

    @OneToMany(mappedBy = "disaster", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("displayOrder ASC")
    private List<DisasterSection> sections = new ArrayList<>();

    protected Disaster() {
    }

    public Disaster(String name, String slug, String description, DisasterCategory category, String illustrationUrl) {
        this.name = name;
        this.slug = slug;
        this.description = description;
        this.category = category;
        this.illustrationUrl = illustrationUrl;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public DisasterCategory getCategory() { return category; }
    public void setCategory(DisasterCategory category) { this.category = category; }
    public String getIllustrationUrl() { return illustrationUrl; }
    public void setIllustrationUrl(String illustrationUrl) { this.illustrationUrl = illustrationUrl; }
    public List<DisasterSection> getSections() { return sections; }

    public void addSection(DisasterSection section) {
        sections.add(section);
        section.setDisaster(this);
    }
}
