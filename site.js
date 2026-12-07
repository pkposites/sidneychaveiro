(() => {
  const productionHosts = new Set(["chaveirosidnei24horas.com.br", "www.chaveirosidnei24horas.com.br", "sidneychaveiro.netlify.app"]);
  const isProduction = productionHosts.has(window.location.hostname);
  const containerId = "GTM-K8VDPZK";
  const consentKey = "sidnei-cookie-consent";
  const panel = document.querySelector("#cookie-panel");
  const preferences = document.querySelector("#preferences-link");
  const dataLayer = window.dataLayer = window.dataLayer || [];
  let consent = "denied";
  let containerLoaded = false;

  function updateConsent(command, value) {
    function gtag() { dataLayer.push(arguments); }
    gtag("consent", command, {
      ad_storage: value,
      analytics_storage: value,
      ad_user_data: value,
      ad_personalization: "denied"
    });
  }

  function loadContainer() {
    if (containerLoaded) return;
    containerLoaded = true;
    dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtm.js?id=" + containerId;
    document.head.append(script);
  }

  function readConsent() {
    try { return localStorage.getItem(consentKey); }
    catch { return null; }
  }

  function applyConsent(value) {
    consent = value;
    updateConsent("update", value);
    if (value === "granted") loadContainer();
  }

  if (isProduction) {
    updateConsent("default", "denied");
    const saved = readConsent();
    preferences.hidden = false;
    if (saved === "granted") applyConsent(saved);
    panel.hidden = saved === "denied" || saved === "granted";
    panel.addEventListener("click", (event) => {
      const choice = event.target.closest("button[data-consent]");
      if (!choice) return;
      const value = choice.dataset.consent;
      try { localStorage.setItem(consentKey, value); }
      catch { /* The choice still applies to this page. */ }
      const focusWasInPanel = panel.contains(document.activeElement);
      if (consent === "granted" && value === "denied" && readConsent() === value) {
        applyConsent(value);
        window.location.reload();
        return;
      }
      applyConsent(value);
      panel.hidden = true;
      if (focusWasInPanel) preferences.focus();
    });
    preferences.addEventListener("click", () => {
      panel.hidden = !panel.hidden;
      if (!panel.hidden) panel.querySelector("button").focus();
    });
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-channel]");
    if (!link || (isProduction && consent !== "granted")) return;
    const channel = link.dataset.channel;
    dataLayer.push({
      event: channel === "whatsapp" ? "whatsapp_click" : "phone_click",
      contact_channel: channel,
      cta_position: link.dataset.position,
      service: link.dataset.service || "geral"
    });
  }, true);
})();

