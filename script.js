// Dark mode toggle
const themeToggleBtn = document.getElementById("themeToggle");
themeToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  if (document.body.classList.contains("dark-mode")) {
    themeToggleBtn.textContent = "☀️";
  } else {
    themeToggleBtn.textContent = "🌙";
  }
});

// Login / Register toggle UI
const loginForm = document.querySelector(".login-form");
const registerForm = document.querySelector(".register-form");
const toRegister = document.getElementById("toRegister");
const toLogin = document.getElementById("toLogin");
const loginMessage = document.getElementById("loginMessage");

toRegister.addEventListener("click", (e) => {
  e.preventDefault();
  loginForm.classList.add("hide");
  registerForm.classList.remove("hide");
  loginMessage.textContent = "";
});
toLogin.addEventListener("click", (e) => {
  e.preventDefault();
  registerForm.classList.add("hide");
  loginForm.classList.remove("hide");
  loginMessage.textContent = "";
});

// Register button
document.getElementById("registerBtn").addEventListener("click", async (e) => {
  e.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value;

  const res = await registerUser(name, email, password);
  if (res.success) {
    loginMessage.style.color = "green";
    loginMessage.textContent = "Registered successfully! Please login.";
    registerForm.classList.add("hide");
    loginForm.classList.remove("hide");
  } else {
    loginMessage.style.color = "red";
    loginMessage.textContent = res.error;
  }
});

// Login button
document.getElementById("loginBtn").addEventListener("click", async (e) => {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  const res = await loginUser(email, password);
  if (res.success) {
    loginMessage.style.color = "green";
    loginMessage.textContent = "Login successful!";
    // আপনি এখানে login এর পর UI পরিবর্তন করতে পারো — যেমন user dashboard দেখানো ইত্যাদি
  } else {
    loginMessage.style.color = "red";
    loginMessage.textContent = res.error;
  }
});

// Contact form submission
document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    document.getElementById("formMessage").style.color = "red";
    document.getElementById("formMessage").textContent = "Please fill in all fields.";
    return;
  }

  const res = await saveContactMessage(name, email, message);
  if (res.success) {
    document.getElementById("formMessage").style.color = "green";
    document.getElementById("formMessage").textContent = "Message sent successfully!";
    document.getElementById("contactForm").reset();
  } else {
    document.getElementById("formMessage").style.color = "red";
    document.getElementById("formMessage").textContent = res.error;
  }
});
