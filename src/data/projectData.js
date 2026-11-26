export const projectOverview = {
  title: "Health Coach Application System",
  category: "Full Stack Web Application",
  badge: "ACADEMIC FULL-STACK PROJECT",
  tagline: "Connecting Health Coach Applications with an Efficient Digital Management System.",
  description: "A full-stack web application developed using React.js, Spring Boot, and MySQL to simplify health coach application submission and provide seamless access to registered coach information.",
  objective: "To develop an efficient, user-friendly web application that simplifies health coach application submission and provides an organized way to manage and retrieve health coach information.",
  problemStatement: "Managing health coach applications and retrieving coach information through manual processes can become difficult, fragmented, and time-consuming. A structured web-based application provides a reliable, automated approach to handling this vital professional information.",
  proposedSolution: "The proposed system provides a modern React-based user interface seamlessly integrated with a Spring Boot REST API and MySQL database, allowing candidates to submit applications and reviewers to retrieve registered health coach details instantly.",
  stats: [
    { label: "Frontend Tier", value: "React.js 18+", subtext: "Port 8081 (Client)" },
    { label: "Backend API", value: "Spring Boot 3", subtext: "Port 8080 (REST)" },
    { label: "Database", value: "MySQL 8.x", subtext: "JPA & Hibernate ORM" },
    { label: "API Endpoints", value: "2 Endpoints", subtext: "POST & GET Restful" }
  ]
};

export const technologies = {
  original: [
    {
      category: "Frontend Layer",
      color: "blue",
      items: [
        { name: "React.js", role: "Component-based UI framework", version: "18.x" },
        { name: "JavaScript (ES6+)", role: "Client-side application logic & state", version: "ES2022" },
        { name: "React Router", role: "Client-side routing & page navigation", version: "6.x" },
        { name: "HTML5 & CSS3", role: "Semantic layout structure and styling", version: "W3C Spec" }
      ]
    },
    {
      category: "Backend Layer",
      color: "teal",
      items: [
        { name: "Java", role: "Core programming language", version: "17 / 21" },
        { name: "Spring Boot", role: "Production-ready REST API microframework", version: "3.x" },
        { name: "Spring Web", role: "HTTP request routing & JSON serialization", version: "MVC" },
        { name: "Spring Data JPA", role: "Repository abstractions for data access", version: "Spring ORM" },
        { name: "Hibernate", role: "Object-Relational Mapping (ORM) provider", version: "6.x" }
      ]
    },
    {
      category: "Database & Storage",
      color: "indigo",
      items: [
        { name: "MySQL", role: "Relational database management system", version: "8.x" },
        { name: "JDBC Driver", role: "Java database connectivity connector", version: "Type 4" }
      ]
    },
    {
      category: "Tools & Testing",
      color: "slate",
      items: [
        { name: "Visual Studio Code", role: "Frontend & full-stack code editor", version: "IDE" },
        { name: "Apache Maven", role: "Java dependency & build lifecycle management", version: "Build Tool" },
        { name: "Postman & Thunder Client", role: "REST API testing and payload validation", version: "API Client" },
        { name: "JUnit", role: "Unit and integration testing framework", version: "JUnit 5" }
      ]
    }
  ],
  showcaseNotice: "Notice: The original Health Coach Application System was developed strictly using React.js, Spring Boot, MySQL, and Maven. Framer Motion and Lucide React are utilized exclusively within this presentation website for interactive case-study visualization."
};

