
document.addEventListener("DOMContentLoaded", async function () {

  // ==========================================
  // 1. CEK KONEKSI SUPABASE
  // ==========================================

  const db = window.rtSupabase;

  if (!db) {
    alert("Koneksi Supabase belum tersedia. Periksa supabase.js.");
    return;
  }

  // ==========================================
  // 2. ELEMENT UTAMA
  // ==========================================

  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");
  const menuToggle = document.getElementById("menuToggle");
  const closeSidebar = document.getElementById("closeSidebar");
  const breadcrumbTitle = document.getElementById("breadcrumbTitle");

  const navLinks = document.querySelectorAll(".nav-link");
  const pages = document.querySelectorAll(".page-section");
  const quickButtons = document.querySelectorAll("[data-go]");

  // ==========================================
  // 3. STYLE LOGIN
  // ==========================================

  const loginStyle = document.createElement("style");

  loginStyle.textContent = `
    #rt-auth-screen {
      position: fixed;
      inset: 0;
      z-index: 99999;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background: #F8F6F3;
      font-family: Arial, sans-serif;
    }

    .rt-login-card {
      width: 100%;
      max-width: 420px;
      padding: 38px;
      background: white;
      border: 1px solid #E9E2DC;
      border-radius: 16px;
      box-shadow: 0 12px 40px rgba(53,45,45,.08);
    }

    .rt-login-brand {
      color: #8F2936;
      font-size: 27px;
      font-weight: 700;
      margin-bottom: 8px;
    }

    .rt-login-subtitle {
      color: #8b777c;
      font-size: 13px;
      margin-bottom: 30px;
    }

    .rt-login-label {
      display: block;
      margin: 16px 0 7px;
      color: #352D2D;
      font-size: 13px;
      font-weight: 600;
    }

    .rt-login-input {
      width: 100%;
      box-sizing: border-box;
      padding: 13px 14px;
      border: 1px solid #E9E2DC;
      border-radius: 8px;
      font-size: 14px;
      outline: none;
    }

    .rt-login-input:focus {
      border-color: #8F2936;
    }

    .rt-login-button {
      width: 100%;
      margin-top: 24px;
      padding: 14px;
      border: none;
      border-radius: 8px;
      background: #8F2936;
      color: white;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
    }

    .rt-login-button:disabled {
      opacity: .6;
      cursor: wait;
    }

    #rt-login-message {
      margin-top: 14px;
      color: #8F2936;
      font-size: 13px;
      line-height: 1.5;
    }

    #rt-user-info {
      padding: 12px;
      color: #8b777c;
      font-size: 12px;
      line-height: 1.6;
    }

    #rt-logout-button {
      width: calc(100% - 24px);
      margin: 8px 12px 16px;
      padding: 10px;
      border: 1px solid #E9E2DC;
      border-radius: 8px;
      background: white;
      color: #8F2936;
      cursor: pointer;
    }
  `;

  document.head.appendChild(loginStyle);

  // ==========================================
  // 4. BUAT HALAMAN LOGIN
  // ==========================================

  const loginScreen = document.createElement("div");

  loginScreen.id = "rt-auth-screen";

  loginScreen.innerHTML = `
    <div class="rt-login-card">

      <div class="rt-login-brand">
        Ruang-Tertib
      </div>

      <div class="rt-login-subtitle">
        Organized Documents, Simplified Workflow.
        <br><br>
        Silakan login untuk melanjutkan.
      </div>

      <form id="rt-login-form">

        <label class="rt-login-label">
          Email
        </label>

        <input
          type="email"
          id="rt-login-email"
          class="rt-login-input"
          placeholder="Masukkan email"
          autocomplete="username"
          required
        >

        <label class="rt-login-label">
          Password
        </label>

        <input
          type="password"
          id="rt-login-password"
          class="rt-login-input"
          placeholder="Masukkan password"
          autocomplete="current-password"
          required
        >

        <button
          type="submit"
          id="rt-login-button"
          class="rt-login-button"
        >
          Login
        </button>

        <div id="rt-login-message"></div>

      </form>
    </div>
  `;

  document.body.appendChild(loginScreen);

  const loginForm = document.getElementById("rt-login-form");
  const loginMessage = document.getElementById("rt-login-message");
  const loginButton = document.getElementById("rt-login-button");

  // ==========================================
  // 5. FORMAT TANGGAL
  // ==========================================

  const dateElement = document.getElementById("currentDate");

  if (dateElement) {
    dateElement.textContent = new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(new Date());
  }

  // ==========================================
  // 6. NAVIGASI SIDEBAR
  // ==========================================

  function closeMobileSidebar() {
    if (sidebar) sidebar.classList.remove("open");
    if (overlay) overlay.classList.remove("show");
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      if (sidebar) sidebar.classList.add("open");
      if (overlay) overlay.classList.add("show");
    });
  }

  if (closeSidebar) {
    closeSidebar.addEventListener("click", closeMobileSidebar);
  }

  if (overlay) {
    overlay.addEventListener("click", closeMobileSidebar);
  }

  function navigateTo(pageName) {

    const selectedLink = document.querySelector(
      '.nav-link[data-page="' + pageName + '"]'
    );

    if (!selectedLink || selectedLink.hidden) return;

    navLinks.forEach(function (link) {
      link.classList.remove("active");
    });

    selectedLink.classList.add("active");

    pages.forEach(function (page) {
      page.classList.remove("active");
    });

    const selectedPage = document.getElementById("page-" + pageName);

    if (selectedPage && !selectedPage.hidden) {
      selectedPage.classList.add("active");
    }

    const title = selectedLink.querySelector("span");

    if (breadcrumbTitle && title) {
      breadcrumbTitle.textContent = title.textContent;
    }

    history.replaceState(null, "", "#" + pageName);

    closeMobileSidebar();

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      navigateTo(link.dataset.page);
    });
  });

  quickButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      navigateTo(button.dataset.go);
    });
  });

  // ==========================================
  // 7. PEMBATASAN MENU BERDASARKAN ROLE
  // ==========================================

  function applyRolePermissions(role) {

    const permissions = {
      admin: [
        "dashboard",
        "generate-ba",
        "external-upload",
        "document-library",
        "signature-center",
        "business-unit",
        "folder-management",
        "settings"
      ],

      pembuat_ba: [
        "dashboard",
        "generate-ba",
        "external-upload",
        "document-library",
        "signature-center"
      ],

      viewer: [
        "dashboard",
        "document-library"
      ]
    };

    const allowedPages = permissions[role] || [];

    navLinks.forEach(function (link) {
      const allowed = allowedPages.includes(link.dataset.page);
      link.hidden = !allowed;
    });

    pages.forEach(function (page) {
      const pageName = page.id.replace("page-", "");
      page.hidden = !allowedPages.includes(pageName);
    });

    quickButtons.forEach(function (button) {
      button.hidden = !allowedPages.includes(button.dataset.go);
    });

    return allowedPages;
  }

  // ==========================================
  // 8. TAMPILKAN INFORMASI USER + LOGOUT
  // ==========================================

  function setupUserInfo(user, profile) {

    let userInfo = document.getElementById("rt-user-info");

    if (!userInfo && sidebar) {
      userInfo = document.createElement("div");
      userInfo.id = "rt-user-info";
      sidebar.appendChild(userInfo);
    }

    if (userInfo) {
      const roleNames = {
        admin: "Administrator",
        pembuat_ba: "Pembuat BA",
        viewer: "Viewer"
      };

      userInfo.textContent =
        (profile.full_name || user.email) +
        " | " +
        (roleNames[profile.role] || profile.role);
    }

    let logoutButton = document.getElementById("rt-logout-button");

    if (!logoutButton && sidebar) {
      logoutButton = document.createElement("button");
      logoutButton.id = "rt-logout-button";
      logoutButton.textContent = "Keluar / Logout";
      sidebar.appendChild(logoutButton);

      logoutButton.addEventListener("click", async function () {

        const confirmed = confirm("Apakah kamu yakin ingin logout?");

        if (!confirmed) return;

        const { error } = await db.auth.signOut();

        if (error) {
          alert("Gagal logout: " + error.message);
        }
      });
    }
  }

  // ==========================================
  // 9. CEK PROFIL DAN ROLE USER
  // ==========================================

  async function loadUserProfile(user) {

    const { data, error } = await db
      .from("profiles")
      .select("full_name, role")
      .eq("id", user.id)
      .single();

    if (error || !data) {
      throw new Error(
        "Profil pengguna tidak ditemukan. Hubungi Admin."
      );
    }

    if (!["admin", "pembuat_ba", "viewer"].includes(data.role)) {
      throw new Error("Role pengguna tidak valid.");
    }

    return data;
  }

  // ==========================================
  // 10. TAMPILKAN APLIKASI SETELAH LOGIN
  // ==========================================

  async function showApplication(user) {

    try {

      const profile = await loadUserProfile(user);

      const allowedPages = applyRolePermissions(profile.role);

      setupUserInfo(user, profile);

      loginScreen.style.display = "none";

      const requestedPage = window.location.hash.replace("#", "");

      const initialPage = allowedPages.includes(requestedPage)
        ? requestedPage
        : "dashboard";

      navigateTo(initialPage);

      if (window.lucide) {
        window.lucide.createIcons();
      }

    } catch (error) {

      loginScreen.style.display = "flex";

      loginMessage.textContent = error.message;

      await db.auth.signOut();

    }
  }

  // ==========================================
  // 11. LOGIN EMAIL + PASSWORD
  // ==========================================

  loginForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    loginButton.disabled = true;
    loginButton.textContent = "Memeriksa...";
    loginMessage.textContent = "";

    const email = document
      .getElementById("rt-login-email")
      .value.trim();

    const password = document
      .getElementById("rt-login-password")
      .value;

    const { data, error } = await db.auth.signInWithPassword({
      email: email,
      password: password
    });

    if (error) {

      loginMessage.textContent =
        "Login gagal. Periksa email dan password kamu.";

      loginButton.disabled = false;
      loginButton.textContent = "Login";

      return;
    }

    loginButton.textContent = "Berhasil login...";

    await showApplication(data.user);

    loginButton.disabled = false;
    loginButton.textContent = "Login";

  });

  // ==========================================
  // 12. CEK SESSION SAAT HALAMAN DIBUKA
  // ==========================================

  const {
    data: { session },
    error
  } = await db.auth.getSession();

  if (error) {
    loginMessage.textContent = "Gagal memeriksa sesi login.";
  }

  if (session && session.user) {
    await showApplication(session.user);
  }

  // ==========================================
  // 13. PANTAU PERUBAHAN SESSION
  // ==========================================

  db.auth.onAuthStateChange(function (event, session) {

    if (event === "SIGNED_OUT" || !session) {

      loginScreen.style.display = "flex";

      loginForm.reset();
      loginMessage.textContent = "";

      if (loginButton) {
        loginButton.disabled = false;
        loginButton.textContent = "Login";
      }

      return;
    }

  });

});
