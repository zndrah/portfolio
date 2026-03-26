// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyCIorfWVcAbQdd2ubDk9MTMZ7rCTk4afH4",
  authDomain: "sandra-portfolio-5b28a.firebaseapp.com",
  projectId: "sandra-portfolio-5b28a",
  storageBucket: "sandra-portfolio-5b28a.firebasestorage.app",
  messagingSenderId: "603558548942",
  appId: "1:603558548942:web:bd387c18c0d0287c00879f",
  measurementId: "G-QDJSJ1NFV4"
};

// Initialize Firebase using compat mode
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// DOM Elements - General
const adminLoginBtn = document.getElementById('admin-login-btn');
const adminModal = document.getElementById('admin-modal');
const adminCloseBtn = document.getElementById('admin-close-btn');

const loginForm = document.getElementById('admin-login-form');
const adminDashboard = document.getElementById('admin-dashboard');

// Auth State
auth.onAuthStateChanged((user) => {
  if (user) {
    if (loginForm) loginForm.style.display = 'none';
    if (adminDashboard) adminDashboard.style.display = 'block';
    renderAllAdminLists();
  } else {
    if (loginForm) loginForm.style.display = 'block';
    if (adminDashboard) adminDashboard.style.display = 'none';
  }
});

// Modal Toggles
if (adminLoginBtn) {
  adminLoginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    adminModal.style.display = 'flex';
  });
}
if (adminCloseBtn) {
  adminCloseBtn.addEventListener('click', () => { adminModal.style.display = 'none'; });
}
window.addEventListener('click', (e) => {
  if (e.target === adminModal) adminModal.style.display = 'none';
});

// Login / Logout
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('admin-email').value;
    const pass = document.getElementById('admin-password').value;
    const err = document.getElementById('admin-login-error');
    auth.signInWithEmailAndPassword(email, pass)
      .then(() => { err.textContent = ''; })
      .catch((error) => { err.textContent = 'Invalid email or password.'; console.error(error); });
  });
}
const adminLogoutBtn = document.getElementById('admin-logout-btn');
if (adminLogoutBtn) {
  adminLogoutBtn.addEventListener('click', () => { auth.signOut(); });
}

// Tabs Logic
const tabs = document.querySelectorAll('.admin-tab');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.admin-tab-content').forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.getAttribute('data-target')).classList.add('active');
  });
});

// --- HELPER FUNCTIONS ---
function createEditDeleteUI(docId, title, onEdit, onDelete) {
  const div = document.createElement('div');
  div.className = 'admin-project-item';
  div.innerHTML = `<span>${title}</span>`;
  const btnGroup = document.createElement('div');

  const editBtn = document.createElement('button');
  editBtn.className = 'admin-edit-btn';
  editBtn.textContent = 'Edit';
  editBtn.onclick = onEdit;

  const delBtn = document.createElement('button');
  delBtn.className = 'admin-del-btn';
  delBtn.textContent = 'Delete';
  delBtn.onclick = onDelete;

  btnGroup.appendChild(editBtn);
  btnGroup.appendChild(delBtn);
  div.appendChild(btnGroup);
  return div;
}

function resetFormUI(name) {
  document.getElementById(`admin-${name}-form`).reset();
  document.getElementById(`${name}-id`).value = '';
  document.getElementById(`${name}-form-title`).textContent = `Add New ${name.charAt(0).toUpperCase() + name.slice(1)}`;
  document.getElementById(`${name}-submit-btn`).textContent = `Add ${name.charAt(0).toUpperCase() + name.slice(1)}`;
  document.getElementById(`${name}-cancel-btn`).style.display = 'none';
}

function setEditFormUI(name) {
  document.getElementById(`${name}-form-title`).textContent = `Edit ${name.charAt(0).toUpperCase() + name.slice(1)}`;
  document.getElementById(`${name}-submit-btn`).textContent = `Update ${name.charAt(0).toUpperCase() + name.slice(1)}`;
  document.getElementById(`${name}-cancel-btn`).style.display = 'block';
}

function attachCancelListener(name) {
  document.getElementById(`${name}-cancel-btn`).addEventListener('click', () => resetFormUI(name));
}

// Global Init
renderAllFrontend();
attachCancelListener('project');
attachCancelListener('skill');
attachCancelListener('achieve');
attachCancelListener('cert');

function renderAllFrontend() {
  fetchAndRenderProjects();
  fetchAndRenderSkills();
  fetchAndRenderAchievements();
  fetchAndRenderCerts();
}

