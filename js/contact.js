
(function () {
  "use strict";
  try {
    var form = document.getElementById("contact-form");
    if (!form || typeof SITE === "undefined") { return; }
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = document.getElementById("contact-name").value.trim();
      var email = document.getElementById("contact-email").value.trim();
      var text = document.getElementById("contact-message").value.trim();
      var subject = "Message from " + name + " via " + SITE.name;
      var body = text + "\n\nFrom: " + name + " (" + email + ")";
      window.location.href = "mailto:" + SITE.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  } catch (error) {
    console.error("contact.js problem:", error);
  }
})();
