document.addEventListener("DOMContentLoaded", () => {
    const loader = document.querySelector("#loader");
    const loaderNumber = document.querySelector("#loaderNumber");

    // LOADER
    let progress = 0;

    const loadingInterval = setInterval(() => {
        progress += Math.floor(Math.random() * 8) + 3;

        if (progress >= 100) {
            progress = 100;
            clearInterval(loadingInterval);
        }

        if (loaderNumber) {
            loaderNumber.textContent = String(progress).padStart(2, "0");
        }
    }, 70);

    window.addEventListener("load", () => {
        setTimeout(() => {
            if (loaderNumber) {
                loaderNumber.textContent = "100";
            }

            setTimeout(() => {
                loader?.classList.add("hide");
                document.body.classList.add("page-loaded");
            }, 350);
        }, 400);
    });

    // ПОЯВА ЕЛЕМЕНТІВ ПІД ЧАС ПРОКРУЧУВАННЯ
    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach((element, index) => {
        element.style.transitionDelay = `${(index % 4) * 100}ms`;
        revealObserver.observe(element);
    });

    // ПОЕТАПНА ПОЯВА КАРТОК
    const cardGroups = [
        ".source-card",
        ".protection-item",
        ".ultrasound-item"
    ];

    cardGroups.forEach((selector) => {
        const cards = document.querySelectorAll(selector);

        cards.forEach((card, index) => {
            card.style.transitionDelay = `${index * 120}ms`;
            card.classList.add("reveal");

            revealObserver.observe(card);
        });
    });

    // АНІМАЦІЯ КОЛИВАНЬ
    const waveVisual = document.querySelector("#waveVisual");
    const waveButton = document.querySelector("#waveButton");

    if (waveVisual && waveButton) {
        waveButton.addEventListener("click", () => {
            const isActive = waveVisual.classList.toggle("wave-active");

            waveButton.textContent = isActive
                ? "ЗУПИНИТИ КОЛИВАННЯ"
                : "ЗАПУСТИТИ КОЛИВАННЯ";

            waveButton.setAttribute("aria-pressed", String(isActive));
        });
    }

    // ПАРАЛАКС ФОНОВИХ ЗОБРАЖЕНЬ
    const parallaxElements = document.querySelectorAll(
        ".hero-bg, .noise-bg, .impact-bg, .animals-bg, .infra-bg, .final-bg"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!reducedMotion && parallaxElements.length > 0) {
        let ticking = false;

        function updateParallax() {
            const scrollPosition = window.scrollY;

            parallaxElements.forEach((element) => {
                const section = element.closest("section");

                if (!section) return;

                const rect = section.getBoundingClientRect();
                const sectionCenter = rect.top + rect.height / 2;
                const screenCenter = window.innerHeight / 2;

                const distance = sectionCenter - screenCenter;
                const movement = distance * -0.08;

                element.style.transform =
                    `translate3d(0, ${movement}px, 0) scale(1.08)`;
            });

            ticking = false;
        }

        window.addEventListener(
            "scroll",
            () => {
                if (!ticking) {
                    window.requestAnimationFrame(updateParallax);
                    ticking = true;
                }
            },
            { passive: true }
        );

        updateParallax();
    }

    // СВІТЛОВА ПЛЯМА ЗА КУРСОРОМ
    const cursorGlow = document.querySelector(".cursor-glow");

    if (
        cursorGlow &&
        window.matchMedia("(pointer: fine)").matches &&
        !reducedMotion
    ) {
        let mouseX = 0;
        let mouseY = 0;
        let currentX = 0;
        let currentY = 0;

        document.addEventListener("mousemove", (event) => {
            mouseX = event.clientX;
            mouseY = event.clientY;
            cursorGlow.style.opacity = "1";
        });

        document.addEventListener("mouseleave", () => {
            cursorGlow.style.opacity = "0";
        });

        function animateCursor() {
            currentX += (mouseX - currentX) * 0.12;
            currentY += (mouseY - currentY) * 0.12;

            cursorGlow.style.left = `${currentX}px`;
            cursorGlow.style.top = `${currentY}px`;

            requestAnimationFrame(animateCursor);
        }

        animateCursor();
    }

    // ПЛАВНЕ ПРОКРУЧУВАННЯ
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: reducedMotion ? "auto" : "smooth",
                    block: "start"
                });
            }
        });
    });

    // ЕФЕКТ ЗБІЛЬШЕННЯ ФОТОГРАФІЙ
    const imageContainers = document.querySelectorAll(
        ".intro-photo, .vibration-image, .human-image, .ultrasound-image"
    );

    imageContainers.forEach((container) => {
        const image = container.querySelector("img");

        if (!image) return;

        container.addEventListener("mouseenter", () => {
            image.style.transform = "scale(1.06)";
        });

        container.addEventListener("mouseleave", () => {
            image.style.transform = "scale(1)";
        });
    });

    // АНІМАЦІЯ ПОКАЗНИКІВ ПРИ ПРОКРУЧУВАННІ
    const parameters = document.querySelectorAll(".physics-parameters");

    const parameterObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("parameters-visible");
                    parameterObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.3
        }
    );

    parameters.forEach((parameter) => {
        parameterObserver.observe(parameter);
    });

    // ПОЯВА ФІНАЛЬНОГО БЛОКУ
    const finalSection = document.querySelector(".final-section");

    if (finalSection) {
        const finalObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        finalSection.classList.add("final-visible");
                    }
                });
            },
            {
                threshold: 0.2
            }
        );

        finalObserver.observe(finalSection);
    }

    // РОКИ У ФУТЕРІ
    const yearElements = document.querySelectorAll("[data-year]");

    yearElements.forEach((element) => {
        element.textContent = new Date().getFullYear();
    });

});