import {
  expiredSessionCookie,
  getRuntimeConfig,
  hasValidSession,
  jsonResponse,
} from '../_shared/auth.js';

export async function onRequestGet({ request, env }) {
  try {
    const config = getRuntimeConfig(env);
    if (!config.configured) return jsonResponse({ configured: false });
    return jsonResponse({
      configured: true,
      authenticated: await hasValidSession(request, config.sessionSecret),
    });
  } catch (error) {
    console.error('Session configuration error:', error.message);
    return jsonResponse({
      configured: false,
      error: 'Server authentication is not configured correctly.',
      issues: Array.isArray(error.issues) ? error.issues : ['Runtime configuration: invalid'],
    }, 503);
  }
}

export function onRequestDelete() {
  return new Response(null, {
    status: 204,
    headers: {
      'Cache-Control': 'no-store',
      'Set-Cookie': expiredSessionCookie(),
    },
  });
}
