// Clé publique Web3Forms (livraison instantanée via AWS SES vers romain.malosse43@icloud.com)
const WEB3FORMS_ACCESS_KEY = "b645dcaf-498f-4e15-a727-6e7b9ee9445b";

async function handleContactSubmit(event) {
  if (event) {
    event.preventDefault();
  }

  const nameEl = document.getElementById("name");
  const emailEl = document.getElementById("email");
  const subjectEl = document.getElementById("subject");
  const messageEl = document.getElementById("message");
  const honeyEl = document.getElementById("contactHoney");
  const submitBtn = document.getElementById("contactSubmitBtn");

  const name = nameEl ? nameEl.value.trim() : "";
  const email = emailEl ? emailEl.value.trim() : "";
  const subject = subjectEl ? subjectEl.value.trim() : "";
  const message = messageEl ? messageEl.value.trim() : "";
  const honey = honeyEl ? honeyEl.value.trim() : "";

  if (honey) {
    return;
  }

  const contactAlertMessage = document.getElementById("contactAlertMessage");
  const contactEmailAlert = document.getElementById("contactEmailAlert");
  const contactErrorMessage = document.getElementById("contactErrorMessage");
  const contactSuccessMessage = document.getElementById("contactSuccessMessage");

  [contactAlertMessage, contactEmailAlert, contactErrorMessage, contactSuccessMessage].forEach(
    function (el) {
      if (el) el.style.display = "none";
    }
  );

  if (!name || !email || !subject || !message) {
    if (contactAlertMessage) {
      contactAlertMessage.style.display = "block";
      setTimeout(function () {
        contactAlertMessage.style.display = "none";
      }, 5000);
    }
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    if (contactEmailAlert) {
      contactEmailAlert.style.display = "block";
      setTimeout(function () {
        contactEmailAlert.style.display = "none";
      }, 5000);
    }
    return;
  }

  const lang = localStorage.getItem("portfolio_lang") === "en" ? "en" : "fr";
  const originalBtnText = submitBtn ? submitBtn.textContent : "";

  const buildMailtoHref = function () {
    const bodyText = `Nom : ${name}\nEmail : ${email}\n\n${message}`;
    return (
      "mailto:romain.malosse43@icloud.com?subject=" +
      encodeURIComponent(`[Portfolio] ${subject}`) +
      "&body=" +
      encodeURIComponent(bodyText)
    );
  };

  if (!WEB3FORMS_ACCESS_KEY && window.location.protocol === "file:") {
    if (contactErrorMessage) {
      contactErrorMessage.innerHTML =
        lang === "en"
          ? 'Direct email sending requires a web server (<code>http://localhost</code> or GitHub Pages). <a href="' +
            buildMailtoHref() +
            '"><b>Click here to send via your mail app</b></a>.'
          : 'L’envoi direct nécessite un serveur web (<code>http://localhost</code> ou GitHub Pages). <a href="' +
            buildMailtoHref() +
            '"><b>Cliquez ici pour ouvrir directement votre client mail pré-rempli</b></a>.';
      contactErrorMessage.style.display = "block";
    }
    return;
  }

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = lang === "en" ? "Sending..." : "Envoi en cours...";
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(function () {
    controller.abort();
  }, 10000);

  try {
    let response;
    if (WEB3FORMS_ACCESS_KEY) {
      // Primary: Web3Forms (AWS SES infrastructure, instant <500ms delivery to @icloud.com)
      response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          from_name: "Portfolio Romain Malosse",
          name: name,
          email: email,
          replyto: email,
          subject: `[Portfolio] ${subject}`,
          message: message
        })
      });
    } else {
      // Fallback: FormSubmit using standard FormData (without _replyto conflict)
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("_subject", "Portfolio - " + subject);
      formData.append("message", message);
      formData.append("_captcha", "false");

      response = await fetch("https://formsubmit.co/ajax/romain.malosse43@icloud.com", {
        method: "POST",
        headers: {
          "Accept": "application/json"
        },
        signal: controller.signal,
        body: formData
      });
    }

    clearTimeout(timeoutId);

    const data = await response.json().catch(function () {
      return {};
    });

    const msgLower = typeof data.message === "string" ? data.message.toLowerCase() : "";
    const isSuccess =
      response.ok && (data.success === "true" || data.success === true);
    const needsActivation = msgLower.indexOf("activat") !== -1;

    if (isSuccess || needsActivation) {
      if (nameEl) nameEl.value = "";
      if (emailEl) emailEl.value = "";
      if (subjectEl) subjectEl.value = "";
      if (messageEl) messageEl.value = "";

      if (contactSuccessMessage) {
        if (needsActivation) {
          contactSuccessMessage.textContent =
            lang === "en"
              ? "Message submitted! Check your iCloud inbox & Spam folder for an email from FormSubmit and click 'Activate Form' once."
              : "Message transmis ! Vérifiez votre boîte iCloud (et vos Indésirables) et cliquez une seule fois sur « Activate Form » dans le mail de FormSubmit.";
        } else {
          contactSuccessMessage.textContent =
            lang === "en"
              ? "Your message has been sent directly! I will get back to you shortly."
              : "Votre message a bien été envoyé ! Je vous répondrai dans les plus brefs délais.";
        }
        contactSuccessMessage.style.display = "block";
        setTimeout(function () {
          contactSuccessMessage.style.display = "none";
        }, 12000);
      }
    } else {
      throw new Error(data.message || "HTTP " + response.status);
    }
  } catch (err) {
    clearTimeout(timeoutId);
    if (contactErrorMessage) {
      const isTimeout = err && err.name === "AbortError";
      const detail = isTimeout
        ? (lang === "en" ? " (SMTP relay timeout)" : " (délai dépassé du serveur relais)")
        : err && err.message
          ? " (" + err.message + ")"
          : "";
      contactErrorMessage.innerHTML =
        lang === "en"
          ? 'The third-party mail relay returned an error' +
            detail +
            '. <a href="' +
            buildMailtoHref() +
            '"><b>Click here to send your pre-filled email directly</b></a>.'
          : 'Le serveur relais d’e-mail est temporairement indisponible' +
            detail +
            '. <a href="' +
            buildMailtoHref() +
            '"><b>Cliquez ici pour m’envoyer directement votre message pré-rempli</b></a>.';
      contactErrorMessage.style.display = "block";
    }
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent =
        lang === "en" ? "Send Message" : (originalBtnText || "Envoyer le message");
    }
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", handleContactSubmit);
  }
});

function deleteTextContactForm() {
  handleContactSubmit();
}
