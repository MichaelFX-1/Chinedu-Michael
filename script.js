/* =================== Data =================== */
/* Each project carries a `cover` theme + a `codeName` (used for the
   const product = build({ name: "..." }); snippet) so the card preview
   matches the template exactly. GitHub + Live links are preserved. */
const devProjects = [

{ title:"Lydia Luxury Apparel", subtitle:"Luxury fashion redefined", category:"E.COMMERCE", year:"2026",
codeName:"lydia",
previewImage:"https://image.thum.io/get/noanimate/maxAge/0/?url=https%3A%2F%2Flydiaapparel.netlify.app%2F%3Fportfolio_preview%3D20261231-home", cover:"amber",
description:"A high-end fashion storefront with editorial product pages, polished interactions, and a conversion-focused checkout flow.",
link:"https://lydiaapparel.netlify.app/", github:"https://github.com/MichaelFX-1/Lydia-Apparel",
tags:["HTML5","CSS3","JavaScript","Responsive UI"] },

{ title:"POW — Portfolio Template 1", subtitle:"Proof of Work template system", category:"PORTFOLIO SYSTEM", year:"2026",
codeName:"pow1",
previewImage:"https://image.thum.io/get/width/1440/crop/1000/wait/15/noanimate/https://portfoliotemplate0.netlify.app/?__preview=20261231-portfolio1", cover:"blue",
description:"A production-ready portfolio template for developers, with reusable section primitives and a single-source content model.",
link:"https://portfoliotemplate0.netlify.app/", github:"https://github.com/MichaelFX-1/Portfolio-Template-1",
tags:["HTML5","CSS3","TypeScript","Responsive UI"] },

{ title:"Chinedu Quiz Game", subtitle:"Interactive learning, gamified", category:"INTERACTIVE WEB APP", year:"2026",
codeName:"quiz", cover:"blue",
description:"A timed, scored quiz engine with category selection, animated transitions, and a results dashboard.",
link:"https://chineduquizgame.netlify.app/", github:"https://github.com/MichaelFX-1/Quiz-Game",
tags:["JavaScript","Web APIs","CSS Animations"] },

{ title:"Kulvix Project", subtitle:"Web development & tech services", category:"BUSINESS TEMPLATE", year:"2025",
codeName:"kulvix", cover:"dark",
description:"Marketing and services site for a development studio with a service catalog and contact funnel.",
link:"https://kulvixproject.netlify.app/", github:"https://github.com/MichaelFX-1/Project",
tags:["HTML5","CSS3","JavaScript","Responsive UI"] },

{ title:"Personal Portfolio", subtitle:"Professional identity hub", category:"PORTFOLIO", year:"2026",
codeName:"personal",
previewImage:"https://image.thum.io/get/width/1440/crop/1000/wait/12/noanimate/https://chinedumichael.netlify.app/?__preview=20261231-current", cover:"blue",
description:"The original portfolio site — the foundation this dashboard expands on.",
link:"https://chinedumichael.netlify.app/", github:"https://github.com/MichaelFX-1/Chinedu-Michael",
tags:["HTML5","CSS3","JavaScript"] },

{ title:"Yhudee Empire", subtitle:"Timeless elegance, luxury redefined", category:"E.COMMERCE / LUXURY", year:"2026",
codeName:"yhudee",
previewImage:"https://image.thum.io/get/noanimate/maxAge/0/?url=https%3A%2F%2Fyhudeecollection.netlify.app%2F%3Fportfolio_preview%3D20261231-home", cover:"amber",
description:"Boutique luxury accessories storefront with cinematic hero, product reveal animations, and minimal navigation.",
link:"https://yhudeecollection.netlify.app/", github:"https://github.com/MichaelFX-1/Yhudee-Empire",
tags:["HTML5","CSS3","JavaScript"] },

{ title:"Sage Arts", subtitle:"Business services & creative studio", category:"BUSINESS SERVICES", year:"2026",
codeName:"sage",
previewImage:"https://image.thum.io/get/width/1440/crop/1000/wait/20/noanimate/https://sageartcollection.netlify.app/?__preview=20261231-home", cover:"dark",
description:"A poised art-business presence with a portfolio gallery, services overview, and booking inquiry flow.",
link:"https://sageartcollection.netlify.app/", github:"https://github.com/MichaelFX-1/Sage-Arts",
tags:["HTML5","CSS3","JavaScript","Responsive UI"] },

{ title:"POW — Portfolio Template 2", subtitle:"Next-gen portfolio system", category:"PORTFOLIO SYSTEM", year:"2026",
codeName:"pow2",
previewImage:"https://image.thum.io/get/fullpage/viewportWidth/1440/width/1440/wait/15/noanimate/maxAge/0/?url=https%3A%2F%2Fportfoliotemplate2-pow2.netlify.app%2F%3Fportfolio_preview%3D20261231-full-home", cover:"blue",
description:"An evolution of the POW template: stronger typography system, motion primitives, and content modeling.",
link:"https://portfoliotemplate2-pow2.netlify.app/", github:"https://github.com/MichaelFX-1/Portfolio-Template-2",
tags:["HTML5","CSS3","TypeScript","Responsive UI"] },

];



