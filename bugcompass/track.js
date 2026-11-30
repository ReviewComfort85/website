// Counts clicks on "Add to Chrome", "Add to Firefox" and "Get Pro" without cookies,
// without storage and without any third party. A click asks for one tiny static file
// on this same site (/bugcompass/c/<action>-<page>.txt); the request shows up in the
// Cloudflare dashboard (Analytics -> Traffic, top paths) for reviewcomfort85.com.
// Nothing about the visitor is sent: no id, no referrer, no query string.
// Skipped when the browser sends Do Not Track or Global Privacy Control.
(function () {
  if (navigator.doNotTrack === "1" || navigator.globalPrivacyControl) return;
  var page = (document.body && document.body.getAttribute("data-page")) || "home";
  var KINDS = [
    ["chromewebstore.google.com/detail/", "chrome"],
    ["addons.mozilla.org/", "firefox"],
    ["buy.reviewcomfort85.com", "pro"],
  ];
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var href = a.getAttribute("href") || "";
    for (var i = 0; i < KINDS.length; i++) {
      if (href.indexOf(KINDS[i][0]) !== -1) {
        try {
          fetch("/bugcompass/c/" + KINDS[i][1] + "-" + page + ".txt", {
            cache: "no-store",
            credentials: "omit",
            referrerPolicy: "no-referrer",
            keepalive: true,
          }).catch(function () {});
        } catch (err) {}
        return;
      }
    }
  });
})();
