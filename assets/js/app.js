
document.addEventListener("DOMContentLoaded", function () {

  // Initialize Lucide icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // Display current date
  const dateElement = document.getElementById("currentDate");

  if (dateElement) {
    dateElement.textContent = new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(new Date());
  }

  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");
  const menuToggle = document.getElementById("menuToggle");
  const closeSidebar = document.getElementById("closeSidebar");
  const breadcrumbTitle = document.getElementById("breadcrumbTitle");

  const navLinks = document.querySelectorAll(".nav-link");
  const pages = document.querySelectorAll(".page-section");
  const quickButtons = document.querySelectorAll("[data-go]");

  // Close mobile sidebar
  function closeMobileSidebar() {
    sidebar.classList.remove("open");
    overlay.classList.remove("show");
  }

  // Open mobile sidebar
  menuToggle.addEventListener("click", function () {
    sidebar.classList.add("open");
    overlay.classList.add("show");
  });

  closeSidebar.addEventListener("click", closeMobileSidebar);
  overlay.addEventListener("click", closeMobileSidebar);

  // Navigate between pages
  function navigateTo(pageName) {

    const selectedLink = document.querySelector(
      '.nav-link[data-page="' + pageName + '"]'
    );

    if (!selectedLink) return;

    navLinks.forEach(function (link) {
      link.classList.remove("active");
    });

    selectedLink.classList.add("active");

    pages.forEach(function (page) {
      page.classList.remove("active");
    });

    const selectedPage = document.getElementById("page-" + pageName);

    if (selectedPage) {
      selectedPage.classList.add("active");
    }

    const pageTitle = selectedLink.querySelector("span").textContent;

    breadcrumbTitle.textContent = pageTitle;

    history.replaceState(null, "", "#" + pageName);

    closeMobileSidebar();

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  // Sidebar navigation
  navLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();

      navigateTo(link.dataset.page);
    });
  });

  // Dashboard quick access
  quickButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      navigateTo(button.dataset.go);
    });
  });

  // Open page based on URL hash
  const initialPage = window.location.hash.replace("#", "");

  const validPage = document.querySelector(
    '.nav-link[data-page="' + initialPage + '"]'
  );

  if (validPage) {
    navigateTo(initialPage);
  }

});
