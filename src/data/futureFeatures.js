export const futureEnhancements = [
  {
    id: 1,
    title: "User Authentication & RBAC",
    status: "Planned",
    timeline: "Phase 2",
    description: "Implement JSON Web Token (JWT) stateless authentication and Role-Based Access Control distinguishing Applicants, Reviewers, and Administrators.",
    features: [
      "BCrypt password hashing for secure credential storage",
      "Stateless JWT tokens issued upon login",
      "Restricted endpoints based on user roles (APPLICANT, REVIEWER, ADMIN)",
      "Secure registration workflows for candidate applicants"
    ],
    icon: "ShieldAlert"
  },
  {
    id: 2,
    title: "Advanced Search & Filtering",
    status: "Planned",
    timeline: "Phase 2",
    description: "Enable reviewers and administrators to search through hundreds of coach profiles using multi-parameter queries.",
    features: [
      "Filter by specialization category (Nutrition, Fitness, Mental Health)",
      "Experience range slider (e.g. 3+ years, 5+ years)",
      "Real-time search bar by applicant name and phone number",
      "Instant query results with debounced client-side filtering"
    ],
    icon: "Search"
  },
  {
    id: 3,
    title: "Appointment Scheduling System",
    status: "Planned",
    timeline: "Phase 3",
    description: "Allow registered users to directly book consultation sessions with certified health coaches based on coach availability.",
    features: [
      "Interactive calendar showing coach available time slots",
      "Booking confirmation and calendar invitation dispatch",
      "Rescheduling and cancellation workflows",
      "Timezone synchronization for remote video consultations"
    ],
    icon: "Calendar"
  },
  {
    id: 4,
    title: "Health Coach Individual Profiles",
    status: "Planned",
    timeline: "Phase 2",
    description: "Rich individual profile pages showcasing detailed credentials, philosophy, client reviews, and downloadable resumes.",
    features: [
      "Dedicated route `/coach/:id` with dynamic SEO meta-tags",
      "Comprehensive biography, educational background & certifications",
      "Client testimonial ratings and review metrics",
      "Direct contact inquiry form"
    ],
    icon: "UserCheck"
  },
  {
    id: 5,
    title: "Administrative Reviewer Dashboard",
    status: "Planned",
    timeline: "Phase 3",
    description: "Dedicated control panel for college evaluators and administrators to review pending submissions and update application statuses.",
    features: [
      "Application lifecycle states: PENDING, UNDER_REVIEW, APPROVED, REJECTED",
      "One-click approval or rejection with reviewer audit notes",
      "Key Performance Indicator (KPI) metric cards",
      "Graphical charts displaying application submission trends over time"
    ],
    icon: "Sliders"
  },
  {
    id: 6,
    title: "Automated Notification System",
    status: "Planned",
    timeline: "Phase 3",
    description: "Real-time automated alerts notifying applicants when their application status transitions or when documents are reviewed.",
    features: [
      "Automated email notifications via Spring Mail / SMTP",
      "In-app notification bell dropdown for real-time alerts",
      "Application status change triggers (e.g. Approved / Under Review)",
      "Applicant reminder notifications for incomplete submissions"
    ],
    icon: "BellRing"
  },
  {
    id: 7,
    title: "Cloud Infrastructure & Containerization",
    status: "Planned",
    timeline: "Phase 4",
    description: "Containerize the frontend, backend, and MySQL database with Docker and deploy to cloud platforms with CI/CD automation.",
    features: [
      "Multi-stage Dockerfile for React build and Spring Boot JAR",
      "Docker Compose orchestration for local multi-container development",
      "Cloud deployment on AWS / Render / Vercel with HTTPS/TLS",
      "GitHub Actions pipeline for automated testing and builds"
    ],
    icon: "CloudUpload"
  }
];
