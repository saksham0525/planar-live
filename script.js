/* ========================================================================
   UNIT IV: CONSTANTS, GLOBAL VARIABLES & INITIAL DEMONSTRATION DATA
   ======================================================================== */
const STORAGE_USERS = "planora_users_v1";
const STORAGE_EVENTS = "planora_events_v1";
const STORAGE_CATEGORIES = "planora_categories_v1";
const STORAGE_SESSION = "planora_session_v1";
const STORAGE_CONTACT = "planora_contact_v1";

const DEFAULT_CATEGORIES = [
  "Music and Concerts",
  "College Events",
  "Workshops",
  "Sports",
  "Food Festivals",
  "Art and Exhibitions",
  "Cultural Events",
  "Community Gatherings"
];

let appState = {
  currentRoute: "home",
  currentUser: null,
  calendarDate: new Date(),
  selectedDateStr: "",
  heroCalDate: new Date(),
  heroSelectedDateStr: "",
  calendarMode: "month",
  myEventsTab: "created",
  adminTab: "events",
  loginRoleMode: "user",
  selectedEventId: null
};

function formatDateISO(dateObj) {
  let year = dateObj.getFullYear();
  let month = String(dateObj.getMonth() + 1);
  if (month.length < 2) {
    month = "0" + month;
  }
  let day = String(dateObj.getDate());
  if (day.length < 2) {
    day = "0" + day;
  }
  return year + "-" + month + "-" + day;
}

function getRelativeDateStr(offsetDays) {
  let base = new Date();
  base.setDate(base.getDate() + offsetDays);
  return formatDateISO(base);
}

appState.selectedDateStr = formatDateISO(new Date());
appState.heroSelectedDateStr = formatDateISO(new Date());

function buildInitialUsers() {
  return [
    {
      id: "user_demo_aanya",
      name: "Aanya Sharma",
      email: "aanya@example.com",
      password: "Planora123",
      phone: "9876543210",
      city: "Chandigarh",
      address: "Sector 17, Chandigarh",
      role: "user",
      registeredEvents: ["ev_1", "ev_4"]
    },
    {
      id: "user_admin_1",
      name: "Planora Administrator",
      email: "admin@planora.com",
      password: "Admin123",
      phone: "9800000001",
      city: "Chandigarh",
      address: "Planora Editorial Office",
      role: "admin",
      registeredEvents: []
    }
  ];
}

function buildInitialEvents() {
  return [
    {
      id: "ev_1",
      title: "Autumn Acoustic Courtyard Evening",
      category: "Music and Concerts",
      description: "An intimate unplugged evening featuring local indie singer-songwriters under warm string lights, accompanied by artisanal herbal teas and acoustic sets.",
      date: getRelativeDateStr(2),
      startTime: "18:30",
      endTime: "21:30",
      venue: "The Terracotta Courtyard",
      location: "Sector 17, Chandigarh",
      entryType: "Free",
      price: "Free",
      image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=900&q=80",
      organiser: "Rhythm Collective",
      createdBy: "user_admin_1",
      approvalStatus: "Approved",
      featured: true
    },
    {
      id: "ev_2",
      title: "Binarybluds Inter-College Hackathon & Tech Expo",
      category: "College Events",
      description: "A student innovation showcase featuring web design sprints, UI/UX critiques, live coding demos, and mentorship sessions for undergraduate builders.",
      date: getRelativeDateStr(4),
      startTime: "09:30",
      endTime: "18:00",
      venue: "Main Auditorium, PEC Campus",
      location: "Sector 12, Chandigarh",
      entryType: "Free",
      price: "Free",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80",
      organiser: "Team Binarybluds",
      createdBy: "user_demo_aanya",
      approvalStatus: "Approved",
      featured: true
    },
    {
      id: "ev_3",
      title: "Wheel-Thrown Pottery & Terracotta Studio",
      category: "Workshops",
      description: "Learn the fundamentals of centering clay, shaping bowls, and glazing terracotta tableware in a beginner-friendly 3-hour guided studio session.",
      date: getRelativeDateStr(6),
      startTime: "11:00",
      endTime: "14:00",
      venue: "Earth & Kiln Art Space",
      location: "Sector 8, Chandigarh",
      entryType: "Paid",
      price: "Rs. 650",
      image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=900&q=80",
      organiser: "Meera Kapoor Ceramics",
      createdBy: "user_admin_1",
      approvalStatus: "Approved",
      featured: true
    },
    {
      id: "ev_4",
      title: "Sukhna Sunrise 5K Community Run",
      category: "Sports",
      description: "A refreshing morning lakeside run open to walkers, joggers, and seasoned runners. Includes guided warm-up stretches and healthy fruit bowls at the finish.",
      date: getRelativeDateStr(10),
      startTime: "06:30",
      endTime: "09:00",
      venue: "Sukhna Lake Promenade",
      location: "Sector 1, Chandigarh",
      entryType: "Free",
      price: "Free",
      image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=900&q=80",
      organiser: "Tricity Striders Club",
      createdBy: "user_admin_1",
      approvalStatus: "Approved",
      featured: false
    },
    {
      id: "ev_5",
      title: "Winter Harvest Artisanal Food Festival",
      category: "Food Festivals",
      description: "Celebrate regional winter flavors with 30+ independent bakers, farm-to-table kitchens, sourdough pop-ups, and live culinary demonstrations.",
      date: getRelativeDateStr(18),
      startTime: "12:00",
      endTime: "21:00",
      venue: "Leisure Valley Grounds",
      location: "Sector 10, Chandigarh",
      entryType: "Paid",
      price: "Rs. 150",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80",
      organiser: "Northern Table Guild",
      createdBy: "user_admin_1",
      approvalStatus: "Approved",
      featured: true
    },
    {
      id: "ev_6",
      title: "Botanical Watercolour & Printmaking Exhibition",
      category: "Art and Exhibitions",
      description: "A curated gallery walk showcasing botanical illustrations, linocut prints, and handmade paper journals created by 18 regional visual artists.",
      date: getRelativeDateStr(26),
      startTime: "10:30",
      endTime: "18:30",
      venue: "Government Museum Gallery Wing",
      location: "Sector 10C, Chandigarh",
      entryType: "Free",
      price: "Free",
      image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80",
      organiser: "Canvas & Clay Collective",
      createdBy: "user_admin_1",
      approvalStatus: "Approved",
      featured: false
    },
    {
      id: "ev_7",
      title: "Heritage Folk & Classical Dance Soiree",
      category: "Cultural Events",
      description: "An evening celebrating classical storytelling, folk percussion, and traditional choreography performed by university cultural troupes.",
      date: getRelativeDateStr(35),
      startTime: "18:00",
      endTime: "21:00",
      venue: "Tagore Theatre",
      location: "Sector 18, Chandigarh",
      entryType: "Paid",
      price: "Rs. 200",
      image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80",
      organiser: "Sanskriti Performing Arts",
      createdBy: "user_admin_1",
      approvalStatus: "Approved",
      featured: false
    },
    {
      id: "ev_8",
      title: "Sunday Book Swap & Neighborhood Tea Circle",
      category: "Community Gatherings",
      description: "Bring a pre-loved paperback, swap stories over spiced chai, and connect with fellow readers in a relaxed garden setting.",
      date: getRelativeDateStr(44),
      startTime: "15:30",
      endTime: "18:00",
      venue: "Zakir Rose Garden Lawns",
      location: "Sector 16, Chandigarh",
      entryType: "Free",
      price: "Free",
      image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80",
      organiser: "Readers of Planora",
      createdBy: "user_demo_aanya",
      approvalStatus: "Approved",
      featured: false
    },
    {
      id: "ev_9",
      title: "New Year Symphony & Jazz Under the Stars",
      category: "Music and Concerts",
      description: "Ring in the new season with a 12-piece brass and string ensemble performing timeless jazz standards and contemporary orchestral pieces.",
      date: getRelativeDateStr(52),
      startTime: "19:00",
      endTime: "22:30",
      venue: "Open Air Plaza",
      location: "Mohali, Punjab",
      entryType: "Paid",
      price: "Rs. 500",
      image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80",
      organiser: "Symphony North",
      createdBy: "user_admin_1",
      approvalStatus: "Approved",
      featured: true
    },
    {
      id: "ev_10",
      title: "Zero-Waste Urban Gardening Workshop",
      category: "Workshops",
      description: "Practical balcony composting, herb propagation, and organic soil care taught by urban horticulturists. Every participant takes home a sapling.",
      date: getRelativeDateStr(64),
      startTime: "10:00",
      endTime: "13:00",
      venue: "Botanical Conservatory",
      location: "Panchkula, Haryana",
      entryType: "Paid",
      price: "Rs. 300",
      image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=900&q=80",
      organiser: "Green Roots Initiative",
      createdBy: "user_admin_1",
      approvalStatus: "Approved",
      featured: false
    },
    {
      id: "ev_11",
      title: "Spring Campus Design & Photography Conclave",
      category: "College Events",
      description: "Keynote talks, portfolio reviews, and street photography walks organized by student design societies across the region.",
      date: getRelativeDateStr(78),
      startTime: "10:00",
      endTime: "17:00",
      venue: "Student Centre Auditorium",
      location: "Sector 14, Chandigarh",
      entryType: "Free",
      price: "Free",
      image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=80",
      organiser: "Visual Arts Society",
      createdBy: "user_admin_1",
      approvalStatus: "Approved",
      featured: false
    },
    {
      id: "ev_12",
      title: "Twilight Open-Air Cinema & Street Food Night",
      category: "Community Gatherings",
      description: "Classic indie cinema screening on a lawn projector paired with local wood-fired snacks and warm blankets.",
      date: getRelativeDateStr(86),
      startTime: "18:30",
      endTime: "21:30",
      venue: "Central Park Meadow",
      location: "Mohali, Punjab",
      entryType: "Paid",
      price: "Rs. 250",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80",
      organiser: "Reel Local Club",
      createdBy: "user_admin_1",
      approvalStatus: "Approved",
      featured: false
    },
    {
      id: "ev_past_1",
      title: "Early November Origami & Paper Craft Jam",
      category: "Workshops",
      description: "A completed afternoon workshop exploring modular origami lanterns and Japanese bookbinding techniques.",
      date: getRelativeDateStr(-8),
      startTime: "14:00",
      endTime: "17:00",
      venue: "The Reading Room",
      location: "Sector 9, Chandigarh",
      entryType: "Free",
      price: "Free",
      image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=900&q=80",
      organiser: "Paper & Fold Studio",
      createdBy: "user_admin_1",
      approvalStatus: "Approved",
      featured: false
    },
    {
      id: "ev_pending_1",
      title: "Neighborhood Vinyl Listening & Coffee Club",
      category: "Music and Concerts",
      description: "A community-submitted vinyl listening session awaiting admin approval before appearing on the public calendar.",
      date: getRelativeDateStr(14),
      startTime: "17:00",
      endTime: "19:30",
      venue: "Roastery Corner",
      location: "Sector 7, Chandigarh",
      entryType: "Free",
      price: "Free",
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=900&q=80",
      organiser: "Aanya Sharma",
      createdBy: "user_demo_aanya",
      approvalStatus: "Pending Approval",
      featured: false
    }
  ];
}

