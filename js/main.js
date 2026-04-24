// Wait for DOM to fully load
document.addEventListener('DOMContentLoaded', () => {

    /* =========================================================================
       1. TYPING EFFECT
       ========================================================================= */
    const typingTextElement = document.querySelector('.typing-text');
    const words = [
        "Computer Science Student", 
        "Aspiring Machine Learning Engineer", 
        "Software Developer", 
        "Problem Solver"
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingDelay = 100;
    
    function typeEffect() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingTextElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingDelay = 50; // faster deletion
        } else {
            typingTextElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingDelay = 150; // normal typing speed
        }
        
        // Handle end of word
        if (!isDeleting && charIndex === currentWord.length) {
            typingDelay = 2000; // Pause at end of word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingDelay = 500; // Pause before new word
        }
        
        setTimeout(typeEffect, typingDelay);
    }
    
    // Start typing effect if element exists
    if (typingTextElement) {
        // Initial text clearing
        typingTextElement.textContent = '';
        setTimeout(typeEffect, 1000);
    }


    /* =========================================================================
       2. SCROLL ANIMATIONS (Intersection Observer)
       ========================================================================= */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target); // Run once
            }
        });
    }, observerOptions);
    
    const fadeElements = document.querySelectorAll('.fade-in, .fade-in-up');
    fadeElements.forEach(el => observer.observe(el));


    /* =========================================================================
       3. NAVBAR SCROLL EFFECT & ACTIVE STATE
       ========================================================================= */
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        // Add solid background to navbar on scroll
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(15, 17, 26, 0.9)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.background = 'var(--clr-surface)';
            navbar.style.boxShadow = 'none';
        }
        
        // Highlight active link based on scroll position
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });


    /* =========================================================================
       4. MOBILE MENU TOGGLE
       ========================================================================= */
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navLinksContainer = document.querySelector('.nav-links');
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            // Very simple toggle logic for mobile (could be enhanced with CSS transitions)
            if (navLinksContainer.style.display === 'flex') {
                navLinksContainer.style.display = 'none';
                mobileToggle.innerHTML = "<i class='bx bx-menu'></i>";
            } else {
                navLinksContainer.style.display = 'flex';
                navLinksContainer.style.flexDirection = 'column';
                navLinksContainer.style.position = 'absolute';
                navLinksContainer.style.top = '100%';
                navLinksContainer.style.left = '0';
                navLinksContainer.style.width = '100%';
                navLinksContainer.style.background = 'rgba(15, 17, 26, 0.95)';
                navLinksContainer.style.padding = '1rem 2rem';
                navLinksContainer.style.backdropFilter = 'blur(10px)';
                mobileToggle.innerHTML = "<i class='bx bx-x'></i>";
            }
        });
    }

    /* =========================================================================
       5. CONTACT FORM SUBMISSION (AJAX via Formspree)
       ========================================================================= */
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            if(contactForm.action.includes('YOUR_FORM_ID_HERE')) {
                alert('Setup Required: Please sign up for free at Formspree.io, create a form, and replace YOUR_FORM_ID_HERE in index.html with your actual Form ID!');
                return;
            }

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerText;
            submitBtn.innerHTML = "<i class='bx bx-loader-alt bx-spin'></i> Sending...";
            submitBtn.disabled = true;

            const formData = new FormData(contactForm);
            
            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                
                if (response.ok) {
                    alert('Success! Thank you for your message. It has securely been sent to my email address.');
                    contactForm.reset();
                } else {
                    alert('Oops! There was a problem submitting your form.');
                }
            } catch (error) {
                alert('Oops! Network error submitting your form.');
            }
            
            submitBtn.innerText = originalBtnText;
            submitBtn.disabled = false;
        });
    }
});

/* =========================================================================
   6. GLOBAL MODAL FUNCTIONS
   ========================================================================= */
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore background scrolling
    }
}

// Close modal when clicking outside of modal content
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

/* =========================================================================
   7. CUSTOM CURSOR
   ========================================================================= */
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    if (cursorDot) {
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;
    }
    
    if (cursorOutline) {
        // slight delay effect using animate
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    }
});

// Cursor Hover Effects
const interactiveEls = document.querySelectorAll('a, button, .project-card');
interactiveEls.forEach(el => {
    el.addEventListener('mouseenter', () => {
        if (cursorOutline && cursorDot) {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorOutline.style.backgroundColor = 'rgba(139, 92, 246, 0.1)';
            cursorDot.style.transform = 'translate(-50%, -50%) scale(0)';
        }
    });
    el.addEventListener('mouseleave', () => {
        if (cursorOutline && cursorDot) {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorOutline.style.backgroundColor = 'transparent';
            cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
        }
    });
});

/* =========================================================================
   8. 3D TILT EFFECT ON CARDS
   ========================================================================= */
const cards = document.querySelectorAll('.glass-card');
cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left; // x position within the element.
        const y = e.clientY - rect.top;  // y position within the element.
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -10; // max rotation 10 deg
        const rotateY = ((x - centerX) / centerX) * 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
        card.style.transition = 'transform 0.5s ease';
    });
    
    card.addEventListener('mouseenter', () => {
        card.style.transition = 'none'; // remove transition when moving for instant follow
    });
});

/* =========================================================================
   9. CS PARTICLE NETWORK BACKGROUND
   ========================================================================= */
