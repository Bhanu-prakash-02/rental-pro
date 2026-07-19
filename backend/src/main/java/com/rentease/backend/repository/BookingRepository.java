package com.rentease.backend.repository;

import com.rentease.backend.model.Booking;
import java.time.LocalDate;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByTenantId(Long tenantId);
    
    @Query("SELECT b FROM Booking b WHERE b.property.owner.id = :ownerId")
    List<Booking> findByOwnerId(@Param("ownerId") Long ownerId);

    @Query("SELECT COUNT(b) > 0 FROM Booking b WHERE b.property.id = :propertyId " +
           "AND b.status = 'CONFIRMED' " +
           "AND (:startDate < b.endDate AND :endDate > b.startDate)")
    boolean hasOverlappingBookings(
        @Param("propertyId") Long propertyId,
        @Param("startDate") LocalDate startDate,
        @Param("endDate") LocalDate endDate
    );
}
