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


/* ៤. Login with Cloudflare D1 Database */

const API_URL = "https://web-api.mengsuetang.workers.dev";

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!email || !password) {
    formMessage.textContent = "សូមបញ្ចូលអ៊ីមែល និងលេខសម្ងាត់របស់អ្នក។";
    return;
  }

  formMessage.textContent = "កំពុងពិនិត្យគណនីរបស់អ្នក...";

  const loginButton = loginForm.querySelector('button[type="submit"]');

  if (loginButton) loginButton.disabled = true;

  try {
    const response = await fetch(`${API_URL}/api/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: email,
        password: password
      })
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      formMessage.textContent =
        "អ៊ីមែល ឬលេខសម្ងាត់មិនត្រឹមត្រូវទេ។ សូមព្យាយាមម្ដងទៀត។";
      return;
    }

    // Save login session for this browser tab
    sessionStorage.setItem("authToken", data.token);
    sessionStorage.setItem("authUser", JSON.stringify(data.user));

    formMessage.textContent =
      `សូមស្វាគមន៍ ${data.user.name}! អ្នកបានចូលគណនីជោគជ័យ។`;

  } catch (error) {
    console.error("LOGIN ERROR:", error);

    formMessage.textContent =
      "មានបញ្ហាក្នុងការភ្ជាប់ប្រព័ន្ធ។ សូមព្យាយាមម្ដងទៀត។";

  } finally {
    if (loginButton) loginButton.disabled = false;
  }
});


/* ៥. មុខងារពេលចុចលើពាក្យ "ចុះឈ្មោះទីនេះ" (Sign up) */
signupLink.addEventListener("click", (event) => {
  event.preventDefault();
  formMessage.textContent = "សូមចុចលើប៊ូតុង Facebook ខាងក្រោម ដើម្បីផ្ញើសារចុះឈ្មោះចូលរៀនផ្ទាល់ជាមួយសាលា។";
});
