package com.pandora.reviewservice.service;

import com.pandora.reviewservice.entity.Download;
import com.pandora.reviewservice.entity.Notification;
import com.pandora.reviewservice.entity.Review;
import com.pandora.reviewservice.repository.DownloadRepository;
import com.pandora.reviewservice.repository.NotificationRepository;
import com.pandora.reviewservice.repository.ReviewRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final DownloadRepository downloadRepository;
    private final NotificationRepository notificationRepository;

    public ReviewService(ReviewRepository reviewRepository,
                         DownloadRepository downloadRepository,
                         NotificationRepository notificationRepository) {

        this.reviewRepository = reviewRepository;
        this.downloadRepository = downloadRepository;
        this.notificationRepository = notificationRepository;
    }

    public Review submitReview(Review review) {

        review.setCreatedAt(LocalDateTime.now());
        Notification userNotification = new Notification();

        userNotification.setUserId(review.getUserId());
        userNotification.setMessage("Thanks for reviewing the app!");
        userNotification.setCreatedAt(LocalDateTime.now());
        userNotification.setReadStatus(false);

        Notification ownerNotification = new Notification();

        ownerNotification.setUserId(review.getAppId()); // temporary placeholder
        ownerNotification.setMessage("Your app received a new review!");
        ownerNotification.setCreatedAt(LocalDateTime.now());
        ownerNotification.setReadStatus(false);

        notificationRepository.save(ownerNotification);

        notificationRepository.save(userNotification);

        return reviewRepository.save(review);
    }

    public List<Review> getReviewsForApp(Long appId) {

        return reviewRepository.findByAppId(appId);
    }

    public void trackDownload(Long appId, Long userId) {

        Download download = new Download();

        download.setAppId(appId);
        download.setUserId(userId);
        download.setDownloadedAt(LocalDateTime.now());

        downloadRepository.save(download);
    }

    public double calculateAverageRating(Long appId) {

        Double avg = reviewRepository.calculateAverageRating(appId);

        if (avg == null) {
            return 0.0;
        }

        return avg;
    }

    public List<Notification> getNotifications(Long userId) {
        return notificationRepository.findByUserId(userId);
    }

    public List<Review> getReviewsByUser(Long userId) {
        return reviewRepository.findByUserId(userId);
    }

    public List<Review> getReviewsByApp(Long appId) {
        return reviewRepository.findByAppId(appId);
    }
}