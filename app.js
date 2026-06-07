/* Antigravity Management Platform Core Logic & State Management */

// ==========================================================================
// MOCK DATA INITIALIZATION & LOCALSTORAGE MANAGERS
// ==========================================================================
const DEFAULT_MEMBERS = [
  { id: "MEM1001", firstName: "Ethan", lastName: "Carter", email: "ethan.carter@antigravity.edu", tier: "Tier 1", score: 3.78, engagement: 95, joinDate: "2026-01-10", status: "active", avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150" },
  { id: "MEM1002", firstName: "Sophie", lastName: "Nguyen", email: "sophie.nguyen@antigravity.edu", tier: "Tier 2", score: 3.92, engagement: 97, joinDate: "2026-02-15", status: "active", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150" },
  { id: "MEM1003", firstName: "Liam", lastName: "Johnson", email: "liam.johnson@antigravity.edu", tier: "Tier 1", score: 3.21, engagement: 90, joinDate: "2026-03-22", status: "active", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150" },
  { id: "MEM1004", firstName: "Isabella", lastName: "Martinez", email: "isabella.martinez@antigravity.edu", tier: "Tier 3", score: 3.85, engagement: 93, joinDate: "2026-04-05", status: "active", avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=150" },
  { id: "MEM1005", firstName: "James", lastName: "Wilson", email: "james.wilson@antigravity.edu", tier: "Tier 2", score: 3.55, engagement: 88, joinDate: "2026-05-12", status: "active", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150" },
  { id: "MEM1006", firstName: "Lucas", lastName: "Brown", email: "lucas.brown@antigravity.edu", tier: "Tier 1", score: 3.42, engagement: 85, joinDate: "2026-02-10", status: "inactive", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150" },
  { id: "MEM1007", firstName: "Emma", lastName: "Watson", email: "emma.watson@antigravity.edu", tier: "Tier 3", score: 3.65, engagement: 92, joinDate: "2026-03-10", status: "pending", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150" },
  { id: "MEM1008", firstName: "Ava", lastName: "Davis", email: "ava.davis@antigravity.edu", tier: "Tier 1", score: 3.81, engagement: 94, joinDate: "2026-04-18", status: "active", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150" },
  { id: "MEM1009", firstName: "Oliver", lastName: "Miller", email: "oliver.miller@antigravity.edu", tier: "Tier 2", score: 3.12, engagement: 81, joinDate: "2026-05-01", status: "active", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150" },
  { id: "MEM1010", firstName: "Charlotte", lastName: "Garcia", email: "charlotte.garcia@antigravity.edu", tier: "Tier 3", score: 3.90, engagement: 96, joinDate: "2026-05-20", status: "active", avatar: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&q=80&w=150" }
];

const DEFAULT_PROJECTS = [
  { id: "PRJ101", name: "Apollo Mission Sprint", lead: "Dr. Olivia Bennett", location: "Lab 305", schedule: ["Mon", "Wed", "Fri"], startTime: "09:00", duration: 90, capacity: 30, memberCount: 24, progress: 68, status: "active", icon: "flask" },
  { id: "PRJ102", name: "Quantum Review Beta", lead: "Prof. Alan Torres", location: "Room 212", schedule: ["Tue", "Thu"], startTime: "10:30", duration: 120, capacity: 40, memberCount: 31, progress: 45, status: "active", icon: "book" },
  { id: "PRJ103", name: "Strategy Workshop Gamma", lead: "Dr. Olivia Bennett", location: "Room 401", schedule: ["Fri"], startTime: "13:00", duration: 180, capacity: 25, memberCount: 18, progress: 20, status: "upcoming", icon: "brain" },
  { id: "PRJ104", name: "Launch Sprint Alpha", lead: "Dr. Olivia Bennett", location: "Room 305", schedule: ["Mon"], startTime: "09:00", duration: 60, capacity: 20, memberCount: 20, progress: 100, status: "completed", icon: "flask" }
];

const DEFAULT_REPORTS = [
  { id: "REP001", memberId: "MEM1001", projectId: "PRJ101", period: "Q2", score: 3.78, remarks: "Excellent contribution in designing structural tests." },
  { id: "REP002", memberId: "MEM1002", projectId: "PRJ101", period: "Q2", score: 3.92, remarks: "Flawless score execution across both research deliverables." },
  { id: "REP003", memberId: "MEM1003", projectId: "PRJ102", period: "Q2", score: 3.21, remarks: "Good engagement, though review documentation requires refinement." },
  { id: "REP004", memberId: "MEM1004", projectId: "PRJ102", period: "Q2", score: 3.85, remarks: "Stellar performance. Shows high independence in calculations." }
];

const DEFAULT_ACTIVITIES = [
  { id: "ACT001", icon: "user-plus", iconBg: "#FDEBD0", title: "New member enrolled", description: "Noah Wilson has been added to Team Alpha roster.", timestamp: "2h ago", timestampRaw: new Date(Date.now() - 2 * 60 * 60 * 1000) },
  { id: "ACT002", icon: "calendar", iconBg: "#E8F5E9", title: "Tracking updated", description: "Apollo Mission attendance roster updated.", timestamp: "4h ago", timestampRaw: new Date(Date.now() - 4 * 60 * 60 * 1000) },
  { id: "ACT003", icon: "star", iconBg: "#FEF3C7", title: "Report posted", description: "Q2 performance scores posted for Team Alpha.", timestamp: "6h ago", timestampRaw: new Date(Date.now() - 6 * 60 * 60 * 1000) },
  { id: "ACT004", icon: "folder-plus", iconBg: "#DBEAFE", title: "New project created", description: "Quantum Review Beta added to schedules.", timestamp: "1d ago", timestampRaw: new Date(Date.now() - 24 * 60 * 60 * 1000) }
];

const DEFAULT_NOTIFICATIONS = [
  { id: "NTF001", title: "New member enrolled", desc: "Noah Wilson has been added to Team Alpha", time: "2h ago", unread: true },
  { id: "NTF002", title: "Attendance tracking updated", desc: "Dr. Olivia Bennett logged attendance for Apollo Mission", time: "4h ago", unread: true },
  { id: "NTF003", title: "Performance Reports compiled", desc: "System auto-generated Q2 summary for all members", time: "6h ago", unread: true },
  { id: "NTF004", title: "Project Capacity Reached", desc: "Launch Sprint Alpha reached maximum enrollment of 20", time: "1d ago", unread: false }
];

const DEFAULT_SESSIONS = [
  { id: "SES001", device: "Chrome / Windows 11", location: "Seattle, WA", date: "Active Now", isCurrent: true },
  { id: "SES002", device: "Safari / iPhone 15 Pro", location: "Portland, OR", date: "June 05, 2026 at 10:14 AM", isCurrent: false },
  { id: "SES003", device: "Firefox / MacOS Sonoma", location: "Vancouver, BC", date: "May 28, 2026 at 04:32 PM", isCurrent: false }
];

const DEFAULT_TRACKING_ROSTER = {
  // Key: projectID_dateString. Value: { memberId: "Present" / "Absent" / "Late" / "Excused" }
  "PRJ101_2026-06-06": { "MEM1001": "Present", "MEM1002": "Present", "MEM1003": "Late", "MEM1004": "Present", "MEM1005": "Absent" },
  "PRJ102_2026-06-06": { "MEM1001": "Present", "MEM1002": "Absent", "MEM1003": "Present", "MEM1004": "Excused", "MEM1005": "Present" }
};

const DEFAULT_TRACKING_NOTES = {
  // Key: projectID_dateString_memberId. Value: "Notes string"
  "PRJ101_2026-06-06_MEM1003": "Arrived 15 mins late due to transport delay."
};

// State Store definition
let state = {
  members: [],
  projects: [],
  reports: [],
  activities: [],
  notifications: [],
  sessions: [],
  trackingRoster: {},
  trackingNotes: {},
  activePage: "dashboard",
  theme: "light",
  accentColor: "#C4522A",
  density: "default"
};

function loadStateFromStorage() {
  state.members = JSON.parse(localStorage.getItem("antigravity_members")) || DEFAULT_MEMBERS;
  state.projects = JSON.parse(localStorage.getItem("antigravity_projects")) || DEFAULT_PROJECTS;
  state.reports = JSON.parse(localStorage.getItem("antigravity_reports")) || DEFAULT_REPORTS;
  state.activities = JSON.parse(localStorage.getItem("antigravity_activities")) || DEFAULT_ACTIVITIES;
  state.notifications = JSON.parse(localStorage.getItem("antigravity_notifications")) || DEFAULT_NOTIFICATIONS;
  state.sessions = JSON.parse(localStorage.getItem("antigravity_sessions")) || DEFAULT_SESSIONS;
  state.trackingRoster = JSON.parse(localStorage.getItem("antigravity_tracking_roster")) || DEFAULT_TRACKING_ROSTER;
  state.trackingNotes = JSON.parse(localStorage.getItem("antigravity_tracking_notes")) || DEFAULT_TRACKING_NOTES;
  
  state.activePage = localStorage.getItem("antigravity_active_page") || "dashboard";
  state.theme = localStorage.getItem("antigravity_theme") || "light";
  state.accentColor = localStorage.getItem("antigravity_accent") || "#C4522A";
  state.density = localStorage.getItem("antigravity_density") || "default";
}

function saveStateToStorage() {
  localStorage.setItem("antigravity_members", JSON.stringify(state.members));
  localStorage.setItem("antigravity_projects", JSON.stringify(state.projects));
  localStorage.setItem("antigravity_reports", JSON.stringify(state.reports));
  localStorage.setItem("antigravity_activities", JSON.stringify(state.activities));
  localStorage.setItem("antigravity_notifications", JSON.stringify(state.notifications));
  localStorage.setItem("antigravity_sessions", JSON.stringify(state.sessions));
  localStorage.setItem("antigravity_tracking_roster", JSON.stringify(state.trackingRoster));
  localStorage.setItem("antigravity_tracking_notes", JSON.stringify(state.trackingNotes));
  
  localStorage.setItem("antigravity_active_page", state.activePage);
  localStorage.setItem("antigravity_theme", state.theme);
  localStorage.setItem("antigravity_accent", state.accentColor);
  localStorage.setItem("antigravity_density", state.density);
}

// ==========================================================================
// SETUP & APPLICATION EVENT LISTENERS
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  loadStateFromStorage();
  applyPlatformConfigurations();
  setupSidebarNavigation();
  setupTopBarElements();
  setupGlobalSearch();
  setupNotificationDrawer();
  setupModalDismissals();
  
  // Page Initializations
  switchPage(state.activePage);
  setupDashboardPage();
  setupMembersPage();
  setupProjectsPage();
  setupTrackingPage();
  setupReportsPage();
  setupSettingsPage();
});

// Applies the current settings values to body attributes / style sheets
function applyPlatformConfigurations() {
  let activeTheme = state.theme;
  if (state.theme === "system") {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    activeTheme = prefersDark ? "dark" : "light";
  }
  document.documentElement.setAttribute("data-theme", activeTheme);
  document.documentElement.setAttribute("data-density", state.density);
  
  // Apply Accent Color directly to CSS root variables
  document.documentElement.style.setProperty("--color-primary", state.accentColor);
  document.documentElement.style.setProperty("--color-sidebar-active", state.accentColor);
  document.documentElement.style.setProperty("--color-text-link", state.accentColor);
  
  // Calculate hover & darker shades dynamically
  let dColor = adjustColorBrightness(state.accentColor, -15);
  let lColor = adjustColorBrightness(state.accentColor, 20);
  document.documentElement.style.setProperty("--color-primary-dark", dColor);
  document.documentElement.style.setProperty("--color-primary-light", lColor);
}

// Brightness adjuster helper
function adjustColorBrightness(hex, percent) {
  let num = parseInt(hex.replace("#",""), 16),
      amt = Math.round(2.55 * percent),
      R = (num >> 16) + amt,
      G = (num >> 8 & 0x00FF) + amt,
      B = (num & 0x0000FF) + amt;
  return "#" + (0x1000000 + (R<255?R<0?0:R:255)*0x10000 + (G<255?G<0?0:G:255)*0x100 + (B<255?B<0?0:B:255)).toString(16).slice(1);
}

// ==========================================================================
// ROUTER & SIDEBAR CONTROLLER
// ==========================================================================
function setupSidebarNavigation() {
  const navItems = document.querySelectorAll(".nav-item");
  navItems.forEach(btn => {
    btn.addEventListener("click", () => {
      const pageId = btn.getAttribute("data-page");
      switchPage(pageId);
    });
  });
  
  // Quick settings link in avatar profile dropdown
  document.getElementById("btn-quick-settings").addEventListener("click", () => {
    toggleProfileDropdown();
    switchPage("settings");
    switchSettingsTab("appearance");
  });
  
  document.getElementById("btn-logout").addEventListener("click", () => {
    alert("Logged out. Simulated session reset.");
    localStorage.clear();
    location.reload();
  });
}

function switchPage(pageId) {
  state.activePage = pageId;
  saveStateToStorage();
  
  // Highlight active sidebar item
  document.querySelectorAll(".nav-item").forEach(btn => {
    if (btn.getAttribute("data-page") === pageId) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
  
  // Toggle Page Visibility
  document.querySelectorAll(".page").forEach(sec => {
    if (sec.id === `page-${pageId}`) {
      sec.classList.add("active");
    } else {
      sec.classList.remove("active");
    }
  });
  
  // Dispatch redraw calls for charts and tables to ensure DOM bounds match
  triggerPageRedraw(pageId);
}

function triggerPageRedraw(pageId) {
  if (pageId === "dashboard") {
    renderDashboardWidgets();
  } else if (pageId === "members") {
    renderMembersTable();
  } else if (pageId === "projects") {
    renderProjectsCatalog();
  } else if (pageId === "tracking") {
    renderTrackingRoster();
  } else if (pageId === "reports") {
    renderReportsWidget();
  } else if (pageId === "settings") {
    renderSettingsState();
  }
}

// ==========================================================================
// TOP BAR ENGINE & NOTIFICATIONS DRAWER
// ==========================================================================
function setupTopBarElements() {
  // Dynamic Greeting based on Local Time
  const now = new Date();
  const hours = now.getHours();
  const greetingHeading = document.getElementById("dynamic-greeting");
  if (hours < 12) {
    greetingHeading.textContent = "Good morning, Dr. Bennett";
  } else if (hours < 18) {
    greetingHeading.textContent = "Good afternoon, Dr. Bennett";
  } else {
    greetingHeading.textContent = "Good evening, Dr. Bennett";
  }
  
  // Date Display formatter
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  document.getElementById("current-date-display").textContent = now.toLocaleDateString('en-US', options);
  
  // Profile Dropdown
  const dropBtn = document.getElementById("profile-dropdown-trigger");
  dropBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleProfileDropdown();
  });
  
  document.addEventListener("click", () => {
    document.getElementById("profile-dropdown-menu").classList.remove("show");
  });
}

function toggleProfileDropdown() {
  document.getElementById("profile-dropdown-menu").classList.toggle("show");
}

function setupNotificationDrawer() {
  const bell = document.getElementById("bell-btn");
  const overlay = document.getElementById("notification-drawer-overlay");
  const drawer = document.getElementById("notification-drawer");
  const close = document.getElementById("close-drawer-btn");
  
  bell.addEventListener("click", () => {
    overlay.classList.add("active");
    drawer.classList.add("active");
    renderNotificationList();
  });
  
  const dismiss = () => {
    overlay.classList.remove("active");
    drawer.classList.remove("active");
  };
  
  overlay.addEventListener("click", dismiss);
  close.addEventListener("click", dismiss);
  
  // Mark all read button
  document.getElementById("mark-all-read-btn").addEventListener("click", () => {
    state.notifications.forEach(n => n.unread = false);
    saveStateToStorage();
    renderNotificationList();
    updateBellBadgeCount();
  });
  
  updateBellBadgeCount();
}

function updateBellBadgeCount() {
  const unreadCount = state.notifications.filter(n => n.unread).length;
  const countEl = document.getElementById("notification-count");
  countEl.textContent = unreadCount;
  countEl.style.display = unreadCount > 0 ? "flex" : "none";
}

function renderNotificationList() {
  const list = document.getElementById("notification-list-container");
  list.innerHTML = "";
  if (state.notifications.length === 0) {
    list.innerHTML = `<p class="avatar-hint-text text-center mt-6">No notifications</p>`;
    return;
  }
  
  state.notifications.forEach(n => {
    const card = document.createElement("div");
    card.className = `notification-card ${n.unread ? 'unread' : ''}`;
    card.innerHTML = `
      <div class="notification-card-header">
        <span class="notification-card-title">${escapeHTML(n.title)}</span>
        <span class="notification-card-time">${n.time}</span>
      </div>
      <p class="notification-card-desc">${escapeHTML(n.desc)}</p>
    `;
    
    // Mark read on click
    card.addEventListener("click", () => {
      n.unread = false;
      saveStateToStorage();
      card.classList.remove("unread");
      updateBellBadgeCount();
    });
    
    list.appendChild(card);
  });
}

// ==========================================================================
// GLOBAL SEARCH OVERLAY
// ==========================================================================
function setupGlobalSearch() {
  const searchInput = document.getElementById("global-search");
  const resultsOverlay = document.getElementById("search-results");
  
  searchInput.addEventListener("input", (e) => {
    const q = e.target.value.toLowerCase().trim();
    if (q.length < 2) {
      resultsOverlay.classList.remove("active");
      return;
    }
    
    resultsOverlay.innerHTML = "";
    
    // Filter Members
    const matchingMembers = state.members.filter(m => 
      `${m.firstName} ${m.lastName}`.toLowerCase().includes(q) || m.id.toLowerCase().includes(q)
    );
    
    // Filter Projects
    const matchingProjects = state.projects.filter(p => 
      p.name.toLowerCase().includes(q) || p.location.toLowerCase().includes(q)
    );
    
    let hasResults = false;
    
    if (matchingMembers.length > 0) {
      hasResults = true;
      const header = document.createElement("div");
      header.className = "data-table th";
      header.style.padding = "10px";
      header.style.borderBottom = "none";
      header.textContent = "Members";
      resultsOverlay.appendChild(header);
      
      matchingMembers.slice(0, 3).forEach(m => {
        const item = document.createElement("div");
        item.className = "avatar-text-cell dropdown-item";
        item.style.padding = "8px 12px";
        item.innerHTML = `
          <img src="${m.avatar}" class="cell-avatar">
          <div class="cell-name-stack">
            <span class="cell-title">${escapeHTML(m.firstName)} ${escapeHTML(m.lastName)}</span>
            <span class="cell-subtitle">${m.id}</span>
          </div>
        `;
        item.addEventListener("click", () => {
          resultsOverlay.classList.remove("active");
          searchInput.value = "";
          openMemberDetailModal(m.id);
        });
        resultsOverlay.appendChild(item);
      });
    }
    
    if (matchingProjects.length > 0) {
      hasResults = true;
      const header = document.createElement("div");
      header.className = "data-table th";
      header.style.padding = "10px 10px 4px 10px";
      header.style.borderBottom = "none";
      header.textContent = "Projects";
      resultsOverlay.appendChild(header);
      
      matchingProjects.slice(0, 3).forEach(p => {
        const item = document.createElement("div");
        item.className = "dropdown-item";
        item.style.padding = "8px 12px";
        item.innerHTML = `
          <div class="cell-name-stack">
            <span class="cell-title" style="font-weight:600;">${escapeHTML(p.name)}</span>
            <span class="cell-subtitle">${p.location} &middot; ${p.startTime}</span>
          </div>
        `;
        item.addEventListener("click", () => {
          resultsOverlay.classList.remove("active");
          searchInput.value = "";
          switchPage("projects");
        });
        resultsOverlay.appendChild(item);
      });
    }
    
    if (!hasResults) {
      resultsOverlay.innerHTML = `<div class="avatar-hint-text" style="padding:16px;text-align:center;">No results match your search</div>`;
    }
    
    resultsOverlay.classList.add("active");
  });
  
  // Close search overlay on focus out
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-bar")) {
      resultsOverlay.classList.remove("active");
    }
  });
}

// ==========================================================================
// MODAL ENGINE HELPER UTILS
// ==========================================================================
function setupModalDismissals() {
  // General overlays dismissal
  document.querySelectorAll(".modal-overlay").forEach(overlay => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        closeAllModals();
      }
    });
  });
  
  // Escape Key listener
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllModals();
    }
  });
}

