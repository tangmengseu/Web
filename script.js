/* ==========================================================
   កំណត់ចំណាំ៖ ឯកសារនេះគ្រប់គ្រងមុខងារចុចតូចៗលើទំព័រ។
   ផ្នែក Login និង Sign-up បច្ចុប្បន្នគ្រាន់តែជា Demo បង្ហាញសារប៉ុណ្ណោះ
   មិនទាន់មានប្រព័ន្ធផ្ទៀងផ្ទាត់គណនីពិតប្រាកដទេ។
   ========================================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const loginForm = document.getElementById("loginForm");
const formMessage = document.getElementById("formMessage");
const signupLink = document.getElementById("signupLink");

/* ម៉ឺនុយទូរស័ព្ទ៖ ចុចលើរូបបន្ទាត់បី (hamburger) ដើម្បីបើក ឬបិទម៉ឺនុយ */
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

/* លើទូរស័ព្ទ៖ បិទម៉ឺនុយដោយស្វ័យប្រវត្តិ ក្រោយពេលចុចលើ link ណាមួយ */
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

/* ស្វែងរក (DEMO)៖ ស្វែងរកតែពាក្យដែលមានស្រាប់លើទំព័រនេះប៉ុណ្ណោះ
   មិនស្វែងរកលើអ៊ីនធឺណិត ឬ Database ធំទេ។ */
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

/* ចូលគណនី (DEMO)៖ ពិនិត្យមើលថាបានបំពេញ Email និង Password រួចរាល់ ហើយបង្ហាញសារ។
   សំខាន់៖ មិនទាន់ផ្ញើទិន្នន័យទៅកាន់ Server ពិតប្រាកដទេ។
   បើចង់ឱ្យ Login ពិត ត្រូវភ្ជាប់ Backend និងប្រើ HTTPS។ */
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

/* ចុះឈ្មោះគណនី (DEMO)៖ អនាគតអាចប្តូរទៅភ្ជាប់ទំព័រ Sign-up ឬ Backend ពិតប្រាកដ */
signupLink.addEventListener("click", (event) => {
  event.preventDefault();
  formMessage.textContent = "Sign-up is not connected yet. Add a registration page or backend to enable it.";
});