/* ========================================================================
   LOCALSTORAGE HELPERS & DATA INITIALIZATION
   ======================================================================== */
function initStorage() {
  if (!localStorage.getItem(STORAGE_USERS)) {
    localStorage.setItem(STORAGE_USERS, JSON.stringify(buildInitialUsers()));
  }
  if (!localStorage.getItem(STORAGE_EVENTS)) {
    localStorage.setItem(STORAGE_EVENTS, JSON.stringify(buildInitialEvents()));
  }
  if (!localStorage.getItem(STORAGE_CATEGORIES)) {
    localStorage.setItem(STORAGE_CATEGORIES, JSON.stringify(DEFAULT_CATEGORIES));
  }

  let sessionRaw = localStorage.getItem(STORAGE_SESSION);
  if (sessionRaw) {
    let sessionData = JSON.parse(sessionRaw);
    let users = getUsers();
    for (let i = 0; i < users.length; i++) {
      if (users[i].id === sessionData.id) {
        appState.currentUser = users[i];
        break;
      }
    }
  }
}

function getUsers() {
  let raw = localStorage.getItem(STORAGE_USERS);
  return raw ? JSON.parse(raw) : [];
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_USERS, JSON.stringify(users));
  if (appState.currentUser) {
    for (let i = 0; i < users.length; i++) {
      if (users[i].id === appState.currentUser.id) {
        appState.currentUser = users[i];
        break;
      }
    }
  }
}

function getEvents() {
  let raw = localStorage.getItem(STORAGE_EVENTS);
  return raw ? JSON.parse(raw) : [];
}

function saveEvents(events) {
  localStorage.setItem(STORAGE_EVENTS, JSON.stringify(events));
}

function getCategories() {
  let raw = localStorage.getItem(STORAGE_CATEGORIES);
  return raw ? JSON.parse(raw) : DEFAULT_CATEGORIES;
}

function saveCategories(cats) {
  localStorage.setItem(STORAGE_CATEGORIES, JSON.stringify(cats));
}

function getPublicApprovedEvents() {
  let all = getEvents();
  let approved = [];
  for (let i = 0; i < all.length; i++) {
    if (all[i].approvalStatus === "Approved") {
      approved.push(all[i]);
    }
  }
  return approved;
}

function getComputedEventStatus(ev) {
  if (ev.approvalStatus === "Pending Approval" || ev.approvalStatus === "Rejected") {
    return ev.approvalStatus;
  }
  let todayStr = formatDateISO(new Date());
  if (ev.date < todayStr) {
    return "Completed";
  }
  return "Upcoming";
}

