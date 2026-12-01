package com.style.nirmansahayak.repository;

import com.style.nirmansahayak.model.CustomerFeedback;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CustomerFeedbackRepository extends JpaRepository<CustomerFeedback, Long> {
    // You can add custom queries here if needed
}
