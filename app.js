/* =========================================================
   PLAYFORGE — app.js
   Shared across every page: navigation behaviour, toast
   messages, localStorage helpers, and game-card rendering.
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Toast ---------- */
  function pfToast(message) {
    var el = document.getElementById("pf-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "pf-toast";
      el.className = "toast";
      el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01" stroke-linecap="round"/></svg><span></span>';
      document.body.appendChild(el);
    }
    el.querySelector("span").textContent = message;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove("show"); }, 2600);
  }
  window.pfToast = pfToast;

  function pfComingSoon(feature) {
    pfToast((feature || "This feature") + " is coming in a later phase.");
  }
  window.pfComingSoon = pfComingSoon;

  /* ---------- localStorage helpers ---------- */
  function pfRead(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function pfWrite(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage unavailable */ }
  }

  function pfGetFavourites() { return pfRead("pf_favourites", []); }
  function pfToggleFavourite(id) {
    var favs = pfGetFavourites();
    var i = favs.indexOf(id);
    if (i > -1) { favs.splice(i, 1); } else { favs.push(id); }
    pfWrite("pf_favourites", favs);
    return favs.indexOf(id) > -1;
  }
  function pfIsFavourite(id) { return pfGetFavourites().indexOf(id) > -1; }
  window.pfGetFavourites = pfGetFavourites;
  window.pfToggleFavourite = pfToggleFavourite;
  window.pfIsFavourite = pfIsFavourite;

  function pfGetRecent() { return pfRead("pf_recent", []); }
  function pfAddRecent(id) {
    var recent = pfGetRecent().filter(function (r) { return r !== id; });
    recent.unshift(id);
    recent = recent.slice(0, 8);
    pfWrite("pf_recent", recent);
  }
  window.pfGetRecent = pfGetRecent;
  window.pfAddRecent = pfAddRecent;

  /* ---------- Game card rendering ---------- */
  function pfRenderCard(game) {
    var fav = pfIsFavourite(game.id);
    return (
      '<div class="game-card" data-id="' + game.id + '" data-category="' + game.category + '" data-title="' + game.title.toLowerCase() + '">' +
        '<div class="game-thumb thumb-' + game.theme + '">' +
          '<div class="game-thumb-icon">' + pfIconSvg(game.icon) + '</div>' +
          '<button class="fav-btn' + (fav ? ' active' : '') + '" data-fav="' + game.id + '" aria-label="' + (fav ? "Remove from favourites" : "Add to favourites") + '" aria-pressed="' + fav + '">' +
            '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9.3-8.6C1.1 8 2.7 4.8 6 4.2c2-.4 3.7.6 6 3 2.3-2.4 4-3.4 6-3 3.3.6 4.9 3.8 3.3 7.2C19 15.6 12 20 12 20z"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="game-info">' +
          '<div class="game-title">' + game.title + '</div>' +
          '<div class="game-meta">' +
            '<span class="game-category">' + game.category + '</span>' +
            '<span class="game-players"><span class="chip chip-live"><span class="chip-dot"></span>' + pfFormatPlayers(game.players) + '</span></span>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }
  window.pfRenderCard = pfRenderCard;

  function pfRenderGrid(container, games) {
    if (!container) return;
    if (!games.length) {
      container.innerHTML =
        '<div class="empty-state" style="grid-column:1/-1">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3" stroke-linecap="round"/></svg>' +
          '<h3>No games found</h3>' +
          '<p>Try a different search term or category.</p>' +
        '</div>';
      return;
    }
    container.innerHTML = games.map(pfRenderCard).join("");
  }
  window.pfRenderGrid = pfRenderGrid;

  /* Delegate favourite + card-open clicks for any grid rendered on the page */
  document.addEventListener("click", function (e) {
    var favBtn = e.target.closest("[data-fav]");
    if (favBtn) {
      e.stopPropagation();
      var id = favBtn.getAttribute("data-fav");
      var nowActive = pfToggleFavourite(id);
      favBtn.classList.toggle("active", nowActive);
      favBtn.setAttribute("aria-pressed", nowActive);
      pfToast(nowActive ? "Added to favourites" : "Removed from favourites");
      return;
    }
    var card = e.target.closest(".game-card");
    if (card) {
      var gid = card.getAttribute("data-id");
      var game = PF_GAMES.find(function (g) { return g.id === gid; });
      pfAddRecent(gid);
      pfToast((game ? game.title : "This game") + " launches in Phase 1B \u2014 playable games are next.");
    }
  });

  /* ---------- Navigation: mobile menu + search toggle ---------- */
  function initNav() {
    var burger = document.getElementById("nav-burger");
    var mobileMenu = document.getElementById("mobile-menu");
    if (burger && mobileMenu) {
      burger.addEventListener("click", function () {
        var open = mobileMenu.classList.toggle("open");
        burger.setAttribute("aria-expanded", open);
        document.body.style.overflow = open ? "hidden" : "";
      });
      mobileMenu.querySelectorAll("a, button").forEach(function (el) {
        el.addEventListener("click", function () {
          mobileMenu.classList.remove("open");
          document.body.style.overflow = "";
        });
      });
    }

    var searchToggle = document.getElementById("nav-search-toggle");
    var searchWrap = document.getElementById("nav-search-wrap");
    var searchInput = document.getElementById("nav-search-input");
    if (searchToggle && searchWrap && searchInput) {
      searchToggle.addEventListener("click", function () {
        var open = searchWrap.classList.toggle("open");
        if (open) { setTimeout(function () { searchInput.focus(); }, 50); }
      });
      searchInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter" && searchInput.value.trim()) {
          window.location.href = "discover.html?q=" + encodeURIComponent(searchInput.value.trim());
        }
      });
    }

    var marketplaceLinks = document.querySelectorAll("[data-coming-soon]");
    marketplaceLinks.forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        pfComingSoon(el.getAttribute("data-coming-soon") || "Marketplace");
      });
    });

    /* Highlight active nav link */
    var here = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-link[data-page]").forEach(function (link) {
      if (link.getAttribute("data-page") === here) link.classList.add("active");
    });
  }

  /* ---------- Ember particles for hero ---------- */
  function spawnEmbers(container, count) {
    if (!container) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (var i = 0; i < count; i++) {
      var p = document.createElement("span");
      p.className = "ember-particle";
      p.style.left = (Math.random() * 100) + "%";
      p.style.bottom = (Math.random() * 20) + "px";
      p.style.animationDelay = (Math.random() * 6) + "s";
      p.style.animationDuration = (5 + Math.random() * 3) + "s";
      container.appendChild(p);
    }
  }
  window.pfSpawnEmbers = spawnEmbers;

  document.addEventListener("DOMContentLoaded", initNav);
})();
