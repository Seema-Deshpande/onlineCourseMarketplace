const courses = [
  {
    id: 1,
    title: "Modern JavaScript from Scratch",
    category: "programming",
    price: 29,
    image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d",
    description: "Master the most popular programming language in the world. From basics to advanced concepts like closures and async/await.",
    curriculum: ["Core JS Basics", "Asynchronous JavaScript", "Closures & Scope", "ES6+ Features", "Project: Task Manager"],
    reviews: [
      { user: "Alice", rating: 5, comment: "Best JS course I've ever taken!" },
      { user: "Bob", rating: 4, comment: "Very thorough, but the async section was hard." }
    ]
  },
  {
    id: 2,
    title: "UI Design Fundamentals",
    category: "design",
    price: 24,
    image: "https://plus.unsplash.com/premium_photo-1661412938808-a0f7be3c8cf1?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "Learn the principles of color theory, typography, and layout to create stunning user interfaces.",
    curriculum: ["Intro to UI", "Color & Typography", "Wireframing", "Figma Basics", "Final Case Study"],
    reviews: [
      { user: "Charlie", rating: 5, comment: "Excellent practical exercises!" }
    ]
  },
  {
    id: 3,
    title: "Business Strategy Basics",
    category: "business",
    price: 35,
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    description: "Understand market analysis, competitive positioning, and sustainable growth for modern businesses.",
    curriculum: ["Market Analysis", "Competitive Landscape", "Scaling Strategy", "Financial Forecasting"],
    reviews: [
      { user: "David", rating: 4, comment: "Great insights into corporate strategy." }
    ]
  },    
  {
    id: 4,
    title: "Advanced React Patterns",
    category: "programming",
    price: 39,
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070&auto=format&fit=crop",
    description: "Dive deep into React hooks, HOCs, Render Props, and performance optimization techniques.",
    curriculum: ["Hooks Dive Deep", "Compound Components", "Render Props & HOCs", "Profile Performance"],
    reviews: [
      { user: "Eve", rating: 5, comment: "Absolute game changer for my senior developer role." }
    ]
  },
  {
    id: 5,
    title: "Web Design Masterclass",
    category: "design",
    price: 34,
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5",
    description: "Everything from wireframing to prototyping and final handoff for modern web applications.",
    curriculum: ["Design Systems", "Prototyping", "Design to Code Handoff", "Portfolio Building"],
    reviews: [
      { user: "Frank", rating: 5, comment: "Total end-to-end guide. Highly recommend." }
    ]
  }
];

// App State
// Auth & user helpers
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

function getCurrentUser() {
  const id = localStorage.getItem("currentUser");
  if (!id) return null;
  return getUsers().find(u => u.id === id) || null;
}

function setCurrentUser(id) {
  localStorage.setItem("currentUser", id);
}

let wishlist = [];
let enrolledCourses = [];
function loadUserLists() {
  const user = getCurrentUser();
  if (user) {
    wishlist = user.wishlist || [];
    enrolledCourses = user.enrolled || [];
  } else {
    wishlist = [];
    enrolledCourses = [];
  }
}
loadUserLists();

const courseListEl = document.getElementById("courseList");
const categoryItems = document.querySelectorAll("#categoryList li");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const startBtn = document.getElementById("startBtn");
const themeToggleBtn = document.getElementById("themeToggle");
const wishCountEl = document.getElementById("wishCount");
const modal = document.getElementById("courseModal");
const modalBody = document.getElementById("modalBody");
const closeBtn = document.querySelector(".close-btn");

function updateStatusUI() {
  const user = getCurrentUser();
  wishCountEl.textContent = wishlist.length;
  const myCoursesBtn = document.getElementById("myCoursesBtn");
  if (myCoursesBtn) myCoursesBtn.textContent = `Enrolled Courses (${enrolledCourses.length})`;
  const profileBtn = document.getElementById("profileBtn");
  if (profileBtn) {
    if (user) {
      const initial = (user.name || 'U').charAt(0).toUpperCase();
      profileBtn.innerHTML = `<span class="avatar-sm">${initial}</span>`;
      profileBtn.title = user.name || user.email;
    } else {
      profileBtn.innerHTML = '👤';
      profileBtn.title = 'Login or Sign up';
    }
  }
}