function closeAllModals() {
  document.querySelectorAll(".modal-overlay").forEach(modal => modal.classList.remove("active"));
}

// ==========================================================================
// PAGE WIDGET 1: DASHBOARD
// ==========================================================================
function setupDashboardPage() {
  document.getElementById("view-all-activity-btn").addEventListener("click", () => {
    switchPage("settings");
    switchSettingsTab("notifications");
  });
  
  document.getElementById("view-all-members-btn").addEventListener("click", () => {
    switchPage("members");
  });
  
  document.getElementById("view-all-projects-btn").addEventListener("click", () => {
    switchPage("projects");
  });
  
  // Setup dropdown filter
  document.getElementById("engagement-chart-filter").addEventListener("change", () => {
    renderDashboardWidgets();
  });
}

function renderDashboardWidgets() {
  // Render Stat KPI numbers from persistent state arrays
  const totalM = state.members.length;
  const activeP = state.projects.filter(p => p.status === "active").length;
  
  // Calculate average scores and engagement
  const scores = state.members.filter(m => m.score > 0).map(m => m.score);
  const avgScore = scores.length > 0 ? (scores.reduce((a,b)=>a+b, 0) / scores.length).toFixed(2) : "0.00";
  
  const engagements = state.members.map(m => m.engagement);
  const avgEng = engagements.length > 0 ? (engagements.reduce((a,b)=>a+b,0) / engagements.length).toFixed(1) : "0.0";
  
  // Write to domestic DOM elements
  const cards = document.querySelectorAll(".stat-card");
  cards[0].querySelector(".stat-card-value").textContent = totalM.toLocaleString();
  cards[1].querySelector(".stat-card-value").textContent = `${avgEng}%`;
  cards[2].querySelector(".stat-card-value").textContent = avgScore;
  cards[3].querySelector(".stat-card-value").textContent = activeP;
  
  // Render dynamic Bar Chart SVG
  renderDashboardSVGBarChart();
  
  // Render Activity Log feed
  renderDashboardActivityList();
  
  // Render recent member list (max 4 rows)
  renderDashboardMembersTable();
  
  // Render upcoming events roster
  renderDashboardUpcomingEvents();
  
  // Run Lucide icon creation
  lucide.createIcons();
}

