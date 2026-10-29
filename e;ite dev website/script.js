
/* =========================================================
   ELITE DEV — MAIN JAVASCRIPT
   Hero Slider
   Mobile Navigation
   FAQ Accordion
   Statistics Counter
   Smooth Scrolling
   Contact Form
   Dropdown Handling
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       MOBILE NAVIGATION
       ===================================================== */

    const hamburger = document.getElementById("hamburger");
    const nav = document.querySelector("nav");

    if (hamburger && nav) {

        hamburger.addEventListener("click", () => {

            nav.classList.toggle("active");

            if (nav.classList.contains("active")) {
                hamburger.innerHTML = "✕";
            } else {
                hamburger.innerHTML = "☰";
            }

        });

    }
<script>
document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    menuToggle.addEventListener("click", function () {

        menuToggle.classList.toggle("active");
        navMenu.classList.toggle("active");

    });

    // Close menu when clicking a link
    const navLinks = navMenu.querySelectorAll("a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            menuToggle.classList.remove("active");
            navMenu.classList.remove("active");
        });
    });

});
</script>

    /* =====================================================
       CLOSE MOBILE NAV WHEN LINK IS CLICKED
       ===================================================== */

    const navLinks = document.querySelectorAll("nav a");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            if (window.innerWidth <= 800) {

                nav.classList.remove("active");

                if (hamburger) {
                    hamburger.innerHTML = "☰";
                }

            }

        });

    });
