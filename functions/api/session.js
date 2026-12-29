import {
  expiredSessionCookie,
  getRuntimeConfig,
  getRuntimeConfigStatus,
  hasValidSession,
  jsonResponse,
} from '../_shared/auth.js';

export async function onRequestGet({ request, env }) {
  try {
    const config = getRuntimeConfig(env);
    if (!config.configured) {
      return jsonResponse({
        configured: false,
        variables: getRuntimeConfigStatus(env),
      });
    }
    return jsonResponse({
      configured: true,
      authenticated: await hasValidSession(request, config.sessionSecret),
      variables: getRuntimeConfigStatus(env),
    });
  } catch (error) {
    console.error('Session configuration error:', error.message);
    return jsonResponse({
      configured: false,
      error: 'Server authentication is not configured correctly.',
      issues: Array.isArray(error.issues) ? error.issues : ['Runtime configuration: invalid'],
      variables: getRuntimeConfigStatus(env),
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
