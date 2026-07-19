package com.rentease.backend.controller;

import com.rentease.backend.model.Property;
import com.rentease.backend.model.Review;
import com.rentease.backend.model.User;
import com.rentease.backend.repository.PropertyRepository;
import com.rentease.backend.repository.ReviewRepository;
import com.rentease.backend.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    private final ReviewRepository reviewRepository;
    private final PropertyRepository propertyRepository;
    private final UserRepository userRepository;

    public ReviewController(ReviewRepository reviewRepository, PropertyRepository propertyRepository, UserRepository userRepository) {
        this.reviewRepository = reviewRepository;
        this.propertyRepository = propertyRepository;
        this.userRepository = userRepository;
    }

    @GetMapping("/property/{propertyId}")
    public ResponseEntity<List<Review>> getPropertyReviews(@PathVariable Long propertyId) {
        List<Review> reviews = reviewRepository.findByPropertyId(propertyId);
        return ResponseEntity.ok(reviews);
    }

    @PostMapping("/property/{propertyId}")
    public ResponseEntity<?> addReview(@PathVariable Long propertyId, @RequestBody Review review, Principal principal) {
        if (principal == null) return ResponseEntity.status(401).body(Map.of("message", "Unauthorized"));
        User user = userRepository.findByUsername(principal.getName()).orElseThrow();

        Property property = propertyRepository.findById(propertyId)
                .orElseThrow(() -> new RuntimeException("Property not found"));

        review.setUser(user);
        review.setProperty(property);
        review.setCreatedAt(LocalDateTime.now());
        Review saved = reviewRepository.save(review);

        // Update property rating average
        List<Review> allReviews = reviewRepository.findByPropertyId(propertyId);
        double avg = allReviews.stream().mapToInt(Review::getRating).average().orElse(0.0);
        property.setRating(avg);
        propertyRepository.save(property);

        return ResponseEntity.ok(saved);
    }
}