/* Orbit + bar visualization data (NEW — complements the existing tool grids) */
/* Experience now uses the same project-card template (cover + code snippet)
   so the "Companies I'm working with" section visually matches the brief. */
const experience = [
  {
    title: "Kulvix",
    subtitle: "Frontend Developer & Instructor (Intern)",
    category: "COMPANY · ACTIVE",
    year: "Jan 2026–Present",
    codeName: "kulvix",
    cover: "dark",
    description: "Contributing to frontend development projects, client systems, UI implementations, and practical technology education.",
    tags: ["Frontend", "UI", "Development"],
    link: "https://www.linkedin.com/company/kulvix/",
    github: "https://x.com/kulvix"
  },
  
  {
    title: "Deliver-Now",
    subtitle: "Frontend Developer / Web Developer",
    category: "COMPANY · COMPLETED",
    year: "May 2026",
    codeName: "deliver",
    cover: "blue",
    description: "Contributing to frontend web development for a logistics-focused platform, building responsive interfaces and user-focused operational experiences.",
    tags: ["Frontend", "Logistics", "Web Development"],
    link: "https://www.linkedin.com/in/jospin-uwaci-38860b98",
    github: "https://www.linkedin.com/in/jospin-uwaci-38860b98"
  },
  
  {
    title: "POW (Proof of Work)",
    subtitle: "Frontend Developer / Web Developer",
    category: "COMPANY · COMPLETED",
    year: "Mar 2026",
    codeName: "pow",
    cover: "amber",
    description: "Contributing to frontend development and portfolio infrastructure, focusing on responsive interfaces, reusable UI structures, and polished portfolio experiences.",
    tags: ["Frontend", "Portfolio", "UI"],
    link: "https://x.com/mypowapp",
    github: "https://x.com/mypowapp"
  },
  
 ];

const achievements = [
  {
    title: "Frontend Development Completion",
    subtitle: "PercorsoTech Web Development Programme",
    category: "LEARNING MILESTONE",
    year: "September – December 2025",
    codeName: "frontend-completion",
    cover: "blue",
    description: "Completed a structured web development programme with PercorsoTech from September 2025 to 18 December 2025. This milestone marks the completion of a focused period of frontend learning and practical development, strengthening my foundation in building for the web.",
    tags: ["Frontend Development", "Programme Completed", "PercorsoTech"]
  },
  {
    title: "PercorsoTech — Certificate of Completion",
    subtitle: "Web Development · Issued 18 December 2025",
    category: "CERTIFICATE",
    year: "18 December 2025",
    codeName: "percorso-certificate",
    cover: "dark",
    previewImage: "https://image.thum.io/get/width/1440/crop/1000/wait/5/noanimate/https://photos.app.goo.gl/JHP9fre6ztBzcFsM8",
    description: "The certificate issued on completion of the PercorsoTech Web Development programme. Open the certificate to view the original document.",
    tags: ["Certificate of Completion", "Web Development", "PercorsoTech"],
    link: "https://photos.app.goo.gl/JHP9fre6ztBzcFsM8",
    primaryActionLabel: "View Certificate ↗"
  }
];