function formatReadableDate(isoStr) {
  if (!isoStr) {
    return "";
  }
  let parts = isoStr.split("-");
  let dt = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  return dt.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

function getCategoryClass(category) {
  let lower = category.toLowerCase();
  if (lower.indexOf("music") !== -1) return "cat-music";
  if (lower.indexOf("college") !== -1) return "cat-college";
  if (lower.indexOf("workshop") !== -1) return "cat-workshops";
  if (lower.indexOf("sport") !== -1) return "cat-sports";
  if (lower.indexOf("food") !== -1) return "cat-food";
  if (lower.indexOf("art") !== -1) return "cat-art";
  if (lower.indexOf("cultural") !== -1) return "cat-cultural";
  return "cat-community";
}

function handleImgError(imgEl, titleText) {
  let box = document.createElement("div");
  box.className = "img-fallback-placeholder";
  box.innerHTML = "<span style='font-size:1.5rem;margin-bottom:6px;'>&#128197;</span><span>" + titleText + "</span>";
  if (imgEl.parentNode) {
    imgEl.parentNode.replaceChild(box, imgEl);
  }
}

function showToast(message, isError) {
  let container = document.getElementById("toastContainer");
  let toast = document.createElement("div");
  toast.className = isError ? "toast error" : "toast";
  toast.innerHTML = "<span>" + message + "</span>";
  container.appendChild(toast);

  setTimeout(function() {
    if (toast.parentNode) {
      toast.parentNode.removeChild(toast);
    }
  }, 3200);
}

/* ========================================================================
   NAVIGATION & HEADER STATE MANAGEMENT
   ======================================================================== */
function toggleMobileMenu(forceState) {
  let drawer = document.getElementById("mobileDrawer");
  if (typeof forceState === "boolean") {
    if (forceState) {
      drawer.classList.add("open");
    } else {
      drawer.classList.remove("open");
    }
  } else {
    drawer.classList.toggle("open");
  }
}

function updateHeaderState() {
  let user = appState.currentUser;
  let guestActions = document.getElementById("guestHeaderActions");
  let userActions = document.getElementById("userHeaderActions");
  let mobAuth = document.getElementById("mobileAuthActions");

  let navMyEvents = document.getElementById("navMyEventsLi");
  let navAddEvent = document.getElementById("navAddEventLi");
  let navAdmin = document.getElementById("navAdminLi");

  let mobMyEvents = document.getElementById("mobMyEventsLi");
  let mobAddEvent = document.getElementById("mobAddEventLi");
  let mobProfile = document.getElementById("mobProfileLi");
  let mobAdmin = document.getElementById("mobAdminLi");

  if (user) {
    guestActions.classList.add("hidden");
    userActions.classList.remove("hidden");
    document.getElementById("headerUserName").textContent = user.name.split(" ")[0];
    document.getElementById("headerUserInitial").textContent = user.name.charAt(0).toUpperCase();

    navMyEvents.classList.remove("hidden");
    navAddEvent.classList.remove("hidden");
    mobMyEvents.classList.remove("hidden");
    mobAddEvent.classList.remove("hidden");
    mobProfile.classList.remove("hidden");

    if (user.role === "admin") {
      navAdmin.classList.remove("hidden");
      mobAdmin.classList.remove("hidden");
    } else {
      navAdmin.classList.add("hidden");
      mobAdmin.classList.add("hidden");
    }

    mobAuth.innerHTML = "<button type='button' class='btn btn-secondary btn-sm' onclick='handleLogout(); toggleMobileMenu(false)'>Logout (" + user.name.split(" ")[0] + ")</button>";
  } else {
    guestActions.classList.remove("hidden");
    userActions.classList.add("hidden");

    navMyEvents.classList.add("hidden");
    navAddEvent.classList.add("hidden");
    navAdmin.classList.add("hidden");
    mobMyEvents.classList.add("hidden");
    mobAddEvent.classList.add("hidden");
    mobProfile.classList.add("hidden");
    mobAdmin.classList.add("hidden");

    mobAuth.innerHTML = "<button type='button' class='btn btn-secondary btn-sm' onclick=\"navigateTo('login'); toggleMobileMenu(false)\">Login</button>" +
      "<button type='button' class='btn btn-primary btn-sm' onclick=\"navigateTo('register'); toggleMobileMenu(false)\">Register</button>";
  }
}

function navigateTo(route, paramId) {
  let protectedRoutes = ["add-event", "my-events", "profile"];
  if (protectedRoutes.indexOf(route) !== -1 && !appState.currentUser) {
    showToast("Please sign in to access that page.", true);
    route = "login";
  }
  if (route === "admin" && (!appState.currentUser || appState.currentUser.role !== "admin")) {
    showToast("Administrator credentials required.", true);
    route = "login";
  }

  appState.currentRoute = route;
  if (paramId) {
    appState.selectedEventId = paramId;
  }

  let views = document.querySelectorAll(".app-view");
  for (let i = 0; i < views.length; i++) {
    views[i].classList.add("hidden");
  }

  let targetViewId = "view-" + route;
  if (route === "home") {
    targetViewId = appState.currentUser ? "view-dashboard" : "view-landing";
  }

  let targetEl = document.getElementById(targetViewId);
  if (targetEl) {
    targetEl.classList.remove("hidden");
  }

  let navBtns = document.querySelectorAll(".nav-link");
  for (let j = 0; j < navBtns.length; j++) {
    if (navBtns[j].getAttribute("data-route") === route) {
      navBtns[j].classList.add("active");
    } else {
      navBtns[j].classList.remove("active");
    }
  }

  updateHeaderState();
  renderCurrentRoute(paramId);
  window.scrollTo(0, 0);
}

function renderCurrentRoute(paramId) {
  let r = appState.currentRoute;
  if (r === "home") {
    if (appState.currentUser) {
      renderUserDashboard();
    } else {
      renderLandingPage();
    }
  } else if (r === "calendar") {
    populateCategoryDropdowns();
    renderCalendar();
  } else if (r === "explore") {
    populateCategoryDropdowns();
    populateLocationFilter();
    applyExploreFilters();
  } else if (r === "details") {
    renderEventDetails(paramId || appState.selectedEventId);
  } else if (r === "login") {
    switchLoginRole(appState.loginRoleMode);
  } else if (r === "add-event") {
    prepareEventForm(paramId);
  } else if (r === "my-events") {
    renderMyEvents();
  } else if (r === "profile") {
    loadProfileForm();
  } else if (r === "admin") {
    renderAdminDashboard();
  }
}

/* ========================================================================
   EVENT CARD BUILDER
   ======================================================================== */
function createEventCardHTML(ev) {
  let status = getComputedEventStatus(ev);
  let statusClass = "badge-approved";
  if (status === "Completed") {
    statusClass = "badge-completed";
  } else if (status === "Pending Approval") {
    statusClass = "badge-pending";
  }

  let entryBadgeClass = ev.entryType === "Free" ? "badge-beige" : "badge-terracotta";
  let entryText = ev.entryType === "Free" ? "Free Entry" : ev.price;
  let safeTitle = ev.title.replace(/'/g, "");

  let html = "<article class='event-card'>";
  html += "<div class='event-card-media'>";
  html += "<img src='" + ev.image + "' alt='" + safeTitle + "' onerror=\"handleImgError(this, '" + safeTitle + "')\" />";
  html += "<div class='card-badges-top'>";
  html += "<span class='badge " + statusClass + "'>" + status + "</span>";
  html += "</div></div>";

  html += "<div class='event-card-body'>";
  html += "<div class='event-meta-row'>";
  html += "<span class='badge badge-sage'>" + ev.category + "</span>";
  html += "<span class='badge " + entryBadgeClass + "'>" + entryText + "</span>";
  html += "</div>";
  html += "<div class='event-date-tag'>" + formatReadableDate(ev.date) + " &bull; " + ev.startTime + "</div>";
  html += "<h3 class='event-card-title' onclick=\"navigateTo('details', '" + ev.id + "')\">" + ev.title + "</h3>";
  html += "<ul class='event-info-list'>";
  html += "<li>&#128205; " + ev.venue + ", " + ev.location + "</li>";
  html += "<li>&#128100; Hosted by " + ev.organiser + "</li>";
  html += "</ul>";
  html += "<div class='event-card-footer'>";
  html += "<button type='button' class='btn btn-primary btn-sm' style='width:100%;' onclick=\"navigateTo('details', '" + ev.id + "')\">View Details</button>";
  html += "</div></div></article>";

  return html;
}

/* ========================================================================
   LANDING PAGE & COMPACT HERO CALENDAR (LEFT SIDE)
   ======================================================================== */
function shiftHeroCalendar(step) {
  let d = new Date(appState.heroCalDate);
  d.setMonth(d.getMonth() + step);
  appState.heroCalDate = d;
  renderHeroMiniCalendar();
}

function resetHeroCalendarToday() {
  let now = new Date();
  appState.heroCalDate = now;
  appState.heroSelectedDateStr = formatDateISO(now);
  renderHeroMiniCalendar();
}

function selectHeroCalendarDate(isoStr) {
  appState.heroSelectedDateStr = isoStr;
  renderHeroMiniCalendar();
}

function renderHeroMiniCalendar() {
  let gridEl = document.getElementById("heroMiniCalGrid");
  let labelEl = document.getElementById("heroCalMonthLabel");
  let footerEl = document.getElementById("heroMiniCalFooter");
  if (!gridEl || !labelEl || !footerEl) {
    return;
  }

  let approved = getPublicApprovedEvents();
  let current = appState.heroCalDate;
  let year = current.getFullYear();
  let month = current.getMonth();
  let todayStr = formatDateISO(new Date());

  labelEl.textContent = current.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  let firstDayIndex = new Date(year, month, 1).getDay();
  let daysInMonth = new Date(year, month + 1, 0).getDate();
  let prevMonthDays = new Date(year, month, 0).getDate();

  let html = "";
  for (let i = firstDayIndex - 1; i >= 0; i--) {
    let dayNum = prevMonthDays - i;
    let iso = formatDateISO(new Date(year, month - 1, dayNum));
    html += buildHeroMiniCell(iso, dayNum, true, todayStr, approved);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    let iso = formatDateISO(new Date(year, month, d));
    html += buildHeroMiniCell(iso, d, false, todayStr, approved);
  }
  let total = firstDayIndex + daysInMonth;
  let rem = total % 7 === 0 ? 0 : 7 - (total % 7);
  for (let nextD = 1; nextD <= rem; nextD++) {
    let iso = formatDateISO(new Date(year, month + 1, nextD));
    html += buildHeroMiniCell(iso, nextD, true, todayStr, approved);
  }
  gridEl.innerHTML = html;

  let dayEvents = [];
  for (let k = 0; k < approved.length; k++) {
    if (approved[k].date === appState.heroSelectedDateStr) {
      dayEvents.push(approved[k]);
    }
  }

  if (dayEvents.length > 0) {
    let firstEv = dayEvents[0];
    let extraText = dayEvents.length > 1 ? " (+" + (dayEvents.length - 1) + ")" : "";
    footerEl.innerHTML = "<span class='hero-mini-event-link' onclick=\"navigateTo('details', '" + firstEv.id + "')\" title='" + firstEv.title + "'>&#9679; " + firstEv.title + extraText + "</span>" +
      "<button type='button' class='hero-mini-btn' onclick=\"selectCalendarDate('" + appState.heroSelectedDateStr + "'); navigateTo('calendar')\">Full View</button>";
  } else {
    footerEl.innerHTML = "<span style='color:var(--muted-grey);'>No events on " + formatReadableDate(appState.heroSelectedDateStr) + "</span>" +
      "<button type='button' class='hero-mini-btn' onclick=\"navigateTo('calendar')\">Full View</button>";
  }
}

function buildHeroMiniCell(iso, dayNum, isOther, todayStr, approvedEvents) {
  let count = 0;
  for (let i = 0; i < approvedEvents.length; i++) {
    if (approvedEvents[i].date === iso) {
      count++;
    }
  }

  let cls = "hero-mini-cell";
  if (isOther) cls += " other-month";
  if (iso === todayStr) cls += " today";
  if (iso === appState.heroSelectedDateStr) cls += " selected";

  let dotsHtml = "";
  if (count > 0) {
    let maxDots = count > 3 ? 3 : count;
    dotsHtml += "<div class='hero-mini-dots'>";
    for (let d = 0; d < maxDots; d++) {
      dotsHtml += "<span class='hero-mini-dot'></span>";
    }
    dotsHtml += "</div>";
  }

  return "<div class='" + cls + "' onclick=\"selectHeroCalendarDate('" + iso + "')\">" +
    "<span>" + dayNum + "</span>" + dotsHtml + "</div>";
}

function renderLandingPage() {
  renderHeroMiniCalendar();
  let approved = getPublicApprovedEvents();
  let upcoming = [];
  for (let i = 0; i < approved.length; i++) {
    if (getComputedEventStatus(approved[i]) === "Upcoming") {
      upcoming.push(approved[i]);
    }
  }

  let html = "";
  let limit = upcoming.length < 3 ? upcoming.length : 3;
  for (let j = 0; j < limit; j++) {
    html += createEventCardHTML(upcoming[j]);
  }
  document.getElementById("landingFeaturedGrid").innerHTML = html;
}

/* ========================================================================
   USER DASHBOARD
   ======================================================================== */
function renderUserDashboard() {
  let user = appState.currentUser;
  if (!user) {
    return;
  }

  document.getElementById("dashWelcomeHeading").textContent = "Welcome back, " + user.name;
  document.getElementById("dashWelcomeSub").textContent = "Showing curated local moments in " + (user.city || "your community") + " and beyond.";

  let allEvents = getEvents();
  let approved = getPublicApprovedEvents();
  let approvedUpcoming = [];
  for (let i = 0; i < approved.length; i++) {
    if (getComputedEventStatus(approved[i]) === "Upcoming") {
      approvedUpcoming.push(approved[i]);
    }
  }

  approvedUpcoming.sort(function(a, b) {
    if (a.date < b.date) return -1;
    if (a.date > b.date) return 1;
    return 0;
  });

  let createdCount = 0;
  for (let j = 0; j < allEvents.length; j++) {
    if (allEvents[j].createdBy === user.id) {
      createdCount++;
    }
  }

  let regIds = user.registeredEvents || [];

  document.getElementById("dashStatUpcoming").textContent = approvedUpcoming.length;
  document.getElementById("dashStatCreated").textContent = createdCount;
  document.getElementById("dashStatRegistered").textContent = regIds.length;

  let soonHtml = "";
  let soonLimit = approvedUpcoming.length < 3 ? approvedUpcoming.length : 3;
  for (let k = 0; k < soonLimit; k++) {
    soonHtml += createEventCardHTML(approvedUpcoming[k]);
  }
  document.getElementById("dashThisWeekGrid").innerHTML = soonHtml || "<p style='color:var(--muted-grey);'>No immediate events scheduled.</p>";

  let recentHtml = "";
  let startIdx = approvedUpcoming.length > 3 ? approvedUpcoming.length - 3 : 0;
  for (let m = approvedUpcoming.length - 1; m >= startIdx; m--) {
    recentHtml += createEventCardHTML(approvedUpcoming[m]);
  }
  document.getElementById("dashRecentGrid").innerHTML = recentHtml;
}

function runDashboardQuickSearch() {
  let q = document.getElementById("dashQuickSearch").value.trim();
  navigateTo("explore");
  document.getElementById("exploreSearchInput").value = q;
  applyExploreFilters();
}

/* ========================================================================
   FULL INTERACTIVE EVENT CALENDAR
   ======================================================================== */
function setCalendarMode(mode) {
  appState.calendarMode = mode;
  let tabs = document.querySelectorAll(".view-tab");
  for (let i = 0; i < tabs.length; i++) {
    if (tabs[i].getAttribute("data-calview") === mode) {
      tabs[i].classList.add("active");
    } else {
      tabs[i].classList.remove("active");
    }
  }
  renderCalendar();
}

function shiftCalendar(step) {
  let d = new Date(appState.calendarDate);
  if (appState.calendarMode === "month") {
    d.setMonth(d.getMonth() + step);
  } else if (appState.calendarMode === "week") {
    d.setDate(d.getDate() + step * 7);
  } else {
    d.setDate(d.getDate() + step);
  }
  appState.calendarDate = d;
  appState.selectedDateStr = formatDateISO(d);
  renderCalendar();
}

function jumpToToday() {
  let now = new Date();
  appState.calendarDate = now;
  appState.selectedDateStr = formatDateISO(now);
  renderCalendar();
}

function jumpToSpecificDate(isoStr) {
  if (!isoStr) {
    return;
  }
  let parts = isoStr.split("-");
  let chosen = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  appState.calendarDate = chosen;
  appState.selectedDateStr = isoStr;
  renderCalendar();
}

function selectCalendarDate(isoStr) {
  appState.selectedDateStr = isoStr;
  let parts = isoStr.split("-");
  appState.calendarDate = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  renderCalendar();
}

function renderCalendar() {
  let catFilter = document.getElementById("calCategoryFilter").value;
  let allApproved = getPublicApprovedEvents();
  let approvedEvents = [];

  for (let i = 0; i < allApproved.length; i++) {
    if (catFilter === "ALL" || allApproved[i].category === catFilter) {
      approvedEvents.push(allApproved[i]);
    }
  }

  let current = appState.calendarDate;
  let year = current.getFullYear();
  let month = current.getMonth();
  let todayStr = formatDateISO(new Date());

  document.getElementById("calJumpDateInput").value = appState.selectedDateStr;

  let monthViewEl = document.getElementById("calendarMonthView");
  let listViewEl = document.getElementById("calendarListView");

  if (appState.calendarMode === "month") {
    monthViewEl.classList.remove("hidden");
    listViewEl.classList.add("hidden");

    document.getElementById("calendarHeaderLabel").textContent = current.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric"
    });

    let firstDayIndex = new Date(year, month, 1).getDay();
    let daysInMonth = new Date(year, month + 1, 0).getDate();
    let prevMonthDays = new Date(year, month, 0).getDate();

    let cellsHTML = "";

    for (let i = firstDayIndex - 1; i >= 0; i--) {
      let dayNum = prevMonthDays - i;
      let prevDate = new Date(year, month - 1, dayNum);
      let iso = formatDateISO(prevDate);
      cellsHTML += renderMonthDayCell(iso, dayNum, true, todayStr, approvedEvents);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      let dt = new Date(year, month, d);
      let iso = formatDateISO(dt);
      cellsHTML += renderMonthDayCell(iso, d, false, todayStr, approvedEvents);
    }

    let totalRendered = firstDayIndex + daysInMonth;
    let remainder = totalRendered % 7 === 0 ? 0 : 7 - (totalRendered % 7);
    for (let nextD = 1; nextD <= remainder; nextD++) {
      let nextDate = new Date(year, month + 1, nextD);
      let iso = formatDateISO(nextDate);
      cellsHTML += renderMonthDayCell(iso, nextD, true, todayStr, approvedEvents);
    }

    document.getElementById("calendarDaysGrid").innerHTML = cellsHTML;
  } else if (appState.calendarMode === "week") {
    monthViewEl.classList.add("hidden");
    listViewEl.classList.remove("hidden");

    let startOfWeek = new Date(current);
    startOfWeek.setDate(current.getDate() - current.getDay());
    let endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);

    document.getElementById("calendarHeaderLabel").textContent =
      startOfWeek.toLocaleDateString("en-US", { month: "short", day: "numeric" }) + " - " +
      endOfWeek.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

    let weekHTML = "";
    for (let w = 0; w < 7; w++) {
      let dayObj = new Date(startOfWeek);
      dayObj.setDate(startOfWeek.getDate() + w);
      let iso = formatDateISO(dayObj);

      let dayEvents = [];
      for (let e = 0; e < approvedEvents.length; e++) {
        if (approvedEvents[e].date === iso) {
          dayEvents.push(approvedEvents[e]);
        }
      }

      let borderColor = iso === appState.selectedDateStr ? "var(--primary-terracotta)" : "var(--accent-sage)";
      let pillsStr = "No scheduled events";
      if (dayEvents.length > 0) {
        pillsStr = "";
        for (let p = 0; p < dayEvents.length; p++) {
          pillsStr += "<span class='badge " + getCategoryClass(dayEvents[p].category) + "' style='margin-right:6px;'>" + dayEvents[p].startTime + " &bull; " + dayEvents[p].title + "</span>";
        }
      }

      weekHTML += "<div class='cal-schedule-row' style='cursor:pointer; border-left-color: " + borderColor + "' onclick=\"selectCalendarDate('" + iso + "')\">";
      weekHTML += "<div><strong>" + dayObj.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" }) + "</strong>";
      weekHTML += "<div style='font-size:0.84rem; color:var(--muted-grey); margin-top:4px;'>" + pillsStr + "</div></div>";
      weekHTML += "<span class='badge badge-beige'>" + dayEvents.length + " event(s)</span></div>";
    }
    document.getElementById("calendarScheduleList").innerHTML = weekHTML;
  } else {
    monthViewEl.classList.add("hidden");
    listViewEl.classList.remove("hidden");

    document.getElementById("calendarHeaderLabel").textContent = current.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric"
    });

    let dayEvents = [];
    for (let i = 0; i < approvedEvents.length; i++) {
      if (approvedEvents[i].date === appState.selectedDateStr) {
        dayEvents.push(approvedEvents[i]);
      }
    }

    if (dayEvents.length > 0) {
      let dayHtml = "";
      for (let j = 0; j < dayEvents.length; j++) {
        let ev = dayEvents[j];
        dayHtml += "<div class='cal-schedule-row'><div>";
        dayHtml += "<span class='badge " + getCategoryClass(ev.category) + "' style='margin-bottom:6px;'>" + ev.category + "</span>";
        dayHtml += "<h4 style='font-size:1.1rem;'>" + ev.title + "</h4>";
        dayHtml += "<p style='font-size:0.84rem; color:var(--muted-grey);'>&#128339; " + ev.startTime + " - " + ev.endTime + " &bull; &#128205; " + ev.venue + ", " + ev.location + "</p>";
        dayHtml += "</div><button type='button' class='btn btn-primary btn-sm' onclick=\"navigateTo('details', '" + ev.id + "')\">View Details</button></div>";
      }
      document.getElementById("calendarScheduleList").innerHTML = dayHtml;
    } else {
      document.getElementById("calendarScheduleList").innerHTML = "<div style='padding:28px; text-align:center; background:var(--bg-cream); border-radius:var(--radius-md);'>" +
        "<p style='color:var(--muted-grey);'>No events scheduled for " + formatReadableDate(appState.selectedDateStr) + ".</p></div>";
    }
  }

  renderSelectedDateAgenda(approvedEvents);
}