export const coreFeatures = [
  {
    id: 1,
    title: "User-Friendly Home Page",
    shortDesc: "Provides a clean, accessible landing page welcoming applicants and providing entry points.",
    fullDesc: "The landing view greets candidates with an intuitive call-to-action directing them directly to apply or review registered coaches.",
    component: "Home.jsx",
    route: "/",
    icon: "LayoutDashboard",
    tag: "UI / UX"
  },
  {
    id: 2,
    title: "Health Coach Application Form",
    shortDesc: "Captures candidate credentials through a dedicated, structured input form.",
    fullDesc: "Enables prospective health coaches to enter essential profile data: Name, Specialization, Certification, Experience, and Phone Number.",
    component: "ApplyForm.jsx",
    route: "/apply",
    icon: "ClipboardCheck",
    tag: "Form Processing"
  },
  {
    id: 3,
    title: "Form Data Validation",
    shortDesc: "Validates all fields on the client-side prior to network dispatch.",
    fullDesc: "Performs real-time validation checks for required fields, numeric non-negative experience values, and international/local phone number syntax.",
    component: "ApplyForm.jsx",
    route: "/apply",
    icon: "ShieldCheck",
    tag: "Validation"
  },
  {
    id: 4,
    title: "REST API Integration",
    shortDesc: "Connects React frontend to Spring Boot backend via asynchronous HTTP fetch calls.",
    fullDesc: "Dispatches HTTP POST requests with JSON payloads to register coaches, and GET requests to retrieve lists with proper error handling.",
    component: "ApplyForm & DisplayHealthCoach",
    route: "Cross-Tier",
    icon: "Network",
    tag: "Networking"
  },
  {
    id: 5,
    title: "Health Coach Data Storage",
    shortDesc: "Persists coach application records into MySQL via Spring Data JPA.",
    fullDesc: "Hibernate maps the Java entity to the `health_coach` relational table, ensuring data consistency and transactional durability.",
    component: "HealthCoachRepository",
    route: "MySQL Port 3306",
    icon: "Database",
    tag: "Persistence"
  },
  {
    id: 6,
    title: "Display Registered Coaches",
    shortDesc: "Dynamically renders all registered health coach profiles in a tabular layout.",
    fullDesc: "Fetches live records from the server and renders a responsive table displaying Coach ID, Name, Specialization badge, Certification, Experience, and Contact.",
    component: "DisplayHealthCoach.jsx",
    route: "/getAllCoaches",
    icon: "Users",
    tag: "Data Presentation"
  },
  {
    id: 7,
    title: "Layered Backend Architecture",
    shortDesc: "Enforces strict separation of concerns through Controller, Service, and Repository layers.",
    fullDesc: "Follows enterprise Spring Boot architecture: Controller handles HTTP mapping, Service executes logic, and Repository communicates with MySQL.",
    component: "com.examly.springapp",
    route: "Spring Boot Port 8080",
    icon: "Layers",
    tag: "Architecture"
  },
  {
    id: 8,
    title: "API Testing & Verification",
    shortDesc: "Validates endpoint contracts and status codes using Postman and Thunder Client.",
    fullDesc: "End-to-end endpoint verification ensuring POST returns 200/201 and GET returns complete JSON arrays matching the entity model.",
    component: "Thunder Client / Postman",
    route: "http://localhost:8080",
    icon: "CheckCircle2",
    tag: "Quality Assurance"
  }
];

