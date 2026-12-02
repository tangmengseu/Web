/* ==========================================================
   ចាប់យកធាតុ (Elements) ពីក្នុង index.html មកគ្រប់គ្រង
   ========================================================== */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const loginForm = document.getElementById("loginForm");
const formMessage = document.getElementById("formMessage");
const signupLink = document.getElementById("signupLink");

/* ១. មុខងារបើក ឬបិទម៉ឺនុយនៅលើអេក្រង់ទូរស័ព្ទ */
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

/* ២. ពេលចុចលើ Tab ណាមួយ (Home, About...) ឱ្យបិទម៉ឺនុយទូរស័ព្ទដោយស្វ័យប្រវត្តិ */
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

/* ៣. មុខងារស្វែងរកពាក្យ (Search) ដែលមាននៅលើទំព័រវេបសាយនេះ */
searchForm.addEventListener("submit", (event) => {
  event.preventDefault(); // ការពារកុំឱ្យទំព័រ Refresh ពេលចុច Search
  const term = searchInput.value.trim();

  // បើមិនទាន់វាយពាក្យស្វែងរកទេ ឱ្យដាក់ Cursor ចូលក្នុងប្រអប់ស្វែងរក
  if (!term) {
    searchInput.focus();
    return;
  }

  // ពិនិត្យមើលថាតើពាក្យដែលស្វែងរកមាននៅលើទំព័រនេះដែរឬទេ
  const searchableText = document.body.innerText.toLowerCase();
  if (searchableText.includes(term.toLowerCase())) {
    const match = [...document.querySelectorAll("h1, h2, h3, p, li, a")].find((el) =>
      el.innerText.toLowerCase().includes(term.toLowerCase())
    );
    // បើរកឃើញ ឱ្យរំកិលទៅកាន់ទីតាំងអក្សរនោះដោយរលូន
    if (match) match.scrollIntoView({ behavior: "smooth", block: "center" });
  } else {
    // បើរកមិនឃើញ បង្ហាញសារប្រាប់អ្នកប្រើប្រាស់
    alert(`រកមិនឃើញពាក្យ “${term}” នៅលើទំព័រនេះទេ។`);
  }
});

/* ៤. មុខងារពេលចុចប៊ូតុង Login (បច្ចុប្បន្នជាទម្រង់សាកល្បង Demo) */
loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!email || !password) {
    formMessage.textContent = "សូមបញ្ចូលអ៊ីមែល និងលេខសម្ងាត់របស់អ្នក។";
    return;
  }
  formMessage.textContent = "នេះជាទម្រង់សាកល្បង (Demo)។ សូមទាក់ទងទំព័រ Facebook សាលាដើម្បីចុះឈ្មោះផ្ទាល់។";
});

/* ៥. មុខងារពេលចុចលើពាក្យ "ចុះឈ្មោះទីនេះ" (Sign up) */
signupLink.addEventListener("click", (event) => {
  event.preventDefault();
  formMessage.textContent = "សូមចុចលើប៊ូតុង Facebook ខាងក្រោម ដើម្បីផ្ញើសារចុះឈ្មោះចូលរៀនផ្ទាល់ជាមួយសាលា។";
});