function renderMonthDayCell(iso, dayNum, isOtherMonth, todayStr, approvedEvents) {
  let dayEvents = [];
  for (let i = 0; i < approvedEvents.length; i++) {
    if (approvedEvents[i].date === iso) {
      dayEvents.push(approvedEvents[i]);
    }
  }

  let isToday = iso === todayStr;
  let isSelected = iso === appState.selectedDateStr;

  let cls = "cal-day-cell";
  if (isOtherMonth) cls += " other-month";
  if (isToday) cls += " today";
  if (isSelected) cls += " selected";

  let pillsHtml = "";
  let maxPills = dayEvents.length > 2 ? 2 : dayEvents.length;
  for (let j = 0; j < maxPills; j++) {
    pillsHtml += "<div class='cal-pill " + getCategoryClass(dayEvents[j].category) + "' title='" + dayEvents[j].title + "'>" + dayEvents[j].title + "</div>";
  }
  if (dayEvents.length > 2) {
    pillsHtml += "<div style='font-size:0.65rem;color:var(--muted-grey);'>+" + (dayEvents.length - 2) + " more</div>";
  }

  let dotHtml = isToday ? "<span class='today-dot' title='Today'></span>" : "";

  return "<div class='" + cls + "' onclick=\"selectCalendarDate('" + iso + "')\">" +
    "<div class='cal-day-num'><span>" + dayNum + "</span>" + dotHtml + "</div>" +
    "<div class='cal-event-pills'>" + pillsHtml + "</div></div>";
}

