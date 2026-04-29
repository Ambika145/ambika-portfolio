package com.ambika.portfolio.config;

import com.ambika.portfolio.entity.*;
import com.ambika.portfolio.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private final ProfileRepository profileRepo;
    private final SkillCategoryRepository skillCategoryRepo;
    private final ExperienceRepository experienceRepo;
    private final ProjectRepository projectRepo;
    private final EducationRepository educationRepo;
    private final CertificationRepository certificationRepo;

    public DataSeeder(ProfileRepository profileRepo,
                      SkillCategoryRepository skillCategoryRepo,
                      ExperienceRepository experienceRepo,
                      ProjectRepository projectRepo,
                      EducationRepository educationRepo,
                      CertificationRepository certificationRepo) {
        this.profileRepo = profileRepo;
        this.skillCategoryRepo = skillCategoryRepo;
        this.experienceRepo = experienceRepo;
        this.projectRepo = projectRepo;
        this.educationRepo = educationRepo;
        this.certificationRepo = certificationRepo;
    }

    @Override
    public void run(String... args) {
        seedProfile();
        seedSkills();
        seedExperiences();
        seedProjects();
        seedEducation();
        seedCertifications();
    }

    private void seedProfile() {
        if (profileRepo.count() > 0) return;
        Profile p = new Profile();
        p.setName("Ambika Methre");
        p.setTitle("Full Stack Developer");
        p.setLocation("Hyderabad, India");
        p.setEmail("methreeambika@gmail.com");
        p.setPhone("+91 96117 74529");
        p.setLinkedin("https://linkedin.com/in/ambika-methre-642a11253");
        p.setGithub("https://github.com/Ambika145");
        p.setResumeUrl("/Ambika-Methre-Resume.pdf");
        p.setSummary("Full Stack Developer with 2 years of experience designing and delivering scalable web applications using Java, Spring Boot, React.js, and MySQL. Proven ability to independently architect, build, and deploy production-grade applications end-to-end.");
        p.setAboutPara1("I'm a Full Stack Developer based in Hyderabad with 2 years of hands-on experience designing, developing, and deploying production-grade web applications. I thrive in ownership-driven environments where I can shape a product from system design all the way to cloud deployment.");
        p.setAboutPara2("My approach is simple: write clean, maintainable code, architect for scale, and never stop learning. Whether it's optimizing a MySQL query, designing REST APIs, or setting up AWS infrastructure from scratch — I treat every layer of the stack with equal care.");
        p.setAboutPara3("Outside of work, I'm driven by a genuine curiosity for how things are built. I believe the best developers are not just coders — they are problem solvers who own the outcome.");
        p.setYearsExperience(2);
        p.setProjectsDelivered(5);
        p.setApiPerfBoost(30);
        p.setAwsServicesCount(3);
        profileRepo.save(p);
    }

    private void seedSkills() {
        if (skillCategoryRepo.count() > 0) return;

        SkillCategory backend = makeCategory("Backend Development", "⚡", 1);
        addSkill(backend, "Java (Core & Advanced)", "primary", 1);
        addSkill(backend, "Spring Boot", "primary", 2);
        addSkill(backend, "Hibernate ORM", null, 3);
        addSkill(backend, "REST API Design", null, 4);
        addSkill(backend, "OpenAPI / Swagger", null, 5);
        addSkill(backend, "MVC Architecture", null, 6);
        addSkill(backend, "Authentication", null, 7);
        skillCategoryRepo.save(backend);

        SkillCategory frontend = makeCategory("Frontend Engineering", "🖥️", 2);
        addSkill(frontend, "React.js", "secondary", 1);
        addSkill(frontend, "JavaScript (ES6+)", "secondary", 2);
        addSkill(frontend, "HTML5", null, 3);
        addSkill(frontend, "CSS3", null, 4);
        addSkill(frontend, "Bootstrap", null, 5);
        addSkill(frontend, "Responsive Design", null, 6);
        addSkill(frontend, "API Integration", null, 7);
        skillCategoryRepo.save(frontend);

        SkillCategory database = makeCategory("Database", "🗄️", 3);
        addSkill(database, "MySQL", "tertiary", 1);
        addSkill(database, "AWS RDS", "tertiary", 2);
        addSkill(database, "Schema Design", null, 3);
        addSkill(database, "Query Optimization", null, 4);
        addSkill(database, "SQL", null, 5);
        addSkill(database, "Connection Pooling", null, 6);
        skillCategoryRepo.save(database);

        SkillCategory cloud = makeCategory("Cloud & DevOps", "☁️", 4);
        addSkill(cloud, "AWS EC2", "primary", 1);
        addSkill(cloud, "AWS S3", "primary", 2);
        addSkill(cloud, "AWS Route 53", "primary", 3);
        addSkill(cloud, "AWS IAM", null, 4);
        addSkill(cloud, "VPS Management", null, 5);
        addSkill(cloud, "SSL/TLS Config", null, 6);
        addSkill(cloud, "Deployment Pipelines", null, 7);
        skillCategoryRepo.save(cloud);

        SkillCategory tools = makeCategory("Tools & Platforms", "🛠️", 5);
        addSkill(tools, "Git & GitHub", null, 1);
        addSkill(tools, "Postman", null, 2);
        addSkill(tools, "Figma", null, 3);
        addSkill(tools, "IntelliJ IDEA", null, 4);
        addSkill(tools, "VS Code", null, 5);
        addSkill(tools, "SDLC", null, 6);
        skillCategoryRepo.save(tools);

        SkillCategory data = makeCategory("Data & Analytics", "📊", 6);
        addSkill(data, "Google Data Analytics", "tertiary", 1);
        addSkill(data, "Data Visualization", null, 2);
        addSkill(data, "Business Intelligence", null, 3);
        addSkill(data, "Python Basics", null, 4);
        addSkill(data, "SQL Analytics", null, 5);
        skillCategoryRepo.save(data);
    }

    private SkillCategory makeCategory(String title, String icon, int order) {
        SkillCategory c = new SkillCategory();
        c.setTitle(title);
        c.setIcon(icon);
        c.setDisplayOrder(order);
        return c;
    }

    private void addSkill(SkillCategory cat, String name, String accent, int order) {
        Skill s = new Skill();
        s.setName(name);
        s.setAccent(accent);
        s.setDisplayOrder(order);
        s.setCategory(cat);
        cat.getSkills().add(s);
    }

    private void seedExperiences() {
        if (experienceRepo.count() > 0) return;

        Experience innomax = new Experience();
        innomax.setSlug("innomax");
        innomax.setCompany("Innomax IT Solutions");
        innomax.setRole("Full Stack Developer");
        innomax.setLocation("Hyderabad");
        innomax.setPeriod("Nov 2024 – Present");
        innomax.setDisplayOrder(1);

        ExperienceProject ongole = new ExperienceProject();
        ongole.setName("OngoleBullsInvest");
        ongole.setBadge("Lead Developer");
        ongole.setDisplayOrder(1);
        ongole.setTechStack(list("Java", "Spring Boot", "React.js", "MySQL", "AWS EC2/S3/RDS/Route53"));
        ongole.setBullets(list(
                "Independently architected and deployed a full-stack business web application from scratch, owning the entire SDLC.",
                "Built scalable RESTful APIs with Spring Boot — improved data retrieval performance by 30% through query optimization and connection pooling.",
                "Designed and engineered fully responsive React.js frontend integrated with backend APIs for dynamic data rendering.",
                "Provisioned complete AWS infrastructure: EC2, S3, RDS, Route 53 — reduced server setup time by 40%.",
                "Managed end-to-end deployment including DNS setup, SSL/TLS installation, and VPS provisioning."
        ));
        ongole.setExperience(innomax);
        innomax.getProjects().add(ongole);

        ExperienceProject heal = new ExperienceProject();
        heal.setName("HealTour — Medical Tourism Platform");
        heal.setDisplayOrder(2);
        heal.setTechStack(list("React.js", "Spring Boot", "HTML5", "CSS3", "Bootstrap"));
        heal.setBullets(list(
                "Built responsive multi-page frontend with dynamic listings and FAQ accordions targeting an international audience.",
                "Integrated RESTful APIs to connect React frontend with Spring Boot backend, enabling dynamic data rendering.",
                "Contributed to backend service-layer logic and API endpoint implementation."
        ));
        heal.setExperience(innomax);
        innomax.getProjects().add(heal);

        experienceRepo.save(innomax);

        Experience kodnest = new Experience();
        kodnest.setSlug("kodnest");
        kodnest.setCompany("Kodnest Technologies");
        kodnest.setRole("Java & Python Full Stack Intern");
        kodnest.setLocation("Bangalore");
        kodnest.setPeriod("Oct 2023 – Apr 2024");
        kodnest.setDisplayOrder(2);

        ExperienceProject kodTraining = new ExperienceProject();
        kodTraining.setName("Full Stack Training & Projects");
        kodTraining.setDisplayOrder(1);
        kodTraining.setTechStack(list("Java", "Python", "React.js", "Spring Boot", "SQL"));
        kodTraining.setBullets(list(
                "Completed intensive full stack training covering Java, Python, Web Development, SQL, and Software Testing across the complete SDLC.",
                "Built 3+ projects integrating React.js frontends with Spring Boot backends via REST APIs.",
                "Wrote and optimized 20+ SQL queries for data retrieval, joins, and aggregation — improving data pipeline efficiency by 15%."
        ));
        kodTraining.setExperience(kodnest);
        kodnest.getProjects().add(kodTraining);

        experienceRepo.save(kodnest);

        Experience niltech = new Experience();
        niltech.setSlug("niltech");
        niltech.setCompany("Niltech Pvt Ltd");
        niltech.setRole("MERN Stack Development Intern");
        niltech.setLocation("Hyderabad");
        niltech.setPeriod("Feb 2023 – May 2023");
        niltech.setDisplayOrder(3);

        ExperienceProject bmi = new ExperienceProject();
        bmi.setName("BMI Calculator Application");
        bmi.setDisplayOrder(1);
        bmi.setTechStack(list("Node.js", "Express.js", "React.js", "HTML", "CSS"));
        bmi.setBullets(list(
                "Gained hands-on experience with the MERN stack in a collaborative team environment.",
                "Developed a BMI Calculator with Express.js backend and fully responsive frontend — delivered independently in 3 weeks."
        ));
        bmi.setExperience(niltech);
        niltech.getProjects().add(bmi);

        experienceRepo.save(niltech);
    }

    private void seedProjects() {
        if (projectRepo.count() > 0) return;

        Project p1 = new Project();
        p1.setTitle("OngoleBullsInvest");
        p1.setVisualText("INVEST");
        p1.setVisualIcon("📈");
        p1.setVisualClass("pv-1");
        p1.setDescription("A full-stack business investment web application built from scratch with complete end-to-end ownership. Handles authentication, data persistence, and real-time business logic — deployed on AWS infrastructure with SSL/TLS security.");
        p1.setTechStack(list("Java", "Spring Boot", "React.js", "MySQL", "AWS EC2", "AWS S3", "AWS RDS", "Route 53"));
        p1.setGithubUrl("https://github.com/Ambika145");
        p1.setLiveUrl("#");
        p1.setFeatured(true);
        p1.setDisplayOrder(1);
        projectRepo.save(p1);

        Project p2 = new Project();
        p2.setTitle("HealTour");
        p2.setVisualText("HEAL");
        p2.setVisualIcon("🏥");
        p2.setVisualClass("pv-2");
        p2.setDescription("Medical tourism platform connecting patients with healthcare providers globally. Features dynamic listings, FAQ sections, and multi-page responsive layout for international audiences.");
        p2.setTechStack(list("React.js", "Spring Boot", "Bootstrap", "REST APIs"));
        p2.setGithubUrl("https://github.com/Ambika145");
        p2.setLiveUrl("#");
        p2.setFeatured(false);
        p2.setDisplayOrder(2);
        projectRepo.save(p2);

        Project p3 = new Project();
        p3.setTitle("SG Holidays");
        p3.setVisualText("GO");
        p3.setVisualIcon("✈️");
        p3.setVisualClass("pv-3");
        p3.setDescription("Fully responsive travel & tourism website with cross-browser compatibility. Interactive UI components and consistent visual design across all device types and screen sizes.");
        p3.setTechStack(list("HTML5", "CSS3", "Bootstrap", "JavaScript"));
        p3.setGithubUrl("https://github.com/Ambika145");
        p3.setLiveUrl(null);
        p3.setFeatured(false);
        p3.setDisplayOrder(3);
        projectRepo.save(p3);
    }

    private void seedEducation() {
        if (educationRepo.count() > 0) return;
        Education e = new Education();
        e.setDegree("Bachelor of Engineering");
        e.setDepartment("Computer Science & Engineering");
        e.setUniversity("Guru Nanak Dev Engineering College, Bidar");
        e.setYearLabel("2023 Graduate");
        e.setDeptLabel("B.E. CSE");
        e.setDisplayOrder(1);
        educationRepo.save(e);
    }

    private void seedCertifications() {
        if (certificationRepo.count() > 0) return;

        Certification c1 = new Certification();
        c1.setTitle("Google Data Analytics Professional Certificate");
        c1.setIssuer("Google / Coursera — SQL, Data Visualization, Business Insights");
        c1.setIssuedDate("August 2023");
        c1.setIcon("🔍");
        c1.setIconClass("google");
        c1.setDisplayOrder(1);
        certificationRepo.save(c1);

        Certification c2 = new Certification();
        c2.setTitle("JOSH Mithra Scholarship Program");
        c2.setIssuer("Java, Web Essentials, Aptitude & Problem Solving");
        c2.setIssuedDate("October 2023");
        c2.setIcon("🏅");
        c2.setIconClass("josh");
        c2.setDisplayOrder(2);
        certificationRepo.save(c2);
    }

    private List<String> list(String... items) {
        List<String> l = new ArrayList<>();
        for (String i : items) l.add(i);
        return l;
    }
}
