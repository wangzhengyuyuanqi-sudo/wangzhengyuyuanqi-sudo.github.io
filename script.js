(function () {
  'use strict';

  var scenes = document.querySelectorAll('.scene:not(.hero-scene)');
  var hero = document.getElementById('hero');
  if (hero) hero.classList.add('active');

  function updateSceneState(scene, ratio) {
    if (ratio > 0.35) {
      scene.classList.add('active');
      scene.classList.remove('leaving');
    } else if (ratio < 0.12) {
      scene.classList.remove('active', 'leaving');
    } else {
      scene.classList.add('leaving');
      scene.classList.remove('active');
    }
  }

  var sceneObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        updateSceneState(entry.target, entry.intersectionRatio);
      });
    },
    { threshold: [0, 0.1, 0.2, 0.35, 0.5, 0.65, 0.8] }
  );

  scenes.forEach(function (scene) {
    sceneObserver.observe(scene);
  });

  var statsAnimated = false;
  var statsObserver = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting && !statsAnimated) {
      statsAnimated = true;
      animateStats();
    }
  }, { threshold: 0.4 });

  var aboutSection = document.getElementById('about');
  if (aboutSection) statsObserver.observe(aboutSection);

  function animateStats() {
    var statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(function (el) {
      var target = parseInt(el.getAttribute('data-target'), 10);
      if (isNaN(target)) return;
      var start = 0;
      var duration = 2400;
      var startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var elapsed = timestamp - startTime;
        var progress = Math.min(elapsed / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 4);
        var current = Math.floor(start + (target - start) * eased);
        el.textContent = current.toLocaleString();
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target.toLocaleString();
      }

      requestAnimationFrame(step);
    });
  }

  var pipelineNodes = document.querySelectorAll('.pipeline-node');
  var stepMap = {
    '1': 'step-script',
    '2': 'step-assets',
    '3': 'step-storyboard',
    '4': 'step-video',
    '5': 'step-final'
  };

  pipelineNodes.forEach(function (node) {
    node.addEventListener('click', function () {
      var step = node.getAttribute('data-step');
      var targetId = stepMap[step];
      if (targetId) {
        var target = document.getElementById(targetId);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  var copyEmail = document.getElementById('copy-email');
  var copyToast = document.getElementById('copy-toast');

  if (copyEmail) {
    copyEmail.addEventListener('click', function () {
      var email = copyEmail.getAttribute('data-email');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(showCopyToast).catch(function () { fallbackCopy(email); });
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
    try { document.execCommand('copy'); showCopyToast(); } catch (e) {}
    document.body.removeChild(textarea);
  }

  function showCopyToast() {
    copyToast.classList.add('show');
    clearTimeout(copyToast._timeout);
    copyToast._timeout = setTimeout(function () {
      copyToast.classList.remove('show');
    }, 2000);
  }

  var backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
