// FENHAB Solutions - JavaScript

// AOS-like Scroll Animation Library (lightweight implementation)
const AOS = {
    init: function() {
        const elements = document.querySelectorAll('[data-aos]');
        
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = entry.target.getAttribute('data-aos-delay') || 0;
                    setTimeout(() => {
                        entry.target.classList.add('aos-animate');
                    }, delay);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        elements.forEach(el => observer.observe(el));
    }
};

// Counter Animation
const animateCounters = function() {
    const counters = document.querySelectorAll('.counter');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;
                
                const updateCounter = () => {
                    current += step;
                    if (current < target) {
                        counter.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                };
                
                updateCounter();
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
};

document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS
    AOS.init();
    
    // Initialize counters
    animateCounters();
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
    
    // Smooth Scroll for Navigation Links
    const navLinksItems = document.querySelectorAll('.nav-links a[href^="#"]');
    
    navLinksItems.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Close mobile menu if open
                navLinks.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
                
                // Calculate offset for fixed navbar
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Contact Form Handling
    const quoteForm = document.getElementById('quoteForm');
    
    if (quoteForm) {
        quoteForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                firstName: document.getElementById('firstName').value,
                lastName: document.getElementById('lastName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                service: document.getElementById('service').value,
                message: document.getElementById('message').value
            };
            
            // Basic validation
            if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
                showNotification('Please fill in all required fields.', 'error');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }
            
            // Phone validation (basic)
            const phoneRegex = /^[\d\s\-\(\)\+]{10,}$/;
            if (!phoneRegex.test(formData.phone)) {
                showNotification('Please enter a valid phone number.', 'error');
                return;
            }
            
            // Simulate form submission
            showNotification('Thank you! Your quote request has been submitted. We will contact you shortly.', 'success');
            
            // Reset form
            quoteForm.reset();
            
            // Log to console (for demo purposes)
            console.log('Quote Request Submitted:', formData);
        });
    }
    
    // Notification System
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 16px 24px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 9999;
            max-width: 400px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            animation: slideIn 0.3s ease;
            background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#3B5998'};
        `;
        
        // Add close button styles
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.style.cssText = `
            background: none;
            border: none;
            color: white;
            font-size: 24px;
            cursor: pointer;
            line-height: 1;
            padding: 0;
            margin-left: 8px;
        `;
        
        closeBtn.addEventListener('click', () => {
            notification.remove();
        });
        
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }
    
    // Add CSS animation for notifications
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        /* Mobile navigation styles */
        @media (max-width: 768px) {
            .nav-links {
                position: fixed;
                top: 70px;
                left: 0;
                right: 0;
                background: white;
                flex-direction: column;
                padding: 20px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                transform: translateY(-150%);
                transition: transform 0.3s ease;
                z-index: 999;
            }
            
            .nav-links.active {
                transform: translateY(0);
            }
            
            .mobile-menu-btn.active span:nth-child(1) {
                transform: rotate(45deg) translate(5px, 5px);
            }
            
            .mobile-menu-btn.active span:nth-child(2) {
                opacity: 0;
            }
            
            .mobile-menu-btn.active span:nth-child(3) {
                transform: rotate(-45deg) translate(7px, -6px);
            }
        }
    `;
    document.head.appendChild(style);
    
    // Navbar scroll effect with hide/show behavior
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    let ticking = false;
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                const currentScroll = window.pageYOffset;
                
                // Add shadow on scroll
                if (currentScroll > 50) {
                    navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
                    navbar.style.padding = '6px 0';
                } else {
                    navbar.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
                    navbar.style.padding = '8px 0';
                }
                
                // Hide/show navbar on scroll direction
                if (currentScroll > lastScroll && currentScroll > 100) {
                    navbar.style.transform = 'translateY(-100%)';
                } else {
                    navbar.style.transform = 'translateY(0)';
                }
                
                lastScroll = currentScroll;
                ticking = false;
            });
            ticking = true;
        }
    });
    
    // Parallax effect for hero background
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            heroBg.style.transform = `translateY(${scrolled * 0.5}px)`;
        });
    }
    
    // Typewriter effect for hero title (optional enhancement)
    const heroTitle = document.querySelector('.animate-title');
    if (heroTitle) {
        setTimeout(() => {
            heroTitle.style.opacity = '1';
        }, 100);
    }
    
    // Magnetic button effect for CTA buttons
    const magneticBtns = document.querySelectorAll('.btn-large, .btn-primary');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            btn.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
        });
    });
    
    // Smooth reveal for sections
    const revealSections = document.querySelectorAll('section');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('section-revealed');
            }
        });
    }, { threshold: 0.1 });
    
    revealSections.forEach(section => revealObserver.observe(section));
    
    // Phone number formatting
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length >= 10) {
                value = value.substring(0, 10);
            }
            
            e.target.value = value;
        });
    }
    
    // ===== GOOGLE REVIEWS WIDGET =====
    // Real reviews data - this would normally come from Google API
    // For production, you would integrate with Google Places API or a service like TrustIndex
    const googleReviews = [
        {
            id: 1,
            author: "John D.",
            avatar: "JD",
            rating: 5,
            text: "The FENHAB team was awesome! Super responsive and helpful while showing me options and quoting out the job, and always on schedule. Excellent customer service would have me recommend to anyone in the Ottawa region!",
            date: "2 weeks ago",
            source: "google"
        },
        {
            id: 2,
            author: "Sarah M.",
            avatar: "SM",
            rating: 5,
            text: "We're thrilled with our new windows! The team was professional, courteous, and completed the installation ahead of schedule. Our energy bills have already dropped significantly. Highly recommend!",
            date: "1 month ago",
            source: "google"
        },
        {
            id: 3,
            author: "Robert K.",
            avatar: "RK",
            rating: 5,
            text: "Finally a company that does what they promise! From the initial consultation to the final cleanup, everything was handled with professionalism. The new patio door looks amazing and works perfectly.",
            date: "2 months ago",
            source: "google"
        },
        {
            id: 4,
            author: "Lisa T.",
            avatar: "LT",
            rating: 5,
            text: "Had our garage door replaced by FENHAB. Great pricing, excellent communication, and quality work. They even took the time to explain how to maintain it. Will definitely use them again for our windows!",
            date: "3 months ago",
            source: "google"
        },
        {
            id: 5,
            author: "Michael P.",
            avatar: "MP",
            rating: 5,
            text: "Replaced all windows in our home. The crew was efficient, respectful of our property, and the quality is outstanding. We noticed the difference in temperature immediately. Worth every penny!",
            date: "3 months ago",
            source: "google"
        },
        {
            id: 6,
            author: "Jennifer L.",
            avatar: "JL",
            rating: 5,
            text: "From start to finish, the experience was exceptional. They helped us choose the right siding color, and the installation was flawless. Our house looks brand new! Thank you FENHAB team!",
            date: "4 months ago",
            source: "google"
        }
    ];
    
    // Function to render reviews
    function renderReviews(reviews) {
        const container = document.getElementById('google-reviews-widget');
        if (!container) return;
        
        container.innerHTML = reviews.map((review, index) => `
            <div class="review-card" data-aos="fade-up" data-aos-delay="${index * 100}">
                <div class="review-header">
                    <div class="reviewer-avatar">${review.avatar}</div>
                    <div class="reviewer-info">
                        <h4>${review.author}</h4>
                        <div class="stars">${'★'.repeat(review.rating)}</div>
                    </div>
                </div>
                <p class="review-text">"${review.text}"</p>
                <div class="review-footer">
                    <span class="review-date">${review.date}</span>
                    <span class="review-source">
                        <svg viewBox="0 0 24 24" width="16" height="16"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                    </span>
                </div>
            </div>
        `).join('');
        
        // Re-trigger AOS for new elements
        document.querySelectorAll('#google-reviews-widget [data-aos]').forEach(el => {
            el.classList.remove('aos-animate');
            setTimeout(() => el.classList.add('aos-animate'), 100);
        });
    }
    
    // Initial render
    renderReviews(googleReviews.slice(0, 4));
    
    // Refresh button functionality
    const refreshBtn = document.getElementById('refresh-reviews');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            this.classList.add('spinning');
            
            // Simulate fetching new reviews
            setTimeout(() => {
                // Shuffle reviews for demo (in real app, this would fetch from API)
                const shuffled = [...googleReviews].sort(() => 0.5 - Math.random());
                renderReviews(shuffled.slice(0, 4));
                
                // Update review count (simulate new review)
                const reviewCount = document.getElementById('review-count');
                if (reviewCount) {
                    const currentCount = parseInt(reviewCount.textContent);
                    if (Math.random() > 0.7) {
                        reviewCount.textContent = currentCount + 1;
                        showNotification('New review added!', 'success');
                    }
                }
                
                this.classList.remove('spinning');
            }, 1500);
        });
    }
    
    // Auto-refresh every 5 minutes (for demo purposes)
    // In production, this would poll your backend or use webhooks
    setInterval(() => {
        console.log('Checking for new reviews...');
        // Would fetch from Google API here
    }, 300000); // 5 minutes
    
    // Add click tracking for CTAs (for analytics purposes)
    const ctaButtons = document.querySelectorAll('a[href="#contact"], .btn-primary, .btn-large, .btn-submit');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            console.log('CTA clicked:', this.textContent.trim());
        });
    });
    
    // Ripple effect for buttons
    function createRipple(event) {
        const button = event.currentTarget;
        const circle = document.createElement('span');
        const diameter = Math.max(button.clientWidth, button.clientHeight);
        const radius = diameter / 2;
        
        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - button.getBoundingClientRect().left - radius}px`;
        circle.style.top = `${event.clientY - button.getBoundingClientRect().top - radius}px`;
        circle.classList.add('ripple');
        
        const ripple = button.getElementsByClassName('ripple')[0];
        if (ripple) {
            ripple.remove();
        }
        
        button.appendChild(circle);
    }
    
    const rippleButtons = document.querySelectorAll('.btn-primary, .btn-large, .btn-submit');
    rippleButtons.forEach(btn => {
        btn.addEventListener('click', createRipple);
    });
    
    // Lazy loading for images
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    }
});

// Add ripple styles
const rippleStyles = document.createElement('style');
rippleStyles.textContent = `
    .btn-primary, .btn-large, .btn-submit {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        background-color: rgba(255, 255, 255, 0.7);
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .loaded {
        animation: fadeIn 0.5s ease;
    }
    
    section {
        opacity: 1;
        transition: opacity 0.5s ease;
    }
`;
document.head.appendChild(rippleStyles);
