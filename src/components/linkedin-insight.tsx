import Script from "next/script";

const LINKEDIN_PARTNER_ID = "5653937";
const LINKEDIN_PARTNER_IDS = [LINKEDIN_PARTNER_ID, "11467729"];
const SIGNUP_CONVERSION_IDS = [
  33200417, // existing account
  33232041, // ROSE - PR4Robots Dec17 Registration
];

/**
 * LinkedIn Insight Tag (partner IDs 5653937 and 11467729) + PR4Robots webinar sign-up conversions (33200417, 33232041).
 * Arms on any form submit and fires the conversion on the first successful
 * POST (fetch or XHR) within 15 seconds. Loaded after hydration so it never
 * blocks first paint.
 */
export function LinkedInInsight() {
  return (
    <>
      <Script id="linkedin-insight" strategy="afterInteractive">
        {`
_linkedin_partner_id = "${LINKEDIN_PARTNER_ID}";
window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
${JSON.stringify(LINKEDIN_PARTNER_IDS)}.forEach(function (id) {
  if (window._linkedin_data_partner_ids.indexOf(id) === -1) {
    window._linkedin_data_partner_ids.push(id);
  }
});

(function (l) {
  if (!l) { window.lintrk = function (a, b) { window.lintrk.q.push([a, b]); }; window.lintrk.q = []; }
  if (document.querySelector('script[src*="insight.min.js"]')) return;
  var s = document.getElementsByTagName("script")[0];
  var b = document.createElement("script");
  b.type = "text/javascript"; b.async = true;
  b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
  s.parentNode.insertBefore(b, s);
})(window.lintrk);

(function () {
  var CONVERSION_IDS = ${JSON.stringify(SIGNUP_CONVERSION_IDS)}, WINDOW_MS = 15000, armedAt = 0, fired = false;

  function fire() {
    if (fired || !armedAt || Date.now() - armedAt > WINDOW_MS) return;
    fired = true;
    if (window.lintrk) CONVERSION_IDS.forEach(function (id) { window.lintrk('track', { conversion_id: id }); });
  }

  // Arm when either sign-up form is submitted
  document.addEventListener('submit', function () { armedAt = Date.now(); }, true);

  // Fire on a successful POST via fetch
  if (window.fetch) {
    var _fetch = window.fetch;
    window.fetch = function (input, init) {
      var p = _fetch.apply(this, arguments);
      var method = ((init && init.method) || (input && input.method) || 'GET').toUpperCase();
      if (method === 'POST') p.then(function (r) { if (r && r.ok) fire(); }).catch(function () {});
      return p;
    };
  }

  // Fire on a successful POST via XHR
  var _open = XMLHttpRequest.prototype.open, _send = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function (m) { this._liM = String(m).toUpperCase(); return _open.apply(this, arguments); };
  XMLHttpRequest.prototype.send = function () {
    var x = this;
    if (x._liM === 'POST') x.addEventListener('load', function () { if (x.status >= 200 && x.status < 300) fire(); });
    return _send.apply(this, arguments);
  };
})();
        `}
      </Script>
      <noscript>
        {LINKEDIN_PARTNER_IDS.map((pid) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={pid}
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src={`https://px.ads.linkedin.com/collect/?pid=${pid}&fmt=gif`}
          />
        ))}
      </noscript>
    </>
  );
}
