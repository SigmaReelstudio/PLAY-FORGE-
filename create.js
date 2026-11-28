/* =========================================================
   PLAYFORGE — create.js
   Drives the creator dashboard: template picking, local
   project creation and a "My Projects" list, all stored in
   localStorage. No build/editor exists yet (Phase 1B+).
   ========================================================= */

(function () {
  "use strict";

  var TEMPLATES = {
    platformer: {
      label: "2D Platformer",
      icon: '<path d="M4 18h16M6 18v-4h4v4M14 18v-7h4v7" stroke="#fff" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
      bg: "linear-gradient(135deg, #2C8C4E, #0E4A2A)",
      desc: "Side-scrolling jump-and-run with tile-based levels."
    },
    runner: {
      label: "Endless Runner",
      icon: '<path d="M5 19l4-4 3 2 6-7" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="18" cy="8" r="1.6" fill="#fff"/>',
      bg: "linear-gradient(135deg, #8B5CF6, #3B82F6)",
      desc: "Auto-running obstacle dodger with climbing difficulty."
    },
    blank: {
      label: "Blank Project",
      icon: '<path d="M12 5v14M5 12h14" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>',
      bg: "linear-gradient(135deg, #6D28D9, #60A5FA)",
      desc: "Start from nothing and build your own structure."
    }
  };

  var selectedTemplate = null;

  function readProjects() {
    try { return JSON.parse(localStorage.getItem("pf_projects") || "[]"); }
    catch (e) { return []; }
  }
  function writeProjects(list) {
    try { localStorage.setItem("pf_projects", JSON.stringify(list)); } catch (e) { /* unavailable */ }
  }

  function renderTemplateGrid() {
    var grid = document.getElementById("template-grid");
    if (!grid) return;
    grid.innerHTML = Object.keys(TEMPLATES).map(function (key) {
      var t = TEMPLATES[key];
      return (
        '<button type="button" class="template-card" data-template="' + key + '">' +
          '<div class="template-icon" style="background:' + t.bg + '"><svg viewBox="0 0 24 24">' + t.icon + '</svg></div>' +
          '<h3>' + t.label + '</h3>' +
          '<p>' + t.desc + '</p>' +
        '</button>'
      );
    }).join("");

    grid.querySelectorAll(".template-card").forEach(function (card) {
      card.addEventListener("click", function () {
        grid.querySelectorAll(".template-card").forEach(function (c) { c.classList.remove("selected"); });
        card.classList.add("selected");
        selectedTemplate = card.getAttribute("data-template");
        var select = document.getElementById("project-template");
        if (select) select.value = selectedTemplate;
        clearError();
      });
    });
  }

  function clearError() {
    var err = document.getElementById("title-error");
    if (err) err.classList.remove("show");
  }

  function renderProjects() {
    var grid = document.getElementById("projects-grid");
    var empty = document.getElementById("projects-empty");
    if (!grid) return;
    var projects = readProjects();
    if (!projects.length) {
      grid.innerHTML = "";
      if (empty) empty.classList.remove("hidden");
      return;
    }
    if (empty) empty.classList.add("hidden");
    grid.innerHTML = projects.map(function (p) {
      var t = TEMPLATES[p.template] || TEMPLATES.blank;
      var date = new Date(p.created);
      return (
        '<div class="project-card" data-pid="' + p.id + '">' +
          '<div class="project-thumb" style="background:' + t.bg + '"><svg viewBox="0 0 24 24">' + t.icon + '</svg></div>' +
          '<div class="project-body">' +
            '<h3>' + p.title + '</h3>' +
            '<div class="template-label">' + t.label + ' \u00b7 created ' + date.toLocaleDateString() + '</div>' +
            '<div class="project-actions">' +
              '<button class="btn btn-secondary btn-sm" data-open="' + p.id + '">Open</button>' +
              '<button class="btn btn-ghost btn-sm" data-delete="' + p.id + '">Delete</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join("");
  }

  function initForm() {
    renderTemplateGrid();
    var form = document.getElementById("new-project-form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var titleInput = document.getElementById("project-title");
      var templateSelect = document.getElementById("project-template");
      var title = titleInput.value.trim();
      var template = selectedTemplate || templateSelect.value;

      if (!title) {
        document.getElementById("title-error").textContent = "Give your project a name to continue.";
        document.getElementById("title-error").classList.add("show");
        titleInput.focus();
        return;
      }
      if (!template) {
        pfToast("Choose a template to start your project.");
        return;
      }

      var projects = readProjects();
      projects.unshift({
        id: "proj_" + Date.now(),
        title: title,
        template: template,
        created: Date.now()
      });
      writeProjects(projects);

      titleInput.value = "";
      selectedTemplate = null;
      document.querySelectorAll(".template-card").forEach(function (c) { c.classList.remove("selected"); });
      clearError();
      renderProjects();
      pfToast("Project \"" + title + "\" created and saved locally.");
      document.getElementById("projects-section").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function initProjectActions() {
    var grid = document.getElementById("projects-grid");
    if (!grid) return;
    grid.addEventListener("click", function (e) {
      var openBtn = e.target.closest("[data-open]");
      var delBtn = e.target.closest("[data-delete]");
      if (openBtn) {
        pfToast("The visual editor arrives in a later phase \u2014 your project is saved and waiting.");
      }
      if (delBtn) {
        var id = delBtn.getAttribute("data-delete");
        var projects = readProjects().filter(function (p) { return p.id !== id; });
        writeProjects(projects);
        renderProjects();
        pfToast("Project deleted.");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initForm();
    initProjectActions();
    renderProjects();
  });
})();