export const systemWorkflow = [
  {
    step: 1,
    title: "Access Home Page",
    actor: "Applicant",
    description: "The applicant visits the application running on http://localhost:8081 and is welcomed with an overview.",
    badge: "Step 01",
    tier: "Frontend"
  },
  {
    step: 2,
    title: "Open Application Form",
    actor: "Applicant",
    description: "Applicant clicks 'Become a Health Coach' or selects navigation to open `/apply`.",
    badge: "Step 02",
    tier: "Frontend"
  },
  {
    step: 3,
    title: "Enter Health Coach Details",
    actor: "Applicant",
    description: "Inputs details: Name, Specialization (e.g. Nutrition, Wellness), Certification, Experience in years, and Phone Number.",
    badge: "Step 03",
    tier: "Frontend Form"
  },
  {
    step: 4,
    title: "Validate Form Data",
    actor: "React Client",
    description: "Client-side validation checks that fields are non-empty, experience is non-negative, and phone format is valid.",
    badge: "Step 04",
    tier: "Client Validation"
  },
  {
    step: 5,
    title: "Submit Application (POST /addCoach)",
    actor: "React Client -> Backend",
    description: "React issues an asynchronous HTTP POST request to `http://localhost:8080/addCoach` with JSON payload.",
    badge: "Step 05",
    tier: "REST Network"
  },
  {
    step: 6,
    title: "Process & Store Data",
    actor: "Spring Boot & MySQL",
    description: "HealthCoachController routes request to HealthCoachService, and HealthCoachRepository saves entity to MySQL table `health_coach`.",
    badge: "Step 06",
    tier: "Backend & DB"
  },
  {
    step: 7,
    title: "Retrieve Coach Details (GET /getAllCoaches)",
    actor: "Reviewer / Applicant",
    description: "DisplayHealthCoach component triggers GET request to `http://localhost:8080/getAllCoaches` upon navigation.",
    badge: "Step 07",
    tier: "Data Query"
  },
  {
    step: 8,
    title: "Display Results",
    actor: "React UI",
    description: "The retrieved JSON array is rendered dynamically into the responsive health coach data table.",
    badge: "Step 08",
    tier: "UI Render"
  }
];

export const restEndpoints = [
  {
    method: "POST",
    path: "/addCoach",
    fullUrl: "http://localhost:8080/addCoach",
    purpose: "Submits new health coach application details to the backend.",
    requestHeaders: {
      "Content-Type": "application/json"
    },
    requestBody: {
      name: "Sample Coach",
      specialization: "Nutrition",
      certification: "Certified Health Coach",
      experience: 3,
      phoneNumber: "9876543210"
    },
    responseSuccess: {
      status: "200 OK / 201 Created",
      body: {
        id: 1,
        name: "Sample Coach",
        specialization: "Nutrition",
        certification: "Certified Health Coach",
        experience: 3,
        phoneNumber: "9876543210"
      }
    }
  },
  {
    method: "GET",
    path: "/getAllCoaches",
    fullUrl: "http://localhost:8080/getAllCoaches",
    purpose: "Retrieves all registered health coach records stored in the database.",
    requestHeaders: {
      "Accept": "application/json"
    },
    requestBody: null,
    responseSuccess: {
      status: "200 OK",
      body: [
        {
          id: 1,
          name: "Sample Coach",
          specialization: "Nutrition",
          certification: "Certified Health Coach",
          experience: 3,
          phoneNumber: "9876543210"
        },
        {
          id: 2,
          name: "Dr. Rachel Adams",
          specialization: "Holistic Wellness",
          certification: "ACE Certified Coach",
          experience: 5,
          phoneNumber: "9123456789"
        }
      ]
    }
  }
];

export const databaseSchema = {
  tableName: "health_coach",
  description: "Primary relational table storing health coach application records.",
  columns: [
    { name: "id", type: "INT", key: "PK", extra: "AUTO_INCREMENT", description: "Primary key, unique identifier for each health coach record." },
    { name: "name", type: "VARCHAR(255)", key: "-", extra: "NOT NULL", description: "Full name of the health coach applicant." },
    { name: "specialization", type: "VARCHAR(255)", key: "-", extra: "NOT NULL", description: "Coaching discipline (e.g., Nutrition, Fitness, Mental Wellness)." },
    { name: "certification", type: "VARCHAR(255)", key: "-", extra: "NOT NULL", description: "Accreditation or professional certification details." },
    { name: "experience", type: "INT", key: "-", extra: "NOT NULL", description: "Total professional coaching experience in years." },
    { name: "phoneNumber", type: "VARCHAR(20)", key: "-", extra: "NOT NULL", description: "Direct contact telephone number of the coach." }
  ],
  ormDetails: [
    { title: "Spring Data JPA", note: "Provides repository abstraction with built-in CRUD operations via JpaRepository<HealthCoach, Integer>." },
    { title: "Hibernate ORM", note: "Translates Java entity annotations (@Entity, @Table, @Id) into SQL queries for MySQL dialect." },
    { title: "Auto-Generated ID", note: "@GeneratedValue(strategy = GenerationType.IDENTITY) delegates primary key sequence to MySQL auto-increment." }
  ]
};

