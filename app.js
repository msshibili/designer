import { dbService } from './firebase-config.js';

// MAIN INITS
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbarScroll();
  initObserverElements();
  loadPublicData();
});

// Admin Bypass Shortcut (Ctrl + Shift + A)
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
    e.preventDefault();
    sessionStorage.setItem('auto_login', 'true');
    window.location.href = 'admin.html';
  }
});

// THEME SYSTEM
function initTheme() {
  const cachedTheme = localStorage.getItem('theme') || 'dark';
  if (cachedTheme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
  updateThemeToggleIcon();
}

window.toggleTheme = function() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  updateThemeToggleIcon();
};

function updateThemeToggleIcon() {
  const icon = document.getElementById('theme-icon');
  if (!icon) return;
  const isDark = document.documentElement.classList.contains('dark');
  if (isDark) {
    icon.setAttribute('data-lucide', 'sun');
    icon.className = 'w-4.5 h-4.5 text-amber-400';
  } else {
    icon.setAttribute('data-lucide', 'moon');
    icon.className = 'w-4.5 h-4.5 text-slate-700';
  }
  if (window.lucide) window.lucide.createIcons();
}

// NAVIGATION
window.toggleMobileMenu = function() {
  const menu = document.getElementById('mobile-menu');
  const icon = document.getElementById('menu-icon');
  if (!menu) return;
  const isOpen = menu.classList.toggle('open');
  if (isOpen) {
    icon.setAttribute('data-lucide', 'x');
  } else {
    icon.setAttribute('data-lucide', 'menu');
  }
  if (window.lucide) window.lucide.createIcons();
};

window.scrollToSection = function(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
};

window.mobileNavClick = function(id) {
  scrollToSection(id);
  toggleMobileMenu();
};

function initNavbarScroll() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });
}

// SCROLL OBSERVER TRIGGERS
function initObserverElements() {
  // Stats counter observer
  const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateStats();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  const homeSec = document.getElementById('home');
  if (homeSec) statsObserver.observe(homeSec);

  // Skill meters observer
  const skillsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateSkills();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  const skillsSec = document.getElementById('skills');
  if (skillsSec) skillsObserver.observe(skillsSec);
}

function animateStats() {
  const counters = document.querySelectorAll('.stats-counter');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target') || '0', 10);
    const duration = 1800; // ms
    let startTime = null;

    const run = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const rate = Math.min(progress / duration, 1);
      const easedRate = rate * (2 - rate);
      counter.innerText = Math.floor(easedRate * target);
      if (rate < 1) {
        requestAnimationFrame(run);
      } else {
        counter.innerText = target;
      }
    };
    requestAnimationFrame(run);
  });
}

function animateSkills() {
  const fillBars = document.querySelectorAll('.skill-fill-bar');
  fillBars.forEach(bar => {
    const percent = bar.getAttribute('data-percent');
    bar.style.width = percent + '%';
  });
}

// DATA LOADING
let globalProjects = [];
let globalPosters = [];
let activeCategory = 'All';

async function loadPublicData() {
  try {
    // 1. Settings
    const settings = await dbService.getSettings();
    document.title = settings.seoTitle || 'AURA | Luxury Portfolio';
    document.querySelectorAll('#footer-brand-name, #footer-year').forEach(el => {
      if (el.id === 'footer-brand-name') el.innerText = settings.websiteName;
      if (el.id === 'footer-year') el.innerText = new Date().getFullYear();
    });
    
    // Social connect links
    const socialContainer = document.getElementById('footer-social-links');
    if (socialContainer && settings.socialLinks) {
      socialContainer.innerHTML = Object.entries(settings.socialLinks)
        .filter(([_, url]) => url)
        .map(([key, url]) => `
          <a href="${url}" target="_blank" rel="noopener noreferrer" class="capitalize text-foreground/75 hover:text-accent-blue hover:translate-x-1 transition-all duration-300 w-fit flex items-center gap-1.5">
            <i data-lucide="${getSocialIcon(key)}" class="w-4 h-4 text-accent-blue"></i> ${key}
          </a>
        `).join('');
    }

    // Contact details bindings
    const mailLink = document.getElementById('contact-details-email');
    if (mailLink) {
      mailLink.href = `mailto:${settings.email}`;
      mailLink.innerText = settings.email;
    }
    const phoneLink = document.getElementById('contact-details-phone');
    if (phoneLink) {
      phoneLink.href = `tel:${settings.phone.replace(/[^0-9+]/g, '')}`;
      phoneLink.innerText = settings.phone;
    }
    const footMail = document.getElementById('footer-email-link');
    if (footMail) {
      footMail.href = `mailto:${settings.email}`;
      footMail.innerHTML = `<i data-lucide="mail" class="w-4 h-4"></i> ${settings.email}`;
    }
    const footPhone = document.getElementById('footer-phone-link');
    if (footPhone) {
      footPhone.href = `tel:${settings.phone.replace(/[^0-9+]/g, '')}`;
      footPhone.innerHTML = `<i data-lucide="phone" class="w-4 h-4"></i> ${settings.phone}`;
    }

    // 2. Projects
    globalProjects = await dbService.getProjects();
    renderProjectFilters();
    renderProjectsGrid();

    // 3. Posters
    globalPosters = await dbService.getPosters();
    renderPostersGrid();

    // 4. Services
    const services = await dbService.getServices();
    renderServicesGrid(services);

    // 5. Skills
    const skills = await dbService.getSkills();
    renderSkillsGrid(skills);

    // 6. About Biography details
    const about = await dbService.getAbout();
    renderAboutSection(about);

    // 7. Testimonials
    const test = await dbService.getTestimonials();
    initTestimonialsSlider(test);

    // Final Lucide Trigger
    if (window.lucide) window.lucide.createIcons();

  } catch (e) {
    console.error("Public data load error:", e);
  }
}

