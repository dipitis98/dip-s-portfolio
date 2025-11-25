const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-items-container");

    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    document.querySelectorAll(".nav-items-links").forEach(link => {
        link.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
        });
    });

let lastScroll = 0;
const nav = document.querySelector('.navBar');

window.addEventListener('scroll', () => {
    let currentScroll = window.pageYOffset;

    if (currentScroll > lastScroll) {
        nav.classList.add('hide');
    } else {
        nav.classList.remove('hide');
    }

    lastScroll = currentScroll;
})

const backBtn = document.getElementById("backToTopBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
        backBtn.classList.add("show");
        backBtn.classList.remove("hide");
    } else {
        backBtn.classList.add("hide");
        backBtn.classList.remove("show");
    }
});

backBtn.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