export const codeSnippets = {
  applyForm: `// ApplyForm.jsx - Application Submission Form & Client Validation
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ApplyForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    specialization: '',
    certification: '',
    experience: '',
    phoneNumber: ''
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.specialization.trim()) newErrors.specialization = 'Specialization is required';
    if (!formData.certification.trim()) newErrors.certification = 'Certification is required';
    if (!formData.experience || Number(formData.experience) < 0) {
      newErrors.experience = 'Experience must be a valid number or at least 0';
    }
    const phoneRegex = /^[0-9+\-\\s()]{7,15}$/;
    if (!phoneRegex.test(formData.phoneNumber.trim())) {
      newErrors.phoneNumber = 'Invalid phone number format';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const payload = {
      name: formData.name.trim(),
      specialization: formData.specialization.trim(),
      certification: formData.certification.trim(),
      experience: parseInt(formData.experience, 10),
      phoneNumber: formData.phoneNumber.trim()
    };

    const response = await fetch('http://localhost:8080/addCoach', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      setTimeout(() => navigate('/getAllCoaches'), 1200);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Name, Specialization, Certification, Experience, Phone inputs */}
      <button type="submit">Submit Application</button>
    </form>
  );
};`,

  displayCoach: `// DisplayHealthCoach.jsx - Live Data Fetching & Table Rendering
import React, { useEffect, useState } from 'react';

const DisplayHealthCoach = () => {
  const [coaches, setCoaches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCoaches = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:8080/getAllCoaches');
      if (response.ok) {
        const data = await response.json();
        setCoaches(data);
      } else {
        setError('Failed to fetch health coaches');
      }
    } catch (err) {
      setError('Error connecting to server');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoaches();
  }, []);

  return (
    <div className="display-card">
      <h2>Submitted Health Coach Applications</h2>
      {loading ? <p>Loading...</p> : (
        <table className="coach-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Specialization</th>
              <th>Certification</th>
              <th>Experience</th>
              <th>Phone</th>
            </tr>
          </thead>
          <tbody>
            {coaches.map(coach => (
              <tr key={coach.id}>
                <td>#{coach.id}</td>
                <td>{coach.name}</td>
                <td>{coach.specialization}</td>
                <td>{coach.certification}</td>
                <td>{coach.experience} yrs</td>
                <td>{coach.phoneNumber}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};`,

  healthCoachEntity: `// HealthCoach.java - JPA Entity Mapping
package com.examly.springapp.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "health_coach")
public class HealthCoach {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String name;
    private String specialization;
    private String certification;
    private int experience;
    private String phoneNumber;

    public HealthCoach() {}

    public HealthCoach(String name, String specialization, String certification, int experience, String phoneNumber) {
        this.name = name;
        this.specialization = specialization;
        this.certification = certification;
        this.experience = experience;
        this.phoneNumber = phoneNumber;
    }

    // Getters and Setters...
}`,

  controller: `// HealthCoachController.java - REST API Endpoints
package com.examly.springapp.controller;

import com.examly.springapp.entity.HealthCoach;
import com.examly.springapp.service.HealthCoachService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:8081")
public class HealthCoachController {

    @Autowired
    private HealthCoachService coachService;

    @PostMapping("/addCoach")
    public HealthCoach addCoach(@RequestBody HealthCoach coach) {
        return coachService.addCoach(coach);
    }

    @GetMapping("/getAllCoaches")
    public List<HealthCoach> getAllCoaches() {
        return coachService.getAllCoaches();
    }
}`,

  webConfig: `// WebConfig.java - Cross-Origin Resource Sharing (CORS) Configuration
package com.examly.springapp.configuration;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**")
                .allowedOrigins("http://localhost:8081")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true);
    }
}`
};

