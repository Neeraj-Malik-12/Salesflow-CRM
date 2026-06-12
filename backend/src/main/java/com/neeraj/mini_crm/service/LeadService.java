package com.neeraj.mini_crm.service;

import com.neeraj.mini_crm.entity.Lead;
import com.neeraj.mini_crm.repository.LeadRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LeadService {

    private final LeadRepository leadRepository;

    public LeadService(LeadRepository leadRepository) {
        this.leadRepository = leadRepository;
    }

    public Lead createLead(Lead lead) {
        return leadRepository.save(lead);
    }

    public List<Lead> getAllLeads() {
        return leadRepository.findAll();
    }

    public Lead updateLead(Long id, Lead updatedLead) {

        Lead lead = leadRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lead not found"));

        lead.setName(updatedLead.getName());
        lead.setEmail(updatedLead.getEmail());
        lead.setCompany(updatedLead.getCompany());
        lead.setStatus(updatedLead.getStatus());

        return leadRepository.save(lead);
    }

    public void deleteLead(Long id) {

        leadRepository.deleteById(id);
    }
}