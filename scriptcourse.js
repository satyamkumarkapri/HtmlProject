function navigateTo(page) {
  document.body.classList.add('fade-out');
  setTimeout(() => window.location.href = page, 400);
}

document.getElementById('darkModeToggle')?.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const icon = document.querySelector('#darkModeToggle i');
  icon.classList.toggle('fa-sun');
  icon.classList.toggle('fa-moon');
});

// Default CSE Courses
const defaultCourses = [
  { name: "Data Structures & Algorithms", subject: "DSA", category: "CSE Core", time: "Mon 10AM", desc: "Covers linked lists, trees, graphs, sorting, and algorithmic analysis." },
  { name: "Operating Systems", subject: "OS", category: "CSE Core", time: "Tue 11AM", desc: "Processes, scheduling, memory management, and synchronization." },
  { name: "Database Management Systems", subject: "DBMS", category: "CSE Core", time: "Wed 9AM", desc: "Learn SQL, ER modeling, normalization, and transaction control." },
  { name: "Computer Networks", subject: "CN", category: "CSE Core", time: "Thu 2PM", desc: "Covers TCP/IP, routing, and network protocols." },
  { name: "Artificial Intelligence", subject: "AI", category: "CSE Elective", time: "Fri 10AM", desc: "Search algorithms, neural networks, and expert systems." },
  { name: "Web Development", subject: "WD", category: "CSE Elective", time: "Sat 11AM", desc: "HTML, CSS, JavaScript, Node.js, and databases." }
];

// Show courses on home page
function showCoursesOnHome(filter = "All") {
  const grid = document.getElementById('courseGrid');
  if (!grid) return;

  const stored = JSON.parse(localStorage.getItem('courses')) || [];
  const allCourses = [...defaultCourses, ...stored];
  localStorage.setItem('allCourses', JSON.stringify(allCourses));

  const filtered = filter === "All" ? allCourses : allCourses.filter(c => c.category === filter);
  grid.innerHTML = filtered.map((c, i) => `
    <div class="course-card glass" onclick="openModal(${i})">
      <h4>${c.name}</h4>
      <p>${c.subject}</p>
      <small>${c.category} | ${c.time}</small>
    </div>
  `).join('');
}
showCoursesOnHome();

// Filter logic
function filterCourses() {
  const selected = document.getElementById('categoryFilter').value;
  showCoursesOnHome(selected);
}

// Modal logic
function openModal(index) {
  const modal = document.getElementById('courseModal');
  const data = JSON.parse(localStorage.getItem('allCourses')) || [];
  const course = data[index];
  if (!course) return;

  document.getElementById('modalTitle').textContent = course.name;
  document.getElementById('modalSubject').textContent = course.subject;
  document.getElementById('modalCategory').textContent = course.category;
  document.getElementById('modalTime').textContent = course.time;
  document.getElementById('modalDesc').textContent = course.desc;
  modal.classList.remove('hidden');
}

function closeModal() {
  document.getElementById('courseModal').classList.add('hidden');
}

// Issue form
const issueForm = document.getElementById('issueForm');
if (issueForm) {
  issueForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('issueName').value;
    const email = document.getElementById('issueEmail').value;
    const msg = document.getElementById('issueMessage').value;

    document.getElementById('issueResponse').innerHTML = `
      ✅ Thank you, <b>${name}</b>! Your issue has been submitted successfully.<br>
      We'll contact you at <b>${email}</b>.
    `;

    issueForm.reset();
  });
}
// Load available courses
function loadCourses() {
  const select = document.getElementById('availableCourses');
  if (!select) return;
  const courses = JSON.parse(localStorage.getItem('courses')) || [];
  select.innerHTML = courses.length
    ? courses.map(c => `<option>${c.name} (${c.category}) - ${c.time}</option>`).join('')
    : '<option>No courses available yet</option>';
}
loadCourses();

function registerCourse() {
  const selected = document.getElementById('availableCourses').value;
  if (!selected || selected.includes("No courses")) return;
  const schedule = document.getElementById('studentSchedule');
  schedule.innerHTML += `<li>${selected}</li>`;

  let registered = JSON.parse(localStorage.getItem('registeredCourses')) || [];
  registered.push(selected);
  localStorage.setItem('registeredCourses', JSON.stringify(registered));
}

// ==================== TIMETABLE ====================
function generateTimetable() {
  const container = document.getElementById('timetableContainer');
  const registered = JSON.parse(localStorage.getItem('registeredCourses')) || [];

  if (registered.length === 0) {
    container.innerHTML = "<p class='glass' style='padding:1rem;'>No registered courses yet.</p>";
    return;
  }

  let days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  let timetable = "<table><tr><th>Day</th><th>Course</th><th>Time</th></tr>";

  registered.forEach(course => {
    const parts = course.split("-");
    const time = parts.pop().trim();
    const day = time.split(" ")[0];
    timetable += `<tr><td>${day}</td><td>${course}</td><td>${time}</td></tr>`;
  });

  timetable += "</table>";
  container.innerHTML = timetable;
}

// ==================== BOOK ISSUE ====================
const book = [
  "Introduction to Algorithms – Cormen",
  "Operating System Concepts – Silberschatz",
  "Database System Concepts – Korth",
  "Computer Networks – Tanenbaum",
  "Artificial Intelligence – Russell & Norvig",
  "Web Technologies – Black Book"
];

