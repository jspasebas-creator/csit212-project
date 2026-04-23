const siteData = {
  courses: [
    {
      code: "CSIT 212",
      title: "Web Design and Development",
      instructor: "Prof. Morgan Lee",
      schedule: "Tue / Thu • 10:00 AM",
      progress: 88,
      focus: "Finish the final project pages, test responsive layout, and tighten accessibility.",
      upcoming: "Final website submission due May 1, 2026",
      note: "Strong progress. Prioritize final polish and deployment readiness."
    },
    {
      code: "CSIT 230",
      title: "Database Systems",
      instructor: "Dr. Elaine Patel",
      schedule: "Mon / Wed • 1:30 PM",
      progress: 74,
      focus: "Review joins, normalization, and query optimization before the schema quiz.",
      upcoming: "SQL lab due April 29, 2026",
      note: "Spend one extra block practicing multi-table queries."
    },
    {
      code: "CS 240",
      title: "Data Structures",
      instructor: "Prof. Jonah Ramirez",
      schedule: "Fri • 9:00 AM",
      progress: 81,
      focus: "Practice recursion, trees, and runtime analysis for the upcoming exam.",
      upcoming: "Exam review packet due May 3, 2026",
      note: "Exam prep matters more than routine reading this week."
    }
  ],
  assignments: [
    {
      title: "Final Website Project",
      course: "CSIT 212",
      due: "2026-05-01",
      priority: "High",
      status: "In Progress",
      details: "Complete all pages, verify mobile layout, and prepare for GitHub Pages deployment."
    },
    {
      title: "Flexbox Reflection Post",
      course: "CSIT 212",
      due: "2026-04-27",
      priority: "Medium",
      status: "Needs Review",
      details: "Proofread the short post explaining responsive layout decisions."
    },
    {
      title: "Normalization Worksheet",
      course: "CSIT 230",
      due: "2026-04-28",
      priority: "High",
      status: "Not Started",
      details: "Convert sample tables to 3NF and explain key choices."
    },
    {
      title: "SQL Query Lab",
      course: "CSIT 230",
      due: "2026-04-29",
      priority: "Medium",
      status: "In Progress",
      details: "Write joins, grouping queries, and one subquery for the movie database."
    },
    {
      title: "Binary Tree Practice Set",
      course: "CS 240",
      due: "2026-04-30",
      priority: "High",
      status: "In Progress",
      details: "Solve traversal and insertion problems before the review session."
    },
    {
      title: "Algorithm Journal Entry",
      course: "CS 240",
      due: "2026-05-03",
      priority: "Low",
      status: "Not Started",
      details: "Summarize one efficient algorithm and reflect on time complexity."
    },
    {
      title: "Course Forum Reply",
      course: "CSIT 230",
      due: "2026-04-25",
      priority: "Low",
      status: "Completed",
      details: "Respond to a peer discussion about database indexing tradeoffs."
    }
  ],
  planner: [
    {
      day: "Monday",
      block: "4:00 PM - 5:30 PM",
      course: "CSIT 230",
      task: "Normalization worksheet and SQL practice"
    },
    {
      day: "Tuesday",
      block: "6:00 PM - 8:00 PM",
      course: "CSIT 212",
      task: "Homepage and assignments page final revisions"
    },
    {
      day: "Wednesday",
      block: "3:30 PM - 5:00 PM",
      course: "CS 240",
      task: "Binary tree drills and big-O review"
    },
    {
      day: "Thursday",
      block: "7:00 PM - 8:30 PM",
      course: "CSIT 212",
      task: "Accessibility pass and deployment checklist"
    },
    {
      day: "Friday",
      block: "2:00 PM - 3:30 PM",
      course: "CS 240",
      task: "Recursion flashcards and exam summary sheet"
    },
    {
      day: "Saturday",
      block: "10:00 AM - 12:00 PM",
      course: "CSIT 230",
      task: "Long-form SQL lab completion"
    }
  ],
  goals: [
    {
      title: "Data Structures Exam Prep",
      progress: 65,
      target: "Finish two tree problem sets and one runtime review session by April 30."
    },
    {
      title: "Database Systems Quiz Review",
      progress: 50,
      target: "Master normalization steps and practice five joins before April 29."
    },
    {
      title: "CSIT 212 Final Submission",
      progress: 82,
      target: "Complete site polishing, final content review, and hosting upload by May 1."
    }
  ],
  resources: [
    {
      title: "MDN Web Docs",
      category: "Frontend Reference",
      description: "Reliable HTML, CSS, and JavaScript documentation for web projects.",
      url: "https://developer.mozilla.org/"
    },
    {
      title: "W3C Accessibility Fundamentals",
      category: "Accessibility",
      description: "Quick guidance for creating usable and accessible web pages.",
      url: "https://www.w3.org/WAI/fundamentals/accessibility-intro/"
    },
    {
      title: "VisuAlgo",
      category: "Algorithms",
      description: "Interactive visualizations for data structures and algorithm concepts.",
      url: "https://visualgo.net/en"
    },
    {
      title: "SQLBolt",
      category: "Databases",
      description: "Short guided lessons for practicing SQL queries and concepts.",
      url: "https://sqlbolt.com/"
    }
  ],
  notes: [
    {
      title: "CSIT 212 Reminder",
      bullets: [
        "Check contrast and spacing on mobile screens before submitting.",
        "Keep navigation links consistent on every page.",
        "Use semantic headings and descriptive button labels."
      ]
    },
    {
      title: "Database Review Notes",
      bullets: [
        "Start normalization by identifying repeating groups and partial dependencies.",
        "Write joins carefully and confirm primary key relationships first.",
        "Practice aggregate queries with GROUP BY and HAVING."
      ]
    },
    {
      title: "Data Structures Tips",
      bullets: [
        "Always trace recursive base cases before analyzing runtime.",
        "Compare tree traversals side by side to see the order differences.",
        "Sketch pointer changes when reviewing linked structures."
      ]
    }
  ],
  prompts: [
    {
      title: "Prompt 1",
      prompt:
        "Build a polished public static website called 'CS Course Manager' for a CSIT final project. Include pages for dashboard, courses, assignments, study planner, resources, and AI process.",
      outcome:
        "Produced the overall site architecture, page list, and the shared navigation and layout strategy."
    },
    {
      title: "Prompt 2",
      prompt:
        "Use responsive HTML, CSS, and JavaScript with a modern but not overly flashy design that can be deployed directly on GitHub Pages.",
      outcome:
        "Generated the static-file approach, responsive grid system, reusable CSS design tokens, and lightweight JavaScript structure."
    },
    {
      title: "Prompt 3",
      prompt:
        "Create example student content for courses, assignments, due dates, weekly study blocks, exam goals, and study resources.",
      outcome:
        "Filled the site with realistic sample academic data instead of placeholder text."
    },
    {
      title: "Prompt 4",
      prompt:
        "Add an assignments page with filters for priority and status, plus dashboard summary cards that update from the same sample data.",
      outcome:
        "Created the interactive assignment filter chips and the dynamic homepage overview sections."
    },
    {
      title: "Prompt 5",
      prompt:
        "Add a dedicated AI Process page that explains how the website was created with AI and lists the major prompts used with short explanations of the results.",
      outcome:
        "Produced the documentation page required by the project and summarized the AI-generated workflow."
    }
  ]
};

