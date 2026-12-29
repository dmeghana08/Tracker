(() => {
  const app = document.getElementById('app');
  const gate = document.getElementById('authGate');
  const form = document.getElementById('loginForm');
  const passcodeInput = document.getElementById('passcode');
  const loginButton = document.getElementById('loginButton');
  const errorMessage = document.getElementById('authError');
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

  function showSetupMessage(message) {
    errorMessage.textContent = message;
    form.querySelector('label').hidden = true;
    passcodeInput.hidden = true;
    loginButton.hidden = true;
    gate.hidden = false;
  }

  function showLogin() {
    errorMessage.textContent = '';
    form.querySelector('label').hidden = false;
    passcodeInput.hidden = false;
    loginButton.hidden = false;
    gate.hidden = false;
    passcodeInput.focus();
  }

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
      console.error('Cloudflare login service is unavailable.', error);
      showSetupMessage('Could not reach the Cloudflare login service. Check your connection, then reload this page.');
      return;
    }

    if (response.status === 404) {
      showSetupMessage('The Cloudflare login function is missing. Redeploy this repository as a Cloudflare Pages project with its Functions enabled.');
      return;
    }
    if (!response.ok) {
      try {
        const result = await response.json();
        const issues = Array.isArray(result.issues) ? result.issues.join(' ') : '';
        showSetupMessage(`Cloud login configuration issue: ${issues || 'Runtime settings could not be validated.'} Secret values are hidden.`);
      } catch {
        showSetupMessage('Cloud login is not configured. Review APP_PASSCODE, SESSION_SECRET, SUPABASE_URL, and SUPABASE_SERVICE_ROLE_KEY, then redeploy.');
      }
      return;
    }

    try {
      const session = await response.json();
      if (!session.configured) {
        showSetupMessage('Set APP_PASSCODE to your six-digit login PIN and add SESSION_SECRET, SUPABASE_URL, and SUPABASE_SERVICE_ROLE_KEY in Cloudflare Pages settings, then redeploy.');
      } else if (session.authenticated) {
        loadApp(true);
      } else {
        showLogin();
      }
    } catch (error) {
      console.error('Could not read the session response.', error);
      showSetupMessage('Cloud login could not be checked. Review the Cloudflare Pages function settings and reload.');
    }
  }

  start();
})();
