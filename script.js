/* ============================================================
   Gift Idulsa Portfolio — script.js
   ============================================================ */

/* ── 1. TAB / PAGE SWITCHING ────────────────────────────────── */
function showSection(id) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Remove active from all nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });

    // Show the selected page
    const target = document.getElementById(id);
    if (target) {
        target.classList.add('active');
        // Scroll that page back to top every time it's opened
        target.scrollTop = 0;
    }

    // Set the matching nav link as active
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('onclick') === `showSection('${id}')`) {
            link.classList.add('active');
        }
    });
}

/* ── 2. TYPING ANIMATION ────────────────────────────────────── */
const typingSpan = document.querySelector('.typing-text span');
const words = ['Web Developer', 'UI/UX Designer', 'Web Designer', 'Programmer', 'Comp Tech'];
let wordIdx = 0, charIdx = 0, deleting = false;

function typeWriter() {
    const word = words[wordIdx];
    typingSpan.textContent = deleting
        ? word.substring(0, --charIdx)
        : word.substring(0, ++charIdx);

    let delay = deleting ? 50 : 120;
    if (!deleting && charIdx === word.length) { delay = 2200; deleting = true; }
    else if (deleting && charIdx === 0) { deleting = false; wordIdx = (wordIdx + 1) % words.length; }
    setTimeout(typeWriter, delay);
}
typeWriter();

/* ── 3. SOCIAL MEDIA LINKS ──────────────────────────────────── */
// 👉 Replace the placeholder URLs below with your real profiles
const SOCIAL = {
    'fa-x-twitter': 'https://x.com/b4ck_burn3r',
    'fa-instagram':  'https://www.instagram.com/ift.tu/',
    'fa-facebook':   'https://www.facebook.com/ift.tue',
    'fa-linkedin':   'https://www.linkedin.com/in/idulsa-gift-6234b3393/',
    'fa-github':     'https://github.com/',
    'fa-twitter':    'https://x.com/b4ck_burn3r'
};

document.querySelectorAll('.social-icons a, .social-links a').forEach(a => {
    const icon = a.querySelector('i');
    if (!icon) return;
    for (const [cls, url] of Object.entries(SOCIAL)) {
        if (icon.classList.contains(cls)) {
            a.href = url;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
        }
    }
});

/* ── 4. EMAIL CLICK → OPEN GMAIL COMPOSE ───────────────────── */
const EMAIL          = 'idulsagiftaljean@gmail.com';
const EMAIL_SUBJECT  = encodeURIComponent('Inquiry from Portfolio');
const EMAIL_BODY     = encodeURIComponent('Hi Gift,\n\nI came across your portfolio and would love to connect!\n\n');
const GMAIL_URL      = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${EMAIL_SUBJECT}&body=${EMAIL_BODY}`;

// Clicking the email address opens Gmail
document.querySelectorAll('[data-email]').forEach(el => {
    el.style.cursor = 'pointer';
    el.addEventListener('click', () => {
        window.open(GMAIL_URL, '_blank', 'noopener,noreferrer');
    });
});

/* ── 5. CONTACT FORM → GMAIL COMPOSE ───────────────────────── */
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name    = this.querySelector('input[type="text"]')?.value || '';
        const email   = this.querySelector('input[type="email"]')?.value || '';
        const message = this.querySelector('textarea')?.value || '';

        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body    = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        );
        const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${subject}&body=${body}`;
        window.open(gmailLink, '_blank', 'noopener,noreferrer');
    });
}

/* ── 6. START ON HOME ───────────────────────────────────────── */
showSection('home');