/* Standalone case-study accordion. No libraries or framework required. */
const caseStudies = [
 {project:"POW — Portfolio Template 1",no:"01",summary:"Editable portfolio infrastructure",
  blocks:[
   ["USE CASE","A reusable portfolio template designed to let users present professional information and project work without building a portfolio from scratch."],
   ["MY ROLE","Frontend implementation of the editable interface, responsive layouts and interaction system."],
   ["KEY FEATURES","Inline portfolio editing; light / white / dark themes; accent colour customization; JSON import / export; localStorage persistence; 3D / parallax presentation."],
   ["TECHNICAL FOCUS","Typed portfolio data, DOM-driven editing, browser persistence and reusable presentation patterns."],
   ["CHALLENGE","Managing editable portfolio data and UI state without a backend while keeping the template easy to use."],
   ["HOW I SOLVED IT","Used a structured portfolio data model, localStorage persistence and import/export workflows so users can edit, save and transfer portfolio data directly in the browser."],
   ["RESULT / CURRENT STATE","A reusable, deployable portfolio system with a working editing and persistence workflow.",true],
  ],links:["https://portfoliotemplate0.netlify.app/","https://github.com/MichaelFX-1/Portfolio-Template-1"]},
 {project:"Lydia Luxury Apparel",no:"02",summary:"Luxury e-commerce interface",
  blocks:[
   ["USE CASE","A premium fashion-fabric storefront focused on product discovery, visual storytelling and direct customer enquiry."],
   ["MY ROLE","Frontend implementation of the storefront, responsive layouts, product interactions and commerce-oriented UI."],
   ["KEY FEATURES","Product catalogue and detail views; shopping-bag state; theme switching; WhatsApp ordering; interactive motion and 3D presentation; responsive mobile navigation."],
   ["TECHNICAL FOCUS","DOM-driven rendering, browser state, responsive UI, animation and customer-facing commerce interactions."],
   ["CHALLENGE","Combining a visually rich luxury presentation with functional product and shopping interactions across screen sizes."],
   ["HOW I SOLVED IT","Separated product data from rendering logic, managed cart state in JavaScript, persisted theme state with localStorage and used responsive CSS plus browser interaction APIs."],
   ["RESULT / CURRENT STATE","A deployed storefront demonstrating commerce-oriented interface and browser interaction work.",true],
  ],links:["https://lydiaapparel.netlify.app/","https://github.com/MichaelFX-1/Lydia-Apparel"]},
 {project:"Chinedu Quiz Game",no:"03",summary:"Interactive JavaScript application",
  blocks:[
   ["USE CASE","A browser quiz application that manages questions, timing, user responses and scoring."],
   ["MY ROLE","Frontend implementation of the quiz interface and application logic."],
   ["KEY FEATURES","Timed quiz flow; shuffled questions; previous / next navigation; answer state tracking; score calculation and feedback; saved progress / auto-resume."],
   ["TECHNICAL FOCUS","JavaScript state management, event handling, DOM rendering and localStorage persistence."],
   ["CHALLENGE","Keeping the timer, selected answers, question navigation and final score synchronized."],
   ["HOW I SOLVED IT","Centralized quiz state, persisted active state in localStorage and re-rendered the question interface from the current state."],
   ["RESULT / CURRENT STATE","A deployed browser application demonstrating stateful JavaScript interaction.",true],
  ],links:["https://chineduquizgame.netlify.app/","https://github.com/MichaelFX-1/Quiz-Game"]},
 {project:"Chinedu Michael Portfolio",no:"04",summary:"Professional identity website",
  blocks:[
   ["USE CASE","A central recruiter-facing platform for presenting development work, technical skills, experience and contact information."],
   ["MY ROLE","Frontend implementation of the portfolio application, responsive layouts, project presentation and interaction."],
   ["KEY FEATURES","Project showcase architecture; responsive navigation; experience and skills presentation; contact flow; animated UI interactions; Netlify deployment."],
   ["TECHNICAL FOCUS","Component-based frontend development, responsive UI, recruiter-focused information architecture and modern frontend tooling."],
   ["CHALLENGE","Presenting projects and professional information clearly while keeping the site focused on frontend evidence."],
   ["HOW I SOLVED IT","Structured the site around work, skills, experience and contact, using reusable UI sections and responsive layout patterns."],
   ["RESULT / CURRENT STATE","The live professional portfolio, expanded in this edition with deeper project and experience structure.",true],
  ],links:["https://chinedumichael.netlify.app/","https://github.com/MichaelFX-1/Chinedu-Michael-Portfolio"]},
 {project:"Yhudee Empire",no:"05",summary:"Luxury retail storefront",
  blocks:[
   ["USE CASE","A luxury e-commerce experience for timepieces, jewellery and accessories, designed around a long-form digital showroom."],
   ["MY ROLE","Frontend implementation of the storefront, catalogue interactions, shopping-bag behaviour and responsive presentation."],
   ["KEY FEATURES","47-product catalogue; search and category filtering; sorting by price and name; persistent shopping bag; pricing and gift-wrap calculations; WhatsApp / email checkout; dark / light theme persistence."],
   ["TECHNICAL FOCUS","JavaScript state management, dynamic rendering, localStorage, responsive CSS, browser APIs and commerce logic."],
   ["CHALLENGE","Delivering a complete front-end shopping journey without introducing a framework or backend."],
   ["HOW I SOLVED IT","Separated product data, application state and UI rendering; used localStorage for persistence and generated customer-ready WhatsApp/email order messages."],
   ["RESULT / CURRENT STATE","A deployed static commerce prototype demonstrating practical UI engineering and product-oriented frontend logic.",true],
  ],links:["https://yhudeecollection.netlify.app/","https://github.com/MichaelFX-1/Yhudee-Empire"]},
 {project:"Sage Arts",no:"06",summary:"Business services platform",
  blocks:[
   ["USE CASE","A commercial service website presenting signage, portraits, branding, printing and merchandise services with a clear path to enquiry."],
   ["MY ROLE","Frontend implementation of service presentation, portfolio interactions, responsive navigation and contact experience."],
   ["KEY FEATURES","Service catalogue; portfolio filtering; five-step process section; quote/contact form; theme switching; responsive interactions and reveal animations."],
   ["TECHNICAL FOCUS","Information architecture, dynamic rendering, responsive layout, interaction states and enquiry-oriented UX."],
   ["CHALLENGE","Communicating many creative services without making the site difficult to scan."],
   ["HOW I SOLVED IT","Grouped services and portfolio work into clear sections, used filtering and progressive reveal interactions, and provided direct quote/contact actions."],
   ["RESULT / CURRENT STATE","A deployed service website demonstrating content hierarchy and enquiry-focused interface design.",true],
  ],links:["https://sageartcollection.netlify.app/","https://github.com/MichaelFX-1/Sage-Arts"]},
 {project:"Kulvix Project",no:"07",summary:"Corporate / portfolio web template",
  blocks:[
   ["USE CASE","A responsive professional template focused on structured presentation of projects, profile information and contact options."],
   ["MY ROLE","Frontend implementation of the page structure, responsive layout and visual presentation."],
   ["KEY FEATURES","Responsive hero section; project showcase; hero and profile content; contact flow; mobile-friendly navigation."],
   ["TECHNICAL FOCUS","Semantic HTML structure, CSS layout, responsive presentation and information hierarchy."],
   ["CHALLENGE","Creating a clean, professional interface from a simple template structure while keeping content easy to scan."],
   ["HOW I SOLVED IT","Used structured sections, responsive CSS and clear navigation patterns to separate identity, work and contact content."],
   ["RESULT / CURRENT STATE","A deployed business/portfolio template demonstrating responsive layout and content structure.",true],
  ],links:["https://kulvixproject.netlify.app/","https://github.com/MichaelFX-1/Project"]},
 {project:"POW — Portfolio Template 2",no:"08",summary:"Portfolio system iteration",
  blocks:[
   ["USE CASE","A second POW template iteration exploring a more playful, editable portfolio experience."],
   ["MY ROLE","Frontend implementation of the typed data layer, interface behaviour and presentation system."],
   ["KEY FEATURES","Typed portfolio data model; editable content structure; theme controls; import / export workflow; 3D scene and motion effects; zero-build browser runtime."],
   ["TECHNICAL FOCUS","TypeScript data modelling, DOM-driven runtime behaviour and reusable portfolio presentation."],
   ["CHALLENGE","Keeping the second template consistent and editable while supporting richer visual interactions."],
   ["HOW I SOLVED IT","Defined a typed PortfolioData model, compiled TypeScript to browser-ready JavaScript and kept the runtime dependency-light."],
   ["RESULT / CURRENT STATE","GitHub source is available; no separate live deployment was provided in the supplied portfolio material.",true],
  ],links:["https://github.com/MichaelFX-1/Portfolio-Template-2"]}
];


