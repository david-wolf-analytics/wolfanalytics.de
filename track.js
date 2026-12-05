/* Wolf Analytics – Klick-Tracking für Kontaktwege.
   Schreibt nur in den dataLayer. Ob daraus Daten an Google gehen, entscheidet der
   Google Tag Manager, der erst nach Einwilligung geladen wird (siehe consent.js).
   GTM: Trigger "Benutzerdefiniertes Ereignis" = contact_click,
   Variablen aus dem dataLayer: contact_type, link_url, link_location. */
(function () {
  window.dataLayer = window.dataLayer || [];
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a") : null;
    if (!a) return;
    var href = a.getAttribute("href") || "";
    var type = a.getAttribute("data-track") || "";
    if (!type) {
      if (href.indexOf("mailto:") === 0) type = "email";
      else if (href.indexOf("linkedin.com") > -1) type = "linkedin";
      else if (href.indexOf("malt.de") > -1) type = "malt";
      else return;
    }
    var section = a.closest("section, header, footer");
    window.dataLayer.push({
      event: "contact_click",
      contact_type: type,
      link_url: href.split("?")[0],
      link_location: section ? (section.getAttribute("data-section") || section.tagName.toLowerCase()) : "page"
    });
  }, true);
})();
