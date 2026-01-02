// Main JavaScript file for Bhavesh Maurya's Portfolio
// Handles animations, interactions, and dynamic content

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initScrollReveal();
    initTypewriter();
    initSkillsRadar();
    initProjectFilters();
    initModals();
    initContactForm();
    initSkillBars();
    initParticleBackground();
    initMobileMenu();
    initSmoothScrolling();
    initMetricCounters();
});

// Scroll reveal animation
function initScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, observerOptions);

    // Observe all scroll-reveal elements
    document.querySelectorAll('.scroll-reveal, .timeline-item').forEach(el => {
        observer.observe(el);
    });
}

// Typewriter effect for hero section
function initTypewriter() {
    const typedElement = document.getElementById('typed-name');
    if (typedElement) {
        new Typed('#typed-name', {
            strings: ['Bhavesh Maurya'],
            typeSpeed: 100,
            startDelay: 500,
            showCursor: true,
            cursorChar: '|',
            onComplete: function() {
                // Add color animation after typing is complete
                typedElement.style.background = 'linear-gradient(135deg, #60a5fa, #34d399)';
                typedElement.style.webkitBackgroundClip = 'text';
                typedElement.style.webkitTextFillColor = 'transparent';
                typedElement.style.backgroundClip = 'text';
            }
        });
    }
}

// Skills radar chart
function initSkillsRadar() {
    const radarContainer = document.getElementById('skills-radar');
    if (radarContainer) {
        const chart = echarts.init(radarContainer);
        
        const option = {
            title: {
                text: 'Technical Skills Proficiency',
                left: 'center',
                textStyle: {
                    fontSize: 16,
                    fontWeight: 'bold',
                    color: '#1a202c'
                }
            },
            radar: {
                indicator: [
                    { name: 'Python', max: 100 },
                    { name: 'Machine Learning', max: 100 },
                    { name: 'SQL', max: 100 },
                    { name: 'Data Visualization', max: 100 },
                    { name: 'Business Intelligence', max: 100 },
                    { name: 'NLP', max: 100 }
                ],
                shape: 'polygon',
                splitNumber: 5,
                axisName: {
                    color: '#4a5568',
                    fontSize: 12
                },
                splitLine: {
                    lineStyle: {
                        color: '#e2e8f0'
                    }
                },
                splitArea: {
                    show: true,
                    areaStyle: {
                        color: ['rgba(49, 130, 206, 0.1)', 'rgba(49, 151, 149, 0.1)']
                    }
                }
            },
            series: [{
                name: 'Skills',
                type: 'radar',
                data: [{
                    value: [90, 85, 88, 82, 80, 75],
                    name: 'Current Level',
                    areaStyle: {
                        color: 'rgba(49, 130, 206, 0.3)'
                    },
                    lineStyle: {
                        color: '#3182ce',
                        width: 2
                    },
                    itemStyle: {
                        color: '#3182ce'
                    }
                }],
                animationDuration: 2000,
                animationEasing: 'cubicOut'
            }]
        };
        
        chart.setOption(option);
        
        // Make chart responsive
        window.addEventListener('resize', function() {
            chart.resize();
        });
    }
}

// Project filtering functionality
function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Filter projects
                projectCards.forEach(card => {
                    const categories = card.getAttribute('data-category');
                    
                    if (filter === 'all' || (categories && categories.includes(filter))) {
                        card.style.display = 'block';
                        anime({
                            targets: card,
                            opacity: [0, 1],
                            translateY: [20, 0],
                            duration: 600,
                            easing: 'easeOutQuart'
                        });
                    } else {
                        anime({
                            targets: card,
                            opacity: [1, 0],
                            translateY: [0, -20],
                            duration: 300,
                            easing: 'easeInQuart',
                            complete: function() {
                                card.style.display = 'none';
                            }
                        });
                    }
                });
            });
        });
    }
}

// Modal functionality
function initModals() {
    window.openModal = function(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            // Animate modal content
            const modalContent = modal.querySelector('.modal-content');
            anime({
                targets: modalContent,
                scale: [0.8, 1],
                opacity: [0, 1],
                duration: 400,
                easing: 'easeOutBack'
            });
        }
    };
    
    window.closeModal = function(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            const modalContent = modal.querySelector('.modal-content');
            
            anime({
                targets: modalContent,
                scale: [1, 0.8],
                opacity: [1, 0],
                duration: 300,
                easing: 'easeInBack',
                complete: function() {
                    modal.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }
            });
        }
    };
    
    // Close modal when clicking outside
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal(modal.id);
            }
        });
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal.active');
            if (activeModal) {
                closeModal(activeModal.id);
            }
        }
    });
}

