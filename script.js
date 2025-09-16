// ===== Smooth Scroll for Navigation =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// ===== Sticky Header Effect =====
const header = document.querySelector("header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// ===== Animate Stats Section on Scroll =====
const stats = document.querySelectorAll(".stat-number");
let statsAnimated = false;

function animateStats() {
  if (!statsAnimated && window.scrollY + window.innerHeight > document.querySelector("#about").offsetTop) {
    stats.forEach(stat => {
      let target = +stat.dataset.target;
      let count = 0;
      let increment = target / 100;

      let interval = setInterval(() => {
        count += increment;
        if (count >= target) {
          stat.textContent = target;
          clearInterval(interval);
        } else {
          stat.textContent = Math.floor(count);
        }
      }, 30);
    });
    statsAnimated = true;
  }
}
window.addEventListener("scroll", animateStats);

// ===== Simple Form Validation =====
const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.querySelector("input[placeholder='Your Name']").value.trim();
  const email = form.querySelector("input[placeholder='Your Email']").value.trim();
  const message = form.querySelector("textarea").value.trim();

  if (!name || !email || !message) {
    alert("Please fill in all fields before submitting.");
  } else {
    alert("Thank you for reaching out! This is just a demo – no backend connected yet.");
    form.reset();
  }
});

// ===== Glow Hover Effect for Social Links =====
const socials = document.querySelectorAll(".social-link");
socials.forEach(link => {
  link.addEventListener("mouseover", () => {
    link.style.transform = "scale(1.2)";
    link.style.textShadow = "0 0 10px #fff, 0 0 20px #ff4081";
  });
  link.addEventListener("mouseout", () => {
    link.style.transform = "scale(1)";
    link.style.textShadow = "none";
  });
});