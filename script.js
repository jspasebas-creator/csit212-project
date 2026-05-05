const STORAGE_KEY = "cs-course-manager-data-v2";
const STATUS_FLOW = ["Not Started", "In Progress", "Needs Review", "Completed"];
const PRIORITY_ORDER = {
  High: 3,
  Medium: 2,
  Low: 1
};
const DAY_ORDER = {
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6,
  Sunday: 7
};

const DEFAULT_DATA = {
  courses: [
    {
      id: "course-csit-212",
      code: "CSIT 212",
      title: "Web Design and Development",
      instructor: "Prof. Morgan Lee",
      schedule: "Tue / Thu • 10:00 AM",
      progress: 88,
      focus: "Finish the final project pages, test responsive layout, and tighten accessibility.",
      upcoming: "Final website submission due May 12, 2026",
      note: "Strong progress. Prioritize final polish and deployment readiness."
    },
    {
      id: "course-csit-230",
      code: "CSIT 230",
      title: "Database Systems",
      instructor: "Dr. Elaine Patel",
      schedule: "Mon / Wed • 1:30 PM",
      progress: 74,
      focus: "Review joins, normalization, and query optimization before the schema quiz.",
      upcoming: "SQL lab due May 14, 2026",
      note: "Spend one extra block practicing multi-table queries."
    },
    {
      id: "course-cs-240",
      code: "CS 240",
      title: "Data Structures",
      instructor: "Prof. Jonah Ramirez",
      schedule: "Fri • 9:00 AM",
      progress: 81,
      focus: "Practice recursion, trees, and runtime analysis for the upcoming exam.",
      upcoming: "Exam review packet due May 16, 2026",
      note: "Exam prep matters more than routine reading this week."
    }
  ],
  assignments: [
    {
      id: "assignment-final-website-project",
      title: "Final Website Project",
      course: "CSIT 212",
      due: "2026-05-14",
      priority: "High",
      status: "In Progress",
      details: "Complete all pages, verify mobile layout, and prepare for GitHub Pages deployment."
    },
    {
      id: "assignment-flexbox-reflection",
      title: "Flexbox Reflection Post",
      course: "CSIT 212",
      due: "2026-05-09",
      priority: "Medium",
      status: "Needs Review",
      details: "Proofread the short post explaining responsive layout decisions."
    },
    {
      id: "assignment-normalization-worksheet",
      title: "Normalization Worksheet",
      course: "CSIT 230",
      due: "2026-05-10",
      priority: "High",
      status: "Not Started",
      details: "Convert sample tables to 3NF and explain key choices."
    },
    {
      id: "assignment-sql-query-lab",
      title: "SQL Query Lab",
      course: "CSIT 230",
      due: "2026-05-12",
      priority: "Medium",
      status: "In Progress",
      details: "Write joins, grouping queries, and one subquery for the movie database."
    },
    {
      id: "assignment-binary-tree-practice",
      title: "Binary Tree Practice Set",
      course: "CS 240",
      due: "2026-05-13",
      priority: "High",
      status: "In Progress",
      details: "Solve traversal and insertion problems before the review session."
    },
    {
      id: "assignment-algorithm-journal",
      title: "Algorithm Journal Entry",
      course: "CS 240",
      due: "2026-05-17",
      priority: "Low",
      status: "Not Started",
      details: "Summarize one efficient algorithm and reflect on time complexity."
    },
    {
      id: "assignment-course-forum-reply",
      title: "Course Forum Reply",
      course: "CSIT 230",
      due: "2026-05-08",
      priority: "Low",
      status: "Completed",
      details: "Respond to a peer discussion about database indexing tradeoffs."
    }
  ],
  planner: [
    {
      id: "planner-monday-sql",
      day: "Monday",
      block: "4:00 PM - 5:30 PM",
      course: "CSIT 230",
      task: "Normalization worksheet and SQL practice"
    },
    {
      id: "planner-tuesday-csit212",
      day: "Tuesday",
      block: "6:00 PM - 8:00 PM",
      course: "CSIT 212",
      task: "Homepage and assignments page final revisions"
    },
    {
      id: "planner-wednesday-cs240",
      day: "Wednesday",
      block: "3:30 PM - 5:00 PM",
      course: "CS 240",
      task: "Binary tree drills and big-O review"
    },
    {
      id: "planner-thursday-csit212",
      day: "Thursday",
      block: "7:00 PM - 8:30 PM",
      course: "CSIT 212",
      task: "Accessibility pass and deployment checklist"
    },
    {
      id: "planner-friday-cs240",
      day: "Friday",
      block: "2:00 PM - 3:30 PM",
      course: "CS 240",
      task: "Recursion flashcards and exam summary sheet"
    },
    {
      id: "planner-saturday-sql",
      day: "Saturday",
      block: "10:00 AM - 12:00 PM",
      course: "CSIT 230",
      task: "Long-form SQL lab completion"
    }
  ],
  goals: [
    {
      id: "goal-ds-exam",
      title: "Data Structures Exam Prep",
      progress: 65,
      target: "Finish two tree problem sets and one runtime review session by May 13."
    },
    {
      id: "goal-db-quiz",
      title: "Database Systems Quiz Review",
      progress: 50,
      target: "Master normalization steps and practice five joins before May 12."
    },
    {
      id: "goal-final-submission",
      title: "CSIT 212 Final Submission",
      progress: 82,
      target: "Complete site polishing, final content review, and hosting upload by May 14."
    }
  ],
  resources: [
    {
      id: "resource-mdn",
      title: "MDN Web Docs",
      category: "Frontend Reference",
      description: "Reliable HTML, CSS, and JavaScript documentation for web projects.",
      url: "https://developer.mozilla.org/"
    },
    {
      id: "resource-w3c-accessibility",
      title: "W3C Accessibility Fundamentals",
      category: "Accessibility",
      description: "Quick guidance for creating usable and accessible web pages.",
      url: "https://www.w3.org/WAI/fundamentals/accessibility-intro/"
    },
    {
      id: "resource-visualgo",
      title: "VisuAlgo",
      category: "Algorithms",
      description: "Interactive visualizations for data structures and algorithm concepts.",
      url: "https://visualgo.net/en"
    },
    {
      id: "resource-sqlbolt",
      title: "SQLBolt",
      category: "Databases",
      description: "Short guided lessons for practicing SQL queries and concepts.",
      url: "https://sqlbolt.com/"
    }
  ],
  notes: [
    {
      id: "note-csit-212-reminder",
      title: "CSIT 212 Reminder",
      bullets: [
        "Check contrast and spacing on mobile screens before submitting.",
        "Keep navigation links consistent on every page.",
        "Use semantic headings and descriptive button labels."
      ]
    },
    {
      id: "note-database-review",
      title: "Database Review Notes",
      bullets: [
        "Start normalization by identifying repeating groups and partial dependencies.",
        "Write joins carefully and confirm primary key relationships first.",
        "Practice aggregate queries with GROUP BY and HAVING."
      ]
    },
    {
      id: "note-data-structures",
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
        "Upgrade the static demo into a functional GitHub Pages app by adding localStorage-backed create, edit, delete, reset, and export features.",
      outcome:
        "Turned the project into a real client-side course manager where student data can be changed and saved directly in the browser."
    },
    {
      title: "Prompt 6",
      prompt:
        "Add management forms for courses, assignments, study blocks, goals, resources, and notes while keeping the website polished and responsive.",
      outcome:
        "Introduced editable workflows across the site and made the static project feel much closer to a usable student productivity application."
    }
  ]
};

