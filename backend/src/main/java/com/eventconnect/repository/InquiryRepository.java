
package com.eventconnect.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.eventconnect.entity.Inquiry;

public interface InquiryRepository extends JpaRepository<Inquiry, Long> {

    // Get inquiries with newest submissions first
    List<Inquiry> findAllByOrderBySubmittedAtDesc();
}
