// ===== Dark mode toggle ======
(() => {
  const stored = localStorage.getItem('theme');
  if (stored === 'dark') document.documentElement.setAttribute('data-theme', 'dark');

  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
      }
    });
  }
})();

// ===== Preloader =====
window.addEventListener('load', () => {
  setTimeout(() => {
    const preloader = document.getElementById('preloader');
    if (preloader) preloader.classList.add('hidden');
  }, 600);
});

// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Mobile menu =====
const navToggle = document.getElementById('navToggle');
const closeMenu = document.getElementById('closeMenu');
const mobileMenu = document.getElementById('mobileMenu');

navToggle.addEventListener('click', () => mobileMenu.classList.add('open'));
closeMenu.addEventListener('click', () => mobileMenu.classList.remove('open'));
mobileMenu.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => mobileMenu.classList.remove('open'))
);

// ===== Scroll reveal =====
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObserver.observe(el));

// ===== Job listings =====
// Sample current openings, based on roles Inter-Arc has recruited for.
// Update this list as vacancies change.
const JOBS = [
  {
    title: "Business Manager",
    location: "Benin City",
    type: "Full-time",
    tags: ["Real Estate", "Management"],
    description: "Lead business operations and growth for a real estate client, driving sales performance and managing the commercial team."
  },
  {
    title: "Operations Manager / Legal Officer",
    location: "Benin City",
    type: "Full-time",
    tags: ["Real Estate", "Legal"],
    description: "Oversee day-to-day operations and handle legal and compliance matters for a real estate client, including contracts and corporate documentation."
  },
  {
    title: "Project Manager",
    location: "Benin City",
    type: "Full-time",
    tags: ["Real Estate", "Project Management"],
    description: "Plan and manage real estate projects from start to finish, coordinating teams, timelines, and budgets."
  },
  {
    title: "Accountant",
    location: "Benin City",
    type: "Full-time",
    tags: ["Real Estate", "Accounting"],
    description: "Handle bookkeeping, financial reporting, and day-to-day accounting duties for a real estate client using accounting software."
  },
  {
    title: "Accountant",
    location: "Benin City",
    type: "Full-time",
    tags: ["Retail", "Accounting"],
    description: "Maintain accurate financial records and carry out accounting duties for a supermarket client."
  },
  {
    title: "Client Service Executive",
    location: "Benin City",
    type: "Full-time",
    tags: ["Real Estate", "Client Service"],
    description: "Serve as the main point of contact for clients, handle enquiries, and manage client relationships using CRM tools."
  }
];

const jobList = document.getElementById('jobList');
const jobSearch = document.getElementById('jobSearch');
const jobLocation = document.getElementById('jobLocation');
const jobType = document.getElementById('jobType');

function renderJobs() {
  const query = jobSearch.value.trim().toLowerCase();
  const loc = jobLocation.value;
  const type = jobType.value;

  const filtered = JOBS.filter(job => {
    const matchesQuery = job.title.toLowerCase().includes(query);
    const matchesLoc = !loc || job.location === loc;
    const matchesType = !type || job.type === type;
    return matchesQuery && matchesLoc && matchesType;
  });

  if (filtered.length === 0) {
    jobList.innerHTML = `<div class="job-empty">No roles match your search right now. Try clearing a filter, or send us your CV directly.</div>`;
    return;
  }

  jobList.innerHTML = filtered.map(job => `
    <div class="job-card">
      <div>
        <h4>${job.title}</h4>
        <div class="job-meta">
          <span>${job.location}</span>
          <span>${job.type}</span>
        </div>
        <p style="margin-top:10px; color:var(--ink-soft); font-size:0.92rem; max-width:60ch;">${job.description}</p>
        <div style="margin-top:12px; display:flex; gap:8px; flex-wrap:wrap;">
          ${job.tags.map(t => `<span class="job-tag">${t}</span>`).join('')}
        </div>
      </div>
      <a class="btn btn-outline" href="mailto:interarcconsultants@gmail.com?subject=${encodeURIComponent('Application: ' + job.title)}&body=${encodeURIComponent('Hello Inter-Arc Consultants,\n\nI would like to apply for the ' + job.title + ' role in ' + job.location + '.\n\nPlease find my CV attached.\n\nRegards,')}">Apply</a>
    </div>
  `).join('');
}

jobSearch.addEventListener('input', renderJobs);
jobLocation.addEventListener('change', renderJobs);
jobType.addEventListener('change', renderJobs);
renderJobs();

// ===== FAQ accordion =====
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');

    item.classList.toggle('open', !isOpen);
    btn.setAttribute('aria-expanded', String(!isOpen));
  });
});

// ===== Contact form =====
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cf-name').value.trim();
    const email = document.getElementById('cf-email').value.trim();
    const reason = document.getElementById('cf-reason').value;
    const message = document.getElementById('cf-message').value.trim();

    const subject = `Website Enquiry: ${reason}`;
    const body = `Name: ${name}\nEmail: ${email}\nReason: ${reason}\n\nMessage:\n${message}`;

    window.location.href = `mailto:interarcconsultants@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    formStatus.textContent = "Opening your email app to send this message to interarcconsultants@gmail.com...";
    formStatus.classList.add('show', 'ok');
  });
}




const heroEl = document.getElementById('heroTypewriter');

if (heroEl) {
  const messages = [
    "Where Nigerian businesses meet exceptional talent.",
    "Building stronger organisations through better people.",
    "Training leaders. Growing businesses."
  ];

  let messageIndex = 0;

  function typeWriter(text, element, speed = 55) {
    element.textContent = "";
    let charIndex = 0;

    function type() {
      if (charIndex < text.length) {
        element.textContent += text.charAt(charIndex);
        charIndex++;
        setTimeout(type, speed);
      } else {
        setTimeout(() => eraseWriter(element, speed), 2500);
      }
    }

    type();
  }

  function eraseWriter(element, speed = 35) {
    function erase() {
      if (element.textContent.length > 0) {
        element.textContent = element.textContent.substring(0, element.textContent.length - 1);
        setTimeout(erase, speed);
      } else {
        messageIndex = (messageIndex + 1) % messages.length;
        setTimeout(() => typeWriter(messages[messageIndex], element), 500);
      }
    }

    erase();
  }

  typeWriter(messages[0], heroEl);
}
