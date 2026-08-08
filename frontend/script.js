// ═══════════════════════════════════════════════
//  LivePulse v3.1 — Enhanced Professional Script
// ═══════════════════════════════════════════════

// ── Auth Guard ────────────────────────────────
const token = localStorage.getItem("token");
if (!token) window.location.href = "login.html";

// ── Theme ─────────────────────────────────────
const savedTheme = localStorage.getItem("theme") || "dark";
document.documentElement.setAttribute("data-theme", savedTheme);
document.getElementById("themeBtn").textContent = savedTheme === "dark" ? "🌙" : "☀️";

function toggleTheme() {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  document.getElementById("themeBtn").textContent = next === "dark" ? "🌙" : "☀️";
}

// ── Welcome ───────────────────────────────────
const username = localStorage.getItem("username") || "User";
document.getElementById("welcomeUser").textContent = username;

// ── Toast ─────────────────────────────────────
function showToast(msg, type = "success") {
  const t = document.getElementById("toast");
  t.textContent = msg; 
  t.className = `toast toast-${type} show`;
  setTimeout(() => t.className = "toast", 3500);
}

// ── Push Notifications ────────────────────────
async function requestNotifPermission() {
  if (!("Notification" in window)) { 
    showToast("Notifications not supported in this browser.", "error"); 
    return; 
  }
  const perm = await Notification.requestPermission();
  if (perm === "granted") showToast("✓ Notifications enabled!", "success");
  else if (perm === "denied") showToast("Notifications blocked in settings.", "error");
  else showToast("Notifications request cancelled.", "info");
}

function pushNotif(title, body, icon) {
  if (Notification.permission !== "granted") return;
  try {
    new Notification("LivePulse — " + title, {
      body: body.substring(0, 100), 
      icon: icon || "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text x='50' y='60' font-size='80' text-anchor='middle' dominant-baseline='middle'>LP</text></svg>",
      tag: "livepulse", 
      silent: false,
      badge: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='45' fill='%233b82f6'/></svg>"
    });
  } catch (err) {
    console.error("Notification error:", err);
  }
}

// Auto request after 5 seconds
if (Notification.permission === "default") setTimeout(requestNotifPermission, 5000);

// ── Mobile Sidebar ────────────────────────────
function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("open");
  document.getElementById("sidebarOverlay").classList.toggle("show");
}

// Close sidebar on link click (mobile)
document.addEventListener("DOMContentLoaded", () => {
  if (window.innerWidth <= 768) {
    document.querySelectorAll(".sidebar-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.getElementById("sidebar").classList.remove("open");
        document.getElementById("sidebarOverlay").classList.remove("show");
      });
    });
  }
});

// ── State ─────────────────────────────────────
const container    = document.getElementById("feedContainer");
let   allArticles  = [];
let   currentPage  = 1;
let   currentTopic = localStorage.getItem("interest") || "all";
let   hasMore      = false;
let   isLoading    = false;

// ── Category Labels ───────────────────────────
const LABELS = {
  all:"All News", 
  technology:"Technology & AI", 
  sports:"Sports",
  education:"Education", 
  music:"Music & Entertainment", 
  politics:"Politics",
  business:"Business & Finance", 
  health:"Health & Science",
  world:"World News", 
  entertainment:"Movies & TV", 
  space:"Space & Innovation",
  environment:"Environment & Climate", 
  law:"Law & Justice", 
  gaming:"Gaming",
  "jobs-it":"IT & Software Jobs", 
  "jobs-health":"Healthcare Jobs",
  "jobs-education":"Education Jobs", 
  "jobs-finance":"Finance Jobs",
  "jobs-engineering":"Engineering Jobs", 
  "jobs-design":"Design Jobs",
  "jobs-data":"Data Science Jobs", 
  "jobs-marketing":"Marketing Jobs",
  "jobs-legal":"Legal Jobs", 
  "jobs-construction":"Construction Jobs"
};

// ── API Base URL ─
// ── API Base URL ─
const API = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
  ? "http://localhost:5000"
  : window.location.origin;

// ── Socket.io Configuration ─
let socket = null;
let reconnectAttempts = 0;
const MAX_RECONNECT_ATTEMPTS = 5;