/* Contextual project case-study modal. */
const caseStudyByProject = new Map(caseStudies.map(item => [item.project, item]));
caseStudyByProject.set("Personal Portfolio", caseStudyByProject.get("Chinedu Michael Portfolio"));
const useCaseModal = document.createElement("div");
useCaseModal.className = "cm-usecase-modal";
useCaseModal.id = "cmUseCaseModal";
useCaseModal.hidden = true;
useCaseModal.setAttribute("role", "dialog");
useCaseModal.setAttribute("aria-modal", "true");
useCaseModal.setAttribute("aria-labelledby", "cmUseCaseTitle");
useCaseModal.innerHTML = '<div class="cm-usecase-backdrop" data-usecase-close></div><section class="cm-usecase-window" role="document" tabindex="-1"><header class="cm-usecase-topbar"><div class="cm-usecase-topcopy"><span class="cm-usecase-kicker">PROJECT DEEP DIVE · USE CASE</span><span class="cm-usecase-counter"></span></div><button class="cm-usecase-close" type="button" aria-label="Close use case" data-usecase-close>×</button></header><div class="cm-usecase-scroll"><div class="cm-usecase-heading"><span class="cm-case-badge">USE CASE / IMPLEMENTATION / EVIDENCE</span><h2 id="cmUseCaseTitle"></h2><p class="cm-usecase-summary"></p></div><figure class="cm-usecase-visual" hidden><img alt="" loading="lazy" decoding="async"><figcaption>PROJECT INTERFACE PREVIEW</figcaption></figure><div class="cm-case-content"></div><div class="cm-case-links"></div></div></section>';
document.body.appendChild(useCaseModal);
let lastUseCaseTrigger = null;
function openProjectUseCase(project, trigger) {
  const item = caseStudyByProject.get(project);
  const projectData = devProjects.find(entry => entry.title === project);
  if (!item) return;
  lastUseCaseTrigger = trigger || document.activeElement;
  useCaseModal.querySelector("#cmUseCaseTitle").textContent = item.project;
  useCaseModal.querySelector(".cm-usecase-summary").textContent = item.summary;
  useCaseModal.querySelector(".cm-usecase-counter").textContent = "CASE STUDY " + item.no + " / 08";
  const visual = useCaseModal.querySelector(".cm-usecase-visual");
  const visualImage = visual.querySelector("img");
  const liveUrl = projectData && projectData.link;
  if (liveUrl && /^https:\/\//i.test(liveUrl) && liveUrl.includes(".netlify.app")) {
    visual.hidden = false;
    visualImage.src = "https://image.thum.io/get/width/1440/crop/1000/wait/5/noanimate/" + liveUrl;
    visualImage.alt = item.project + " live website interface preview";
  } else {
    visual.hidden = true;
    visualImage.removeAttribute("src");
    visualImage.alt = "";
  }
  useCaseModal.querySelector(".cm-case-content").innerHTML = item.blocks.map(block =>
    '<article class="cm-case-block ' + (block[2] ? "is-full" : "") + '"><h3>' + esc(block[0]) + '</h3><p>' + esc(block[1]) + '</p></article>'
  ).join("");
  useCaseModal.querySelector(".cm-case-links").innerHTML = item.links.map((url,index) =>
    '<a class="cm-case-link ' + (index===0 && item.links.length>1 ? "is-primary" : "") + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + (index===0 && item.links.length>1 ? "Live project ↗" : "GitHub ↗") + '</a>'
  ).join("");
  useCaseModal.hidden = false;
  document.body.classList.add("cm-usecase-open");
  useCaseModal.querySelector(".cm-usecase-close").focus();
}
function closeProjectUseCase() {
  if (useCaseModal.hidden) return;
  useCaseModal.hidden = true;
  document.body.classList.remove("cm-usecase-open");
  if (lastUseCaseTrigger && typeof lastUseCaseTrigger.focus === "function") lastUseCaseTrigger.focus();
}
useCaseModal.addEventListener("click", event => {
  if (event.target.closest("[data-usecase-close]")) closeProjectUseCase();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !useCaseModal.hidden) closeProjectUseCase();
});
/* =================== Renderers =================== */
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* New "browser window" cover used by both projects and experience cards.
  Matches the template: traffic-light dots, code snippet, big title + subtitle. */
