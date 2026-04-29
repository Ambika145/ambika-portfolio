package com.ambika.portfolio.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "profile")
public class Profile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String title;
    private String location;
    private String email;
    private String phone;
    private String linkedin;
    private String github;
    private String resumeUrl;

    @Column(length = 2000)
    private String summary;

    @Column(length = 2000)
    private String aboutPara1;
    @Column(length = 2000)
    private String aboutPara2;
    @Column(length = 2000)
    private String aboutPara3;

    private Integer yearsExperience;
    private Integer projectsDelivered;
    private Integer apiPerfBoost;
    private Integer awsServicesCount;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getLinkedin() { return linkedin; }
    public void setLinkedin(String linkedin) { this.linkedin = linkedin; }
    public String getGithub() { return github; }
    public void setGithub(String github) { this.github = github; }
    public String getResumeUrl() { return resumeUrl; }
    public void setResumeUrl(String resumeUrl) { this.resumeUrl = resumeUrl; }
    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }
    public String getAboutPara1() { return aboutPara1; }
    public void setAboutPara1(String aboutPara1) { this.aboutPara1 = aboutPara1; }
    public String getAboutPara2() { return aboutPara2; }
    public void setAboutPara2(String aboutPara2) { this.aboutPara2 = aboutPara2; }
    public String getAboutPara3() { return aboutPara3; }
    public void setAboutPara3(String aboutPara3) { this.aboutPara3 = aboutPara3; }
    public Integer getYearsExperience() { return yearsExperience; }
    public void setYearsExperience(Integer yearsExperience) { this.yearsExperience = yearsExperience; }
    public Integer getProjectsDelivered() { return projectsDelivered; }
    public void setProjectsDelivered(Integer projectsDelivered) { this.projectsDelivered = projectsDelivered; }
    public Integer getApiPerfBoost() { return apiPerfBoost; }
    public void setApiPerfBoost(Integer apiPerfBoost) { this.apiPerfBoost = apiPerfBoost; }
    public Integer getAwsServicesCount() { return awsServicesCount; }
    public void setAwsServicesCount(Integer awsServicesCount) { this.awsServicesCount = awsServicesCount; }
}
