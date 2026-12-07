/* CamLeader International Academy - Cloudflare Email OTP frontend */
const API_URL = "https://web-api.mengsuetang.workers.dev";

// Navigation menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Search within this page
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
if (searchForm && searchInput) {
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const term = searchInput.value.trim();
    if (!term) return searchInput.focus();
    const match = [...document.querySelectorAll("h1, h2, h3, p, li, a")]
      .find((el) => el.innerText.toLowerCase().includes(term.toLowerCase()));
    if (match) match.scrollIntoView({ behavior: "smooth", block: "center" });
    else alert(`រកមិនឃើញពាក្យ “${term}” នៅលើទំព័រនេះទេ។`);
  });
}

// Authentication elements
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const otpForm = document.getElementById("otpForm");
const formMessage = document.getElementById("formMessage");
const accessForms = document.getElementById("accessForms");
const dashboard = document.getElementById("studentDashboard");
const showLoginButton = document.getElementById("showLogin");
const showRegisterButton = document.getElementById("showRegister");
const otpInstructions = document.getElementById("otpInstructions");
const otpCodeInput = document.getElementById("otpCode");

let pendingEmail = "";
let pendingPurpose = ""; // "registration" or "login"

function showMessage(message, isError = false) {
  if (!formMessage) return;
  formMessage.textContent = message || "";
  formMessage.classList.toggle("error", Boolean(isError));
}

async function apiRequest(path, { method = "POST", body, token } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    ...(body ? { body: JSON.stringify(body) } : {})
  });
  let data;
  try { data = await response.json(); }
  catch { throw new Error("ម៉ាស៊ីនមេបានឆ្លើយតបមិនត្រឹមត្រូវ។ សូមព្យាយាមម្ដងទៀត។"); }
  if (!response.ok || !data.success) {
    throw new Error(data.message || `Request failed (${response.status})`);
  }
  return data;
}

function setBusy(form, busy, busyText) {
  const button = form?.querySelector('button[type="submit"]');
  if (!button) return;
  if (busy) {
    button.dataset.originalText = button.textContent;
    button.textContent = busyText;
    button.disabled = true;
  } else {
    button.textContent = button.dataset.originalText || button.textContent;
    button.disabled = false;
  }
}

function switchAuthView(view) {
  if (loginForm) loginForm.hidden = view !== "login";
  if (registerForm) registerForm.hidden = view !== "register";
  if (otpForm) otpForm.hidden = view !== "otp";
  if (showLoginButton) showLoginButton.classList.toggle("active", view === "login");
  if (showRegisterButton) showRegisterButton.classList.toggle("active", view === "register");
  showMessage("");
}

function saveSession(data) {
  sessionStorage.setItem("authToken", data.token);
  sessionStorage.setItem("authUser", JSON.stringify(data.user));
  renderDashboard(data.user);
}

function renderDashboard(user) {
  if (accessForms) accessForms.hidden = true;
  if (dashboard) dashboard.hidden = false;
  document.getElementById("studentName").textContent = user.name || "Student";
  document.getElementById("studentEmail").textContent = user.email || "—";
  document.getElementById("studentPhone").textContent = user.phone || "—";
  document.getElementById("studentEducation").textContent = user.educationLevel || "—";
  document.getElementById("studentLanguage").textContent = user.classLanguage || "—";
  showMessage("អ្នកបានចូលគណនីជោគជ័យ។");
}

function clearSession() {
  sessionStorage.removeItem("authToken");
  sessionStorage.removeItem("authUser");
  if (dashboard) dashboard.hidden = true;
  if (accessForms) accessForms.hidden = false;
  pendingEmail = "";
  pendingPurpose = "";
  if (loginForm) loginForm.reset();
  if (registerForm) registerForm.reset();
  if (otpForm) otpForm.reset();
  switchAuthView("login");
}

// Switch between student login and registration
showLoginButton?.addEventListener("click", () => switchAuthView("login"));
showRegisterButton?.addEventListener("click", () => switchAuthView("register"));

