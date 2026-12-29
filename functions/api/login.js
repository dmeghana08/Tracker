import {
  createSessionToken,
  getRuntimeConfig,
  isSameOrigin,
  jsonResponse,
  sessionCookie,
} from '../_shared/auth.js';

async function rateLimitLogin(config, clientIp) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(clientIp));
  const ipHash = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
  const response = await fetch(new URL('/rest/v1/rpc/tracker_allow_login_attempt', config.databaseUrl), {
    method: 'POST',
    headers: {
      apikey: config.serviceRoleKey,
      Authorization: `Bearer ${config.serviceRoleKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ p_ip_hash: ipHash }),
    cache: 'no-store',
  });
  if (!response.ok) {
    console.error('Login rate limit check failed with status:', response.status);
    throw new Error('Login rate limiter is unavailable.');
  }
  return response.json();
}

function matchesPasscode(candidate, expected) {
  let difference = candidate.length ^ expected.length;
  for (let index = 0; index < expected.length; index += 1) {
    difference |= (candidate.charCodeAt(index) || 0) ^ expected.charCodeAt(index);
  }
  return difference === 0;
}

export async function onRequestPost({ request, env }) {
  let config;
  try {
    config = getRuntimeConfig(env);
  } catch (error) {
    console.error('Login configuration error:', error.message);
    return jsonResponse({
      error: 'Server authentication is not configured correctly.',
      issues: Array.isArray(error.issues) ? error.issues : ['Runtime configuration: invalid'],
    }, 503);
  }
  if (!config.configured) return jsonResponse({ error: 'Login is not configured.' }, 503);
  if (!isSameOrigin(request)) return jsonResponse({ error: 'Request origin is not allowed.' }, 403);

  const clientIp = request.headers.get('CF-Connecting-IP') || 'unknown';
  let allowed;
  try {
    allowed = await rateLimitLogin(config, clientIp);
  } catch (error) {
    console.error('Login rate limit check failed:', error.message);
    return jsonResponse({ error: 'Login is temporarily unavailable.' }, 503);
  }
  if (allowed !== true) return jsonResponse({ error: 'Too many attempts. Try again later.' }, 429);

  if (Number(request.headers.get('Content-Length') || 0) > 1024) {
    return jsonResponse({ error: 'Request is too large.' }, 413);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'Invalid request.' }, 400);
  }
  const candidate = typeof body?.passcode === 'string' ? body.passcode : '';
  if (!matchesPasscode(candidate, config.passcode)) {
    return jsonResponse({ error: 'Incorrect passcode.' }, 401);
  }

  const token = await createSessionToken(config.sessionSecret);
  return jsonResponse({ authenticated: true }, 200, {
    'Set-Cookie': sessionCookie(token),
  });
}
