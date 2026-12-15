# Muhammad Adnan — Academic Portfolio

A responsive, static academic portfolio in the sidebar + tabbed-article "vCard" format
(layout adapted from the vCard portfolio template by [@codewithsadee](https://github.com/codewithsadee)),
recoloured in a water-blue palette for a Hydrology × Artificial Intelligence identity.

## Format at a glance
- Profile sidebar with avatar, name, role and a collapsible contacts panel (mobile).
- Tabbed navigation: **About, Skills, Portfolio, Publications, Resume** — each tab shows one article without a page reload.
- Dark card layout, Poppins typography and Ionicons.
- Fully responsive: fixed bottom navigation on phones, top-right navigation on desktop.

## Files
- `index.html` — all page content and sections
- `assets/css/style.css` — layout and responsive rules
- `assets/css/custom.css` — site-specific details and accessibility overrides
- `assets/js/script.js` — tab navigation, sidebar toggle and contact-link setup
- `config.js` — personal/university email, institution, CV path and social links
- `assets/images/` — SVG avatar, favicon and four project covers
- `assets/Muhammad_Adnan_Academic_CV.pdf` — downloadable CV

## Personalise before publishing
1. Open `config.js` and add verified URLs for Google Scholar, ORCID, GitHub and LinkedIn.
   Empty values are hidden automatically, so the sidebar never shows dead links.
2. Replace the name/role text in `index.html` if the display name should change.
3. Verify the publication titles, author order, journal details and years in the
   Publications tab against the CV.
4. Replace `assets/Muhammad_Adnan_Academic_CV.pdf` whenever the CV is updated, then update
   `cvFile` in `config.js` if the filename changes.
5. To use a photo instead of the generated `assets/images/avatar.svg`, add the image under
   `assets/images/` and update the avatar `<img src="...">` in `index.html`.
6. To add a Blog tab later: add a navbar button, then a new
   `<article class="blog" data-page="blog">` block, and include `blog` in
   `assets/css/style.css` if extra styling is needed.

## Publish with GitHub Pages
1. Repository: `Adnandut/adnandut.github.io` (already configured).
2. Commit the contents of this folder to the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then save.
5. Wait for deployment and open `https://adnandut.github.io`.

GitHub Pages serves static HTML, CSS and JavaScript — no backend or paid hosting required.

## Notes
- The tab navigation and contact links require JavaScript; without it, the About tab is still visible.
- Ionicons and Google Fonts load from public CDNs. The page still works without them, but icons and Poppins will fall back to system defaults.
- No fabricated blog posts or project links are included. Add real URLs to `index.html` when they are public.