function initSocket() {
  if (socket && socket.connected) return;
  
  socket = io(API, {
    transports: ["websocket", "polling"],
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    reconnectionAttempts: MAX_RECONNECT_ATTEMPTS,
    reconnectionDelay: () => {
      return Math.min(1000 * Math.pow(2, reconnectAttempts), 5000);
    }
  });

  socket.on("connect", () => {
    console.log("✅ Socket connected:", socket.id);
    reconnectAttempts = 0;
    socket.emit("subscribe", currentTopic);
  });

  socket.on("newUpdate", ({ article }) => {
    const grid = container.querySelector(".cards-grid");
    if (grid && grid.children.length > 0) {
      const card = createCard(article, currentTopic);
      card.classList.add("new-card");
      grid.prepend(card);
      
      // Limit cards to prevent memory issues
      while (grid.children.length > 50) {
        grid.removeChild(grid.lastChild);
      }
    }
    
    const badge = document.getElementById("liveBadge");
    if (badge) {
      badge.classList.add("live-flash");
      setTimeout(() => badge.classList.remove("live-flash"), 2000);
    }
    
    const title = article.title.substring(0, 50) + (article.title.length > 50 ? "..." : "");
    showToast("🔔 " + title, "info");
    pushNotif("Breaking News", article.title, article.urlToImage);
  });

  socket.on("disconnect", () => {
    console.log("❌ Socket disconnected");
  });

  socket.on("connect_error", (error) => {
    console.error("Connection error:", error.message);
  });

  socket.on("error", (error) => {
    console.error("Socket error:", error);
  });
}

initSocket();

// ── Trending ──────────────────────────────────
async function loadTrending() {
  const panel = document.getElementById("trendingPanel");
  if (!panel) return;
  try {
    const res  = await fetch(`${API}/trending`, { 
      headers: { Authorization: "Bearer " + token },
      signal: AbortSignal.timeout(8000)
    });
    
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    
    const data = await res.json();
    if (!data.articles || data.articles.length === 0) {
      panel.innerHTML = `<div class="trending-title">🔥 Trending Now</div><p style="font-size:13px;color:var(--muted);padding:10px 0">No trending data</p>`;
      return;
    }
    
    panel.innerHTML = `<div class="trending-title">🔥 Trending Now</div>` +
      data.articles.map((a, i) => `
        <div class="trending-item" onclick="window.open('${a.url}','_blank')" style="cursor:pointer;">
          <div class="trending-num">${String(i + 1).padStart(2, '0')}</div>
          <div class="trending-item-title">${a.title}</div>
          <div class="trending-source">${a.source?.name || "Unknown"}</div>
        </div>`).join("");
  } catch (err) { 
    console.error("Trending error:", err);
    panel.innerHTML = '<div class="trending-title">🔥 Trending Now</div><p style="font-size:13px;color:var(--muted);padding:10px 0">Unable to load</p>'; 
  }
}

// ── Skeleton ──────────────────────────────────
function showSkeletons() {
  let html = '<div class="skeleton-grid">';
  for (let i = 0; i < 12; i++) {
    html += `<div class="skeleton-card">
      <div class="skeleton sk-img"></div>
      <div class="sk-body">
        <div class="skeleton sk-line sk-w60" style="margin-bottom:10px"></div>
        <div class="skeleton sk-line sk-w100"></div>
        <div class="skeleton sk-line sk-w80"></div>
        <div class="skeleton sk-line sk-w60" style="margin-top:6px"></div>
      </div>
    </div>`;
  }
  html += '</div>';
  container.innerHTML = html;
}