const formatDate = (dateString) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(`${dateString}T00:00:00`));

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const setCurrentYear = () => {
  const yearSpan = document.getElementById("currentYear");

  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
};

const setActiveNav = () => {
  const page = document.body.dataset.page;
  const navLinks = document.querySelectorAll(".site-nav a");
  const navMap = {
    home: "index.html",
    courses: "courses.html",
    assignments: "assignments.html",
    planner: "study-planner.html",
    resources: "resources.html",
    "ai-process": "ai-process.html"
  };

  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === navMap[page];

    if (isActive) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });
};

const setupMenuToggle = () => {
  const button = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");

  if (!button || !nav) {
    return;
  }

  button.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
  });
};

const renderStats = () => {
  const statsGrid = document.getElementById("statsGrid");

  if (!statsGrid) {
    return;
  }

  const openAssignments = siteData.assignments.filter(
    (assignment) => assignment.status !== "Completed"
  );
  const highPriority = openAssignments.filter((assignment) => assignment.priority === "High");
  const soonestDue = [...openAssignments].sort((a, b) => new Date(a.due) - new Date(b.due))[0];
  const totalStudyHours = siteData.planner.length * 1.5;

  const stats = [
    {
      label: "Active Courses",
      value: String(siteData.courses.length),
      detail: "Three focused classes this semester"
    },
    {
      label: "Open Assignments",
      value: String(openAssignments.length),
      detail: "Tasks that still need attention"
    },
    {
      label: "Highest Priority",
      value: `${highPriority.length} task${highPriority.length === 1 ? "" : "s"}`,
      detail: soonestDue ? `Next due: ${formatDate(soonestDue.due)}` : "Nothing urgent right now"
    },
    {
      label: "Planned Study Time",
      value: `${totalStudyHours}+ hrs`,
      detail: "Scheduled for this week"
    }
  ];

  statsGrid.innerHTML = stats
    .map(
      (stat) => `
        <article class="mini-card">
          <p class="mini-label">${stat.label}</p>
          <strong>${stat.value}</strong>
          <p>${stat.detail}</p>
        </article>
      `
    )
    .join("");
};

