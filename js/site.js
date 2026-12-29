(function () {
  var storageKey = 'melissa-theme';
  var root = document.documentElement;
  var toggle = null;

  function applyTheme(theme) {
    var next = theme === 'dark' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    root.setAttribute('data-ca-theme', next);
    root.style.colorScheme = next;
    if (toggle) {
      toggle.setAttribute('aria-pressed', String(next === 'dark'));
      toggle.querySelector('[data-theme-toggle-label]').textContent = next === 'dark' ? 'Use light mode' : 'Use dark mode';
    }
  }

  function getInitialTheme() {
    try {
      var saved = window.localStorage.getItem(storageKey);
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    } catch (error) {
      // Ignore storage failures and fall back to light mode.
    }
    return 'light';
  }

  document.addEventListener('DOMContentLoaded', function () {
    toggle = document.querySelector('[data-theme-toggle]');
    applyTheme(getInitialTheme());

    if (!toggle) {
      return;
    }

    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        window.localStorage.setItem(storageKey, next);
      } catch (error) {
        // Ignore storage failures.
      }
    });
  });
}());
