
(function () {
  "use strict";
  try {
    var list = document.getElementById("destination-list");
    var search = document.getElementById("search-input");
    var sort = document.getElementById("sort-select");
    var message = document.getElementById("result-message");
    if (!list || !search || !sort || !message || typeof DESTINATIONS === "undefined") { return; }

    function cardHtml(d) {
      return '<div class="col-md-6 col-lg-4"><article class="dest-card"><h2 class="h4">' + d.name + '</h2>' +
        '<p class="note mb-0">' + d.country + '</p>' +
        '<h3 class="h6 mt-3">Mid-range day, per person</h3>' +
        '<dl class="cost-list">' +
        '<dt>Lodging</dt><dd>' + formatMoney(d.lodging) + '</dd>' +
        '<dt>Food</dt><dd>' + formatMoney(d.food) + '</dd>' +
        '<dt>Transport</dt><dd>' + formatMoney(d.transport) + '</dd>' +
        '<dt>Activities</dt><dd>' + formatMoney(d.activities) + '</dd>' +
        '<dt class="cost-total">Mid-range total</dt><dd class="cost-total">' + formatMoney(d.mid) + '</dd></dl>' +
        '<p class="mb-1"><strong>Budget:</strong> ' + formatMoney(d.budget) + ' a day</p>' +
        '<p class="mb-0"><strong>Luxury:</strong> ' + formatMoney(d.luxury) + ' a day</p></article></div>';
    }

    function render() {
      var text = search.value.trim().toLowerCase();
      var items = DESTINATIONS.filter(function (d) {
        return (d.name + " " + d.country).toLowerCase().indexOf(text) !== -1;
      });
      if (sort.value === "cheap") { items.sort(function (a, b) { return a.mid - b.mid; }); }
      else if (sort.value === "expensive") { items.sort(function (a, b) { return b.mid - a.mid; }); }
      else { items.sort(function (a, b) { return a.name.localeCompare(b.name); }); }

      list.innerHTML = items.map(cardHtml).join("");
      message.textContent = items.length === 0 ? "No destinations match your search." : items.length + " destination(s) shown.";
    }

    search.addEventListener("input", render);
    sort.addEventListener("change", render);
    render();
  } catch (error) {
    console.error("destinations.js problem:", error);
  }
})();
