
(function () {
  "use strict";
  try {
    if (typeof DESTINATIONS === "undefined" || typeof LEVELS === "undefined") { return; }

    var examples = document.getElementById("example-table");
    if (examples) {
      var head = "<tr><th scope=\"col\">Destination</th>" + LEVELS.map(function (l) { return "<th scope=\"col\">" + l.label + "</th>"; }).join("") + "</tr>";
      var body = DESTINATIONS.map(function (d) {
        return "<tr><th scope=\"row\">" + d.name + "</th>" + LEVELS.map(function (l) { return "<td>" + formatMoney(d[l.key] * 7) + "</td>"; }).join("") + "</tr>";
      }).join("");
      examples.querySelector("thead").innerHTML = head;
      examples.querySelector("tbody").innerHTML = body;
    }

    
    var form = document.getElementById("calc-form");
    var place = document.getElementById("calc-destination");
    var level = document.getElementById("calc-level");
    var days = document.getElementById("calc-days");
    var people = document.getElementById("calc-travelers");
    var result = document.getElementById("calc-result");
    if (!form || !place || !level || !days || !people || !result) { return; }

    place.innerHTML = DESTINATIONS.map(function (d) { return '<option value="' + d.id + '">' + d.name + '</option>'; }).join("");
    level.innerHTML = LEVELS.map(function (l) { return '<option value="' + l.key + '">' + l.label + '</option>'; }).join("");

    function calculate() {
      var d = DESTINATIONS.filter(function (item) { return item.id === place.value; })[0];
      var numDays = parseInt(days.value, 10);
      var numPeople = parseInt(people.value, 10);
      if (!d || !(numDays >= 1 && numDays <= 90) || !(numPeople >= 1 && numPeople <= 10)) {
        result.textContent = "Enter 1 to 90 days and 1 to 10 travelers.";
        return;
      }
      var perDay = d[level.value];
      var total = perDay * numDays * numPeople;
      result.textContent = "Estimated total: " + formatMoney(total) + " (" + formatMoney(perDay) + " x " + numDays + " days x " + numPeople + " traveler(s), flights not included).";
    }

    form.addEventListener("submit", function (event) { event.preventDefault(); calculate(); });
    form.addEventListener("input", calculate);
    calculate();
  } catch (error) {
    console.error("trips.js problem:", error);
  }
})();
