package com.rentease.backend.controller;

import com.rentease.backend.model.MaintenanceRequest;
import com.rentease.backend.model.MaintenanceRequest.RequestStatus;
import com.rentease.backend.model.Property;
import com.rentease.backend.model.User;
import com.rentease.backend.repository.MaintenanceRequestRepository;
import com.rentease.backend.repository.PropertyRepository;
import com.rentease.backend.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/maintenance")
public class MaintenanceController {

    private final MaintenanceRequestRepository maintenanceRequestRepository;
    private final PropertyRepository propertyRepository;
    private final UserRepository userRepository;

    public MaintenanceController(MaintenanceRequestRepository maintenanceRequestRepository,
                                 PropertyRepository propertyRepository, UserRepository userRepository) {
        this.maintenanceRequestRepository = maintenanceRequestRepository;
        this.propertyRepository = propertyRepository;
        this.userRepository = userRepository;
    }

    @GetMapping("/tenant")
    public ResponseEntity<?> getTenantRequests(Principal principal) {
        if (principal == null) return ResponseEntity.status(401).body(Map.of("message", "Unauthorized"));
        User user = userRepository.findByUsername(principal.getName()).orElseThrow();
        List<MaintenanceRequest> list = maintenanceRequestRepository.findByTenantId(user.getId());
        return ResponseEntity.ok(list);
    }

    @GetMapping("/owner")
    public ResponseEntity<?> getOwnerRequests(Principal principal) {
        if (principal == null) return ResponseEntity.status(401).body(Map.of("message", "Unauthorized"));
        User user = userRepository.findByUsername(principal.getName()).orElseThrow();
        List<MaintenanceRequest> list = maintenanceRequestRepository.findByOwnerId(user.getId());
        return ResponseEntity.ok(list);
    }

    @PostMapping
    public ResponseEntity<?> createRequest(@RequestBody MaintenanceRequest request, Principal principal) {
        if (principal == null) return ResponseEntity.status(401).body(Map.of("message", "Unauthorized"));
        User tenant = userRepository.findByUsername(principal.getName()).orElseThrow();

        Property property = propertyRepository.findById(request.getProperty().getId())
                .orElseThrow(() -> new RuntimeException("Property not found"));

        request.setTenant(tenant);
        request.setProperty(property);
        request.setStatus(RequestStatus.PENDING);
        request.setCreatedAt(LocalDateTime.now());
        request.setUpdatedAt(LocalDateTime.now());

        MaintenanceRequest saved = maintenanceRequestRepository.save(request);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestParam RequestStatus status, Principal principal) {
        if (principal == null) return ResponseEntity.status(401).body(Map.of("message", "Unauthorized"));
        User user = userRepository.findByUsername(principal.getName()).orElseThrow();

        return maintenanceRequestRepository.findById(id).map(request -> {
            boolean isOwner = request.getProperty().getOwner().getId().equals(user.getId());
            boolean isAdmin = user.getRole() == User.Role.ADMIN;

            if (!isOwner && !isAdmin) {
                return ResponseEntity.status(403).body(Map.of("message", "Forbidden: Only owners and admins can edit maintenance ticket status"));
            }

            request.setStatus(status);
            request.setUpdatedAt(LocalDateTime.now());
            MaintenanceRequest saved = maintenanceRequestRepository.save(request);
            return ResponseEntity.ok(saved);
        }).orElse(ResponseEntity.notFound().build());
    }
}
