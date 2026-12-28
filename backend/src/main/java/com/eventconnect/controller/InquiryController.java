
package com.eventconnect.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import com.eventconnect.dto.InquiryRequest;
import com.eventconnect.entity.Inquiry;
import com.eventconnect.service.InquiryService;

@RestController
@RequestMapping("/api/inquiries")
@CrossOrigin(origins = "http://localhost:5173")
public class InquiryController {

    private final InquiryService inquiryService;

    public InquiryController(InquiryService inquiryService) {
        this.inquiryService = inquiryService;
    }

    // Public: Receive inquiry from Contact page
    @PostMapping
    public ResponseEntity<Map<String, String>> submitInquiry(
            @Valid @RequestBody InquiryRequest request) {

        inquiryService.saveInquiry(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(Map.of("message", "Inquiry submitted successfully"));
    }

    // Admin: Get all inquiries
    @GetMapping("/admin/all")
    public ResponseEntity<List<Inquiry>> getAllInquiries() {
        return ResponseEntity.ok(inquiryService.getAllInquiries());
    }

    // Admin: Update inquiry status
    @PatchMapping("/admin/{id}/status")
    public ResponseEntity<Inquiry> updateStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {

        Inquiry inquiry = inquiryService.updateStatus(
                id, request.get("status"));

        return ResponseEntity.ok(inquiry);
    }

    // Admin: Delete inquiry
    @DeleteMapping("/admin/{id}")
    public ResponseEntity<Map<String, String>> deleteInquiry(
            @PathVariable Long id) {

        inquiryService.deleteInquiry(id);

        return ResponseEntity.ok(
                Map.of("message", "Inquiry deleted successfully"));
    }
}
