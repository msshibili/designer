import { dbService, getAuthService } from './firebase-config.js';

// MAIN INITS
let authService = null;
let currentTab = 'overview';

document.addEventListener('DOMContentLoaded', () => {
  authService = getAuthService();
  initAuthObserver();
  initTheme();

  // Shortcut auto-login handler
  setTimeout(() => {
    if (sessionStorage.getItem('auto_login') === 'true') {
      sessionStorage.removeItem('auto_login');
      const emailInput = document.getElementById('login-email');
      const passInput = document.getElementById('login-pass');
      if (emailInput && passInput) {
        emailInput.value = 'admin@auracreative.studio';
        passInput.value = 'luxury2026';
        const form = document.getElementById('login-form');
        if (form) form.requestSubmit();
      }
    }
  }, 300);
});

// Direct Keypress Shortcut (Ctrl + Shift + A) on Admin Portal
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
    e.preventDefault();
    const emailInput = document.getElementById('login-email');
    const passInput = document.getElementById('login-pass');
    if (emailInput && passInput) {
      emailInput.value = 'admin@auracreative.studio';
      passInput.value = 'luxury2026';
      const form = document.getElementById('login-form');
      if (form) form.requestSubmit();
    }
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

// AUTHENTICATION OBSERVER
function initAuthObserver() {
  authService.onStateChange((user) => {
    const loginBox = document.getElementById('login-container');
    const dashBox = document.getElementById('dashboard-container');
    
    if (user) {
      loginBox.classList.add('hidden');
      dashBox.classList.remove('hidden');
      loadAdminDashboardData();
    } else {
      dashBox.classList.add('hidden');
      loginBox.classList.remove('hidden');
    }
    
    if (window.lucide) window.lucide.createIcons();
  });
}

window.handleAdminLogin = async function(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value;
  const pass = document.getElementById('login-pass').value;
  const errorDiv = document.getElementById('login-error');
  const submitBtn = document.getElementById('login-submit-btn');

  errorDiv.classList.add('hidden');
  submitBtn.disabled = true;
  submitBtn.innerHTML = `<span class="w-4 h-4 border-2 border-background border-t-transparent rounded-full animate-spin"></span> Verifying...`;

  try {
    await authService.signIn(email, pass);
  } catch (err) {
    console.error(err);
    errorDiv.innerText = err.message || "Failed to authenticate.";
    errorDiv.classList.remove('hidden');
    submitBtn.disabled = false;
    submitBtn.innerHTML = `Access Workspace <i data-lucide="key" class="w-4 h-4 text-accent-blue"></i>`;
    if (window.lucide) window.lucide.createIcons();
  }
};

window.handleAdminLogout = async function() {
  if (confirm("Are you sure you want to exit the administrative control panel?")) {
    await authService.signOut();
  }
};

// TAB SWITCHING NAVIGATION
window.switchTab = function(tabId) {
  currentTab = tabId;
  
  // Set tab buttons active
  const buttons = document.querySelectorAll('#admin-sidebar-menu button');
  buttons.forEach(btn => {
    btn.classList.remove('active');
  });
  
  // Find current button and set active
  const targetBtn = Array.from(buttons).find(btn => btn.getAttribute('onclick').includes(tabId));
  if (targetBtn) targetBtn.classList.add('active');

  // Switch panels
  const panels = document.querySelectorAll('main section.admin-section-view');
  panels.forEach(panel => {
    panel.classList.add('hidden');
  });
  
  const targetPanel = document.getElementById(`tab-${tabId}`);
  if (targetPanel) targetPanel.classList.remove('hidden');

  if (window.lucide) window.lucide.createIcons();
};

// DASHBOARD WORKSPACE LOADING
async function loadAdminDashboardData() {
  try {
    const projects = await dbService.getProjects();
    const posters = await dbService.getPosters();
    const hires = await dbService.getHireRequests();
    const msgs = await dbService.getMessages();
    const services = await dbService.getServices();
    const skills = await dbService.getSkills();
    const test = await dbService.getTestimonials();
    const about = await dbService.getAbout();
    const settings = await dbService.getSettings();

    // Renders Stats Overview count
    document.getElementById('stat-total-projects').innerText = projects.length;
    document.getElementById('stat-total-posters').innerText = posters.length;
    document.getElementById('stat-active-hires').innerText = hires.filter(h => h.status !== 'Archived' && h.status !== 'Completed').length;
    document.getElementById('stat-inbox-count').innerText = msgs.length;

    // Badges update
    const crmBadge = document.getElementById('crm-badge-count');
    const newHires = hires.filter(h => h.status === 'New').length;
    if (newHires > 0) {
      crmBadge.innerText = newHires;
      crmBadge.classList.remove('hidden');
    } else {
      crmBadge.classList.add('hidden');
    }

    // Render lists
    renderOverviewTable(hires);
    renderAdminProjects(projects);
    renderAdminPosters(posters);
    renderAdminServices(services);
    renderAdminSkills(skills);
    renderAdminTestimonials(test);
    populateAboutForm(about);
    populateSettingsForm(settings);
    renderMessagesList(msgs);
    renderCrmList(hires);

  } catch (err) {
    console.error("Dashboard data load error:", err);
  }
}

