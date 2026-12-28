document.addEventListener("DOMContentLoaded", function () {
  // Mobile navigation
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "मेन्यू बंद करा" : "मेन्यू उघडा");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "मेन्यू उघडा");
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "मेन्यू उघडा");
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 700) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "मेन्यू उघडा");
      }
    });
  }

  // Footer year
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
});


/* Marathi / English language switcher */
(function () {
  window.googleTranslateElementInit = function () {
    if (window.google && window.google.translate) {
      new google.translate.TranslateElement({
        pageLanguage: "mr",
        includedLanguages: "mr,en",
        autoDisplay: false
      }, "google_translate_element");
    }
  };

  function loadGoogleTranslate() {
    if (document.getElementById("google-translate-script")) return;
    var script = document.createElement("script");
    script.id = "google-translate-script";
    script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    document.head.appendChild(script);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var controls = document.querySelectorAll(".language-switch [data-lang]");
    if (!controls.length) return;
    loadGoogleTranslate();
    controls.forEach(function (button) {
      button.addEventListener("click", function () {
        var lang = button.getAttribute("data-lang");
        var attempts = 0;
        var timer = window.setInterval(function () {
          var select = document.querySelector(".goog-te-combo");
          attempts += 1;
          if (select) {
            select.value = lang;
            select.dispatchEvent(new Event("change"));
            window.clearInterval(timer);
          } else if (attempts >= 30) {
            window.clearInterval(timer);
            alert("Language service is still loading. Please try again.");
          }
        }, 300);
      });
    });
  });
})();