// ── Fetch News ────────────────────────────────
async function getUpdates(topic, page = 1) {
  if (isLoading) return;
  isLoading = true;

  // Update active button
  document.querySelectorAll(".sidebar-btn").forEach(b => b.classList.remove("active"));
  const btn = document.getElementById("btn-" + topic);
  if (btn) btn.classList.add("active");

  currentTopic = topic;
  currentPage  = page;
  localStorage.setItem("interest", topic);

  document.getElementById("feedTitle").textContent = LABELS[topic] || "News Feed";
  
  if (socket && socket.connected) {
    socket.emit("subscribe", topic);
  }

  if (page === 1) {
    showSkeletons();
    document.getElementById("loadMoreBtn").style.display = "none";
  }

  try {
    const res = await fetch(`${API}/updates/${topic}?page=${page}`, {
      headers: { Authorization: "Bearer " + token },
      signal: AbortSignal.timeout(10000)
    });

    if (res.status === 401 || res.status === 403) { 
      logout(); 
      return; 
    }

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();

    if (!data.articles || data.articles.length === 0) {
      if (page === 1) {
        container.innerHTML = `<div class="empty-state"><div class="empty-icon">📭</div><div class="empty-title">No articles found</div><div class="empty-sub">Try a different category or check back soon</div></div>`;
      }
      isLoading = false;
      return;
    }

    if (page === 1) {
      allArticles = data.articles || [];
      renderArticles(data.articles, topic);
    } else {
      allArticles = [...allArticles, ...(data.articles || [])];
      const grid = container.querySelector(".cards-grid");
      if (grid) {
        data.articles.forEach(a => grid.appendChild(createCard(a, topic)));
      }
    }

    hasMore = data.hasMore || false;
    document.getElementById("loadMoreBtn").style.display = hasMore ? "block" : "none";

    // Track reading
    trackRead(topic);
    
  } catch (err) {
    console.error("Fetch error:", err);
    if (page === 1) {
      container.innerHTML = `<div class="empty-state"><div class="empty-icon">⚠️</div><div class="empty-title">Connection Error</div><div class="empty-sub">${err.message}</div><button class="retry-btn" onclick="getUpdates('${topic}', 1)" style="margin-top:12px;padding:8px 16px;background:var(--blue);color:white;border:none;border-radius:6px;cursor:pointer;">Retry</button></div>`;
    }
    showToast("Failed to load articles. Please try again.", "error");
  } finally {
    isLoading = false;
  }
}

// ── Load More ─────────────────────────────────
function loadMore() {
  if (!isLoading) {
    getUpdates(currentTopic, currentPage + 1);
  }
}

// ── Render Articles ───────────────────────────
function renderArticles(articles, topic) {
  if (!articles || articles.length === 0) {
    container.innerHTML = `<div class="empty-state"><div class="empty-icon">📭</div><div class="empty-title">No articles found</div><div class="empty-sub">Try a different category</div></div>`;
    return;
  }
  const grid = document.createElement("div");
  grid.className = "cards-grid";
  articles.forEach(a => grid.appendChild(createCard(a, topic)));
  container.innerHTML = "";
  container.appendChild(grid);
}

// ── Create Card ───────────────────────────────
function createCard(article, topic) {
  const card     = document.createElement("div");
  card.className = "update-card";

  const time = article.publishedAt
    ? formatDate(new Date(article.publishedAt))
    : "Recently";

  const label = LABELS[topic] || topic || "";

  const cardHTML = `
    <div class="card-img-wrap">
      <img src="${article.urlToImage || 'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 300%22><rect fill=%22%23333%22 width=%22400%22 height=%22300%22/><text x=%22200%22 y=%22150%22 font-size=%2230%22 fill=%22%23999%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22>No Image</text></svg>'}" 
           alt="Article image" 
           onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 300%22><rect fill=%22%23333%22 width=%22400%22 height=%22300%22/></svg>'"/>
      ${label ? `<div class="card-category-badge">${label}</div>` : ""}
    </div>
    <div class="card-content">
      <div class="card-source">${article.source?.name || article.source || "News"}</div>
      <h3>${escapeHtml(article.title || "")}</h3>
      <p>${escapeHtml(article.description || "")}</p>
      <div class="card-footer">
        <span class="card-time">${time}</span>
        <button class="bookmark-btn" onclick="bookmarkArticle(event,this)" title="Save this article"
          data-title="${encodeURIComponent(article.title||'')}"
          data-desc="${encodeURIComponent(article.description||'')}"
          data-url="${encodeURIComponent(article.url||'')}"
          data-img="${encodeURIComponent(article.urlToImage||'')}"
          data-source="${encodeURIComponent(article.source?.name||article.source||'')}"
          data-category="${encodeURIComponent(topic||'')}">
          🔖 Save
        </button>
      </div>
    </div>`;

  card.innerHTML = cardHTML;

  card.addEventListener("click", e => {
    if (!e.target.closest(".bookmark-btn") && article.url) {
      window.open(article.url, "_blank");
    }
  });

  return card;
}

