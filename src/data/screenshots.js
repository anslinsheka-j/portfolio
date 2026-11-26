export const screenshotsData = [
  {
    id: "home-page",
    title: "Application Landing Page",
    category: "Home Page",
    filename: "home-page.png",
    src: "/screenshots/home-page.png",
    description: "The primary entry view of the Health Coach Application System. Welcomes users with a clean, branded healthcare interface and provides direct navigation to the coach application form and registered coach roster.",
    highlights: [
      "Branded header with application title",
      "Welcome card with introduction copy",
      "Call-to-Action button 'Become a Health Coach' routing to /apply",
      "Persistent navigation bar with active route highlighting"
    ],
    technicalContext: "Served by Home.jsx at route '/' on http://localhost:8081.",
    blueprintType: "home"
  },
  {
    id: "navbar",
    title: "Responsive Navigation Bar",
    category: "Navigation Bar",
    filename: "navbar.png",
    src: "/screenshots/navbar.png",
    description: "Top navigation bar providing seamless client-side page transitions via React Router without page reloads. Highlights active link states dynamically based on location.pathname.",
    highlights: [
      "Application title: 'Health Coach Application'",
      "Nav link 'Home' -> '/'",
      "Nav link 'Health Coach Details' -> '/getAllCoaches'",
      "Responsive layout for mobile & desktop viewports"
    ],
    technicalContext: "Component NavBar.jsx mounted in App.jsx above Routes container.",
    blueprintType: "navbar"
  },
  {
    id: "application-form",
    title: "Health Coach Application Form",
    category: "Health Coach Application Form",
    filename: "application-form.png",
    src: "/screenshots/application-form.png",
    description: "Structured application submission form collecting all required coach profile information: full name, coaching specialization, professional certification, years of experience, and contact phone number.",
    highlights: [
      "Clean card container with heading 'Apply to Become a Health Coach'",
      "Five controlled input fields bound to React state",
      "Type 'number' input for experience years",
      "Full-width submit button triggering handleSubmit"
    ],
    technicalContext: "Component ApplyForm.jsx rendering controlled inputs at '/apply'.",
    blueprintType: "form"
  },
  {
    id: "form-validation",
    title: "Client-Side Form Validation",
    category: "Form Validation",
    filename: "form-validation.png",
    src: "/screenshots/form-validation.png",
    description: "Interactive client-side validation preventing invalid or empty submissions. Highlights input borders with error styling and displays specific error messages beneath invalid fields.",
    highlights: [
      "Required field checks on Name, Specialization, and Certification",
      "Numeric validation ensuring Experience is non-negative",
      "Regex validation for Phone Number pattern",
      "Dynamic red input borders and error message labels"
    ],
    technicalContext: "Implemented in validateForm() inside ApplyForm.jsx prior to network fetch.",
    blueprintType: "validation"
  },
  {
    id: "application-submission",
    title: "Application Submission & Feedback",
    category: "Application Submission",
    filename: "application-submission.png",
    src: "/screenshots/application-submission.png",
    description: "Success feedback alert shown upon receiving HTTP 200/201 from Spring Boot backend. Displays success notification and triggers automated redirect to the coach roster.",
    highlights: [
      "Green success alert: 'Application submitted successfully!'",
      "Automatic form reset upon successful dispatch",
      "Automated navigation to '/getAllCoaches' after 1.2s delay",
      "Console telemetry logging response status"
    ],
    technicalContext: "Handled in ApplyForm.jsx handleSubmit() async fetch handler.",
    blueprintType: "submission"
  },
  {
    id: "health-coach-list",
    title: "Display Health Coach Details",
    category: "Display Health Coach Details",
    filename: "health-coach-list.png",
    src: "/screenshots/health-coach-list.png",
    description: "Comprehensive data table displaying all registered health coaches retrieved from the MySQL database via Spring Boot GET /getAllCoaches API.",
    highlights: [
      "Table columns: ID, Name, Specialization, Certification, Experience, Phone Number",
      "Styled specialization badges (Nutrition, Holistic Wellness, Fitness)",
      "Loading spinner and error feedback states",
      "Empty state illustration when no records are registered"
    ],
    technicalContext: "Component DisplayHealthCoach.jsx fetching data on component mount (useEffect).",
    blueprintType: "table"
  },
  {
    id: "backend-api-testing",
    title: "Backend API Testing (Postman / Thunder Client)",
    category: "Backend API Testing",
    filename: "postman-api.png",
    src: "/screenshots/postman-api.png",
    description: "API testing interface displaying HTTP POST /addCoach and GET /getAllCoaches execution, verifying JSON payloads, 200 OK status codes, and response headers.",
    highlights: [
      "POST http://localhost:8080/addCoach with sample JSON payload",
      "GET http://localhost:8080/getAllCoaches returning JSON array",
      "Response time < 50ms and 200 OK status verification",
      "Header verification: Content-Type: application/json"
    ],
    technicalContext: "Executed using Postman and Thunder Client against Spring Boot server.",
    blueprintType: "api"
  },
  {
    id: "database-records",
    title: "MySQL Database Records (health_coach Table)",
    category: "Database Records",
    filename: "database-records.png",
    src: "/screenshots/database-records.png",
    description: "Database viewer showing raw table structure and stored records inside the MySQL `health_coach` table, verifying Hibernate ORM persistence and auto-increment IDs.",
    highlights: [
      "Table name: `health_coach` in database `healthcoachdb`",
      "Primary key: id (auto_increment, integer)",
      "Columns: name, specialization, certification, experience, phone_number",
      "Persisted records matching submitted application details"
    ],
    technicalContext: "MySQL 8.x schema managed via Spring Data JPA and Hibernate.",
    blueprintType: "database"
  }
];
