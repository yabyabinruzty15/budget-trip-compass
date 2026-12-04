
(function () {
  "use strict";
  try {
    var box = document.getElementById("compare-choices");
    var table = document.getElementById("compare-table");
    var message = document.getElementById("compare-message");
    var chartMessage = document.getElementById("chart-message");
    var canvas = document.getElementById("compare-chart");
    if (!box || !table || !message || typeof DESTINATIONS === "undefined") { return; }

    var chart = null;
    var colors = ["teal", "goldenrod", "crimson"];
    var MAX = 3;

    
    DESTINATIONS.forEach(function (d, index) {
      var wrap = document.createElement("div");
      wrap.className = "form-check";
      var input = document.createElement("input");
      input.type = "checkbox";
      input.className = "form-check-input";
      input.id = "pick-" + d.id;
      input.value = d.id;
      input.checked = index < MAX;
      var label = document.createElement("label");
      label.className = "form-check-label";
      label.htmlFor = input.id;
      label.textContent = d.name + ", " + d.country;
      wrap.appendChild(input);
      wrap.appendChild(label);
      box.appendChild(wrap);
      input.addEventListener("change", update);
    });

    
    function getPicks() {
      var ticked = box.querySelectorAll("input:checked");
      var picks = [];
      ticked.forEach(function (input) {
        var found = DESTINATIONS.filter(function (d) { return d.id === input.value; })[0];
        if (found) { picks.push(found); }
      });
      return picks;
    }

    
    var rows = [
      { label: "Budget total per day", get: function (d) { return formatMoney(d.budget); } },
      { label: "Mid-range total per day", get: function (d) { return formatMoney(d.mid); } },
      { label: "Luxury total per day", get: function (d) { return formatMoney(d.luxury); } },
      { label: "Mid-range lodging", get: function (d) { return formatMoney(d.lodging); } },
      { label: "Mid-range food", get: function (d) { return formatMoney(d.food); } },
      { label: "Mid-range transport", get: function (d) { return formatMoney(d.transport); } },
      { label: "Mid-range activities", get: function (d) { return formatMoney(d.activities); } },
      { label: "Best time to visit", get: function (d) { return d.bestTime; } }
    ];

    function drawTable(picks) {
      var head = "<tr><th scope=\"col\">Per person, per day (PHP)</th>" +
        picks.map(function (d) { return "<th scope=\"col\">" + d.name + "</th>"; }).join("") + "</tr>";
      var body = rows.map(function (row) {
        return "<tr><th scope=\"row\">" + row.label + "</th>" +
          picks.map(function (d) { return "<td>" + row.get(d) + "</td>"; }).join("") + "</tr>";
      }).join("");
      table.querySelector("thead").innerHTML = picks.length ? head : "";
      table.querySelector("tbody").innerHTML = body && picks.length ? body : "";
    }

    function drawChart(picks) {
      if (!canvas || !chartMessage) { return; }
      if (typeof Chart === "undefined") {
        chartMessage.textContent = "The chart could not load because Chart.js needs an internet connection. The table shows the same numbers.";
        return;
      }
      chartMessage.textContent = "";
      if (chart) { chart.destroy(); chart = null; }
      if (picks.length === 0) { return; }
      chart = new Chart(canvas, {
        type: "bar",
        data: {
          labels: ["Lodging", "Food", "Transport", "Activities"],
          datasets: picks.map(function (d, i) {
            return { label: d.name, data: [d.lodging, d.food, d.transport, d.activities].map(function (n) { return Math.round(n * PESO_RATE); }), backgroundColor: colors[i] };
          })
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: { y: { beginAtZero: true, title: { display: true, text: "Philippine pesos per person per day" } } }
        }
      });
    }

    function update() {
      var picks = getPicks();
      
      box.querySelectorAll("input").forEach(function (input) {
        input.disabled = !input.checked && picks.length >= MAX;
      });
      message.textContent = picks.length === 0 ? "Pick at least one destination." :
        picks.length >= MAX ? "You picked 3. Untick one to choose a different destination." : "You can pick up to 3.";
      drawTable(picks);
      drawChart(picks);
    }

    update();
  } catch (error) {
    console.error("compare.js problem:", error);
  }
})();