const cloneData = (value) => JSON.parse(JSON.stringify(value));

const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const escapeAttr = (value) => escapeHtml(value);

const slugify = (value) =>
  String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const clampNumber = (value, min, max, fallback = min) => {
  const parsed = Number(value);

  if (Number.isNaN(parsed)) {
    return fallback;
  }

  return Math.min(max, Math.max(min, parsed));
};

const formatDate = (dateString) => {
  if (!dateString) {
    return "No due date";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(`${dateString}T00:00:00`));
};

const generateId = (prefix) =>
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

const safeUrl = (url) => {
  const normalized = String(url ?? "").trim();

  if (normalized.startsWith("https://") || normalized.startsWith("http://")) {
    return normalized;
  }

  return "#";
};

const parseBulletLines = (value) =>
  String(value ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

const storageAvailable = (() => {
  try {
    localStorage.setItem("__cs_course_manager_test__", "ok");
    localStorage.removeItem("__cs_course_manager_test__");
    return true;
  } catch (error) {
    return false;
  }
})();

let lastSavedAt = null;
const assignmentUiState = {
  filter: "all",
  search: "",
  sort: "due-asc"
};

const normalizeCourses = (courses) =>
  Array.isArray(courses)
    ? courses.map((course) => ({
        id: course.id || generateId("course"),
        code: String(course.code ?? "").trim(),
        title: String(course.title ?? "").trim(),
        instructor: String(course.instructor ?? "").trim(),
        schedule: String(course.schedule ?? "").trim(),
        progress: clampNumber(course.progress, 0, 100, 0),
        focus: String(course.focus ?? "").trim(),
        upcoming: String(course.upcoming ?? "").trim(),
        note: String(course.note ?? "").trim()
      }))
    : cloneData(DEFAULT_DATA.courses);

const normalizeAssignments = (assignments) =>
  Array.isArray(assignments)
    ? assignments.map((assignment) => ({
        id: assignment.id || generateId("assignment"),
        title: String(assignment.title ?? "").trim(),
        course: String(assignment.course ?? "").trim(),
        due: String(assignment.due ?? "").trim(),
        priority: ["High", "Medium", "Low"].includes(assignment.priority)
          ? assignment.priority
          : "Medium",
        status: STATUS_FLOW.includes(assignment.status) ? assignment.status : "Not Started",
        details: String(assignment.details ?? "").trim()
      }))
    : cloneData(DEFAULT_DATA.assignments);

const normalizePlanner = (planner) =>
  Array.isArray(planner)
    ? planner.map((session) => ({
        id: session.id || generateId("planner"),
        day: DAY_ORDER[session.day] ? session.day : "Monday",
        block: String(session.block ?? "").trim(),
        course: String(session.course ?? "").trim(),
        task: String(session.task ?? "").trim()
      }))
    : cloneData(DEFAULT_DATA.planner);

const normalizeGoals = (goals) =>
  Array.isArray(goals)
    ? goals.map((goal) => ({
        id: goal.id || generateId("goal"),
        title: String(goal.title ?? "").trim(),
        progress: clampNumber(goal.progress, 0, 100, 0),
        target: String(goal.target ?? "").trim()
      }))
    : cloneData(DEFAULT_DATA.goals);

const normalizeResources = (resources) =>
  Array.isArray(resources)
    ? resources.map((resource) => ({
        id: resource.id || generateId("resource"),
        title: String(resource.title ?? "").trim(),
        category: String(resource.category ?? "").trim(),
        description: String(resource.description ?? "").trim(),
        url: String(resource.url ?? "").trim()
      }))
    : cloneData(DEFAULT_DATA.resources);

const normalizeNotes = (notes) =>
  Array.isArray(notes)
    ? notes.map((note) => ({
        id: note.id || generateId("note"),
        title: String(note.title ?? "").trim(),
        bullets: Array.isArray(note.bullets) ? note.bullets.map((item) => String(item).trim()).filter(Boolean) : []
      }))
    : cloneData(DEFAULT_DATA.notes);

const normalizeState = (raw) => ({
  courses: normalizeCourses(raw?.courses),
  assignments: normalizeAssignments(raw?.assignments),
  planner: normalizePlanner(raw?.planner),
  goals: normalizeGoals(raw?.goals),
  resources: normalizeResources(raw?.resources),
  notes: normalizeNotes(raw?.notes),
  prompts: cloneData(DEFAULT_DATA.prompts)
});

const loadState = () => {
  if (!storageAvailable) {
    return cloneData(DEFAULT_DATA);
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return cloneData(DEFAULT_DATA);
    }

    return normalizeState(JSON.parse(stored));
  } catch (error) {
    return cloneData(DEFAULT_DATA);
  }
};

let appState = loadState();

const saveState = () => {
  lastSavedAt = new Date();

  if (!storageAvailable) {
    return;
  }

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      courses: appState.courses,
      assignments: appState.assignments,
      planner: appState.planner,
      goals: appState.goals,
      resources: appState.resources,
      notes: appState.notes
    })
  );
};