// Dynamic Bar Chart SVG builder
function renderDashboardSVGBarChart() {
  const container = document.getElementById("bar-chart-container");
  container.innerHTML = "";
  
  const filter = document.getElementById("engagement-chart-filter").value;
  
  // Define dataset based on selected filter
  let data = [];
  let labels = [];
  
  if (filter === "This Week") {
    data = [92, 94, 93, 91, 95, 89, 86];
    labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  } else if (filter === "This Month") {
    data = [88, 90, 93, 94];
    labels = ["Week 1", "Week 2", "Week 3", "Week 4"];
  } else {
    data = [91, 89, 93];
    labels = ["Q1", "Q2", "Q3"];
  }
  
  // SVG setup variables
  const width = container.clientWidth || 500;
  const height = 220;
  const paddingLeft = 40;
  const paddingRight = 20;
  const paddingTop = 30;
  const paddingBottom = 30;
  
  const graphWidth = width - paddingLeft - paddingRight;
  const graphHeight = height - paddingTop - paddingBottom;
  
  // Generate HTML canvas string for chart elements
  let svgString = `<svg class="svg-chart" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">`;
  
  // Draw gridlines (Y-axis 0 to 100)
  const gridLines = [0, 25, 50, 75, 100];
  gridLines.forEach(val => {
    const y = paddingTop + graphHeight * (1 - val/100);
    svgString += `
      <line class="svg-chart-grid" x1="${paddingLeft}" y1="${y}" x2="${width - paddingRight}" y2="${y}" />
      <text class="svg-chart-label" x="${paddingLeft - 10}" y="${y + 4}" text-anchor="end">${val}%</text>
    `;
  });
  
  // Draw bars
  const barCount = data.length;
  const spacing = graphWidth / barCount;
  const barWidth = Math.min(36, spacing * 0.6);
  
  data.forEach((val, index) => {
    const x = paddingLeft + (index * spacing) + (spacing / 2) - (barWidth / 2);
    const barHeight = graphHeight * (val / 100);
    const y = paddingTop + graphHeight - barHeight;
    
    // SVG bar with rounded tops using RX/RY parameters
    svgString += `
      <rect class="svg-chart-bar" x="${x}" y="${y}" width="${barWidth}" height="${barHeight}" rx="4" ry="4" 
            data-value="${val}" data-label="${labels[index]}" />
      <text class="svg-chart-bar-label" x="${x + barWidth/2}" y="${y - 8}">${val}%</text>
      <text class="svg-chart-label" x="${x + barWidth/2}" y="${paddingTop + graphHeight + 18}">${labels[index]}</text>
    `;
  });
  
  svgString += `</svg>`;
  container.innerHTML = svgString;
  
  // Add interactive hover listeners for tooltip display
  const bars = container.querySelectorAll(".svg-chart-bar");
  const tooltip = document.createElement("div");
  tooltip.className = "chart-tooltip";
  container.appendChild(tooltip);
  
  bars.forEach(bar => {
    bar.addEventListener("mouseenter", (e) => {
      const val = bar.getAttribute("data-value");
      const label = bar.getAttribute("data-label");
      const rect = bar.getBoundingClientRect();
      const parentRect = container.getBoundingClientRect();
      
      tooltip.textContent = `${label}: ${val}% Engagement`;
      tooltip.style.left = `${rect.left - parentRect.left + rect.width/2}px`;
      tooltip.style.top = `${rect.top - parentRect.top}px`;
      tooltip.style.display = "block";
    });
    
    bar.addEventListener("mouseleave", () => {
      tooltip.style.display = "none";
    });
  });
}

function renderDashboardActivityList() {
  const feed = document.getElementById("activity-feed-list");
  feed.innerHTML = "";
  
  // Limit to recent 4 activities
  state.activities.slice(0, 4).forEach(act => {
    const item = document.createElement("div");
    item.className = "activity-item";
    item.innerHTML = `
      <div class="activity-icon-container tint-primary">
        <i data-lucide="${act.icon}"></i>
      </div>
      <div class="activity-content">
        <div class="activity-title">${escapeHTML(act.title)}</div>
        <p class="activity-desc">${escapeHTML(act.description)}</p>
      </div>
      <div class="activity-time">${act.timestamp}</div>
    `;
    feed.appendChild(item);
  });
}

function renderDashboardMembersTable() {
  const tbody = document.getElementById("dashboard-members-table").querySelector("tbody");
  tbody.innerHTML = "";
  
  // Render active members
  state.members.slice(0, 4).forEach(m => {
    const tr = document.createElement("tr");
    tr.className = "pointer";
    tr.innerHTML = `
      <td>
        <div class="avatar-text-cell">
          <img src="${m.avatar}" class="cell-avatar" alt="${escapeHTML(m.firstName)}">
          <div class="cell-name-stack">
            <span class="cell-title">${escapeHTML(m.firstName)} ${escapeHTML(m.lastName)}</span>
            <span class="cell-subtitle">${escapeHTML(m.email)}</span>
          </div>
        </div>
      </td>
      <td><span class="font-mono" style="font-size:12px;">${m.id}</span></td>
      <td><span class="badge-tier">${m.tier}</span></td>
      <td class="font-bold">${m.score.toFixed(2)}</td>
      <td>
        <div class="progress-bar-container">
          <div class="progress-bar">
            <div class="progress-bar-fill" style="width: ${m.engagement}%"></div>
          </div>
          <span class="progress-percentage">${m.engagement}%</span>
        </div>
      </td>
      <td><span class="badge-status ${m.status}">${m.status}</span></td>
      <td>
        <button class="icon-button btn-icon-only list-actions-btn" data-id="${m.id}">
          <i data-lucide="more-horizontal"></i>
        </button>
      </td>
    `;
    
    // Row click opens Detail card
    tr.addEventListener("click", (e) => {
      if (!e.target.closest("button")) {
        openMemberDetailModal(m.id);
      }
    });
    
    // More button opens standard member edit dropdown
    tr.querySelector(".list-actions-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      openMemberDetailModal(m.id);
    });
    
    tbody.appendChild(tr);
  });
}

function renderDashboardUpcomingEvents() {
  const container = document.getElementById("dashboard-upcoming-list");
  container.innerHTML = "";
  
  const events = [
    { icon: "flask", name: "Launch Sprint Alpha", room: "Lab 305", time: "9:00 AM", countdown: "In 30 min", color: "green" },
    { icon: "book", name: "Quantum Review Beta", room: "Room 212", time: "10:30 AM", countdown: "In 2 hrs", color: "amber" },
    { icon: "brain", name: "Strategy Workshop Gamma", room: "Room 401", time: "1:00 PM", countdown: "In 4 hrs", color: "blue" }
  ];
  
  events.forEach(e => {
    const div = document.createElement("div");
    div.className = "upcoming-item";
    div.innerHTML = `
      <div class="upcoming-item-left">
        <div class="stat-icon-wrapper tint-secondary">
          <i data-lucide="${e.icon}"></i>
        </div>
        <div>
          <span class="upcoming-title">${escapeHTML(e.name)}</span>
          <p class="upcoming-meta">${escapeHTML(e.room)} &middot; ${e.time}</p>
        </div>
      </div>
      <span class="badge-countdown ${e.color}">${e.countdown}</span>
    `;
    container.appendChild(div);
  });
}

