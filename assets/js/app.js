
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
  // 10A. PENGATURAN TEMPLATE BA CYCLE COUNT
  // ==========================================

  const ccOpeningText = document.getElementById("ccOpeningText");
  const ccTransitionText = document.getElementById("ccTransitionText");
  const ccClosingText = document.getElementById("ccClosingText");
  const ccSaveButton = document.getElementById("saveCycleCountTemplate");
  const ccTemplateMessage = document.getElementById("ccTemplateMessage");

  let activeTemplateRole = null;
  let activeTemplateUserId = null;

  // Memuat template dari Supabase
  async function loadCycleCountTemplate(role, userId) {

    activeTemplateRole = role;
    activeTemplateUserId = userId;

    // Pastikan elemen Settings tersedia
    if (
      !ccOpeningText ||
      !ccTransitionText ||
      !ccClosingText ||
      !ccSaveButton
    ) return;

    const isAdmin = role === "admin";

    // Hanya Admin yang dapat mengedit
    ccOpeningText.readOnly = !isAdmin;
    ccTransitionText.readOnly = !isAdmin;
    ccClosingText.readOnly = !isAdmin;
    ccSaveButton.hidden = !isAdmin;

    if (ccTemplateMessage) {
      ccTemplateMessage.textContent = "Memuat template...";
    }

    const { data, error } = await db
      .from("ba_templates")
      .select("opening_text, transition_text, closing_text")
      .eq("template_code", "cycle_count")
      .maybeSingle();

    if (error) {
      console.error("Gagal memuat template Cycle Count:", error);

      if (ccTemplateMessage) {
        ccTemplateMessage.textContent =
          "Gagal memuat template: " + error.message;
      }

      return;
    }

    if (!data) {
      if (ccTemplateMessage) {
        ccTemplateMessage.textContent =
          "Template Cycle Count belum tersedia.";
      }

      return;
    }

    ccOpeningText.value = data.opening_text || "";
    ccTransitionText.value = data.transition_text || "";
    ccClosingText.value = data.closing_text || "";

    if (ccTemplateMessage) {
      ccTemplateMessage.textContent = isAdmin
        ? "Template berhasil dimuat. Kamu dapat mengubah teks."
        : "Template berhasil dimuat. Mode hanya baca.";
    }
  }

  // Simpan perubahan template oleh Admin
  if (ccSaveButton) {

    ccSaveButton.addEventListener("click", async function () {

      if (activeTemplateRole !== "admin") {
        alert("Hanya Admin yang dapat mengubah template.");
        return;
      }

      const openingText = ccOpeningText.value.trim();
      const transitionText = ccTransitionText.value.trim();
      const closingText = ccClosingText.value.trim();

      if (!openingText || !transitionText || !closingText) {
        if (ccTemplateMessage) {
          ccTemplateMessage.textContent =
            "Semua kolom teks wajib diisi.";
        }

        return;
      }

      ccSaveButton.disabled = true;
      ccSaveButton.textContent = "Menyimpan...";

      if (ccTemplateMessage) {
        ccTemplateMessage.textContent = "";
      }

      try {

        const { error } = await db
          .from("ba_templates")
          .update({
            opening_text: openingText,
            transition_text: transitionText,
            closing_text: closingText,
            updated_at: new Date().toISOString(),
            updated_by: activeTemplateUserId
          })
          .eq("template_code", "cycle_count");

        if (error) throw error;

        if (ccTemplateMessage) {
          ccTemplateMessage.textContent =
            "Template BA Cycle Count berhasil disimpan.";
        }

      } catch (error) {

        console.error("Simpan template Cycle Count:", error);

        if (ccTemplateMessage) {
          ccTemplateMessage.textContent =
            "Gagal menyimpan template: " + error.message;
        }

      } finally {

        ccSaveButton.disabled = false;
        ccSaveButton.textContent = "Simpan Perubahan";

      }

    });

  }
  
// ==========================================
// LOAD BUSINESS UNIT UNTUK GENERATE BA
// ==========================================
async function loadCycleCountBusinessUnits() {
  const select = document.getElementById('ccBusinessUnit');

  if (!select) return;

  select.innerHTML = '<option value="">Memuat Business Unit...</option>';
  select.disabled = true;

  try {
    const { data, error } = await window.rtSupabase
      .from('business_units')
      .select('id, name')
      .eq('is_active', true)
      .order('name', { ascending: true });

    if (error) throw error;

    select.innerHTML = '<option value="">Pilih Business Unit</option>';

    if (!data || data.length === 0) {
      select.innerHTML = '<option value="">Belum ada Business Unit aktif</option>';
      return;
    }

    data.forEach(function (bu) {
      const option = document.createElement('option');
      option.value = bu.id;
      option.textContent = bu.name;
      select.appendChild(option);
    });

    select.disabled = false;

  } catch (error) {
    console.error('Gagal memuat Business Unit:', error);

    select.innerHTML =
      '<option value="">Gagal memuat Business Unit</option>';

    select.disabled = false;
  }
}

/* ==========================================
   CYCLE COUNT - EXCEL UPLOAD
========================================== */

let ccWorkbook = null;
let ccExcelData = [];
let ccBAData = null;
let ccSelectedWorksheet = "";

const ccExcelFileInput = document.getElementById("ccExcelFile");
const ccWorksheetSelect = document.getElementById("ccWorksheet");
const ccExcelFileInfo = document.getElementById("ccExcelFileInfo");
const ccPreviewButton = document.getElementById("ccPreviewButton");