function createCourseCard(course) {
  const card = document.createElement("div");
  card.className = "course-card";
  
  const avgRating = course.reviews.reduce((acc, r) => acc + r.rating, 0) / course.reviews.length;
  const starsHtml = "★".repeat(Math.round(avgRating)) + "☆".repeat(5 - Math.round(avgRating));
  const user = getCurrentUser();
  const inWishlist = user ? wishlist.includes(course.id) : false;

  card.innerHTML = `
    <span class="heart-icon ${inWishlist ? 'active' : ''}" data-id="${course.id}">${inWishlist ? '❤️' : '🤍'}</span>
    <img src="${course.image}" alt="${course.title}" loading="lazy" />
    <div class="course-content" onclick="showCourseDetails(${course.id})">
      <span class="badge ${course.category}">${course.category}</span>
      <div class="star-rating">${starsHtml} (${course.reviews.length})</div>
      <h3>${course.title}</h3>
      <p class="price">$${course.price}</p>
    </div>
  `;

  card.querySelector(".heart-icon").addEventListener("click", (e) => {
    e.stopPropagation();
    const user = getCurrentUser();
    if (!user) {
      // redirect to auth
      window.location.href = 'auth.html?next=index.html';
      return;
    }
    toggleWishlist(course.id);
  });

  return card;
}

function toggleWishlist(id) {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = 'auth.html?next=index.html';
    return;
  }
  const users = getUsers();
  const u = users.find(x => x.id === user.id);
  if (!u.wishlist) u.wishlist = [];
  if (u.wishlist.includes(id)) {
    u.wishlist = u.wishlist.filter(item => item !== id);
  } else {
    u.wishlist.push(id);
  }
  saveUsers(users);
  loadUserLists();
  updateStatusUI();
  applyFilters();
}

function showCourseDetails(courseId) {
  const course = courses.find(c => c.id === courseId);
  if (!course) return;

  const curriculumHtml = (course.curriculum || []).map((item, index) => `
    <div class="curriculum-item">
      <span>Lesson ${index + 1}: ${item}</span>
      <span>🔒 Locked</span>
    </div>
  `).join('');

  const reviewsHtml = course.reviews.map(r => `
    <div class="review-item">
      <div class="review-rating">${"★".repeat(r.rating)}</div>
      <p><strong>${r.user}</strong>: ${r.comment}</p>
    </div>
  `).join('');

  modalBody.innerHTML = `
    <div class="modal-body-grid">
      <div>
        <img class="modal-image" src="${course.image}" alt="${course.title}" />
        <div style="margin-top: 20px;">
          <h3>What you'll learn</h3>
          <div class="curriculum-list">${curriculumHtml}</div>
        </div>
      </div>
      <div>
        <h2>${course.title}</h2>
        <span class="badge ${course.category}">${course.category.toUpperCase()}</span>
        <p class="price" style="font-size: 1.5rem;">$${course.price}</p>
        <p>${course.description}</p>
        <button id="enrollBtn" class="buy-btn" style="padding: 12px 24px; background: var(--accent); color: white; border: none; border-radius: 8px; cursor: pointer; width: 100%; font-size: 1.1rem; margin-top: 20px;">
          ${enrolledCourses.includes(courseId) ? 'Go to Course' : 'Enroll Now'}
        </button>
      </div>
    </div>
    <div style="margin-top: 30px;">
      <h3>Student Reviews</h3>
      ${reviewsHtml}
    </div>
  `;

  document.getElementById("enrollBtn").addEventListener("click", () => enrollCourse(course.id));

  modal.style.display = "block";
  document.body.style.overflow = "hidden";
}

function enrollCourse(id) {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = 'auth.html?next=index.html';
    return;
  }
  const users = getUsers();
  const u = users.find(x => x.id === user.id);
  if (!u.enrolled) u.enrolled = [];
  if (!u.enrolled.includes(id)) {
    u.enrolled.push(id);
    saveUsers(users);
    loadUserLists();
    alert("Successfully enrolled in the course!");
    updateStatusUI();
    showCourseDetails(id);
  } else {
    alert("Redirecting to learning portal...");
  }
}

function applyFilters() {
  const selectedCategoryEl = document.querySelector("#categoryList li.active");
  const selectedCategory = selectedCategoryEl?.dataset.category || "all";
  const searchTerm = searchInput.value.toLowerCase();
  const sortType = sortSelect.value;
  const showWishlistOnly = selectedCategoryEl?.id === "bookmarksBtn";

  let filtered = courses.filter(course => {
    const matchesCategory = selectedCategory === "all" || course.category === selectedCategory || showWishlistOnly;
    const matchesSearch = course.title.toLowerCase().includes(searchTerm);
    const matchesWishlist = !showWishlistOnly || wishlist.includes(course.id);
    return matchesCategory && matchesSearch && matchesWishlist;
  });

  if (sortType === "priceLow") filtered.sort((a, b) => a.price - b.price);
  if (sortType === "priceHigh") filtered.sort((a, b) => b.price - a.price);
  if (sortType === "rating") {
    filtered.sort((a, b) => {
      const aRating = a.reviews.reduce((acc, r) => acc + r.rating, 0) / a.reviews.length;
      const bRating = b.reviews.reduce((acc, r) => acc + r.rating, 0) / b.reviews.length;
      return bRating - aRating;
    });
  }

  renderCourses(filtered);
}

