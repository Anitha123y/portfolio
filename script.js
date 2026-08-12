/* ==========================================================================
   Portfolio Interactive Scripts - Kanakanti Anitha Kumari
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize features
  initThemeToggle();
  initMobileNav();
  initHeaderScroll();
  initTypingEffect();
  initSkillTabs();
  initScrollAnimations();
  initCertificatesModal();
  initContactForm();
});

/* -------------------------------------------------------------------------- */
/* Theme Toggle (Dark / Light Mode)
/* -------------------------------------------------------------------------- */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;

  const savedTheme = localStorage.getItem('ak-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  toggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('ak-theme', newTheme);
    updateThemeIcon(newTheme);
    showToast(`Switched to ${newTheme === 'dark' ? 'Dark' : 'Light'} Mode`);
  });
}

function updateThemeIcon(theme) {
  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
  }
}

/* -------------------------------------------------------------------------- */
/* Mobile Navigation Menu
/* -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = toggleBtn.querySelector('i');
    if (icon) {
      icon.classList.toggle('fa-bars');
      icon.classList.toggle('fa-times');
    }
  });

  // Close nav menu on link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      const icon = toggleBtn.querySelector('i');
      if (icon) {
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-times');
      }
    });
  });
}

/* -------------------------------------------------------------------------- */
/* Navbar Scrolled Header & ScrollSpy
/* -------------------------------------------------------------------------- */
function initHeaderScroll() {
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // ScrollSpy active link detection
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* -------------------------------------------------------------------------- */
/* Hero Typing Subtitle Effect
/* -------------------------------------------------------------------------- */
function initTypingEffect() {
  const typingElement = document.getElementById('typing-effect');
  if (!typingElement) return;

  const roles = [
    'Junior Software Engineer',
    'CSE (AI & Data Science) Student',
    'Data Science & AI Enthusiast',
    'Full Stack Developer'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typingSpeed = 2000; // Pause at full word
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500;
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* -------------------------------------------------------------------------- */
/* Skill Filtering Tabs
/* -------------------------------------------------------------------------- */
function initSkillTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.9)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });
}

/* -------------------------------------------------------------------------- */
/* Scroll Animations & Progress Bar Fill
/* -------------------------------------------------------------------------- */
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.25
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Fill progress bars
        const progressBars = entry.target.querySelectorAll('.progress-fill');
        progressBars.forEach(bar => {
          const targetWidth = bar.getAttribute('data-progress');
          bar.style.width = targetWidth;
        });

        // Trigger stat counter if inside stats section
        if (entry.target.classList.contains('stats-bar')) {
          animateCounters();
        }

        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.skills-grid, .stats-bar').forEach(el => {
    observer.observe(el);
  });
}

function animateCounters() {
  const counters = document.querySelectorAll('.stat-number[data-count]');
  counters.forEach(counter => {
    const target = parseFloat(counter.getAttribute('data-count'));
    const isDecimal = target % 1 !== 0;
    const duration = 1500;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        counter.textContent = isDecimal ? target.toFixed(2) : Math.round(target);
        clearInterval(timer);
      } else {
        counter.textContent = isDecimal ? current.toFixed(2) : Math.round(current);
      }
    }, stepTime);
  });
}

