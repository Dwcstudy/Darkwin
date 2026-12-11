"use strict";

(() => {
  const firebaseConfig = {
    databaseURL: "https://dwcstudy-ad27f-default-rtdb.firebaseio.com",
    apiKey: "AIzaSyDW8XJ6aOGDQ3uTkPtG7RlDhZIB6h0iNOQ"
  };
  const baseUrl = firebaseConfig.databaseURL;
  const identityUrl = "https://identitytoolkit.googleapis.com/v1/accounts";
  const authSessionKey = "darkwin.firebase.auth.session";
  const uidKey = "darkwin.visitor.uid";
  const seenKey = "darkwin.feedback.prompt.seen";
  const visitKey = "darkwin.last.visitor.record";
  const submittedKey = "darkwin.feedback.submitted";
  const subscribedKey = "darkwin.subscribed";

  const style = document.createElement("style");
  style.textContent = `
    .feedback-section{overflow:hidden}
    .feedback-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-bottom:18px}
    .feedback-stat{position:relative;display:grid;grid-template-columns:46px 1fr;grid-template-rows:auto auto;align-items:center;column-gap:13px;min-height:108px;padding:18px;border:1px solid rgba(212,175,55,.18);border-radius:18px;background:linear-gradient(145deg,rgba(20,20,20,.94),rgba(10,10,10,.94));box-shadow:0 16px 42px rgba(0,0,0,.22)}
    .feedback-stat-icon{grid-row:1/3;display:grid;width:46px;height:46px;place-items:center;border:1px solid rgba(212,175,55,.24);border-radius:14px;background:rgba(212,175,55,.09);font-size:19px;box-shadow:0 0 20px rgba(212,175,55,.08)}
    .feedback-stat strong{color:var(--gold-light,#f5d78e);font:600 28px Georgia,"Times New Roman",serif;line-height:1}
    .feedback-stat small{margin-top:5px;color:var(--muted,#aaa69c);font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase}
    .feedback-toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:20px 0}
    .feedback-main-action,.subscribe-button{min-height:44px;border:1px solid rgba(212,175,55,.42);border-radius:999px;font-size:10px;font-weight:850;letter-spacing:.07em;cursor:pointer}
    .feedback-main-action{padding:0 18px;color:#171107;background:linear-gradient(105deg,#a8822c,#f5d78e 48%,#c39a38);box-shadow:0 8px 24px rgba(164,123,31,.18)}
    .subscribe-button{display:inline-flex;align-items:center;gap:8px;padding:0 12px 0 15px;color:var(--text,#f4f0e5);background:rgba(16,16,16,.9)}
    .subscribe-button strong{display:grid;min-width:25px;height:25px;place-items:center;border-radius:999px;color:#171107;background:linear-gradient(135deg,#f5d78e,#d4af37);font-size:9px}
    .subscribe-button[aria-pressed="true"]{border-color:#f5d78e;box-shadow:0 0 18px rgba(212,175,55,.16)}
    .feedback-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
    .feedback-card{padding:17px;border:1px solid rgba(212,175,55,.16);border-radius:16px;background:linear-gradient(145deg,rgba(20,20,20,.92),rgba(10,10,10,.94));box-shadow:0 12px 32px rgba(0,0,0,.16)}
    .feedback-card-head{display:flex;align-items:center;justify-content:space-between;gap:10px}
    .feedback-user{display:flex;align-items:center;gap:9px;font-size:11px;font-weight:800}
    .feedback-avatar{display:grid;width:34px;height:34px;place-items:center;border:1px solid rgba(212,175,55,.24);border-radius:50%;color:#171107;background:linear-gradient(135deg,#f5d78e,#d4af37);font-family:Georgia,serif}
    .feedback-rating{color:#d4af37;font-size:11px;letter-spacing:2px}
    .feedback-card p{margin:10px 0 12px;color:var(--muted,#aaa69c);font-size:11px;line-height:1.65}
    .feedback-like{min-height:34px;padding:0 10px;border:1px solid rgba(212,175,55,.18);border-radius:999px;color:var(--text,#f4f0e5);background:rgba(212,175,55,.05);font-size:10px;font-weight:800;cursor:pointer}
    .feedback-like.liked{color:#ffdf8a;border-color:rgba(255,223,138,.48);box-shadow:0 0 14px rgba(212,175,55,.12)}
    .feedback-empty{grid-column:1/-1;display:flex;align-items:center;justify-content:center;gap:8px;min-height:95px;border:1px dashed rgba(212,175,55,.2);border-radius:16px;color:var(--muted,#aaa69c)}
    .feedback-empty p{margin:0;font-size:12px}
    .feedback-modal-backdrop{position:fixed;z-index:500;inset:0;display:grid;place-items:center;padding:18px;background:rgba(0,0,0,.68);opacity:0;visibility:hidden;pointer-events:none;transition:opacity .28s ease,visibility .28s ease;backdrop-filter:blur(10px)}
    .feedback-modal-backdrop.open{opacity:1;visibility:visible;pointer-events:auto}
    .feedback-modal{position:relative;width:min(470px,100%);overflow:hidden;border:1px solid rgba(245,215,142,.38);border-radius:24px;color:#f4f0e5;background:linear-gradient(145deg,rgba(20,20,20,.98),rgba(8,8,8,.98));box-shadow:0 28px 80px rgba(0,0,0,.55),0 0 42px rgba(212,175,55,.12);transform:translateY(20px) scale(.98);transition:transform .35s cubic-bezier(.2,.75,.25,1)}
    .feedback-modal-backdrop.open .feedback-modal{transform:translateY(0) scale(1)}
    .feedback-modal::before{position:absolute;top:0;left:-30%;width:160%;height:2px;content:"";background:linear-gradient(90deg,transparent,#fff0a6,#d4af37,transparent);box-shadow:0 0 16px rgba(212,175,55,.8);animation:feedback-line 3.8s ease-in-out infinite}
    .feedback-modal-header{display:flex;align-items:flex-start;justify-content:space-between;gap:15px;padding:24px 24px 12px}
    .feedback-modal-header span{color:#f5d78e;font-size:9px;font-weight:850;letter-spacing:.16em;text-transform:uppercase}
    .feedback-modal-header h2{margin:7px 0 0;font:600 29px Georgia,"Times New Roman",serif}
    .feedback-modal-close{display:grid;width:38px;height:38px;flex:0 0 38px;place-items:center;border:1px solid rgba(212,175,55,.24);border-radius:50%;color:#f5d78e;background:rgba(212,175,55,.05);cursor:pointer}
    .feedback-modal-form{display:grid;gap:12px;padding:12px 24px 24px}
    .feedback-modal-form label{display:grid;gap:6px;color:#bfb59a;font-size:9px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
    .feedback-modal-form input,.feedback-modal-form textarea{width:100%;border:1px solid rgba(212,175,55,.22);border-radius:12px;outline:none;color:#f4f0e5;background:rgba(255,255,255,.035);font:400 13px/1.5 Inter,system-ui,sans-serif}
    .feedback-modal-form input{height:44px;padding:0 12px}
    .feedback-modal-form textarea{min-height:100px;resize:vertical;padding:11px 12px}
    .feedback-modal-form input:focus,.feedback-modal-form textarea:focus{border-color:#d4af37;box-shadow:0 0 0 3px rgba(212,175,55,.08)}
    .feedback-rating-input{display:flex;gap:5px}
    .feedback-rating-input button{width:38px;height:38px;border:1px solid rgba(212,175,55,.18);border-radius:10px;color:#7f785f;background:rgba(255,255,255,.03);font-size:18px;cursor:pointer}
    .feedback-rating-input button.active{color:#171107;background:linear-gradient(135deg,#f5d78e,#d4af37);box-shadow:0 0 14px rgba(212,175,55,.16)}
    .feedback-submit{min-height:46px;border:1px solid rgba(255,224,133,.72);border-radius:999px;color:#171107;background:linear-gradient(105deg,#a8822c,#f5d78e 48%,#c39a38);font-size:10px;font-weight:900;letter-spacing:.08em;cursor:pointer}
    .feedback-submit[disabled]{cursor:wait;opacity:.72}
    @keyframes feedback-line{0%,100%{transform:translateX(-18%)}50%{transform:translateX(18%)}}
    body.light-theme .feedback-stat,body.light-theme .feedback-card{border-color:rgba(132,98,20,.2);background:linear-gradient(145deg,rgba(255,255,255,.98),rgba(247,244,235,.98));box-shadow:0 14px 38px rgba(58,48,25,.09)}
    body.light-theme .subscribe-button{color:#302917;background:#fff}
    body.light-theme .feedback-card p{color:#625d52}
    body.light-theme .feedback-modal-backdrop{background:rgba(76,61,29,.28)}
    @media(max-width:620px){.feedback-stats{grid-template-columns:1fr}.feedback-list{grid-template-columns:1fr}.feedback-toolbar{align-items:stretch;flex-direction:column}.feedback-main-action,.subscribe-button{justify-content:center;width:100%}.feedback-modal-header{padding:20px 18px 10px}.feedback-modal-form{padding:10px 18px 18px}}
  `;
  document.head.appendChild(style);

  const createId = () => {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return `dw_${Date.now()}_${Math.random().toString(36).slice(2)}`;
  };
  let visitorUid = localStorage.getItem(uidKey) || createId();
  localStorage.setItem(uidKey, visitorUid);
  let firebaseAuth = null;

  async function acquireFirebaseSession() {
    const cached = JSON.parse(localStorage.getItem(authSessionKey) || "null");
    if (cached && Number(cached.expiresAt) > Date.now() + 60000) {
      firebaseAuth = cached;
      visitorUid = cached.localId;
      localStorage.setItem(uidKey, visitorUid);
      return cached;
    }

    const response = await fetch(`${identityUrl}:signUp?key=${encodeURIComponent(firebaseConfig.apiKey)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ returnSecureToken: true })
    });
    if (!response.ok) {
      console.warn("Firebase Anonymous Authentication is disabled or unavailable; using public database fallback.");
      return null;
    }
    const session = await response.json();
    firebaseAuth = {
      idToken: session.idToken,
      refreshToken: session.refreshToken,
      localId: session.localId,
      expiresAt: Date.now() + (Number(session.expiresIn) * 1000)
    };
    localStorage.setItem(authSessionKey, JSON.stringify(firebaseAuth));
    visitorUid = firebaseAuth.localId;
    localStorage.setItem(uidKey, visitorUid);
    return firebaseAuth;
  }

  async function firebaseRequest(path, options = {}) {
    const method = String(options.method || "GET").toUpperCase();
    const publicUrl = `${baseUrl}/${path}.json`;
    let url = publicUrl;
    let session = null;
    if (method !== "GET" && method !== "HEAD") {
      session = await acquireFirebaseSession();
      if (session) url += `?auth=${encodeURIComponent(session.idToken)}`;
    }
    let response = await fetch(url, {
      ...options,
      cache: "no-store",
      headers: { "Content-Type": "application/json", ...(options.headers || {}) }
    });
    if (session && (response.status === 401 || response.status === 403)) {
      localStorage.removeItem(authSessionKey);
      firebaseAuth = null;
      response = await fetch(publicUrl, {
        ...options,
        cache: "no-store",
        headers: { "Content-Type": "application/json", ...(options.headers || {}) }
      });
    }
    if (!response.ok) throw new Error(`Firebase request failed: ${response.status}`);
    return response.json();
  }

  async function recordVisit() {
    const lastRecord = Number(localStorage.getItem(visitKey) || 0);
    const now = Date.now();
    if (now - lastRecord < 24 * 60 * 60 * 1000) return;
    localStorage.setItem(visitKey, String(now));
    await firebaseRequest(`analytics/visitors/${encodeURIComponent(visitorUid)}`, {
      method: "PUT",
      body: JSON.stringify({ firstSeen: now, lastSeen: now, page: location.pathname })
    });
    await firebaseRequest("analytics/visits", {
      method: "POST",
      body: JSON.stringify({ uid: visitorUid, page: location.pathname, time: now })
    });
  }

  async function loadCommunityStats() {
    const data = await firebaseRequest("analytics");
    const feedback = await firebaseRequest("feedback") || {};
    const subscribers = await firebaseRequest("subscribers") || {};
    const visitorCount = data && data.visitors ? Object.keys(data.visitors).length : 0;
    const feedbackEntries = Object.entries(feedback);
    let likeCount = 0;
    feedbackEntries.forEach(([, item]) => {
      likeCount += item.likes ? Object.keys(item.likes).length : 0;
    });
    setText("darkwinVisitorCount", visitorCount);
    setText("darkwinFeedbackCount", feedbackEntries.length);
    setText("darkwinLikeCount", likeCount);
    setText("subscriberCount", Object.keys(subscribers).length);
    return { feedback, subscribers };
  }

  function setText(id, value) {
    const element = document.getElementById(id);
    if (element) element.textContent = String(value);
  }

  function escapeText(value) {
    const span = document.createElement("span");
    span.textContent = String(value || "");
    return span.textContent;
  }

  async function renderFeedback() {
    const list = document.getElementById("feedbackList");
    if (!list) return;
    try {
      const feedback = await firebaseRequest("feedback") || {};
      const entries = Object.entries(feedback)
        .sort((left, right) => (right[1].createdAt || 0) - (left[1].createdAt || 0))
        .slice(0, 8);
      if (!entries.length) return;
      list.innerHTML = entries.map(([id, item]) => {
        const name = escapeText(item.name || "Student");
        const message = escapeText(item.message || "");
        const rating = Math.max(1, Math.min(5, Number(item.rating) || 5));
        const likes = item.likes ? Object.keys(item.likes).length : 0;
        const liked = item.likes && Object.hasOwn(item.likes, visitorUid);
        return `
          <article class="feedback-card" data-feedback-id="${escapeText(id)}">
            <div class="feedback-card-head">
              <div class="feedback-user"><span class="feedback-avatar">${escapeText(name.slice(0,1).toUpperCase())}</span><span>${name}</span></div>
              <span class="feedback-rating" aria-label="${rating} out of 5">${"★".repeat(rating)}${"☆".repeat(5-rating)}</span>
            </div>
            <p>${message}</p>
            <button type="button" class="feedback-like${liked ? " liked" : ""}" data-feedback-like="${escapeText(id)}">❤️ <strong>${likes}</strong></button>
          </article>`;
      }).join("");
    } catch (error) {
      console.error("Feedback load failed:", error);
    }
  }

  function createModal() {
    const backdrop = document.createElement("div");
    backdrop.className = "feedback-modal-backdrop";
    backdrop.id = "feedbackModal";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "feedbackModalTitle");
    backdrop.innerHTML = `
      <div class="feedback-modal">
        <div class="feedback-modal-header">
          <div><span>Student experience</span><h2 id="feedbackModalTitle">Share your feedback</h2></div>
          <button type="button" class="feedback-modal-close" aria-label="Close feedback form">✕</button>
        </div>
        <form class="feedback-modal-form" id="feedbackForm">
          <input type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px" />
          <label>Student name<input id="feedbackName" name="name" maxlength="40" autocomplete="name" placeholder="Enter your name" required></label>
          <label>Rating<div class="feedback-rating-input" id="feedbackRating" aria-label="Rating">
            ${[1,2,3,4,5].map((rating) => `<button type="button" data-rating="${rating}" aria-label="${rating} star">★</button>`).join("")}
          </div></label>
          <label>Your feedback<textarea id="feedbackMessage" name="message" maxlength="280" placeholder="What helped you? What can improve?" required></textarea></label>
          <button type="submit" class="feedback-submit">Submit feedback ✦</button>
        </form>
      </div>`;
    document.body.appendChild(backdrop);
    let rating = 5;
    const close = () => {
      backdrop.classList.remove("open");
      document.body.style.overflow = "";
    };
    const open = () => {
      localStorage.setItem(seenKey, "true");
      backdrop.classList.add("open");
      document.body.style.overflow = "hidden";
      window.setTimeout(() => document.getElementById("feedbackName")?.focus(), 300);
    };
    backdrop.querySelector(".feedback-modal-close").addEventListener("click", close);
    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) close();
    });
    backdrop.querySelectorAll("[data-rating]").forEach((button) => {
      button.addEventListener("click", () => {
        rating = Number(button.dataset.rating);
        backdrop.querySelectorAll("[data-rating]").forEach((item) => item.classList.toggle("active", Number(item.dataset.rating) <= rating));
      });
    });
    backdrop.querySelectorAll("[data-rating]").forEach((button) => {
      if (Number(button.dataset.rating) <= rating) button.classList.add("active");
    });
    backdrop.querySelector("#feedbackForm").addEventListener("submit", async (event) => {
      event.preventDefault();
      const honeypot = event.currentTarget.elements.website;
      if (honeypot && honeypot.value) return;
      const lastSubmitted = Number(localStorage.getItem("darkwin.feedback.lastSubmitted") || 0);
      if (Date.now() - lastSubmitted < 30000) {
        const submit = event.currentTarget.querySelector(".feedback-submit");
        submit.textContent = "Please wait before submitting";
        window.setTimeout(() => { submit.textContent = "Submit feedback ✦"; }, 2500);
        return;
      }
      const submit = event.currentTarget.querySelector(".feedback-submit");
      const name = document.getElementById("feedbackName").value.trim();
      const message = document.getElementById("feedbackMessage").value.trim();
      if (!name || !message) return;
      submit.disabled = true;
      submit.textContent = "Saving feedback...";
      try {
        await firebaseRequest("feedback", {
          method: "POST",
          body: JSON.stringify({ uid: visitorUid, name, message, rating, createdAt: Date.now(), page: location.pathname, likes: {} })
        });
        localStorage.setItem(submittedKey, "true");
        localStorage.setItem("darkwin.feedback.lastSubmitted", String(Date.now()));
        submit.textContent = "Feedback saved ✦";
        await Promise.all([renderFeedback(), loadCommunityStats()]);
        window.setTimeout(close, 700);
      } catch (error) {
        console.error("Feedback submission failed:", error);
        submit.disabled = false;
        submit.textContent = "Try again";
      }
    });
    document.getElementById("openFeedbackForm")?.addEventListener("click", open);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") close();
    });
    return open;
  }

  async function toggleSubscription() {
    const button = document.getElementById("subscribeButton");
    if (!button) return;
    const subscribed = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(subscribed));
    button.querySelector(".subscribe-label").textContent = subscribed ? "Subscribed" : "Subscribe";
    localStorage.setItem(subscribedKey, String(subscribed));
    try {
      await firebaseRequest(`subscribers/${encodeURIComponent(visitorUid)}`, {
        method: subscribed ? "PUT" : "DELETE",
        body: subscribed ? JSON.stringify({ subscribedAt: Date.now(), page: location.pathname }) : undefined
      });
      await loadCommunityStats();
    } catch (error) {
      console.error("Subscription update failed:", error);
    }
  }

  async function toggleLike(feedbackId) {
    if (!feedbackId) return;
    try {
      const item = await firebaseRequest(`feedback/${encodeURIComponent(feedbackId)}`);
      const liked = item.likes && Object.hasOwn(item.likes, visitorUid);
      await firebaseRequest(`feedback/${encodeURIComponent(feedbackId)}/likes/${encodeURIComponent(visitorUid)}`, {
        method: liked ? "DELETE" : "PUT",
        body: liked ? undefined : JSON.stringify(Date.now())
      });
      await Promise.all([renderFeedback(), loadCommunityStats()]);
    } catch (error) {
      console.error("Like update failed:", error);
    }
  }

  async function initialize() {
    try {
      await acquireFirebaseSession();
    } catch (error) {
      console.error("Secure Firebase session unavailable:", error);
    }
    recordVisit().catch((error) => console.error("Visitor recording failed:", error));
    loadCommunityStats().catch((error) => console.error("Community stats failed:", error));
    renderFeedback();
    const openModal = createModal();
    const subscribeButton = document.getElementById("subscribeButton");
    if (subscribeButton) {
      const subscribed = localStorage.getItem(subscribedKey) === "true";
      subscribeButton.setAttribute("aria-pressed", String(subscribed));
      subscribeButton.querySelector(".subscribe-label").textContent = subscribed ? "Subscribed" : "Subscribe";
      subscribeButton.addEventListener("click", toggleSubscription);
    }
    document.addEventListener("click", (event) => {
      const likeButton = event.target.closest("[data-feedback-like]");
      if (likeButton) toggleLike(likeButton.dataset.feedbackLike);
    });

    let scrollDepth = 0;
    let interactions = 0;
    let dwellSeconds = 0;
    const pageName = location.pathname.split("/").pop() || "index.html";
    window.addEventListener("scroll", () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0) scrollDepth = Math.max(scrollDepth, window.scrollY / max);
    }, { passive: true });
    ["click", "keydown", "pointerdown"].forEach((eventName) => {
      document.addEventListener(eventName, () => { interactions += 1; }, { passive: true });
    });
    const algorithmTimer = window.setInterval(() => {
      if (!document.hidden) dwellSeconds += 1;
      const meaningfulActivity = scrollDepth >= .25 && interactions >= 3;
      const strongDwell = dwellSeconds >= 18 && (scrollDepth >= .12 || interactions >= 2);
      if ((meaningfulActivity || strongDwell) && dwellSeconds >= 12 && localStorage.getItem(seenKey) !== "true") {
        openModal();
        window.clearInterval(algorithmTimer);
      }
    }, 1000);
    window.setInterval(loadCommunityStats, 30000);
    window.setInterval(renderFeedback, 45000);
    console.info(`DarkWin activity analysis started for ${pageName}`);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();