// Contact form functionality
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const successMessage = document.getElementById('success-message');
    const errorMessage = document.getElementById('error-message');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Basic validation
            if (!data.name || !data.email || !data.subject || !data.message) {
                showMessage('Please fill in all required fields.', 'error');
                return;
            }
            
            if (!isValidEmail(data.email)) {
                showMessage('Please enter a valid email address.', 'error');
                return;
            }
            
            if (!data.privacy) {
                showMessage('Please accept the privacy policy and terms of service.', 'error');
                return;
            }
            
            // Simulate form submission
            const submitBtn = this.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            // Simulate API call delay
            setTimeout(() => {
                showMessage('Thank you for your message! I\'ll get back to you within 24 hours.', 'success');
                this.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }
    
    function showMessage(message, type) {
        if (successMessage && errorMessage) {
            successMessage.style.display = 'none';
            errorMessage.style.display = 'none';
            
            const targetMessage = type === 'success' ? successMessage : errorMessage;
            targetMessage.querySelector('div').textContent = message;
            targetMessage.style.display = 'block';
            
            // Auto-hide after 5 seconds
            setTimeout(() => {
                targetMessage.style.display = 'none';
            }, 5000);
        }
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
}

// Skill progress bars animation
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress-bar');
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.getAttribute('data-width');
                
                anime({
                    targets: bar,
                    width: width + '%',
                    duration: 1500,
                    easing: 'easeOutQuart',
                    delay: 200
                });
            }
        });
    }, { threshold: 0.5 });
    
    skillBars.forEach(bar => observer.observe(bar));
}

// Particle background for hero section
function initParticleBackground() {
    const particleContainer = document.getElementById('particle-container');
    if (particleContainer && typeof p5 !== 'undefined') {
        new p5(function(p) {
            let particles = [];
            let connections = [];
            
            p.setup = function() {
                const canvas = p.createCanvas(particleContainer.offsetWidth, particleContainer.offsetHeight);
                canvas.parent('particle-container');
                
                // Create particles
                for (let i = 0; i < 50; i++) {
                    particles.push({
                        x: p.random(p.width),
                        y: p.random(p.height),
                        vx: p.random(-0.5, 0.5),
                        vy: p.random(-0.5, 0.5),
                        size: p.random(2, 4)
                    });
                }
            };
            
            p.draw = function() {
                p.clear();
                
                // Update and draw particles
                particles.forEach(particle => {
                    particle.x += particle.vx;
                    particle.y += particle.vy;
                    
                    // Wrap around edges
                    if (particle.x < 0) particle.x = p.width;
                    if (particle.x > p.width) particle.x = 0;
                    if (particle.y < 0) particle.y = p.height;
                    if (particle.y > p.height) particle.y = 0;
                    
                    // Draw particle
                    p.fill(255, 255, 255, 100);
                    p.noStroke();
                    p.ellipse(particle.x, particle.y, particle.size);
                });
                
                // Draw connections
                for (let i = 0; i < particles.length; i++) {
                    for (let j = i + 1; j < particles.length; j++) {
                        const dist = p.dist(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                        if (dist < 100) {
                            p.stroke(255, 255, 255, p.map(dist, 0, 100, 50, 0));
                            p.strokeWeight(1);
                            p.line(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                        }
                    }
                }
            };
            
            p.windowResized = function() {
                p.resizeCanvas(particleContainer.offsetWidth, particleContainer.offsetHeight);
            };
        });
    }
}

// Mobile menu functionality
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const nav = document.querySelector('nav');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            // Toggle mobile menu (implement as needed)
            console.log('Mobile menu clicked');
        });
    }
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed nav
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Animated metric counters
function initMetricCounters() {
    const counters = document.querySelectorAll('.metric-number');
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                
                anime({
                    targets: counter,
                    innerHTML: [0, target],
                    duration: 2000,
                    easing: 'easeOutQuart',
                    round: 1,
                    update: function(anim) {
                        counter.innerHTML = Math.round(anim.animatables[0].target.innerHTML);
                    }
                });
                
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Handle window resize
window.addEventListener('resize', debounce(function() {
    // Reinitialize components that need resize handling
    const radarContainer = document.getElementById('skills-radar');
    if (radarContainer && echarts.getInstanceByDom(radarContainer)) {
        echarts.getInstanceByDom(radarContainer).resize();
    }
}, 250));

// Add loading animation
window.addEventListener('load', function() {
    // Hide loading screen if exists
    const loader = document.querySelector('.loader');
    if (loader) {
        anime({
            targets: loader,
            opacity: [1, 0],
            duration: 500,
            complete: function() {
                loader.style.display = 'none';
            }
        });
    }
    
    // Animate page entrance
    anime({
        targets: 'body',
        opacity: [0, 1],
        duration: 500,
        easing: 'easeOutQuart'
    });
});

// Export functions for global access
window.portfolio = {
    openModal,
    closeModal
};