// 1. OVERVIEW RECENT BRIEFINGS TABLE
function renderOverviewTable(hires) {
  const container = document.getElementById('overview-recent-table');
  if (!container) return;

  const recents = hires.slice(0, 5);
  if (recents.length === 0) {
    container.innerHTML = `<tr><td colspan="5" class="py-6 text-center text-foreground/45">No project brief logs found.</td></tr>`;
    return;
  }

  container.innerHTML = recents.map(item => `
    <tr class="border-b border-card-border hover:bg-foreground/[0.02]">
      <td class="py-3 px-4 font-bold text-foreground">${item.clientName}</td>
      <td class="py-3 px-4 text-foreground/75">${item.projectType}</td>
      <td class="py-3 px-4 text-foreground/70">${item.budget}</td>
      <td class="py-3 px-4">
        <span class="px-2 py-0.5 rounded text-[10px] font-bold ${getPriorityBadgeClass(item.priority)}">${item.priority}</span>
      </td>
      <td class="py-3 px-4">
        <span class="px-2 py-0.5 rounded text-[10px] font-bold ${getStatusBadgeClass(item.status)}">${item.status}</span>
      </td>
    </tr>
  `).join('');
}

function getPriorityBadgeClass(priority) {
  if (priority === 'High') return 'bg-red-500/10 border border-red-500/20 text-red-500';
  if (priority === 'Medium') return 'bg-amber-500/10 border border-amber-500/20 text-amber-500';
  return 'bg-slate-500/10 border border-slate-500/20 text-foreground/60';
}

function getStatusBadgeClass(status) {
  if (status === 'New') return 'bg-blue-500/10 border border-blue-500/20 text-blue-500';
  if (status === 'In Discussion') return 'bg-purple-500/10 border border-purple-500/20 text-purple-500';
  if (status === 'Active') return 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-500';
  return 'bg-slate-500/10 border border-slate-500/20 text-foreground/50';
}

// 2. PORTFOLIO SHOWCASES (PROJECTS)
function renderAdminProjects(projects) {
  const container = document.getElementById('admin-projects-grid');
  if (!container) return;

  container.innerHTML = projects.map(proj => `
    <div class="p-4 rounded-2xl border border-card-border glass-panel flex flex-col justify-between gap-4">
      <div class="flex flex-col gap-2">
        <div class="w-full aspect-video rounded-xl bg-foreground/5 overflow-hidden border border-card-border/50">
          ${proj.images && proj.images[0] ? `<img src="${proj.images[0]}" class="w-full h-full object-cover">` : `<div class="w-full h-full flex items-center justify-center text-foreground/30 text-xs">No image</div>`}
        </div>
        <div class="flex justify-between items-center mt-1">
          <span class="text-[9px] font-bold uppercase tracking-widest text-accent-blue">${proj.category}</span>
          <span class="text-[9px] font-bold uppercase tracking-widest text-foreground/45">${proj.year}</span>
        </div>
        <h4 class="text-base font-bold text-foreground tracking-tight">${proj.title}</h4>
        <p class="text-xs text-foreground/50 line-clamp-2 leading-relaxed">${proj.description}</p>
      </div>

      <div class="flex gap-2 border-t border-card-border/40 pt-3">
        <button onclick="editProject('${proj.id}')" class="px-4 py-2 rounded-xl border border-card-border glass-panel hover:bg-foreground/5 text-[10px] font-bold uppercase tracking-wider flex-grow">Edit Details</button>
        <button onclick="deleteProject('${proj.id}')" class="px-4 py-2 rounded-xl border border-red-500/20 hover:bg-red-500/10 text-red-500 text-[10px] font-bold uppercase tracking-wider">Delete</button>
      </div>
    </div>
  `).join('');
}

let projectModalImages = [];

window.openProjectModal = function() {
  document.getElementById('project-form').reset();
  document.getElementById('project-id').value = '';
  document.getElementById('project-created-at').value = '';
  projectModalImages = [];
  renderProjectModalThumbnails();
  document.getElementById('project-modal-title').innerText = "Create Showcase Project";
  document.getElementById('project-modal').classList.remove('hidden');
  document.getElementById('project-modal').classList.add('flex');
  if (window.lucide) window.lucide.createIcons();
};

window.closeProjectModal = function() {
  document.getElementById('project-modal').classList.add('hidden');
  document.getElementById('project-modal').classList.remove('flex');
};

window.generateSlug = function(title) {
  const slug = title.toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
  document.getElementById('proj-form-slug').value = slug;
};

window.uploadProjectImages = async function(e) {
  if (e.target.files && e.target.files[0]) {
    const files = Array.from(e.target.files);
    for (const file of files) {
      const url = await dbService.uploadImage(file);
      projectModalImages.push(url);
    }
    renderProjectModalThumbnails();
  }
};

window.removeProjectModalThumbnail = function(idx) {
  projectModalImages.splice(idx, 1);
  renderProjectModalThumbnails();
};

