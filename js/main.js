(function () {
  "use strict";
  try {
    if (typeof DESTINATIONS === "undefined" || typeof SITE === "undefined") { return; }

    document.querySelectorAll("[data-site-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
    document.querySelectorAll("[data-site-author]").forEach(function (el) { el.textContent = SITE.author; });

    var ruler = document.getElementById("cost-ruler");
    if (ruler) {
      var sorted = DESTINATIONS.slice().sort(function (a, b) { return a.mid - b.mid; });
      var biggest = sorted[sorted.length - 1].mid;
      ruler.innerHTML = sorted.map(function (d) {
        var width = Math.round((d.mid / biggest) * 100);
        return '<div class="ruler-row"><span>' + d.name + '</span>' +
          '<div class="ruler-bar" style="width:' + width + '%"></div>' +
          '<span class="ruler-value">' + formatMoney(d.mid) + '</span></div>';
      }).join("");
      var range = document.getElementById("home-range");
      if (range) {
        range.textContent = "Mid-range travel in this guide runs from " + formatMoney(sorted[0].mid) + " a day in " + sorted[0].name +
          " to " + formatMoney(biggest) + " a day in " + sorted[sorted.length - 1].name + ", per person, flights not included.";
      }
    }

    // Home and Trips pages: the three trip levels
    var levels = document.getElementById("level-cards");
    if (levels) {
      levels.innerHTML = LEVELS.map(function (l) {
        return '<div class="col-md-4"><div class="info-card"><h3 class="h5">' + l.label + '</h3><p class="mb-0">' + l.text + '</p></div></div>';
      }).join("");
    }

    var tips = document.getElementById("best-time-list");
    if (tips) {
      tips.innerHTML = DESTINATIONS.map(function (d) {
        return '<div class="col-md-6"><div class="info-card"><h3 class="h5">' + d.name + ', ' + d.country + '</h3>' +
          '<p><strong>Best time to visit:</strong> ' + d.bestTime + '</p>' +
          '<p class="mb-0"><strong>Save money:</strong> ' + d.saveTip + '</p></div></div>';
      }).join("");
    }

    var gallery = document.getElementById("gallery-sections");
    if (gallery) {
      gallery.innerHTML = DESTINATIONS.map(function (d) {
        var figures = d.photos.map(function (p) {
          return '<div class="col-md-6"><figure class="mb-0"><img class="gallery-img" src="' + p.file + '" alt="' + p.alt + '" loading="lazy">' +
            '<figcaption class="note">' + d.name + ', ' + d.country + '</figcaption></figure></div>';
        }).join("");
        return '<section class="mb-5" aria-labelledby="g-' + d.id + '"><h2 id="g-' + d.id + '" class="h3">' + d.name + '</h2><div class="row g-3">' + figures + '</div></section>';
      }).join("");
    }

    document.querySelectorAll("img.gallery-img").forEach(function (img) {
      function showMissing() {
        var note = document.createElement("p");
        note.className = "image-missing";
        note.textContent = "Photo not found: " + img.getAttribute("src");
        img.replaceWith(note);
      }
      if (img.complete && img.naturalWidth === 0) { showMissing(); }
      else { img.addEventListener("error", showMissing); }
    });
  } catch (error) {
    console.error("main.js problem:", error);
  }
})();
