package com.pandora.reviewservice.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.time.LocalDateTime;

@Getter
@Setter
@Entity
@Table(name = "reviews")
public class Review {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 🔥 THIS IS CRITICAL
    @Column(name = "app_id")
    private Long appId;

    @Column(name = "user_id")
    private Long userId;

    private int stars;

    private String comment;

    // 🔥 ALSO IMPORTANT
    @Column(name = "created_at")
    private LocalDateTime createdAt;
}