function renderProjectModalThumbnails() {
  const container = document.getElementById('proj-image-thumbnails');
  container.innerHTML = projectModalImages.map((url, idx) => `
    <div class="relative w-16 h-16 rounded-xl border border-card-border/60 overflow-hidden bg-foreground/5">
      <img src="${url}" class="w-full h-full object-cover">
      <button type="button" onclick="removeProjectModalThumbnail(${idx})" class="absolute top-1 right-1 p-0.5 rounded-full bg-black/60 text-white hover:bg-black/90">
        <i data-lucide="x" class="w-3 h-3"></i>
      </button>
    </div>
  `).join('');
  if (window.lucide) window.lucide.createIcons();
}

window.editProject = async function(id) {
  const list = await dbService.getProjects();
  const proj = list.find(p => p.id === id);
  if (!proj) return;

  document.getElementById('project-id').value = proj.id;
  document.getElementById('project-created-at').value = proj.createdAt || '';
  document.getElementById('proj-form-title').value = proj.title;
  document.getElementById('proj-form-slug').value = proj.slug;
  document.getElementById('proj-form-desc').value = proj.description;
  document.getElementById('proj-form-category').value = proj.category;
  document.getElementById('proj-form-year').value = proj.year;
  document.getElementById('proj-form-client').value = proj.client || '';
  document.getElementById('proj-form-software').value = proj.software.join(', ');
  document.getElementById('proj-form-projectLink').value = proj.projectLink || '';
  document.getElementById('proj-form-featured').checked = proj.featured;
  document.getElementById('proj-form-published').checked = proj.published;

  projectModalImages = [...(proj.images || [])];
  renderProjectModalThumbnails();

  document.getElementById('project-modal-title').innerText = "Edit Showcase Project";
  document.getElementById('project-modal').classList.remove('hidden');
  document.getElementById('project-modal').classList.add('flex');
  if (window.lucide) window.lucide.createIcons();
};

window.saveAdminProject = async function(e) {
  e.preventDefault();
  const id = document.getElementById('project-id').value;
  const createdAt = document.getElementById('project-created-at').value;
  const title = document.getElementById('proj-form-title').value;
  const slug = document.getElementById('proj-form-slug').value;
  const description = document.getElementById('proj-form-desc').value;
  const category = document.getElementById('proj-form-category').value;
  const year = document.getElementById('proj-form-year').value;
  const client = document.getElementById('proj-form-client').value;
  const software = document.getElementById('proj-form-software').value.split(',').map(s => s.trim()).filter(Boolean);
  const projectLink = document.getElementById('proj-form-projectLink').value;
  const featured = document.getElementById('proj-form-featured').checked;
  const published = document.getElementById('proj-form-published').checked;

  try {
    await dbService.saveProject({
      id,
      createdAt,
      title,
      slug,
      description,
      category,
      year,
      client,
      software,
      projectLink,
      featured,
      published,
      images: projectModalImages
    });
    closeProjectModal();
    loadAdminDashboardData();
  } catch (err) {
    alert("Project save error: " + err.message);
  }
};

window.deleteProject = async function(id) {
  if (confirm("Are you sure you want to delete this project? This action cannot be undone.")) {
    await dbService.deleteProject(id);
    loadAdminDashboardData();
  }
};

// 3. POSTERS GALLERY
function renderAdminPosters(posters) {
  const container = document.getElementById('admin-posters-grid');
  if (!container) return;

  container.innerHTML = posters.map(poster => `
    <div class="p-3 rounded-2xl border border-card-border glass-panel flex flex-col justify-between gap-3">
      <div class="flex flex-col gap-2">
        <div class="w-full aspect-[3/4] rounded-lg bg-foreground/5 overflow-hidden border border-card-border/40">
          <img src="${poster.imageUrl}" class="w-full h-full object-cover">
        </div>
        <h4 class="text-xs font-bold text-foreground truncate px-1">${poster.title}</h4>
        <span class="text-[9px] uppercase font-bold tracking-widest text-foreground/45 px-1">Order: ${poster.order}</span>
      </div>

      <div class="flex gap-1.5 border-t border-card-border/40 pt-2.5">
        <button onclick="editPoster('${poster.id}')" class="px-2.5 py-1.5 rounded-xl border border-card-border glass-panel hover:bg-foreground/5 text-[9px] font-bold uppercase tracking-wider flex-grow">Edit</button>
        <button onclick="deletePoster('${poster.id}')" class="px-2.5 py-1.5 rounded-xl border border-red-500/20 hover:bg-red-500/10 text-red-500 text-[9px] font-bold uppercase tracking-wider">Delete</button>
      </div>
    </div>
  `).join('');
}

window.openPosterModal = function() {
  document.getElementById('poster-form').reset();
  document.getElementById('poster-id').value = '';
  document.getElementById('poster-created-at').value = '';
  document.getElementById('poster-modal-title').innerText = "Create Gallery Poster";
  document.getElementById('poster-modal').classList.remove('hidden');
  document.getElementById('poster-modal').classList.add('flex');
  if (window.lucide) window.lucide.createIcons();
};

window.closePosterModal = function() {
  document.getElementById('poster-modal').classList.add('hidden');
  document.getElementById('poster-modal').classList.remove('flex');
};

