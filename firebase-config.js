// Firebase Configuration Variables
// Replace these with your live Firebase configuration keys if deploying live.
const firebaseConfig = {
  apiKey: "AIzaSyAO4QFoc8WNLQK0jakGxs9hI9bTcS8AkgE",
  authDomain: "graphicdesign-ce6a1.firebaseapp.com",
  projectId: "graphicdesign-ce6a1",
  storageBucket: "graphicdesign-ce6a1.firebasestorage.app",
  messagingSenderId: "369331451846",
  appId: "1:369331451846:web:c0e31d5d38ad2a05aae4c7",
  measurementId: "G-BRFK4ZREDW"
};

// Check if live config is set and not a placeholder
const isFirebaseConfigured =
  firebaseConfig.apiKey &&
  !firebaseConfig.apiKey.startsWith("PLACEHOLDER") &&
  firebaseConfig.projectId &&
  !firebaseConfig.projectId.startsWith("PLACEHOLDER");

// SEED MOCK DATA
const MOCK_PROJECTS = [
  {
    id: 'proj-1',
    title: 'Linear Re-imagined',
    slug: 'linear-reimagined',
    description: 'A complete visual rebranding of the Linear interface, bringing dark theme textures, micro-interactions, and custom typography to desktop workspaces.',
    category: 'UI Design',
    software: ['Figma', 'Illustrator', 'Framer'],
    client: 'Linear Corp',
    year: '2025',
    projectLink: 'https://linear.app',
    behanceLink: 'https://behance.net',
    images: [
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1541462608143-67571c6738dd?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true,
    published: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'proj-2',
    title: 'Aether Brand Identity',
    slug: 'aether-brand-identity',
    description: 'Minimalist luxury brand packaging design for a premium cosmetic series incorporating silver foil stamping and embossing details.',
    category: 'Brand Identity',
    software: ['Illustrator', 'Photoshop', 'Dimension'],
    client: 'Aether Organics',
    year: '2026',
    projectLink: '',
    behanceLink: 'https://behance.net',
    images: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true,
    published: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'proj-3',
    title: 'Vesper Magazine Editorial',
    slug: 'vesper-magazine',
    description: 'Sleek typographical layout and print design for an independent high-fashion quarterly magazine.',
    category: 'Print Design',
    software: ['InDesign', 'Photoshop'],
    client: 'Vesper Media',
    year: '2025',
    projectLink: '',
    behanceLink: 'https://behance.net',
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: false,
    published: true,
    createdAt: new Date().toISOString(),
  }
];

const MOCK_POSTERS = [
  { id: 'post-1', title: 'Cybernetic Dreams', imageUrl: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=800&q=80', order: 1, createdAt: new Date().toISOString() },
  { id: 'post-2', title: 'Abstract Geometry 04', imageUrl: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=800&q=80', order: 2, createdAt: new Date().toISOString() },
  { id: 'post-3', title: 'Minimalist Typography Study', imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80', order: 3, createdAt: new Date().toISOString() },
  { id: 'post-4', title: 'Neo-Noir Light Studies', imageUrl: 'https://images.unsplash.com/photo-1561736778-92e52a7769ef?auto=format&fit=crop&w=800&q=80', order: 4, createdAt: new Date().toISOString() }
];

const MOCK_SKILLS = [
  { id: 'sk-1', name: 'UI/UX Design', percentage: 95, category: 'Creative' },
  { id: 'sk-2', name: 'Art Direction', percentage: 90, category: 'Creative' },
  { id: 'sk-3', name: 'Brand Identity', percentage: 88, category: 'Creative' },
  { id: 'sk-4', name: 'Figma', percentage: 98, category: 'Software' },
  { id: 'sk-5', name: 'Adobe Creative Suite', percentage: 95, category: 'Software' },
  { id: 'sk-6', name: 'Framer / Webflow', percentage: 85, category: 'Software' }
];

const MOCK_SERVICES = [
  { id: 'ser-1', title: 'Logo Design', description: 'Developing iconic, timeless, and vector-perfect brand marks that capture the core ethos of your business at a glance.', iconName: 'Compass' },
  { id: 'ser-2', title: 'Brand Identity', description: 'Structuring cohesive visual guidelines covering color palettes, typography specs, pattern styles, and layouts.', iconName: 'Layers' },
  { id: 'ser-3', title: 'Poster Design', description: 'Composing visually expressive, high-impact typographic posters and print layouts for events, campaigns, and art galleries.', iconName: 'ImageIcon' },
  { id: 'ser-4', title: 'Packaging', description: 'Formulating structural designs, paper selections, foil details, and premium graphics that elevate your retail presence.', iconName: 'Box' },
  { id: 'ser-5', title: 'UI/UX Design', description: 'Drafting high-end, responsive tech landing interfaces, dashboards, and system components with high-fidelity visual fidelity.', iconName: 'Monitor' },
  { id: 'ser-6', title: 'Social Media Assets', description: 'Curating cohesive, high-conversion visual templates, banners, and layouts for Instagram, LinkedIn, and YouTube channels.', iconName: 'Share2' },
  { id: 'ser-7', title: 'Presentation Design', description: 'Polishing premium corporate pitch decks and portfolios with professional spacing, iconography, and clear flow structures.', iconName: 'FileText' },
  { id: 'ser-8', title: 'Print Design', description: 'Specifying high-resolution print files for magazines, corporate stationery, catalogues, and annual reports.', iconName: 'Printer' }
];

const MOCK_TESTIMONIALS = [
  {
    id: 'test-1',
    name: 'Sarah Jenkins',
    role: 'Creative Director',
    company: 'Linear',
    comment: 'Working with this designer was a revelation. The attention to typography and subtle visual detail elevated our entire brand identity system to a luxury level.',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 'test-2',
    name: 'Marcus Thorne',
    role: 'Co-Founder',
    company: 'Aether Organics',
    comment: 'Exquisite aesthetic judgment. They helped us craft a brand experience that truly resonates with premium, design-conscious buyers.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80'
  }
];

const MOCK_ABOUT = {
  photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
  biography: 'I am a multidisciplinary Graphic Designer & Digital Artist specializing in high-end brand identity systems, premium packaging, and immersive UI/UX experiences. Drawing inspiration from clean Scandinavian layouts, Swiss typographical precision, and dark-theme tech interfaces, I help visionary brands elevate their products into works of art.',
  experience: [
    { year: '2024 - Present', role: 'Lead Brand & Interactive Designer', company: 'Design Bureau', description: 'Directing the visual identity and web design projects for high-end boutique brands globally.' },
    { year: '2022 - 2024', role: 'Senior Graphic Designer', company: 'Studio Aether', description: 'Crafting luxury product packaging, editorial layouts, and cohesive brand guidelines.' },
    { year: '2020 - 2022', role: 'UI/UX Designer', company: 'Vesper Tech', description: 'Designing minimalist interface skins and fluid interactive prototypes for software solutions.' }
  ],
  education: [
    { year: '2017 - 2020', degree: 'Bachelor of Fine Arts in Graphic Design', institution: 'Royal Academy of Art' }
  ],
  certificates: [
    { title: 'Advanced Visual Systems & Typography', issuer: 'Interaction Design Association', year: '2022', url: '#' },
    { title: 'Interactive Web Motion Masterclass', issuer: 'Framer Institute', year: '2023', url: '#' }
  ],
  software: ['Figma', 'Adobe Illustrator', 'Adobe Photoshop', 'Adobe InDesign', 'After Effects', 'Framer', 'Blender']
};

const MOCK_SETTINGS = {
  websiteLogo: '',
  websiteName: 'AURA CREATIVE',
  seoTitle: 'AURA | Luxury Graphic Design & Interactive Portfolio',
  seoDescription: 'Bespoke high-end brand identity, packaging, and digital interfaces for visionary businesses.',
  socialLinks: {
    behance: 'https://behance.net',
    dribbble: 'https://dribbble.com',
    instagram: 'https://instagram.com',
    linkedin: 'https://linkedin.com',
    github: 'https://github.com'
  },
  email: 'hello@auracreative.studio',
  phone: '+1 (555) 987-6543',
  googleAppsScriptUrl: ''
};

// STORAGE UTILITIES
const getLocalCollection = (key, defaultValue) => {
  const data = localStorage.getItem(key);
  if (!data) {
    localStorage.setItem(key, JSON.stringify(defaultValue));
    return defaultValue;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return defaultValue;
  }
};

const saveLocalCollection = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

// EXPORTED SERVICES CONTAINER
// Client-side Image Compression Utility
async function compressImage(file, maxWidth = 1000, maxHeight = 1000, quality = 0.7) {
  if (!file || !file.type || !file.type.startsWith('image/')) {
    return { blob: file, base64: null };
  }
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        // Resize image maintaining aspect ratio
        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        // Export as Blob for uploads, and compressed base64 for local fallback
        canvas.toBlob((blob) => {
          if (blob) {
            blob.name = file.name;
            resolve({ blob, base64: canvas.toDataURL('image/jpeg', quality) });
          } else {
            resolve({ blob: file, base64: event.target.result });
          }
        }, 'image/jpeg', quality);
      };
      img.onerror = () => resolve({ blob: file, base64: event.target.result });
    };
    reader.onerror = () => resolve({ blob: file, base64: event.target.result });
  });
}

