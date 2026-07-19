package com.rentease.backend.controller;

import com.rentease.backend.model.Booking;
import com.rentease.backend.model.Booking.BookingStatus;
import com.rentease.backend.model.Property;
import com.rentease.backend.model.User;
import com.rentease.backend.repository.BookingRepository;
import com.rentease.backend.repository.PropertyRepository;
import com.rentease.backend.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.security.Principal;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    private final BookingRepository bookingRepository;
    private final PropertyRepository propertyRepository;
    private final UserRepository userRepository;

    public BookingController(BookingRepository bookingRepository, PropertyRepository propertyRepository, UserRepository userRepository) {
        this.bookingRepository = bookingRepository;
        this.propertyRepository = propertyRepository;
        this.userRepository = userRepository;
    }

    @GetMapping("/tenant")
    public ResponseEntity<?> getTenantBookings(Principal principal) {
        if (principal == null) return ResponseEntity.status(401).body(Map.of("message", "Unauthorized"));
        User user = userRepository.findByUsername(principal.getName()).orElseThrow();
        List<Booking> bookings = bookingRepository.findByTenantId(user.getId());
        return ResponseEntity.ok(bookings);
    }

    @GetMapping("/owner")
    public ResponseEntity<?> getOwnerBookings(Principal principal) {
        if (principal == null) return ResponseEntity.status(401).body(Map.of("message", "Unauthorized"));
        User user = userRepository.findByUsername(principal.getName()).orElseThrow();
        List<Booking> bookings = bookingRepository.findByOwnerId(user.getId());
        return ResponseEntity.ok(bookings);
    }

    @PostMapping
    public ResponseEntity<?> createBooking(@RequestBody Booking request, Principal principal) {
        if (principal == null) return ResponseEntity.status(401).body(Map.of("message", "Unauthorized"));
        User tenant = userRepository.findByUsername(principal.getName()).orElseThrow();

        Property property = propertyRepository.findById(request.getProperty().getId())
                .orElseThrow(() -> new RuntimeException("Property not found"));

        if (bookingRepository.hasOverlappingBookings(property.getId(), request.getStartDate(), request.getEndDate())) {
            return ResponseEntity.badRequest().body(Map.of("message", "Selected dates are already booked for this property"));
        }

        long days = ChronoUnit.DAYS.between(request.getStartDate(), request.getEndDate());
        if (days <= 0) {
            days = 1; // Minimum 1 day rate
        }
        
        BigDecimal totalAmount = property.getPrice().multiply(new BigDecimal(days));

        Booking booking = new Booking();
        booking.setProperty(property);
        booking.setTenant(tenant);
        booking.setStartDate(request.getStartDate());
        booking.setEndDate(request.getEndDate());
        booking.setTotalAmount(totalAmount);
        booking.setStatus(BookingStatus.PENDING);

        Booking saved = bookingRepository.save(booking);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateBookingStatus(@PathVariable Long id, @RequestParam BookingStatus status, Principal principal) {
        if (principal == null) return ResponseEntity.status(401).body(Map.of("message", "Unauthorized"));
        User user = userRepository.findByUsername(principal.getName()).orElseThrow();

        return bookingRepository.findById(id).map(booking -> {
            boolean isOwner = booking.getProperty().getOwner().getId().equals(user.getId());
            boolean isTenant = booking.getTenant().getId().equals(user.getId());
            boolean isAdmin = user.getRole() == User.Role.ADMIN;

            if (!isOwner && !isTenant && !isAdmin) {
                return ResponseEntity.status(403).body(Map.of("message", "Forbidden: Not authorized to edit this booking"));
            }

            booking.setStatus(status);
            Booking saved = bookingRepository.save(booking);
            return ResponseEntity.ok(saved);
        }).orElse(ResponseEntity.notFound().build());
    }
}
