/* Toast System for Logins */
function showToast(message, type = "success") {
  const oldToast = document.querySelector(".toast");
  if (oldToast) oldToast.remove();

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerText = message;
  document.body.appendChild(toast);

  setTimeout(() => toast.classList.add("show"), 100);
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

/* Inject Toast Styles */
const style = document.createElement("style");
style.textContent = `
.toast {
  position: fixed;
  top: 20px;
  right: 20px;
  background: #22c55e;
  color: white;
  padding: 12px 18px;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.15);
  font-size: 15px;
  opacity: 0;
  transform: translateY(-20px);
  transition: opacity 0.4s ease, transform 0.4s ease;
  z-index: 9999;
}
.toast.show {
  opacity: 1;
  transform: translateY(0);
}
.toast.error {
  background: #ef4444;
}
`;
document.head.appendChild(style);

/* Student Form Validation */
function validateStudentForm() {
  const rollNo = document.getElementById("rollNo").value.trim();
  const classSelect = document.getElementById("classSelect").value;
  const section = document.querySelector('input[name="section"]:checked');

  if (!rollNo.match(/^[0-9]+$/)) {
    showToast("Roll Number must be numeric.", "error");
    return false;
  }
  if (!classSelect) {
    showToast("Please select a class.", "error");
    return false;
  }
  if (!section) {
    showToast("Please select a section.", "error");
    return false;
  }

  showToast("Student login successful!", "success");
  setTimeout(() => window.location.href = "student_dashboard.html", 1000);
  return false;
}

/* Teacher Form Validation */
function validateTeacherForm() {
  const teacherId = document.getElementById("teacherId").value.trim();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!teacherId.match(/^T[0-9]{3}$/)) {
    showToast("Teacher ID must start with 'T' followed by 3 digits (e.g., T123).", "error");
    return false;
  }
  if (username.length < 3) {
    showToast("Username must be at least 3 characters.", "error");
    return false;
  }
  if (password.length < 5) {
    showToast("Password must be at least 5 characters.", "error");
    return false;
  }

  showToast("Teacher login successful!", "success");
  setTimeout(() => window.location.href = "teacher_dashboard.html", 1000);
  return false;
}