function coverBlock(p) {
  const hasLivePreview = /^https?:\/\//i.test(p.link) && /\.netlify\.app(?:\/|$)/i.test(p.link);
  const hasCustomPreview = Boolean(p.previewImage);
  const hasPreview = hasCustomPreview || hasLivePreview;
  const previewUrl = hasCustomPreview ? p.previewImage : (hasLivePreview
    ? `https://image.thum.io/get/width/1440/crop/1000/wait/5/noanimate/${p.link}`
    : "");
  return `<div class="pc-cover pc-cover--preview${p.codeName === "pow2" ? " pc-cover--fullpage" : ""}${hasPreview ? " has-preview" : " preview-unavailable"}">
    ${hasPreview
      ? `<img class="project-preview-image${p.codeName === "quiz" ? " project-preview-image--quiz" : ""}${p.codeName === "pow2" ? " project-preview-image--fullpage" : ""}" src="${esc(previewUrl)}" alt="${esc(p.title)} preview" loading="eager" decoding="async" referrerpolicy="no-referrer" onerror="this.closest('.pc-cover').classList.add('preview-unavailable');this.remove();">`
      : ""}
    <div class="preview-fallback" aria-label="Preview unavailable">
      <span class="preview-fallback-label">${hasPreview ? (hasCustomPreview ? "CERTIFICATE PREVIEW" : "LIVE WEBSITE PREVIEW") : "ACHIEVEMENT"}</span>
      <strong>${esc(p.title)}</strong>
      <span>${hasPreview ? "Preview could not be loaded" : esc(p.subtitle)}</span>
    </div>
    <span class="preview-category">${esc(p.category)}</span>
  </div>`;
}