function renderSelectedDateAgenda(approvedEvents) {
  let iso = appState.selectedDateStr;
  document.getElementById("selectedDateHeading").textContent = formatReadableDate(iso);

  let matching = [];
  for (let i = 0; i < approvedEvents.length; i++) {
    if (approvedEvents[i].date === iso) {
      matching.push(approvedEvents[i]);
    }
  }

  document.getElementById("selectedDateSub").textContent =
    matching.length === 1 ? "1 approved event on this date" : matching.length + " approved events on this date";

  let listEl = document.getElementById("selectedDateEventsList");
  if (matching.length === 0) {
    listEl.innerHTML = "<div style='background:var(--bg-cream); padding:20px; border-radius:var(--radius-md); text-align:center;'>" +
      "<p style='font-size:0.88rem; color:var(--muted-grey); margin-bottom:12px;'>Nothing aligned on this date yet.</p>" +
      "<button type='button' class='btn btn-outline btn-sm' onclick=\"handleCreateEventShortcut('" + iso + "')\">+ Schedule an Event</button></div>";
    return;
  }

  let html = "";
  for (let j = 0; j < matching.length; j++) {
    let ev = matching[j];
    html += "<div style='background:var(--bg-cream); padding:16px; border-radius:var(--radius-md); border-left:3px solid var(--primary-terracotta);'>";
    html += "<div style='display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;'>";
    html += "<span class='badge " + getCategoryClass(ev.category) + "'>" + ev.category + "</span>";
    html += "<span style='font-size:0.78rem; font-weight:600; color:var(--primary-terracotta);'>" + ev.startTime + "</span></div>";
    html += "<h4 style='font-size:1.05rem; margin-bottom:6px;'>" + ev.title + "</h4>";
    html += "<p style='font-size:0.82rem; color:var(--muted-grey); margin-bottom:12px;'>&#128205; " + ev.venue + ", " + ev.location + "</p>";
    html += "<button type='button' class='btn btn-primary btn-sm' onclick=\"navigateTo('details', '" + ev.id + "')\">View Details</button>";
    html += "</div>";
  }
  listEl.innerHTML = html;
}

/* ========================================================================
   EXPLORE EVENTS & FILTERING
   ======================================================================== */
function populateCategoryDropdowns() {
  let categories = getCategories();
  let selectIds = ["exploreCategorySelect", "calCategoryFilter", "evCategory"];

  for (let s = 0; s < selectIds.length; s++) {
    let el = document.getElementById(selectIds[s]);
    if (!el) {
      continue;
    }
    let currentVal = el.value;
    let optionsHtml = selectIds[s] !== "evCategory" ? "<option value='ALL'>All Categories</option>" : "";
    for (let c = 0; c < categories.length; c++) {
      optionsHtml += "<option value='" + categories[c] + "'>" + categories[c] + "</option>";
    }
    el.innerHTML = optionsHtml;
    if (currentVal) {
      el.value = currentVal;
    }
    if (!el.value && el.options.length > 0) {
      el.selectedIndex = 0;
    }
  }
}

function populateLocationFilter() {
  let approved = getPublicApprovedEvents();
  let cities = [];
  for (let i = 0; i < approved.length; i++) {
    let parts = approved[i].location.split(",");
    let city = parts[parts.length - 1].trim();
    if (cities.indexOf(city) === -1) {
      cities.push(city);
    }
  }

  let sel = document.getElementById("exploreLocationSelect");
  let currentVal = sel.value;
  let html = "<option value='ALL'>All Locations</option>";
  for (let j = 0; j < cities.length; j++) {
    html += "<option value='" + cities[j] + "'>" + cities[j] + "</option>";
  }
  sel.innerHTML = html;
  if (currentVal) {
    sel.value = currentVal;
  }
  if (!sel.value) {
    sel.value = "ALL";
  }
}

function applyExploreFilters() {
  let query = document.getElementById("exploreSearchInput").value.trim().toLowerCase();
  let category = document.getElementById("exploreCategorySelect").value;
  let location = document.getElementById("exploreLocationSelect").value;
  let dateVal = document.getElementById("exploreDateInput").value;
  let sortBy = document.getElementById("exploreSortSelect").value;

  let approved = getPublicApprovedEvents();
  let filtered = [];

  for (let i = 0; i < approved.length; i++) {
    let ev = approved[i];
    let matchQuery = !query ||
      ev.title.toLowerCase().indexOf(query) !== -1 ||
      ev.description.toLowerCase().indexOf(query) !== -1 ||
      ev.organiser.toLowerCase().indexOf(query) !== -1 ||
      ev.venue.toLowerCase().indexOf(query) !== -1;

    let matchCat = category === "ALL" || ev.category === category;
    let matchLoc = location === "ALL" || ev.location.toLowerCase().indexOf(location.toLowerCase()) !== -1;
    let matchDate = !dateVal || ev.date === dateVal;

    if (matchQuery && matchCat && matchLoc && matchDate) {
      filtered.push(ev);
    }
  }

  if (sortBy === "date-asc") {
    filtered.sort(function(a, b) {
      if (a.date < b.date) return -1;
      if (a.date > b.date) return 1;
      return 0;
    });
  } else if (sortBy === "date-desc") {
    filtered.sort(function(a, b) {
      if (a.date > b.date) return -1;
      if (a.date < b.date) return 1;
      return 0;
    });
  } else if (sortBy === "alpha-asc") {
    filtered.sort(function(a, b) {
      if (a.title < b.title) return -1;
      if (a.title > b.title) return 1;
      return 0;
    });
  }

  document.getElementById("exploreResultCount").textContent =
    "Showing " + filtered.length + " approved local event" + (filtered.length === 1 ? "" : "s");

  let grid = document.getElementById("exploreEventsGrid");
  let emptyState = document.getElementById("exploreEmptyState");

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
  } else {
    emptyState.classList.add("hidden");
    let cardsHtml = "";
    for (let j = 0; j < filtered.length; j++) {
      cardsHtml += createEventCardHTML(filtered[j]);
    }
    grid.innerHTML = cardsHtml;
  }
}

function resetExploreFilters() {
  document.getElementById("exploreSearchInput").value = "";
  document.getElementById("exploreCategorySelect").value = "ALL";
  document.getElementById("exploreLocationSelect").value = "ALL";
  document.getElementById("exploreDateInput").value = "";
  document.getElementById("exploreSortSelect").value = "date-asc";
  applyExploreFilters();
}

/* ========================================================================
   EVENT DETAILS & DEMONSTRATION REGISTRATION
   ======================================================================== */
