package com.pandora.app.dto;

import java.util.List;

public class AppDetailsDTO {

    private Long id;
    private String name;
    private String description;
    private Double rating;
    private Long reviews;
    private String size;
    private String installs;
    private String genres;
    private String category;
    private String iconUrl;
    private List<String> screenshots;

    public AppDetailsDTO(
            Long id,
            String name,
            String description,
            Double rating,
            String size,
            String installs,
            String category,
            String iconUrl,
            List<String> screenshots
    ) {

        this.id = id;
        this.name = name;
        this.description = description;
        this.rating = rating;
        this.size = size;
        this.installs = installs;
        this.category = category;
        this.iconUrl = iconUrl;
        this.screenshots = screenshots;
    }

    public Long getId() { return id; }

    public String getName() { return name; }

    public String getDescription() { return description; }

    public Double getRating() { return rating; }

    public Long getReviews() { return reviews; }

    public String getSize() { return size; }

    public String getInstalls() { return installs; }

    public String getGenres() { return genres; }

    public String getCategory() { return category; }

    public String getIconUrl() { return iconUrl; }

    public List<String> getScreenshots() { return screenshots; }
}