function renderCourses(list) {
  courseListEl.innerHTML = "";
  if (list.length === 0) {
    courseListEl.innerHTML = "<p style='padding: 2rem;'>No courses found matching your criteria.</p>";
    return;
  }
  list.forEach(course => {
    courseListEl.appendChild(createCourseCard(course));
  });
}

// Listeners
categoryItems.forEach(item => {
  item.addEventListener("click", () => {
    categoryItems.forEach(i => i.classList.remove("active"));
    document.querySelectorAll(".nav-list li").forEach(i => i.classList.remove("active"));
    item.classList.add("active");
    applyFilters();
  });
});

document.querySelectorAll(".nav-list li").forEach(item => {
  item.addEventListener("click", () => {
    categoryItems.forEach(i => i.classList.remove("active"));
    document.querySelectorAll(".nav-list li").forEach(i => i.classList.remove("active"));
    item.classList.add("active");
    applyFilters();
  });
});

document.getElementById("viewWishlist").addEventListener("click", () => {
  const bookmarksBtn = document.getElementById("bookmarksBtn");
  if (bookmarksBtn) bookmarksBtn.click();
});

// Profile / Login button
const profileBtn = document.getElementById('profileBtn');
if (profileBtn) {
  profileBtn.addEventListener('click', ()=>{
    const user = getCurrentUser();
    if (!user) {
      window.location.href = 'auth.html?next=index.html';
      return;
    }
    showProfile();
  });
}

function showProfile() {
  // show profile in modal
  const profileModal = document.getElementById('profileModal');
  const body = document.getElementById('profileModalBody');
  const user = getCurrentUser();
  if (!user) { if (profileModal) profileModal.style.display = 'none'; return; }
  const users = getUsers();
  const u = users.find(x => x.id === user.id) || { wishlist: [], enrolled: [] };
  body.innerHTML = `
    <div class="profile-card">
      <div class="avatar">${(user.name||'U').charAt(0).toUpperCase()}</div>
      <div class="profile-meta">
        <h3>${user.name}</h3>
        <div>${user.email}</div>
        <div class="profile-actions">
          <button class="btn-ghost" id="editProfile">Edit Profile</button>
          <button class="btn-ghost" id="logoutBtn">Logout</button>
        </div>
      </div>
    </div>
    <div style="margin-top:18px">
      <h4>Enrolled Courses</h4>
      <div id="profileEnrolled" class="profile-list"></div>
      <h4 style="margin-top:12px">Wishlist</h4>
      <div id="profileWishlist" class="profile-list"></div>
    </div>
  `;
  (u.enrolled||[]).forEach(id=>{
    const c = courses.find(x=>x.id===id);
    if (c) document.getElementById('profileEnrolled').innerHTML += `<div style="padding:8px 0">• <a href="#" onclick="showCourseDetails(${c.id});document.getElementById('profileModal').style.display='none';return false">${c.title}</a></div>`;
  });
  (u.wishlist||[]).forEach(id=>{
    const c = courses.find(x=>x.id===id);
    if (c) document.getElementById('profileWishlist').innerHTML += `<div style="padding:8px 0">• <a href="#" onclick="showCourseDetails(${c.id});document.getElementById('profileModal').style.display='none';return false">${c.title}</a></div>`;
  });

  profileModal.style.display = 'block';
  document.body.style.overflow = 'hidden';

  // logout handler
  document.getElementById('logoutBtn').addEventListener('click', ()=>{
    localStorage.removeItem('currentUser');
    loadUserLists();
    updateStatusUI();
    profileModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    alert('Logged out');
  });
}

searchInput.addEventListener("input", applyFilters);
sortSelect.addEventListener("change", applyFilters);
themeToggleBtn.addEventListener("click", () => document.body.classList.toggle("dark-mode"));

if (startBtn) {
  startBtn.addEventListener("click", () => {
    courseListEl.scrollIntoView({ behavior: "smooth" });
  });
}

closeBtn.onclick = () => {
  modal.style.display = "none";
  document.body.style.overflow = "auto";
};

// profile modal close
const profileModal = document.getElementById('profileModal');
const profileClose = document.querySelector('.profile-close');
if (profileClose) profileClose.addEventListener('click', ()=>{
  if (profileModal) profileModal.style.display = 'none';
  document.body.style.overflow = 'auto';
});

window.onclick = (event) => {
  if (event.target == modal) {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  }
  if (profileModal && event.target == profileModal) {
    profileModal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
};

// Start
updateStatusUI();
applyFilters();
