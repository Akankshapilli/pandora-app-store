package com.pandora.app.dto;

public class AppDTO {

    private Long id;
    private String name;
    private double rating;
    private String installs;
    private String category;
    private String iconUrl;

    public AppDTO(Long id, String name, double rating, String installs, String category, String iconUrl) {
        this.id = id;
        this.name = name;
        this.rating = rating;
        this.installs = installs;
        this.category = category;
        this.iconUrl = iconUrl;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public double getRating() {
        return rating;
    }

    public String getInstalls() {
        return installs;
    }

    public String getCategory() {
        return category;
    }

    public String getIconUrl() {
        return iconUrl;
    }
}