window.uploadPosterImageFile = async function(e) {
  if (e.target.files && e.target.files[0]) {
    const file = e.target.files[0];
    const url = await dbService.uploadImage(file);
    document.getElementById('poster-form-url').value = url;
  }
};

window.editPoster = async function(id) {
  const list = await dbService.getPosters();
  const poster = list.find(p => p.id === id);
  if (!poster) return;

  document.getElementById('poster-id').value = poster.id;
  document.getElementById('poster-created-at').value = poster.createdAt || '';
  document.getElementById('poster-form-title').value = poster.title;
  document.getElementById('poster-form-url').value = poster.imageUrl;
  document.getElementById('poster-form-order').value = poster.order;

  document.getElementById('poster-modal-title').innerText = "Edit Gallery Poster";
  document.getElementById('poster-modal').classList.remove('hidden');
  document.getElementById('poster-modal').classList.add('flex');
  if (window.lucide) window.lucide.createIcons();
};

window.saveAdminPoster = async function(e) {
  e.preventDefault();
  const id = document.getElementById('poster-id').value;
  const createdAt = document.getElementById('poster-created-at').value;
  const title = document.getElementById('poster-form-title').value;
  const imageUrl = document.getElementById('poster-form-url').value;
  const order = parseInt(document.getElementById('poster-form-order').value, 10);

  try {
    await dbService.savePoster({ id, createdAt, title, imageUrl, order });
    closePosterModal();
    loadAdminDashboardData();
  } catch (err) {
    alert(err.message);
  }
};

window.deletePoster = async function(id) {
  if (confirm("Are you sure you want to delete this poster print?")) {
    await dbService.deletePoster(id);
    loadAdminDashboardData();
  }
};

// 4. SERVICES
function renderAdminServices(services) {
  const container = document.getElementById('admin-services-grid');
  if (!container) return;

  container.innerHTML = services.map(ser => `
    <div class="p-6 rounded-2xl border border-card-border glass-panel flex flex-col justify-between gap-4">
      <div class="flex flex-col gap-2">
        <span class="px-2 py-0.5 rounded bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-[9px] font-bold w-fit uppercase">${ser.iconName}</span>
        <h4 class="text-base font-bold text-foreground mt-1">${ser.title}</h4>
        <p class="text-xs text-foreground/50 leading-relaxed font-light">${ser.description}</p>
      </div>
      <div class="flex gap-2 border-t border-card-border/40 pt-3">
        <button onclick="editService('${ser.id}')" class="px-3 py-1.5 rounded-xl border border-card-border glass-panel hover:bg-foreground/5 text-[10px] font-bold uppercase tracking-wider flex-grow">Edit</button>
        <button onclick="deleteService('${ser.id}')" class="px-3 py-1.5 rounded-xl border border-red-500/20 hover:bg-red-500/10 text-red-500 text-[10px] font-bold uppercase tracking-wider">Delete</button>
      </div>
    </div>
  `).join('');
}

window.openServiceModal = function() {
  document.getElementById('service-form').reset();
  document.getElementById('service-id').value = '';
  document.getElementById('service-modal-title').innerText = "Create Service Card";
  document.getElementById('service-modal').classList.remove('hidden');
  document.getElementById('service-modal').classList.add('flex');
};

window.closeServiceModal = function() {
  document.getElementById('service-modal').classList.add('hidden');
  document.getElementById('service-modal').classList.remove('flex');
};

window.editService = async function(id) {
  const list = await dbService.getServices();
  const ser = list.find(s => s.id === id);
  if (!ser) return;

  document.getElementById('service-id').value = ser.id;
  document.getElementById('service-form-title').value = ser.title;
  document.getElementById('service-form-desc').value = ser.description;
  document.getElementById('service-form-icon').value = ser.iconName;

  document.getElementById('service-modal-title').innerText = "Edit Service Card";
  document.getElementById('service-modal').classList.remove('hidden');
  document.getElementById('service-modal').classList.add('flex');
};

window.saveAdminService = async function(e) {
  e.preventDefault();
  const id = document.getElementById('service-id').value;
  const title = document.getElementById('service-form-title').value;
  const description = document.getElementById('service-form-desc').value;
  const iconName = document.getElementById('service-form-icon').value;

  await dbService.saveService({ id, title, description, iconName });
  closeServiceModal();
  loadAdminDashboardData();
};

window.deleteService = async function(id) {
  if (confirm("Are you sure?")) {
    await dbService.deleteService(id);
    loadAdminDashboardData();
  }
};