function renderEventDetails(eventId) {
  let all = getEvents();
  let ev = null;
  for (let i = 0; i < all.length; i++) {
    if (all[i].id === eventId) {
      ev = all[i];
      break;
    }
  }

  let container = document.getElementById("eventDetailsContainer");
  if (!ev) {
    container.innerHTML = "<div class='form-card'><h3>Event not found</h3><p>This event may have been removed.</p></div>";
    return;
  }

  let status = getComputedEventStatus(ev);
  let isRegistered = false;
  if (appState.currentUser && appState.currentUser.registeredEvents) {
    if (appState.currentUser.registeredEvents.indexOf(ev.id) !== -1) {
      isRegistered = true;
    }
  }

  let safeTitle = ev.title.replace(/'/g, "");
  let statusBadge = status === "Completed" ? "badge-completed" : "badge-approved";
  let entryBadge = ev.entryType === "Free" ? "badge-beige" : "badge-terracotta";
  let entryLabel = ev.entryType === "Free" ? "Free Entry" : ev.price;

  let actionButtonsHtml = "";
  if (isRegistered) {
    actionButtonsHtml = "<div class='form-feedback success' style='margin-bottom:4px;'>&#10003; You are registered for this event! (Demo Pass Confirmed)</div>" +
      "<button type='button' class='btn btn-danger' onclick=\"cancelEventRegistration('" + ev.id + "')\">Cancel Registration</button>";
  } else if (status === "Completed") {
    actionButtonsHtml = "<button type='button' class='btn btn-primary' disabled style='opacity:0.55;cursor:not-allowed;'>Event Completed</button>";
  } else {
    actionButtonsHtml = "<button type='button' class='btn btn-primary' onclick=\"registerForEvent('" + ev.id + "')\">Register / Book Spot</button>";
  }

  let html = "<div class='details-card'>";
  html += "<img src='" + ev.image + "' alt='" + safeTitle + "' class='details-hero-img' onerror=\"handleImgError(this, '" + safeTitle + "')\" />";
  html += "<div class='details-content'><div>";
  html += "<div style='display:flex; flex-wrap:wrap; gap:10px; margin-bottom:14px;'>";
  html += "<span class='badge badge-sage'>" + ev.category + "</span>";
  html += "<span class='badge " + statusBadge + "'>" + status + "</span>";
  html += "<span class='badge " + entryBadge + "'>" + entryLabel + "</span>";
  html += "</div>";
  html += "<h1 style='font-size: 2.2rem; margin-bottom: 16px;'>" + ev.title + "</h1>";
  html += "<p style='font-size: 1rem; color: var(--text-brown); line-height: 1.75; margin-bottom: 24px;'>" + ev.description + "</p>";
  html += "<div style='background: var(--bg-cream); padding: 18px 22px; border-radius: var(--radius-md);'>";
  html += "<h4 style='margin-bottom: 6px;'>About the Organiser</h4>";
  html += "<p style='font-size: 0.9rem; color: var(--muted-grey);'>Organized by <strong>" + ev.organiser + "</strong>. Listed on Planora for community discovery.</p>";
  html += "</div></div>";

  html += "<aside class='details-sidebar-box'>";
  html += "<h3 style='font-size: 1.3rem;'>Event Schedule &amp; Venue</h3>";
  html += "<div style='font-size: 0.9rem;'><strong>&#128197; Date:</strong><br /><span style='color:var(--muted-grey);'>" + formatReadableDate(ev.date) + "</span></div>";
  html += "<div style='font-size: 0.9rem;'><strong>&#128339; Time:</strong><br /><span style='color:var(--muted-grey);'>" + ev.startTime + " - " + ev.endTime + "</span></div>";
  html += "<div style='font-size: 0.9rem;'><strong>&#128205; Venue &amp; Address:</strong><br /><span style='color:var(--muted-grey);'>" + ev.venue + ", " + ev.location + "</span></div>";
  html += "<div style='font-size: 0.9rem;'><strong>&#127903; Entry Fee:</strong><br /><span style='color:var(--muted-grey);'>" + (ev.entryType === "Free" ? "Complimentary (Free)" : ev.price) + "</span></div>";
  html += "<hr style='border:none; border-top:1px solid var(--border-subtle); margin: 4px 0;' />";
  html += actionButtonsHtml;
  html += "</aside></div></div>";

  container.innerHTML = html;
}

function registerForEvent(eventId) {
  if (!appState.currentUser) {
    showToast("Please sign in to register for this event.", true);
    navigateTo("login");
    return;
  }

  let users = getUsers();
  let idx = -1;
  for (let i = 0; i < users.length; i++) {
    if (users[i].id === appState.currentUser.id) {
      idx = i;
      break;
    }
  }
  if (idx === -1) {
    return;
  }

  let regs = users[idx].registeredEvents || [];
  if (regs.indexOf(eventId) !== -1) {
    showToast("You have already registered for this event.", true);
    return;
  }

  regs.push(eventId);
  users[idx].registeredEvents = regs;
  saveUsers(users);
  showToast("Demonstration registration confirmed! Added to My Events.");
  renderEventDetails(eventId);
}

function cancelEventRegistration(eventId) {
  if (!appState.currentUser) {
    return;
  }
  let users = getUsers();
  let idx = -1;
  for (let i = 0; i < users.length; i++) {
    if (users[i].id === appState.currentUser.id) {
      idx = i;
      break;
    }
  }
  if (idx === -1) {
    return;
  }

  let regs = users[idx].registeredEvents || [];
  let updated = [];
  for (let j = 0; j < regs.length; j++) {
    if (regs[j] !== eventId) {
      updated.push(regs[j]);
    }
  }
  users[idx].registeredEvents = updated;
  saveUsers(users);
  showToast("Event registration cancelled.");

  if (appState.currentRoute === "details") {
    renderEventDetails(eventId);
  } else {
    renderCurrentRoute();
  }
}

/* ========================================================================
   LOGIN & REGISTRATION
   ======================================================================== */
function switchLoginRole(role) {
  appState.loginRoleMode = role;
  let userTab = document.getElementById("tabUserLogin");
  let adminTab = document.getElementById("tabAdminLogin");

  if (role === "user") {
    userTab.classList.add("active");
    adminTab.classList.remove("active");
  } else {
    adminTab.classList.add("active");
    userTab.classList.remove("active");
  }

  let demoBox = document.getElementById("loginDemoBox");
  if (role === "admin") {
    demoBox.innerHTML = "<strong>Simulated Admin Role Credentials:</strong><br />Email: <code>admin@planora.com</code> | Password: <code>Admin123</code>";
  } else {
    demoBox.innerHTML = "<strong>College Project Demo Credentials:</strong><br />Name: Aanya Sharma | Email: <code>aanya@example.com</code> | Password: <code>Planora123</code>";
  }

  document.getElementById("loginEmail").value = "";
  document.getElementById("loginPassword").value = "";
  document.getElementById("loginFeedback").classList.add("hidden");
}

function togglePasswordVisibility(inputId, btn) {
  let inp = document.getElementById(inputId);
  if (inp.type === "password") {
    inp.type = "text";
    btn.textContent = "Hide";
  } else {
    inp.type = "password";
    btn.textContent = "Show";
  }
}

function handleLoginSubmit(e) {
  e.preventDefault();
  let email = document.getElementById("loginEmail").value.trim().toLowerCase();
  let password = document.getElementById("loginPassword").value;
  let feedback = document.getElementById("loginFeedback");

  if (!email || !password) {
    feedback.textContent = "Please enter both email address and password.";
    feedback.className = "form-feedback error";
    feedback.classList.remove("hidden");
    return;
  }

  let users = getUsers();
  let matchedUser = null;
  for (let i = 0; i < users.length; i++) {
    if (users[i].email.toLowerCase() === email && users[i].password === password) {
      matchedUser = users[i];
      break;
    }
  }

  if (!matchedUser) {
    feedback.textContent = "Invalid email or password. Please check the credentials shown above.";
    feedback.className = "form-feedback error";
    feedback.classList.remove("hidden");
    return;
  }

  feedback.classList.add("hidden");
  appState.currentUser = matchedUser;
  localStorage.setItem(STORAGE_SESSION, JSON.stringify({ id: matchedUser.id }));
  showToast("Welcome back, " + matchedUser.name + "!");

  if (matchedUser.role === "admin") {
    navigateTo("admin");
  } else {
    navigateTo("home");
  }
}

function handleRegisterSubmit(e) {
  e.preventDefault();
  let name = document.getElementById("regName").value.trim();
  let email = document.getElementById("regEmail").value.trim().toLowerCase();
  let password = document.getElementById("regPassword").value;
  let confirmPass = document.getElementById("regConfirmPassword").value;
  let phone = document.getElementById("regPhone").value.trim();
  let city = document.getElementById("regCity").value.trim();
  let address = document.getElementById("regAddress").value.trim();
  let termsChecked = document.getElementById("regTerms").checked;
  let feedback = document.getElementById("registerFeedback");

  if (!name || !email || !password || !confirmPass || !phone || !city) {
    feedback.textContent = "Please complete all required fields marked with *.";
    feedback.className = "form-feedback error";
    feedback.classList.remove("hidden");
    return;
  }
  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    feedback.textContent = "Please enter a valid email address.";
    feedback.className = "form-feedback error";
    feedback.classList.remove("hidden");
    return;
  }
  if (password.length < 6) {
    feedback.textContent = "Password must be at least 6 characters long.";
    feedback.className = "form-feedback error";
    feedback.classList.remove("hidden");
    return;
  }
  if (password !== confirmPass) {
    feedback.textContent = "Password and Confirm Password do not match.";
    feedback.className = "form-feedback error";
    feedback.classList.remove("hidden");
    return;
  }
  if (phone.length !== 10 || isNaN(Number(phone))) {
    feedback.textContent = "Please enter a valid 10-digit phone number.";
    feedback.className = "form-feedback error";
    feedback.classList.remove("hidden");
    return;
  }
  if (!termsChecked) {
    feedback.textContent = "Please accept the demonstration guidelines checkbox.";
    feedback.className = "form-feedback error";
    feedback.classList.remove("hidden");
    return;
  }

  let users = getUsers();
  for (let i = 0; i < users.length; i++) {
    if (users[i].email.toLowerCase() === email) {
      feedback.textContent = "An account with this email already exists. Please sign in instead.";
      feedback.className = "form-feedback error";
      feedback.classList.remove("hidden");
      return;
    }
  }

  let newUser = {
    id: "user_" + Date.now(),
    name: name,
    email: email,
    password: password,
    phone: phone,
    city: city,
    address: address,
    role: "user",
    registeredEvents: []
  };

  users.push(newUser);
  saveUsers(users);
  appState.currentUser = newUser;
  localStorage.setItem(STORAGE_SESSION, JSON.stringify({ id: newUser.id }));

  feedback.classList.add("hidden");
  showToast("Account created! Welcome to Planora, " + newUser.name + ".");
  navigateTo("home");
}

function handleLogout() {
  appState.currentUser = null;
  localStorage.removeItem(STORAGE_SESSION);
  showToast("You have been signed out.");
  navigateTo("home");
}

/* ========================================================================
   ADD, EDIT & DELETE EVENTS
   ======================================================================== */
function handleCreateEventShortcut(prefillDate) {
  if (!appState.currentUser) {
    showToast("Please sign in to submit a local event.", true);
    navigateTo("login");
    return;
  }
  navigateTo("add-event");
  if (prefillDate) {
    document.getElementById("evDate").value = prefillDate;
  }
}

function toggleEntryAmountField() {
  let type = document.getElementById("evEntryType").value;
  let priceInp = document.getElementById("evPrice");
  if (type === "Paid") {
    priceInp.disabled = false;
    if (!priceInp.value) {
      priceInp.value = "Rs. 250";
    }
  } else {
    priceInp.disabled = true;
    priceInp.value = "";
  }
}

function prepareEventForm(editEventId) {
  populateCategoryDropdowns();
  let feedback = document.getElementById("eventFormFeedback");
  feedback.classList.add("hidden");

  if (editEventId) {
    let all = getEvents();
    let ev = null;
    for (let i = 0; i < all.length; i++) {
      if (all[i].id === editEventId) {
        ev = all[i];
        break;
      }
    }
    if (ev) {
      document.getElementById("eventFormPageTitle").textContent = "Edit Event Details";
      document.getElementById("eventFormSubmitBtn").textContent = "Save Event Changes";
      document.getElementById("editEventId").value = ev.id;
      document.getElementById("evTitle").value = ev.title;
      document.getElementById("evCategory").value = ev.category;
      document.getElementById("evDescription").value = ev.description;
      document.getElementById("evDate").value = ev.date;
      document.getElementById("evStartTime").value = ev.startTime;
      document.getElementById("evEndTime").value = ev.endTime;
      document.getElementById("evVenue").value = ev.venue;
      document.getElementById("evLocation").value = ev.location;
      document.getElementById("evEntryType").value = ev.entryType;
      toggleEntryAmountField();
      if (ev.entryType === "Paid") {
        document.getElementById("evPrice").value = ev.price;
      }
      document.getElementById("evOrganiser").value = ev.organiser;
      document.getElementById("evImage").value = ev.image;
      return;
    }
  }

  resetEventSubmissionForm();
  if (appState.currentUser) {
    document.getElementById("evOrganiser").value = appState.currentUser.name;
  }
}

