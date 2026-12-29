(function () {
  var root = document.documentElement;
  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var coarsePointer = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

  if (prefersReducedMotion || coarsePointer) {
    return;
  }

  var cursor = document.createElement('div');
  cursor.className = 'glitter-cursor';
  cursor.setAttribute('aria-hidden', 'true');

  var colors = ['#ffffff', '#ffd4ef', '#ff8bc8', '#ff5fb8', '#c78cff', '#fff3a6', '#9ae9ff'];

  document.addEventListener('DOMContentLoaded', function () {
    document.body.appendChild(cursor);
    root.classList.add('js-cursor-active');
  });

  var lastX = window.innerWidth / 2;
  var lastY = window.innerHeight / 2;
  var sparkleCooldown = 0;
  var sparkleCount = 0;

  function moveCursor(x, y) {
    cursor.style.transform = 'translate3d(' + x + 'px, ' + y + 'px, 0)';
  }

  function createSparkle(x, y, spread, baseAngle) {
    var sparkle = document.createElement('span');
    sparkle.className = 'glitter-sparkle';

    var size = 4 + Math.random() * 9;
    var distance = spread + Math.random() * 18;
    var angle = baseAngle + (Math.random() - 0.5) * 1.8;
    var dx = Math.cos(angle) * distance + (Math.random() - 0.5) * 12;
    var dy = Math.sin(angle) * distance + (Math.random() - 0.5) * 12;
    var duration = 650 + Math.random() * 500;
    var rotate = (Math.random() * 240 + 120) * (Math.random() > 0.5 ? 1 : -1);
    var color = colors[sparkleCount % colors.length];

    sparkleCount += 1;

    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.setProperty('--sparkle-size', size + 'px');
    sparkle.style.setProperty('--sparkle-duration', duration + 'ms');
    sparkle.style.setProperty('--sparkle-dx', dx.toFixed(1) + 'px');
    sparkle.style.setProperty('--sparkle-dy', dy.toFixed(1) + 'px');
    sparkle.style.setProperty('--sparkle-rot', rotate.toFixed(1) + 'deg');
    sparkle.style.background = 'radial-gradient(circle, rgba(255,255,255,1) 0%, ' + color + ' 42%, rgba(255,255,255,0) 78%)';
    sparkle.style.boxShadow = '0 0 8px ' + color + ', 0 0 16px rgba(255,255,255,0.8)';
    sparkle.style.mixBlendMode = 'screen';

    document.body.appendChild(sparkle);
    window.setTimeout(function () {
      sparkle.remove();
    }, duration + 60);
  }

  document.addEventListener('pointermove', function (event) {
    lastX = event.clientX;
    lastY = event.clientY;
    moveCursor(lastX, lastY);

    var now = Date.now();
    if (now - sparkleCooldown < 18) {
      return;
    }
    sparkleCooldown = now;

    var angle = Math.atan2(lastY - (window.innerHeight / 2), lastX - (window.innerWidth / 2));
    createSparkle(lastX, lastY, 10 + Math.random() * 10, angle + Math.PI);
    createSparkle(lastX + (Math.random() - 0.5) * 10, lastY + (Math.random() - 0.5) * 10, 16 + Math.random() * 12, angle + Math.PI * 0.86);

    if (Math.random() > 0.22) {
      createSparkle(lastX + (Math.random() - 0.5) * 14, lastY + (Math.random() - 0.5) * 14, 22 + Math.random() * 16, angle + Math.PI * 0.78);
    }
  });

  document.addEventListener('pointerleave', function () {
    cursor.style.opacity = '0';
  });

  document.addEventListener('pointerenter', function () {
    cursor.style.opacity = '1';
    moveCursor(lastX, lastY);
  });

  document.addEventListener('pointerdown', function () {
    cursor.style.transform = 'translate3d(' + lastX + 'px, ' + lastY + 'px, 0) scale(0.85)';
    window.setTimeout(function () {
      moveCursor(lastX, lastY);
    }, 90);
  });
}());
