package com.pandora.app.service;

import com.pandora.app.entity.Rating;
import com.pandora.app.repository.RatingRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class RatingService {

    private final RatingRepository ratingRepository;

    public RatingService(RatingRepository ratingRepository) {
        this.ratingRepository = ratingRepository;
    }

    public Rating addReview(Long appId, Long userId, String email, int stars, String comment) {

        Rating review = new Rating();
        review.setAppId(appId);
        review.setUserId(userId);
        review.setUserEmail(email);
        review.setStars(stars);
        review.setComment(comment);
        review.setCreatedAt(LocalDateTime.now());

        return ratingRepository.save(review);
    }

    public List<Rating> getReviewsForApp(Long appId) {
        return ratingRepository.findByAppIdOrderByCreatedAtDesc(appId);
    }

    public List<Rating> getUserReviews(Long userId) {
        return ratingRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }
}