// ==========================================================================
// PAGE WIDGET 2: MEMBERS DIRECTORY
// ==========================================================================
let membersSearchQuery = "";
let membersTierFilter = "All Tiers";
let membersStatusFilter = "All";
let membersSortField = "Name";
let membersSortDirection = "asc";
let membersCurrentPage = 1;
const membersPageSize = 10;

function setupMembersPage() {
  document.getElementById("add-member-btn").addEventListener("click", () => {
    openMemberFormModal();
  });
  
  document.getElementById("members-export-btn").addEventListener("click", () => {
    triggerCSVExport(state.members, "antigravity_members_export.csv");
  });
  
  // Connect Filters
  document.getElementById("member-search-filter").addEventListener("input", (e) => {
    membersSearchQuery = e.target.value;
    membersCurrentPage = 1;
    renderMembersTable();
  });
  
  document.getElementById("member-tier-filter").addEventListener("change", (e) => {
    membersTierFilter = e.target.value;
    membersCurrentPage = 1;
    renderMembersTable();
  });
  
  document.getElementById("member-status-filter").addEventListener("change", (e) => {
    membersStatusFilter = e.target.value;
    membersCurrentPage = 1;
    renderMembersTable();
  });
  
  document.getElementById("member-sort-filter").addEventListener("change", (e) => {
    membersSortField = e.target.value;
    renderMembersTable();
  });
  
  // Modal forms setup
  document.getElementById("close-member-form-modal").addEventListener("click", () => {
    closeAllModals();
  });
  document.getElementById("cancel-member-form-btn").addEventListener("click", () => {
    closeAllModals();
  });
  
  document.getElementById("member-submit-form").addEventListener("submit", (e) => {
    e.preventDefault();
    submitMemberForm();
  });
  
  document.getElementById("close-member-detail-modal").addEventListener("click", () => {
    closeAllModals();
  });
  
  // Setup click listeners on table header sort elements
  document.querySelectorAll("#members-main-table th.sort-header").forEach(th => {
    th.addEventListener("click", () => {
      const field = th.getAttribute("data-sort");
      if (membersSortField.toLowerCase() === field.toLowerCase()) {
        membersSortDirection = membersSortDirection === "asc" ? "desc" : "asc";
      } else {
        membersSortField = field.charAt(0).toUpperCase() + field.slice(1);
        membersSortDirection = "asc";
      }
      renderMembersTable();
    });
  });
  
  // Pagination Buttons
  document.getElementById("prev-page-btn").addEventListener("click", () => {
    if (membersCurrentPage > 1) {
      membersCurrentPage--;
      renderMembersTable();
    }
  });
  
  document.getElementById("next-page-btn").addEventListener("click", () => {
    const totalPages = Math.ceil(getFilteredMembers().length / membersPageSize);
    if (membersCurrentPage < totalPages) {
      membersCurrentPage++;
      renderMembersTable();
    }
  });
}

function getFilteredMembers() {
  let list = [...state.members];
  
  // Search
  if (membersSearchQuery.trim() !== "") {
    const q = membersSearchQuery.toLowerCase();
    list = list.filter(m => 
      `${m.firstName} ${m.lastName}`.toLowerCase().includes(q) || 
      m.id.toLowerCase().includes(q) ||
      m.email.toLowerCase().includes(q)
    );
  }
  
  // Tier Filter
  if (membersTierFilter !== "All Tiers") {
    list = list.filter(m => m.tier === membersTierFilter);
  }
  
  // Status Filter
  if (membersStatusFilter !== "All") {
    list = list.filter(m => m.status.toLowerCase() === membersStatusFilter.toLowerCase());
  }
  
  // Sorting
  list.sort((a, b) => {
    let valA, valB;
    
    if (membersSortField === "Name") {
      valA = `${a.firstName} ${a.lastName}`.toLowerCase();
      valB = `${b.firstName} ${b.lastName}`.toLowerCase();
    } else if (membersSortField === "Score") {
      valA = a.score;
      valB = b.score;
    } else if (membersSortField === "Engagement") {
      valA = a.engagement;
      valB = b.engagement;
    } else if (membersSortField === "Date Added" || membersSortField === "joinDate") {
      valA = new Date(a.joinDate);
      valB = new Date(b.joinDate);
    } else if (membersSortField === "id") {
      valA = a.id.toLowerCase();
      valB = b.id.toLowerCase();
    } else if (membersSortField === "tier") {
      valA = a.tier.toLowerCase();
      valB = b.tier.toLowerCase();
    } else if (membersSortField === "status") {
      valA = a.status.toLowerCase();
      valB = b.status.toLowerCase();
    }
    
    if (valA < valB) return membersSortDirection === "asc" ? -1 : 1;
    if (valA > valB) return membersSortDirection === "asc" ? 1 : -1;
    return 0;
  });
  
  return list;
}

function renderMembersTable() {
  const tbody = document.getElementById("members-main-table").querySelector("tbody");
  tbody.innerHTML = "";
  
  const filtered = getFilteredMembers();
  const totalItems = filtered.length;
  const totalPages = Math.ceil(totalItems / membersPageSize) || 1;
  
  // Clamp page bounds
  if (membersCurrentPage > totalPages) membersCurrentPage = totalPages;
  if (membersCurrentPage < 1) membersCurrentPage = 1;
  
  const startIndex = (membersCurrentPage - 1) * membersPageSize;
  const endIndex = Math.min(startIndex + membersPageSize, totalItems);
  const pageItems = filtered.slice(startIndex, endIndex);
  
  // Populate pagination labels
  document.getElementById("members-pagination-info").textContent = 
    totalItems > 0 ? `Showing ${startIndex + 1}-${endIndex} of ${totalItems} members` : "No members found";
    
  // Enable/disable page buttons
  document.getElementById("prev-page-btn").disabled = membersCurrentPage === 1;
  document.getElementById("next-page-btn").disabled = membersCurrentPage === totalPages;
  
  // Draw page number buttons
  const numbersContainer = document.getElementById("pagination-numbers-container");
  numbersContainer.innerHTML = "";
  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.className = `pagination-number-btn ${i === membersCurrentPage ? 'active' : ''}`;
    btn.textContent = i;
    btn.addEventListener("click", () => {
      membersCurrentPage = i;
      renderMembersTable();
    });
    numbersContainer.appendChild(btn);
  }
  
  // Build Rows
  pageItems.forEach(m => {
    const tr = document.createElement("tr");
    tr.className = "pointer";
    tr.innerHTML = `
      <td>
        <div class="avatar-text-cell">
          <img src="${m.avatar}" class="cell-avatar" alt="${escapeHTML(m.firstName)}">
          <div class="cell-name-stack">
            <span class="cell-title">${escapeHTML(m.firstName)} ${escapeHTML(m.lastName)}</span>
            <span class="cell-subtitle">${escapeHTML(m.email)}</span>
          </div>
        </div>
      </td>
      <td><span class="font-mono" style="font-size:12px;">${m.id}</span></td>
      <td><span class="badge-tier">${m.tier}</span></td>
      <td class="font-bold">${m.score.toFixed(2)}</td>
      <td>
        <div class="progress-bar-container">
          <div class="progress-bar">
            <div class="progress-bar-fill" style="width: ${m.engagement}%"></div>
          </div>
          <span class="progress-percentage">${m.engagement}%</span>
        </div>
      </td>
      <td>${m.joinDate}</td>
      <td><span class="badge-status ${m.status}">${m.status}</span></td>
      <td>
        <div style="display:flex;gap:4px;">
          <button class="btn btn-icon-only btn-view-profile" data-id="${m.id}" title="View Details">
            <i data-lucide="eye" style="width:14px;height:14px;"></i>
          </button>
          <button class="btn btn-icon-only btn-edit-member" data-id="${m.id}" title="Edit">
            <i data-lucide="edit-2" style="width:14px;height:14px;"></i>
          </button>
          <button class="btn btn-icon-only btn-delete-member" data-id="${m.id}" title="Delete">
            <i data-lucide="trash-2" style="width:14px;height:14px;color:var(--color-danger);"></i>
          </button>
        </div>
      </td>
    `;
    
    // Row click opens Details
    tr.addEventListener("click", (e) => {
      if (!e.target.closest("button")) {
        openMemberDetailModal(m.id);
      }
    });
    
    // Wire up buttons
    tr.querySelector(".btn-view-profile").addEventListener("click", (e) => {
      e.stopPropagation();
      openMemberDetailModal(m.id);
    });
    tr.querySelector(".btn-edit-member").addEventListener("click", (e) => {
      e.stopPropagation();
      openMemberFormModal(m.id);
    });
    tr.querySelector(".btn-delete-member").addEventListener("click", (e) => {
      e.stopPropagation();
      if (confirm(`Are you sure you want to remove ${m.firstName} ${m.lastName}?`)) {
        state.members = state.members.filter(x => x.id !== m.id);
        saveStateToStorage();
        renderMembersTable();
        logActivity("user-plus", "#FEE2E2", "Member removed", `${m.firstName} ${m.lastName} was deleted from platform directory.`);
      }
    });
    
    tbody.appendChild(tr);
  });
  
  lucide.createIcons();
}

