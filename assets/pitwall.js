(function () {
  function initPitWall() {
    var imgs = Array.prototype.slice.call(document.querySelectorAll('img'));
    var workImg = null;
    var proofImg = null;

    for (var i = 0; i < imgs.length; i++) {
      var alt = (imgs[i].getAttribute('alt') || '').toLowerCase();
      if (!workImg && (alt.indexOf('build') !== -1 || alt.indexOf('work') !== -1)) {
        workImg = imgs[i];
      }
      if (!proofImg && (alt.indexOf('ieee') !== -1 || alt.indexOf('proof') !== -1)) {
        proofImg = imgs[i];
      }
    }

    if (!workImg && !proofImg) return false;

    if (workImg && !workImg.dataset.pitwallDone) {
      workImg.dataset.pitwallDone = '1';
      workImg.src = './assets/offtrack-lab.jpg';
      workImg.style.transition = 'transform 0.25s ease-out, filter 0.35s ease';
      workImg.style.filter = 'grayscale(0%) contrast(1.06)';

      var workBox = workImg.parentElement;
      if (workBox) {
        workBox.style.position = 'relative';
        workBox.style.perspective = '900px';
        workBox.style.border = '1px solid rgba(209, 255, 0, 0.45)';
        workBox.style.boxShadow = '0 24px 60px rgba(0, 0, 0, 0.28)';

        var badge = document.createElement('div');
        badge.textContent = 'SHIP COURT HQ · SIGNAL ATLAS · VOXBENTO';
        badge.style.cssText =
          'position:absolute;bottom:12px;left:12px;right:12px;padding:8px 10px;background:rgba(14,14,16,0.88);color:#d1ff00;font-family:monospace;font-size:11px;letter-spacing:0.08em;border-left:3px solid #d1ff00;pointer-events:none;';
        workBox.appendChild(badge);

        workBox.addEventListener('mousemove', function (e) {
          var r = workBox.getBoundingClientRect();
          var rx = ((e.clientY - r.top) / r.height - 0.5) * -10;
          var ry = ((e.clientX - r.left) / r.width - 0.5) * 10;
          workImg.style.transform =
            'perspective(900px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) scale(1.04)';
        });
        workBox.addEventListener('mouseleave', function () {
          workImg.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)';
        });
      }
    }

    if (proofImg && !proofImg.dataset.pitwallDone) {
      proofImg.dataset.pitwallDone = '1';
      var deck = [
        './assets/flip-the-switch-2026.jpg',
        './assets/aether-hackconquest-2026.jpg',
        './assets/amd-ai-devmaster-2026.jpg',
      ];
      var idx = 0;
      proofImg.src = deck[0];
      proofImg.style.transition = 'transform 0.35s cubic-bezier(0.22,1,0.36,1)';
      proofImg.style.filter = 'grayscale(0%)';
      proofImg.style.objectFit = 'cover';

      var proofBox = proofImg.parentElement;
      if (proofBox) {
        proofBox.style.position = 'relative';
        proofBox.style.cursor = 'pointer';
        proofBox.style.border = '1px solid rgba(209, 255, 0, 0.45)';
        proofBox.style.boxShadow =
          '10px 10px 0px rgba(209,255,0,0.22), 20px 20px 0px rgba(17,17,19,0.25)';

        var hint = document.createElement('div');
        hint.textContent = 'CLICK TO CYCLE CERTIFICATES (1/3)';
        hint.style.cssText =
          'position:absolute;bottom:12px;left:12px;padding:6px 10px;background:#d1ff00;color:#0e0e10;font-family:monospace;font-size:11px;font-weight:700;pointer-events:none;';
        proofBox.appendChild(hint);

        proofBox.addEventListener('mouseenter', function () {
          proofImg.style.transform = 'scale(1.03) rotate(-1.5deg)';
        });
        proofBox.addEventListener('mouseleave', function () {
          proofImg.style.transform = 'scale(1) rotate(0deg)';
        });
        proofBox.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          idx = (idx + 1) % deck.length;
          proofImg.src = deck[idx];
          hint.textContent = 'CLICK TO CYCLE CERTIFICATES (' + (idx + 1) + '/3)';
        });
      }
    }

    return Boolean(workImg && proofImg);
  }

  var tries = 0;
  var timer = setInterval(function () {
    tries++;
    if (initPitWall() || tries > 40) {
      clearInterval(timer);
    }
  }, 250);
})();