function renderAllAdminLists() {
  renderAdminProjects();
  renderAdminSkills();
  renderAdminAchievements();
  renderAdminCerts();
}

// ===================== SEED DATA =====================
const seedBtn = document.getElementById('admin-seed-btn');
if (seedBtn) {
  seedBtn.addEventListener('click', async () => {
    seedBtn.textContent = "Seeding... Do not close";
    seedBtn.disabled = true;
    try {
      const delay = (ms) => new Promise(res => setTimeout(res, ms));

      const projSnap = await db.collection("projects").get();
      if (!projSnap.empty) {
        alert("Database already seeded! Delete items first if you want to start over.");
        seedBtn.textContent = "Seeded!";
        return;
      }

      await db.collection("projects").add({
        title: "Phishing Website Detection System", category: "ML · Cybersecurity", date: "Oct 2025", icon: "🛡️",
        description: "A robust end-to-end supervised ML system detecting phishing URLs in real-time using an extensive feature engineering pipeline and high-accuracy ensemble models.",
        bullets: "30+ real-time URL features via web scraping, WHOIS lookup, SSL & HTML analysis\nRandom Forest & Gradient Boost ensemble with 97% test accuracy after GridSearchCV tuning\nFastAPI-powered web service for real-time URL prediction with full feature breakdown\nROC-AUC evaluation pipeline with UCI Phishing Dataset",
        technologies: "Python, FastAPI, Scikit-learn, NLP, LangChain", githubUrl: "https://github.com/zndrah", createdAt: new Date().getTime()
      });
      await delay(200);

      await db.collection("projects").add({
        title: "Student Record Management System", category: "Full-Stack · Systems", date: "Jul 2025", icon: "🗄️",
        description: "A comprehensive full-stack system for managing student information, academic records, and course details — built with security, scalability, and clean UX at its core.",
        bullets: "Designed system to manage student info, academic records & course details\nSecure data handling with search, update & validation functionality\nIntuitive UI to streamline record management workflows\nEfficient CRUD operations with role-based access control",
        technologies: "C++, HTML, CSS, JavaScript", githubUrl: "https://github.com/zndrah", createdAt: new Date().getTime()
      });
      await delay(200);

      const skills = [
        { section: "Languages", icon: "⌨️", tags: "C, C++, Python, SQL" },
        { section: "Frameworks", icon: "🧩", tags: "FastAPI, Scikit-learn, LangChain" },
        { section: "Platforms", icon: "🛠️", tags: "LeetCode, HackerRank, Hitbullseye, GitHub" },
        { section: "Web Technologies", icon: "🌐", tags: "HTML5, CSS3, JavaScript, REST APIs, Responsive Design" },
        { section: "ML & AI", icon: "🤖", tags: "Supervised Learning, Random Forest, NLP, GridSearchCV, ROC-AUC, Gen AI" },
        { section: "Soft Skills", icon: "🌟", tags: "Leadership, Time Management, Adaptability, Problem Solving" }
      ];
      for (let s of skills) { await db.collection("skills").add({ ...s, createdAt: new Date().getTime() }); await delay(100); }

      const achieves = [
        { num: "97.28%", title: "HackerRank Python Score", sub: "Top percentile performance" },
        { num: "200+", title: "LeetCode Problems Solved", sub: "DSA · Data Structures · Algorithms" },
        { num: "97%", title: "ML Model Test Accuracy", sub: "Phishing Detection System" }
      ];
      for (let a of achieves) { await db.collection("achievements").add({ ...a, createdAt: new Date().getTime() }); await delay(100); }

      const certs = [
        { icon: "🤖", title: "Build Generative AI Apps & Solutions with No-Code Tools", sub: "Infosys Springboard · Aug 2025", certLink: "https://example.com/cert1" },
        { icon: "⚙️", title: "Computational Theory: Language Principle & Finite Automata", sub: "Infosys Springboard · Aug 2025", certLink: "https://example.com/cert2" },
        { icon: "💬", title: "ChatGPT-4 Prompt Engineering: ChatGPT, Gen AI & LLM", sub: "Infosys Springboard · Aug 2025" },
        { icon: "📊", title: "Data Structures and Algorithm using C++", sub: "Lovely Professional University · Jul 2025" },
        { icon: "🌐", title: "Responsive Web Design", sub: "freeCodeCamp · Dec 2023", certLink: "https://www.freecodecamp.org/certification/fcc9e782ea1-60a6-4f40-976c-39a738870845/responsive-web-design" }
      ];
      for (let c of certs) { await db.collection("certificates").add({ ...c, createdAt: new Date().getTime() }); await delay(100); }

      seedBtn.textContent = "Data Seeded Successfully!";
      renderAllFrontend();
      renderAllAdminLists();
    } catch (e) {
      console.error(e);
      alert("Error seeding data.");
      seedBtn.textContent = "Error";
    }
  });
}