function getSocialIcon(key) {
  const map = {
    behance: 'compass',
    dribbble: 'layers',
    instagram: 'instagram',
    linkedin: 'linkedin',
    github: 'github'
  };
  return map[key] || 'external-link';
}

// RENDERERS: PROJECTS
function renderProjectFilters() {
  const container = document.getElementById('project-tabs-container');
  if (!container) return;

  const published = globalProjects.filter(p => p.published);
  const categories = ['All', ...Array.from(new Set(published.map(p => p.category)))];

  container.innerHTML = categories.map(cat => `
    <button onclick="setProjectCategory('${cat}', this)" class="px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
      activeCategory === cat
        ? 'bg-foreground text-background scale-105 shadow-md'
        : 'border border-card-border glass-panel text-foreground/77 hover:bg-foreground/5'
    }">
      ${cat}
    </button>
  `).join('');
}

window.setProjectCategory = function(cat, element) {
  activeCategory = cat;
  
  // Set styles
  const buttons = element.parentElement.querySelectorAll('button');
  buttons.forEach(btn => {
    btn.className = "px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 border border-card-border glass-panel text-foreground/77 hover:bg-foreground/5";
  });
  element.className = "px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 bg-foreground text-background scale-105 shadow-md";

  renderProjectsGrid();
};

window.handleProjectSearch = function() {
  renderProjectsGrid();
};

function renderProjectsGrid() {
  const container = document.getElementById('projects-grid-container');
  if (!container) return;

  const searchVal = document.getElementById('project-search-input').value.toLowerCase();
  const published = globalProjects.filter(p => p.published);

  const filtered = published.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = 
      p.title.toLowerCase().includes(searchVal) ||
      p.description.toLowerCase().includes(searchVal) ||
      p.software.some(s => s.toLowerCase().includes(searchVal));
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center py-20 glass-panel border border-card-border rounded-3xl mt-4">
        <p class="text-foreground/50 text-sm">No projects found matching the criteria.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(proj => `
    <div class="group rounded-3xl border border-card-border p-4 glass-panel flex flex-col gap-4 hover-lift hover:border-accent-blue/30 cursor-pointer shadow-lg">
      <a href="projects.html?slug=${proj.slug}" class="block flex-grow flex flex-col gap-4 text-decoration-none color-inherit">
        <!-- Photo -->
        <div class="w-full aspect-[4/3] rounded-2xl overflow-hidden relative bg-black/5 dark:bg-white/5">
          ${proj.images && proj.images[0]
            ? `<img src="${proj.images[0]}" alt="${proj.title}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy">`
            : `<div class="w-full h-full flex items-center justify-center text-foreground/30 text-xs">No image</div>`
          }
          ${proj.featured ? `<span class="absolute top-4 left-4 px-3 py-1 rounded-full bg-accent-blue text-white text-[10px] font-bold uppercase tracking-wider shadow">Featured</span>` : ''}
          <span class="absolute bottom-4 right-4 px-3 py-1 rounded-full glass-panel border border-card-border/60 text-foreground text-[10px] font-bold uppercase tracking-wider">${proj.year}</span>
        </div>

        <!-- Meta -->
        <div class="flex flex-col gap-2">
          <div class="flex justify-between items-start gap-4">
            <span class="text-[10px] uppercase font-bold tracking-widest text-accent-blue">${proj.category}</span>
            <i data-lucide="arrow-up-right" class="w-4 h-4 text-foreground/40 group-hover:text-accent-blue group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"></i>
          </div>
          <h3 class="text-xl font-bold font-sans tracking-tight group-hover:text-accent-blue transition-colors text-foreground">${proj.title}</h3>
          <p class="text-sm text-foreground/60 line-clamp-2 leading-relaxed font-light">${proj.description}</p>
          <div class="flex flex-wrap gap-1.5 mt-2">
            ${proj.software.map(s => `<span class="px-2.5 py-0.5 rounded text-[10px] font-semibold bg-foreground/5 dark:bg-white/5 text-foreground/60 border border-card-border/40">${s}</span>`).join('')}
          </div>
        </div>
      </a>
    </div>
  `).join('');

  if (window.lucide) window.lucide.createIcons();
}

