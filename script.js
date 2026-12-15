document.addEventListener("DOMContentLoaded", () => {
  const config = window.SITE_CONFIG || {};
  document.getElementById("year").textContent = new Date().getFullYear();
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  menuButton?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  }));
  const targets = {
    email: config.email ? `mailto:${config.email}` : "",
    scholar: config.scholar || "",
    orcid: config.orcid || "",
    github: config.github || "",
    linkedin: config.linkedin || ""
  };
  document.querySelectorAll("[data-contact]").forEach(link => {
    const key = link.dataset.contact;
    if (targets[key]) {
      link.href = targets[key];
      if (key !== "email") { link.target = "_blank"; link.rel = "noopener"; }
    } else {
      link.classList.add("disabled");
      link.href = "#";
      link.title = "Add this link in config.js";
      link.setAttribute("aria-disabled", "true");
    }
  });
});
