
package com.eventconnect.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.eventconnect.dto.InquiryRequest;
import com.eventconnect.entity.Inquiry;
import com.eventconnect.repository.InquiryRepository;

@Service
public class InquiryService {

    private final InquiryRepository inquiryRepository;

    public InquiryService(InquiryRepository inquiryRepository) {
        this.inquiryRepository = inquiryRepository;
    }

    // Save inquiry submitted from Contact page
    public Inquiry saveInquiry(InquiryRequest request) {
        Inquiry inquiry = new Inquiry();

        inquiry.setName(request.getName());
        inquiry.setEmail(request.getEmail());
        inquiry.setSubject(request.getSubject());
        inquiry.setMessage(request.getMessage());

        return inquiryRepository.save(inquiry);
    }

    // Get all inquiries for admin
    public List<Inquiry> getAllInquiries() {
        return inquiryRepository.findAllByOrderBySubmittedAtDesc();
    }

    // Update inquiry status
    public Inquiry updateStatus(Long id, String status) {

        if (!"PENDING".equalsIgnoreCase(status)
                && !"RESOLVED".equalsIgnoreCase(status)) {
            throw new RuntimeException("Invalid inquiry status");
        }

        Inquiry inquiry = inquiryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Inquiry not found"));

        inquiry.setStatus(status.toUpperCase());

        return inquiryRepository.save(inquiry);
    }

    // Delete inquiry
    public void deleteInquiry(Long id) {

        Inquiry inquiry = inquiryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Inquiry not found"));

        inquiryRepository.delete(inquiry);
    }
}
