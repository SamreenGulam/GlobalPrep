// 1. Navbar scroll effect
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// 2. Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});

// 3. Hero section reveal
ScrollReveal().reveal('.Hero-Content', {
  delay: 200,
  distance: '50px',
  origin: 'top',
  duration: 1000,
  reset: true
});

ScrollReveal().reveal('.option-buttons', {
  delay: 400,
  distance: '40px',
  origin: 'bottom',
  duration: 1000,
  reset: true
});

// 4. Programs card animation
ScrollReveal().reveal('.ProgramCard', {
  interval: 200,
  distance: '60px',
  origin: 'bottom',
  duration: 800,
  reset: true
});
ScrollReveal().reveal('.about' ,{
    interval: 200,
  distance: '60px',
  origin: 'bottom',
  duration: 800,
  reset: true
});
ScrollReveal().reveal('.features' ,{
    interval: 200,
  distance: '60px',
  origin: 'bottom',
  duration: 800,
  reset: true
});