function resetEventSubmissionForm() {
  document.getElementById("eventFormPageTitle").textContent = "Submit a Local Event";
  document.getElementById("eventFormSubmitBtn").textContent = "Submit Event";
  document.getElementById("editEventId").value = "";
  document.getElementById("eventSubmissionForm").reset();
  document.getElementById("evDate").value = getRelativeDateStr(5);
  toggleEntryAmountField();
}

function handleEventFormSubmit(e) {
  e.preventDefault();
  if (!appState.currentUser) {
    return;
  }

  let editId = document.getElementById("editEventId").value;
  let title = document.getElementById("evTitle").value.trim();
  let category = document.getElementById("evCategory").value;
  let description = document.getElementById("evDescription").value.trim();
  let date = document.getElementById("evDate").value;
  let startTime = document.getElementById("evStartTime").value;
  let endTime = document.getElementById("evEndTime").value;
  let venue = document.getElementById("evVenue").value.trim();
  let location = document.getElementById("evLocation").value.trim();
  let entryType = document.getElementById("evEntryType").value;
  let price = entryType === "Paid" ? (document.getElementById("evPrice").value.trim() || "Rs. 200") : "Free";
  let organiser = document.getElementById("evOrganiser").value.trim();
  let image = document.getElementById("evImage").value.trim() ||
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80";

  let feedback = document.getElementById("eventFormFeedback");
  if (!title || !category || !description || !date || !startTime || !endTime || !venue || !location || !organiser) {
    feedback.textContent = "Please fill in all required event fields.";
    feedback.className = "form-feedback error";
    feedback.classList.remove("hidden");
    return;
  }

  let events = getEvents();
  let isAdmin = appState.currentUser.role === "admin";
  let statusToSet = isAdmin ? "Approved" : "Pending Approval";

  if (editId) {
    for (let i = 0; i < events.length; i++) {
      if (events[i].id === editId) {
        events[i].title = title;
        events[i].category = category;
        events[i].description = description;
        events[i].date = date;
        events[i].startTime = startTime;
        events[i].endTime = endTime;
        events[i].venue = venue;
        events[i].location = location;
        events[i].entryType = entryType;
        events[i].price = price;
        events[i].organiser = organiser;
        events[i].image = image;
        events[i].approvalStatus = statusToSet;
        break;
      }
    }
    saveEvents(events);
    showToast(isAdmin ? "Event updated and published!" : "Event updated and sent for approval.");
  } else {
    let newEvent = {
      id: "ev_" + Date.now(),
      title: title,
      category: category,
      description: description,
      date: date,
      startTime: startTime,
      endTime: endTime,
      venue: venue,
      location: location,
      entryType: entryType,
      price: price,
      image: image,
      organiser: organiser,
      createdBy: appState.currentUser.id,
      approvalStatus: statusToSet,
      featured: isAdmin
    };
    events.unshift(newEvent);
    saveEvents(events);
    showToast(isAdmin ? "Event published directly to the public calendar!" : "Event submitted! Status: Pending Approval.");
  }

  navigateTo(isAdmin ? "admin" : "my-events");
}

function deleteEventById(eventId) {
  let events = getEvents();
  let remaining = [];
  for (let i = 0; i < events.length; i++) {
    if (events[i].id !== eventId) {
      remaining.push(events[i]);
    }
  }
  saveEvents(remaining);
  showToast("Event deleted.");
  renderCurrentRoute();
}

/* ========================================================================
   MY EVENTS & USER PROFILE
   ======================================================================== */
function switchMyEventsTab(tab) {
  appState.myEventsTab = tab;
  let tabs = document.querySelectorAll("[data-myevents-tab]");
  for (let i = 0; i < tabs.length; i++) {
    if (tabs[i].getAttribute("data-myevents-tab") === tab) {
      tabs[i].classList.add("active");
    } else {
      tabs[i].classList.remove("active");
    }
  }
  renderMyEvents();
}

function renderMyEvents() {
  let user = appState.currentUser;
  if (!user) {
    return;
  }
  let allEvents = getEvents();
  let container = document.getElementById("myEventsContent");

  if (appState.myEventsTab === "created") {
    let created = [];
    for (let i = 0; i < allEvents.length; i++) {
      if (allEvents[i].createdBy === user.id) {
        created.push(allEvents[i]);
      }
    }
    if (created.length === 0) {
      container.innerHTML = "<div class='form-card'><p style='color:var(--muted-grey);'>You haven't submitted any events yet. Click '+ Create New Event' to list one.</p></div>";
      return;
    }
    let html = "<div class='events-grid'>";
    for (let j = 0; j < created.length; j++) {
      let ev = created[j];
      let st = getComputedEventStatus(ev);
      let badgeClass = st === "Pending Approval" ? "badge-pending" : (st === "Rejected" ? "badge-rejected" : "badge-approved");
      html += "<div class='event-card'><div class='event-card-body'>";
      html += "<div class='event-meta-row'><span class='badge " + badgeClass + "'>" + st + "</span><span class='event-date-tag'>" + formatReadableDate(ev.date) + "</span></div>";
      html += "<h3 class='event-card-title' onclick=\"navigateTo('details', '" + ev.id + "')\">" + ev.title + "</h3>";
      html += "<p style='font-size:0.85rem;color:var(--muted-grey);margin-bottom:14px;'>&#128205; " + ev.venue + ", " + ev.location + "</p>";
      html += "<div class='event-card-footer'>";
      html += "<button type='button' class='btn btn-secondary btn-sm' onclick=\"navigateTo('add-event', '" + ev.id + "')\">Edit</button>";
      html += "<button type='button' class='btn btn-danger btn-sm' onclick=\"deleteEventById('" + ev.id + "')\">Delete</button>";
      html += "</div></div></div>";
    }
    html += "</div>";
    container.innerHTML = html;
  } else if (appState.myEventsTab === "registered") {
    let regIds = user.registeredEvents || [];
    let registered = [];
    for (let i = 0; i < allEvents.length; i++) {
      if (regIds.indexOf(allEvents[i].id) !== -1) {
        registered.push(allEvents[i]);
      }
    }
    if (registered.length === 0) {
      container.innerHTML = "<div class='form-card'><p style='color:var(--muted-grey);'>You have no active event registrations.</p></div>";
      return;
    }
    let html = "<div class='events-grid'>";
    for (let j = 0; j < registered.length; j++) {
      let ev = registered[j];
      html += "<div class='event-card'><div class='event-card-body'>";
      html += "<div class='event-meta-row'><span class='badge badge-approved'>Registered &#10003;</span><span class='event-date-tag'>" + formatReadableDate(ev.date) + "</span></div>";
      html += "<h3 class='event-card-title' onclick=\"navigateTo('details', '" + ev.id + "')\">" + ev.title + "</h3>";
      html += "<p style='font-size:0.85rem;color:var(--muted-grey);margin-bottom:14px;'>&#128339; " + ev.startTime + " &bull; &#128205; " + ev.venue + "</p>";
      html += "<div class='event-card-footer'>";
      html += "<button type='button' class='btn btn-primary btn-sm' onclick=\"navigateTo('details', '" + ev.id + "')\">View Pass</button>";
      html += "<button type='button' class='btn btn-danger btn-sm' onclick=\"cancelEventRegistration('" + ev.id + "')\">Cancel Spot</button>";
      html += "</div></div></div>";
    }
    html += "</div>";
    container.innerHTML = html;
  } else {
    let approved = getPublicApprovedEvents();
    let pastHtml = "";
    for (let i = 0; i < approved.length; i++) {
      if (getComputedEventStatus(approved[i]) === "Completed") {
        pastHtml += createEventCardHTML(approved[i]);
      }
    }
    container.innerHTML = pastHtml !== "" ? "<div class='events-grid'>" + pastHtml + "</div>" : "<div class='form-card'><p style='color:var(--muted-grey);'>No past events recorded.</p></div>";
  }
}

function loadProfileForm() {
  let u = appState.currentUser;
  if (!u) {
    return;
  }
  document.getElementById("profName").value = u.name || "";
  document.getElementById("profEmail").value = u.email || "";
  document.getElementById("profPhone").value = u.phone || "";
  document.getElementById("profCity").value = u.city || "";
  document.getElementById("profAddress").value = u.address || "";
  document.getElementById("profileFeedback").classList.add("hidden");
}

function handleProfileSave(e) {
  e.preventDefault();
  let name = document.getElementById("profName").value.trim();
  let phone = document.getElementById("profPhone").value.trim();
  let city = document.getElementById("profCity").value.trim();
  let address = document.getElementById("profAddress").value.trim();
  let feedback = document.getElementById("profileFeedback");

  if (!name || !phone || !city) {
    feedback.textContent = "Full Name, Phone Number, and City are required.";
    feedback.className = "form-feedback error";
    feedback.classList.remove("hidden");
    return;
  }

  let users = getUsers();
  for (let i = 0; i < users.length; i++) {
    if (users[i].id === appState.currentUser.id) {
      users[i].name = name;
      users[i].phone = phone;
      users[i].city = city;
      users[i].address = address;
      break;
    }
  }
  saveUsers(users);
  updateHeaderState();
  feedback.textContent = "Profile updated successfully!";
  feedback.className = "form-feedback success";
  feedback.classList.remove("hidden");
  showToast("Profile changes saved.");
}

/* ========================================================================
   ADMIN DASHBOARD & MODERATION CONTROLS
   ======================================================================== */