// ===================== PROJECTS =====================
const projectList = document.getElementById('dynamic-projects');
const adminProjectsList = document.getElementById('admin-projects-list');

async function fetchAndRenderProjects() {
  try {
    const q = await db.collection("projects").orderBy("createdAt").get();
    if (q.empty) return;
    if (projectList) projectList.innerHTML = '';
    let i = 0;
    q.forEach((doc) => {
      const proj = doc.data();
      const numStr = (i + 1).toString().padStart(2, '0');
      const isAlt = i % 2 !== 0 ? 'ps' : '';
      const delay = `d${(i % 3) + 2}`;

      let bulletsHTML = '';
      let readMoreBtn = '';
      if (proj.bullets) {
        bulletsHTML = `<div class="pbullets-wrapper" id="bullets-${doc.id}">
          <ul class="pfl">` + proj.bullets.split('\n').filter(l => l.trim()).map(l => `<li>${l}</li>`).join('') + `</ul>
        </div>`;
        readMoreBtn = `<button class="preadmore-btn" data-target="bullets-${doc.id}">
          <span>Read More</span>
          <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5H7z"/></svg>
        </button>`;
      } else if (proj.description) {
        bulletsHTML = `<div class="pbullets-wrapper" id="bullets-${doc.id}">
          <ul class="pfl"><li>${proj.description}</li></ul>
        </div>`;
        readMoreBtn = `<button class="preadmore-btn" data-target="bullets-${doc.id}">
          <span>Read More</span>
          <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5H7z"/></svg>
        </button>`;
      }
      let techsHTML = '';
      if (proj.technologies) {
        techsHTML = `<div class="ptechs">` + proj.technologies.split(',').filter(t => t.trim()).map(t => `<span class="ptch">${t.trim()}</span>`).join('') + `</div>`;
      }
      let githubHTML = proj.githubUrl ? `<a href="${proj.githubUrl}" target="_blank" class="ghlink"><svg viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.21.09 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.3 3.5 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.93.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" /></svg>GitHub</a>` : '';

      if (projectList) projectList.insertAdjacentHTML('beforeend', `
        <div class="pcard ${isAlt} reveal up ${delay}">
          <div class="pband"><div class="pbbg"></div><div class="pbgrid"></div><div class="pnum">${numStr}</div><div class="piw">${proj.icon}</div></div>
          <div class="pbody">
            <div class="pmeta"><div class="plbl">${proj.category}</div><div class="pdate">${proj.date}</div></div>
            <h3 class="ptitle">${proj.title}</h3>
            <p class="pdesc">${proj.description}</p>
            ${readMoreBtn}
            ${bulletsHTML}
            <div class="pfoot">${techsHTML}${githubHTML}</div>
          </div>
        </div>`);
      i++;
    });
  } catch (e) { console.error("Err Projects: ", e); }
}

async function renderAdminProjects() {
  if (!adminProjectsList) return;
  try {
    const q = await db.collection("projects").orderBy("createdAt").get();
    adminProjectsList.innerHTML = '';
    q.forEach((doc) => {
      const proj = doc.data();
      const div = createEditDeleteUI(doc.id, proj.title,
        () => {
          document.getElementById('project-id').value = doc.id;
          document.getElementById('project-title').value = proj.title || '';
          document.getElementById('project-category').value = proj.category || '';
          document.getElementById('project-date').value = proj.date || '';
          document.getElementById('project-icon').value = proj.icon || '';
          document.getElementById('project-desc').value = proj.description || '';
          document.getElementById('project-bullets').value = proj.bullets || '';
          document.getElementById('project-techs').value = proj.technologies || '';
          document.getElementById('project-github').value = proj.githubUrl || '';
          setEditFormUI('project');
        },
        async () => {
          if (confirm('Delete project?')) { await db.collection("projects").doc(doc.id).delete(); renderAdminProjects(); fetchAndRenderProjects(); }
        }
      );
      adminProjectsList.appendChild(div);
    });
  } catch (e) { console.error(e); }
}

