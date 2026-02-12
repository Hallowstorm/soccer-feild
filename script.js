 document.addEventListener('DOMContentLoaded', () => {
    const menu = document.querySelector('#mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (menu) {
        menu.addEventListener('click', () => {
            // This toggles the 'active' class on both elements
            menu.classList.toggle('active');
            navLinks.classList.toggle('active');
            console.log("Menu toggled!"); // Check your browser console (F12) for this
        });
    } else {
        console.error("Could not find the #mobile-menu element");
    }
});

console.log("Soccer Pitch Logic Initialized ⚽");
// --- HAMBURGER LOGIC ---
const menu = document.querySelector('#mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (menu && navLinks) {
    menu.addEventListener('click', () => {
        menu.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}