document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("hamburger");
  const menu = document.getElementById("main-menu");

  if (!button || !menu) return;

  button.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");

    button.setAttribute("aria-expanded", String(isOpen));
    button.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
    button.textContent = isOpen ? "×" : "☰";
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-label", "Open navigation menu");
      button.textContent = "☰";
    });
  });
});

    /* =====================================================
       HERO SLIDER
       ===================================================== */

    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");

    let currentSlide = 0;
    let slideInterval;


    function showSlide(index) {

        if (!slides.length) return;

        /* Prevent invalid indexes */

        if (index >= slides.length) {
            index = 0;
        }

        if (index < 0) {
            index = slides.length - 1;
        }

        currentSlide = index;


        /* Remove active state */

        slides.forEach(slide => {
            slide.classList.remove("active");
        });

        dots.forEach(dot => {
            dot.classList.remove("active");
        });


        /* Activate selected slide */

        slides[currentSlide].classList.add("active");


        if (dots[currentSlide]) {
            dots[currentSlide].classList.add("active");
        }

    }


    function nextSlide() {

        showSlide(currentSlide + 1);

    }


    function startSlider() {

        slideInterval = setInterval(() => {

            nextSlide();

        }, 6000);

    }


    function resetSlider() {

        clearInterval(slideInterval);

        startSlider();

    }


    /* Navigation dots */

    dots.forEach((dot, index) => {

        dot.addEventListener("click", () => {

            showSlide(index);

            resetSlider();

        });

    });


    /* Start slider */

    if (slides.length > 1) {

        showSlide(0);

        startSlider();

    }


    /* =====================================================
       HERO TOUCH / SWIPE SUPPORT
       ===================================================== */

    const hero = document.querySelector(".hero");

    let touchStartX = 0;
    let touchEndX = 0;


    if (hero) {

        hero.addEventListener("touchstart", event => {

            touchStartX = event.changedTouches[0].screenX;

        }, {
            passive: true
        });


        hero.addEventListener("touchend", event => {

            touchEndX = event.changedTouches[0].screenX;

            handleSwipe();

        }, {
            passive: true
        });

    }


    function handleSwipe() {

        const swipeDistance = touchStartX - touchEndX;

        /* Swipe left */

        if (swipeDistance > 50) {

            nextSlide();

            resetSlider();

        }

        /* Swipe right */

        if (swipeDistance < -50) {

            showSlide(currentSlide - 1);

            resetSlider();

        }

    }


    /* =====================================================
       PAUSE HERO SLIDER WHEN MOUSE IS OVER IT
       ===================================================== */

    if (hero) {

        hero.addEventListener("mouseenter", () => {

            clearInterval(slideInterval);

        });


        hero.addEventListener("mouseleave", () => {

            startSlider();

        });

    }


    /* =====================================================
       FAQ ACCORDION
       ===================================================== */

    const faqQuestions =
        document.querySelectorAll(".faq-question");


    faqQuestions.forEach(question => {

        question.addEventListener("click", () => {

            const currentItem =
                question.closest(".faq-item");

            const currentAnswer =
                currentItem.querySelector(".faq-answer");

            const currentIcon =
                question.querySelector("span");


            /* Close other FAQ items */

            document.querySelectorAll(".faq-item")
                .forEach(item => {

                    if (item !== currentItem) {

                        const answer =
                            item.querySelector(".faq-answer");

                        const icon =
                            item.querySelector(".faq-question span");


                        answer.style.maxHeight = null;

                        if (icon) {
                            icon.style.transform = "rotate(0deg)";
                            icon.textContent = "+";
                        }

                    }

                });


            /* Toggle current item */

            if (currentAnswer.style.maxHeight) {

                currentAnswer.style.maxHeight = null;

                if (currentIcon) {
                    currentIcon.style.transform =
                        "rotate(0deg)";

                    currentIcon.textContent = "+";
                }

            } else {

                currentAnswer.style.maxHeight =
                    currentAnswer.scrollHeight + "px";

                if (currentIcon) {
                    currentIcon.style.transform =
                        "rotate(45deg)";

                    currentIcon.textContent = "+";
                }

            }

        });

    });


    /* =====================================================
       FAQ INITIAL STATE
       ===================================================== */

    document.querySelectorAll(".faq-answer")
        .forEach(answer => {

            answer.style.maxHeight = null;

        });


    /* =====================================================
       ANIMATED STATISTICS COUNTERS
       ===================================================== */

    const counters =
        document.querySelectorAll(".counter");

    let countersStarted = false;


    function animateCounters() {

        if (countersStarted) return;

        countersStarted = true;


        counters.forEach(counter => {

            const target =
                parseInt(counter.dataset.target);

            let current = 0;

            const duration = 1800;

            const increment =
                target / (duration / 16);


            function updateCounter() {

                current += increment;


                if (current < target) {

                    counter.textContent =
                        Math.floor(current);

                    requestAnimationFrame(updateCounter);

                } else {

                    counter.textContent = target;

                }

            }


            updateCounter();

        });

    }


    /* =====================================================
       START COUNTERS WHEN VISIBLE
       ===================================================== */

    const statsSection =
        document.querySelector(".stats-section");


    if (statsSection) {

        const statsObserver =
            new IntersectionObserver(
                entries => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            animateCounters();

                            statsObserver.unobserve(
                                entry.target
                            );

                        }

                    });

                },
                {
                    threshold: 0.35
                }
            );


        statsObserver.observe(statsSection);

    }


    /* =====================================================
       SMOOTH SCROLLING
       ===================================================== */

    document.querySelectorAll('a[href^="#"]')
        .forEach(anchor => {

            anchor.addEventListener("click", function(event) {

                const targetId =
                    this.getAttribute("href");


                if (
                    !targetId ||
                    targetId === "#"
                ) {
                    return;
                }


                const target =
                    document.querySelector(targetId);


                if (target) {

                    event.preventDefault();


                    const header =
                        document.querySelector("header");

                    const headerHeight =
                        header
                            ? header.offsetHeight
                            : 0;


                    const targetPosition =
                        target.getBoundingClientRect().top +
                        window.pageYOffset -
                        headerHeight;


                    window.scrollTo({

                        top: targetPosition,

                        behavior: "smooth"

                    });

                }

            });

        });


    /* =====================================================
       CONTACT FORM
       ===================================================== */

    const contactForm =
        document.getElementById("contactForm");

    const status =
        document.getElementById("status");


    if (contactForm) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();


            const name =
                document.getElementById("name")?.value.trim();

            const email =
                document.getElementById("email")?.value.trim();

            const subject =
                document.getElementById("subject")?.value.trim();

            const message =
                document.getElementById("message")?.value.trim();


            /* Basic validation */

            if (
                !name ||
                !email ||
                !subject ||
                !message
            ) {

                if (status) {

                    status.textContent =
                        "Please complete all fields.";

                    status.style.color =
                        "#dc2626";

                }

                return;

            }


            /* Email validation */

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


            if (!emailPattern.test(email)) {

                if (status) {

                    status.textContent =
                        "Please enter a valid email address.";

                    status.style.color =
                        "#dc2626";

                }

                return;

            }


            /* Success message */

            if (status) {

                status.textContent =
                    "Thank you. Your message has been received.";

                status.style.color =
                    "#2563eb";

            }


            /* Reset form */

            contactForm.reset();


            /*
               IMPORTANT:

               This only handles the FRONTEND.

               To actually send the message,
               connect this form to your backend/API.
            */

        });

    }


    /* =====================================================
       PROJECT REQUEST FORM
       ===================================================== */

    const projectForm =
        document.querySelector(".project-form");


    if (projectForm) {

        projectForm.addEventListener("submit", event => {

            event.preventDefault();


            const submitButton =
                projectForm.querySelector(".submit-btn");


            if (submitButton) {

                const originalText =
                    submitButton.textContent;


                submitButton.textContent =
                    "Request Submitted ✓";


                submitButton.disabled = true;


                submitButton.style.opacity = "0.8";


                setTimeout(() => {

                    projectForm.reset();

                    submitButton.textContent =
                        originalText;

                    submitButton.disabled = false;

                    submitButton.style.opacity = "1";

                }, 2500);

            }

        });

    }


    /* =====================================================
       HEADER SHADOW ON SCROLL
       ===================================================== */

    const header =
        document.querySelector("header");


    if (header) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 20) {

                header.style.boxShadow =
                    "0 8px 30px rgba(15,52,96,.09)";

            } else {

                header.style.boxShadow =
                    "0 5px 25px rgba(12,48,88,.035)";

            }

        });

    }


    /* =====================================================
       REVEAL ANIMATIONS
       ===================================================== */

    const revealElements =
        document.querySelectorAll(
            ".faq-item, .project-form, .stat-box, .contact-info, .contact-form"
        );


    revealElements.forEach(element => {

        element.style.opacity = "0";

        element.style.transform =
            "translateY(25px)";

        element.style.transition =
            "opacity .7s ease, transform .7s ease";

    });


    const revealObserver =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.style.opacity = "1";

                        entry.target.style.transform =
                            "translateY(0)";

                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });


    /* =====================================================
       DROPDOWN ACCESSIBILITY
       ===================================================== */

    const dropdowns =
        document.querySelectorAll(".dropdown");


    dropdowns.forEach(dropdown => {

        const link =
            dropdown.querySelector(":scope > a");

        const menu =
            dropdown.querySelector(".dropdown-content");


        if (!link || !menu) return;


        link.addEventListener("keydown", event => {

            if (event.key === "Enter" ||
                event.key === " ") {

                event.preventDefault();

                menu.classList.toggle("keyboard-open");

            }

        });

    });


    /* =====================================================
       ESCAPE KEY
       ===================================================== */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            /* Close mobile navigation */

            if (nav) {
                nav.classList.remove("active");
            }

            if (hamburger) {
                hamburger.innerHTML = "☰";
            }


            /* Close FAQ */

            document.querySelectorAll(".faq-answer")
                .forEach(answer => {

                    answer.style.maxHeight = null;

                });

            document.querySelectorAll(
                ".faq-question span"
            ).forEach(icon => {

                icon.style.transform =
                    "rotate(0deg)";

            });

        }

    });


    /* =====================================================
       CURRENT YEAR
       ===================================================== */

    const copyright =
        document.querySelector(".copyright");


    if (copyright) {

        const year =
            new Date().getFullYear();

        copyright.innerHTML =
            `© ${year} Elite Dev. All Rights Reserved.`;

    }


    /* =====================================================
       PAGE LOADED
       ===================================================== */

    document.body.classList.add("page-loaded");

});
```