// RENDERERS: POSTERS
function renderPostersGrid() {
  const container = document.getElementById('posters-grid-container');
  if (!container) return;

  container.innerHTML = globalPosters.map((poster, index) => `
    <div onclick="openLightbox(${index})" class="poster-item-wrap cursor-pointer">
      <div class="poster-frame">
        <div class="poster-inner-box">
          <img src="${poster.imageUrl}" alt="${poster.title}" class="poster-img" loading="lazy">
          <div class="zoom-overlay">
            <div class="zoom-icon-wrapper">
              <i data-lucide="maximize-2" class="w-4 h-4"></i>
            </div>
          </div>
        </div>
      </div>
      <div class="poster-label-block">
        <div class="poster-label-flex">
          <h3 class="poster-card-title group-hover:text-accent-blue transition-colors">${poster.title}</h3>
          <span class="poster-card-num">0${index + 1}</span>
        </div>
        <span class="poster-card-sub">Fine Art Print</span>
      </div>
    </div>
  `).join('');

  if (window.lucide) window.lucide.createIcons();
}

// LIGHTBOX CONTROL STATE
let activeLightboxIndex = null;

window.openLightbox = function(index) {
  activeLightboxIndex = index;
  const overlay = document.getElementById('lightbox');
  if (!overlay) return;
  overlay.classList.add('open');
  updateLightboxContent();
};

window.closeLightbox = function() {
  const overlay = document.getElementById('lightbox');
  if (overlay) overlay.classList.remove('open');
  activeLightboxIndex = null;
};

window.navigateLightbox = function(e, direction) {
  if (e) e.stopPropagation();
  if (activeLightboxIndex === null) return;
  const nextIdx = activeLightboxIndex + direction;
  if (nextIdx < 0) {
    activeLightboxIndex = globalPosters.length - 1;
  } else if (nextIdx >= globalPosters.length) {
    activeLightboxIndex = 0;
  } else {
    activeLightboxIndex = nextIdx;
  }
  updateLightboxContent();
};

function updateLightboxContent() {
  if (activeLightboxIndex === null) return;
  const poster = globalPosters[activeLightboxIndex];
  document.getElementById('lightbox-img').src = poster.imageUrl;
  document.getElementById('lightbox-title').innerText = poster.title;
  document.getElementById('lightbox-counter').innerText = `Poster ${activeLightboxIndex + 1} of ${globalPosters.length}`;
}

// Keyboard lightbox navigation
document.addEventListener('keydown', (e) => {
  if (activeLightboxIndex === null) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') navigateLightbox(null, -1);
  if (e.key === 'ArrowRight') navigateLightbox(null, 1);
});

// SERVICES
function renderServicesGrid(services) {
  const container = document.getElementById('services-grid-container');
  if (!container) return;

  container.innerHTML = services.map(ser => `
    <div class="p-8 rounded-3xl border border-card-border glass-panel hover-lift hover:border-accent-blue/30 shadow-lg flex flex-col gap-5 text-center items-center">
      <div class="w-12 h-12 rounded-2xl bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center text-accent-blue">
        <i data-lucide="${getServiceIcon(ser.iconName)}" class="w-5.5 h-5.5"></i>
      </div>
      <div class="flex flex-col gap-2">
        <h3 class="text-lg font-bold tracking-tight text-foreground font-sans">${ser.title}</h3>
        <p class="text-sm text-foreground/60 leading-relaxed font-light">${ser.description}</p>
      </div>
    </div>
  `).join('');
  
  if (window.lucide) window.lucide.createIcons();
}

