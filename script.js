(function () {
  'use strict';

  var loader = document.getElementById('loader');
  var mainContent = document.getElementById('main-content');
  var countdownDigit = document.getElementById('countdown-digit');
  var copyEmail = document.getElementById('copy-email');
  var copyToast = document.getElementById('copy-toast');
  var backToTop = document.getElementById('back-to-top');
  var heroScroll = document.querySelector('.hero-scroll');
  var skillBarsAnimated = false;

  var countdownNumbers = ['5', '4', '3', '2', '1'];
  var currentIndex = 0;

  function runCountdown() {
    if (currentIndex < countdownNumbers.length) {
      countdownDigit.textContent = countdownNumbers[currentIndex];
      countdownDigit.classList.remove('shatter');
      void countdownDigit.offsetWidth;
      currentIndex++;

      if (currentIndex === countdownNumbers.length) {
        countdownDigit.classList.add('shatter');
        setTimeout(finishLoader, 500);
      } else {
        setTimeout(runCountdown, 800);
      }
    }
  }

  function finishLoader() {
    loader.classList.add('hidden');
    mainContent.classList.add('visible');
    document.body.style.overflow = '';

    setTimeout(function () {
      if (loader.parentNode) {
        loader.parentNode.removeChild(loader);
      }
    }, 800);
  }

  document.body.style.overflow = 'hidden';
  setTimeout(runCountdown, 400);

  var revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(function (el) {
    revealObserver.observe(el);
  });

  var skillsObserver = new IntersectionObserver(
    function (entries) {
      if (entries[0].isIntersecting && !skillBarsAnimated) {
        skillBarsAnimated = true;
        document.querySelectorAll('.skill-fill').forEach(function (bar) {
          var width = bar.getAttribute('data-width');
          setTimeout(function () {
            bar.style.width = width + '%';
          }, 100);
        });
      }
    },
    { threshold: 0.2 }
  );

  var skillsSection = document.getElementById('skills');
  if (skillsSection) {
    skillsObserver.observe(skillsSection);
  }

  if (copyEmail) {
    copyEmail.addEventListener('click', function () {
      var email = copyEmail.getAttribute('data-email');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          showCopyToast();
        }).catch(function () {
          fallbackCopy(email);
        });
      } else {
        fallbackCopy(email);
      }
    });
  }

  function fallbackCopy(text) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showCopyToast();
    } catch (e) {}
    document.body.removeChild(textarea);
  }

  function showCopyToast() {
    copyToast.classList.add('show');
    clearTimeout(copyToast._timeout);
    copyToast._timeout = setTimeout(function () {
      copyToast.classList.remove('show');
    }, 2000);
  }

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (heroScroll) {
    heroScroll.addEventListener('click', function () {
      var worksSection = document.getElementById('works');
      if (worksSection) {
        worksSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
})();
