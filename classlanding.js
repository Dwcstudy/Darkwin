"use strict";

(() => {
  const number = document.body.dataset.class;
  const title = `Class ${number}th`;
  const subjectMap = {
    "6": ["Mathematics","Science","English","Social Science"],
    "7": ["Mathematics","Science","English","Social Science"],
    "8": ["Mathematics","Science","English","Social Science"],
    "9": ["Mathematics","Science","English","Social Science"],
    "10": ["Mathematics","Science","English","Social Science"],
    "11": ["Physics","Chemistry","Mathematics","Biology"],
    "12": ["Physics","Chemistry","Mathematics","Biology"]
  };
  const descriptions = {
    Mathematics:"Numbers, geometry, algebra and problem-solving with clear chapter pathways.",
    Science:"Explore matter, life, physics, chemistry and real-world scientific thinking.",
    Physics:"Build concepts in motion, forces, energy, waves and modern principles.",
    Chemistry:"Understand atoms, reactions, bonding, equations and practical chemistry.",
    Biology:"Study cells, physiology, genetics, ecology and medical preparation concepts.",
    English:"Improve reading, grammar, writing, vocabulary and literature understanding.",
    "Social Science":"Connect history, geography, civics, economy and society."
  };
  const icons = {
    Mathematics:"∑",Science:"⚗",Physics:"⚛",Chemistry:"🧪",Biology:"🌿",
    English:"Aa","Social Science":"◎"
  };

  document.title = `${title} | DarkWin`;
  document.getElementById("classHeading").innerHTML = `${title} <span>Learning pathway</span>`;
  document.getElementById("classBrandTitle").textContent = title;
  document.getElementById("classHeroNumber").textContent = number;

  const grid = document.getElementById("classSubjectGrid");
  grid.innerHTML = subjectMap[number].map((subject, index) => {
    const featured = subject === "Science" || subject === "Biology";
    return `
      <a class="subject-card${featured ? " featured" : ""}" href="classnotes.html?class=${number}&subject=${encodeURIComponent(subject)}">
        <div class="subject-card-top">
          <span class="subject-icon" aria-hidden="true">${icons[subject]}</span>
          <span class="subject-index">${String(index + 1).padStart(2,"0")} / ${subject.toUpperCase()}</span>
        </div>
        <h3>${subject}</h3>
        <p>${descriptions[subject]}</p>
        <span class="subject-link">Open ${subject} <i aria-hidden="true">→</i></span>
      </a>`;
  }).join("");

  document.querySelectorAll("[data-theme]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-theme]").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      document.body.classList.toggle("light-theme", button.dataset.theme === "light");
    });
  });

  let scrollDepth = 0;
  window.addEventListener("scroll", () => {
    const maximum = document.documentElement.scrollHeight - window.innerHeight;
    if (maximum > 0) scrollDepth = Math.max(scrollDepth, window.scrollY / maximum);
  }, { passive: true });
  document.querySelectorAll(".subject-card").forEach((card) => {
    card.addEventListener("click", () => {
      localStorage.setItem(`darkwin.class${number}.lastSubject`, card.querySelector("h3").textContent);
    });
  });
  window.setInterval(() => {
    if (scrollDepth > .35) localStorage.setItem(`darkwin.class${number}.activity`, "engaged");
  }, 3000);
})();
