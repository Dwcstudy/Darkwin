"use strict";

(() => {
  const DATABASE_URL = "https://dwcstudy-ad27f-default-rtdb.firebaseio.com";
  const IDENTITY_URL = "https://identitytoolkit.googleapis.com/v1/accounts";
  const API_KEY = "AIzaSyDW8XJ6aOGDQ3uTkPtG7RlDhZIB6h0iNOQ";
  const AUTH_KEY = "darkwin.firebase.auth.session";
  const UID_KEY = "darkwin.visitor.uid";
  const PREVIEW_KEY = "darkwin.network.post.previews";
  const viewedPosts = new Set(JSON.parse(localStorage.getItem(PREVIEW_KEY) || "[]"));

  let auth = null;
  let uid = localStorage.getItem(UID_KEY) || `dw_${Date.now()}_${Math.random().toString(36).slice(2)}`;
  let currentProfile = null;
  let selectedParentUid = null;

  async function acquireAuth() {
    const cached = JSON.parse(localStorage.getItem(AUTH_KEY) || "null");
    if (cached && Number(cached.expiresAt) > Date.now() + 60000) {
      auth = cached;
      uid = cached.localId;
      localStorage.setItem(UID_KEY, uid);
      return cached;
    }
    const response = await fetch(`${IDENTITY_URL}:signUp?key=${encodeURIComponent(API_KEY)}`, {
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
    localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
    uid = auth.localId;
    localStorage.setItem(UID_KEY, uid);
    return auth;
  }

  async function dbRequest(path, method = "GET", value) {
    const session = await acquireAuth();
    const authenticatedUrl = session
      ? `${DATABASE_URL}/${path}.json?auth=${encodeURIComponent(session.idToken)}`
      : `${DATABASE_URL}/${path}.json`;
    const publicUrl = `${DATABASE_URL}/${path}.json`;
    const options = { method, cache: "no-store", headers: { "Content-Type": "application/json" } };
    if (typeof value !== "undefined") options.body = JSON.stringify(value);
    let response = await fetch(authenticatedUrl, options);
    if (session && (response.status === 401 || response.status === 403)) {
      localStorage.removeItem(AUTH_KEY);
      auth = null;
      response = await fetch(publicUrl, options);
    }
    if (!response.ok) throw new Error(`Firebase request failed: ${response.status}`);
    return response.status === 204 ? null : response.json();
  }

  function escapeText(value) {
    const span = document.createElement("span");
    span.textContent = String(value || "");
    return span.textContent;
  }

  function openModal(modal) {
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal(modal) {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  function showSuccess(title, message) {
    document.getElementById("successModalTitle").textContent = title;
    document.getElementById("successModalMessage").textContent = message;
    openModal(document.getElementById("successModal"));
  }

  async function loadProfile() {
    const profile = await dbRequest(`educationNetwork/users/${uid}`, "GET");
    currentProfile = profile;
    if (!profile) {
      openModal(document.getElementById("profileModal"));
      return;
    }
    renderProfile();
  }

  function renderProfile() {
    if (!currentProfile) return;
    const name = currentProfile.name || "Member";
    document.getElementById("networkProfileName").textContent = name;
    document.getElementById("networkProfileRole").textContent = currentProfile.role || "Student";
    document.getElementById("networkProfileAvatar").textContent = name.slice(0, 1).toUpperCase();
    document.getElementById("networkCoinCount").textContent = `${Number(currentProfile.coins || 0)} 🪙`;
  }

  async function saveProfile(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const submit = form.querySelector('button[type="submit"]');
    const formData = new FormData(form);
    const profile = {
      uid,
      name: String(formData.get("name") || "").trim(),
      role: String(formData.get("role") || "Student"),
      country: String(formData.get("country") || "").trim(),
      bio: String(formData.get("bio") || "").trim(),
      parentUid: selectedParentUid || currentProfile?.parentUid || null,
      joinedAt: currentProfile?.joinedAt || Date.now(),
      updatedAt: Date.now(),
      coins: Number(currentProfile?.coins || 0),
      views: Number(currentProfile?.views || 0),
      posts: Number(currentProfile?.posts || 0)
    };
    if (!profile.name || !profile.country) return;
    submit.disabled = true;
    submit.textContent = "Joining network...";
    try {
      await dbRequest(`educationNetwork/users/${uid}`, "PUT", profile);
      if (profile.parentUid) {
        await dbRequest(`educationNetwork/referrals/${profile.parentUid}/${uid}`, "PUT", {
          joinedAt: profile.joinedAt,
          name: profile.name,
          role: profile.role,
          country: profile.country
        });
      }
      currentProfile = profile;
      closeModal(document.getElementById("profileModal"));
      renderProfile();
      await refreshNetwork();
      showSuccess("Welcome to Education Network!", "Congratulations! Your knowledge profile is now active.");
    } catch (error) {
      console.error("Profile save failed:", error);
      submit.disabled = false;
      submit.textContent = "Try again";
    }
  }

  async function refreshNetwork() {
    const users = await dbRequest("educationNetwork/users", "GET") || {};
    const entries = Object.entries(users);
    document.getElementById("networkTreeCount").textContent = `${entries.length} ${entries.length === 1 ? "member" : "members"}`;

    const allPosts = await dbRequest("educationNetwork/posts", "GET") || {};
    const postEntries = Object.entries(allPosts).sort((left, right) => (right[1].createdAt || 0) - (left[1].createdAt || 0));
    const myPosts = postEntries.filter(([, post]) => post.uid === uid);
    document.getElementById("networkPostCount").textContent = String(myPosts.length);
    document.getElementById("networkPostHeaderCount").textContent = `${postEntries.length} ${postEntries.length === 1 ? "post" : "posts"}`;

    const childCount = entries.filter(([, user]) => user.parentUid === uid).length;
    document.getElementById("networkReferralCount").textContent = String(childCount);

    renderTree(users);
    renderPosts(postEntries);
  }

  function buildTreeNode(userUid, users) {
    const user = users[userUid];
    if (!user) return null;
    const name = escapeText(user.name || "Member");
    const isAdmin = userUid === "admin";
    const li = document.createElement("li");
    li.innerHTML = `
      <div class="tree-node${isAdmin ? " admin" : ""}">
        <div class="tree-avatar">${escapeText(name.slice(0, 1).toUpperCase())}</div>
        <strong>${name}</strong>
        <small>${escapeText(user.role || "Student")} · ${escapeText(user.country || "World")}</small>
        <button type="button" class="tree-add" data-add-parent="${escapeText(userUid)}" aria-label="Add member under ${name}">+</button>
      </div>`;
    const children = Object.entries(users).filter(([, child]) => child.parentUid === userUid);
    if (children.length) {
      const ul = document.createElement("ul");
      children.forEach(([childUid]) => {
        const childNode = buildTreeNode(childUid, users);
        if (childNode) ul.appendChild(childNode);
      });
      li.appendChild(ul);
    }
    return li;
  }

  function renderTree(users) {
    const roots = Object.entries(users).filter(([, user]) => !user.parentUid);
    const canvas = document.getElementById("networkTree");
    canvas.innerHTML = "<ul></ul>";
    const rootUl = canvas.querySelector("ul");
    if (!roots.length) {
      const li = document.createElement("li");
      li.innerHTML = `<div class="tree-node admin"><div class="tree-avatar">D</div><strong>DarkWin</strong><small>Education Network Admin</small><button type="button" class="tree-add" data-add-parent="admin" aria-label="Add first member">+</button></div>`;
      rootUl.appendChild(li);
      return;
    }
    roots.forEach(([rootUid]) => {
      const node = buildTreeNode(rootUid, users);
      if (node) rootUl.appendChild(node);
    });
  }

  function renderPosts(postEntries) {
    const container = document.getElementById("networkPosts");
    if (!postEntries.length) {
      container.innerHTML = `<div class="post-card"><h3>No knowledge published yet.</h3><p>Publish the first lesson and start growing your education network.</p></div>`;
      return;
    }
    container.innerHTML = postEntries.map(([postId, post]) => {
      const name = escapeText(post.authorName || "Member");
      const title = escapeText(post.title || "Untitled");
      const content = escapeText(post.content || "");
      const previews = Number(post.uniqueViews || 0);
      const milestone = Math.floor(previews / 250);
      const progress = previews % 250;
      const canDelete = String(post.uid || "") === String(uid);
      const deleteButton = canDelete
        ? `<button type="button" class="post-action post-delete" data-delete-post="${escapeText(postId)}">🗑 Delete</button>`
        : "";
      return `
        <article class="post-card" data-post-id="${escapeText(postId)}">
          <div class="post-card-head">
            <div class="post-author"><b>${escapeText(name.slice(0, 1).toUpperCase())}</b><span>${name}</span></div>
            <span class="post-action">${escapeText(post.category || "Knowledge")}</span>
          </div>
          <h3>${title}</h3>
          <p>${content}</p>
          <div class="post-actions">
            <button type="button" class="post-action" data-preview-post="${escapeText(postId)}">👁 <strong>${previews}</strong> previews</button>
            <span class="post-action">${progress}/250 this milestone</span>
            <span class="post-action">${milestone * 100} 🪙 earned</span>
            ${deleteButton}
          </div>
        </article>`;
    }).join("");
  }

  async function publishPost(event) {
    event.preventDefault();
    if (!currentProfile) {
      openModal(document.getElementById("profileModal"));
      return;
    }
    const form = event.currentTarget;
    const submit = form.querySelector('button[type="submit"]');
    const formData = new FormData(form);
    const title = String(formData.get("title") || "").trim();
    const content = String(formData.get("content") || "").trim();
    if (title.length < 4 || content.length < 20) {
      showSuccess("Add more knowledge", "Use at least 4 characters in title and 20 characters in the content.");
      return;
    }
    submit.disabled = true;
    submit.textContent = "Publishing...";
    try {
      const postId = `post_${Date.now()}_${uid.slice(-8)}`;
      await dbRequest(`educationNetwork/posts/${postId}`, "PUT", {
        uid,
        authorName: currentProfile.name,
        title,
        content,
        category: String(formData.get("category") || "General knowledge"),
        uniqueViews: 0,
        awardedMilestones: 0,
        createdAt: Date.now()
      });
      await dbRequest(`educationNetwork/users/${uid}/posts`, "PUT", Number(currentProfile.posts || 0) + 1);
      currentProfile.posts = Number(currentProfile.posts || 0) + 1;
      document.getElementById("networkPostCount").textContent = String(currentProfile.posts);
      form.reset();
      await refreshNetwork();
      showSuccess("Congratulations!", "Your educational content is published. Earn 100 coins after every 250 unique previews.");
    } catch (error) {
      console.error("Post publish failed:", error);
      submit.disabled = false;
      submit.textContent = "Publish knowledge ✦";
    }
  }

  async function recordPreview(postId) {
    if (viewedPosts.has(postId)) return;
    try {
      const existing = await dbRequest(`educationNetwork/postViews/${postId}/${uid}`, "GET");
      if (existing) {
        viewedPosts.add(postId);
        localStorage.setItem(PREVIEW_KEY, JSON.stringify([...viewedPosts]));
        return;
      }
      await dbRequest(`educationNetwork/postViews/${postId}/${uid}`, "PUT", {
        viewedAt: Date.now()
      });
      viewedPosts.add(postId);
      localStorage.setItem(PREVIEW_KEY, JSON.stringify([...viewedPosts].slice(-500)));

      const post = await dbRequest(`educationNetwork/posts/${postId}`, "GET");
      if (!post) return;
      const viewers = await dbRequest(`educationNetwork/postViews/${postId}`, "GET") || {};
      const uniqueViews = Object.keys(viewers).length;
      const milestone = Math.floor(uniqueViews / 250);
      const awarded = Number(post.awardedMilestones || 0);

      await dbRequest(`educationNetwork/posts/${postId}/uniqueViews`, "PUT", uniqueViews);
      if (milestone > awarded) {
        const newlyAwarded = milestone - awarded;
        await dbRequest(`educationNetwork/posts/${postId}/awardedMilestones`, "PUT", milestone);
        const author = await dbRequest(`educationNetwork/users/${post.uid}`, "GET");
        if (author) {
          const coins = Number(author.coins || 0) + (newlyAwarded * 100);
          await dbRequest(`educationNetwork/users/${post.uid}/coins`, "PUT", coins);
          await dbRequest(`educationNetwork/rewards/${postId}/${milestone}`, "PUT", {
            uid: post.uid,
            coinsAdded: newlyAwarded * 100,
            uniqueViews,
            awardedAt: Date.now(),
            estimatedInr: newlyAwarded * 10
          });
          if (post.uid === uid) {
            currentProfile = await dbRequest(`educationNetwork/users/${uid}`, "GET");
            renderProfile();
            showSuccess("250 Preview Milestone!", "Congratulations! You earned 100 coins (₹10 estimated reward value).");
          }
        }
      }
      await refreshNetwork();
    } catch (error) {
      console.error("Preview tracking failed:", error);
    }
  }

  async function deletePublishedPost(postId) {
    if (!postId) return;
    const confirmed = window.confirm("Delete this published content permanently?");
    if (!confirmed) return;
    try {
      const post = await dbRequest(`educationNetwork/posts/${postId}`, "GET");
      if (!post || String(post.uid) !== String(uid)) {
        showSuccess("Delete unavailable", "Only the member who published this content can delete it.");
        return;
      }

      await dbRequest(`educationNetwork/posts/${postId}`, "DELETE");
      await dbRequest(`educationNetwork/postViews/${postId}`, "DELETE");
      await dbRequest(`educationNetwork/rewards/${postId}`, "DELETE");

      const remainingPosts = Math.max(0, Number(currentProfile?.posts || 0) - 1);
      await dbRequest(`educationNetwork/users/${uid}/posts`, "PUT", remainingPosts);
      currentProfile.posts = remainingPosts;
      document.getElementById("networkPostCount").textContent = String(remainingPosts);

      const awardedMilestones = Number(post.awardedMilestones || 0);
      if (awardedMilestones > 0) {
        const coins = Number(currentProfile?.coins || 0);
        const updatedCoins = Math.max(0, coins - (awardedMilestones * 100));
        await dbRequest(`educationNetwork/users/${uid}/coins`, "PUT", updatedCoins);
        currentProfile.coins = updatedCoins;
        renderProfile();
      }

      await refreshNetwork();
      showSuccess("Content deleted", "The published post and its preview records were removed.");
    } catch (error) {
      console.error("Post delete failed:", error);
      showSuccess("Delete failed", "Please check Firebase rules and try again.");
    }
  }

  async function createNewNetworkMember() {
    try {
      const response = await fetch(`${IDENTITY_URL}:signUp?key=${encodeURIComponent(API_KEY)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ returnSecureToken: true })
      });
      if (!response.ok) throw new Error(`New member authentication failed: ${response.status}`);
      const session = await response.json();
      auth = {
        idToken: session.idToken,
        localId: session.localId,
        expiresAt: Date.now() + (Number(session.expiresIn) * 1000)
      };
      localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
      uid = auth.localId;
      localStorage.setItem(UID_KEY, uid);
      currentProfile = null;
    } catch (error) {
      console.error("New member creation failed:", error);
      showSuccess("Member setup unavailable", "Please try again after Firebase Authentication is enabled.");
    }
  }

  async function requestCoinRedemption() {
    if (!currentProfile) {
      openModal(document.getElementById("profileModal"));
      return;
    }
    const coins = Number(currentProfile.coins || 0);
    if (coins < 100) {
      showSuccess("100 coins required", `You currently have ${coins} coins. Each 250 unique previews awards 100 coins.`);
      return;
    }
    const blocks = Math.floor(coins / 100);
    try {
      await dbRequest(`educationNetwork/redemptionRequests/${uid}`, "PUT", {
        uid,
        name: currentProfile.name,
        coinsRequested: blocks * 100,
        estimatedInr: blocks * 10,
        status: "pending",
        requestedAt: Date.now()
      });
      showSuccess("Redemption request submitted", `${blocks * 100} coins / ₹${blocks * 10} estimated value is now pending admin verification.`);
    } catch (error) {
      console.error("Redemption request failed:", error);
      showSuccess("Request could not be sent", "Please try again after the Firebase rules are published.");
    }
  }

  async function initialize() {
    await acquireAuth();
    await loadProfile();
    await refreshNetwork();

    const profileModal = document.getElementById("profileModal");
    document.getElementById("openProfileForm").addEventListener("click", () => {
      if (currentProfile) {
        const form = document.getElementById("networkProfileForm");
        form.elements.name.value = currentProfile.name || "";
        form.elements.role.value = currentProfile.role || "Student";
        form.elements.country.value = currentProfile.country || "";
        form.elements.bio.value = currentProfile.bio || "";
      }
      openModal(profileModal);
    });
    profileModal.querySelector(".modal-close").addEventListener("click", () => closeModal(profileModal));
    profileModal.addEventListener("click", (event) => { if (event.target === profileModal) closeModal(profileModal); });
    document.getElementById("networkProfileForm").addEventListener("submit", saveProfile);
    document.getElementById("networkPublishForm").addEventListener("submit", publishPost);
    document.getElementById("successModalClose").addEventListener("click", () => closeModal(document.getElementById("successModal")));
    document.getElementById("successModal").addEventListener("click", (event) => {
      if (event.target === document.getElementById("successModal")) closeModal(document.getElementById("successModal"));
    });
    document.getElementById("redeemCoinsButton").addEventListener("click", requestCoinRedemption);

    document.addEventListener("click", (event) => {
      const addButton = event.target.closest("[data-add-parent]");
      if (addButton) {
        selectedParentUid = addButton.dataset.addParent === "admin" ? null : addButton.dataset.addParent;
        addButton.disabled = true;
        createNewNetworkMember().finally(() => {
          addButton.disabled = false;
          const form = document.getElementById("networkProfileForm");
          form.reset();
          openModal(profileModal);
        });
      }
      const previewButton = event.target.closest("[data-preview-post]");
      if (previewButton) recordPreview(previewButton.dataset.previewPost);
      const deleteButton = event.target.closest("[data-delete-post]");
      if (deleteButton) deletePublishedPost(deleteButton.dataset.deletePost);
    });

    document.querySelectorAll("[data-network-theme]").forEach((button) => {
      button.addEventListener("click", () => {
        document.querySelectorAll("[data-network-theme]").forEach((item) => item.classList.remove("active"));
        button.classList.add("active");
        document.body.classList.toggle("light-theme", button.dataset.networkTheme === "light");
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeModal(profileModal);
        closeModal(document.getElementById("successModal"));
      }
    });
    window.setInterval(refreshNetwork, 30000);
  }

  initialize().catch((error) => console.error("Education network initialization failed:", error));
})();