// EXPORTED SERVICES CONTAINER
export const dbService = {
  // Image Upload helper
  async uploadImage(file) {
    // Compress image to ~100KB JPEG max size to reduce data transfer/storage footprint
    const { blob, base64 } = await compressImage(file, 1000, 1000, 0.7);

    if (isFirebaseConfigured) {
      await ensureFirebaseInitialized();
      const storage = getFirebaseStorage();
      const storageRef = ref(storage, `portfolio/${Date.now()}_${file.name}`);
      const snapshot = await uploadBytes(storageRef, blob);
      return await getDownloadURL(snapshot.ref);
    } else {
      return base64;
    }
  },

  // Projects CRUD
  async getProjects() {
    if (isFirebaseConfigured) {
      try {
        await ensureFirebaseInitialized();
        const db = getFirebaseFirestore();
        const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        const list = [];
        snap.forEach(doc => list.push({ id: doc.id, ...doc.data() }));
        return list;
      } catch (e) {
        console.warn("Firestore getProjects failed, falling back to local:", e);
        const list = getLocalCollection('db_projects', MOCK_PROJECTS);
        return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      }
    } else {
      const list = getLocalCollection('db_projects', MOCK_PROJECTS);
      return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
  },

  async saveProject(proj) {
    const id = proj.id || `proj-${Date.now()}`;
    const cleanProj = { ...proj, id, createdAt: proj.createdAt || new Date().toISOString() };
    if (isFirebaseConfigured) {
      await ensureFirebaseInitialized();
      const db = getFirebaseFirestore();
      await setDoc(doc(db, 'projects', id), cleanProj);
    } else {
      const list = getLocalCollection('db_projects', MOCK_PROJECTS);
      const filtered = list.filter(p => p.id !== id);
      filtered.push(cleanProj);
      saveLocalCollection('db_projects', filtered);
    }
  },

  async deleteProject(id) {
    if (isFirebaseConfigured) {
      await ensureFirebaseInitialized();
      const db = getFirebaseFirestore();
      await deleteDoc(doc(db, 'projects', id));
    } else {
      const list = getLocalCollection('db_projects', MOCK_PROJECTS);
      const filtered = list.filter(p => p.id !== id);
      saveLocalCollection('db_projects', filtered);
    }
  },

  // Posters CRUD
  async getPosters() {
    if (isFirebaseConfigured) {
      try {
        await ensureFirebaseInitialized();
        const db = getFirebaseFirestore();
        const q = query(collection(db, 'posters'), orderBy('order', 'asc'));
        const snap = await getDocs(q);
        const list = [];
        snap.forEach(doc => list.push({ id: doc.id, ...doc.data() }));
        return list;
      } catch (e) {
        console.warn("Firestore getPosters failed, falling back to local:", e);
        const list = getLocalCollection('db_posters', MOCK_POSTERS);
        return list.sort((a, b) => a.order - b.order);
      }
    } else {
      const list = getLocalCollection('db_posters', MOCK_POSTERS);
      return list.sort((a, b) => a.order - b.order);
    }
  },

  async savePoster(poster) {
    const id = poster.id || `post-${Date.now()}`;
    const cleanPoster = { ...poster, id, createdAt: poster.createdAt || new Date().toISOString() };
    if (isFirebaseConfigured) {
      await ensureFirebaseInitialized();
      const db = getFirebaseFirestore();
      await setDoc(doc(db, 'posters', id), cleanPoster);
    } else {
      const list = getLocalCollection('db_posters', MOCK_POSTERS);
      const filtered = list.filter(p => p.id !== id);
      filtered.push(cleanPoster);
      saveLocalCollection('db_posters', filtered);
    }
  },

  async deletePoster(id) {
    if (isFirebaseConfigured) {
      await ensureFirebaseInitialized();
      const db = getFirebaseFirestore();
      await deleteDoc(doc(db, 'posters', id));
    } else {
      const list = getLocalCollection('db_posters', MOCK_POSTERS);
      const filtered = list.filter(p => p.id !== id);
      saveLocalCollection('db_posters', filtered);
    }
  },

  // Skills CRUD
  async getSkills() {
    if (isFirebaseConfigured) {
      try {
        await ensureFirebaseInitialized();
        const db = getFirebaseFirestore();
        const snap = await getDocs(collection(db, 'skills'));
        const list = [];
        snap.forEach(doc => list.push({ id: doc.id, ...doc.data() }));
        return list;
      } catch (e) {
        console.warn("Firestore getSkills failed, falling back to local:", e);
        return getLocalCollection('db_skills', MOCK_SKILLS);
      }
    } else {
      return getLocalCollection('db_skills', MOCK_SKILLS);
    }
  },

  async saveSkill(skill) {
    const id = skill.id || `sk-${Date.now()}`;
    const clean = { ...skill, id };
    if (isFirebaseConfigured) {
      await ensureFirebaseInitialized();
      const db = getFirebaseFirestore();
      await setDoc(doc(db, 'skills', id), clean);
    } else {
      const list = getLocalCollection('db_skills', MOCK_SKILLS);
      const filtered = list.filter(s => s.id !== id);
      filtered.push(clean);
      saveLocalCollection('db_skills', filtered);
    }
  },

  async deleteSkill(id) {
    if (isFirebaseConfigured) {
      await ensureFirebaseInitialized();
      const db = getFirebaseFirestore();
      await deleteDoc(doc(db, 'skills', id));
    } else {
      const list = getLocalCollection('db_skills', MOCK_SKILLS);
      const filtered = list.filter(s => s.id !== id);
      saveLocalCollection('db_skills', filtered);
    }
  },

  // Services CRUD
  async getServices() {
    if (isFirebaseConfigured) {
      try {
        await ensureFirebaseInitialized();
        const db = getFirebaseFirestore();
        const snap = await getDocs(collection(db, 'services'));
        const list = [];
        snap.forEach(doc => list.push({ id: doc.id, ...doc.data() }));
        return list;
      } catch (e) {
        console.warn("Firestore getServices failed, falling back to local:", e);
        return getLocalCollection('db_services', MOCK_SERVICES);
      }
    } else {
      return getLocalCollection('db_services', MOCK_SERVICES);
    }
  },

  async saveService(service) {
    const id = service.id || `ser-${Date.now()}`;
    const clean = { ...service, id };
    if (isFirebaseConfigured) {
      await ensureFirebaseInitialized();
      const db = getFirebaseFirestore();
      await setDoc(doc(db, 'services', id), clean);
    } else {
      const list = getLocalCollection('db_services', MOCK_SERVICES);
      const filtered = list.filter(s => s.id !== id);
      filtered.push(clean);
      saveLocalCollection('db_services', filtered);
    }
  },

  async deleteService(id) {
    if (isFirebaseConfigured) {
      await ensureFirebaseInitialized();
      const db = getFirebaseFirestore();
      await deleteDoc(doc(db, 'services', id));
    } else {
      const list = getLocalCollection('db_services', MOCK_SERVICES);
      const filtered = list.filter(s => s.id !== id);
      saveLocalCollection('db_services', filtered);
    }
  },

  // Testimonials CRUD
  async getTestimonials() {
    if (isFirebaseConfigured) {
      try {
        await ensureFirebaseInitialized();
        const db = getFirebaseFirestore();
        const snap = await getDocs(collection(db, 'testimonials'));
        const list = [];
        snap.forEach(doc => list.push({ id: doc.id, ...doc.data() }));
        return list;
      } catch (e) {
        console.warn("Firestore getTestimonials failed, falling back to local:", e);
        return getLocalCollection('db_testimonials', MOCK_TESTIMONIALS);
      }
    } else {
      return getLocalCollection('db_testimonials', MOCK_TESTIMONIALS);
    }
  },

  async saveTestimonial(test) {
    const id = test.id || `test-${Date.now()}`;
    const clean = { ...test, id };
    if (isFirebaseConfigured) {
      await ensureFirebaseInitialized();
      const db = getFirebaseFirestore();
      await setDoc(doc(db, 'testimonials', id), clean);
    } else {
      const list = getLocalCollection('db_testimonials', MOCK_TESTIMONIALS);
      const filtered = list.filter(t => t.id !== id);
      filtered.push(clean);
      saveLocalCollection('db_testimonials', filtered);
    }
  },

  async deleteTestimonial(id) {
    if (isFirebaseConfigured) {
      await ensureFirebaseInitialized();
      const db = getFirebaseFirestore();
      await deleteDoc(doc(db, 'testimonials', id));
    } else {
      const list = getLocalCollection('db_testimonials', MOCK_TESTIMONIALS);
      const filtered = list.filter(t => t.id !== id);
      saveLocalCollection('db_testimonials', filtered);
    }
  },

  // About biography & timeline CRUD
  async getAbout() {
    if (isFirebaseConfigured) {
      try {
        await ensureFirebaseInitialized();
        const db = getFirebaseFirestore();
        const docSnap = await getDoc(doc(db, 'about', 'details'));
        if (docSnap.exists()) return docSnap.data();
        return MOCK_ABOUT;
      } catch (e) {
        console.warn("Firestore getAbout failed, falling back to local:", e);
        return getLocalCollection('db_about', MOCK_ABOUT);
      }
    } else {
      return getLocalCollection('db_about', MOCK_ABOUT);
    }
  },

  async saveAbout(about) {
    if (isFirebaseConfigured) {
      await ensureFirebaseInitialized();
      const db = getFirebaseFirestore();
      await setDoc(doc(db, 'about', 'details'), about);
    } else {
      saveLocalCollection('db_about', about);
    }
  },

  // Settings CRUD
  async getSettings() {
    if (isFirebaseConfigured) {
      try {
        await ensureFirebaseInitialized();
        const db = getFirebaseFirestore();
        const docSnap = await getDoc(doc(db, 'settings', 'global'));
        if (docSnap.exists()) return docSnap.data();
        return MOCK_SETTINGS;
      } catch (e) {
        console.warn("Firestore getSettings failed, falling back to local:", e);
        return getLocalCollection('db_settings', MOCK_SETTINGS);
      }
    } else {
      return getLocalCollection('db_settings', MOCK_SETTINGS);
    }
  },

  async saveSettings(settings) {
    if (isFirebaseConfigured) {
      await ensureFirebaseInitialized();
      const db = getFirebaseFirestore();
      await setDoc(doc(db, 'settings', 'global'), settings);
    } else {
      saveLocalCollection('db_settings', settings);
    }
  },

  // Messages CRUD
  async getMessages() {
    if (isFirebaseConfigured) {
      try {
        await ensureFirebaseInitialized();
        const db = getFirebaseFirestore();
        const q = query(collection(db, 'messages'), orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        const list = [];
        snap.forEach(doc => list.push({ id: doc.id, ...doc.data() }));
        return list;
      } catch (e) {
        console.warn("Firestore getMessages failed, falling back to local:", e);
        const list = getLocalCollection('db_messages', []);
        return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      }
    } else {
      const list = getLocalCollection('db_messages', []);
      return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
  },

  async addMessage(msg) {
    const id = `msg-${Date.now()}`;
    const newMsg = { ...msg, id, createdAt: new Date().toISOString() };
    if (isFirebaseConfigured) {
      await ensureFirebaseInitialized();
      const db = getFirebaseFirestore();
      await setDoc(doc(db, 'messages', id), newMsg);
    } else {
      const list = getLocalCollection('db_messages', []);
      list.push(newMsg);
      saveLocalCollection('db_messages', list);
    }
  },

  // Hire requests CRM CRUD
  async getHireRequests() {
    if (isFirebaseConfigured) {
      try {
        await ensureFirebaseInitialized();
        const db = getFirebaseFirestore();
        const q = query(collection(db, 'hireRequests'), orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        const list = [];
        snap.forEach(doc => list.push({ id: doc.id, ...doc.data() }));
        return list;
      } catch (e) {
        console.warn("Firestore getHireRequests failed, falling back to local:", e);
        const list = getLocalCollection('db_hire_requests', []);
        return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      }
    } else {
      const list = getLocalCollection('db_hire_requests', []);
      return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
  },

  async addHireRequest(req) {
    const id = `hire-${Date.now()}`;
    const newReq = { ...req, id, status: 'New', createdAt: new Date().toISOString() };
    if (isFirebaseConfigured) {
      await ensureFirebaseInitialized();
      const db = getFirebaseFirestore();
      await setDoc(doc(db, 'hireRequests', id), newReq);
    } else {
      const list = getLocalCollection('db_hire_requests', []);
      list.push(newReq);
      saveLocalCollection('db_hire_requests', list);
    }

    // Google Sheets integration
    try {
      const settings = await this.getSettings();
      const webhookUrl = settings.googleAppsScriptUrl;
      if (webhookUrl) {
        await fetch(webhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newReq)
        });
      }
    } catch (e) {
      console.warn('Apps Script Webhook failed:', e);
    }
  },

  async updateHireRequestStatus(id, status) {
    if (isFirebaseConfigured) {
      await ensureFirebaseInitialized();
      const db = getFirebaseFirestore();
      await updateDoc(doc(db, 'hireRequests', id), { status });
    } else {
      const list = getLocalCollection('db_hire_requests', []);
      const match = list.find(r => r.id === id);
      if (match) {
        match.status = status;
        saveLocalCollection('db_hire_requests', list);
      }
    }
  }
};

// FIREBASE ACTIVE INITIALIZATIONS & DYNAMIC IMPORT DEFINITIONS
let firebaseApp = null;
let firebaseAuth = null;
let firebaseFirestore = null;
let firebaseStorage = null;

// Firebase SDK mapping variables
let query, collection, orderBy, getDocs, getDoc, setDoc, doc, deleteDoc, updateDoc;
let signInWithEmailAndPassword, signOut, onAuthStateChanged;
let ref, uploadBytes, getDownloadURL;

let initPromise = null;
export async function ensureFirebaseInitialized() {
  if (!isFirebaseConfigured) return false;
  if (firebaseApp) return true;
  if (!initPromise) {
    initPromise = importFirebaseSDKs().then(() => true).catch(err => {
      console.error("Firebase SDK load failed:", err);
      return false;
    });
  }
  return initPromise;
}

function getFirebaseFirestore() {
  return firebaseFirestore;
}

function getFirebaseStorage() {
  return firebaseStorage;
}

export function getAuthService() {
  if (isFirebaseConfigured) {
    return {
      get auth() { return firebaseAuth; },
      signIn: async (email, password) => {
        const initialized = await ensureFirebaseInitialized();
        if (initialized && signInWithEmailAndPassword && firebaseAuth) {
          return signInWithEmailAndPassword(firebaseAuth, email, password);
        }
        throw new Error("Authentication service is currently offline.");
      },
      signOut: async () => {
        const initialized = await ensureFirebaseInitialized();
        if (initialized && signOut && firebaseAuth) {
          return signOut(firebaseAuth);
        }
        throw new Error("Authentication service is currently offline.");
      },
      onStateChange: (cb) => {
        let unsubscribe = null;
        ensureFirebaseInitialized().then((initialized) => {
          if (initialized && onAuthStateChanged && firebaseAuth) {
            unsubscribe = onAuthStateChanged(firebaseAuth, cb);
          } else {
            cb(null);
          }
        });
        return () => {
          if (unsubscribe) unsubscribe();
        };
      }
    };
  } else {
    // Sandbox Mock Auth
    return {
      auth: null,
      signIn: async (email, password) => {
        if ((email === 'admin@auracreative.studio' || email === 'beekaran@auracreative.studio') && password === 'luxury2026') {
          sessionStorage.setItem('admin_logged', 'true');
          sessionStorage.setItem('admin_email', email);
          return { user: { email, uid: 'admin-uid' } };
        }
        throw new Error('Invalid administrative credentials.');
      },
      signOut: async () => {
        sessionStorage.removeItem('admin_logged');
        sessionStorage.removeItem('admin_email');
      },
      onStateChange: (cb) => {
        const logged = sessionStorage.getItem('admin_logged') === 'true';
        const email = sessionStorage.getItem('admin_email') || 'beekaran@auracreative.studio';
        cb(logged ? { email, uid: 'admin-uid' } : null);
        return () => { };
      }
    };
  }
}

async function importFirebaseSDKs() {
  if (firebaseApp) return;

  const { initializeApp } = await import('https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js');
  const authModule = await import('https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js');
  const firestoreModule = await import('https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js');
  const storageModule = await import('https://www.gstatic.com/firebasejs/10.8.0/firebase-storage.js');

  firebaseApp = initializeApp(firebaseConfig);
  firebaseAuth = authModule.getAuth(firebaseApp);
  firebaseFirestore = firestoreModule.getFirestore(firebaseApp);
  firebaseStorage = storageModule.getStorage(firebaseApp);

  // Map module exports to local variables
  query = firestoreModule.query;
  collection = firestoreModule.collection;
  orderBy = firestoreModule.orderBy;
  getDocs = firestoreModule.getDocs;
  getDoc = firestoreModule.getDoc;
  setDoc = firestoreModule.setDoc;
  doc = firestoreModule.doc;
  deleteDoc = firestoreModule.deleteDoc;
  updateDoc = firestoreModule.updateDoc;

  signInWithEmailAndPassword = authModule.signInWithEmailAndPassword;
  signOut = authModule.signOut;
  onAuthStateChanged = authModule.onAuthStateChanged;

  ref = storageModule.ref;
  uploadBytes = storageModule.uploadBytes;
  getDownloadURL = storageModule.getDownloadURL;
}

// Initial trigger if configured
if (isFirebaseConfigured) {
  importFirebaseSDKs().catch(err => console.error("Firebase SDK load failed:", err));
}

// LIVE CONNECTION STATUS CHECK & UI MANAGEMENT
export async function checkFirebaseStatus() {
  if (!isFirebaseConfigured) {
    return false;
  }
  try {
    const initialized = await ensureFirebaseInitialized();
    if (!initialized || !firebaseFirestore) {
      return false;
    }

    // Quick, small database query to verify connection to Firestore with a 3-second timeout
    const testPromise = getDocs(query(collection(firebaseFirestore, 'skills')));
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Timeout")), 3000)
    );
    await Promise.race([testPromise, timeoutPromise]);
    return true;
  } catch (e) {
    console.warn("Firebase connection check failed, assuming offline:", e);
    return false;
  }
}

export function updateStatusUI(isOnline) {
  const badgeConfigs = [
    { badgeId: 'db-status-badge', dotId: 'db-status-dot', textId: 'db-status-text' },
    { badgeId: 'db-status-badge-login', dotId: 'db-status-dot-login', textId: 'db-status-text-login' }
  ];

  badgeConfigs.forEach(({ badgeId, dotId, textId }) => {
    const badgeEl = document.getElementById(badgeId);
    const dotEl = document.getElementById(dotId);
    const textEl = document.getElementById(textId);

    if (badgeEl && dotEl && textEl) {
      if (isOnline) {
        dotEl.className = "w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)] animate-pulse";
        textEl.innerText = "Avaialbe";
        textEl.className = "text-[9px] font-bold uppercase tracking-wider text-emerald-500 dark:text-emerald-400";
        badgeEl.className = "inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 backdrop-blur-md shadow-sm select-none transition-all duration-300";
      } else {
        dotEl.className = "w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)] animate-pulse";
        textEl.innerText = "Not Available";
        textEl.className = "text-[9px] font-bold uppercase tracking-wider text-red-500 dark:text-red-400";
        badgeEl.className = "inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-red-500/20 bg-red-500/5 backdrop-blur-md shadow-sm select-none transition-all duration-300";
      }
    }
  });
}

// Periodic check and event handling
async function runStatusCheck() {
  const isOnline = await checkFirebaseStatus();
  updateStatusUI(isOnline);

  // Re-run checking on network connection change events
  window.addEventListener('online', async () => {
    updateStatusUI(await checkFirebaseStatus());
  });
  window.addEventListener('offline', () => {
    updateStatusUI(false);
  });
}

export function initializeStatusCheck() {
  const updateLoadingState = () => {
    const textIds = ['db-status-text', 'db-status-text-login'];
    textIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.innerText = "Checking...";
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      updateLoadingState();
      runStatusCheck();
    });
  } else {
    updateLoadingState();
    runStatusCheck();
  }
}

// Auto-run status check upon module import
initializeStatusCheck();

