import {
  getRuntimeConfig,
  hasValidSession,
  isSameOrigin,
  jsonResponse,
} from '../_shared/auth.js';

async function authorize(request, env) {
  const config = getRuntimeConfig(env);
  if (!config.configured) return { response: jsonResponse({ error: 'Vault sync is not configured.' }, 503) };
  if (!await hasValidSession(request, config.sessionSecret)) {
    return { response: jsonResponse({ error: 'Login required.' }, 401) };
  }
  return { config };
}

function supabaseHeaders(key, extra = {}) {
  return {
    apikey: key,
    Authorization: `Bearer ${key}`,
    ...extra,
  };
}

export async function onRequestGet({ request, env }) {
  let authorization;
  try {
    authorization = await authorize(request, env);
  } catch (error) {
    console.error('Vault configuration error:', error.message);
    return jsonResponse({ error: 'Vault sync is not configured correctly.' }, 503);
  }
  if (authorization.response) return authorization.response;

  const url = new URL('/rest/v1/single_vault', authorization.config.databaseUrl);
  url.searchParams.set('select', 'state_json');
  url.searchParams.set('id', 'eq.primary');

  try {
    const response = await fetch(url, {
      headers: supabaseHeaders(authorization.config.serviceRoleKey),
      cache: 'no-store',
    });
    if (!response.ok) {
      console.error('Supabase vault read failed with status:', response.status);
      return jsonResponse({ error: 'Cloud data could not be loaded.' }, 502);
    }
    const rows = await response.json();
    return jsonResponse({ stateJson: rows[0]?.state_json || null });
  } catch (error) {
    console.error('Supabase vault read failed:', error.message);
    return jsonResponse({ error: 'Cloud data could not be loaded.' }, 502);
  }
}

export async function onRequestPut({ request, env }) {
  if (!isSameOrigin(request)) return jsonResponse({ error: 'Request origin is not allowed.' }, 403);
  let authorization;
  try {
    authorization = await authorize(request, env);
  } catch (error) {
    console.error('Vault configuration error:', error.message);
    return jsonResponse({ error: 'Vault sync is not configured correctly.' }, 503);
  }
  if (authorization.response) return authorization.response;

  const contentLength = Number(request.headers.get('Content-Length') || 0);
  if (contentLength > 5_000_000) return jsonResponse({ error: 'Cloud snapshot is too large.' }, 413);

  let stateJson;
  try {
    stateJson = await request.json();
  } catch {
    return jsonResponse({ error: 'Invalid cloud snapshot.' }, 400);
  }
  if (!stateJson || typeof stateJson !== 'object' || Array.isArray(stateJson) || !stateJson.dbs) {
    return jsonResponse({ error: 'Invalid cloud snapshot.' }, 400);
  }

  const url = new URL('/rest/v1/single_vault', authorization.config.databaseUrl);
  url.searchParams.set('on_conflict', 'id');
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: supabaseHeaders(authorization.config.serviceRoleKey, {
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates,return=minimal',
      }),
      body: JSON.stringify({
        id: 'primary',
        state_json: stateJson,
        updated_at: new Date().toISOString(),
      }),
    });
    if (!response.ok) {
      console.error('Supabase vault write failed with status:', response.status);
      return jsonResponse({ error: 'Cloud data could not be saved.' }, 502);
    }
    return jsonResponse({ saved: true });
  } catch (error) {
    console.error('Supabase vault write failed:', error.message);
    return jsonResponse({ error: 'Cloud data could not be saved.' }, 502);
  }
}