// 5. SKILLS
function renderAdminSkills(skills) {
  const container = document.getElementById('admin-skills-grid');
  if (!container) return;

  container.innerHTML = skills.map(sk => `
    <div class="p-5 rounded-2xl border border-card-border glass-panel flex items-center justify-between gap-4">
      <div class="flex flex-col">
        <span class="text-[9px] font-bold uppercase tracking-widest text-accent-blue">${sk.category}</span>
        <h4 class="text-sm font-bold text-foreground mt-0.5">${sk.name}</h4>
        <span class="font-mono text-xs font-semibold text-foreground/50 mt-1">Mastery: ${sk.percentage}%</span>
      </div>
      <div class="flex gap-2">
        <button onclick="editSkill('${sk.id}')" class="p-2 rounded-xl border border-card-border glass-panel hover:bg-foreground/5 text-xs text-foreground/60"><i data-lucide="edit" class="w-4 h-4"></i></button>
        <button onclick="deleteSkill('${sk.id}')" class="p-2 rounded-xl border border-red-500/20 hover:bg-red-500/10 text-red-500 text-xs"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
      </div>
    </div>
  `).join('');
  
  if (window.lucide) window.lucide.createIcons();
}

window.openSkillModal = function() {
  document.getElementById('skill-form').reset();
  document.getElementById('skill-id').value = '';
  document.getElementById('skill-modal-title').innerText = "Create Competency Skill";
  document.getElementById('skill-modal').classList.remove('hidden');
  document.getElementById('skill-modal').classList.add('flex');
};

window.closeSkillModal = function() {
  document.getElementById('skill-modal').classList.add('hidden');
  document.getElementById('skill-modal').classList.remove('flex');
};

window.editSkill = async function(id) {
  const list = await dbService.getSkills();
  const sk = list.find(s => s.id === id);
  if (!sk) return;

  document.getElementById('skill-id').value = sk.id;
  document.getElementById('skill-form-name').value = sk.name;
  document.getElementById('skill-form-percentage').value = sk.percentage;
  document.getElementById('skill-form-category').value = sk.category;

  document.getElementById('skill-modal-title').innerText = "Edit Competency Skill";
  document.getElementById('skill-modal').classList.remove('hidden');
  document.getElementById('skill-modal').classList.add('flex');
};

window.saveAdminSkill = async function(e) {
  e.preventDefault();
  const id = document.getElementById('skill-id').value;
  const name = document.getElementById('skill-form-name').value;
  const percentage = parseInt(document.getElementById('skill-form-percentage').value, 10);
  const category = document.getElementById('skill-form-category').value;

  await dbService.saveSkill({ id, name, percentage, category });
  closeSkillModal();
  loadAdminDashboardData();
};

window.deleteSkill = async function(id) {
  if (confirm("Are you sure?")) {
    await dbService.deleteSkill(id);
    loadAdminDashboardData();
  }
};

// 6. ABOUT ME SECTION & TIMELINES
let localAboutState = null;

function populateAboutForm(about) {
  localAboutState = { ...about };
  document.getElementById('about-form-bio').value = about.biography || '';
  document.getElementById('about-form-photo').value = about.photoUrl || '';
  document.getElementById('about-form-software').value = (about.software || []).join(', ');

  renderAboutTimelineInputs();
}

window.uploadAboutPhoto = async function(e) {
  if (e.target.files && e.target.files[0]) {
    const file = e.target.files[0];
    const url = await dbService.uploadImage(file);
    document.getElementById('about-form-photo').value = url;
  }
};

function renderAboutTimelineInputs() {
  const expContainer = document.getElementById('about-experience-inputs');
  const eduContainer = document.getElementById('about-education-inputs');
  const certContainer = document.getElementById('about-certificates-inputs');

  // Work inputs
  const exp = localAboutState.experience || [];
  expContainer.innerHTML = exp.map((item, idx) => `
    <div class="p-4 rounded-xl border border-card-border/60 glass-panel flex flex-col gap-3 relative">
      <button type="button" onclick="removeTimelineItem('experience', ${idx})" class="absolute top-2 right-2 text-red-500 hover:opacity-80">
        <i data-lucide="trash-2" class="w-4 h-4"></i>
      </button>
      <div class="grid grid-cols-2 gap-3">
        <div class="form-group">
          <label class="form-label">Year Range</label>
          <input type="text" value="${item.year}" class="form-input text-xs py-2 px-3" onchange="updateTimelineField('experience', ${idx}, 'year', this.value)">
        </div>
        <div class="form-group">
          <label class="form-label">Role Title</label>
          <input type="text" value="${item.role}" class="form-input text-xs py-2 px-3" onchange="updateTimelineField('experience', ${idx}, 'role', this.value)">
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Company Name</label>
        <input type="text" value="${item.company}" class="form-input text-xs py-2 px-3" onchange="updateTimelineField('experience', ${idx}, 'company', this.value)">
      </div>
      <div class="form-group">
        <label class="form-label">Short Description</label>
        <input type="text" value="${item.description}" class="form-input text-xs py-2 px-3" onchange="updateTimelineField('experience', ${idx}, 'description', this.value)">
      </div>
    </div>
  `).join('');

  // Education inputs
  const edu = localAboutState.education || [];
  eduContainer.innerHTML = edu.map((item, idx) => `
    <div class="p-4 rounded-xl border border-card-border/60 glass-panel flex flex-col gap-3 relative">
      <button type="button" onclick="removeTimelineItem('education', ${idx})" class="absolute top-2 right-2 text-red-500 hover:opacity-80">
        <i data-lucide="trash-2" class="w-4 h-4"></i>
      </button>
      <div class="grid grid-cols-2 gap-3">
        <div class="form-group">
          <label class="form-label">Year Range</label>
          <input type="text" value="${item.year}" class="form-input text-xs py-2 px-3" onchange="updateTimelineField('education', ${idx}, 'year', this.value)">
        </div>
        <div class="form-group">
          <label class="form-label">Degree Title</label>
          <input type="text" value="${item.degree}" class="form-input text-xs py-2 px-3" onchange="updateTimelineField('education', ${idx}, 'degree', this.value)">
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Institution</label>
        <input type="text" value="${item.institution}" class="form-input text-xs py-2 px-3" onchange="updateTimelineField('education', ${idx}, 'institution', this.value)">
      </div>
    </div>
  `).join('');

  // Certificates inputs
  const certs = localAboutState.certificates || [];
  certContainer.innerHTML = certs.map((item, idx) => `
    <div class="p-4 rounded-xl border border-card-border/60 glass-panel flex flex-col gap-3 relative">
      <button type="button" onclick="removeCertificateItem(${idx})" class="absolute top-2 right-2 text-red-500 hover:opacity-80">
        <i data-lucide="trash-2" class="w-4 h-4"></i>
      </button>
      <div class="form-group">
        <label class="form-label">Certificate Title</label>
        <input type="text" value="${item.title}" class="form-input text-xs py-2 px-3" onchange="updateCertificateField(${idx}, 'title', this.value)">
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div class="form-group">
          <label class="form-label">Issuer</label>
          <input type="text" value="${item.issuer}" class="form-input text-xs py-2 px-3" onchange="updateCertificateField(${idx}, 'issuer', this.value)">
        </div>
        <div class="form-group">
          <label class="form-label">Year</label>
          <input type="text" value="${item.year}" class="form-input text-xs py-2 px-3" onchange="updateCertificateField(${idx}, 'year', this.value)">
        </div>
      </div>
    </div>
  `).join('');

  if (window.lucide) window.lucide.createIcons();
}