function openMemberDetailModal(memberId) {
  const m = state.members.find(x => x.id === memberId);
  if (!m) return;
  
  const container = document.getElementById("member-detail-modal-body");
  
  // Calculate specific activities
  const recentLogs = [
    { title: "Attendance Marked", time: "Today · 9:00 AM", status: "Present" },
    { title: "Q2 Exam Score Posted", time: "2 days ago", status: "3.78 GPA" },
    { title: "Team Alpha roster validation", time: "1 week ago", status: "Completed" }
  ];
  
  let timelineHTML = "";
  recentLogs.forEach(log => {
    timelineHTML += `
      <div class="timeline-item">
        <div class="timeline-item-left">
          <div class="timeline-dot"></div>
          <span class="timeline-item-title">${escapeHTML(log.title)}</span>
        </div>
        <span class="timeline-item-time">${escapeHTML(log.status)} &middot; ${log.time}</span>
      </div>
    `;
  });
  
  container.innerHTML = `
    <div class="member-profile-grid">
      <div class="member-detail-left">
        <img src="${m.avatar}" class="member-detail-avatar" alt="${escapeHTML(m.firstName)}">
        <span class="member-detail-name">${escapeHTML(m.firstName)} ${escapeHTML(m.lastName)}</span>
        <span class="member-detail-id">${m.id}</span>
        <span class="badge-status ${m.status}" style="margin-top:10px;">${m.status}</span>
      </div>
      <div class="member-detail-right">
        <div class="detail-stats-grid">
          <div class="detail-stat-card">
            <span class="detail-stat-label">Score</span>
            <span class="detail-stat-value">${m.score.toFixed(2)}</span>
          </div>
          <div class="detail-stat-card">
            <span class="detail-stat-label">Engagement</span>
            <span class="detail-stat-value">${m.engagement}%</span>
          </div>
          <div class="detail-stat-card">
            <span class="detail-stat-label">Tier</span>
            <span class="detail-stat-value">${m.tier}</span>
          </div>
        </div>
        
        <div style="font-size:13px;line-height:1.6;display:grid;grid-template-columns:80px 1fr;gap:6px;">
          <strong class="color-text-secondary">Email:</strong>
          <span>${escapeHTML(m.email)}</span>
          <strong class="color-text-secondary">Joined:</strong>
          <span>${m.joinDate}</span>
        </div>
        
        <div class="detail-timeline">
          <h3 class="timeline-title">Activity History</h3>
          <div class="timeline-list">
            ${timelineHTML}
          </div>
        </div>
      </div>
    </div>
  `;
  
  document.getElementById("modal-member-detail-overlay").classList.add("active");
  lucide.createIcons();
}

function openMemberFormModal(editId = null) {
  const form = document.getElementById("member-submit-form");
  form.reset();
  
  const title = document.getElementById("member-form-title");
  const saveBtn = document.getElementById("save-member-form-btn");
  const editInput = document.getElementById("member-form-edit-id");
  
  if (editId) {
    const m = state.members.find(x => x.id === editId);
    if (!m) return;
    
    title.textContent = "Edit Member Profile";
    saveBtn.textContent = "Save Changes";
    editInput.value = m.id;
    
    document.getElementById("member-first-name").value = m.firstName;
    document.getElementById("member-last-name").value = m.lastName;
    document.getElementById("member-email").value = m.email;
    document.getElementById("member-tier").value = m.tier;
    document.getElementById("member-status").value = m.status;
    document.getElementById("member-avatar").value = m.avatar;
  } else {
    title.textContent = "Add New Member";
    saveBtn.textContent = "Add Member";
    editInput.value = "";
    document.getElementById("member-avatar").value = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150";
  }
  
  document.getElementById("modal-member-form-overlay").classList.add("active");
}

function submitMemberForm() {
  const editId = document.getElementById("member-form-edit-id").value;
  const firstName = document.getElementById("member-first-name").value.trim();
  const lastName = document.getElementById("member-last-name").value.trim();
  const email = document.getElementById("member-email").value.trim();
  const tier = document.getElementById("member-tier").value;
  const status = document.getElementById("member-status").value;
  const avatar = document.getElementById("member-avatar").value.trim() || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150";
  
  if (editId) {
    // Edit existing member
    const m = state.members.find(x => x.id === editId);
    if (m) {
      m.firstName = firstName;
      m.lastName = lastName;
      m.email = email;
      m.tier = tier;
      m.status = status;
      m.avatar = avatar;
      
      logActivity("user-plus", "#FEF3C7", "Member profile edited", `${firstName} ${lastName} was updated in directory.`);
    }
  } else {
    // Generate new unique ID
    const newId = `MEM${1001 + state.members.length}`;
    const newMember = {
      id: newId,
      firstName,
      lastName,
      email,
      tier,
      score: 3.50,
      engagement: 90,
      joinDate: new Date().toISOString().split('T')[0],
      status,
      avatar
    };
    
    state.members.unshift(newMember);
    logActivity("user-plus", "#FDEBD0", "New member enrolled", `${firstName} ${lastName} enrolled at ${newId}.`);
    
    // Add real-time in-app notification
    addInAppNotification("New member enrolled", `${firstName} ${lastName} was added to ${tier}`);
  }
  
  saveStateToStorage();
  closeAllModals();
  renderMembersTable();
}

// ==========================================================================
// PAGE WIDGET 3: PROJECTS TAB CATALOG
// ==========================================================================
let projectsActiveTab = "All Projects";

function setupProjectsPage() {
  document.getElementById("add-project-btn").addEventListener("click", () => {
    openProjectFormModal();
  });
  
  // Wire Tab Buttons
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      projectsActiveTab = btn.getAttribute("data-tab");
      renderProjectsCatalog();
    });
  });
  
  // Modal handlers
  document.getElementById("close-project-form-modal").addEventListener("click", () => {
    closeAllModals();
  });
  document.getElementById("cancel-project-form-btn").addEventListener("click", () => {
    closeAllModals();
  });
  
  // Slider listener
  const slider = document.getElementById("project-progress");
  slider.addEventListener("input", (e) => {
    document.getElementById("project-progress-value").textContent = `${e.target.value}%`;
  });
  
  document.getElementById("project-submit-form").addEventListener("submit", (e) => {
    e.preventDefault();
    submitProjectForm();
  });
}

function renderProjectsCatalog() {
  const grid = document.getElementById("projects-list-grid");
  grid.innerHTML = "";
  
  let list = [...state.projects];
  if (projectsActiveTab !== "All Projects") {
    list = list.filter(p => p.status.toLowerCase() === projectsActiveTab.toLowerCase());
  }
  
  if (list.length === 0) {
    grid.innerHTML = `<p class="avatar-hint-text col-span-2 text-center" style="grid-column: span 3; padding: 40px;">No projects found in this section</p>`;
    return;
  }
  
  list.forEach(p => {
    const card = document.createElement("div");
    card.className = "dashboard-card project-card";
    
    // Schedule days string builder
    const daysStr = p.schedule.join(" / ");
    
    card.innerHTML = `
      <div class="project-card-header">
        <div class="stat-icon-wrapper tint-primary">
          <i data-lucide="${p.icon || 'folder'}"></i>
        </div>
        <span class="badge-status ${p.status}">${p.status}</span>
      </div>
      
      <div class="project-card-body">
        <h3>${escapeHTML(p.name)}</h3>
        <div class="project-schedule-info">
          <div class="project-meta-item">
            <i data-lucide="calendar"></i>
            <span>${daysStr} &middot; ${p.startTime}</span>
          </div>
          <div class="project-meta-item">
            <i data-lucide="map-pin"></i>
            <span>${escapeHTML(p.location)}</span>
          </div>
        </div>
        
        <span class="project-enrollment color-text-secondary">${p.memberCount} members enrolled</span>
        
        <div class="progress-bar-container" style="margin-top:6px;">
          <div class="progress-bar">
            <div class="progress-bar-fill" style="width: ${p.progress}%"></div>
          </div>
          <span class="progress-percentage">${p.progress}%</span>
        </div>
      </div>
      
      <div class="project-card-footer">
        <div class="project-lead-avatar">
          <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150" class="project-lead-img" alt="${escapeHTML(p.lead)}">
          <span class="project-lead-name">${escapeHTML(p.lead)}</span>
        </div>
        <div style="display:flex;gap:4px;">
          <button class="btn btn-outline btn-sm btn-edit-project" data-id="${p.id}">Edit</button>
        </div>
      </div>
    `;
    
    // Wire Edit Button
    card.querySelector(".btn-edit-project").addEventListener("click", () => {
      openProjectFormModal(p.id);
    });
    
    grid.appendChild(card);
  });
  
  lucide.createIcons();
}

function openProjectFormModal(editId = null) {
  const form = document.getElementById("project-submit-form");
  form.reset();
  
  const title = document.getElementById("project-form-title");
  const saveBtn = document.getElementById("save-project-form-btn");
  const editInput = document.getElementById("project-form-edit-id");
  const progressText = document.getElementById("project-progress-value");
  
  if (editId) {
    const p = state.projects.find(x => x.id === editId);
    if (!p) return;
    
    title.textContent = "Edit Project Settings";
    saveBtn.textContent = "Save Changes";
    editInput.value = p.id;
    
    document.getElementById("project-name").value = p.name;
    document.getElementById("project-lead").value = p.lead;
    document.getElementById("project-location").value = p.location;
    document.getElementById("project-start-time").value = p.startTime;
    document.getElementById("project-duration").value = p.duration;
    document.getElementById("project-capacity").value = p.capacity;
    document.getElementById("project-status").value = p.status;
    document.getElementById("project-progress").value = p.progress;
    progressText.textContent = `${p.progress}%`;
    
    // Check checkboxes
    document.querySelectorAll("#project-schedule-days input").forEach(cb => {
      cb.checked = p.schedule.includes(cb.value);
    });
  } else {
    title.textContent = "Create Project";
    saveBtn.textContent = "Create Project";
    editInput.value = "";
    progressText.textContent = "0%";
    
    document.querySelectorAll("#project-schedule-days input").forEach(cb => cb.checked = false);
  }
  
  document.getElementById("modal-project-form-overlay").classList.add("active");
}