function getServiceIcon(name) {
  const map = {
    Compass: 'compass',
    Layers: 'layers',
    ImageIcon: 'image',
    Box: 'box',
    Monitor: 'monitor',
    Share2: 'share-2',
    FileText: 'file-text',
    Printer: 'printer'
  };
  return map[name] || 'layers';
}

// SKILLS
function renderSkillsGrid(skills) {
  const creativeList = document.getElementById('creative-skills-list');
  const softwareList = document.getElementById('software-skills-list');
  if (!creativeList || !softwareList) return;

  const creative = skills.filter(s => s.category === 'Creative');
  const software = skills.filter(s => s.category === 'Software');

  const getBarHtml = (s) => `
    <div class="flex flex-col gap-2">
      <div class="flex justify-between items-baseline text-xs font-semibold uppercase tracking-wider text-foreground/75">
        <span>${s.name}</span>
        <span class="font-mono">${s.percentage}%</span>
      </div>
      <div class="w-full h-1 bg-foreground/5 dark:bg-white/5 rounded-full overflow-hidden border border-card-border/40">
        <div class="skill-fill-bar h-full bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan rounded-full transition-all duration-1000 ease-out" style="width: 0%" data-percent="${s.percentage}"></div>
      </div>
    </div>
  `;

  creativeList.innerHTML = creative.map(getBarHtml).join('');
  softwareList.innerHTML = software.map(getBarHtml).join('');
}

// ABOUT SECTION
function renderAboutSection(about) {
  const photo = document.getElementById('about-photo');
  const bio = document.getElementById('about-biography');
  const swBadge = document.getElementById('about-software-badges');
  const experienceContainer = document.getElementById('about-experience-timeline');
  const educationContainer = document.getElementById('about-education-timeline');
  const certContainer = document.getElementById('about-certificates-grid');

  if (photo && about.photoUrl) photo.src = about.photoUrl;
  if (bio) bio.innerText = about.biography || '';
  
  if (swBadge && about.software) {
    swBadge.innerHTML = about.software.map(s => `
      <span class="px-4 py-2 rounded-full text-xs font-semibold border border-card-border glass-panel text-foreground/80 hover:border-accent-blue/30 transition-colors">
        ${s}
      </span>
    `).join('');
  }

  // Work experience
  if (experienceContainer) {
    const exp = about.experience || [];
    experienceContainer.innerHTML = exp.map((item, index) => `
      <div class="relative">
        <span class="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-accent-blue bg-background"></span>
        <span class="font-mono text-xs text-accent-blue font-bold block mb-1">${item.year}</span>
        <h4 class="text-base font-bold tracking-tight text-foreground">${item.role}</h4>
        <span class="text-xs font-semibold text-foreground/60 block">${item.company}</span>
        <p class="text-xs text-foreground/65 font-light mt-2 leading-relaxed">${item.description}</p>
      </div>
    `).join('');
    if (exp.length === 0) experienceContainer.innerHTML = `<p class="text-xs text-foreground/45">No experience details configured.</p>`;
  }

  // Education
  if (educationContainer) {
    const edu = about.education || [];
    educationContainer.innerHTML = edu.map((item, index) => `
      <div class="relative">
        <span class="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-accent-blue bg-background"></span>
        <span class="font-mono text-xs text-accent-blue font-bold block mb-1">${item.year}</span>
        <h4 class="text-base font-bold tracking-tight text-foreground">${item.degree}</h4>
        <span class="text-xs text-foreground/60 block">${item.institution}</span>
      </div>
    `).join('');
    if (edu.length === 0) educationContainer.innerHTML = `<p class="text-xs text-foreground/45">No education logs configured.</p>`;
  }

  // Certificates
  if (certContainer) {
    const certs = about.certificates || [];
    certContainer.innerHTML = certs.map((item, index) => `
      <div class="p-5 rounded-2xl border border-card-border glass-panel flex flex-col gap-2 hover:border-accent-blue/30 transition-all duration-300 text-center items-center justify-center">
        <span class="font-mono text-[10px] text-accent-blue font-bold">${item.year}</span>
        <h4 class="text-sm font-bold tracking-tight leading-snug text-foreground">${item.title}</h4>
        <span class="text-xs text-foreground/50">${item.issuer}</span>
      </div>
    `).join('');
    if (certs.length === 0) certContainer.innerHTML = `<p class="text-xs text-foreground/45 text-center col-span-full">No certificates configured.</p>`;
  }
}