const renderUrgentAssignments = () => {
  const urgentAssignments = document.getElementById("urgentAssignments");

  if (!urgentAssignments) {
    return;
  }

  const urgentItems = [...siteData.assignments]
    .filter((assignment) => assignment.priority === "High" && assignment.status !== "Completed")
    .sort((a, b) => new Date(a.due) - new Date(b.due))
    .slice(0, 3);

  urgentAssignments.innerHTML = urgentItems
    .map(
      (assignment) => `
        <article class="stack-item">
          <strong>${assignment.title}</strong>
          <p>${assignment.course}</p>
          <div class="stack-meta">
            <span>${formatDate(assignment.due)}</span>
            <span class="priority-badge priority-${slugify(assignment.priority)}">${assignment.priority} priority</span>
          </div>
        </article>
      `
    )
    .join("");
};

const renderCourseSnapshot = () => {
  const courseSnapshot = document.getElementById("courseSnapshot");

  if (!courseSnapshot) {
    return;
  }

  courseSnapshot.innerHTML = siteData.courses
    .map(
      (course) => `
        <article class="stack-item">
          <strong>${course.code}</strong>
          <p>${course.title}</p>
          <div class="progress-bar" aria-label="${course.code} progress">
            <span style="width: ${course.progress}%"></span>
          </div>
          <div class="stack-meta">
            <span>${course.progress}% complete</span>
            <span>${course.schedule}</span>
          </div>
        </article>
      `
    )
    .join("");
};

const renderPlannerHighlights = () => {
  const plannerHighlights = document.getElementById("plannerHighlights");

  if (!plannerHighlights) {
    return;
  }

  plannerHighlights.innerHTML = siteData.planner
    .slice(0, 4)
    .map(
      (session) => `
        <article class="plan-card">
          <span class="day-label">${session.day}</span>
          <h3>${session.course}</h3>
          <span class="time-chip">${session.block}</span>
          <p>${session.task}</p>
        </article>
      `
    )
    .join("");
};

const renderResourceSpotlight = () => {
  const resourceSpotlight = document.getElementById("resourceSpotlight");

  if (!resourceSpotlight) {
    return;
  }

  resourceSpotlight.innerHTML = siteData.resources
    .slice(0, 3)
    .map(
      (resource) => `
        <article class="stack-item">
          <strong>${resource.title}</strong>
          <p>${resource.description}</p>
          <div class="stack-meta">
            <span>${resource.category}</span>
          </div>
        </article>
      `
    )
    .join("");
};

const renderCoursesPage = () => {
  const courseGrid = document.getElementById("courseGrid");
  const courseInsights = document.getElementById("courseInsights");

  if (courseGrid) {
    courseGrid.innerHTML = siteData.courses
      .map(
        (course) => `
          <article class="course-card">
            <div class="course-card-header">
              <div>
                <span class="code-badge">${course.code}</span>
                <h3>${course.title}</h3>
              </div>
              <strong>${course.progress}%</strong>
            </div>
            <p>${course.instructor}</p>
            <div class="meta-row">
              <span>${course.schedule}</span>
              <span>${course.upcoming}</span>
            </div>
            <div class="progress-bar" aria-label="${course.code} progress">
              <span style="width: ${course.progress}%"></span>
            </div>
            <p><strong>Current focus:</strong> ${course.focus}</p>
          </article>
        `
      )
      .join("");
  }

  if (courseInsights) {
    courseInsights.innerHTML = siteData.courses
      .map(
        (course) => `
          <article class="insight-card">
            <strong>${course.code}</strong>
            <p>${course.note}</p>
          </article>
        `
      )
      .join("");
  }
};

const createAssignmentCard = (assignment) => `
  <article class="assignment-card">
    <div class="assignment-topline">
      <div>
        <span class="code-badge">${assignment.course}</span>
        <h3>${assignment.title}</h3>
      </div>
      <span class="priority-badge priority-${slugify(assignment.priority)}">${assignment.priority}</span>
    </div>
    <div class="meta-row">
      <span>Due ${formatDate(assignment.due)}</span>
      <span class="status-badge status-${slugify(assignment.status)}">${assignment.status}</span>
    </div>
    <p>${assignment.details}</p>
  </article>
`;

