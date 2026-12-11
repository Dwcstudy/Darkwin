"use strict";

(() => {
  const storageKey = "darkwin.doctor.studyAffinity";
  const affinity = JSON.parse(localStorage.getItem(storageKey) || '{"Physics":12,"Chemistry":10,"Biology":24}');
  const options = [...document.querySelectorAll(".adaptive-option")];

  function saveAffinity() {
    localStorage.setItem(storageKey, JSON.stringify(affinity));
  }

  function updateRecommendation() {
    const recommended = Object.entries(affinity).sort((left, right) => right[1] - left[1])[0]?.[0] || "Biology";
    const recommendation = document.getElementById("adaptiveRecommendation");
    if (recommendation) recommendation.textContent = `Recommended: ${recommended}`;

    options.forEach((option) => {
      option.classList.toggle("active", option.dataset.subject === recommended);
    });

    const values = ["Physics", "Chemistry", "Biology"].map((name) => Math.max(8, Number(affinity[name] || 0)));
    const maximum = Math.max(...values);
    values.forEach((value, index) => {
      const bar = document.getElementById(`adaptiveBar${index + 1}`);
      if (bar) bar.style.width = `${Math.round((value / maximum) * 100)}%`;
    });
  }

  options.forEach((option) => {
    option.addEventListener("click", () => {
      const subject = option.dataset.subject;
      affinity[subject] = Number(affinity[subject] || 0) + 8;
      saveAffinity();
      updateRecommendation();
      window.setTimeout(() => {
        window.location.href = option.dataset.target;
      }, 260);
    });
  });

  document.querySelectorAll(".subject-card").forEach((card) => {
    card.addEventListener("click", () => {
      const href = card.getAttribute("href") || "";
      const subject = href.includes("physics") ? "Physics" : href.includes("chemistry") ? "Chemistry" : "Biology";
      affinity[subject] = Number(affinity[subject] || 0) + 5;
      saveAffinity();
      updateRecommendation();
    });
  });

  let scrollScore = 0;
  let lastDepth = 0;
  window.addEventListener("scroll", () => {
    const maximum = document.documentElement.scrollHeight - window.innerHeight;
    const depth = maximum > 0 ? window.scrollY / maximum : 0;
    if (depth > lastDepth) {
      scrollScore += 0.08;
      lastDepth = depth;
    }
  }, { passive: true });

  window.setInterval(() => {
    if (scrollScore > 1) {
      const subject = affinity.Biology >= affinity.Physics && affinity.Biology >= affinity.Chemistry ? "Biology" : "Physics";
      affinity[subject] = Number(affinity[subject] || 0) + 1;
      scrollScore = 0;
      saveAffinity();
      updateRecommendation();
    }
  }, 4000);

  const navLinks = [...document.querySelectorAll(".nav-links a[href^=\"#\"]")];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    }, { threshold: 0.35 });
    sections.forEach((section) => observer.observe(section));
  }

  updateRecommendation();
})();