export const testingData = {
  categories: [
    {
      name: "Frontend Testing",
      scope: "Client-side UX and validation",
      description: "Tested React navigation, input bindings, error state triggers, and dynamic table rendering.",
      points: [
        "Verified `/` home view loads with call to action",
        "Verified `/apply` inputs enforce required validation",
        "Verified non-negative numbers for experience",
        "Verified regex phone validation for diverse formats",
        "Verified automatic redirect to `/getAllCoaches` on success"
      ]
    },
    {
      name: "Backend REST Testing",
      scope: "Spring Boot controller & service layer",
      description: "Tested endpoint responses, HTTP status codes, and JSON payload serialization.",
      points: [
        "Verified POST `/addCoach` accepts JSON payload",
        "Verified controller delegates to HealthCoachService",
        "Verified GET `/getAllCoaches` returns JSON array",
        "Verified proper 200/201 response status code headers"
      ]
    },
    {
      name: "Database Persistence Testing",
      scope: "MySQL & Hibernate ORM layer",
      description: "Tested relational storage, column type compatibility, and primary key sequencing.",
      points: [
        "Verified table `health_coach` created automatically",
        "Verified auto-increment ID generation per insert",
        "Verified persistence across server restarts in MySQL",
        "Verified column constraints (VARCHAR, INT) integrity"
      ]
    },
    {
      name: "Integration & CORS Testing",
      scope: "End-to-end full-stack pipeline",
      description: "Tested cross-port communication between React (8081) and Spring Boot (8080).",
      points: [
        "Verified CORS preflight OPTIONS request returns 200",
        "Verified React fetch sends application/json headers",
        "Verified newly submitted coach appears in GET list",
        "Verified error states when server is unreachable"
      ]
    }
  ],
  testCases: [
    { id: "TC-01", area: "Frontend", description: "Validate empty submission on application form", expected: "Validation errors displayed under each mandatory field", status: "Verified" },
    { id: "TC-02", area: "Frontend", description: "Validate invalid phone number (e.g., 'abc12')", expected: "Error: 'Invalid phone number format' displayed", status: "Verified" },
    { id: "TC-03", area: "Backend", description: "POST /addCoach with valid JSON payload", expected: "HTTP 200/201 with saved HealthCoach object containing generated ID", status: "Verified" },
    { id: "TC-04", area: "Backend", description: "GET /getAllCoaches with populated database", expected: "HTTP 200 with JSON list of all stored health coach entities", status: "Verified" },
    { id: "TC-05", area: "Database", description: "Insert new record through Spring Data JPA", expected: "Record persists in MySQL `health_coach` table with autoincrement ID", status: "Verified" },
    { id: "TC-06", area: "Integration", description: "Frontend on port 8081 sends POST to backend on port 8080", expected: "Request allowed via WebConfig CORS; record successfully created", status: "Verified" },
    { id: "TC-07", area: "Unit Testing", description: "JUnit test suite for service layer methods", expected: "Unit tests run via Maven test runner", status: "Configured (JUnit 5)" }
  ]
};

export const developerInfo = {
  name: "Anslin Sheka J",
  title: "Full-Stack Software Developer",
  degree: "Bachelor of Engineering (B.E.)",
  department: "Computer Science and Engineering",
  institution: "Sri Krishna College of Technology (SKCT), Coimbatore",
  email: "anslinsheka@gmail.com",
  github: "https://github.com/anslinsheka-j",
  linkedin: "https://www.linkedin.com/in/anslin-sheka-j-1728b6326",
  bio: "Passionate computer science engineering student specializing in modern web architecture, enterprise Java backends with Spring Boot, and responsive React user interfaces.",
  academicContext: "Academic Capstone / Coursework Project - Designed and implemented as part of full-stack engineering curriculum."
};