const canvas = document.getElementById('bg-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    
    let width, height;
    let particles = [];
    
    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    }
    
    window.addEventListener('resize', resize);
    resize();
    
    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 1;
            this.vy = (Math.random() - 0.5) * 1;
            this.radius = Math.random() * 2 + 1;
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            if (this.x < 0 || this.x > width) this.vx = -this.vx;
            if (this.y < 0 || this.y > height) this.vy = -this.vy;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(139, 92, 246, 0.5)';
            ctx.fill();
        }
    }
    
    function initParticles() {
        particles = [];
        const numParticles = Math.min(Math.floor(window.innerWidth / 15), 100);
        for (let i = 0; i < numParticles; i++) {
            particles.push(new Particle());
        }
    }
    
    initParticles();
    
    function animateParticles() {
        ctx.clearRect(0, 0, width, height);
        
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
            
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(139, 92, 246, ${1 - dist/120})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }
    
    animateParticles();
}

/* =========================================================================
   10. SKILL EVIDENCE MODAL
   ========================================================================= */
const skillEvidence = {
    "Python": "Used extensively for machine learning and backend development, including building classification models (ML CAPTCHA), computer vision systems (Helmet Detection), and APIs (AI Interview System).",
    "Java": "Applied for understanding object-oriented programming concepts and solving DSA problems, forming a strong base for scalable system design.",
    "C": "Built foundational programming skills, including memory management and logical problem-solving.",
    "Dart": "Used to develop the frontend of the Smart Attendance System, enabling real-time interaction, QR scanning, and user-friendly mobile interfaces.",
    "Flutter": "Used to develop the frontend of the Smart Attendance System, enabling real-time interaction, QR scanning, and user-friendly mobile interfaces.",
    "DSA": "Applied in solving complex problems efficiently and optimizing logic in projects such as recommendation systems and backend workflows.",
    "OOP": "Used in designing modular and scalable systems, especially in Java-based implementations and backend architectures.",
    "DBMS": "Applied in designing and managing structured data systems, including MongoDB-based applications and a MySQL-based Library Management System.",
    "Algorithms": "Used in building ML pipelines, recommendation logic, and optimizing performance in real-world applications.",
    "Supervised Learning": "Implemented in projects like ML CAPTCHA and recommendation systems to train models on labeled data.",
    "Classification": "Applied Random Forest for behavioral classification (ML CAPTCHA) and deep learning models like YOLOv8 and Faster R-CNN for object detection (Helmet Detection).",
    "Feature Engineering": "Extracted meaningful behavioral features such as mouse dynamics, typing patterns, and user activity to improve model accuracy.",
    "Evaluation": "Used metrics like accuracy, precision, recall, and cross-validation to assess and improve model performance.",
    "Recommendation Sys": "Built a predictive system to recommend restaurants based on user behavior, location, and preferences.",
    "MySQL": "Used in a Library Management System to design relational schemas, manage records, and perform structured queries.",
    "MongoDB": "Used in full-stack applications like Smart Attendance System for storing user data, attendance logs, and real-time records.",
    "Ubuntu": "Used as a development environment for running ML models, backend servers, and system-level operations.",
    "Networking": "Managed API endpoints natively routing HTTP/HTTPS protocols via scalable backend frameworks.",
    "Firebase": "Used for real-time data handling, authentication, and serverless backend support in mobile applications.",
    "Cloud Functions": "Used for real-time data handling, authentication, and serverless backend support in mobile applications.",
    "Problem Solving": "Demonstrated through building real-world projects involving ML models, system design, and optimization.",
    "Leadership": "Led teams and coordinated tasks as a Pod Lead, ensuring timely delivery and effective collaboration. Also served as an Enabler, acting as a bridge between industry professionals, mentors, and students.",
    "Teamwork": "Collaborated effectively on projects and internships, contributing to shared goals. Actively participated in multiple hackathons, working in fast-paced, collaborative settings to present innovative solutions.",
    "Communication": "Strong ability to present ideas clearly, gained through internships, teamwork, and community interaction.",
    "Critical Thinking": "Applied analytical thinking in designing ML models, evaluating systems, and improving performance.",
    "Project Coordination": "Managed workflows, task distribution, and timelines in team-based environments.",
    "Public Speaking": "Actively participated in presentations, events, and discussions, enhancing confidence and clarity."
};

const skillTags = document.querySelectorAll('.skill-tag');
const skillModalTitle = document.getElementById('skill-modal-title');
const skillModalDesc = document.getElementById('skill-modal-desc');
const skillModalIcon = document.getElementById('skill-modal-icon');

skillTags.forEach(tag => {
    tag.addEventListener('click', () => {
        // Extract text ignoring the icon
        const skillName = tag.innerText.trim();
        const iconClass = tag.querySelector('i') ? tag.querySelector('i').className : 'bx bx-code-alt';
        
        let evidence = skillEvidence[skillName];
        if (!evidence) {
            evidence = "Applied throughout my academic curriculum and utilized functionally within core group projects and hackathons.";
        }
        
        if(skillModalTitle && skillModalDesc && skillModalIcon) {
            skillModalTitle.innerText = skillName;
            skillModalDesc.innerText = evidence;
            skillModalIcon.innerHTML = `<i class='${iconClass}'></i>`;
            openModal('skill-modal');
        }
    });
});
