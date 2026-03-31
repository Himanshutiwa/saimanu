document.addEventListener('DOMContentLoaded', () => {
    // Elements Select Karein
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const navbar = document.getElementById('navbar');
    const dropdowns = document.querySelectorAll('.has-dropdown');

    // 1. Toggle Mobile Sidebar
    hamburger.addEventListener('click', (e) => {
        e.stopPropagation(); // Document click event ko rokne ke liye
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        
        // Background scroll lock karein jab menu open ho
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : 'auto';
    });

    // 2. Mobile Accordion (Services & Product Dropdown)
    dropdowns.forEach(drop => {
        const link = drop.querySelector('.nav-link');
        link.addEventListener('click', (e) => {
            if (window.innerWidth <= 992) {
                e.preventDefault(); // Default link redirect rokein
                e.stopPropagation();
                
                // Dusre open menus band karein (Optional)
                dropdowns.forEach(other => {
                    if (other !== drop) other.classList.remove('active-menu');
                });

                // Toggle current dropdown
                drop.classList.toggle('active-menu');
            }
        });
    });

    // 3. Bahar click karne par sab band ho jaye
    document.addEventListener('click', (e) => {
        if (!navbar.contains(e.target)) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            dropdowns.forEach(drop => drop.classList.remove('active-menu'));
            document.body.style.overflow = 'auto';
        }
    });

    // 4. Resize Fix
    window.addEventListener('resize', () => {
        if (window.innerWidth > 992) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // AOS Initialize
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100
        });
    }
});

 const track = document.getElementById('review-track');
        const cards = track.innerHTML;
        track.innerHTML += cards;