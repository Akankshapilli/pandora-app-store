package com.pandora.app.controller;

import com.pandora.app.entity.Rating;
import com.pandora.app.service.RatingService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
public class RatingController {

    private final RatingService ratingService;

    public RatingController(RatingService ratingService) {
        this.ratingService = ratingService;
    }

    @PostMapping("/{appId}")
    public Rating addReview(
            @PathVariable Long appId,
            @RequestParam Long userId,
            @RequestParam String email,
            @RequestParam int stars,
            @RequestParam String comment
    ) {
        return ratingService.addReview(appId, userId, email, stars, comment);
    }

    @GetMapping("/app/{appId}")
    public List<Rating> getReviews(@PathVariable Long appId) {
        return ratingService.getReviewsForApp(appId);
    }

    @GetMapping("/user/{userId}")
    public List<Rating> getUserReviews(@PathVariable Long userId) {
        return ratingService.getUserReviews(userId);
    }
}