function submitProjectForm() {
  const editId = document.getElementById("project-form-edit-id").value;
  const name = document.getElementById("project-name").value.trim();
  const lead = document.getElementById("project-lead").value.trim();
  const location = document.getElementById("project-location").value.trim();
  const startTime = document.getElementById("project-start-time").value;
  const duration = parseInt(document.getElementById("project-duration").value);
  const capacity = parseInt(document.getElementById("project-capacity").value);
  const status = document.getElementById("project-status").value;
  const progress = parseInt(document.getElementById("project-progress").value);
  
  // Collect schedule days checkboxes
  const schedule = [];
  document.querySelectorAll("#project-schedule-days input:checked").forEach(cb => {
    schedule.push(cb.value);
  });
  
  if (schedule.length === 0) {
    alert("Please select at least one schedule day.");
    return;
  }
  
  if (editId) {
    // Edit existing project
    const p = state.projects.find(x => x.id === editId);
    if (p) {
      p.name = name;
      p.lead = lead;
      p.location = location;
      p.startTime = startTime;
      p.duration = duration;
      p.capacity = capacity;
      p.status = status;
      p.progress = progress;
      p.schedule = schedule;
      
      logActivity("folder-plus", "#FEF3C7", "Project edited", `${name} settings updated.`);
    }
  } else {
    // Create new project
    const newId = `PRJ${101 + state.projects.length}`;
    const newProject = {
      id: newId,
      name,
      lead,
      location,
      schedule,
      startTime,
      duration,
      capacity,
      memberCount: 0,
      progress,
      status,
      icon: "folder"
    };
    
    state.projects.push(newProject);
    logActivity("folder-plus", "#FDEBD0", "Project created", `${name} added to schedule grid.`);
  }
  
  saveStateToStorage();
  closeAllModals();
  renderProjectsCatalog();
}

// ==========================================================================
// PAGE WIDGET 4: ATTENDANCE TRACKING RASTER SHEET
// ==========================================================================
let trackingActiveDate = "";
let trackingActiveProjectId = "";
let trackingHistoryChartView = "aggregate"; // aggregate or individual
let trackingHistoryMemberId = "";

function setupTrackingPage() {
  // Pre-fill date picker to today's date local
  const dateInput = document.getElementById("tracking-date-selector");
  const today = new Date().toISOString().split('T')[0];
  dateInput.value = today;
  trackingActiveDate = today;
  
  // Date selection listener
  dateInput.addEventListener("change", (e) => {
    trackingActiveDate = e.target.value;
    renderTrackingRoster();
  });
  
  // Save roster btn
  document.getElementById("save-tracking-records-btn").addEventListener("click", () => {
    saveTrackingRosterToState();
  });
  
  // History Chart view buttons
  document.querySelectorAll("#history-chart-toggle button").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#history-chart-toggle button").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      trackingHistoryChartView = btn.getAttribute("data-chart-view");
      
      const memberDrop = document.getElementById("history-member-dropdown-wrapper");
      if (trackingHistoryChartView === "individual") {
        memberDrop.style.display = "block";
        if (state.members.length > 0 && !trackingHistoryMemberId) {
          trackingHistoryMemberId = state.members[0].id;
        }
      } else {
        memberDrop.style.display = "none";
      }
      renderTrackingLineChart();
    });
  });
  
  // Individual member selector change listener
  document.getElementById("history-member-selector").addEventListener("change", (e) => {
    trackingHistoryMemberId = e.target.value;
    renderTrackingLineChart();
  });
  
  // Export CSV
  document.getElementById("export-history-csv-btn").addEventListener("click", () => {
    exportTrackingHistoryCSV();
  });
}

function initTrackingSelectors() {
  // Load Projects into selectors
  const projectSelect = document.getElementById("tracking-project-selector");
  projectSelect.innerHTML = "";
  
  const activeProjects = state.projects.filter(p => p.status === "active");
  if (activeProjects.length === 0) {
    projectSelect.innerHTML = `<option value="">No Active Projects</option>`;
    return;
  }
  
  activeProjects.forEach((p, idx) => {
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = p.name;
    if (idx === 0) {
      trackingActiveProjectId = p.id;
    }
    projectSelect.appendChild(opt);
  });
  
  projectSelect.addEventListener("change", (e) => {
    trackingActiveProjectId = e.target.value;
    renderTrackingRoster();
  });
  
  // Setup member dropdown for history charts
  const historyMemberSelect = document.getElementById("history-member-selector");
  historyMemberSelect.innerHTML = "";
  state.members.forEach(m => {
    const opt = document.createElement("option");
    opt.value = m.id;
    opt.textContent = `${m.firstName} ${m.lastName}`;
    historyMemberSelect.appendChild(opt);
  });
}

function renderTrackingRoster() {
  const tbody = document.getElementById("tracking-roster-table").querySelector("tbody");
  tbody.innerHTML = "";
  
  if (!trackingActiveProjectId || !trackingActiveDate) {
    tbody.innerHTML = `<tr><td colspan="5" class="text-center font-bold">Please select an active project and date</td></tr>`;
    return;
  }
  
  const rosterKey = `${trackingActiveProjectId}_${trackingActiveDate}`;
  const savedRoster = state.trackingRoster[rosterKey] || {};
  
  // Filter members that are active
  const activeMembers = state.members.filter(m => m.status === "active");
  
  if (activeMembers.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="text-center">No active members in directory</td></tr>`;
    return;
  }
  
  activeMembers.forEach(m => {
    const status = savedRoster[m.id] || "Present";
    const notesKey = `${trackingActiveProjectId}_${trackingActiveDate}_${m.id}`;
    const notes = state.trackingNotes[notesKey] || "";
    
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>
        <div class="avatar-text-cell">
          <img src="${m.avatar}" class="cell-avatar">
          <span class="cell-title">${escapeHTML(m.firstName)} ${escapeHTML(m.lastName)}</span>
        </div>
      </td>
      <td><span class="font-mono" style="font-size:12px;">${m.id}</span></td>
      <td><span class="badge-tier">${m.tier}</span></td>
      <td>
        <div class="status-control-group" data-member="${m.id}">
          <button class="status-control-btn ${status === 'Present' ? 'active' : ''}" data-status="Present">Present</button>
          <button class="status-control-btn ${status === 'Absent' ? 'active' : ''}" data-status="Absent">Absent</button>
          <button class="status-control-btn ${status === 'Late' ? 'active' : ''}" data-status="Late">Late</button>
          <button class="status-control-btn ${status === 'Excused' ? 'active' : ''}" data-status="Excused">Excused</button>
        </div>
      </td>
      <td>
        <input type="text" class="form-control tracking-row-notes" data-member="${m.id}" value="${escapeHTML(notes)}" placeholder="Optional notes...">
      </td>
    `;
    
    // Status button action triggers with immediate UI save
    tr.querySelectorAll(".status-control-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        tr.querySelectorAll(".status-control-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        
        // Save inline status optimistically
        const activeStatus = btn.getAttribute("data-status");
        if (!state.trackingRoster[rosterKey]) {
          state.trackingRoster[rosterKey] = {};
        }
        state.trackingRoster[rosterKey][m.id] = activeStatus;
        saveStateToStorage();
        updateTrackingSummaryCounters();
      });
    });
    
    // Notes change listener auto-saving on blur
    tr.querySelector(".tracking-row-notes").addEventListener("blur", (e) => {
      const activeNotes = e.target.value.trim();
      state.trackingNotes[notesKey] = activeNotes;
      saveStateToStorage();
    });
    
    tbody.appendChild(tr);
  });
  
  updateTrackingSummaryCounters();
  renderTrackingLineChart();
}

function updateTrackingSummaryCounters() {
  const rosterKey = `${trackingActiveProjectId}_${trackingActiveDate}`;
  const savedRoster = state.trackingRoster[rosterKey] || {};
  const activeMembers = state.members.filter(m => m.status === "active");
  
  let present = 0, absent = 0, late = 0, excused = 0;
  
  activeMembers.forEach(m => {
    const status = savedRoster[m.id] || "Present";
    if (status === "Present") present++;
    else if (status === "Absent") absent++;
    else if (status === "Late") late++;
    else if (status === "Excused") excused++;
  });
  
  document.getElementById("tracking-count-present").textContent = present;
  document.getElementById("tracking-count-absent").textContent = absent;
  document.getElementById("tracking-count-late").textContent = late;
  document.getElementById("tracking-count-excused").textContent = excused;
}

function saveTrackingRosterToState() {
  const rosterKey = `${trackingActiveProjectId}_${trackingActiveDate}`;
  
  if (!state.trackingRoster[rosterKey]) {
    state.trackingRoster[rosterKey] = {};
  }
  
  const tbody = document.getElementById("tracking-roster-table").querySelector("tbody");
  tbody.querySelectorAll("tr").forEach(tr => {
    const notesInput = tr.querySelector(".tracking-row-notes");
    if (!notesInput) return;
    
    const memberId = notesInput.getAttribute("data-member");
    const activeBtn = tr.querySelector(".status-control-btn.active");
    const status = activeBtn ? activeBtn.getAttribute("data-status") : "Present";
    const notes = notesInput.value.trim();
    
    state.trackingRoster[rosterKey][memberId] = status;
    const notesKey = `${trackingActiveProjectId}_${trackingActiveDate}_${memberId}`;
    state.trackingNotes[notesKey] = notes;
  });
  
  saveStateToStorage();
  alert("Roster changes saved to local memory.");
  
  logActivity("calendar", "#DCFCE7", "Tracking updated", `Attendance records saved for date ${trackingActiveDate}.`);
}

