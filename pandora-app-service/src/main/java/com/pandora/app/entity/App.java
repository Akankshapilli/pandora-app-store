package com.pandora.app.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "apps")
public class App {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String category;

    private String iconUrl;

    private String description;

    private String size;

    private String installs;

    private Double rating;

    // if you have screenshots
    @ElementCollection
    private List<String> screenshots;
}