// Ketika file Excel dipilih
if (ccExcelFileInput) {
  ccExcelFileInput.addEventListener("change", async function () {
    const file = this.files[0];

    ccWorkbook = null;
    ccExcelData = [];
    ccSelectedWorksheet = "";

    ccWorksheetSelect.innerHTML =
      '<option value="">Memuat worksheet...</option>';
    ccWorksheetSelect.disabled = true;
    ccPreviewButton.disabled = true;

    if (!file) {
      ccExcelFileInfo.textContent =
        "Belum ada file Excel yang dipilih.";
      return;
    }

    if (!window.XLSX) {
      ccExcelFileInfo.textContent =
        "Library Excel belum berhasil dimuat. Refresh halaman.";
      return;
    }

    try {
      const buffer = await file.arrayBuffer();

      ccWorkbook = XLSX.read(buffer, {
        type: "array"
      });

      ccWorksheetSelect.innerHTML =
        '<option value="">Pilih Worksheet</option>';

      ccWorkbook.SheetNames.forEach(function (sheetName) {
        const option = document.createElement("option");
        option.value = sheetName;
        option.textContent = sheetName;
        ccWorksheetSelect.appendChild(option);
      });

      ccWorksheetSelect.disabled = false;

      ccExcelFileInfo.textContent =
        "File berhasil dibaca: " + file.name +
        " (" + ccWorkbook.SheetNames.length +
        " worksheet ditemukan).";

      if (ccWorkbook.SheetNames.length === 1) {
        ccWorksheetSelect.value = ccWorkbook.SheetNames[0];
        ccWorksheetSelect.dispatchEvent(
          new Event("change")
        );
      }

    } catch (error) {
      console.error("Gagal membaca Excel:", error);

      ccExcelFileInfo.textContent =
        "Gagal membaca file Excel. Pastikan file tidak rusak.";
    }
  });
}

// Ketika worksheet dipilih
if (ccWorksheetSelect) {
  ccWorksheetSelect.addEventListener("change", function () {
    ccSelectedWorksheet = this.value;

    ccPreviewButton.disabled =
      !ccWorkbook || !ccSelectedWorksheet;

    ccExcelData = [];

    const previewCard = document.getElementById("ccPreviewCard");
    if (previewCard) previewCard.hidden = true;
  });
}

/* ==========================================
   CYCLE COUNT - PREVIEW & VALIDASI EXCEL
========================================== */

const ccExcelRangeInput = document.getElementById("ccExcelRange");
const ccPreviewCard = document.getElementById("ccPreviewCard");
const ccPreviewTable = document.getElementById("ccPreviewTable");
const ccPreviewMessage = document.getElementById("ccPreviewMessage");
const ccPreviewSummary = document.getElementById("ccPreviewSummary");
const ccGenerateButton = document.getElementById("ccGenerateButton");
const ccGenerateMessage = document.getElementById("ccGenerateMessage");

function ccNormalizeHeader(value) {
  return String(value || "")
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
}

function ccNumber(value) {
  if (typeof value === "number") return value;

  if (value === "" || value === null || value === undefined) {
    return 0;
  }

  const result = Number(
    String(value).replace(/,/g, "").trim()
  );

  return Number.isFinite(result) ? result : NaN;
}

function ccFormatNumber(value) {
  return new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 2
  }).format(value);
}

/* ==========================================
   CYCLE COUNT - DETAIL PLUS & MINUS
========================================== */

function ccRenderDetailTable(containerId, title, items) {
  const container = document.getElementById(containerId);

  if (!container) return;

  container.innerHTML = "";

  const heading = document.createElement("h4");
  heading.textContent = title;
  container.appendChild(heading);

  const wrapper = document.createElement("div");
  wrapper.className = "cc-preview-table-wrapper";

  const table = document.createElement("table");

  const thead = document.createElement("thead");
  const headerRow = document.createElement("tr");

  [
    "ARTIKEL",
    "DESC",
    "QTY",
    "VALUE",
    "GRAND VALUE"
  ].forEach(function (label) {
    const th = document.createElement("th");
    th.textContent = label;
    headerRow.appendChild(th);
  });

  thead.appendChild(headerRow);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");

  let grandTotal = 0;

  items.forEach(function (item) {
    grandTotal += item.totalValue;

    const tr = document.createElement("tr");

    const values = [
      item.article,
      item.description,
      ccFormatNumber(item.qty),
      ccFormatNumber(item.price),
      ccFormatNumber(item.totalValue)
    ];

    values.forEach(function (value) {
      const td = document.createElement("td");
      td.textContent = value;
      tr.appendChild(td);
    });

    tbody.appendChild(tr);
  });

  // Baris Grand Total
  const totalRow = document.createElement("tr");

  const totalLabel = document.createElement("td");
  totalLabel.colSpan = 4;
  totalLabel.textContent = "GRAND TOTAL";

  const totalValueCell = document.createElement("td");
  totalValueCell.textContent = ccFormatNumber(grandTotal);

  totalRow.appendChild(totalLabel);
  totalRow.appendChild(totalValueCell);

  tbody.appendChild(totalRow);

  table.appendChild(tbody);
  wrapper.appendChild(table);
  container.appendChild(wrapper);

  const count = document.createElement("p");
  count.textContent = "Jumlah artikel: " + items.length;
  container.appendChild(count);
}
function ccShowPreviewMessage(message, isError = false) {
  ccPreviewMessage.textContent = message;
  ccPreviewMessage.style.color = isError ? "#b42318" : "#276749";
}
/* ==========================================
   CYCLE COUNT - INFORMASI PENANDATANGAN
========================================== */