document.getElementById('admin-project-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('project-id').value;
  const data = {
    title: document.getElementById('project-title').value,
    category: document.getElementById('project-category').value,
    date: document.getElementById('project-date').value,
    icon: document.getElementById('project-icon').value,
    description: document.getElementById('project-desc').value,
    bullets: document.getElementById('project-bullets').value,
    technologies: document.getElementById('project-techs').value,
    githubUrl: document.getElementById('project-github').value,
    createdAt: new Date().getTime()
  };
  try {
    if (id) { delete data.createdAt; await db.collection("projects").doc(id).update(data); }
    else { await db.collection("projects").add(data); }
    resetFormUI('project');
    renderAdminProjects();
    fetchAndRenderProjects();
  } catch (err) { console.error(err); alert("Error saving project"); }
});


// ===================== SKILLS =====================
const skillsList = document.getElementById('dynamic-skills');
const adminSkillsList = document.getElementById('admin-skills-list');
const skillClasses = ['bc-l', 'bc-f', 'bc-t', 'bc-w', 'bc-m', 'bc-s'];

async function fetchAndRenderSkills() {
  try {
    const q = await db.collection("skills").orderBy("createdAt").get();
    if (q.empty) return;
    if (skillsList) skillsList.innerHTML = '';
    let i = 0;
    q.forEach((doc) => {
      const s = doc.data();
      const sc = skillClasses[i % skillClasses.length];
      const delay = `d${(i % 3) + 1}`;
      const tagsHTML = s.tags.split(',').filter(t => t.trim()).map(t => `<span class="btag">${t.trim()}</span>`).join('');

      if (skillsList) skillsList.insertAdjacentHTML('beforeend', `
        <div class="bc ${sc} reveal up ${delay}"><span class="bci">${s.icon}</span>
          <div class="bct">${s.section}</div>
          <div class="btags">${tagsHTML}</div>
        </div>`);
      i++;
    });
  } catch (e) { console.error(e); }
}

async function renderAdminSkills() {
  if (!adminSkillsList) return;
  try {
    const q = await db.collection("skills").orderBy("createdAt").get();
    adminSkillsList.innerHTML = '';
    q.forEach((doc) => {
      const s = doc.data();
      const div = createEditDeleteUI(doc.id, s.section,
        () => {
          document.getElementById('skill-id').value = doc.id;
          document.getElementById('skill-section').value = s.section || '';
          document.getElementById('skill-icon').value = s.icon || '';
          document.getElementById('skill-tags').value = s.tags || '';
          setEditFormUI('skill');
        },
        async () => {
          if (confirm('Delete skill group?')) { await db.collection("skills").doc(doc.id).delete(); renderAdminSkills(); fetchAndRenderSkills(); }
        }
      );
      adminSkillsList.appendChild(div);
    });
  } catch (e) { console.error(e); }
}

document.getElementById('admin-skill-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('skill-id').value;
  const data = {
    section: document.getElementById('skill-section').value,
    icon: document.getElementById('skill-icon').value,
    tags: document.getElementById('skill-tags').value,
    createdAt: new Date().getTime()
  };
  try {
    if (id) { delete data.createdAt; await db.collection("skills").doc(id).update(data); }
    else { await db.collection("skills").add(data); }
    resetFormUI('skill'); renderAdminSkills(); fetchAndRenderSkills();
  } catch (err) { console.error(err); alert("Error saving skill"); }
});


// ===================== ACHIEVEMENTS =====================
const achievesList = document.getElementById('dynamic-achievements');
const adminAchievesList = document.getElementById('admin-achievements-list');

async function fetchAndRenderAchievements() {
  try {
    const q = await db.collection("achievements").orderBy("createdAt").get();
    if (q.empty) return;
    if (achievesList) achievesList.innerHTML = '';
    let i = 0;
    q.forEach((doc) => {
      const a = doc.data();
      const delay = `d${(i % 3) + 2}`;
      if (achievesList) achievesList.insertAdjacentHTML('beforeend', `
        <div class="acard reveal up ${delay}">
          <div class="anum">${a.num}</div><div class="albl">${a.title}</div><div class="asub">${a.sub}</div>
        </div>`);
      i++;
    });
  } catch (e) { console.error(e); }
}

