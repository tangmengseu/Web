/* ==========================================================
   MENGSEU WEBSITE — JAVASCRIPT
   This file handles small interactive behaviors.
   The login is only a demo; it does not authenticate accounts.
   ========================================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const loginForm = document.getElementById("loginForm");
const formMessage = document.getElementById("formMessage");
const signupLink = document.getElementById("signupLink");

/* MOBILE MENU: clicking the hamburger icon shows/hides navigation. */
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

/* On mobile, close the menu after a navigation link is clicked. */
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

/* SEARCH DEMO: finds matching text on this page only.
   It does not search the whole internet or a website database. */
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const term = searchInput.value.trim();

  if (!term) {
    searchInput.focus();
    return;
  }

  const searchableText = document.body.innerText.toLowerCase();
  if (searchableText.includes(term.toLowerCase())) {
    const match = [...document.querySelectorAll("h1, h2, p, a, nav")].find((el) =>
      el.innerText.toLowerCase().includes(term.toLowerCase())
    );
    if (match) match.scrollIntoView({ behavior: "smooth", block: "center" });
  } else {
    alert(`No matching text found for “${term}”.`);
  }
});

/* LOGIN DEMO: validates that fields are filled, then shows a message.
   IMPORTANT: This does not send credentials to a server.
   For a real login, build/connect a secure backend and use HTTPS. */
loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!email || !password) {
    formMessage.textContent = "Please enter your email and password.";
    return;
  }
  formMessage.textContent = "Demo form only. Connect a secure backend to enable real login.";
});

/* SIGN-UP DEMO: replace this behavior with a real registration page later. */
signupLink.addEventListener("click", (event) => {
  event.preventDefault();
  formMessage.textContent = "Sign-up is not connected yet. Add a registration page or backend to enable it.";
});