const ccSignerCount = document.getElementById("ccSignerCount");
const ccSignerFields = document.getElementById("ccSignerFields");
const ccBaDate = document.getElementById("ccBaDate");

// Isi tanggal hari ini menggunakan waktu lokal
function ccGetLocalDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

if (ccBaDate && !ccBaDate.value) {
  ccBaDate.value = ccGetLocalDate();
}
if (ccPreviewButton) {
  ccPreviewButton.addEventListener("click", function () {

    ccPreviewCard.hidden = false;
    ccPreviewTable.querySelector("thead").innerHTML = "";
    ccPreviewTable.querySelector("tbody").innerHTML = "";
    ccPreviewSummary.innerHTML = "";

    ccExcelData = [];

    if (!ccWorkbook || !ccSelectedWorksheet) {
      ccShowPreviewMessage(
        "Silakan pilih file dan worksheet terlebih dahulu.",
        true
      );
      return;
    }
// Membuat input penandatangan secara dinamis
function ccRenderSignerFields() {
  if (!ccSignerFields || !ccSignerCount) return;

  const count = Number(ccSignerCount.value);

  ccSignerFields.innerHTML = "";

  for (let i = 1; i <= count; i++) {

    const card = document.createElement("div");
    card.className = "cc-signer-item";

    const heading = document.createElement("h4");
    heading.textContent = "Penandatangan " + i;

    const grid = document.createElement("div");
    grid.className = "generator-form-grid";

    // Input nama
    const nameField = document.createElement("div");
    nameField.className = "generator-field";

    const nameLabel = document.createElement("label");
    nameLabel.textContent = "Nama dan NIK";
    nameLabel.htmlFor = "ccSignerName" + i;

    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.id = "ccSignerName" + i;
    nameInput.placeholder = "Contoh: Nama Lengkap - 123456";
    nameInput.required = true;

    nameField.appendChild(nameLabel);
    nameField.appendChild(nameInput);

    // Input jabatan
    const positionField = document.createElement("div");
    positionField.className = "generator-field";

    const positionLabel = document.createElement("label");
    positionLabel.textContent = "Jabatan";
    positionLabel.htmlFor = "ccSignerPosition" + i;

    const positionInput = document.createElement("input");
    positionInput.type = "text";
    positionInput.id = "ccSignerPosition" + i;
    positionInput.placeholder = "Contoh: Store Manager";
    positionInput.required = true;

    positionField.appendChild(positionLabel);
    positionField.appendChild(positionInput);

    grid.appendChild(nameField);
    grid.appendChild(positionField);

    card.appendChild(heading);
    card.appendChild(grid);

    ccSignerFields.appendChild(card);
  }
}

// Ketika jumlah penandatangan berubah
if (ccSignerCount) {
  ccSignerCount.addEventListener("change", ccRenderSignerFields);
}

// Tampilkan default 3 penandatangan
ccRenderSignerFields();

    const rangeText = ccExcelRangeInput.value.trim();

    if (!/^[A-Z]+\d+:[A-Z]+\d+$/i.test(rangeText)) {
      ccShowPreviewMessage(
        "Format range tidak valid. Contoh yang benar: A1:G100",
        true
      );
      return;
    }

    try {
      const worksheet = ccWorkbook.Sheets[ccSelectedWorksheet];

      const rows = XLSX.utils.sheet_to_json(worksheet, {
        header: 1,
        range: rangeText,
        defval: "",
        raw: true
      });

      if (!rows || rows.length < 2) {
        throw new Error("Data Excel kosong atau tidak memiliki baris data.");
      }

      const headers = rows[0].map(ccNormalizeHeader);

      const requiredHeaders = [
        "KODESITE",
        "STOCKCODE",
        "NAME",
        "QTY",
        "HARGAPERPCS",
        "TOTALVALUE",
        "STATUS"
      ];

      const columnIndex = {};

      requiredHeaders.forEach(function (header) {
        columnIndex[header] = headers.indexOf(header);
      });

      const missingHeaders = requiredHeaders.filter(function (header) {
        return columnIndex[header] === -1;
      });

      if (missingHeaders.length > 0) {
        throw new Error(
          "Kolom berikut belum ditemukan: " +
          missingHeaders.join(", ") +
          ". Periksa header pada baris pertama range."
        );
      }

      const dataRows = rows.slice(1).filter(function (row) {
        return row.some(function (cell) {
          return String(cell).trim() !== "";
        });
      });

      if (dataRows.length === 0) {
        throw new Error("Tidak ada data artikel pada range tersebut.");
      }

      const siteCodes = new Set();

      const summary = {
        Plus: { sku: 0, qty: 0, value: 0 },
        Minus: { sku: 0, qty: 0, value: 0 }
      };

      dataRows.forEach(function (row, index) {

        const site = String(
          row[columnIndex.KODESITE] || ""
        ).trim();

        const article = String(
          row[columnIndex.STOCKCODE] || ""
        ).trim();

        const description = String(
          row[columnIndex.NAME] || ""
        ).trim();

        const qty = ccNumber(
          row[columnIndex.QTY]
        );

        const price = ccNumber(
          row[columnIndex.HARGAPERPCS]
        );

        const totalValue = ccNumber(
          row[columnIndex.TOTALVALUE]
        );

        const status = String(
          row[columnIndex.STATUS] || ""
        ).trim();

        if (!site || !article || !status) {
          throw new Error(
            "Data pada baris Excel ke-" + (index + 2) +
            " belum lengkap (Kode Site, Stock Code, atau Status)."
          );
        }

        if (!["Plus", "Minus"].includes(status)) {
          throw new Error(
            "Status pada baris Excel ke-" + (index + 2) +
            " harus Plus atau Minus."
          );
        }

        if (
          !Number.isFinite(qty) ||
          !Number.isFinite(price) ||
          !Number.isFinite(totalValue)
        ) {
          throw new Error(
            "Angka QTY, HARGA PER PCS, atau TOTAL VALUE tidak valid pada baris " +
            (index + 2) + "."
          );
        }

        siteCodes.add(site.toUpperCase());

        const item = {
          site: site,
          article: article,
          description: description,
          qty: qty,
          price: price,
          totalValue: totalValue,
          status: status
        };

        ccExcelData.push(item);

        summary[status].sku += 1;
        summary[status].qty += qty;
        summary[status].value += totalValue;
      });

      if (siteCodes.size > 1) {
        throw new Error(
          "File Excel berisi lebih dari satu Kode Site. " +
          "Gunakan satu file untuk satu Kode Site."
        );
      }

      
const selectedSite = [...siteCodes][0];

const inputSiteCode = document
  .getElementById("ccSiteCode");

const enteredSiteCode = inputSiteCode
  ? inputSiteCode.value.trim().toUpperCase()
  : "";

if (!enteredSiteCode) {
  throw new Error(
    "Kode Site wajib diisi terlebih dahulu."
  );
}

if (enteredSiteCode !== selectedSite) {
  throw new Error(
    "Kode Site pada form (" + enteredSiteCode +
    ") tidak sesuai dengan KODE SITE pada Excel (" +
    selectedSite + "). Periksa kembali data yang dipilih."
  );
}
      // Header tabel preview
      const tableHead = ccPreviewTable.querySelector("thead");
      const tableBody = ccPreviewTable.querySelector("tbody");

      const headerRow = document.createElement("tr");

      [
        "Kode Site",
        "Artikel",
        "Deskripsi",
        "Qty",
        "Harga / PCS",
        "Total Value",
        "Status"
      ].forEach(function (label) {
        const th = document.createElement("th");
        th.textContent = label;
        headerRow.appendChild(th);
      });

      tableHead.appendChild(headerRow);

      // Isi tabel preview
      ccExcelData.forEach(function (item) {
        const tr = document.createElement("tr");

        [
          item.site,
          item.article,
          item.description,
          ccFormatNumber(item.qty),
          ccFormatNumber(item.price),
          ccFormatNumber(item.totalValue),
          item.status
        ].forEach(function (value) {
          const td = document.createElement("td");
          td.textContent = value;
          tr.appendChild(td);
        });

        tableBody.appendChild(tr);
      });

      // Ringkasan Plus dan Minus
      ccPreviewSummary.innerHTML = `
        <h4>Ringkasan Hasil Cycle Count</h4>
        <table>
          <thead>
            <tr>
              <th>Discrepancy</th>
              <th>SKU</th>
              <th>Qty</th>
              <th>Value</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Plus</td>
              <td>${summary.Plus.sku}</td>
              <td>${ccFormatNumber(summary.Plus.qty)}</td>
              <td>${ccFormatNumber(summary.Plus.value)}</td>
            </tr>
            <tr>
              <td>Minus</td>
              <td>${summary.Minus.sku}</td>
              <td>${ccFormatNumber(summary.Minus.qty)}</td>
              <td>${ccFormatNumber(summary.Minus.value)}</td>
            </tr>
          </tbody>
        </table>
        <p>Total artikel: ${ccExcelData.length}</p>
      `;

      
// Pisahkan data berdasarkan status
const minusItems = ccExcelData.filter(function (item) {
  return item.status === "Minus";
});

const plusItems = ccExcelData.filter(function (item) {
  return item.status === "Plus";
});

// Tampilkan tabel detail
ccRenderDetailTable(
  "ccDetailMinus",
  "ITEM MINUS",
  minusItems
);

ccRenderDetailTable(
  "ccDetailPlus",
  "ITEM PLUS",
  plusItems
);
// Simpan seluruh data Cycle Count untuk proses Generate BA
const selectedBU = document.getElementById("ccBusinessUnit");
const signerCount = Number(
  document.getElementById("ccSignerCount")?.value || 0
);

const signers = [];

for (let i = 1; i <= signerCount; i++) {
  signers.push({
    name: document.getElementById("ccSignerName" + i)?.value.trim() || "",
    position: document.getElementById("ccSignerPosition" + i)?.value.trim() || ""
  });
}

ccBAData = {
  businessUnitId: selectedBU?.value || "",
  businessUnitName:
    selectedBU?.selectedOptions[0]?.textContent.trim() || "",

  siteCode: document.getElementById("ccSiteCode")?.value.trim() || "",
  siteDescription:
    document.getElementById("ccSiteDescription")?.value.trim() || "",

  period: document.getElementById("ccPeriod")?.value.trim() || "",

  city: document.getElementById("ccBaCity")?.value.trim() || "",
  date: document.getElementById("ccBaDate")?.value || "",

  excelData: ccExcelData.map(item => ({ ...item })),

  summary: JSON.parse(JSON.stringify(summary)),

  minusItems: minusItems.map(item => ({ ...item })),
  plusItems: plusItems.map(item => ({ ...item })),

  signers: signers
};
console.log("CEK ITEM MINUS:", ccBAData.minusItems[0]);
console.log("CEK ITEM PLUS:", ccBAData.plusItems[0]);
console.log("CEK SUMMARY:", ccBAData.summary);

console.log("Data BA Cycle Count tersimpan:", ccBAData);
      ccShowPreviewMessage(
        "Preview berhasil. " + ccExcelData.length +
        " baris data ditemukan untuk Site " + selectedSite + "."
      );

      if (ccGenerateButton) {
        ccGenerateButton.disabled = true;
      }

      if (ccGenerateMessage) {
        ccGenerateMessage.textContent =
          "Preview berhasil. Fitur pembuatan dokumen akan diaktifkan pada tahap berikutnya.";
      }

    } catch (error) {

      console.error("Preview Cycle Count:", error);

      ccExcelData = [];

      ccShowPreviewMessage(error.message, true);

      if (ccGenerateButton) {
        ccGenerateButton.disabled = true;
      }
    }
  });
}
  // ==========================================
  // 10. TAMPILKAN APLIKASI SETELAH LOGIN
  // ==========================================

  async function showApplication(user) {

    try {

      const profile = await loadUserProfile(user);
      
      const allowedPages = applyRolePermissions(profile.role);

      setupUserInfo(user, profile);
      await loadCycleCountTemplate(profile.role, user.id);
      await loadCycleCountBusinessUnits();
      loginScreen.style.display = "none";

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

  // ==========================================
  // 14. BUSINESS UNIT MANAGEMENT
  // ==========================================

  const buList = document.getElementById("buList");
  const buLoading = document.getElementById("buLoading");
  const buEmpty = document.getElementById("buEmpty");
  const buTotal = document.getElementById("buTotal");
  const buForm = document.getElementById("buForm");
  const buFormCard = document.getElementById("buFormCard");
  const buFormTitle = document.getElementById("buFormTitle");
  const buFormMessage = document.getElementById("buFormMessage");
  const buName = document.getElementById("buName");
  const buLogo = document.getElementById("buLogo");
  const buLogoPreview = document.getElementById("buLogoPreview");
  const buEditId = document.getElementById("buEditId");
  const buSaveButton = document.getElementById("buSaveButton");

  let currentBusinessUnits = [];

  // Tambahkan style khusus Business Unit
  const buStyle = document.createElement("style");

  buStyle.textContent = `
    .bu-page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      flex-wrap: wrap;
      margin-bottom: 24px;
    }

    .bu-page-header h1 {
      margin-bottom: 6px;
    }

    .bu-page-header p,
    .bu-list-heading p {
      color: #8b777c;
      margin: 0;
      font-size: 13px;
    }

    .bu-form-card,
    .bu-list-card {
      background: white;
      border: 1px solid #E9E2DC;
      border-radius: 12px;
      padding: 24px;
      margin-bottom: 22px;
    }

    .bu-form-card h3,
    .bu-list-heading h3 {
      margin: 0 0 8px;
      color: #352D2D;
    }

    .bu-form-card label {
      display: block;
      margin: 18px 0 7px;
      font-size: 13px;
      font-weight: 600;
      color: #352D2D;
    }

    .bu-form-card input[type="text"],
    .bu-form-card input[type="file"] {
      width: 100%;
      box-sizing: border-box;
      padding: 12px;
      border: 1px solid #E9E2DC;
      border-radius: 8px;
      background: white;
    }

    .bu-logo-preview {
      margin-top: 12px;
      min-height: 90px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px dashed #E9E2DC;
      border-radius: 8px;
      padding: 12px;
      color: #8b777c;
      font-size: 12px;
    }

    .bu-logo-preview img {
      max-width: 180px;
      max-height: 90px;
      object-fit: contain;
    }

    .bu-form-actions {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
      margin-top: 20px;
    }

    .bu-form-actions button,
    .bu-action-button {
      padding: 10px 14px;
      border: 1px solid #E9E2DC;
      border-radius: 8px;
      background: white;
      cursor: pointer;
      font-size: 13px;
    }

    .bu-list-heading {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      margin-bottom: 20px;
      flex-wrap: wrap;
    }

    #buTotal {
      color: #8b777c;
      font-size: 12px;
    }

    .bu-list {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
      gap: 14px;
    }

    .bu-item {
      border: 1px solid #E9E2DC;
      border-radius: 10px;
      padding: 18px;
      min-width: 0;
    }

    .bu-item-logo {
      height: 90px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 14px;
      background: #F8F6F3;
      border-radius: 8px;
      padding: 10px;
    }

    .bu-item-logo img {
      max-width: 100%;
      max-height: 75px;
      object-fit: contain;
    }

    .bu-item-name {
      font-size: 14px;
      font-weight: 600;
      color: #352D2D;
      margin-bottom: 12px;
      overflow-wrap: anywhere;
    }

    .bu-item-actions {
      display: flex;
      gap: 8px;
    }

    .bu-item-actions button {
      flex: 1;
    }

    .bu-action-delete {
      color: #8F2936;
    }

    .bu-message-error {
      color: #8F2936;
      font-size: 13px;
      margin-top: 12px;
    }

    .bu-message-success {
      color: #26734D;
      font-size: 13px;
      margin-top: 12px;
    }

    @media (max-width: 600px) {
      .bu-form-card,
      .bu-list-card {
        padding: 16px;
      }
    }
  `;

  document.head.appendChild(buStyle);

  // Buka form tambah BU
  const buAddButton = document.getElementById("buAddButton");

  if (buAddButton) {
    buAddButton.addEventListener("click", function () {
      resetBuForm();
      buFormTitle.textContent = "Tambah Business Unit";
      buSaveButton.textContent = "Simpan Business Unit";
      buFormCard.hidden = false;
      buFormCard.scrollIntoView({ behavior: "smooth" });
    });
  }

  // Tutup form
  const buCancelButton = document.getElementById("buCancelButton");

  if (buCancelButton) {
    buCancelButton.addEventListener("click", resetBuForm);
  }

  function resetBuForm() {
    if (!buForm) return;

    buForm.reset();
    buEditId.value = "";
    buFormCard.hidden = true;
    buFormMessage.textContent = "";
    buLogoPreview.textContent = "Logo belum dipilih";
    buLogoPreview.replaceChildren();
  }

  // Preview logo yang dipilih
  if (buLogo) {
    buLogo.addEventListener("change", function () {
      const file = buLogo.files[0];

      buLogoPreview.replaceChildren();

      if (!file) {
        buLogoPreview.textContent = "Logo belum dipilih";
        return;
      }

      if (!file.type.startsWith("image/")) {
        buLogoPreview.textContent = "File harus berupa gambar.";
        buLogo.value = "";
        return;
      }

      const image = document.createElement("img");
      image.src = URL.createObjectURL(file);
      image.alt = "Preview logo BU";

      buLogoPreview.appendChild(image);
    });
  }

  // Membuat URL sementara untuk logo private
  async function getBuLogoUrl(path) {
    if (!path) return "";

    const { data, error } = await db.storage
      .from("logos")
      .createSignedUrl(path, 3600);

    if (error) {
      console.error("Gagal membuat URL logo:", error);
      return "";
    }

    return data.signedUrl;
  }

  // Memuat daftar BU dari database
  async function loadBusinessUnits() {
    if (!buList) return;

    buLoading.hidden = false;
    buList.replaceChildren();
    buEmpty.hidden = true;

    const { data, error } = await db
      .from("business_units")
      .select("id, name, logo_url, is_active, created_at")
      .order("name", { ascending: true });

    buLoading.hidden = true;

    if (error) {
      buList.textContent = "Gagal memuat data: " + error.message;
      console.error("Business Unit:", error);
      return;
    }

    currentBusinessUnits = data || [];

    buTotal.textContent =
      currentBusinessUnits.length + " Business Unit";

    buEmpty.hidden = currentBusinessUnits.length !== 0;

    for (const item of currentBusinessUnits) {
      const card = document.createElement("div");
      card.className = "bu-item";

      const logoBox = document.createElement("div");
      logoBox.className = "bu-item-logo";

      if (item.logo_url) {
        const logoUrl = await getBuLogoUrl(item.logo_url);

        if (logoUrl) {
          const image = document.createElement("img");
          image.src = logoUrl;
          image.alt = "Logo " + item.name;
          logoBox.appendChild(image);
        } else {
          logoBox.textContent = "Logo tidak tersedia";
        }
      } else {
        logoBox.textContent = "Belum ada logo";
      }

      const name = document.createElement("div");
      name.className = "bu-item-name";
      name.textContent = item.name;

      const actions = document.createElement("div");
      actions.className = "bu-item-actions";

      const editButton = document.createElement("button");
      editButton.type = "button";
      editButton.className = "bu-action-button";
      editButton.textContent = "Edit";

      editButton.addEventListener("click", function () {
        editBusinessUnit(item);
      });

      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.className =
        "bu-action-button bu-action-delete";
      deleteButton.textContent = "Hapus";

      deleteButton.addEventListener("click", function () {
        deleteBusinessUnit(item);
      });

      actions.append(editButton, deleteButton);
      card.append(logoBox, name, actions);
      buList.appendChild(card);
    }
  }

  // Isi form untuk mengedit BU
  function editBusinessUnit(item) {
    resetBuForm();

    buEditId.value = item.id;
    buName.value = item.name;

    buFormTitle.textContent = "Edit Business Unit";
    buSaveButton.textContent = "Simpan Perubahan";

    buLogoPreview.textContent = item.logo_url
      ? "Logo saat ini akan dipertahankan jika tidak memilih file baru."
      : "Belum ada logo.";

    buFormCard.hidden = false;
    buFormCard.scrollIntoView({ behavior: "smooth" });
  }

  // Simpan BU baru atau perubahan BU
  if (buForm) {
    buForm.addEventListener("submit", async function (event) {
      event.preventDefault();

      const name = buName.value.trim();
      const editId = buEditId.value;
      const file = buLogo.files[0];

      if (!name) {
        buFormMessage.textContent = "Nama BU wajib diisi.";
        return;
      }

      if (file && !file.type.startsWith("image/")) {
        buFormMessage.textContent = "File logo harus berupa gambar.";
        return;
      }

      if (file && file.size > 2 * 1024 * 1024) {
        buFormMessage.textContent =
          "Ukuran logo maksimal 2 MB.";
        return;
      }

      buSaveButton.disabled = true;
      buSaveButton.textContent = "Menyimpan...";
      buFormMessage.textContent = "";

      let uploadedPath = null;

      try {
        const oldItem = editId
          ? currentBusinessUnits.find(function (item) {
              return String(item.id) === String(editId);
            })
          : null;

        let logoPath = oldItem ? oldItem.logo_url : null;

        // Upload logo baru jika dipilih
        if (file) {
          const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
          const uniqueId = crypto.randomUUID();

          uploadedPath = uniqueId + "-" + safeName;

          const { error: uploadError } = await db.storage
            .from("logos")
            .upload(uploadedPath, file, {
              cacheControl: "3600",
              upsert: false,
              contentType: file.type
            });

          if (uploadError) throw uploadError;

          logoPath = uploadedPath;
        }

        let result;

        if (editId) {
          result = await db
            .from("business_units")
            .update({
              name: name,
              logo_url: logoPath
            })
            .eq("id", editId);
        } else {
          result = await db
            .from("business_units")
            .insert({
              name: name,
              logo_url: logoPath,
              is_active: true
            });
        }

        if (result.error) throw result.error;

        // Hapus logo lama setelah perubahan database berhasil
        if (
          editId &&
          file &&
          oldItem &&
          oldItem.logo_url
        ) {
          const { error: removeError } = await db.storage
            .from("logos")
            .remove([oldItem.logo_url]);

          if (removeError) {
            console.warn("Logo lama belum terhapus:", removeError);
          }
        }

        resetBuForm();
        await loadBusinessUnits();

      } catch (error) {

        // Bersihkan upload baru jika penyimpanan database gagal
        if (uploadedPath) {
          await db.storage
            .from("logos")
            .remove([uploadedPath]);
        }

        buFormMessage.textContent =
          "Gagal menyimpan: " + error.message;

        console.error("Simpan BU:", error);

      } finally {
        buSaveButton.disabled = false;
        buSaveButton.textContent = buEditId.value
          ? "Simpan Perubahan"
          : "Simpan Business Unit";
      }
    });
  }

  // Hapus BU
  async function deleteBusinessUnit(item) {
    const confirmed = confirm(
      'Hapus Business Unit "' + item.name + '"?'
    );

    if (!confirmed) return;

    const { error } = await db
      .from("business_units")
      .delete()
      .eq("id", item.id);

    if (error) {
      alert(
        "Gagal menghapus BU. Mungkin BU sudah digunakan oleh dokumen.\n\n" +
        error.message
      );

      console.error("Hapus BU:", error);
      return;
    }

    if (item.logo_url) {
      const { error: removeError } = await db.storage
        .from("logos")
        .remove([item.logo_url]);

      if (removeError) {
        console.warn("Logo tidak berhasil dihapus:", removeError);
      }
    }

    await loadBusinessUnits();
  }

  // Muat data saat menu Business Unit dibuka
  const buNavLink = document.querySelector(
    '.nav-link[data-page="business-unit"]'
  );

  if (buNavLink) {
    buNavLink.addEventListener("click", function () {
      loadBusinessUnits();
    });
  }

  // ==========================================
  // FOLDER MANAGEMENT - RUANG TERTIB
  // ==========================================

  const folderAddButton = document.getElementById('folderAddButton');
  const folderFormCard = document.getElementById('folderFormCard');
  const folderForm = document.getElementById('folderForm');
  const folderFormTitle = document.getElementById('folderFormTitle');
  const folderEditId = document.getElementById('folderEditId');
  const folderName = document.getElementById('folderName');
  const folderDescription = document.getElementById('folderDescription');
  const folderStatus = document.getElementById('folderStatus');
  const folderCancelButton = document.getElementById('folderCancelButton');
  const folderSaveButton = document.getElementById('folderSaveButton');
  const folderFormMessage = document.getElementById('folderFormMessage');
  const folderList = document.getElementById('folderList');
  const folderLoading = document.getElementById('folderLoading');
  const folderEmpty = document.getElementById('folderEmpty');
  const folderTotal = document.getElementById('folderTotal');
  const folderSearch = document.getElementById('folderSearch');

  let folderData = [];

  // Reset form
  function resetFolderForm() {
    folderForm.reset();
    folderEditId.value = '';
    folderStatus.value = 'true';
    folderFormTitle.textContent = 'Tambah Folder';
    folderSaveButton.textContent = 'Simpan Folder';
    folderFormMessage.textContent = '';
    folderFormCard.hidden = true;
  }

  // Tombol tambah folder
  if (folderAddButton) {
    folderAddButton.addEventListener('click', () => {
      resetFolderForm();
      folderFormTitle.textContent = 'Tambah Folder';
      folderFormCard.hidden = false;
      folderName.focus();
    });
  }

  // Tombol batal
  if (folderCancelButton) {
    folderCancelButton.addEventListener('click', resetFolderForm);
  }

  // Render daftar folder
  function renderFolderList() {
    if (!folderList) return;

    const keyword = (folderSearch?.value || '').toLowerCase().trim();

    const filtered = folderData.filter(folder =>
      (folder.name || '').toLowerCase().includes(keyword) ||
      (folder.description || '').toLowerCase().includes(keyword)
    );

    folderList.innerHTML = '';
    folderTotal.textContent = `${folderData.length} Folder`;

    folderLoading.hidden = true;
    folderEmpty.hidden = filtered.length !== 0;

    filtered.forEach(folder => {
      const card = document.createElement('div');
      card.className = 'bu-item';

      const info = document.createElement('div');
      info.className = 'bu-item-info';

      const icon = document.createElement('div');
      icon.className = 'bu-item-logo';
      icon.innerHTML = '<i data-lucide="folder"></i>';

      const detail = document.createElement('div');

      const name = document.createElement('strong');
      name.textContent = folder.name;

      const description = document.createElement('span');
      description.textContent = folder.description || 'Tidak ada deskripsi';

      const status = document.createElement('span');
      status.textContent = folder.is_active ? 'Aktif' : 'Nonaktif';
      status.className = folder.is_active
        ? 'folder-status-active'
        : 'folder-status-inactive';

      detail.append(name, description, status);
      info.append(icon, detail);

      const actions = document.createElement('div');
      actions.className = 'bu-item-actions';

      const editButton = document.createElement('button');
      editButton.type = 'button';
      editButton.textContent = 'Edit';
      editButton.addEventListener('click', () => editFolder(folder));

      const deleteButton = document.createElement('button');
      deleteButton.type = 'button';
      deleteButton.textContent = 'Hapus';
      deleteButton.addEventListener('click', () => deleteFolder(folder));

      actions.append(editButton, deleteButton);
      card.append(info, actions);
      folderList.appendChild(card);
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  // Ambil data folder dari Supabase
  async function loadFolders() {
    if (!folderList) return;

    folderLoading.hidden = false;
    folderEmpty.hidden = true;

    const { data, error } = await window.rtSupabase
      .from('folders')
      .select('id, name, parent_id, description, created_at, is_active')
      .order('name', { ascending: true });

    folderLoading.hidden = true;

    if (error) {
      console.error('Gagal memuat folder:', error);
      folderList.innerHTML = '';
      folderEmpty.hidden = false;
      folderEmpty.textContent = 'Gagal memuat folder: ' + error.message;
      return;
    }

    folderData = data || [];
    renderFolderList();
  }

  // Edit folder
  function editFolder(folder) {
    folderEditId.value = folder.id;
    folderName.value = folder.name || '';
    folderDescription.value = folder.description || '';
    folderStatus.value = String(folder.is_active);

    folderFormTitle.textContent = 'Edit Folder';
    folderSaveButton.textContent = 'Simpan Perubahan';
    folderFormMessage.textContent = '';
    folderFormCard.hidden = false;

    folderName.focus();
    folderFormCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Simpan folder
  if (folderForm) {
    folderForm.addEventListener('submit', async function (event) {
      event.preventDefault();

      const name = folderName.value.trim();
      const description = folderDescription.value.trim();
      const isActive = folderStatus.value === 'true';
      const editId = folderEditId.value;

      if (!name) {
        folderFormMessage.textContent = 'Nama folder wajib diisi.';
        return;
      }

      folderSaveButton.disabled = true;
      folderSaveButton.textContent = 'Menyimpan...';
      folderFormMessage.textContent = '';

      const payload = {
        name,
        description,
        is_active: isActive
      };

      let result;

      if (editId) {
        result = await window.rtSupabase
          .from('folders')
          .update(payload)
          .eq('id', editId);
      } else {
        result = await window.rtSupabase
          .from('folders')
          .insert(payload);
      }

      folderSaveButton.disabled = false;
      folderSaveButton.textContent = editId
        ? 'Simpan Perubahan'
        : 'Simpan Folder';

      if (result.error) {
        console.error('Simpan folder:', result.error);
        folderFormMessage.textContent =
          'Gagal menyimpan folder: ' + result.error.message;
        return;
      }

      alert(editId ? 'Folder berhasil diperbarui.' : 'Folder berhasil ditambahkan.');

      resetFolderForm();
      await loadFolders();
    });
  }

  // Hapus folder
  async function deleteFolder(folder) {
    const confirmed = confirm(
      `Yakin ingin menghapus folder "${folder.name}"?`
    );

    if (!confirmed) return;

    // Periksa apakah folder masih memiliki subfolder
    const { count: childCount, error: childError } =
      await window.rtSupabase
        .from('folders')
        .select('id', { count: 'exact', head: true })
        .eq('parent_id', folder.id);

    if (childError) {
      alert('Tidak dapat memeriksa subfolder: ' + childError.message);
      return;
    }

    if (childCount > 0) {
      alert('Folder tidak dapat dihapus karena masih memiliki subfolder.');
      return;
    }

    // Periksa apakah folder masih digunakan dokumen
    const { count: documentCount, error: documentError } =
      await window.rtSupabase
        .from('documents')
        .select('id', { count: 'exact', head: true })
        .eq('folder_id', folder.id);

    if (documentError) {
      alert('Tidak dapat memeriksa dokumen: ' + documentError.message);
      return;
    }

    if (documentCount > 0) {
      alert(
        'Folder tidak dapat dihapus karena masih digunakan oleh ' +
        documentCount + ' dokumen. Silakan pindahkan dokumen terlebih dahulu.'
      );
      return;
    }

    const { error } = await window.rtSupabase
      .from('folders')
      .delete()
      .eq('id', folder.id);

    if (error) {
      console.error('Hapus folder:', error);
      alert('Gagal menghapus folder: ' + error.message);
      return;
    }

    alert('Folder berhasil dihapus.');
    await loadFolders();
  }

  // Pencarian folder
  if (folderSearch) {
    folderSearch.addEventListener('input', renderFolderList);
  }

  // Muat data ketika halaman Folder Management dibuka
  document.querySelectorAll('.nav-link[data-page="folder-management"]')
    .forEach(link => {
      link.addEventListener('click', loadFolders);
    });

  // ==========================================
  // END FOLDER MANAGEMENT
  // ==========================================

});