function projCard(p, opts = {}) {
  const featured = opts.featured ? " proj-card--featured" : "";
  const isLiveSite = /^https?:\/\//i.test(p.link) && String(p.link).includes(".netlify.app");
  const isSourceLink = String(p.link || "").includes("github.com");
  const secondaryUrl = p.github && p.github !== p.link ? p.github : "";
  const caseStudy = opts.kind === "experience" ? null : caseStudyByProject.get(p.title);
  const actions = [];
  if (secondaryUrl) actions.push({label:"GitHub ↗",url:secondaryUrl});
  if (isLiveSite) actions.push({label:p.codeName === "quiz" ? "Play Quiz ↗" : "Live ↗",url:p.link});
  else if (!secondaryUrl && isSourceLink) actions.push({label:"GitHub ↗",url:p.link});
  else if (!isSourceLink && p.link) actions.push({label:p.primaryActionLabel || "Project ↗",url:p.link});
  return '<article class="floating-card proj-card proj-card--template' + featured + '">' +
    coverBlock(p) +
    '<div class="pc-body"><div class="pc-meta-row"><div class="pc-meta">' + esc(p.year) + ' · ' + esc(p.category) + '</div>' +
    '<a href="' + esc(p.link) + '" target="_blank" rel="noopener noreferrer" class="pc-arrow" aria-label="Open primary link for ' + esc(p.title) + '">↗</a></div>' +
    '<h4 class="pc-title">' + esc(p.title) + '</h4><p class="pc-desc">' + esc(p.description) + '</p>' +
    '<div class="tags">' + p.tags.map(t => '<span class="tag">' + esc(t) + '</span>').join("") + '</div>' +
    '<div class="proj-links" data-liquid-actions><span class="proj-link-indicator" aria-hidden="true"></span>' +
    actions.map(action => '<a href="' + esc(action.url) + '" target="_blank" rel="noopener noreferrer" class="proj-action">' + action.label + '</a>').join("") +
    (caseStudy ? '<button type="button" class="proj-action proj-action--case" data-case-project="' + esc(p.title) + '">Use Case <span aria-hidden="true">↗</span></button>' : '') +
    '</div></div></article>';
}
document.getElementById("devProjects").innerHTML = devProjects.map((p, i) => projCard(p, { featured: i === 0 })).join("");
document.getElementById("experienceGrid").innerHTML = experience.map(p => projCard(p, { kind: "experience" })).join("");
document.getElementById("achievementsGrid").innerHTML = achievements.map(p => projCard(p, { kind: "experience" })).join("");

/* Independent sliding liquid-glass selector for each project's action rail. */
document.querySelectorAll("[data-liquid-actions]").forEach(group => {
  const indicator = group.querySelector(".proj-link-indicator");
  const actions = Array.from(group.querySelectorAll(".proj-action"));
  function activate(action) {
    if (!indicator || !action) return;
    const a = action.getBoundingClientRect();
    const g = group.getBoundingClientRect();
    indicator.style.width = a.width + "px";
    indicator.style.transform = "translateX(" + (a.left - g.left) + "px)";
    indicator.style.opacity = "1";
    actions.forEach(link => link.classList.toggle("is-active", link === action));
  }
  actions.forEach(action => {
    action.addEventListener("click", () => {
      activate(action);
      if (action.hasAttribute("data-case-project")) openProjectUseCase(action.dataset.caseProject, action);
    });
    action.addEventListener("focus", () => activate(action));
  });
  if (actions[0]) requestAnimationFrame(() => activate(actions[0]));
  window.addEventListener("resize", () => activate(group.querySelector(".proj-action.is-active") || actions[0]));
});