function switchAdminTab(tab) {
  appState.adminTab = tab;
  let btns = document.querySelectorAll("[data-admintab]");
  for (let i = 0; i < btns.length; i++) {
    if (btns[i].getAttribute("data-admintab") === tab) {
      btns[i].classList.add("active");
    } else {
      btns[i].classList.remove("active");
    }
  }
  renderAdminDashboard();
}

function renderAdminDashboard() {
  let users = getUsers();
  let events = getEvents();
  let pendingCount = 0;
  let upcomingCount = 0;

  for (let i = 0; i < events.length; i++) {
    if (events[i].approvalStatus === "Pending Approval") {
      pendingCount++;
    }
    if (getComputedEventStatus(events[i]) === "Upcoming") {
      upcomingCount++;
    }
  }

  let totalRegistrations = 0;
  for (let u = 0; u < users.length; u++) {
    if (users[u].registeredEvents) {
      totalRegistrations += users[u].registeredEvents.length;
    }
  }

  document.getElementById("adminPendingBadge").textContent = pendingCount;

  document.getElementById("adminKpiGrid").innerHTML =
    "<div class='stat-card terracotta'><span class='stat-label'>Total Registered Users</span><div class='stat-value'>" + users.length + "</div></div>" +
    "<div class='stat-card'><span class='stat-label'>Total Platform Events</span><div class='stat-value'>" + events.length + "</div></div>" +
    "<div class='stat-card'><span class='stat-label'>Approved Upcoming</span><div class='stat-value'>" + upcomingCount + "</div></div>" +
    "<div class='stat-card'><span class='stat-label'>Total Event Registrations</span><div class='stat-value'>" + totalRegistrations + "</div></div>";

  let content = document.getElementById("adminTabContent");

  if (appState.adminTab === "events") {
    let rowsHtml = "";
    for (let j = 0; j < events.length; j++) {
      let ev = events[j];
      let st = getComputedEventStatus(ev);
      let badgeClass = st === "Pending Approval" ? "badge-pending" : (st === "Rejected" ? "badge-rejected" : (st === "Completed" ? "badge-completed" : "badge-approved"));

      let actionHtml = "<div style='display:flex;flex-wrap:wrap;gap:6px;'>";
      if (ev.approvalStatus !== "Approved") {
        actionHtml += "<button type='button' class='btn btn-sage btn-sm' onclick=\"setEventApproval('" + ev.id + "', 'Approved')\">Approve</button>";
      }
      if (ev.approvalStatus !== "Rejected") {
        actionHtml += "<button type='button' class='btn btn-secondary btn-sm' onclick=\"setEventApproval('" + ev.id + "', 'Rejected')\">Reject</button>";
      }
      actionHtml += "<button type='button' class='btn btn-outline btn-sm' onclick=\"navigateTo('add-event', '" + ev.id + "')\">Edit</button>";
      actionHtml += "<button type='button' class='btn btn-danger btn-sm' onclick=\"deleteEventById('" + ev.id + "')\">Delete</button></div>";

      rowsHtml += "<tr><td><strong>" + ev.title + "</strong><br /><span style='font-size:0.78rem;color:var(--muted-grey);'>By " + ev.organiser + " &bull; " + ev.location + "</span></td>" +
        "<td>" + ev.category + "</td><td>" + formatReadableDate(ev.date) + "</td>" +
        "<td><span class='badge " + badgeClass + "'>" + st + "</span></td><td>" + actionHtml + "</td></tr>";
    }

    content.innerHTML = "<div class='table-responsive'><table><thead><tr><th>Event Title</th><th>Category</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead><tbody>" + rowsHtml + "</tbody></table></div>";
  } else if (appState.adminTab === "users") {
    let userRows = "";
    for (let k = 0; k < users.length; k++) {
      let usr = users[k];
      let regCount = usr.registeredEvents ? usr.registeredEvents.length : 0;
      let roleBadge = usr.role === "admin" ? "badge-terracotta" : "badge-sage";
      userRows += "<tr><td><strong>" + usr.name + "</strong></td><td>" + usr.email + "</td><td>" + (usr.city || "-") + "</td>" +
        "<td><span class='badge " + roleBadge + "'>" + usr.role.toUpperCase() + "</span></td>" +
        "<td>" + regCount + " registered</td></tr>";
    }
    content.innerHTML = "<div class='table-responsive'><table><thead><tr><th>Name</th><th>Email</th><th>City</th><th>Role</th><th>Registrations</th></tr></thead><tbody>" + userRows + "</tbody></table></div>";
  } else if (appState.adminTab === "categories") {
    let cats = getCategories();
    let badgesHtml = "";
    for (let c = 0; c < cats.length; c++) {
      badgesHtml += "<div class='badge badge-beige' style='padding:8px 14px;font-size:0.84rem;'><span>" + cats[c] + "</span>" +
        "<button type='button' style='background:none;border:none;margin-left:8px;cursor:pointer;color:#A8382B;font-weight:700;' onclick=\"removeCategory('" + cats[c] + "')\">X</button></div>";
    }
    content.innerHTML = "<div class='form-card'><h3 style='margin-bottom:14px;'>Manage Event Categories</h3>" +
      "<div style='display:flex;gap:10px;margin-bottom:20px;flex-wrap:wrap;'>" +
      "<input type='text' id='newCategoryInput' class='form-control' style='max-width:320px;' placeholder='New category name...' />" +
      "<button type='button' class='btn btn-primary btn-sm' onclick='addNewCategory()'>+ Add Category</button></div>" +
      "<div style='display:flex;flex-wrap:wrap;gap:10px;'>" + badgesHtml + "</div></div>";
  } else {
    let statRows = "";
    for (let e = 0; e < events.length; e++) {
      let ev = events[e];
      let count = 0;
      for (let u = 0; u < users.length; u++) {
        if (users[u].registeredEvents && users[u].registeredEvents.indexOf(ev.id) !== -1) {
          count++;
        }
      }
      statRows += "<div style='display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--border-subtle);'>" +
        "<div><strong>" + ev.title + "</strong><span style='font-size:0.8rem;color:var(--muted-grey);display:block;'>" + ev.category + " &bull; " + formatReadableDate(ev.date) + "</span></div>" +
        "<span class='badge badge-terracotta'>" + count + " registration(s)</span></div>";
    }
    content.innerHTML = "<div class='form-card'><h3 style='margin-bottom:16px;'>Event Registration Breakdown</h3>" + statRows + "</div>";
  }
}

function setEventApproval(eventId, newStatus) {
  let events = getEvents();
  for (let i = 0; i < events.length; i++) {
    if (events[i].id === eventId) {
      events[i].approvalStatus = newStatus;
      break;
    }
  }
  saveEvents(events);
  showToast("Event status updated to " + newStatus + ".");
  renderAdminDashboard();
}

function addNewCategory() {
  let inp = document.getElementById("newCategoryInput");
  let val = inp.value.trim();
  if (!val) {
    return;
  }
  let cats = getCategories();
  for (let i = 0; i < cats.length; i++) {
    if (cats[i].toLowerCase() === val.toLowerCase()) {
      showToast("Category already exists.", true);
      return;
    }
  }
  cats.push(val);
  saveCategories(cats);
  inp.value = "";
  populateCategoryDropdowns();
  showToast("Category '" + val + "' added.");
  renderAdminDashboard();
}

function removeCategory(catName) {
  let cats = getCategories();
  let updated = [];
  for (let i = 0; i < cats.length; i++) {
    if (cats[i] !== catName) {
      updated.push(cats[i]);
    }
  }
  saveCategories(updated);
  populateCategoryDropdowns();
  showToast("Category '" + catName + "' removed.");
  renderAdminDashboard();
}

function resetAllDemoData() {
  localStorage.setItem(STORAGE_USERS, JSON.stringify(buildInitialUsers()));
  localStorage.setItem(STORAGE_EVENTS, JSON.stringify(buildInitialEvents()));
  localStorage.setItem(STORAGE_CATEGORIES, JSON.stringify(DEFAULT_CATEGORIES));
  showToast("All demonstration data restored to initial defaults.");
  renderAdminDashboard();
}

/* ========================================================================
   CONTACT US FORM VALIDATION
   ======================================================================== */
function handleContactSubmit(e) {
  e.preventDefault();
  let name = document.getElementById("contactName").value.trim();
  let email = document.getElementById("contactEmail").value.trim();
  let subject = document.getElementById("contactSubject").value.trim();
  let message = document.getElementById("contactMessage").value.trim();
  let feedback = document.getElementById("contactFeedback");

  if (!name || !email || !subject || !message) {
    feedback.textContent = "Please complete all fields before submitting.";
    feedback.className = "form-feedback error";
    feedback.classList.remove("hidden");
    return;
  }
  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    feedback.textContent = "Please enter a valid email address.";
    feedback.className = "form-feedback error";
    feedback.classList.remove("hidden");
    return;
  }

  let raw = localStorage.getItem(STORAGE_CONTACT);
  let existing = raw ? JSON.parse(raw) : [];
  existing.push({
    name: name,
    email: email,
    subject: subject,
    message: message,
    submittedAt: new Date().toISOString()
  });
  localStorage.setItem(STORAGE_CONTACT, JSON.stringify(existing));

  document.getElementById("contactForm").reset();
  feedback.textContent = "Thank you! Your demonstration message has been recorded in localStorage by Team Binarybluds.";
  feedback.className = "form-feedback success";
  feedback.classList.remove("hidden");
  showToast("Contact message submitted!");
}

/* ========================================================================
   APPLICATION INITIALIZATION ON PAGE LOAD
   ======================================================================== */
window.onload = function() {
  initStorage();
  updateHeaderState();
  populateCategoryDropdowns();
  navigateTo("home");
};