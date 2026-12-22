// Google Analytics 4 for greetfront.com. This file is the ONE place the measurement id and the event names live;
// pages only load /analytics.js. What it does is disclosed on /privacy (section 2) and /security: keep them in step.
// - Runs only on the live site (never on a local copy), and not at all when the browser sends "Do Not Track" or
//   Global Privacy Control.
// - Advertising features are off everywhere. In the EEA, the UK and Switzerland analytics storage defaults to "denied",
//   so no analytics cookies are set there (this site has no consent banner to ask with).
(function () {
  var ID = "G-E4BMWMDEH3";
  var EVENT_EMAIL = "contact_email_click", EVENT_CALL = "demo_line_click";
  var NO_COOKIE_REGIONS = ["AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT",
    "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH"];
  var host = location.hostname;
  if (host !== "greetfront.com" && host !== "www.greetfront.com") return;
  var dnt = navigator.doNotTrack || window.doNotTrack || navigator.msDoNotTrack;  // older browsers: other homes, "yes"
  if (dnt === "1" || dnt === "yes" || navigator.globalPrivacyControl) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied", region: NO_COOKIE_REGIONS });
  gtag("js", new Date());
  gtag("config", ID, { allow_google_signals: false, allow_ad_personalization_signals: false });

  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
  document.head.appendChild(s);

  // The two actions this site exists for. Only the link's own label is sent (for example "blog callback speed"),
  // never anything the visitor types.
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var href = a.getAttribute("href"), scheme = href.slice(0, 7).toLowerCase();
    if (scheme === "mailto:") {
      var label = "none";
      try { var m = /subject=[^&]*?\(([^)]*)\)/.exec(decodeURIComponent(href)); if (m) label = m[1]; } catch (err) { /* odd link: still count it */ }
      gtag("event", EVENT_EMAIL, { link_label: label });
    } else if (scheme.indexOf("tel:") === 0) {
      gtag("event", EVENT_CALL, {});
    }
  });
})();