async function renderAdminAchievements() {
  if (!adminAchievesList) return;
  try {
    const q = await db.collection("achievements").orderBy("createdAt").get();
    adminAchievesList.innerHTML = '';
    q.forEach((doc) => {
      const a = doc.data();
      const div = createEditDeleteUI(doc.id, a.title,
        () => {
          document.getElementById('achieve-id').value = doc.id;
          document.getElementById('achieve-num').value = a.num || '';
          document.getElementById('achieve-title').value = a.title || '';
          document.getElementById('achieve-sub').value = a.sub || '';
          setEditFormUI('achieve');
        },
        async () => {
          if (confirm('Delete?')) { await db.collection("achievements").doc(doc.id).delete(); renderAdminAchievements(); fetchAndRenderAchievements(); }
        }
      );
      adminAchievesList.appendChild(div);
    });
  } catch (e) { console.error(e); }
}

document.getElementById('admin-achieve-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('achieve-id').value;
  const data = {
    num: document.getElementById('achieve-num').value,
    title: document.getElementById('achieve-title').value,
    sub: document.getElementById('achieve-sub').value,
    createdAt: new Date().getTime()
  };
  try {
    if (id) { delete data.createdAt; await db.collection("achievements").doc(id).update(data); }
    else { await db.collection("achievements").add(data); }
    resetFormUI('achieve'); renderAdminAchievements(); fetchAndRenderAchievements();
  } catch (err) { console.error(err); alert("Error saving"); }
});


// ===================== CERTIFICATES =====================
const certsList = document.getElementById('dynamic-certs');
const adminCertsList = document.getElementById('admin-certs-list');

async function fetchAndRenderCerts() {
  try {
    const q = await db.collection("certificates").orderBy("createdAt").get();
    if (q.empty) return;
    if (certsList) certsList.innerHTML = '';
    let i = 0;
    q.forEach((doc) => {
      const c = doc.data();
      const delay = `d${(i % 3) + 1}`;
      const linkHTML = c.certLink ? `<a href="${c.certLink}" target="_blank" class="cert-link-btn">View Certificate →</a>` : '';
      if (certsList) certsList.insertAdjacentHTML('beforeend', `
        <div class="citem reveal up ${delay}">
          <div class="cem">${c.icon}</div>
          <div style="flex:1;"><div class="cn">${c.title}</div><div class="co">${c.sub}</div></div>
          ${linkHTML}
        </div>`);
      i++;
    });
  } catch (e) { console.error(e); }
}

async function renderAdminCerts() {
  if (!adminCertsList) return;
  try {
    const q = await db.collection("certificates").orderBy("createdAt").get();
    adminCertsList.innerHTML = '';
    q.forEach((doc) => {
      const c = doc.data();
      const div = createEditDeleteUI(doc.id, c.title,
        () => {
          document.getElementById('cert-id').value = doc.id;
          document.getElementById('cert-icon').value = c.icon || '';
          document.getElementById('cert-title').value = c.title || '';
          document.getElementById('cert-sub').value = c.sub || '';
          document.getElementById('cert-link').value = c.certLink || '';
          setEditFormUI('cert');
        },
        async () => {
          if (confirm('Delete?')) { await db.collection("certificates").doc(doc.id).delete(); renderAdminCerts(); fetchAndRenderCerts(); }
        }
      );
      adminCertsList.appendChild(div);
    });
  } catch (e) { console.error(e); }
}

document.getElementById('admin-cert-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('cert-id').value;
  const data = {
    icon: document.getElementById('cert-icon').value,
    title: document.getElementById('cert-title').value,
    sub: document.getElementById('cert-sub').value,
    certLink: document.getElementById('cert-link').value,
    createdAt: new Date().getTime()
  };
  try {
    if (id) { delete data.createdAt; await db.collection("certificates").doc(id).update(data); }
    else { await db.collection("certificates").add(data); }
    resetFormUI('cert'); renderAdminCerts(); fetchAndRenderCerts();
  } catch (err) { console.error(err); alert("Error saving"); }
});

// EVENT DELEGATION FOR READ MORE
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.preadmore-btn');
  if (btn) {
    const targetId = btn.getAttribute('data-target');
    const target = document.getElementById(targetId);
    if (target) {
      const isOpen = target.classList.toggle('open');
      btn.classList.toggle('open', isOpen);
      btn.querySelector('span').textContent = isOpen ? 'Read Less' : 'Read More';
    }
  }
});
