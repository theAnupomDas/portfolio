// 1. Shrink Navigation Bar on Scroll
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    // If we scroll down more than 50 pixels, add the 'scrolled' class
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 2. Elegant Fade-In Animation on Scroll
const faders = document.querySelectorAll('.fade-in');

// Options for the Intersection Observer
const appearOptions = {
    threshold: 0.2, // Trigger when 20% of the element is visible
    rootMargin: "0px 0px -50px 0px" // Trigger slightly before it hits the bottom
};

// Create the observer
const appearOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            // Add the class that handles the CSS transition
            entry.target.classList.add('appear');
            // Stop observing once it has faded in
            observer.unobserve(entry.target);
        }
    });
}, appearOptions);

// Tell the observer to watch all elements with the 'fade-in' class
faders.forEach(fader => {
    appearOnScroll.observe(fader);
});