const renderAssignmentsPage = () => {
  const assignmentGrid = document.getElementById("assignmentGrid");
  const assignmentFilters = document.getElementById("assignmentFilters");

  if (!assignmentGrid || !assignmentFilters) {
    return;
  }

  const filterOptions = [
    {
      key: "all",
      label: "All"
    },
    {
      key: "priority-high",
      label: "High Priority"
    },
    {
      key: "status-in-progress",
      label: "In Progress"
    },
    {
      key: "status-needs-review",
      label: "Needs Review"
    },
    {
      key: "status-completed",
      label: "Completed"
    }
  ];

  const renderAssignments = (filterKey) => {
    const filteredAssignments = siteData.assignments.filter((assignment) => {
      if (filterKey === "all") {
        return true;
      }

      if (filterKey.startsWith("priority-")) {
        return slugify(assignment.priority) === filterKey.replace("priority-", "");
      }

      if (filterKey.startsWith("status-")) {
        return slugify(assignment.status) === filterKey.replace("status-", "");
      }

      return true;
    });

    assignmentGrid.innerHTML = filteredAssignments
      .sort((a, b) => new Date(a.due) - new Date(b.due))
      .map(createAssignmentCard)
      .join("");
  };

  assignmentFilters.innerHTML = filterOptions
    .map(
      (option, index) => `
        <button
          class="filter-chip${index === 0 ? " active" : ""}"
          type="button"
          data-filter="${option.key}"
          aria-pressed="${index === 0 ? "true" : "false"}"
        >
          ${option.label}
        </button>
      `
    )
    .join("");

  assignmentFilters.addEventListener("click", (event) => {
    const target = event.target.closest("[data-filter]");

    if (!target) {
      return;
    }

    assignmentFilters.querySelectorAll(".filter-chip").forEach((button) => {
      button.classList.toggle("active", button === target);
      button.setAttribute("aria-pressed", String(button === target));
    });

    renderAssignments(target.dataset.filter);
  });

  renderAssignments("all");
};

const renderPlannerPage = () => {
  const weeklyPlanner = document.getElementById("weeklyPlanner");
  const goalList = document.getElementById("goalList");
  const plannerInsights = document.getElementById("plannerInsights");

  if (weeklyPlanner) {
    weeklyPlanner.innerHTML = siteData.planner
      .map(
        (session) => `
          <article class="plan-card">
            <span class="day-label">${session.day}</span>
            <h3>${session.task}</h3>
            <span class="time-chip">${session.block}</span>
            <p>${session.course}</p>
          </article>
        `
      )
      .join("");
  }

  if (goalList) {
    goalList.innerHTML = siteData.goals
      .map(
        (goal) => `
          <article class="goal-card">
            <div class="goal-card-header">
              <h3>${goal.title}</h3>
              <strong>${goal.progress}%</strong>
            </div>
            <p>${goal.target}</p>
            <div class="goal-progress">
              <div class="progress-bar" aria-label="${goal.title} progress">
                <span style="width: ${goal.progress}%"></span>
              </div>
            </div>
          </article>
        `
      )
      .join("");
  }

  if (plannerInsights) {
    const insights = [
      "Use Tuesday and Thursday for CSIT 212 so the final project keeps steady momentum.",
      "Front-load database work early in the week to avoid overlapping with web design deadlines.",
      "Leave Saturday for the longest focus session because SQL labs usually need uninterrupted time."
    ];

    plannerInsights.innerHTML = insights
      .map(
        (insight) => `
          <article class="insight-card">
            <p>${insight}</p>
          </article>
        `
      )
      .join("");
  }
};

const renderResourcesPage = () => {
  const resourceGrid = document.getElementById("resourceGrid");
  const notesGrid = document.getElementById("notesGrid");

  if (resourceGrid) {
    resourceGrid.innerHTML = siteData.resources
      .map(
        (resource) => `
          <article class="resource-card">
            <div class="resource-card-header">
              <div>
                <span class="code-badge">${resource.category}</span>
                <h3>${resource.title}</h3>
              </div>
            </div>
            <p>${resource.description}</p>
            <a class="resource-link" href="${resource.url}" target="_blank" rel="noreferrer">
              Visit Resource
            </a>
          </article>
        `
      )
      .join("");
  }

  if (notesGrid) {
    notesGrid.innerHTML = siteData.notes
      .map(
        (note) => `
          <article class="note-card">
            <h3>${note.title}</h3>
            <ul>
              ${note.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
            </ul>
          </article>
        `
      )
      .join("");
  }
};

const renderPromptLog = () => {
  const promptList = document.getElementById("promptList");

  if (!promptList) {
    return;
  }

  promptList.innerHTML = siteData.prompts
    .map(
      (entry) => `
        <article class="prompt-card">
          <span class="step-index">${entry.title}</span>
          <pre>${entry.prompt}</pre>
          <p>${entry.outcome}</p>
        </article>
      `
    )
    .join("");
};

document.addEventListener("DOMContentLoaded", () => {
  setCurrentYear();
  setActiveNav();
  setupMenuToggle();
  renderStats();
  renderUrgentAssignments();
  renderCourseSnapshot();
  renderPlannerHighlights();
  renderResourceSpotlight();
  renderCoursesPage();
  renderAssignmentsPage();
  renderPlannerPage();
  renderResourcesPage();
  renderPromptLog();
});
