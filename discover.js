/* =========================================================
   PLAYFORGE — discover.js
   Powers search, category filtering, sort tabs and the
   recently-played / favourites rails on discover.html.
   ========================================================= */

(function () {
  "use strict";

  var state = {
    query: "",
    category: "All",
    tab: "all" /* all | trending | popular | new | favourites */
  };

  function getParam(name) {
    var params = new URLSearchParams(window.location.search);
    return params.get(name) || "";
  }

  function matches(game) {
    var q = state.query.trim().toLowerCase();
    var matchesQuery = !q || game.title.toLowerCase().indexOf(q) > -1 || game.category.toLowerCase().indexOf(q) > -1;
    var matchesCategory = state.category === "All" || game.category === state.category;
    var matchesTab = true;
    if (state.tab === "trending") matchesTab = game.tag === "Trending";
    if (state.tab === "popular") matchesTab = game.tag === "Popular" || game.players > 10000;
    if (state.tab === "new") matchesTab = game.tag === "New";
    if (state.tab === "favourites") matchesTab = pfIsFavourite(game.id);
    return matchesQuery && matchesCategory && matchesTab;
  }

  function render() {
    var results = PF_GAMES.filter(matches);
    var grid = document.getElementById("discover-grid");
    pfRenderGrid(grid, results);

    var count = document.getElementById("result-count");
    if (count) {
      count.textContent = results.length + (results.length === 1 ? " game found" : " games found");
    }
  }

  function renderRecent() {
    var wrap = document.getElementById("recent-section");
    var grid = document.getElementById("recent-grid");
    if (!wrap || !grid) return;
    var ids = pfGetRecent();
    var games = ids.map(function (id) { return PF_GAMES.find(function (g) { return g.id === id; }); }).filter(Boolean);
    if (!games.length) { wrap.classList.add("hidden"); return; }
    wrap.classList.remove("hidden");
    grid.innerHTML = games.map(pfRenderCard).join("");
  }

  function buildCategoryPills() {
    var row = document.getElementById("category-row");
    if (!row) return;
    row.innerHTML = PF_CATEGORIES.map(function (c) {
      var active = c.name === state.category ? " active" : "";
      return '<button class="category-pill' + active + '" data-cat="' + c.name + '">' + pfIconSvg(c.icon) + '<span>' + c.name + '</span></button>';
    }).join("");
    row.querySelectorAll(".category-pill").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.category = btn.getAttribute("data-cat");
        row.querySelectorAll(".category-pill").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        render();
      });
    });
  }

  function initTabs() {
    var tabs = document.querySelectorAll(".tab-btn");
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (t) { t.classList.remove("active"); });
        tab.classList.add("active");
        state.tab = tab.getAttribute("data-tab");
        render();
      });
    });
  }

  function initSearch() {
    var input = document.getElementById("search-input");
    if (!input) return;
    input.value = state.query;
    input.addEventListener("input", function () {
      state.query = input.value;
      render();
    });
  }

  function initSort() {
    var sortSelect = document.getElementById("sort-select");
    if (!sortSelect) return;
    sortSelect.addEventListener("change", function () {
      var val = sortSelect.value;
      if (val === "players") PF_GAMES.sort(function (a, b) { return b.players - a.players; });
      if (val === "az") PF_GAMES.sort(function (a, b) { return a.title.localeCompare(b.title); });
      if (val === "default") PF_GAMES.sort(function (a, b) { return a.__order - b.__order; });
      render();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    PF_GAMES.forEach(function (g, i) { g.__order = i; });
    state.query = getParam("q");
    var catParam = getParam("category");
    if (catParam) state.category = catParam;

    buildCategoryPills();
    initTabs();
    initSearch();
    initSort();
    renderRecent();
    render();
  });
})();