// TESTIMONIALS SLIDER CONTROLLER
let activeTestimonialIndex = 0;
let testimonialsList = [];

function initTestimonialsSlider(test) {
  testimonialsList = test;
  if (testimonialsList.length === 0) return;
  activeTestimonialIndex = 0;
  renderTestimonialActive();
}

window.navigateTestimonial = function(direction) {
  if (testimonialsList.length === 0) return;
  const nextIdx = activeTestimonialIndex + direction;
  if (nextIdx < 0) {
    activeTestimonialIndex = testimonialsList.length - 1;
  } else if (nextIdx >= testimonialsList.length) {
    activeTestimonialIndex = 0;
  } else {
    activeTestimonialIndex = nextIdx;
  }
  renderTestimonialActive();
};

window.jumpToTestimonial = function(idx) {
  activeTestimonialIndex = idx;
  renderTestimonialActive();
};

function renderTestimonialActive() {
  const content = document.getElementById('testimonial-slide-content');
  const bullets = document.getElementById('testimonial-bullets');
  if (!content) return;

  const item = testimonialsList[activeTestimonialIndex];
  
  content.style.opacity = 0;
  setTimeout(() => {
    content.innerHTML = `
      <div class="w-20 h-20 rounded-full overflow-hidden border border-card-border shadow-md">
        <img src="${item.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80'}" alt="${item.name}" class="w-full h-full object-cover">
      </div>
      <p class="text-base sm:text-xl text-foreground/80 font-serif italic max-w-3xl leading-relaxed">
        &ldquo;${item.comment}&rdquo;
      </p>
      <div class="flex flex-col gap-0.5">
        <h4 class="text-sm font-bold tracking-tight text-foreground">${item.name}</h4>
        <span class="text-[10px] font-bold uppercase tracking-widest text-foreground/45">${item.role} &bull; ${item.company}</span>
      </div>
    `;
    content.style.opacity = 1;
  }, 150);

  // Render bullet paginators
  if (bullets) {
    bullets.innerHTML = testimonialsList.map((_, i) => `
      <button onclick="jumpToTestimonial(${i})" class="w-2 h-2 rounded-full transition-all duration-300 ${
        activeTestimonialIndex === i ? 'bg-foreground scale-125' : 'bg-foreground/20'
      }"></button>
    `).join('');
  }
}

// PUBLIC CONTACT FORM SUBMISSIONS
window.submitContactMessage = async function(e) {
  e.preventDefault();
  const form = document.getElementById('contact-message-form');
  const errorDiv = document.getElementById('contact-form-error');
  const submitBtn = document.getElementById('contact-submit-btn');

  const name = document.getElementById('contact-name').value;
  const email = document.getElementById('contact-email').value;
  const phone = document.getElementById('contact-phone').value;
  const message = document.getElementById('contact-message').value;

  if (!name || !email || !message) {
    errorDiv.innerText = "Please fill in all required fields (Name, Email, Message).";
    errorDiv.classList.remove('hidden');
    return;
  }

  errorDiv.classList.add('hidden');
  submitBtn.disabled = true;
  submitBtn.innerHTML = `<span class="w-4 h-4 border-2 border-background border-t-transparent rounded-full animate-spin"></span> Transmitting...`;

  try {
    await dbService.addMessage({ name, email, phone, message });
    form.classList.add('hidden');
    document.getElementById('contact-success-box').classList.remove('hidden');
  } catch (err) {
    console.error(err);
    errorDiv.innerText = "An error occurred. Please try again.";
    errorDiv.classList.remove('hidden');
    submitBtn.disabled = false;
    submitBtn.innerHTML = `Transmit Message <i data-lucide="send" class="w-4 h-4 text-accent-blue"></i>`;
    if (window.lucide) window.lucide.createIcons();
  }
};

window.resetContactForm = function() {
  const form = document.getElementById('contact-message-form');
  form.reset();
  document.getElementById('contact-success-box').classList.add('hidden');
  form.classList.remove('hidden');
  document.getElementById('contact-submit-btn').disabled = false;
  document.getElementById('contact-submit-btn').innerHTML = `Transmit Message <i data-lucide="send" class="w-4 h-4 text-accent-blue"></i>`;
  if (window.lucide) window.lucide.createIcons();
};
