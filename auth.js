(() => {
  const app = document.getElementById('app');
  const gate = document.getElementById('authGate');
  const form = document.getElementById('loginForm');
  const passcodeInput = document.getElementById('passcode');
  const loginButton = document.getElementById('loginButton');
  const errorMessage = document.getElementById('authError');
  const continueLocalButton = document.getElementById('continueLocal');
  let appLoaded = false;

  function loadApp(syncEnabled) {
    if (appLoaded) return;
    appLoaded = true;
    window.__TRACKER_SYNC_ENABLED = syncEnabled;
    app.hidden = false;
    gate.hidden = true;
    const script = document.createElement('script');
    script.src = './app.js';
    document.body.appendChild(script);
  }

  function showLocalFallback(message) {
    errorMessage.textContent = message;
    form.querySelector('label').hidden = true;
    passcodeInput.hidden = true;
    loginButton.hidden = true;
    continueLocalButton.hidden = false;
    gate.hidden = false;
  }

  function showLogin() {
    errorMessage.textContent = '';
    form.querySelector('label').hidden = false;
    passcodeInput.hidden = false;
    loginButton.hidden = false;
    continueLocalButton.hidden = true;
    gate.hidden = false;
    passcodeInput.focus();
  }

  continueLocalButton.addEventListener('click', () => loadApp(false));

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    errorMessage.textContent = '';
    loginButton.disabled = true;
    try {
      const response = await fetch('./api/login', {
        method: 'POST',
        credentials: 'same-origin',
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput.value }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || `Login failed (${response.status}).`);
      loadApp(true);
    } catch (error) {
      errorMessage.textContent = error.message || 'Login failed. Please try again.';
    } finally {
      loginButton.disabled = false;
      passcodeInput.value = '';
    }
  });

  async function start() {
    let response;
    try {
      response = await fetch('./api/session', { credentials: 'same-origin', cache: 'no-store' });
    } catch (error) {
      console.warn('Session service unavailable; starting in local-only mode.', error);
      loadApp(false);
      return;
    }

    if (response.status === 404) {
      loadApp(false);
      return;
    }
    if (!response.ok) {
      showLocalFallback('Cloud login is unavailable. Check the Cloudflare function and environment settings.');
      return;
    }

    try {
      const session = await response.json();
      if (!session.configured) {
        loadApp(false);
      } else if (session.authenticated) {
        loadApp(true);
      } else {
        showLogin();
      }
    } catch (error) {
      console.error('Could not read the session response.', error);
      showLocalFallback('Cloud login could not be checked. Continue locally or retry after checking the deployment.');
    }
  }

  start();
})();
