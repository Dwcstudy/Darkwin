"use strict";

(() => {
  const databaseUrl = "https://dwcstudy-ad27f-default-rtdb.firebaseio.com";
  const identityUrl = "https://identitytoolkit.googleapis.com/v1/accounts";
  const apiKey = "AIzaSyDW8XJ6aOGDQ3uTkPtG7RlDhZIB6h0iNOQ";
  const authKey = "darkwin.firebase.auth.session";
  const visitorKey = "darkwin.visitor.uid";
  const notificationSeenKey = "darkwin.notification.prompt.seen";
  const registeredKey = "darkwin.notification.registered";
  const adminUnlockedKey = "darkwin.notification.admin.unlocked";
  const adminPasswordHash = "f0ce4e9399d574948b1e9be7c297ab4379144e17ec71a0bba3b70cd5b62c4633";

  const style = document.createElement("style");
  style.textContent = `
    .interested-summary{display:grid;grid-template-columns:220px minmax(0,1fr);align-items:center;gap:16px}
    .interested-count-card{position:relative;display:grid;grid-template-columns:52px 1fr;grid-template-rows:auto auto;align-items:center;column-gap:12px;min-height:118px;padding:20px;border:1px solid rgba(212,175,55,.18);border-radius:18px;background:linear-gradient(145deg,rgba(20,20,20,.94),rgba(10,10,10,.94));box-shadow:0 16px 42px rgba(0,0,0,.22)}
    .interested-count-icon{grid-row:1/3;display:grid;width:52px;height:52px;place-items:center;border:1px solid rgba(212,175,55,.24);border-radius:50%;background:rgba(212,175,55,.09);box-shadow:0 0 22px rgba(212,175,55,.1);font-size:21px}
    .interested-count-card strong{color:#f5d78e;font:600 32px Georgia,"Times New Roman",serif;line-height:1}
    .interested-count-card small{margin-top:5px;color:var(--muted,#aaa69c);font-size:9px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
    .interested-summary-actions{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:10px}
    .interested-details-button{min-height:44px;padding:0 17px;border:1px solid rgba(212,175,55,.38);border-radius:999px;color:#e8dcc0;background:rgba(16,16,16,.88);font-size:10px;font-weight:850;letter-spacing:.055em;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.16)}
    .interested-details-button:hover{border-color:#f5d78e;box-shadow:0 0 22px rgba(212,175,55,.14)}
    .notification-choice-backdrop,.interested-admin-backdrop{position:fixed;z-index:600;inset:0;display:grid;place-items:center;padding:18px;background:rgba(0,0,0,.68);opacity:0;visibility:hidden;pointer-events:none;transition:opacity .28s ease,visibility .28s ease;backdrop-filter:blur(10px)}
    .notification-choice-backdrop.open,.interested-admin-backdrop.open{opacity:1;visibility:visible;pointer-events:auto}
    .notification-choice-modal,.interested-admin-modal{position:relative;width:min(430px,100%);overflow:hidden;border:1px solid rgba(245,215,142,.38);border-radius:22px;color:#f4f0e5;background:linear-gradient(145deg,rgba(20,20,20,.98),rgba(8,8,8,.98));box-shadow:0 28px 80px rgba(0,0,0,.55),0 0 42px rgba(212,175,55,.12);transform:translateY(18px) scale(.98);transition:transform .35s cubic-bezier(.2,.75,.25,1)}
    .notification-choice-backdrop.open .notification-choice-modal,.interested-admin-backdrop.open .interested-admin-modal{transform:translateY(0) scale(1)}
    .notification-choice-modal::before,.interested-admin-modal::before{position:absolute;top:0;left:-30%;width:160%;height:2px;content:"";background:linear-gradient(90deg,transparent,#fff0a6,#d4af37,transparent);box-shadow:0 0 16px rgba(212,175,55,.8);animation:notification-gold-line 3.8s ease-in-out infinite}
    .notification-choice-header{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;padding:22px 22px 10px}
    .notification-choice-header span,.interested-admin-header span{color:#f5d78e;font-size:9px;font-weight:850;letter-spacing:.16em;text-transform:uppercase}
    .notification-choice-header h2,.interested-admin-header h2{margin:7px 0 0;font:600 26px Georgia,"Times New Roman",serif}
    .notification-choice-close,.interested-admin-close{display:grid;width:38px;height:38px;flex:0 0 38px;place-items:center;border:1px solid rgba(212,175,55,.24);border-radius:50%;color:#f5d78e;background:rgba(212,175,55,.05);cursor:pointer}
    .notification-choice-body{padding:8px 22px 22px}
    .notification-choice-body p{margin:0 0 16px;color:#b6af9b;font-size:12px;line-height:1.65}
    .notification-choice-actions{display:grid;grid-template-columns:1fr 1fr;gap:9px}
    .notification-choice-actions button,.notification-signup-form button,.interested-admin-password button{min-height:44px;border-radius:999px;font-size:10px;font-weight:900;letter-spacing:.055em;cursor:pointer}
    .notification-no{border:1px solid rgba(212,175,55,.22)!important;color:#ddd2b2;background:rgba(255,255,255,.035)}
    .notification-yes,.notification-signup-form button[type="submit"],.interested-admin-password button{border:1px solid rgba(255,224,133,.72)!important;color:#171107;background:linear-gradient(105deg,#a8822c,#f5d78e 48%,#c39a38)}
    .notification-signup-form{display:grid;gap:11px;padding:8px 22px 22px}
    .notification-signup-form label,.interested-admin-password label{display:grid;gap:6px;color:#bfb59a;font-size:9px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
    .notification-signup-form input,.interested-admin-password input{width:100%;height:44px;padding:0 12px;border:1px solid rgba(212,175,55,.22);border-radius:12px;outline:none;color:#f4f0e5;background:rgba(255,255,255,.035);font:400 13px Inter,system-ui,sans-serif}
    .notification-signup-form input:focus,.interested-admin-password input:focus{border-color:#d4af37;box-shadow:0 0 0 3px rgba(212,175,55,.08)}
    .interested-admin-modal{width:min(620px,100%)}
    .interested-admin-header{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;padding:22px 22px 12px}
    .interested-admin-password{display:grid;grid-template-columns:minmax(0,1fr) 118px;align-items:end;gap:9px;padding:10px 22px 22px}
    .interested-admin-password button{height:44px}
    .interested-admin-error{display:none;padding:0 22px 14px;color:#ffb7a7;font-size:10px}
    .interested-admin-error.visible{display:block}
    .interested-list{max-height:min(430px,58vh);overflow-y:auto;padding:0 22px 22px}
    .interested-person{display:grid;grid-template-columns:38px minmax(120px,170px) minmax(0,1fr) 38px;align-items:center;gap:9px;min-height:58px;padding:8px 10px;border-bottom:1px solid rgba(212,175,55,.12)}
    .interested-avatar{display:grid;width:38px;height:38px;place-items:center;border:1px solid rgba(212,175,55,.24);border-radius:50%;color:#171107;background:linear-gradient(135deg,#f5d78e,#d4af37);font:600 16px Georgia,serif}
    .interested-name{min-width:0;color:#f4edda;font-size:11px;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .interested-email{min-width:0;color:#aaa69c;font-size:10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .interested-eye{display:grid;width:36px;height:36px;place-items:center;border:1px solid rgba(212,175,55,.22);border-radius:50%;color:#f5d78e;background:rgba(212,175,55,.05);cursor:pointer}
    .interested-eye svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.7}
    .interested-empty{padding:28px 0;text-align:center;color:#aaa69c;font-size:11px}
    body.light-theme .interested-count-card{border-color:rgba(132,98,20,.2);background:linear-gradient(145deg,rgba(255,255,255,.98),rgba(247,244,235,.98));box-shadow:0 14px 38px rgba(58,48,25,.09)}
    body.light-theme .interested-count-card small{color:#625d52}
    body.light-theme .interested-details-button{color:#302917;background:#fff}
    @keyframes notification-gold-line{0%,100%{transform:translateX(-18%)}50%{transform:translateX(18%)}}
    @media(max-width:620px){.interested-summary{grid-template-columns:1fr}.interested-summary-actions{justify-content:stretch}.interested-summary-actions button{width:100%;justify-content:center}.interested-admin-password{grid-template-columns:1fr}.interested-person{grid-template-columns:38px 1fr 36px}.interested-email{grid-column:2;grid-row:2}.interested-avatar{grid-row:1/3}.interested-eye{grid-column:3;grid-row:1/3}.notification-choice-actions{grid-template-columns:1fr}}
  `;
  document.head.appendChild(style);

  function createId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return `dw_${Date.now()}_${Math.random().toString(36).slice(2)}`;
  }

  let uid = localStorage.getItem(visitorKey) || createId();
  localStorage.setItem(visitorKey, uid);
  let auth = null;

  async function acquireAuth() {
    const cached = JSON.parse(localStorage.getItem(authKey) || "null");
    if (cached && Number(cached.expiresAt) > Date.now() + 60000) {
      auth = cached;
      uid = cached.localId;
      localStorage.setItem(visitorKey, uid);
      return cached;
    }
    const response = await fetch(`${identityUrl}:signUp?key=${encodeURIComponent(apiKey)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ returnSecureToken: true })
    });
    if (!response.ok) {
      console.warn("Firebase Anonymous Authentication is disabled; using public database fallback.");
      auth = null;
      return null;
    }
    const session = await response.json();
    auth = {
      idToken: session.idToken,
      localId: session.localId,
      expiresAt: Date.now() + (Number(session.expiresIn) * 1000)
    };
    localStorage.setItem(authKey, JSON.stringify(auth));
    uid = auth.localId;
    localStorage.setItem(visitorKey, uid);
    return auth;
  }

  async function databaseRequest(path, method = "GET", value) {
    const session = await acquireAuth();
    const authenticatedUrl = session
      ? `${databaseUrl}/${path}.json?auth=${encodeURIComponent(session.idToken)}`
      : `${databaseUrl}/${path}.json`;
    const publicUrl = `${databaseUrl}/${path}.json`;
    const options = {
      method,
      cache: "no-store",
      headers: { "Content-Type": "application/json" }
    };
    if (typeof value !== "undefined") options.body = JSON.stringify(value);
    let response = await fetch(authenticatedUrl, options);
    if (session && (response.status === 401 || response.status === 403)) {
      localStorage.removeItem(authKey);
      auth = null;
      response = await fetch(publicUrl, options);
    }
    if (!response.ok) throw new Error(`Firebase request failed: ${response.status}`);
    return response.status === 204 ? null : response.json();
  }

  async function hashPassword(password) {
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(password));
    return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, "0")).join("");
  }

  function escapeText(value) {
    const span = document.createElement("span");
    span.textContent = String(value || "");
    return span.textContent;
  }

  function makeModal() {
    const choice = document.createElement("div");
    choice.className = "notification-choice-backdrop";
    choice.innerHTML = `
      <div class="notification-choice-modal" role="dialog" aria-modal="true" aria-labelledby="notificationChoiceTitle">
        <div class="notification-choice-header">
          <div><span>Latest updates</span><h2 id="notificationChoiceTitle">Notifications लेना चाहते हैं?</h2></div>
          <button type="button" class="notification-choice-close" aria-label="Close">✕</button>
        </div>
        <div class="notification-choice-body" id="notificationChoiceBody">
          <p>क्या आप future updates और new learning notifications receive करना चाहते हैं?</p>
          <div class="notification-choice-actions">
            <button type="button" class="notification-no">No, अभी नहीं</button>
            <button type="button" class="notification-yes">Yes, interested हूँ</button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(choice);

    const admin = document.createElement("div");
    admin.className = "interested-admin-backdrop";
    admin.innerHTML = `
      <div class="interested-admin-modal" role="dialog" aria-modal="true" aria-labelledby="interestedAdminTitle">
        <div class="interested-admin-header">
          <div><span>Protected user list</span><h2 id="interestedAdminTitle">Interested users</h2></div>
          <button type="button" class="interested-admin-close" aria-label="Close details">✕</button>
        </div>
        <div id="interestedAdminGate">
          <div class="interested-admin-password">
            <label>Admin password<input type="password" id="interestedAdminPassword" autocomplete="current-password" placeholder="Enter password"></label>
            <button type="button" id="unlockInterestedList">Unlock</button>
          </div>
          <div class="interested-admin-error" id="interestedAdminError">Incorrect password.</div>
        </div>
        <div class="interested-list" id="interestedUserList"></div>
      </div>`;
    document.body.appendChild(admin);

    const closeChoice = () => {
      choice.classList.remove("open");
      localStorage.setItem(notificationSeenKey, "true");
      document.body.style.overflow = "";
    };
    const closeAdmin = () => {
      admin.classList.remove("open");
      document.body.style.overflow = "";
    };
    choice.querySelector(".notification-choice-close").addEventListener("click", closeChoice);
    choice.addEventListener("click", (event) => { if (event.target === choice) closeChoice(); });
    choice.querySelector(".notification-no").addEventListener("click", closeChoice);
    choice.querySelector(".notification-yes").addEventListener("click", showSignup);
    admin.querySelector(".interested-admin-close").addEventListener("click", closeAdmin);
    admin.addEventListener("click", (event) => { if (event.target === admin) closeAdmin(); });

    function showChoice(force = false) {
      if (!force && (localStorage.getItem(notificationSeenKey) === "true" || localStorage.getItem(registeredKey) === "true")) return;
      choice.classList.add("open");
      document.body.style.overflow = "hidden";
    }

    function showSignup() {
      const body = choice.querySelector("#notificationChoiceBody");
      body.innerHTML = `
        <form class="notification-signup-form" id="notificationSignupForm">
          <label>Full name<input name="name" maxlength="40" autocomplete="name" placeholder="Enter your name" required></label>
          <label>Email ID<input name="email" type="email" maxlength="100" autocomplete="email" placeholder="student@example.com" required></label>
          <button type="submit">Submit &amp; register ✦</button>
        </form>`;
      const form = body.querySelector("#notificationSignupForm");
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const submit = form.querySelector("button");
        const name = form.elements.name.value.trim();
        const email = form.elements.email.value.trim().toLowerCase();
        if (!name || !email) return;
        submit.disabled = true;
        submit.textContent = "Saving...";
        try {
          const existing = await databaseRequest(`notificationSubscribers/${uid}`, "GET");
          await databaseRequest(`notificationSubscribers/${uid}`, "PUT", {
            uid,
            name,
            email,
            interestedAt: Date.now()
          });
          if (!existing) {
            const stats = await databaseRequest("notificationStats/interestedCount", "GET");
            await databaseRequest("notificationStats/interestedCount", "PUT", (Number(stats) || 0) + 1);
          }
          localStorage.setItem(registeredKey, "true");
          localStorage.setItem(notificationSeenKey, "true");
          submit.textContent = "Registered successfully ✓";
          await refreshInterestedCount();
          window.setTimeout(closeChoice, 700);
        } catch (error) {
          console.error("Notification registration failed:", error);
          submit.disabled = false;
          submit.textContent = "Try again";
        }
      });
    }

    async function renderAdminList() {
      const list = admin.querySelector("#interestedUserList");
      list.innerHTML = `<div class="interested-empty">Loading protected list...</div>`;
      try {
        const people = await databaseRequest("notificationSubscribers", "GET") || {};
        const entries = Object.entries(people).sort((left, right) => (right[1].interestedAt || 0) - (left[1].interestedAt || 0));
        if (!entries.length) {
          list.innerHTML = `<div class="interested-empty">No interested users yet.</div>`;
          return;
        }
        list.innerHTML = entries.map(([key, person]) => {
          const name = escapeText(person.name || "Student");
          const email = escapeText(person.email || "");
          return `
            <div class="interested-person" data-person="${escapeText(key)}">
              <span class="interested-avatar">${escapeText(name.slice(0, 1).toUpperCase() || "S")}</span>
              <span class="interested-name">${name}</span>
              <span class="interested-email" data-email="${email}">••••••••••••</span>
              <button type="button" class="interested-eye" aria-label="Show email" title="Show email">
                <svg viewBox="0 0 24 24"><path d="M2 12s3.5-5 10-5 10 5 10 5-3.5 5-10 5S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/></svg>
              </button>
            </div>`;
        }).join("");
        list.querySelectorAll(".interested-eye").forEach((button) => {
          button.addEventListener("click", () => {
            const row = button.closest(".interested-person");
            const emailElement = row.querySelector(".interested-email");
            const hidden = emailElement.textContent === "••••••••••••";
            emailElement.textContent = hidden ? emailElement.dataset.email : "••••••••••••";
            button.setAttribute("aria-label", hidden ? "Hide email" : "Show email");
          });
        });
      } catch (error) {
        list.innerHTML = `<div class="interested-empty">Protected list could not be loaded.</div>`;
        console.error("Admin list load failed:", error);
      }
    }

    async function openAdmin() {
      admin.classList.add("open");
      document.body.style.overflow = "hidden";
      if (sessionStorage.getItem(adminUnlockedKey) === "true") {
        admin.querySelector("#interestedAdminGate").style.display = "none";
        await renderAdminList();
      } else {
        admin.querySelector("#interestedAdminGate").style.display = "";
        admin.querySelector("#interestedUserList").innerHTML = "";
        window.setTimeout(() => admin.querySelector("#interestedAdminPassword")?.focus(), 300);
      }
    }

    admin.querySelector("#unlockInterestedList").addEventListener("click", async () => {
      const input = admin.querySelector("#interestedAdminPassword");
      const error = admin.querySelector("#interestedAdminError");
      const digest = await hashPassword(input.value);
      if (digest !== adminPasswordHash) {
        error.classList.add("visible");
        input.select();
        return;
      }
      error.classList.remove("visible");
      sessionStorage.setItem(adminUnlockedKey, "true");
      admin.querySelector("#interestedAdminGate").style.display = "none";
      await renderAdminList();
    });
    admin.querySelector("#interestedAdminPassword").addEventListener("keydown", (event) => {
      if (event.key === "Enter") admin.querySelector("#unlockInterestedList").click();
    });

    document.getElementById("openNotificationSignup")?.addEventListener("click", () => showChoice(true));
    document.getElementById("showInterestedDetails")?.addEventListener("click", openAdmin);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeChoice();
        closeAdmin();
      }
    });

    window.setTimeout(showChoice, 2800);
  }

  async function refreshInterestedCount() {
    try {
      const count = await databaseRequest("notificationStats/interestedCount", "GET");
      const element = document.getElementById("interestedUserCount");
      if (element) element.textContent = String(Number(count) || 0);
    } catch (error) {
      console.error("Interested count failed:", error);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", makeModal, { once: true });
  } else {
    makeModal();
  }
  refreshInterestedCount();
  window.setInterval(refreshInterestedCount, 30000);
})();