/* =================== Behavior =================== */
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme");
const stored = savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";
root.setAttribute("data-theme", stored);

function syncThemeToggle(theme) {
  const isDark = theme === "dark";
  themeToggle.setAttribute("aria-checked", String(isDark));
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  themeToggle.title = isDark ? "Switch to light mode" : "Switch to dark mode";
  themeToggle.classList.toggle("is-dark", isDark);
  themeToggle.querySelector(".theme-toggle-thumb-icon").textContent = isDark ? "☾" : "☀";
}
syncThemeToggle(stored);

function applyTheme(nextTheme) {
  root.setAttribute("data-theme", nextTheme);
  localStorage.setItem("theme", nextTheme);
  syncThemeToggle(nextTheme);
}
themeToggle.addEventListener("click", () => {
  const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  if (typeof document.startViewTransition === "function" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.startViewTransition(() => applyTheme(nextTheme));
  } else {
    applyTheme(nextTheme);
  }
});

const menuButton = document.getElementById("menuBtn");
const navigationLinks = document.getElementById("navLinks");
function setMobileMenu(open) {
  navigationLinks.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  menuButton.textContent = open ? "×" : "☰";
}
menuButton.addEventListener("click", () => {
  setMobileMenu(!navigationLinks.classList.contains("open"));
});
document.addEventListener("click", event => {
  if (!navigationLinks.contains(event.target) && !menuButton.contains(event.target)) {
    setMobileMenu(false);
  }
});
document.querySelectorAll("#navLinks a").forEach(a => a.addEventListener("click", () => {
  setMobileMenu(false);
}));

/* A single liquid-glass capsule follows the active section link. */
const sectionNavLinks = [...document.querySelectorAll("#navLinks .nav-section-link")];
const navIndicator = document.querySelector("#navLinks .nav-indicator");
function moveNavIndicator(link) {
  if (!link) return;
  sectionNavLinks.forEach(item => {
    const active = item === link;
    item.classList.toggle("is-active", active);
    if (active) item.setAttribute("aria-current", "location");
    else item.removeAttribute("aria-current");
  });
  if (!navIndicator || window.matchMedia("(max-width: 860px)").matches) return;
  navIndicator.style.width = `${link.offsetWidth}px`;
  navIndicator.style.transform = `translate(${link.offsetLeft}px, -50%)`;
}
sectionNavLinks.forEach(link => link.addEventListener("click", () => moveNavIndicator(link)));
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting)
      .sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
    if (!visible) return;
    const activeLink = sectionNavLinks.find(link => link.hash === `#${visible.target.id}`);
    if (activeLink) moveNavIndicator(activeLink);
  }, { rootMargin: "-24% 0px -58% 0px", threshold: [0, .15, .35, .6] });
  ["work","experience","achievements","contact"].forEach(id => {
    const section = document.getElementById(id);
    if (section) sectionObserver.observe(section);
  });
} else {
  moveNavIndicator(sectionNavLinks[0]);
}
window.addEventListener("resize", () => {
  const active = sectionNavLinks.find(link => link.classList.contains("is-active")) || sectionNavLinks[0];
  if (active) moveNavIndicator(active);
});
requestAnimationFrame(() => moveNavIndicator(sectionNavLinks[0]));

const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const revealSelector = [
  ".reveal", ".floating-card", ".stat", ".tool",
  ".section-head", ".cm-case-item",
  ".contact-card", ".contact-form", ".cc-tile"
].join(", ");
const revealTargets = [...document.querySelectorAll(revealSelector)];
revealTargets.forEach((el, index) => {
  el.classList.add("reveal");
  el.style.setProperty("--reveal-delay", `${Math.min(index % 6, 5) * 85}ms`);
  if (el.matches(".section-head, .evidence-card, .proj-card, .dl-card, .cm-case-item, .contact-card, .contact-form")) {
    el.classList.add(index % 2 ? "reveal-from-right" : "reveal-from-left");
  }
});
if (!motionQuery.matches && "IntersectionObserver" in window) {
  document.documentElement.classList.add("motion-ready");
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });
  revealTargets.forEach(el => revealObserver.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add("in-view"));
}
const progressBar = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");
let scrollTicking = false;
function updateScrollUI() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  if (progressBar) progressBar.style.transform = `scaleX(${Math.min(100, Math.max(0, progress)) / 100})`;
  if (backToTop) backToTop.style.setProperty("--scroll-progress", `${Math.min(100, Math.max(0, progress))}%`);
  if (backToTop) backToTop.classList.toggle("is-visible", window.scrollY > 640);
  scrollTicking = false;
}
window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateScrollUI);
    scrollTicking = true;
  }
}, { passive: true });
updateScrollUI();
if (backToTop) backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: motionQuery.matches ? "auto" : "smooth" }));

