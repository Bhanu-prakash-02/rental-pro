package com.rentease.backend.repository;

import com.rentease.backend.model.MaintenanceRequest;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface MaintenanceRequestRepository extends JpaRepository<MaintenanceRequest, Long> {
    List<MaintenanceRequest> findByTenantId(Long tenantId);
    
    @Query("SELECT r FROM MaintenanceRequest r WHERE r.property.owner.id = :ownerId")
    List<MaintenanceRequest> findByOwnerId(@Param("ownerId") Long ownerId);
}