function renderTrackingLineChart() {
  const container = document.getElementById("line-chart-container");
  container.innerHTML = "";
  
  // Date series definition (Past 7 dates up to selected date)
  const dateArr = [];
  const baseDate = new Date(trackingActiveDate);
  for (let i = 6; i >= 0; i--) {
    const d = new Date(baseDate);
    d.setDate(baseDate.getDate() - i);
    dateArr.push(d.toISOString().split("T")[0]);
  }
  
  let dataPoints = [];
  let yAxisMax = 100;
  
  if (trackingHistoryChartView === "aggregate") {
    // Percentage present & late
    dateArr.forEach(dateStr => {
      const rosterKey = `${trackingActiveProjectId}_${dateStr}`;
      const savedRoster = state.trackingRoster[rosterKey];
      
      if (!savedRoster) {
        // Mock fallback to make chart look nice
        dataPoints.push(Math.round(85 + Math.random() * 12));
      } else {
        const activeMembers = state.members.filter(m => m.status === "active");
        let activeCount = activeMembers.length;
        let presentCount = 0;
        
        activeMembers.forEach(m => {
          const status = savedRoster[m.id] || "Present";
          if (status === "Present" || status === "Late") presentCount++;
        });
        
        const pct = activeCount > 0 ? Math.round((presentCount / activeCount) * 100) : 100;
        dataPoints.push(pct);
      }
    });
  } else {
    // Individual track: present count represented by 100, late by 70, excused 50, absent 0
    dateArr.forEach(dateStr => {
      const rosterKey = `${trackingActiveProjectId}_${dateStr}`;
      const savedRoster = state.trackingRoster[rosterKey];
      
      if (!savedRoster) {
        dataPoints.push(100);
      } else {
        const status = savedRoster[trackingHistoryMemberId] || "Present";
        if (status === "Present") dataPoints.push(100);
        else if (status === "Late") dataPoints.push(70);
        else if (status === "Excused") dataPoints.push(50);
        else dataPoints.push(0);
      }
    });
  }
  
  // Draw SVG line
  const width = container.clientWidth || 600;
  const height = 220;
  const paddingLeft = 40;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 30;
  
  const graphWidth = width - paddingLeft - paddingRight;
  const graphHeight = height - paddingTop - paddingBottom;
  
  let svgString = `<svg class="svg-chart" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--color-primary)" stop-opacity="0.3"/>
        <stop offset="100%" stop-color="var(--color-primary)" stop-opacity="0"/>
      </linearGradient>
    </defs>
  `;
  
  // Draw Y-axis reference lines
  const gridLines = [0, 20, 40, 60, 80, 100];
  gridLines.forEach(val => {
    const y = paddingTop + graphHeight * (1 - val/100);
    svgString += `
      <line class="svg-chart-grid" x1="${paddingLeft}" y1="${y}" x2="${width - paddingRight}" y2="${y}" />
      <text class="svg-chart-label" x="${paddingLeft - 10}" y="${y + 4}" text-anchor="end">${val}%</text>
    `;
  });
  
  // Calculate node points
  const points = [];
  const spacing = graphWidth / 6;
  dataPoints.forEach((val, idx) => {
    const x = paddingLeft + idx * spacing;
    const y = paddingTop + graphHeight * (1 - val/100);
    points.push({ x, y, value: val, label: dateArr[idx] });
  });
  
  // Build Line Path
  let pathD = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    pathD += ` L ${points[i].x} ${points[i].y}`;
  }
  
  // Area path
  const areaD = `${pathD} L ${points[points.length - 1].x} ${paddingTop + graphHeight} L ${points[0].x} ${paddingTop + graphHeight} Z`;
  
  svgString += `
    <path class="svg-chart-area" d="${areaD}" />
    <path class="svg-chart-line" d="${pathD}" />
  `;
  
  // Draw dots and X labels
  points.forEach(pt => {
    const dateObj = new Date(pt.label);
    const dayLabel = dateObj.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    
    svgString += `
      <circle class="svg-chart-dot" cx="${pt.x}" cy="${pt.y}" r="5" data-value="${pt.value}" data-label="${pt.label}" />
      <text class="svg-chart-label" x="${pt.x}" y="${paddingTop + graphHeight + 20}" text-anchor="middle">${dayLabel}</text>
    `;
  });
  
  svgString += `</svg>`;
  container.innerHTML = svgString;
  
  // Tooltip interaction
  const dots = container.querySelectorAll(".svg-chart-dot");
  const tooltip = document.createElement("div");
  tooltip.className = "chart-tooltip";
  container.appendChild(tooltip);
  
  dots.forEach(dot => {
    dot.addEventListener("mouseenter", (e) => {
      const val = dot.getAttribute("data-value");
      const date = dot.getAttribute("data-label");
      const rect = dot.getBoundingClientRect();
      const parentRect = container.getBoundingClientRect();
      
      tooltip.textContent = `${date}: ${val}%`;
      tooltip.style.left = `${rect.left - parentRect.left + rect.width/2}px`;
      tooltip.style.top = `${rect.top - parentRect.top}px`;
      tooltip.style.display = "block";
    });
    
    dot.addEventListener("mouseleave", () => {
      tooltip.style.display = "none";
    });
  });
}

function exportTrackingHistoryCSV() {
  const keys = Object.keys(state.trackingRoster);
  if (keys.length === 0) {
    alert("No records to export.");
    return;
  }
  
  let csvContent = "Project ID,Date,Member ID,Status,Notes\n";
  keys.forEach(key => {
    const parts = key.split("_");
    const prjId = parts[0];
    const date = parts[1];
    
    const roster = state.trackingRoster[key];
    Object.keys(roster).forEach(mId => {
      const status = roster[mId];
      const noteKey = `${prjId}_${date}_${mId}`;
      const notes = state.trackingNotes[noteKey] || "";
      csvContent += `${prjId},${date},${mId},${status},"${notes.replace(/"/g, '""')}"\n`;
    });
  });
  
  triggerCSVExportRaw(csvContent, "antigravity_tracking_history.csv");
}

function setupTrackingPageOnce() {
  initTrackingSelectors();
}

// ==========================================================================
// PAGE WIDGET 5: PERFORMANCE REPORTS
// ==========================================================================
let reportsProjectFilter = "All Projects";
let reportsTierFilter = "All Tiers";
let reportsPeriodFilter = "Q2";

function setupReportsPage() {
  document.getElementById("reports-export-btn").addEventListener("click", () => {
    triggerCSVExport(state.reports, "antigravity_performance_reports.csv");
  });
  
  document.getElementById("add-report-btn").addEventListener("click", () => {
    openReportFormModal();
  });
  
  document.getElementById("close-report-form-modal").addEventListener("click", () => {
    closeAllModals();
  });
  document.getElementById("cancel-report-form-btn").addEventListener("click", () => {
    closeAllModals();
  });
  
  document.getElementById("report-submit-form").addEventListener("submit", (e) => {
    e.preventDefault();
    submitReportForm();
  });
  
  // Filter listeners
  document.getElementById("report-project-filter").addEventListener("change", (e) => {
    reportsProjectFilter = e.target.value;
    renderReportsWidget();
  });
  
  document.getElementById("report-tier-filter").addEventListener("change", (e) => {
    reportsTierFilter = e.target.value;
    renderReportsWidget();
  });
  
  document.getElementById("report-period-filter").addEventListener("change", (e) => {
    reportsPeriodFilter = e.target.value;
    renderReportsWidget();
  });
}

function initReportsSelectors() {
  // Populate dropdown options
  const prjFilter = document.getElementById("report-project-filter");
  const formPrjSelect = document.getElementById("report-project-select");
  
  // Clear non-defaults
  prjFilter.innerHTML = `<option value="All Projects">All Projects</option>`;
  formPrjSelect.innerHTML = "";
  
  state.projects.forEach(p => {
    const opt1 = document.createElement("option");
    opt1.value = p.id;
    opt1.textContent = p.name;
    prjFilter.appendChild(opt1);
    
    const opt2 = document.createElement("option");
    opt2.value = p.id;
    opt2.textContent = p.name;
    formPrjSelect.appendChild(opt2);
  });
  
  // Member Form list
  const formMemberSelect = document.getElementById("report-member-select");
  formMemberSelect.innerHTML = "";
  state.members.forEach(m => {
    const opt = document.createElement("option");
    opt.value = m.id;
    opt.textContent = `${m.firstName} ${m.lastName} (${m.id})`;
    formMemberSelect.appendChild(opt);
  });
}

function getFilteredReports() {
  let list = [...state.reports];
  
  // Project filter
  if (reportsProjectFilter !== "All Projects") {
    list = list.filter(r => r.projectId === reportsProjectFilter);
  }
  
  // Period filter
  list = list.filter(r => r.period === reportsPeriodFilter);
  
  // Member Tier filter (requires cross reference)
  if (reportsTierFilter !== "All Tiers") {
    list = list.filter(r => {
      const m = state.members.find(x => x.id === r.memberId);
      return m && m.tier === reportsTierFilter;
    });
  }
  
  return list;
}