/* Accessible, theme-aware service picker: native select remains the submitted form field. */
const projectSelect = document.querySelector(".project-type-native");
const servicePicker = document.querySelector("[data-service-select]");
if (projectSelect && servicePicker) {
  const pickerButton = servicePicker.querySelector(".service-select-trigger");
  const pickerValue = servicePicker.querySelector("[data-service-value]");
  const pickerMenu = servicePicker.querySelector(".service-select-menu");
  const pickerOptions = [...projectSelect.options].filter(option => option.value);
  pickerMenu.innerHTML = pickerOptions.map((option, index) =>
    `<button type="button" class="service-select-option" role="option" id="service-option-${index}" aria-selected="false" data-value="${esc(option.value)}">${esc(option.textContent)}</button>`
  ).join("");

  function syncServicePicker() {
    const selected = projectSelect.selectedOptions[0];
    pickerValue.textContent = selected && selected.value ? selected.textContent : "Select a service";
    pickerMenu.querySelectorAll(".service-select-option").forEach(option => {
      const active = option.dataset.value === projectSelect.value;
      option.setAttribute("aria-selected", String(active));
      option.classList.toggle("is-selected", active);
    });
  }
  function closeServicePicker(returnFocus = false) {
    pickerMenu.hidden = true;
    pickerButton.setAttribute("aria-expanded", "false");
    pickerButton.removeAttribute("aria-activedescendant");
    if (returnFocus) pickerButton.focus();
  }
  function openServicePicker() {
    pickerMenu.hidden = false;
    pickerButton.setAttribute("aria-expanded", "true");
    const selected = pickerMenu.querySelector('[aria-selected="true"]') || pickerMenu.querySelector(".service-select-option");
    if (selected) {
      pickerButton.setAttribute("aria-activedescendant", selected.id);
      selected.scrollIntoView({ block: "nearest" });
    }
  }
  pickerButton.addEventListener("click", () => {
    if (pickerMenu.hidden) openServicePicker();
    else closeServicePicker();
  });
  pickerMenu.addEventListener("click", event => {
    const option = event.target.closest(".service-select-option");
    if (!option) return;
    projectSelect.value = option.dataset.value;
    projectSelect.dispatchEvent(new Event("change", { bubbles: true }));
    syncServicePicker();
    closeServicePicker(true);
  });
  pickerButton.addEventListener("keydown", event => {
    const options = [...pickerMenu.querySelectorAll(".service-select-option")];
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (pickerMenu.hidden) openServicePicker();
      const current = options.findIndex(option => option.id === pickerButton.getAttribute("aria-activedescendant"));
      const next = event.key === "ArrowDown" ? Math.min(current + 1, options.length - 1) : Math.max(current - 1, 0);
      if (options[next]) {
        pickerButton.setAttribute("aria-activedescendant", options[next].id);
        options[next].scrollIntoView({ block: "nearest" });
      }
    } else if (event.key === "Enter" || event.key === " ") {
      if (!pickerMenu.hidden) {
        event.preventDefault();
        const active = options.find(option => option.id === pickerButton.getAttribute("aria-activedescendant"));
        if (active) active.click();
      } else if (event.key === "ArrowDown") openServicePicker();
    } else if (event.key === "Escape" && !pickerMenu.hidden) {
      event.preventDefault();
      closeServicePicker();
    }
  });
  document.addEventListener("click", event => {
    if (!servicePicker.contains(event.target)) closeServicePicker();
  });
  projectSelect.addEventListener("change", syncServicePicker);
  syncServicePicker();
}

document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const subject = encodeURIComponent(`Project Inquiry: ${f.get("project")}`);
  const body = encodeURIComponent(`Hi Chinedu,\n\nMy name is ${f.get("name")}.\n\n${f.get("message")}\n\nBest regards,\n${f.get("name")}`);
  window.location.href = `mailto:chinedumichael.dev@gmail.com?subject=${subject}&body=${body}`;
});




