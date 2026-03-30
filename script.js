document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Smooth Scroll for Buttons
    document.querySelectorAll('.nav button, .btn-primary').forEach(button => {
        button.addEventListener('click', (e) => {
            const href = button.getAttribute('onclick')?.match(/'#(.*?)'/)?.[1];
            if (href) {
                e.preventDefault();
                const target = document.getElementById(href);
                if (target) {
                    window.scrollTo({
                        top: target.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // 2. Intersection Observer (Reveal Effect)
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("reveal-visible");
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll(".reveal-hidden").forEach(el => revealObserver.observe(el));

    // Feedback Formulir Sentuf Arc
const form = document.querySelector('form');
if (form) {
    form.addEventListener('submit', () => {
        const btn = form.querySelector('.btn-submit');
        btn.innerText = "Sending..."; 
        // Jangan tambahkan e.preventDefault() agar data terkirim ke Formspree
    });
}
});