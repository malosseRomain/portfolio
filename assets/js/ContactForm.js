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

    const isSuccess =
      response.ok && (data.success === "true" || data.success === true);
    const needsActivation =
      typeof data.message === "string" &&
      data.message.toLowerCase().indexOf("activation") !== -1;

    if (isSuccess || needsActivation) {
      if (nameEl) nameEl.value = "";
      if (emailEl) emailEl.value = "";
      if (subjectEl) subjectEl.value = "";
      if (messageEl) messageEl.value = "";

      if (contactSuccessMessage) {
        if (needsActivation) {
          contactSuccessMessage.textContent =
            lang === "en"
              ? "Message submitted! (First-time setup: an activation email has just been sent to romain.malosse43@icloud.com — click 'Activate Form' once to receive all future messages directly)."
              : "Message transmis ! (Première utilisation : un e-mail d’activation vient d’être envoyé sur romain.malosse43@icloud.com — cliquez une seule fois sur « Activate Form » pour activer la réception directe).";
        } else {
          contactSuccessMessage.textContent =
            lang === "en"
              ? "Your message has been sent directly! I will get back to you shortly."
              : "Votre message a bien été envoyé ! Je vous répondrai dans les plus brefs délais.";
        }
        contactSuccessMessage.style.display = "block";
        setTimeout(function () {
          contactSuccessMessage.style.display = "none";
        }, 9000);
      }
    } else {
      throw new Error(data.message || "Form submission error");
    }
  } catch (err) {
    if (contactErrorMessage) {
      contactErrorMessage.style.display = "block";
      setTimeout(function () {
        contactErrorMessage.style.display = "none";
      }, 7000);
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
