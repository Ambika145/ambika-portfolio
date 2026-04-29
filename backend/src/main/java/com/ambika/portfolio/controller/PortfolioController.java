package com.ambika.portfolio.controller;

import com.ambika.portfolio.entity.*;
import com.ambika.portfolio.repository.*;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/v1")
public class PortfolioController {

    private final ProfileRepository profileRepo;
    private final SkillCategoryRepository skillCategoryRepo;
    private final ExperienceRepository experienceRepo;
    private final ProjectRepository projectRepo;
    private final EducationRepository educationRepo;
    private final CertificationRepository certificationRepo;
    private final ContactMessageRepository contactRepo;

    public PortfolioController(ProfileRepository profileRepo,
                               SkillCategoryRepository skillCategoryRepo,
                               ExperienceRepository experienceRepo,
                               ProjectRepository projectRepo,
                               EducationRepository educationRepo,
                               CertificationRepository certificationRepo,
                               ContactMessageRepository contactRepo) {
        this.profileRepo = profileRepo;
        this.skillCategoryRepo = skillCategoryRepo;
        this.experienceRepo = experienceRepo;
        this.projectRepo = projectRepo;
        this.educationRepo = educationRepo;
        this.certificationRepo = certificationRepo;
        this.contactRepo = contactRepo;
    }

    @GetMapping("/profile")
    public Profile getProfile() {
        return profileRepo.findAll().stream().findFirst().orElse(new Profile());
    }

    @GetMapping("/skills")
    public List<SkillCategory> getSkills() {
        return skillCategoryRepo.findAllByOrderByDisplayOrderAsc();
    }

    @GetMapping("/experiences")
    public List<Experience> getExperiences() {
        return experienceRepo.findAllByOrderByDisplayOrderAsc();
    }

    @GetMapping("/projects")
    public List<Project> getProjects() {
        return projectRepo.findAllByOrderByDisplayOrderAsc();
    }

    @GetMapping("/education")
    public List<Education> getEducation() {
        return educationRepo.findAllByOrderByDisplayOrderAsc();
    }

    @GetMapping("/certifications")
    public List<Certification> getCertifications() {
        return certificationRepo.findAllByOrderByDisplayOrderAsc();
    }

    @PostMapping("/contact")
    public ResponseEntity<Map<String, Object>> sendMessage(@Valid @RequestBody ContactMessage payload) {
        ContactMessage saved = contactRepo.save(payload);
        Map<String, Object> body = new HashMap<>();
        body.put("status", "ok");
        body.put("id", saved.getId());
        body.put("message", "Thanks! I'll get back to you soon.");
        return ResponseEntity.ok(body);
    }
}
