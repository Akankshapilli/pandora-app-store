package com.pandora.reviewservice.repository;

import com.pandora.reviewservice.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, Long> {

    List<Review> findByAppId(Long appId);
    List<Review> findByUserId(Long userId);

    @Query("SELECT AVG(r.stars) FROM Review r WHERE r.appId = :appId")
    Double calculateAverageRating(Long appId);

}