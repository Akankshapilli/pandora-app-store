package com.pandora.reviewservice.controller;

import com.pandora.reviewservice.entity.Notification;
import com.pandora.reviewservice.entity.Review;
import com.pandora.reviewservice.service.ReviewService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/reviews")
public class ReviewController {

    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    // ✅ Submit review
    @PostMapping
    public Review submitReview(@RequestBody Review review) {
        return reviewService.submitReview(review);
    }

    // ✅ Correct endpoint (USED BY FRONTEND)
    @GetMapping("/app/{appId}")
    public List<Review> getReviewsByApp(@PathVariable Long appId) {
        return reviewService.getReviewsByApp(appId);
    }

    // ✅ Downloads tracking
    @PostMapping("/downloads")
    public void downloadApp(@RequestParam Long appId,
                            @RequestParam Long userId) {
        reviewService.trackDownload(appId, userId);
    }

    // ✅ Average rating
    @GetMapping("/average/{appId}")
    public double getAverageRating(@PathVariable Long appId) {
        return reviewService.calculateAverageRating(appId);
    }

    // ✅ Notifications
    @GetMapping("/notifications/{userId}")
    public List<Notification> getNotifications(@PathVariable Long userId) {
        return reviewService.getNotifications(userId);
    }

    // ✅ User reviews
    @GetMapping("/user/{userId}")
    public List<Review> getReviewsByUser(@PathVariable Long userId) {
        return reviewService.getReviewsByUser(userId);
    }
}