// ── Helper: Escape HTML ───────────────────────
function escapeHtml(text) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
  return text.replace(/[&<>"']/g, m => map[m]);
}

// ── Helper: Format Date ───────────────────────
function formatDate(date) {
  const now = new Date();
  const diff = now - date;
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (seconds < 60) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

// ── Bookmark ──────────────────────────────────
async function bookmarkArticle(e, btn) {
  e.stopPropagation();
  const article = {
    title:       decodeURIComponent(btn.dataset.title),
    description: decodeURIComponent(btn.dataset.desc),
    url:         decodeURIComponent(btn.dataset.url),
    urlToImage:  decodeURIComponent(btn.dataset.img),
    source:      decodeURIComponent(btn.dataset.source),
    category:    decodeURIComponent(btn.dataset.category),
  };
  
  try {
    btn.disabled = true;
    btn.textContent = "⏳ Saving...";
    
    const res = await fetch(`${API}/bookmarks`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
      body: JSON.stringify(article),
      signal: AbortSignal.timeout(5000)
    });
    
    const data = await res.json();
    
    if (res.ok) { 
      btn.textContent = "✅ Saved"; 
      showToast("Article bookmarked!", "success"); 
    } else {
      btn.disabled = false;
      btn.textContent = "🔖 Save";
      showToast(data.message || "Bookmark failed", "error");
    }
  } catch (err) { 
    console.error("Bookmark error:", err);
    btn.disabled = false;
    btn.textContent = "🔖 Save";
    showToast("Error saving bookmark", "error"); 
  }
}

// ── Show Bookmarks ────────────────────────────
async function showBookmarks() {
  document.querySelectorAll(".sidebar-btn").forEach(b => b.classList.remove("active"));
  document.getElementById("btn-bookmarks").classList.add("active");
  document.getElementById("feedTitle").textContent = "Saved Bookmarks";
  document.getElementById("loadMoreBtn").style.display = "none";
  showSkeletons();
  
  try {
    const res = await fetch(`${API}/bookmarks`, { 
      headers: { Authorization: "Bearer " + token },
      signal: AbortSignal.timeout(5000)
    });
    
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    
    const data = await res.json();
    if (!data.bookmarks || data.bookmarks.length === 0) {
      container.innerHTML = `<div class="empty-state"><div class="empty-icon">🔖</div><div class="empty-title">No bookmarks yet</div><div class="empty-sub">Click the save button on any article</div></div>`;
      return;
    }
    
    const grid = document.createElement("div");
    grid.className = "cards-grid";
    data.bookmarks.forEach(a => grid.appendChild(createCard(a, a.category)));
    container.innerHTML = "";
    container.appendChild(grid);
  } catch (err) { 
    console.error("Bookmarks error:", err);
    container.innerHTML = `<div class="empty-state"><div class="empty-icon">⚠️</div><div class="empty-title">Error loading bookmarks</div></div>`; 
  }
}

// ── Search ────────────────────────────────────
function searchFeed() {
  const q = document.getElementById("searchBox").value.toLowerCase().trim();
  if (!q) { 
    renderArticles(allArticles, currentTopic); 
    return; 
  }
  const filtered = allArticles.filter(a =>
    (a.title?.toLowerCase().includes(q) || a.description?.toLowerCase().includes(q))
  );
  renderArticles(filtered, currentTopic);
}

// ── Track Read ────────────────────────────────
async function trackRead(category) {
  try {
    await fetch(`${API}/track-read`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
      body: JSON.stringify({ category }),
      signal: AbortSignal.timeout(3000)
    });
  } catch (err) {
    console.error("Track read error:", err);
  }
}

// ── Keyboard Shortcuts ────────────────────────
document.addEventListener("keydown", e => {
  if (e.target.tagName === "INPUT") return;
  if (e.key === "/") { 
    e.preventDefault(); 
    document.getElementById("searchBox").focus(); 
  }
  if (e.key === "Escape") {
    document.getElementById("searchBox").blur();
    document.getElementById("searchBox").value = "";
    searchFeed();
  }
});

// ── Logout ────────────────────────────────────
function logout() {
  ["token", "interest", "username", "theme"].forEach(k => localStorage.removeItem(k));
  if (socket) socket.disconnect();
  window.location.href = "login.html";
}

// ── Init ──────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  getUpdates(localStorage.getItem("interest") || "all");
  loadTrending();
  
  // Reload trending every 5 minutes
  setInterval(loadTrending, 5 * 60 * 1000);
});