/* -------------------------------------------------------------------------- */
/* Certificate Lightbox Modal System
/* -------------------------------------------------------------------------- */
const certificatesData = [
  {
    id: 'internship_datavalley',
    title: 'Data Science with AI (ML & DL) Internship',
    issuer: 'Datavalley India Pvt. Ltd. & APSCHE',
    date: 'May 01, 2026 – June 30, 2026',
    img: 'assets/images/internship_datavalley_ai_ds.jpg',
    desc: 'Official Certificate of Internship for successfully completing the S-T Internship program on Data Science with AI (Machine Learning & Deep Learning) organized by Datavalley India in collaboration with APSCHE (ID: DV-6950dc52).',
    badge: 'APSCHE Recognized AI/ML Internship'
  },
  {
    id: 'internship_apexplanet',
    title: 'Data Analytics Internship Program',
    issuer: 'ApexPlanet Software Pvt Ltd (AICTE & MSME)',
    date: 'April 11, 2026 – June 09, 2026',
    img: 'assets/images/internship_apexplanet_data_analytics.jpg',
    desc: 'Official Certificate of Completion for the 8-week virtual Internship Program in Data Analytics at ApexPlanet Software Pvt. Ltd., actively participating in data modeling, visualization, and analytics tasks (ID: APSPL2632053).',
    badge: 'AICTE / MSME Data Analytics Internship'
  },
  {
    id: 'cybersecurity',
    title: 'CyberSecurity Master Class in Web Penetration Testing',
    issuer: 'ScholarPeak & NeverLearn',
    date: 'August 3, 2025',
    img: 'assets/images/cybersecurity_web_penetration.jpg',
    desc: 'Certificate of Participation in the intensive CyberSecurity Master Class focusing on Web Penetration Testing, vulnerability assessment, ethical hacking concepts, and web application security standards. (MSME UDYAM-TN-02-0405466).',
    badge: 'MSME Certified CyberSecurity'
  },
  {
    id: 'hackfest',
    title: '#SIDDHARTHHACKFEST2K26 (24-Hours Hackathon)',
    issuer: 'Microsoft Learn Student Chapter & Dept of CSE, SIET',
    date: 'Jan 31 - Feb 1, 2026',
    img: 'assets/images/siddharth_hackfest_2k26.jpg',
    desc: 'Awarded for active participation in the 24-hours non-stop Hackathon competition organized by Microsoft Learn Student Chapter and the Department of Computer Science & Engineering at Siddharth Institute of Engineering & Technology.',
    badge: '24-Hour Hackathon Certificate'
  },
  {
    id: 'orion_fullstack',
    title: 'Five-Day Advanced Course on Full Stack Development',
    issuer: 'Orion Grid Bengaluru & SIET Dept of CSE',
    date: 'June 9 - June 13, 2025',
    img: 'assets/images/orion_grid_fullstack.jpg',
    desc: 'Successfully completed the 5-day Skill Advanced Course on Full Stack Development conducted by Orion Grid, Bengaluru, covering modern web development architectures, frontend-backend connectivity, and database integration.',
    badge: 'Full Stack Development Specialization'
  },
  {
    id: 'takeoff_python',
    title: 'Skill Development Course on Python Programming',
    issuer: 'Takeoff Edu Group & SIET Dept of CSE',
    date: 'Nov 4 - Nov 11, 2024',
    img: 'assets/images/takeoff_python_programming.jpg',
    desc: 'Attended and completed the comprehensive skill development course on Python Programming conducted by Takeoff Edu Group in association with the Department of CSE at SIET (Roll No: 23F61A4703).',
    badge: 'Python Programming Specialist'
  },
  {
    id: 'azure',
    title: 'Intro to Microsoft Azure',
    issuer: 'Microsoft Learn Student Ambassador',
    date: 'Workshop Completion',
    img: 'assets/images/azure_student_ambassador.jpg',
    desc: 'Awarded for attendance and successful completion of the Microsoft Learn Student Ambassadors workshop covering cloud computing fundamentals, Azure services, deployment models, and cloud architecture basics.',
    badge: 'Microsoft Certified Workshop'
  },
  {
    id: 'campus',
    title: 'Campus Ambassador Certificate (CAC5094)',
    issuer: 'Skill Intern / #startupindia / MSME Govt. of India',
    date: 'Leadership Tenure',
    img: 'assets/images/campus_ambassador_skill_intern.jpg',
    desc: 'Recognized for successful initiative and outstanding leadership contribution during the role of Campus Ambassador under Startup India and Ministry of MSME recognized initiative.',
    badge: 'Government Recognized (MSME)'
  },
  {
    id: 'viksit',
    title: 'Viksit Bharat Young Leaders Dialogue (VBYLD) 2026',
    issuer: 'Ministry of Youth Affairs & Sports (MYBharat)',
    date: 'October 31, 2025',
    img: 'assets/images/viksit_bharat_vbyld_2026.jpg',
    desc: 'National certificate of participation in the Viksit Bharat Young Leaders Dialogue (VBYLD) 2026 online national competition conducted on the official MYBharat portal.',
    badge: 'National Level Certificate'
  },
  {
    id: 'wadhwani',
    title: 'Ignite India Entrepreneurship & Innovation',
    issuer: 'Wadhwani Foundation & JNTU-A SIET Puttur',
    date: 'October 07, 2025',
    img: 'assets/images/wadhwani_ignite_india.jpg',
    desc: 'Successfully completed 42 hours of rigorous training and coursework in entrepreneurial ideation, business model development, financial planning, and technology pitch strategies.',
    badge: '42 Hours Professional Training'
  },
  {
    id: 'linux',
    title: 'Command Line in Linux',
    issuer: 'Coursera Project Network',
    date: 'December 23, 2024',
    img: 'assets/images/coursera_linux_command_line.jpg',
    desc: 'Verified completion of hands-on project on Linux command line operations, shell scripting basics, directory navigation, file permissions, and system process management.',
    badge: 'Coursera Verified Credential'
  }
];

function initCertificatesModal() {
  const modalOverlay = document.getElementById('cert-modal');
  const modalClose = document.getElementById('modal-close');
  if (!modalOverlay) return;

  // Event listener for certificate cards
  document.querySelectorAll('.cert-card').forEach(card => {
    card.addEventListener('click', () => {
      const certId = card.getAttribute('data-cert-id');
      const data = certificatesData.find(c => c.id === certId);
      if (data) {
        openModal(data);
      }
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });
}

function openModal(data) {
  const modalOverlay = document.getElementById('cert-modal');
  document.getElementById('modal-img').src = data.img;
  document.getElementById('modal-img').alt = data.title;
  document.getElementById('modal-title').textContent = data.title;
  document.getElementById('modal-issuer').textContent = `${data.issuer} • ${data.date}`;
  document.getElementById('modal-desc').textContent = data.desc;
  document.getElementById('modal-badge').textContent = data.badge;

  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modalOverlay = document.getElementById('cert-modal');
  if (modalOverlay) {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

/* -------------------------------------------------------------------------- */
/* Copy to Clipboard Helper
/* -------------------------------------------------------------------------- */
function copyToClipboard(text, label) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(`Copied ${label} to clipboard!`);
  }).catch(err => {
    showToast('Failed to copy');
  });
}

/* -------------------------------------------------------------------------- */
/* Toast Notification Popup
/* -------------------------------------------------------------------------- */
function showToast(message) {
  let toast = document.getElementById('toast-notification');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notification';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `<i class="fas fa-check-circle" style="color: var(--primary)"></i> <span>${message}</span>`;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

/* -------------------------------------------------------------------------- */
/* Contact Form Handling
/* -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;

    showToast(`Thank you, ${name}! Your message has been sent successfully.`);
    form.reset();
  });
}