window.addTimelineItem = function(field) {
  if (field === 'experience') {
    localAboutState.experience.push({ year: '2026', role: '', company: '', description: '' });
  } else {
    localAboutState.education.push({ year: '2026', degree: '', institution: '' });
  }
  renderAboutTimelineInputs();
};

window.removeTimelineItem = function(field, idx) {
  if (field === 'experience') {
    localAboutState.experience.splice(idx, 1);
  } else {
    localAboutState.education.splice(idx, 1);
  }
  renderAboutTimelineInputs();
};

window.updateTimelineField = function(field, idx, key, val) {
  if (field === 'experience') {
    localAboutState.experience[idx][key] = val;
  } else {
    localAboutState.education[idx][key] = val;
  }
};

window.addCertificateItem = function() {
  localAboutState.certificates.push({ title: '', issuer: '', year: '2026', url: '#' });
  renderAboutTimelineInputs();
};

window.removeCertificateItem = function(idx) {
  localAboutState.certificates.splice(idx, 1);
  renderAboutTimelineInputs();
};

window.updateCertificateField = function(idx, key, val) {
  localAboutState.certificates[idx][key] = val;
};

window.saveAdminAbout = async function(e) {
  e.preventDefault();
  const bio = document.getElementById('about-form-bio').value;
  const photo = document.getElementById('about-form-photo').value;
  const software = document.getElementById('about-form-software').value.split(',').map(s => s.trim()).filter(Boolean);

  try {
    await dbService.saveAbout({
      ...localAboutState,
      biography: bio,
      photoUrl: photo,
      software
    });
    alert("Biography details updated successfully!");
    loadAdminDashboardData();
  } catch (err) {
    alert(err.message);
  }
};

// 7. TESTIMONIALS
function renderAdminTestimonials(test) {
  const container = document.getElementById('admin-testimonials-grid');
  if (!container) return;

  container.innerHTML = test.map(item => `
    <div class="p-6 rounded-2xl border border-card-border glass-panel flex flex-col justify-between gap-4">
      <div class="flex flex-col gap-3">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full overflow-hidden border border-card-border">
            <img src="${item.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80'}" class="w-full h-full object-cover">
          </div>
          <div class="flex flex-col">
            <h4 class="text-sm font-bold text-foreground">${item.name}</h4>
            <span class="text-[9px] uppercase font-bold tracking-widest text-foreground/45">${item.role} &bull; ${item.company}</span>
          </div>
        </div>
        <p class="text-xs text-foreground/60 italic leading-relaxed">&ldquo;${item.comment}&rdquo;</p>
      </div>

      <div class="flex gap-2 border-t border-card-border/40 pt-3">
        <button onclick="editTestimonial('${item.id}')" class="px-3 py-1.5 rounded-xl border border-card-border glass-panel hover:bg-foreground/5 text-[10px] font-bold uppercase tracking-wider flex-grow">Edit</button>
        <button onclick="deleteTestimonial('${item.id}')" class="px-3 py-1.5 rounded-xl border border-red-500/20 hover:bg-red-500/10 text-red-500 text-[10px] font-bold uppercase tracking-wider">Delete</button>
      </div>
    </div>
  `).join('');
}

