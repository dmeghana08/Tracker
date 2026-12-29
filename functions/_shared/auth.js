const COOKIE_NAME = '__Host-tracker_session';
const SESSION_TTL_SECONDS = 12 * 60 * 60;
const CONFIG_KEYS = [
  'APP_PASSCODE',
  'SESSION_SECRET',
  'SUPABASE_URL',
  'SUPABASE_SERVICE_ROLE_KEY',
];

export function getRuntimeConfigStatus(env) {
  return Object.fromEntries(
    CONFIG_KEYS.map((key) => [
      key,
      {
        present: typeof env[key] === 'string' && env[key].length > 0,
        length: typeof env[key] === 'string' ? env[key].length : 0,
      },
    ])
  );
}

export function getRuntimeConfig(env) {
  const hasAnyConfig = CONFIG_KEYS.some((key) => Boolean(env[key]));
  if (!hasAnyConfig) return { configured: false };

  const missing = CONFIG_KEYS.filter((key) => !env[key]);
  if (missing.length) {
    const error = new Error(`Missing runtime configuration: ${missing.join(', ')}`);
    error.issues = missing.map((key) => `${key}: missing`);
    throw error;
  }
  if (!/^\d{6}$/.test(env.APP_PASSCODE)) {
    const error = new Error('APP_PASSCODE must contain exactly six digits.');
    error.issues = ['APP_PASSCODE: invalid'];
    throw error;
  }
  if (new TextEncoder().encode(env.SESSION_SECRET).length < 32) {
    const error = new Error('SESSION_SECRET must be at least 32 bytes.');
    error.issues = ['SESSION_SECRET: invalid'];
    throw error;
  }
  let databaseUrl;
  try {
    databaseUrl = new URL(env.SUPABASE_URL);
  } catch {
    const error = new Error('SUPABASE_URL must be an HTTPS project URL.');
    error.issues = ['SUPABASE_URL: invalid'];
    throw error;
  }
  if (
    databaseUrl.protocol !== 'https:'
    || !databaseUrl.hostname.endsWith('.supabase.co')
    || databaseUrl.pathname !== '/'
    || databaseUrl.username
    || databaseUrl.password
  ) {
    const error = new Error('SUPABASE_URL must be an HTTPS project URL.');
    error.issues = ['SUPABASE_URL: invalid'];
    throw error;
  }

  return {
    configured: true,
    passcode: env.APP_PASSCODE,
    sessionSecret: env.SESSION_SECRET,
    databaseUrl: databaseUrl.origin,
    serviceRoleKey: env.SUPABASE_SERVICE_ROLE_KEY,
  };
}

function toBase64Url(bytes) {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(value) {
  const base64 = value.replace(/-/g, '+').replace(/_/g, '/');
  const binary = atob(base64 + '='.repeat((4 - base64.length % 4) % 4));
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

async function getSigningKey(secret) {
  return crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

export async function createSessionToken(secret) {
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const nonce = toBase64Url(crypto.getRandomValues(new Uint8Array(16)));
  const payload = `${expiresAt}.${nonce}`;
  const signature = await crypto.subtle.sign(
    'HMAC',
    await getSigningKey(secret),
    new TextEncoder().encode(payload)
  );
  return `${toBase64Url(new TextEncoder().encode(payload))}.${toBase64Url(new Uint8Array(signature))}`;
}

export async function hasValidSession(request, secret) {
  const cookie = request.headers.get('Cookie') || '';
  const token = cookie.split(';').map((part) => part.trim())
    .find((part) => part.startsWith(`${COOKIE_NAME}=`))
    ?.slice(COOKIE_NAME.length + 1);
  if (!token) return false;

  const [encodedPayload, encodedSignature, extra] = token.split('.');
  if (!encodedPayload || !encodedSignature || extra) return false;

  try {
    const payload = new TextDecoder().decode(fromBase64Url(encodedPayload));
    const expiresAt = Number(payload.split('.')[0]);
    if (!Number.isSafeInteger(expiresAt) || expiresAt <= Math.floor(Date.now() / 1000)) return false;
    return await crypto.subtle.verify(
      'HMAC',
      await getSigningKey(secret),
      fromBase64Url(encodedSignature),
      new TextEncoder().encode(payload)
    );
  } catch {
    return false;
  }
}

export function sessionCookie(token) {
  return `${COOKIE_NAME}=${token}; Path=/; Max-Age=${SESSION_TTL_SECONDS}; Secure; HttpOnly; SameSite=Strict`;
}

export function expiredSessionCookie() {
  return `${COOKIE_NAME}=; Path=/; Max-Age=0; Secure; HttpOnly; SameSite=Strict`;
}

export function isSameOrigin(request) {
  const origin = request.headers.get('Origin');
  return Boolean(origin) && origin === new URL(request.url).origin;
}

export function jsonResponse(body, status = 200, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...headers,
    },
  });
}
