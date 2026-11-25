(function () {
  "use strict";

  /* -----------------------------------------------------------------------
     1. Mobile Navigation Toggle
     ----------------------------------------------------------------------- */
  var navToggle = document.querySelector(".ed-nav-toggle");
  var nav = document.getElementById("ed-primary-nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("is-open", !expanded);
    });
  }

  /* -----------------------------------------------------------------------
     2. Progressive Enhancement for News Chronicle on Homepage
     ----------------------------------------------------------------------- */
  var homeContent = document.querySelector(".ed-home-content");
  if (homeContent) {
    var items = homeContent.querySelectorAll("ul > li");
    items.forEach(function (li) {
      var strong = li.querySelector("strong");
      if (!strong) return;
      var html = li.innerHTML;
      var strongHtml = strong.outerHTML;
      var idx = html.indexOf(strongHtml);
      if (idx === -1) return;

      var prefix = html.slice(0, idx).trim();
      var rest = html.slice(idx + strongHtml.length).replace(/^\s*[—–-]\s*/, "");
      var dateLabel = strong.textContent.trim();

      li.innerHTML =
        '<div class="ed-chronicle-row">' +
        '<span class="ed-chronicle__date">' +
        (prefix ? '<span aria-hidden="true">' + prefix + "</span> " : "") +
        "<span>" + dateLabel + "</span>" +
        "</span>" +
        '<div class="ed-chronicle__body">' + rest + "</div>" +
        "</div>";
    });
  }

  /* -----------------------------------------------------------------------
     3. Publications Interactive Topic / Authorship Filter
     ----------------------------------------------------------------------- */
  var filterBtns = document.querySelectorAll("[data-pub-filter]");
  if (filterBtns.length > 0) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filter = btn.getAttribute("data-pub-filter");
        filterBtns.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });

        document.querySelectorAll(".ed-pub-year-group").forEach(function (group) {
          var visibleCount = 0;
          group.querySelectorAll(".ed-pub-item").forEach(function (item) {
            var tags = (item.getAttribute("data-tags") || "").split(/\s+/);
            var show = filter === "all" || tags.indexOf(filter) !== -1;
            item.style.display = show ? "" : "none";
            if (show) visibleCount++;
          });
          var countSpan = group.querySelector(".ed-pub-year span");
          if (countSpan && visibleCount > 0) {
            countSpan.textContent = visibleCount + (visibleCount === 1 ? " work" : " works");
          }
          group.style.display = visibleCount > 0 ? "" : "none";
        });
      });
    });
  }

  /* -----------------------------------------------------------------------
     4. Editorial Lightbox for Project Diagrams & Photos
     ----------------------------------------------------------------------- */
  var lightboxTriggers = document.querySelectorAll("[data-lightbox], .ed-figure-plate img");
  if (lightboxTriggers.length > 0) {
    var modal = document.createElement("div");
    modal.className = "ed-lightbox";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Image preview");
    modal.innerHTML =
      '<div class="ed-lightbox__dialog">' +
      '<img class="ed-lightbox__img" src="" alt="" />' +
      '<div class="ed-lightbox__bar">' +
      '<span class="ed-lightbox__caption"></span>' +
      '<button type="button" class="ed-ctrl-btn ed-lightbox__close">Close (Esc)</button>' +
      "</div>" +
      "</div>";
    document.body.appendChild(modal);

    var modalImg = modal.querySelector(".ed-lightbox__img");
    var modalCap = modal.querySelector(".ed-lightbox__caption");
    var closeBtn = modal.querySelector(".ed-lightbox__close");

    function openLightbox(src, caption) {
      modalImg.src = src;
      modalImg.alt = caption || "Preview";
      modalCap.textContent = caption || "";
      modal.classList.add("is-open");
    }

    function closeLightbox() {
      modal.classList.remove("is-open");
    }

    lightboxTriggers.forEach(function (el) {
      el.addEventListener("click", function (e) {
        var src = el.getAttribute("data-lightbox") || el.getAttribute("src") || el.getAttribute("href");
        if (!src) return;
        e.preventDefault();
        var cap = el.getAttribute("data-caption") || el.getAttribute("alt") || el.textContent.trim();
        openLightbox(src, cap);
      });
    });

    closeBtn.addEventListener("click", closeLightbox);
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeLightbox();
      }
    });
  }
})();