function loadBooks() {
  const bookSelect = document.getElementById('bookSelect');
  if (!bookSelect) return;
  bookSelect.innerHTML = books.map(b => `<option>${b}</option>`).join('');
}
loadBooks();

function issueBook() {
  const id = document.getElementById('studentId').value.trim();
  const book = document.getElementById('bookSelect').value;
  const list = document.getElementById('issuedBooks');

  if (!id) {
    alert("Please enter your Student ID!");
    return;
  }

  const entry = `📘 ${book} — Issued to ID: ${id}`;
  list.innerHTML += `<li>${entry}</li>`;

  let issued = JSON.parse(localStorage.getItem('issuedBooks')) || [];
  issued.push({ id, book });
  localStorage.setItem('issuedBooks', JSON.stringify(issued));
}
// ==================== BOOK MANAGEMENT ====================
const books = [
  "Introduction to Algorithms – Cormen",
  "Operating System Concepts – Silberschatz",
  "Database System Concepts – Korth",
  "Computer Networks – Tanenbaum",
  "Artificial Intelligence – Russell & Norvig",
  "Web Technologies – Black Book"
];

function loadBooks() {
  const bookSelect = document.getElementById('bookSelect');
  if (!bookSelect) return;
  bookSelect.innerHTML = books.map(b => `<option>${b}</option>`).join('');
}
loadBooks();

// ========== STUDENT SIDE ==========
function requestBook() {
  const id = document.getElementById('studentId').value.trim();
  const book = document.getElementById('bookSelect').value;
  if (!id) {
    alert("Enter your Student ID!");
    return;
  }

  let requests = JSON.parse(localStorage.getItem('bookRequests')) || [];
  requests.push({ id, book, status: 'Pending' });
  localStorage.setItem('bookRequests', JSON.stringify(requests));

  showPendingRequests();
}

function showPendingRequests() {
  const list = document.getElementById('pendingRequests');
  if (!list) return;
  const requests = JSON.parse(localStorage.getItem('bookRequests')) || [];
  const myId = document.getElementById('studentId')?.value || '';

  const myRequests = requests.filter(r => r.id === myId);
  list.innerHTML = myRequests.length
    ? myRequests.map(r => `<li>${r.book} — <b>${r.status}</b></li>`).join('')
    : "<li>No pending requests.</li>";

  const issuedList = document.getElementById('issuedBooks');
  const approved = myRequests.filter(r => r.status === 'Approved');
  issuedList.innerHTML = approved.length
    ? approved.map(r => `<li>${r.book} ✅ Issued</li>`).join('')
    : "<li>No approved books yet.</li>";
}
showPendingRequests();

// ========== ADMIN SIDE ==========
function loadPendingRequests() {
  const list = document.getElementById('adminRequestList');
  if (!list) return;
  const requests = JSON.parse(localStorage.getItem('bookRequests')) || [];

  list.innerHTML = requests.length
    ? requests.map((r, i) =>
        `<li><b>${r.book}</b> — ID: ${r.id} — <b>${r.status}</b>
         ${r.status === 'Pending' ? `
           <button class="approve-btn" onclick="approveRequest(${i})">Approve</button>
           <button class="reject-btn" onclick="rejectRequest(${i})">Reject</button>` : ""}
        </li>`
      ).join('')
    : "<li>No requests found.</li>";
}
loadPendingRequests();

function approveRequest(index) {
  const requests = JSON.parse(localStorage.getItem('bookRequests')) || [];
  requests[index].status = 'Approved';
  localStorage.setItem('bookRequests', JSON.stringify(requests));
  loadPendingRequests();
}

function rejectRequest(index) {
  const requests = JSON.parse(localStorage.getItem('bookRequests')) || [];
  requests[index].status = 'Rejected';
  localStorage.setItem('bookRequests', JSON.stringify(requests));
  loadPendingRequests();
}
// ==================== DASHBOARD ====================
function loadDashboard() {
  const courseList = JSON.parse(localStorage.getItem('registeredCourses')) || [];
  const bookRequests = JSON.parse(localStorage.getItem('bookRequests')) || [];

  // Courses
  const courseUl = document.getElementById('dashboardCourses');
  if (courseUl) {
    courseUl.innerHTML = courseList.length
      ? courseList.map(c => `<li>${c}</li>`).join('')
      : "<li>No registered courses.</li>";
  }

  // Approved Books
  const approved = bookRequests.filter(r => r.status === 'Approved');
  const bookUl = document.getElementById('dashboardBooks');
  if (bookUl) {
    bookUl.innerHTML = approved.length
      ? approved.map(b => `<li>${b.book}</li>`).join('')
      : "<li>No approved books.</li>";
  }

  // Timetable
  const timetableDiv = document.getElementById('dashboardTimetable');
  if (timetableDiv && courseList.length) {
    let days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    let timetable = "<table><tr><th>Day</th><th>Course</th><th>Time</th></tr>";
    courseList.forEach(course => {
      const parts = course.split("-");
      const time = parts.pop().trim();
      const day = time.split(" ")[0];
      timetable += `<tr><td>${day}</td><td>${course}</td><td>${time}</td></tr>`;
    });
    timetable += "</table>";
    timetableDiv.innerHTML = timetable;
  } else if (timetableDiv) {
    timetableDiv.innerHTML = "<p>No timetable data yet.</p>";
  }
}
loadDashboard();
