package com.neeraj.mini_crm.repository;

import com.neeraj.mini_crm.entity.Lead;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LeadRepository
        extends JpaRepository<Lead, Long> {
}