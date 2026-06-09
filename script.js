document.addEventListener("DOMContentLoaded", () => {

    // HERO animácia
    const hero = document.querySelector(".hero-content");
    if (hero) {
        setTimeout(() => {
            hero.style.opacity = "1";
            hero.style.transform = "translateY(0)";
        }, 200);
    }

    // Scroll animácie
    const revealElements = document.querySelectorAll(
        ".content, .tournament, .player, .partner"
    );

    const revealOnScroll = () => {
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight - 80) {
                el.style.opacity = "1";
                el.style.transform = "translateY(0)";
            }
        });
    };

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();
});
