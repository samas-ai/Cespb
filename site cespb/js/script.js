window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + targetId) {
                    link.classList.add('active');
                }
            });
            
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
        
        const navbarCollapse = document.querySelector('.navbar-collapse');
        const navbarToggler = document.querySelector('.navbar-toggler');
        
        if (navbarCollapse.classList.contains('show')) {
            navbarToggler.click();
        }
    });
});

window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    const scrollPosition = window.scrollY + 300; 

    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {

        current = 'contato';
    } else {
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
    }
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
    
    if (window.scrollY < 100) {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#home' || link.textContent.trim() === 'Home') {
                link.classList.add('active');
            }
        });
    }
});

document.addEventListener('DOMContentLoaded', function() {
    const coursesCarousel = document.getElementById('coursesCarousel');
    
    if (coursesCarousel) {
        coursesCarousel.addEventListener('mouseenter', function() {
            const carousel = bootstrap.Carousel.getInstance(coursesCarousel);
            if (carousel) {
                carousel.pause();
            }
        });
        
        coursesCarousel.addEventListener('mouseleave', function() {
            const carousel = bootstrap.Carousel.getInstance(coursesCarousel);
            if (carousel) {
                carousel.cycle();
            }
        });
        
        const carousel = new bootstrap.Carousel(coursesCarousel, {
            interval: 5000,
            wrap: true,
            pause: 'hover'
        });
    }
});