// Login: request a login OTP
loginForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  if (!email) return showMessage("សូមបញ្ចូលអ៊ីមែលរបស់អ្នក។", true);
  setBusy(loginForm, true, "កំពុងផ្ញើកូដ...");
  showMessage("កំពុងស្នើសុំលេខកូដចូល...");
  try {
    const data = await apiRequest("/api/login-code", { body: { email } });
    pendingEmail = email;
    pendingPurpose = "login";
    otpInstructions.textContent = data.message + " ប្រសិនបើគណនីរបស់អ្នកបានផ្ទៀងផ្ទាត់រួច សូមពិនិត្យអ៊ីមែល និងបញ្ចូលលេខកូដ ៦ ខ្ទង់។";
    switchAuthView("otp");
    showMessage("សំណើបានដំណើរការ។ សូមពិនិត្យប្រអប់អ៊ីមែលរបស់អ្នក។");
    otpCodeInput.focus();
  } catch (error) {
    showMessage(error.message, true);
  } finally { setBusy(loginForm, false); }
});

// Registration: create/update unverified student and send registration OTP
registerForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const body = {
    name: document.getElementById("registerName").value.trim(),
    email: document.getElementById("registerEmail").value.trim().toLowerCase(),
    phone: document.getElementById("registerPhone").value.trim(),
    educationLevel: document.getElementById("educationLevel").value.trim(),
    classLanguage: document.getElementById("classLanguage").value
  };
  setBusy(registerForm, true, "កំពុងចុះឈ្មោះ...");
  showMessage("កំពុងរក្សាទុកព័ត៌មាន និងផ្ញើលេខកូដ...");
  try {
    const data = await apiRequest("/api/register", { body });
    pendingEmail = body.email;
    pendingPurpose = "registration";
    otpInstructions.textContent = "យើងបានផ្ញើលេខកូដផ្ទៀងផ្ទាត់ទៅ " + pendingEmail + ". លេខកូដមានសុពលភាព ៥ នាទី។";
    switchAuthView("otp");
    showMessage(data.message || "សូមពិនិត្យអ៊ីមែលរបស់អ្នក។");
    otpCodeInput.focus();
  } catch (error) {
    showMessage(error.message, true);
  } finally { setBusy(registerForm, false); }
});

// Verify either registration OTP or login OTP
otpForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const code = otpCodeInput.value.trim();
  if (!/^\d{6}$/.test(code)) return showMessage("សូមបញ្ចូលលេខកូដ ៦ ខ្ទង់។", true);
  const path = pendingPurpose === "registration" ? "/api/verify-code" : "/api/verify-login";
  setBusy(otpForm, true, "កំពុងផ្ទៀងផ្ទាត់...");
  showMessage("កំពុងផ្ទៀងផ្ទាត់លេខកូដ...");
  try {
    const data = await apiRequest(path, { body: { email: pendingEmail, code } });
    saveSession(data);
    pendingEmail = "";
    pendingPurpose = "";
  } catch (error) {
    showMessage(error.message, true);
  } finally { setBusy(otpForm, false); }
});

// Resend OTP using the matching backend route
 document.getElementById("resendCode")?.addEventListener("click", async () => {
  if (!pendingEmail || !pendingPurpose) return;
  const path = pendingPurpose === "registration" ? "/api/send-code" : "/api/login-code";
  const resendButton = document.getElementById("resendCode");
  resendButton.disabled = true;
  showMessage("កំពុងផ្ញើលេខកូដថ្មី...");
  try {
    const data = await apiRequest(path, { body: { email: pendingEmail } });
    showMessage(data.message || "សំណើផ្ញើកូដថ្មីបានដំណើរការ។");
  } catch (error) {
    showMessage(error.message, true);
  } finally {
    resendButton.disabled = false;
  }
});

document.getElementById("backToEmail")?.addEventListener("click", () => {
  pendingEmail = "";
  pendingPurpose = "";
  switchAuthView("login");
});

// Logout: revoke the server session, then clear this browser session
 document.getElementById("logoutButton")?.addEventListener("click", async () => {
  const token = sessionStorage.getItem("authToken");
  try {
    if (token) await apiRequest("/api/logout", { body: {}, token });
  } catch (error) {
    console.warn("Logout request failed; clearing local session anyway.", error);
  }
  clearSession();
  showMessage("អ្នកបានចាកចេញពីគណនីហើយ។");
});

// Restore and validate an existing tab session on page load
(async function restoreSession() {
  const token = sessionStorage.getItem("authToken");
  if (!token) return;
  try {
    const data = await apiRequest("/api/me", { method: "GET", token });
    sessionStorage.setItem("authUser", JSON.stringify(data.user));
    renderDashboard(data.user);
  } catch {
    clearSession();
    showMessage("សម័យចូលប្រើប្រាស់ផុតកំណត់ហើយ។ សូមចូលម្ដងទៀត។", true);
  }
})();
