(function () {
  const measurementId = window.TERO_GA4_MEASUREMENT_ID;
  const validMeasurementId = /^(G-|GTM-)[A-Z0-9]+$/.test(measurementId || "");
  let analyticsConsent = "";
  let gtag;

  window.trackTeroEvent = function (eventName, parameters) {
    if (typeof gtag !== "function" || analyticsConsent !== "accepted") return;
    gtag("event", eventName, parameters || {});
  };

  if (!validMeasurementId) return;

  try {
    analyticsConsent = localStorage.getItem("teroAnalyticsConsent") || "";
  } catch (error) {
    console.error("Não foi possível ler a preferência de análise da TERO.", error);
    return;
  }

  function loadAnalytics() {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    gtag = window.gtag;
    gtag("js", new Date());
    gtag("config", measurementId, { send_page_view: true });

    const tag = document.createElement("script");
    tag.async = true;
    tag.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    tag.onerror = function () {
      console.error("Não foi possível carregar o Google Analytics 4.");
    };
    document.head.append(tag);
  }

  function saveConsent(value) {
    try {
      localStorage.setItem("teroAnalyticsConsent", value);
    } catch (error) {
      console.error("Não foi possível guardar a preferência de análise da TERO.", error);
      return;
    }

    analyticsConsent = value;
    document.getElementById("analyticsConsentBanner").remove();
    if (value === "accepted") loadAnalytics();
  }

  if (analyticsConsent === "accepted") {
    loadAnalytics();
  } else if (analyticsConsent !== "rejected") {
    const privacyPath = window.location.pathname.includes("/blog/")
      ? "../privacidade.html#cookies"
      : "privacidade.html#cookies";
    const banner = document.createElement("section");
    banner.id = "analyticsConsentBanner";
    banner.className = "analytics-consent-banner";
    banner.setAttribute("aria-label", "Preferências de cookies de análise");
    banner.innerHTML = `
      <p>Com a tua autorização, o Google Analytics mede a utilização do site. A escolha fica guardada neste navegador e pode ser alterada ao limpar os dados locais. Consulta a <a href="${privacyPath}">política de cookies</a>.</p>
      <div>
        <button type="button" class="btn btn-primary" data-analytics-choice="accepted">Aceitar análise</button>
        <button type="button" class="btn btn-outline" data-analytics-choice="rejected">Rejeitar</button>
      </div>
    `;
    document.body.append(banner);
    banner.querySelectorAll("[data-analytics-choice]").forEach((button) => {
      button.addEventListener("click", () => saveConsent(button.dataset.analyticsChoice));
    });
  }
})();