window.openTestimonialModal = function() {
  document.getElementById('testimonial-form').reset();
  document.getElementById('testimonial-id').value = '';
  document.getElementById('testimonial-modal-title').innerText = "Create Testimonial Card";
  document.getElementById('testimonial-modal').classList.remove('hidden');
  document.getElementById('testimonial-modal').classList.add('flex');
};

window.closeTestimonialModal = function() {
  document.getElementById('testimonial-modal').classList.add('hidden');
  document.getElementById('testimonial-modal').classList.remove('flex');
};

window.uploadTestimonialAvatar = async function(e) {
  if (e.target.files && e.target.files[0]) {
    const file = e.target.files[0];
    const url = await dbService.uploadImage(file);
    document.getElementById('test-form-avatar').value = url;
  }
};

window.editTestimonial = async function(id) {
  const list = await dbService.getTestimonials();
  const test = list.find(t => t.id === id);
  if (!test) return;

  document.getElementById('testimonial-id').value = test.id;
  document.getElementById('test-form-name').value = test.name;
  document.getElementById('test-form-role').value = test.role;
  document.getElementById('test-form-company').value = test.company;
  document.getElementById('test-form-avatar').value = test.avatarUrl;
  document.getElementById('test-form-comment').value = test.comment;

  document.getElementById('testimonial-modal-title').innerText = "Edit Testimonial Card";
  document.getElementById('testimonial-modal').classList.remove('hidden');
  document.getElementById('testimonial-modal').classList.add('flex');
};

window.saveAdminTestimonial = async function(e) {
  e.preventDefault();
  const id = document.getElementById('testimonial-id').value;
  const name = document.getElementById('test-form-name').value;
  const role = document.getElementById('test-form-role').value;
  const company = document.getElementById('test-form-company').value;
  const avatarUrl = document.getElementById('test-form-avatar').value;
  const comment = document.getElementById('test-form-comment').value;

  await dbService.saveTestimonial({ id, name, role, company, avatarUrl, comment });
  closeTestimonialModal();
  loadAdminDashboardData();
};

window.deleteTestimonial = async function(id) {
  if (confirm("Are you sure?")) {
    await dbService.deleteTestimonial(id);
    loadAdminDashboardData();
  }
};

