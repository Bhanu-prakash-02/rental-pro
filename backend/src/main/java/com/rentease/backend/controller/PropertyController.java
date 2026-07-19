package com.rentease.backend.controller;

import com.rentease.backend.model.Property;
import com.rentease.backend.model.Property.PropertyType;
import com.rentease.backend.model.User;
import com.rentease.backend.repository.PropertyRepository;
import com.rentease.backend.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.security.Principal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/properties")
public class PropertyController {

    private final PropertyRepository propertyRepository;
    private final UserRepository userRepository;

    public PropertyController(PropertyRepository propertyRepository, UserRepository userRepository) {
        this.propertyRepository = propertyRepository;
        this.userRepository = userRepository;
    }

    @GetMapping
    public ResponseEntity<List<Property>> getAllProperties(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) PropertyType type,
            @RequestParam(required = false) BigDecimal minPrice,
            @RequestParam(required = false) BigDecimal maxPrice,
            @RequestParam(required = false) Integer bedrooms) {
        
        List<Property> list = propertyRepository.searchProperties(city, type, minPrice, maxPrice, bedrooms);
        return ResponseEntity.ok(list);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Property> getPropertyById(@PathVariable Long id) {
        return propertyRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<?> createProperty(@RequestBody Property property, Principal principal) {
        if (principal == null) {
            return ResponseEntity.status(401).body(Map.of("message", "Unauthorized"));
        }
        User owner = userRepository.findByUsername(principal.getName())
                .orElseThrow(() -> new RuntimeException("Logged in user not found"));

        if (owner.getRole() != User.Role.OWNER && owner.getRole() != User.Role.ADMIN && owner.getRole() != User.Role.MANAGER) {
            return ResponseEntity.status(403).body(Map.of("message", "Forbidden: Only owners, managers or admins can list properties"));
        }

        property.setOwner(owner);
        Property saved = propertyRepository.save(property);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateProperty(@PathVariable Long id, @RequestBody Property details, Principal principal) {
        if (principal == null) {
            return ResponseEntity.status(401).body(Map.of("message", "Unauthorized"));
        }

        return propertyRepository.findById(id).map(property -> {
            if (!property.getOwner().getUsername().equals(principal.getName())) {
                return ResponseEntity.status(403).body(Map.of("message", "Forbidden: You do not own this listing"));
            }
            property.setTitle(details.getTitle());
            property.setDescription(details.getDescription());
            property.setPrice(details.getPrice());
            property.setBedrooms(details.getBedrooms());
            property.setBathrooms(details.getBathrooms());
            property.setArea(details.getArea());
            property.setLocation(details.getLocation());
            property.setCity(details.getCity());
            property.setType(details.getType());
            property.setAmenities(details.getAmenities());
            property.setGalleryImages(details.getGalleryImages());
            Property saved = propertyRepository.save(property);
            return ResponseEntity.ok(saved);
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteProperty(@PathVariable Long id, Principal principal) {
        if (principal == null) {
            return ResponseEntity.status(401).body(Map.of("message", "Unauthorized"));
        }

        return propertyRepository.findById(id).map(property -> {
            if (!property.getOwner().getUsername().equals(principal.getName())) {
                return ResponseEntity.status(403).body(Map.of("message", "Forbidden: You do not own this listing"));
            }
            propertyRepository.delete(property);
            return ResponseEntity.ok(Map.of("message", "Property deleted successfully"));
        }).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/owner-analytics")
    public ResponseEntity<?> getOwnerAnalytics(Principal principal) {
        if (principal == null) {
            return ResponseEntity.status(401).body(Map.of("message", "Unauthorized"));
        }
        User owner = userRepository.findByUsername(principal.getName())
                .orElseThrow(() -> new RuntimeException("Logged in user not found"));

        List<Property> properties = propertyRepository.findByOwnerId(owner.getId());
        
        // Simple mock calculations for occupancy and income analytics
        long totalProperties = properties.size();
        BigDecimal totalExpectedRevenue = properties.stream()
                .map(Property::getPrice)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        Map<String, Object> analytics = new HashMap<>();
        analytics.put("totalProperties", totalProperties);
        analytics.put("totalExpectedRevenue", totalExpectedRevenue);
        analytics.put("occupancyRate", totalProperties > 0 ? 82.5 : 0.0);
        analytics.put("growthRate", 12.4);

        return ResponseEntity.ok(analytics);
    }
}
