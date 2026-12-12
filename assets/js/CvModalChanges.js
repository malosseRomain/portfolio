function changeCvLanguage(language) {
  const cvImg = document.getElementById('cvImage');
  const downloadLink = document.getElementById('downloadCvLink');
  const btnFr = document.getElementById('btnFr');
  const btnEn = document.getElementById('btnEn');

  if (!cvImg || !downloadLink || !btnFr || !btnEn) {
    return;
  }

  let imageUrl, downloadUrl;
  if (language === 'en') {
    imageUrl = 'assets/img/Resume.jpg';
    downloadUrl = 'assets/img/Resume.pdf';
    btnEn.classList.remove('btn-secondary');
    btnEn.classList.add('btn-primary');
    btnFr.classList.remove('btn-primary');
    btnFr.classList.add('btn-secondary');
  } else {
    imageUrl = 'assets/img/CV.jpg';
    downloadUrl = 'assets/img/CV.pdf';
    btnFr.classList.remove('btn-secondary');
    btnFr.classList.add('btn-primary');
    btnEn.classList.remove('btn-primary');
    btnEn.classList.add('btn-secondary');
  }

  cvImg.src = imageUrl;
  downloadLink.href = downloadUrl;
}

document.addEventListener('DOMContentLoaded', function () {
  const btnFr = document.getElementById('btnFr');
  const btnEn = document.getElementById('btnEn');

  if (btnFr) {
    btnFr.addEventListener('click', function () {
      changeCvLanguage('fr');
    });
  }

  if (btnEn) {
    btnEn.addEventListener('click', function () {
      changeCvLanguage('en');
    });
  }

  const savedLang = localStorage.getItem('portfolio_lang') || 'fr';
  changeCvLanguage(savedLang);
});
