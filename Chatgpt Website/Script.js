document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("loginBtn");
  const profilePic = document.getElementById("profilePic");

  const userType = localStorage.getItem("userType");
  const loggedIn = localStorage.getItem("loggedIn");

  if (loggedIn === "true") {
    if (loginBtn) loginBtn.classList.add("hidden");
    if (profilePic) profilePic.classList.remove("hidden");
  }

  // Handle login form
  const form = document.getElementById("loginForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const userType = document.getElementById("userType").value;
      localStorage.setItem("loggedIn", "true");
      localStorage.setItem("userType", userType);

      if (userType === "student") {
        window.location.href = "recruitment-student.html";
      } else if (userType === "staff") {
        window.location.href = "recruitment-staff.html";
      } else {
        window.location.href = "index.html";
      }
    });
  }
});
