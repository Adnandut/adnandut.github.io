'use strict';

/*-----------------------------------*\
  #PAGE NAVIGATION (tabbed articles)
\*-----------------------------------*/

const navigationLinks = document.querySelectorAll('[data-nav-link]');
const pages = document.querySelectorAll('[data-page]');

const activatePage = function (targetPage) {
  pages.forEach(page => {
    page.classList.toggle('active', page.dataset.page === targetPage);
  });

  navigationLinks.forEach(link => {
    const isActive = link.textContent.trim().toLowerCase() === targetPage;
    link.classList.toggle('active', isActive);
    link.setAttribute('aria-selected', String(isActive));
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
};

navigationLinks.forEach(link => {
  link.addEventListener('click', function () {
    activatePage(this.textContent.trim().toLowerCase());
  });
});

/* Support direct links such as index.html#publications */
const requestedPage = window.location.hash.replace('#', '').toLowerCase();
if (requestedPage && Array.from(pages).some(page => page.dataset.page === requestedPage)) {
  activatePage(requestedPage);
}

/*-----------------------------------*\
  #SIDEBAR TOGGLE (mobile)
\*-----------------------------------*/

const sidebar = document.querySelector('[data-sidebar]');
const sidebarBtn = document.querySelector('[data-sidebar-btn]');

if (sidebar && sidebarBtn) {
  sidebarBtn.setAttribute('aria-expanded', 'false');

  sidebarBtn.addEventListener('click', function () {
    const isOpen = sidebar.classList.toggle('active');
    sidebarBtn.setAttribute('aria-expanded', String(isOpen));
  });
}

/*-----------------------------------*\
  #CONTACT LINKS (driven by config.js)
\*-----------------------------------*/

const config = window.SITE_CONFIG || {};

const contactTargets = {
  email: config.email ? `mailto:${config.email}` : '',
  emailUniversity: config.emailUniversity ? `mailto:${config.emailUniversity}` : '',
  institution: config.institutionUrl || '',
  cv: config.cvFile || '',
  scholar: config.scholar || '',
  orcid: config.orcid || '',
  github: config.github || '',
  linkedin: config.linkedin || ''
};

document.querySelectorAll('[data-contact]').forEach(link => {
  const key = link.dataset.contact;
  const url = contactTargets[key];
  const isSocial = Boolean(link.closest('[data-social-item]'));

  if (!url) {
    if (isSocial) {
      const item = link.closest('[data-social-item]');
      if (item) item.hidden = true;
    } else {
      link.classList.add('disabled');
      link.setAttribute('aria-disabled', 'true');
      link.removeAttribute('href');
    }
    return;
  }

  link.href = url;

  if (key === 'cv') {
    link.setAttribute('download', '');
  } else if (url.startsWith('http')) {
    link.target = '_blank';
    link.rel = 'noopener';
  }
});

/* Hide the social separator/list when no social links are configured */
const socialList = document.querySelector('[data-social-list]');
if (socialList) {
  const visibleSocials = socialList.querySelectorAll('[data-social-item]:not([hidden])');
  if (visibleSocials.length === 0) {
    socialList.hidden = true;
    if (socialList.previousElementSibling) {
      socialList.previousElementSibling.hidden = true;
    }
  }
}

/*-----------------------------------*\
  #MISC
\*-----------------------------------*/

document.querySelectorAll('[data-year]').forEach(element => {
  element.textContent = new Date().getFullYear();
});
