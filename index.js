
    // Mobile navigation toggle
    function toggleMobileNav() {
        const navMenu = document.getElementById('navMenu');
        const navToggle = document.querySelector('.nav-toggle i');
        
        navMenu.classList.toggle('active');
        
        if (navMenu.classList.contains('active')) {
            navToggle.classList.remove('fa-bars');
            navToggle.classList.add('fa-times');
        } else {
            navToggle.classList.remove('fa-times');
            navToggle.classList.add('fa-bars');
        }
    }
    
    function closeMobileNav() {
        const navMenu = document.getElementById('navMenu');
        const navToggle = document.querySelector('.nav-toggle i');
        
        navMenu.classList.remove('active');
        navToggle.classList.remove('fa-times');
        navToggle.classList.add('fa-bars');
    }
    
    document.addEventListener('click', function(event) {
        const navMenu = document.getElementById('navMenu');
        const navToggle = document.querySelector('.nav-toggle');
        const headerContent = document.querySelector('.header-content');
        
        if (!headerContent.contains(event.target) && navMenu.classList.contains('active')) {
            closeMobileNav();
        }
    });
    // Carousel functionality
    let currentSlide = 0;
    const slides = [
        {
            bg: "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')",
            title: "Welcome to Amit Shop",
            subtitle: "Discover Premium Products at Unbeatable Prices"
        },
        {
            bg: "url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')",
            title: "Tech & Gadgets",
            subtitle: "Latest Technology for Modern Living"
        },
        {
            bg: "url('https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80')",
            title: "Fashion & Style",
            subtitle: "Trendy Clothes & Accessories"
        }
    ];
    function changeSlide(index) {
        currentSlide = index;
        const hero = document.querySelector('.hero');
        const title = document.querySelector('.hero h1');
        const subtitle = document.querySelector('.hero p');
        const dots = document.querySelectorAll('.carousel-dot');
        
        hero.style.background = `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), ${slides[index].bg}`;
        hero.style.backgroundSize = 'cover';
        hero.style.backgroundPosition = 'center';
        
        title.textContent = slides[index].title;
        subtitle.textContent = slides[index].subtitle;
        
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        changeSlide(currentSlide);
    }, 5000);
    // Add to cart functionality
    function addToCart(productName) {
        const notification = document.createElement('div');
        notification.innerHTML = `<i class="fas fa-check-circle"></i> ${productName} added to cart!`;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(45deg, #00b894, #00cec9);
            color: white;
            padding: 1rem 2rem;
            border-radius: 50px;
            z-index: 10000;
            font-weight: bold;
            box-shadow: 0 10px 30px rgba(0,184,148,0.3);
            animation: slideInRight 0.5s ease-out, fadeOut 0.5s ease-out 2.5s both;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 3000);
    }
    // Newsletter subscription
    function subscribeNewsletter(event) {
        event.preventDefault();
        const email = event.target.querySelector('input[type="email"]').value;
        
        const notification = document.createElement('div');
        notification.innerHTML = `<i class="fas fa-envelope"></i> Thank you for subscribing!`;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(45deg, #6c5ce7, #a29bfe);
            color: white;
            padding: 1rem 2rem;
            border-radius: 50px;
            z-index: 10000;
            font-weight: bold;
            box-shadow: 0 10px 30px rgba(108,92,231,0.3);
            animation: slideInRight 0.5s ease-out, fadeOut 0.5s ease-out 2.5s both;
        `;
        
        document.body.appendChild(notification);
        
        event.target.reset();
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 3000);
    }
    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    document.querySelectorAll('.product-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
