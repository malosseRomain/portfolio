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

  // Helper to build a pre-filled mailto link so no message is ever lost
  const buildMailtoHref = function () {
    const bodyText = `Nom : ${name}\nEmail : ${email}\n\n${message}`;
    return (
      "mailto:romain.malosse43@icloud.com?subject=" +
      encodeURIComponent(`[Portfolio] ${subject}`) +
      "&body=" +
      encodeURIComponent(bodyText)
    );
  };

  // FormSubmit blocks requests originating from local file:// URLs (Origin: null)
  if (window.location.protocol === "file:") {
    if (contactErrorMessage) {
      contactErrorMessage.innerHTML =
        lang === "en"
          ? 'Direct email sending requires a web server (<code>http://localhost</code> or GitHub Pages) — FormSubmit blocks local <code>file://</code> pages. Test via Live Server / <code>python -m http.server</code>, or <a href="' +
            buildMailtoHref() +
            '"><b>click here to send via your mail app</b></a>.'
          : 'L’envoi direct nécessite d’ouvrir le site via un serveur web (<code>http://localhost</code>, Live Server ou GitHub Pages) : le service FormSubmit bloque les fichiers ouverts en local (<code>file://</code>). <a href="' +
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

  try {
    const response = await fetch("https://formsubmit.co/ajax/romain.malosse43@icloud.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        name: name,
        email: email,
        _replyto: email,
        _subject: `[Portfolio] ${subject}`,
        subject: subject,
        message: message,
        _template: "table",
        _captcha: "false"
      })
    });

    const data = await response.json().catch(function () {
      return {};
    });

    const msgLower = typeof data.message === "string" ? data.message.toLowerCase() : "";
    const isSuccess =
      response.ok && (data.success === "true" || data.success === true);
    const needsActivation = msgLower.indexOf("activat") !== -1;
    const isFileServerError = msgLower.indexOf("web server") !== -1 || msgLower.indexOf("html files") !== -1;

    if (isSuccess || needsActivation) {
      if (nameEl) nameEl.value = "";
      if (emailEl) emailEl.value = "";
      if (subjectEl) subjectEl.value = "";
      if (messageEl) messageEl.value = "";

      if (contactSuccessMessage) {
        if (needsActivation) {
          contactSuccessMessage.textContent =
            lang === "en"
              ? "Message submitted! (First-time setup for this domain: check your iCloud inbox & Spam folder for an email from FormSubmit and click 'Activate Form' once to activate direct delivery)."
              : "Message transmis ! (Première utilisation sur ce domaine : vérifiez votre boîte iCloud ainsi que vos Courriers indésirables / Spams et cliquez une seule fois sur « Activate Form » dans le mail de FormSubmit pour activer la réception directe).";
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
    } else if (isFileServerError) {
      throw new Error("WEBSERVER_REQUIRED");
    } else {
      throw new Error(data.message || "Form submission error");
    }
  } catch (err) {
    if (contactErrorMessage) {
      if (err && err.message === "WEBSERVER_REQUIRED") {
        contactErrorMessage.innerHTML =
          lang === "en"
            ? 'FormSubmit requires an HTTP/HTTPS web server (Live Server or GitHub Pages) and rejects local HTML files. <a href="' +
              buildMailtoHref() +
              '"><b>Click here to send via your mail client</b></a>.'
            : 'FormSubmit exige un serveur HTTP/HTTPS (Live Server, localhost ou GitHub Pages) et refuse les fichiers HTML locaux. <a href="' +
              buildMailtoHref() +
              '"><b>Cliquez ici pour envoyer via votre messagerie</b></a>.';
      } else {
        const detail = err && err.message && err.message !== "Failed to fetch" ? " (" + err.message + ")" : "";
        contactErrorMessage.innerHTML =
          lang === "en"
            ? 'Could not reach the mail relay' +
              detail +
              ' (check if an adblocker/Brave Shields is blocking formsubmit.co, or <a href="' +
              buildMailtoHref() +
              '"><b>click here to email me directly with your pre-filled message</b></a>).'
            : 'Impossible de joindre le relais d’envoi' +
              detail +
              ' (un bloqueur de pub / Brave Shields peut bloquer <code>formsubmit.co</code>, ou <a href="' +
              buildMailtoHref() +
              '"><b>cliquez ici pour m’envoyer directement votre message pré-rempli</b></a>).';
      }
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