function renderReportsWidget() {
  const tbody = document.getElementById("reports-main-table").querySelector("tbody");
  tbody.innerHTML = "";
  
  const filtered = getFilteredReports();
  
  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" class="text-center">No performance reports match active filters</td></tr>`;
    return;
  }
  
  filtered.forEach(r => {
    const member = state.members.find(x => x.id === r.memberId) || { firstName: "Unknown", lastName: "Member", avatar: "", tier: "Tier 1" };
    const project = state.projects.find(x => x.id === r.projectId) || { name: "General Roster" };
    
    // Percentile progress multiplier mock
    const percentileVal = Math.round((r.score / 4.0) * 100);
    
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>
        <div class="avatar-text-cell">
          <img src="${member.avatar}" class="cell-avatar">
          <span class="cell-title">${escapeHTML(member.firstName)} ${escapeHTML(member.lastName)}</span>
        </div>
      </td>
      <td>${escapeHTML(project.name)}</td>
      <td><span class="badge-status pending" style="padding: 2px 6px;">${r.period}</span></td>
      <td class="font-bold">${r.score.toFixed(2)}</td>
      <td>
        <div class="progress-bar-container">
          <div class="progress-bar">
            <div class="progress-bar-fill" style="width: ${percentileVal}%"></div>
          </div>
          <span class="progress-percentage">${percentileVal}%</span>
        </div>
      </td>
      <td><span class="badge-tier">${member.tier}</span></td>
      <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${escapeHTML(r.remarks)}">
        ${escapeHTML(r.remarks)}
      </td>
      <td>
        <button class="btn btn-icon-only btn-delete-report" data-id="${r.id}" title="Remove Report">
          <i data-lucide="trash-2" style="width:14px;height:14px;color:var(--color-danger);"></i>
        </button>
      </td>
    `;
    
    // Wire delete
    tr.querySelector(".btn-delete-report").addEventListener("click", () => {
      if (confirm("Remove this academic report?")) {
        state.reports = state.reports.filter(x => x.id !== r.id);
        saveStateToStorage();
        renderReportsWidget();
      }
    });
    
    tbody.appendChild(tr);
  });
  
  // Render Distribution Chart
  renderScoreDistributionChart();
  
  lucide.createIcons();
}

function openReportFormModal() {
  const form = document.getElementById("report-submit-form");
  form.reset();
  
  // Refresh select contents
  initReportsSelectors();
  
  document.getElementById("modal-report-form-overlay").classList.add("active");
}

function submitReportForm() {
  const memberId = document.getElementById("report-member-select").value;
  const projectId = document.getElementById("report-project-select").value;
  const period = document.getElementById("report-period").value;
  const score = parseFloat(document.getElementById("report-score").value);
  const remarks = document.getElementById("report-remarks").value.trim();
  
  const newId = `REP00${1 + state.reports.length}`;
  const newReport = {
    id: newId,
    memberId,
    projectId,
    period,
    score,
    remarks
  };
  
  state.reports.push(newReport);
  
  // Cascade score updates to members record
  const memberObj = state.members.find(x => x.id === memberId);
  if (memberObj) {
    memberObj.score = score;
  }
  
  saveStateToStorage();
  closeAllModals();
  renderReportsWidget();
  
  logActivity("star", "#FEF3C7", "Report published", `Academic GPA marked for member ${memberId}.`);
}

function renderScoreDistributionChart() {
  const container = document.getElementById("grouped-bar-chart-container");
  container.innerHTML = "";
  
  // Calculate average scores grouped by Tiers (1, 2, and 3)
  const tiers = ["Tier 1", "Tier 2", "Tier 3"];
  const avgScores = [];
  
  tiers.forEach(tier => {
    const list = state.members.filter(m => m.tier === tier && m.score > 0);
    const scoreVal = list.length > 0 ? list.reduce((a,b)=>a+b.score, 0)/list.length : 0;
    avgScores.push(parseFloat(scoreVal.toFixed(2)));
  });
  
  const width = container.clientWidth || 500;
  const height = 220;
  const paddingLeft = 40;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 30;
  
  const graphWidth = width - paddingLeft - paddingRight;
  const graphHeight = height - paddingTop - paddingBottom;
  
  let svgString = `<svg class="svg-chart" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">`;
  
  // Y Axis lines
  const gridLines = [0, 1.0, 2.0, 3.0, 4.0];
  gridLines.forEach(val => {
    const y = paddingTop + graphHeight * (1 - val/4.0);
    svgString += `
      <line class="svg-chart-grid" x1="${paddingLeft}" y1="${y}" x2="${width - paddingRight}" y2="${y}" />
      <text class="svg-chart-label" x="${paddingLeft - 10}" y="${y + 4}" text-anchor="end">${val.toFixed(1)}</text>
    `;
  });
  
  // Draw Bars
  const spacing = graphWidth / 3;
  const barWidth = 44;
  
  avgScores.forEach((score, index) => {
    const x = paddingLeft + (index * spacing) + (spacing / 2) - (barWidth / 2);
    const barHeight = graphHeight * (score / 4.0);
    const y = paddingTop + graphHeight - barHeight;
    
    svgString += `
      <rect class="svg-chart-bar" x="${x}" y="${y}" width="${barWidth}" height="${barHeight}" rx="4" ry="4" 
            style="fill: var(--color-primary);" />
      <text class="svg-chart-bar-label" x="${x + barWidth/2}" y="${y - 6}">${score.toFixed(2)}</text>
      <text class="svg-chart-label" x="${x + barWidth/2}" y="${paddingTop + graphHeight + 18}">${tiers[index]}</text>
    `;
  });
  
  svgString += `</svg>`;
  container.innerHTML = svgString;
}

function setupReportsPageOnce() {
  initReportsSelectors();
}

// ==========================================================================
// PAGE WIDGET 6: SETTINGS SWITCHBOARD
// ==========================================================================
function setupSettingsPage() {
  // Navigation Tabs Wire
  document.querySelectorAll(".settings-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const tab = btn.getAttribute("data-tab");
      switchSettingsTab(tab);
    });
  });
  
  // Submit profile settings
  document.getElementById("profile-settings-form").addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Profile settings saved successfully.");
    logActivity("user-plus", "#E8F5E9", "Profile updated", "Administrator profile parameters modified.");
  });
  
  // Submit platform settings
  document.getElementById("platform-settings-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const platName = document.getElementById("platform-name").value.trim();
    const tagline = document.getElementById("platform-tagline").value.trim();
    
    // Mutate brand details globally
    document.querySelector(".brand-name").textContent = platName;
    document.querySelector(".brand-tagline").textContent = tagline;
    
    alert("Platform parameters saved successfully.");
  });
  
  // Password change security form
  document.getElementById("security-password-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const curr = document.getElementById("current-password").value;
    const nPass = document.getElementById("new-password").value;
    const conf = document.getElementById("confirm-password").value;
    
    if (nPass !== conf) {
      alert("Passwords do not match!");
      return;
    }
    alert("Password updated successfully.");
    e.target.reset();
  });
  
  // Accent color swatches clicks
  document.querySelectorAll("#appearance-accent-control .swatch").forEach(sw => {
    sw.addEventListener("click", () => {
      document.querySelectorAll("#appearance-accent-control .swatch").forEach(s => s.classList.remove("active"));
      sw.classList.add("active");
      state.accentColor = sw.getAttribute("data-color");
      saveStateToStorage();
      applyPlatformConfigurations();
    });
  });
  
  // Theme Mode segmented controls clicks
  document.querySelectorAll("#appearance-theme-control .segmented-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#appearance-theme-control .segmented-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      const themeVal = btn.getAttribute("data-value");
      state.theme = themeVal;
      saveStateToStorage();
      applyPlatformConfigurations();
    });
  });
  
  // Density segmented controls clicks
  document.querySelectorAll("#appearance-density-control .segmented-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#appearance-density-control .segmented-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      const densVal = btn.getAttribute("data-value");
      state.density = densVal;
      saveStateToStorage();
      applyPlatformConfigurations();
    });
  });
  
  // Avatar image large photo upload simulate
  const avatarInput = document.getElementById("settings-avatar-input");
  avatarInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        document.getElementById("profile-avatar-large").src = event.target.result;
        document.querySelector(".profile-avatar").src = event.target.result;
      };
      reader.readAsDataURL(file);
    }
  });
}

function switchSettingsTab(tabId) {
  document.querySelectorAll(".settings-tab-btn").forEach(btn => {
    if (btn.getAttribute("data-tab") === tabId) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
  
  document.querySelectorAll(".settings-pane").forEach(pane => {
    if (pane.id === `settings-pane-${tabId}`) {
      pane.classList.add("active");
    } else {
      pane.classList.remove("active");
    }
  });
}

function renderSettingsState() {
  // Render active device sessions
  const container = document.getElementById("security-sessions-list");
  container.innerHTML = "";
  
  state.sessions.forEach(ses => {
    const div = document.createElement("div");
    div.className = "session-item";
    div.innerHTML = `
      <div class="session-info">
        <div class="session-device-icon">
          <i data-lucide="laptop"></i>
        </div>
        <div class="session-details">
          <span class="session-device-name">${escapeHTML(ses.device)} ${ses.isCurrent ? '<span class="session-current-badge">current</span>' : ''}</span>
          <span class="session-meta">${escapeHTML(ses.location)} &middot; ${ses.date}</span>
        </div>
      </div>
      ${!ses.isCurrent ? `<button class="btn btn-outline btn-sm btn-revoke-session" data-id="${ses.id}">Revoke</button>` : ''}
    `;
    
    if (!ses.isCurrent) {
      div.querySelector(".btn-revoke-session").addEventListener("click", () => {
        state.sessions = state.sessions.filter(s => s.id !== ses.id);
        saveStateToStorage();
        renderSettingsState();
      });
    }
    
    container.appendChild(div);
  });
  
  // Set appearance selector values based on state variables
  document.querySelectorAll("#appearance-theme-control .segmented-btn").forEach(btn => {
    if (btn.getAttribute("data-value") === state.theme) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
  
  document.querySelectorAll("#appearance-density-control .segmented-btn").forEach(btn => {
    if (btn.getAttribute("data-value") === state.density) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
  
  document.querySelectorAll("#appearance-accent-control .swatch").forEach(sw => {
    if (sw.getAttribute("data-color").toLowerCase() === state.accentColor.toLowerCase()) {
      sw.classList.add("active");
    } else {
      sw.classList.remove("active");
    }
  });
  
  lucide.createIcons();
}

// ==========================================================================
// SYSTEM LOGGERS & HELPER UTILITIES
// ==========================================================================
function logActivity(icon, iconBg, title, description) {
  const newActivity = {
    id: `ACT00${1 + state.activities.length}`,
    icon,
    iconBg,
    title,
    description,
    timestamp: "Just now",
    timestampRaw: new Date()
  };
  state.activities.unshift(newActivity);
  saveStateToStorage();
}

function addInAppNotification(title, desc) {
  const newN = {
    id: `NTF00${1 + state.notifications.length}`,
    title,
    desc,
    time: "Just now",
    unread: true
  };
  state.notifications.unshift(newN);
  saveStateToStorage();
  updateBellBadgeCount();
}

// Global draw initializations for items that require state loads
function setupDashboardPageOnce() {
  // Handled inside render widgets
}

// Setup calls on page elements that are initial/one-time bindings
setupTrackingPageOnce();
setupReportsPageOnce();

// CSV download trigger helper from arrays of items
function triggerCSVExport(arrayData, fileName) {
  if (arrayData.length === 0) {
    alert("No records to export.");
    return;
  }
  
  // Build header keys from keys of first object element
  const headers = Object.keys(arrayData[0]);
  let csvContent = headers.join(",") + "\n";
  
  arrayData.forEach(row => {
    const rowStr = headers.map(header => {
      let val = row[header];
      if (val === null || val === undefined) return "";
      if (typeof val === "object") return `"${JSON.stringify(val).replace(/"/g, '""')}"`;
      return `"${String(val).replace(/"/g, '""')}"`;
    }).join(",");
    csvContent += rowStr + "\n";
  });
  
  triggerCSVExportRaw(csvContent, fileName);
}

function triggerCSVExportRaw(csvContent, fileName) {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", fileName);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Escapes dynamic text inputs to prevent scripting injection vulnerability
function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}