// 8. HIRE CRM BRIEFS MANAGER
function renderCrmList(hires) {
  const container = document.getElementById('admin-crm-list');
  if (!container) return;

  if (hires.length === 0) {
    container.innerHTML = `
      <div class="text-center py-16 glass-panel border border-card-border rounded-3xl">
        <p class="text-foreground/45 text-sm">No collaboration brief requests logged yet.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = hires.map(req => `
    <div class="p-6 rounded-3xl border border-card-border glass-panel flex flex-col gap-4 shadow-md">
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-card-border/40 pb-3">
        <div class="flex flex-col">
          <div class="flex items-center gap-2">
            <h4 class="text-base font-bold text-foreground">${req.clientName}</h4>
            ${req.company ? `<span class="text-xs text-foreground/50">(${req.company})</span>` : ''}
          </div>
          <span class="text-[10px] text-foreground/45 font-mono mt-1">Logged: ${new Date(req.createdAt).toLocaleString()}</span>
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <span class="px-2 py-0.5 rounded text-[9px] font-bold ${getPriorityBadgeClass(req.priority)}">Priority: ${req.priority}</span>
          <select onchange="updateCrmStatus('${req.id}', this.value)" class="text-[10px] font-bold px-3 py-1.5 rounded-lg border border-card-border glass-panel bg-transparent text-foreground cursor-pointer focus:outline-none focus:ring-1 focus:ring-accent-blue/50">
            <option value="New" ${req.status === 'New' ? 'selected' : ''}>New</option>
            <option value="In Discussion" ${req.status === 'In Discussion' ? 'selected' : ''}>In Discussion</option>
            <option value="Active" ${req.status === 'Active' ? 'selected' : ''}>Active</option>
            <option value="Completed" ${req.status === 'Completed' ? 'selected' : ''}>Completed</option>
            <option value="Archived" ${req.status === 'Archived' ? 'selected' : ''}>Archived</option>
          </select>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
        <div>
          <span class="text-[9px] uppercase font-bold text-foreground/45 tracking-widest block mb-1">Contact Email</span>
          <a href="mailto:${req.email}" class="font-semibold text-accent-blue hover:underline">${req.email}</a>
        </div>
        <div>
          <span class="text-[9px] uppercase font-bold text-foreground/45 tracking-widest block mb-1">Phone / Country</span>
          <span class="font-medium text-foreground/80">${req.phone || 'N/A'} ${req.country ? `(${req.country})` : ''}</span>
        </div>
        <div>
          <span class="text-[9px] uppercase font-bold text-foreground/45 tracking-widest block mb-1">Project Type</span>
          <span class="font-medium text-foreground/80">${req.projectType}</span>
        </div>
        <div>
          <span class="text-[9px] uppercase font-bold text-foreground/45 tracking-widest block mb-1">Budget / Target</span>
          <span class="font-semibold text-gradient">${req.budget} &bull; ${req.deadline}</span>
        </div>
      </div>

      <div class="text-xs text-foreground/75 leading-relaxed bg-foreground/[0.015] dark:bg-white/[0.01] p-4 rounded-2xl border border-card-border/50">
        <span class="text-[9px] uppercase font-bold text-foreground/45 tracking-widest block mb-1">Detailed Brief</span>
        <p class="whitespace-pre-line font-light mt-1">${req.description}</p>
      </div>

      ${req.fileUrls && req.fileUrls.length > 0 ? `
        <div class="flex flex-col gap-2 mt-1">
          <span class="text-[9px] uppercase font-bold text-foreground/45 tracking-widest">Reference Materials</span>
          <div class="flex flex-wrap gap-2">
            ${req.fileUrls.map((url, i) => `
              <a href="${url}" target="_blank" class="px-3.5 py-1.5 rounded-lg border border-card-border glass-panel hover:bg-foreground/5 text-xs text-accent-blue flex items-center gap-1.5 font-medium transition-colors">
                <i data-lucide="file" class="w-3.5 h-3.5"></i> Reference Doc ${i + 1}
              </a>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `).join('');

  if (window.lucide) window.lucide.createIcons();
}

window.updateCrmStatus = async function(id, status) {
  try {
    await dbService.updateHireRequestStatus(id, status);
    loadAdminDashboardData();
  } catch (err) {
    alert(err.message);
  }
};

// 9. INBOX MESSAGES INCOMING
function renderMessagesList(msgs) {
  const container = document.getElementById('admin-messages-list');
  if (!container) return;

  if (msgs.length === 0) {
    container.innerHTML = `
      <div class="text-center py-16 glass-panel border border-card-border rounded-3xl">
        <p class="text-foreground/45 text-sm">Your messaging inbox is currently empty.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = msgs.map(msg => `
    <div class="p-6 rounded-3xl border border-card-border glass-panel flex flex-col gap-4 shadow-md">
      <div class="flex justify-between items-start border-b border-card-border/40 pb-3">
        <div class="flex flex-col">
          <h4 class="text-base font-bold text-foreground">${msg.name}</h4>
          <span class="text-[10px] text-foreground/45 font-mono mt-0.5">Logged: ${new Date(msg.createdAt).toLocaleString()}</span>
        </div>
        <a href="mailto:${msg.email}" class="px-4 py-2 rounded-xl border border-card-border glass-panel hover:bg-foreground/5 text-[10px] font-bold uppercase tracking-wider text-accent-blue">Reply</a>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div>
          <span class="text-[9px] uppercase font-bold text-foreground/45 tracking-widest block mb-1">Email Address</span>
          <span class="font-semibold text-foreground/80">${msg.email}</span>
        </div>
        <div>
          <span class="text-[9px] uppercase font-bold text-foreground/45 tracking-widest block mb-1">Phone Number</span>
          <span class="font-semibold text-foreground/80">${msg.phone || 'N/A'}</span>
        </div>
      </div>

      <div class="text-xs text-foreground/75 leading-relaxed bg-foreground/[0.015] dark:bg-white/[0.01] p-4 rounded-2xl border border-card-border/50 font-light whitespace-pre-line">
        ${msg.message}
      </div>
    </div>
  `).join('');
}

// 10. SYSTEM SETTINGS CONFIGURATIONS
function populateSettingsForm(settings) {
  document.getElementById('settings-websiteName').value = settings.websiteName || '';
  document.getElementById('settings-seoTitle').value = settings.seoTitle || '';
  document.getElementById('settings-seoDescription').value = settings.seoDescription || '';
  
  if (settings.socialLinks) {
    document.getElementById('settings-behance').value = settings.socialLinks.behance || '';
    document.getElementById('settings-dribbble').value = settings.socialLinks.dribbble || '';
    document.getElementById('settings-instagram').value = settings.socialLinks.instagram || '';
    document.getElementById('settings-linkedin').value = settings.socialLinks.linkedin || '';
  }
  
  document.getElementById('settings-webhook').value = settings.googleAppsScriptUrl || '';
}

window.saveAdminSettings = async function(e) {
  e.preventDefault();
  const websiteName = document.getElementById('settings-websiteName').value;
  const seoTitle = document.getElementById('settings-seoTitle').value;
  const seoDescription = document.getElementById('settings-seoDescription').value;
  
  const behance = document.getElementById('settings-behance').value;
  const dribbble = document.getElementById('settings-dribbble').value;
  const instagram = document.getElementById('settings-instagram').value;
  const linkedin = document.getElementById('settings-linkedin').value;
  
  const googleAppsScriptUrl = document.getElementById('settings-webhook').value;

  try {
    await dbService.saveSettings({
      websiteLogo: '',
      websiteName,
      seoTitle,
      seoDescription,
      socialLinks: { behance, dribbble, instagram, linkedin, github: '' },
      email: 'hello@auracreative.studio',
      phone: '+1 (555) 987-6543',
      googleAppsScriptUrl
    });
    alert("Global settings configurations updated successfully!");
    loadAdminDashboardData();
  } catch (err) {
    alert(err.message);
  }
};