const renderEmptyState = (title, body) => `
  <article class="empty-state">
    <h3>${escapeHtml(title)}</h3>
    <p>${escapeHtml(body)}</p>
  </article>
`;

const getRelativeDueText = (dateString) => {
  if (!dateString) {
    return "No due date";
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dueDate = new Date(`${dateString}T00:00:00`);
  const diffDays = Math.round((dueDate - today) / 86400000);

  if (diffDays === 0) {
    return "Due today";
  }

  if (diffDays === 1) {
    return "Due tomorrow";
  }

  if (diffDays < 0) {
    return `${Math.abs(diffDays)} day${Math.abs(diffDays) === 1 ? "" : "s"} overdue`;
  }

  return `Due in ${diffDays} day${diffDays === 1 ? "" : "s"}`;
};

const getOpenAssignments = (courseCode) =>
  appState.assignments.filter(
    (assignment) => assignment.course === courseCode && assignment.status !== "Completed"
  ).length;

const getSoonestOpenAssignment = () =>
  [...appState.assignments]
    .filter((assignment) => assignment.status !== "Completed" && assignment.due)
    .sort((a, b) => new Date(a.due) - new Date(b.due))[0];

const getToastRegion = () => {
  let region = document.getElementById("toastRegion");

  if (!region) {
    region = document.createElement("div");
    region.id = "toastRegion";
    region.className = "toast-region";
    region.setAttribute("aria-live", "polite");
    region.setAttribute("aria-atomic", "true");
    document.body.appendChild(region);
  }

  return region;
};

const showToast = (message) => {
  const region = getToastRegion();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  region.appendChild(toast);

  window.setTimeout(() => {
    toast.remove();
  }, 3200);
};

const renderSaveStatus = () => {
  const saveStatus = document.getElementById("saveStatus");

  if (!saveStatus) {
    return;
  }

  if (!storageAvailable) {
    saveStatus.textContent = "Storage is unavailable here, so edits stay only for this browser session.";
    return;
  }

  if (!lastSavedAt) {
    saveStatus.textContent = "Auto-save is enabled for this browser.";
    return;
  }

  saveStatus.textContent = `Auto-saved locally at ${lastSavedAt.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit"
  })}.`;
};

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

const populateCourseSuggestions = () => {
  const optionsMarkup = appState.courses
    .map((course) => `<option value="${escapeAttr(course.code)}"></option>`)
    .join("");

  ["courseSuggestions", "plannerCourseSuggestions"].forEach((id) => {
    const list = document.getElementById(id);

    if (list) {
      list.innerHTML = optionsMarkup;
    }
  });
};

const updateAllViews = () => {
  renderDashboard();
  renderCoursesPage();
  renderAssignmentsPage();
  renderPlannerPage();
  renderResourcesPage();
  renderPromptLog();
  renderSaveStatus();
  populateCourseSuggestions();
};

const commitState = (message) => {
  saveState();
  updateAllViews();

  if (message) {
    showToast(message);
  }
};

const resetForm = (form, defaults = {}) => {
  form.reset();

  Object.entries(defaults).forEach(([key, value]) => {
    const field = form.elements.namedItem(key);

    if (field) {
      field.value = value;
    }
  });
};

const renderDashboard = () => {
  const currentFocusTitle = document.getElementById("currentFocusTitle");
  const currentFocusText = document.getElementById("currentFocusText");
  const heroPills = document.getElementById("heroPills");
  const statsGrid = document.getElementById("statsGrid");
  const urgentAssignments = document.getElementById("urgentAssignments");
  const courseSnapshot = document.getElementById("courseSnapshot");
  const plannerHighlights = document.getElementById("plannerHighlights");
  const resourceSpotlight = document.getElementById("resourceSpotlight");

  const soonestAssignment = getSoonestOpenAssignment();

  if (currentFocusTitle) {
    currentFocusTitle.textContent = soonestAssignment ? soonestAssignment.title : "Everything is caught up";
  }

  if (currentFocusText) {
    currentFocusText.textContent = soonestAssignment
      ? `${soonestAssignment.course} • ${formatDate(soonestAssignment.due)} • ${soonestAssignment.details}`
      : "Use the manager pages to add new courses, assignments, goals, and resources.";
  }

  if (heroPills) {
    const openAssignments = appState.assignments.filter(
      (assignment) => assignment.status !== "Completed"
    ).length;

    heroPills.innerHTML = `
      <span class="pill pill-brand">${appState.courses.length} Active Course${appState.courses.length === 1 ? "" : "s"}</span>
      <span class="pill pill-accent">${openAssignments} Open Task${openAssignments === 1 ? "" : "s"}</span>
      <span class="pill pill-neutral">${appState.goals.length} Study Goal${appState.goals.length === 1 ? "" : "s"}</span>
    `;
  }

  if (statsGrid) {
    const openAssignments = appState.assignments.filter(
      (assignment) => assignment.status !== "Completed"
    );
    const highPriority = openAssignments.filter((assignment) => assignment.priority === "High");
    const stats = [
      {
        label: "Active Courses",
        value: String(appState.courses.length),
        detail: "Editable and saved locally"
      },
      {
        label: "Open Assignments",
        value: String(openAssignments.length),
        detail: "Tasks that still need attention"
      },
      {
        label: "High Priority",
        value: `${highPriority.length} task${highPriority.length === 1 ? "" : "s"}`,
        detail: soonestAssignment ? `Next due: ${formatDate(soonestAssignment.due)}` : "Nothing urgent right now"
      },
      {
        label: "Study Blocks",
        value: String(appState.planner.length),
        detail: `${appState.goals.length} active exam goal${appState.goals.length === 1 ? "" : "s"}`
      }
    ];

    statsGrid.innerHTML = stats
      .map(
        (stat) => `
          <article class="mini-card">
            <p class="mini-label">${escapeHtml(stat.label)}</p>
            <strong>${escapeHtml(stat.value)}</strong>
            <p>${escapeHtml(stat.detail)}</p>
          </article>
        `
      )
      .join("");
  }

  if (urgentAssignments) {
    const items = [...appState.assignments]
      .filter((assignment) => assignment.priority === "High" && assignment.status !== "Completed")
      .sort((a, b) => new Date(a.due) - new Date(b.due))
      .slice(0, 3);

    urgentAssignments.innerHTML = items.length
      ? items
          .map(
            (assignment) => `
              <article class="stack-item">
                <strong>${escapeHtml(assignment.title)}</strong>
                <p>${escapeHtml(assignment.course)}</p>
                <div class="stack-meta">
                  <span>${escapeHtml(formatDate(assignment.due))}</span>
                  <span class="priority-badge priority-${slugify(assignment.priority)}">${escapeHtml(assignment.priority)} priority</span>
                </div>
              </article>
            `
          )
          .join("")
      : renderEmptyState("No urgent assignments", "Add a new task to begin tracking deadlines.");
  }

  if (courseSnapshot) {
    courseSnapshot.innerHTML = appState.courses.length
      ? appState.courses
          .map(
            (course) => `
              <article class="stack-item">
                <strong>${escapeHtml(course.code)}</strong>
                <p>${escapeHtml(course.title)}</p>
                <div class="progress-bar" aria-label="${escapeAttr(course.code)} progress">
                  <span style="width: ${clampNumber(course.progress, 0, 100, 0)}%"></span>
                </div>
                <div class="stack-meta">
                  <span>${escapeHtml(String(course.progress))}% complete</span>
                  <span>${escapeHtml(course.schedule)}</span>
                </div>
              </article>
            `
          )
          .join("")
      : renderEmptyState("No courses yet", "Add courses from the Courses page to populate the dashboard.");
  }

  if (plannerHighlights) {
    const sessions = [...appState.planner]
      .sort((a, b) => DAY_ORDER[a.day] - DAY_ORDER[b.day])
      .slice(0, 4);

    plannerHighlights.innerHTML = sessions.length
      ? sessions
          .map(
            (session) => `
              <article class="plan-card">
                <span class="day-label">${escapeHtml(session.day)}</span>
                <h3>${escapeHtml(session.course)}</h3>
                <span class="time-chip">${escapeHtml(session.block)}</span>
                <p>${escapeHtml(session.task)}</p>
              </article>
            `
          )
          .join("")
      : renderEmptyState("Planner is empty", "Add a study block to start building the week.");
  }

  if (resourceSpotlight) {
    const resources = appState.resources.slice(0, 3);

    resourceSpotlight.innerHTML = resources.length
      ? resources
          .map(
            (resource) => `
              <article class="stack-item">
                <strong>${escapeHtml(resource.title)}</strong>
                <p>${escapeHtml(resource.description)}</p>
                <div class="stack-meta">
                  <span>${escapeHtml(resource.category)}</span>
                </div>
              </article>
            `
          )
          .join("")
      : renderEmptyState("No resources saved", "Add helpful links on the Resources page.");
  }
};

const renderCoursesPage = () => {
  const courseGrid = document.getElementById("courseGrid");
  const courseInsights = document.getElementById("courseInsights");
  const courseSummary = document.getElementById("courseSummary");

  if (courseGrid) {
    courseGrid.innerHTML = appState.courses.length
      ? appState.courses
          .map((course) => {
            const openAssignments = getOpenAssignments(course.code);

            return `
              <article class="course-card">
                <div class="course-card-header">
                  <div>
                    <span class="code-badge">${escapeHtml(course.code)}</span>
                    <h3>${escapeHtml(course.title)}</h3>
                  </div>
                  <strong>${escapeHtml(String(course.progress))}%</strong>
                </div>
                <p>${escapeHtml(course.instructor)}</p>
                <div class="meta-row">
                  <span>${escapeHtml(course.schedule)}</span>
                  <span>${escapeHtml(course.upcoming)}</span>
                </div>
                <div class="progress-bar" aria-label="${escapeAttr(course.code)} progress">
                  <span style="width: ${clampNumber(course.progress, 0, 100, 0)}%"></span>
                </div>
                <p><strong>Current focus:</strong> ${escapeHtml(course.focus)}</p>
                <div class="stack-meta">
                  <span>${openAssignments} open assignment${openAssignments === 1 ? "" : "s"}</span>
                </div>
                <div class="card-actions">
                  <button class="card-action" type="button" data-action="edit-course" data-id="${escapeAttr(course.id)}">Edit</button>
                  <button class="card-action danger" type="button" data-action="delete-course" data-id="${escapeAttr(course.id)}">Delete</button>
                </div>
              </article>
            `;
          })
          .join("")
      : renderEmptyState("No courses saved", "Use the form to create your first course.");
  }

  if (courseInsights) {
    courseInsights.innerHTML = appState.courses.length
      ? appState.courses
          .map(
            (course) => `
              <article class="insight-card">
                <strong>${escapeHtml(course.code)}</strong>
                <p>${escapeHtml(course.note)}</p>
              </article>
            `
          )
          .join("")
      : renderEmptyState("No focus notes yet", "Course strategy notes will appear here.");
  }

  if (courseSummary) {
    const averageProgress = appState.courses.length
      ? Math.round(
          appState.courses.reduce((sum, course) => sum + clampNumber(course.progress, 0, 100, 0), 0) /
            appState.courses.length
        )
      : 0;
    const totalOpenAssignments = appState.assignments.filter(
      (assignment) => assignment.status !== "Completed"
    ).length;

    courseSummary.innerHTML = `
      <article class="stack-item">
        <strong>${appState.courses.length} active course${appState.courses.length === 1 ? "" : "s"}</strong>
        <p>Update classes as your semester changes.</p>
      </article>
      <article class="stack-item">
        <strong>${averageProgress}% average progress</strong>
        <p>Progress percentages update the dashboard and course cards automatically.</p>
      </article>
      <article class="stack-item">
        <strong>${totalOpenAssignments} open assignment${totalOpenAssignments === 1 ? "" : "s"}</strong>
        <p>Assignments tied to course codes stay grouped across pages.</p>
      </article>
    `;
  }
};

const renderAssignmentsPage = () => {
  const assignmentGrid = document.getElementById("assignmentGrid");
  const assignmentFilters = document.getElementById("assignmentFilters");

  if (!assignmentGrid || !assignmentFilters) {
    return;
  }

  const filterOptions = [
    { key: "all", label: "All" },
    { key: "priority-high", label: "High Priority" },
    { key: "status-in-progress", label: "In Progress" },
    { key: "status-needs-review", label: "Needs Review" },
    { key: "status-completed", label: "Completed" }
  ];

  assignmentFilters.innerHTML = filterOptions
    .map(
      (option) => `
        <button
          class="filter-chip${assignmentUiState.filter === option.key ? " active" : ""}"
          type="button"
          data-filter="${option.key}"
          aria-pressed="${assignmentUiState.filter === option.key ? "true" : "false"}"
        >
          ${escapeHtml(option.label)}
        </button>
      `
    )
    .join("");

  const filteredAssignments = [...appState.assignments]
    .filter((assignment) => {
      if (assignmentUiState.filter === "all") {
        return true;
      }

      if (assignmentUiState.filter.startsWith("priority-")) {
        return slugify(assignment.priority) === assignmentUiState.filter.replace("priority-", "");
      }

      if (assignmentUiState.filter.startsWith("status-")) {
        return slugify(assignment.status) === assignmentUiState.filter.replace("status-", "");
      }

      return true;
    })
    .filter((assignment) => {
      if (!assignmentUiState.search) {
        return true;
      }

      const query = assignmentUiState.search.toLowerCase();
      return [assignment.title, assignment.course, assignment.details].some((value) =>
        value.toLowerCase().includes(query)
      );
    })
    .sort((first, second) => {
      if (assignmentUiState.sort === "priority-desc") {
        return PRIORITY_ORDER[second.priority] - PRIORITY_ORDER[first.priority];
      }

      if (assignmentUiState.sort === "course-asc") {
        return first.course.localeCompare(second.course) || new Date(first.due) - new Date(second.due);
      }

      return new Date(first.due) - new Date(second.due);
    });

  assignmentGrid.innerHTML = filteredAssignments.length
    ? filteredAssignments
        .map(
          (assignment) => `
            <article class="assignment-card">
              <div class="assignment-topline">
                <div>
                  <span class="code-badge">${escapeHtml(assignment.course)}</span>
                  <h3>${escapeHtml(assignment.title)}</h3>
                </div>
                <span class="priority-badge priority-${slugify(assignment.priority)}">${escapeHtml(assignment.priority)}</span>
              </div>
              <div class="meta-row">
                <span>Due ${escapeHtml(formatDate(assignment.due))}</span>
                <span>${escapeHtml(getRelativeDueText(assignment.due))}</span>
                <span class="status-badge status-${slugify(assignment.status)}">${escapeHtml(assignment.status)}</span>
              </div>
              <p>${escapeHtml(assignment.details)}</p>
              <div class="card-actions">
                <button class="card-action" type="button" data-action="advance-assignment" data-id="${escapeAttr(assignment.id)}">
                  ${assignment.status === "Completed" ? "Reopen" : "Advance Status"}
                </button>
                <button class="card-action" type="button" data-action="edit-assignment" data-id="${escapeAttr(assignment.id)}">Edit</button>
                <button class="card-action danger" type="button" data-action="delete-assignment" data-id="${escapeAttr(assignment.id)}">Delete</button>
              </div>
            </article>
          `
        )
        .join("")
    : renderEmptyState(
        "No assignments match",
        "Try a different filter or add a new assignment with the form."
      );
};

const renderPlannerPage = () => {
  const weeklyPlanner = document.getElementById("weeklyPlanner");
  const goalList = document.getElementById("goalList");
  const plannerInsights = document.getElementById("plannerInsights");

  if (weeklyPlanner) {
    const orderedSessions = [...appState.planner].sort((a, b) => DAY_ORDER[a.day] - DAY_ORDER[b.day]);

    weeklyPlanner.innerHTML = orderedSessions.length
      ? orderedSessions
          .map(
            (session) => `
              <article class="plan-card">
                <span class="day-label">${escapeHtml(session.day)}</span>
                <h3>${escapeHtml(session.task)}</h3>
                <span class="time-chip">${escapeHtml(session.block)}</span>
                <p>${escapeHtml(session.course)}</p>
                <div class="card-actions">
                  <button class="card-action" type="button" data-action="edit-session" data-id="${escapeAttr(session.id)}">Edit</button>
                  <button class="card-action danger" type="button" data-action="delete-session" data-id="${escapeAttr(session.id)}">Delete</button>
                </div>
              </article>
            `
          )
          .join("")
      : renderEmptyState("No study blocks yet", "Use the study block form to plan your week.");
  }

  if (goalList) {
    goalList.innerHTML = appState.goals.length
      ? appState.goals
          .map(
            (goal) => `
              <article class="goal-card">
                <div class="goal-card-header">
                  <h3>${escapeHtml(goal.title)}</h3>
                  <strong>${escapeHtml(String(goal.progress))}%</strong>
                </div>
                <p>${escapeHtml(goal.target)}</p>
                <div class="goal-progress">
                  <div class="progress-bar" aria-label="${escapeAttr(goal.title)} progress">
                    <span style="width: ${clampNumber(goal.progress, 0, 100, 0)}%"></span>
                  </div>
                </div>
                <div class="card-actions">
                  <button class="card-action" type="button" data-action="edit-goal" data-id="${escapeAttr(goal.id)}">Edit</button>
                  <button class="card-action danger" type="button" data-action="delete-goal" data-id="${escapeAttr(goal.id)}">Delete</button>
                </div>
              </article>
            `
          )
          .join("")
      : renderEmptyState("No goals yet", "Add an exam-prep goal to start measuring progress.");
  }

  if (plannerInsights) {
    const openAssignments = appState.assignments.filter(
      (assignment) => assignment.status !== "Completed"
    );
    const sessionsByDay = appState.planner.reduce((accumulator, session) => {
      accumulator[session.day] = (accumulator[session.day] || 0) + 1;
      return accumulator;
    }, {});
    const busiestDay =
      Object.entries(sessionsByDay).sort((a, b) => b[1] - a[1])[0]?.[0] || "No scheduled day yet";
    const slowestGoal = [...appState.goals].sort((a, b) => a.progress - b.progress)[0];
    const soonestAssignment = getSoonestOpenAssignment();
    const insights = [
      busyestDayInsight(busiestDay, sessionsByDay[busiestDay] || 0),
      soonestAssignment
        ? `The next unfinished deadline is ${soonestAssignment.title} for ${soonestAssignment.course} on ${formatDate(soonestAssignment.due)}.`
        : "There are no unfinished assignments right now, so this is a good time to plan ahead.",
      slowestGoal
        ? `${slowestGoal.title} is the least-complete goal at ${slowestGoal.progress}%, so it may need the next long study block.`
        : "Add a goal to get exam-prep recommendations here."
    ];

    plannerInsights.innerHTML = insights
      .map(
        (insight) => `
          <article class="insight-card">
            <p>${escapeHtml(insight)}</p>
          </article>
        `
      )
      .join("");
  }
};

const busyestDayInsight = (day, count) => {
  if (!count) {
    return "No study blocks are scheduled yet, so your week is still completely open.";
  }

  return `${day} currently has ${count} study block${count === 1 ? "" : "s"}, making it the busiest study day right now.`;
};

const renderResourcesPage = () => {
  const resourceGrid = document.getElementById("resourceGrid");
  const notesGrid = document.getElementById("notesGrid");

  if (resourceGrid) {
    resourceGrid.innerHTML = appState.resources.length
      ? appState.resources
          .map(
            (resource) => `
              <article class="resource-card">
                <div class="resource-card-header">
                  <div>
                    <span class="code-badge">${escapeHtml(resource.category)}</span>
                    <h3>${escapeHtml(resource.title)}</h3>
                  </div>
                </div>
                <p>${escapeHtml(resource.description)}</p>
                <a class="resource-link" href="${escapeAttr(safeUrl(resource.url))}" target="_blank" rel="noreferrer">
                  Visit Resource
                </a>
                <div class="card-actions">
                  <button class="card-action" type="button" data-action="edit-resource" data-id="${escapeAttr(resource.id)}">Edit</button>
                  <button class="card-action danger" type="button" data-action="delete-resource" data-id="${escapeAttr(resource.id)}">Delete</button>
                </div>
              </article>
            `
          )
          .join("")
      : renderEmptyState("No resources yet", "Add a link to build your study library.");
  }

  if (notesGrid) {
    notesGrid.innerHTML = appState.notes.length
      ? appState.notes
          .map(
            (note) => `
              <article class="note-card">
                <h3>${escapeHtml(note.title)}</h3>
                <ul>
                  ${note.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join("")}
                </ul>
                <div class="card-actions">
                  <button class="card-action" type="button" data-action="edit-note" data-id="${escapeAttr(note.id)}">Edit</button>
                  <button class="card-action danger" type="button" data-action="delete-note" data-id="${escapeAttr(note.id)}">Delete</button>
                </div>
              </article>
            `
          )
          .join("")
      : renderEmptyState("No notes yet", "Save class notes here one bullet at a time.");
  }
};

const renderPromptLog = () => {
  const promptList = document.getElementById("promptList");

  if (!promptList) {
    return;
  }

  promptList.innerHTML = DEFAULT_DATA.prompts
    .map(
      (entry) => `
        <article class="prompt-card">
          <span class="step-index">${escapeHtml(entry.title)}</span>
          <pre>${escapeHtml(entry.prompt)}</pre>
          <p>${escapeHtml(entry.outcome)}</p>
        </article>
      `
    )
    .join("");
};

const setupGlobalActions = () => {
  const exportButton = document.getElementById("exportDataButton");
  const resetButton = document.getElementById("resetDataButton");

  exportButton?.addEventListener("click", () => {
    const blob = new Blob(
      [
        JSON.stringify(
          {
            exportedAt: new Date().toISOString(),
            data: {
              courses: appState.courses,
              assignments: appState.assignments,
              planner: appState.planner,
              goals: appState.goals,
              resources: appState.resources,
              notes: appState.notes
            }
          },
          null,
          2
        )
      ],
      { type: "application/json" }
    );
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `cs-course-manager-data-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("Exported your course manager data.");
  });

  resetButton?.addEventListener("click", () => {
    if (!window.confirm("Restore the original demo data? This will remove your current edits.")) {
      return;
    }

    appState = cloneData(DEFAULT_DATA);
    assignmentUiState.filter = "all";
    assignmentUiState.search = "";
    assignmentUiState.sort = "due-asc";

    const assignmentSearch = document.getElementById("assignmentSearch");
    const assignmentSort = document.getElementById("assignmentSort");

    if (assignmentSearch) {
      assignmentSearch.value = "";
    }

    if (assignmentSort) {
      assignmentSort.value = "due-asc";
    }

    saveState();
    updateAllViews();

    ["courseForm", "assignmentForm", "plannerForm", "goalForm", "resourceForm", "noteForm"].forEach(
      (formId) => {
        const form = document.getElementById(formId);
        if (form) {
          form.reset();
          const hiddenIdField = form.querySelector('input[type="hidden"]');
          if (hiddenIdField) {
            hiddenIdField.value = "";
          }
        }
      }
    );

    showToast("Demo data restored.");
  });
};

const setupCoursesPage = () => {
  const courseForm = document.getElementById("courseForm");
  const courseCancelButton = document.getElementById("courseCancelButton");
  const courseGrid = document.getElementById("courseGrid");

  if (!courseForm || !courseGrid) {
    return;
  }

  courseForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(courseForm);
    const id = String(formData.get("id") || "").trim();
    const nextCourse = {
      id: id || generateId("course"),
      code: String(formData.get("code") || "").trim(),
      title: String(formData.get("title") || "").trim(),
      instructor: String(formData.get("instructor") || "").trim(),
      schedule: String(formData.get("schedule") || "").trim(),
      progress: clampNumber(formData.get("progress"), 0, 100, 0),
      focus: String(formData.get("focus") || "").trim(),
      upcoming: String(formData.get("upcoming") || "").trim(),
      note: String(formData.get("note") || "").trim()
    };

    if (id) {
      const existingCourse = appState.courses.find((course) => course.id === id);
      const oldCode = existingCourse?.code;
      appState.courses = appState.courses.map((course) => (course.id === id ? nextCourse : course));

      if (oldCode && oldCode !== nextCourse.code) {
        appState.assignments = appState.assignments.map((assignment) =>
          assignment.course === oldCode ? { ...assignment, course: nextCourse.code } : assignment
        );
        appState.planner = appState.planner.map((session) =>
          session.course === oldCode ? { ...session, course: nextCourse.code } : session
        );
      }

      commitState("Course updated.");
    } else {
      appState.courses = [...appState.courses, nextCourse];
      commitState("Course added.");
    }

    courseForm.reset();
    courseForm.elements.namedItem("id").value = "";
  });

  courseCancelButton?.addEventListener("click", () => {
    courseForm.reset();
    courseForm.elements.namedItem("id").value = "";
  });

  courseGrid.addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-action]");

    if (!actionButton) {
      return;
    }

    const { action, id } = actionButton.dataset;
    const course = appState.courses.find((item) => item.id === id);

    if (!course) {
      return;
    }

    if (action === "edit-course") {
      courseForm.elements.namedItem("id").value = course.id;
      courseForm.elements.namedItem("code").value = course.code;
      courseForm.elements.namedItem("title").value = course.title;
      courseForm.elements.namedItem("instructor").value = course.instructor;
      courseForm.elements.namedItem("schedule").value = course.schedule;
      courseForm.elements.namedItem("progress").value = String(course.progress);
      courseForm.elements.namedItem("focus").value = course.focus;
      courseForm.elements.namedItem("upcoming").value = course.upcoming;
      courseForm.elements.namedItem("note").value = course.note;
      courseForm.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    if (action === "delete-course") {
      if (!window.confirm(`Delete ${course.code}? Existing assignments will keep their course label.`)) {
        return;
      }

      appState.courses = appState.courses.filter((item) => item.id !== course.id);
      commitState("Course deleted.");
    }
  });
};

const setupAssignmentsPage = () => {
  const assignmentForm = document.getElementById("assignmentForm");
  const assignmentCancelButton = document.getElementById("assignmentCancelButton");
  const assignmentFilters = document.getElementById("assignmentFilters");
  const assignmentGrid = document.getElementById("assignmentGrid");
  const assignmentSearch = document.getElementById("assignmentSearch");
  const assignmentSort = document.getElementById("assignmentSort");

  if (!assignmentForm || !assignmentGrid || !assignmentFilters) {
    return;
  }

  assignmentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(assignmentForm);
    const id = String(formData.get("id") || "").trim();
    const nextAssignment = {
      id: id || generateId("assignment"),
      title: String(formData.get("title") || "").trim(),
      course: String(formData.get("course") || "").trim(),
      due: String(formData.get("due") || "").trim(),
      priority: String(formData.get("priority") || "Medium"),
      status: String(formData.get("status") || "Not Started"),
      details: String(formData.get("details") || "").trim()
    };

    if (id) {
      appState.assignments = appState.assignments.map((assignment) =>
        assignment.id === id ? nextAssignment : assignment
      );
      commitState("Assignment updated.");
    } else {
      appState.assignments = [...appState.assignments, nextAssignment];
      commitState("Assignment added.");
    }

    assignmentForm.reset();
    assignmentForm.elements.namedItem("id").value = "";
  });

  assignmentCancelButton?.addEventListener("click", () => {
    assignmentForm.reset();
    assignmentForm.elements.namedItem("id").value = "";
  });

  assignmentFilters.addEventListener("click", (event) => {
    const target = event.target.closest("[data-filter]");

    if (!target) {
      return;
    }

    assignmentUiState.filter = target.dataset.filter;
    renderAssignmentsPage();
  });

  assignmentSearch?.addEventListener("input", (event) => {
    assignmentUiState.search = event.target.value.trim();
    renderAssignmentsPage();
  });

  assignmentSort?.addEventListener("change", (event) => {
    assignmentUiState.sort = event.target.value;
    renderAssignmentsPage();
  });

  assignmentGrid.addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-action]");

    if (!actionButton) {
      return;
    }

    const { action, id } = actionButton.dataset;
    const assignment = appState.assignments.find((item) => item.id === id);

    if (!assignment) {
      return;
    }

    if (action === "edit-assignment") {
      assignmentForm.elements.namedItem("id").value = assignment.id;
      assignmentForm.elements.namedItem("title").value = assignment.title;
      assignmentForm.elements.namedItem("course").value = assignment.course;
      assignmentForm.elements.namedItem("due").value = assignment.due;
      assignmentForm.elements.namedItem("priority").value = assignment.priority;
      assignmentForm.elements.namedItem("status").value = assignment.status;
      assignmentForm.elements.namedItem("details").value = assignment.details;
      assignmentForm.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    if (action === "delete-assignment") {
      if (!window.confirm(`Delete "${assignment.title}"?`)) {
        return;
      }

      appState.assignments = appState.assignments.filter((item) => item.id !== assignment.id);
      commitState("Assignment deleted.");
    }

    if (action === "advance-assignment") {
      const currentIndex = STATUS_FLOW.indexOf(assignment.status);
      const nextStatus = STATUS_FLOW[(currentIndex + 1) % STATUS_FLOW.length];
      appState.assignments = appState.assignments.map((item) =>
        item.id === assignment.id ? { ...item, status: nextStatus } : item
      );
      commitState(`Assignment status changed to ${nextStatus}.`);
    }
  });
};

const setupPlannerPage = () => {
  const plannerForm = document.getElementById("plannerForm");
  const goalForm = document.getElementById("goalForm");
  const plannerCancelButton = document.getElementById("plannerCancelButton");
  const goalCancelButton = document.getElementById("goalCancelButton");
  const weeklyPlanner = document.getElementById("weeklyPlanner");
  const goalList = document.getElementById("goalList");

  if (!plannerForm || !goalForm || !weeklyPlanner || !goalList) {
    return;
  }

  plannerForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(plannerForm);
    const id = String(formData.get("id") || "").trim();
    const session = {
      id: id || generateId("planner"),
      day: String(formData.get("day") || "Monday"),
      block: String(formData.get("block") || "").trim(),
      course: String(formData.get("course") || "").trim(),
      task: String(formData.get("task") || "").trim()
    };

    if (id) {
      appState.planner = appState.planner.map((item) => (item.id === id ? session : item));
      commitState("Study block updated.");
    } else {
      appState.planner = [...appState.planner, session];
      commitState("Study block added.");
    }

    plannerForm.reset();
    plannerForm.elements.namedItem("id").value = "";
  });

  goalForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(goalForm);
    const id = String(formData.get("id") || "").trim();
    const goal = {
      id: id || generateId("goal"),
      title: String(formData.get("title") || "").trim(),
      progress: clampNumber(formData.get("progress"), 0, 100, 0),
      target: String(formData.get("target") || "").trim()
    };

    if (id) {
      appState.goals = appState.goals.map((item) => (item.id === id ? goal : item));
      commitState("Goal updated.");
    } else {
      appState.goals = [...appState.goals, goal];
      commitState("Goal added.");
    }

    goalForm.reset();
    goalForm.elements.namedItem("id").value = "";
  });

  plannerCancelButton?.addEventListener("click", () => {
    plannerForm.reset();
    plannerForm.elements.namedItem("id").value = "";
  });

  goalCancelButton?.addEventListener("click", () => {
    goalForm.reset();
    goalForm.elements.namedItem("id").value = "";
  });

  weeklyPlanner.addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-action]");

    if (!actionButton) {
      return;
    }

    const { action, id } = actionButton.dataset;
    const session = appState.planner.find((item) => item.id === id);

    if (!session) {
      return;
    }

    if (action === "edit-session") {
      plannerForm.elements.namedItem("id").value = session.id;
      plannerForm.elements.namedItem("day").value = session.day;
      plannerForm.elements.namedItem("block").value = session.block;
      plannerForm.elements.namedItem("course").value = session.course;
      plannerForm.elements.namedItem("task").value = session.task;
      plannerForm.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    if (action === "delete-session") {
      if (!window.confirm(`Delete the ${session.day} study block?`)) {
        return;
      }

      appState.planner = appState.planner.filter((item) => item.id !== session.id);
      commitState("Study block deleted.");
    }
  });

  goalList.addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-action]");

    if (!actionButton) {
      return;
    }

    const { action, id } = actionButton.dataset;
    const goal = appState.goals.find((item) => item.id === id);

    if (!goal) {
      return;
    }

    if (action === "edit-goal") {
      goalForm.elements.namedItem("id").value = goal.id;
      goalForm.elements.namedItem("title").value = goal.title;
      goalForm.elements.namedItem("progress").value = String(goal.progress);
      goalForm.elements.namedItem("target").value = goal.target;
      goalForm.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    if (action === "delete-goal") {
      if (!window.confirm(`Delete "${goal.title}"?`)) {
        return;
      }

      appState.goals = appState.goals.filter((item) => item.id !== goal.id);
      commitState("Goal deleted.");
    }
  });
};

const setupResourcesPage = () => {
  const resourceForm = document.getElementById("resourceForm");
  const noteForm = document.getElementById("noteForm");
  const resourceCancelButton = document.getElementById("resourceCancelButton");
  const noteCancelButton = document.getElementById("noteCancelButton");
  const resourceGrid = document.getElementById("resourceGrid");
  const notesGrid = document.getElementById("notesGrid");

  if (!resourceForm || !noteForm || !resourceGrid || !notesGrid) {
    return;
  }

  resourceForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(resourceForm);
    const id = String(formData.get("id") || "").trim();
    const resource = {
      id: id || generateId("resource"),
      title: String(formData.get("title") || "").trim(),
      category: String(formData.get("category") || "").trim(),
      url: String(formData.get("url") || "").trim(),
      description: String(formData.get("description") || "").trim()
    };

    if (id) {
      appState.resources = appState.resources.map((item) => (item.id === id ? resource : item));
      commitState("Resource updated.");
    } else {
      appState.resources = [...appState.resources, resource];
      commitState("Resource added.");
    }

    resourceForm.reset();
    resourceForm.elements.namedItem("id").value = "";
  });

  noteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(noteForm);
    const id = String(formData.get("id") || "").trim();
    const note = {
      id: id || generateId("note"),
      title: String(formData.get("title") || "").trim(),
      bullets: parseBulletLines(formData.get("bullets") || "")
    };

    if (id) {
      appState.notes = appState.notes.map((item) => (item.id === id ? note : item));
      commitState("Note updated.");
    } else {
      appState.notes = [...appState.notes, note];
      commitState("Note added.");
    }

    noteForm.reset();
    noteForm.elements.namedItem("id").value = "";
  });

  resourceCancelButton?.addEventListener("click", () => {
    resourceForm.reset();
    resourceForm.elements.namedItem("id").value = "";
  });

  noteCancelButton?.addEventListener("click", () => {
    noteForm.reset();
    noteForm.elements.namedItem("id").value = "";
  });

  resourceGrid.addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-action]");

    if (!actionButton) {
      return;
    }

    const { action, id } = actionButton.dataset;
    const resource = appState.resources.find((item) => item.id === id);

    if (!resource) {
      return;
    }

    if (action === "edit-resource") {
      resourceForm.elements.namedItem("id").value = resource.id;
      resourceForm.elements.namedItem("title").value = resource.title;
      resourceForm.elements.namedItem("category").value = resource.category;
      resourceForm.elements.namedItem("url").value = resource.url;
      resourceForm.elements.namedItem("description").value = resource.description;
      resourceForm.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    if (action === "delete-resource") {
      if (!window.confirm(`Delete "${resource.title}"?`)) {
        return;
      }

      appState.resources = appState.resources.filter((item) => item.id !== resource.id);
      commitState("Resource deleted.");
    }
  });

  notesGrid.addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-action]");

    if (!actionButton) {
      return;
    }

    const { action, id } = actionButton.dataset;
    const note = appState.notes.find((item) => item.id === id);

    if (!note) {
      return;
    }

    if (action === "edit-note") {
      noteForm.elements.namedItem("id").value = note.id;
      noteForm.elements.namedItem("title").value = note.title;
      noteForm.elements.namedItem("bullets").value = note.bullets.join("\n");
      noteForm.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    if (action === "delete-note") {
      if (!window.confirm(`Delete "${note.title}"?`)) {
        return;
      }

      appState.notes = appState.notes.filter((item) => item.id !== note.id);
      commitState("Note deleted.");
    }
  });
};

document.addEventListener("DOMContentLoaded", () => {
  setCurrentYear();
  setActiveNav();
  setupMenuToggle();
  setupGlobalActions();
  setupCoursesPage();
  setupAssignmentsPage();
  setupPlannerPage();
  setupResourcesPage();
  updateAllViews();
});
