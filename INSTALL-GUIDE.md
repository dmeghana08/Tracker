# Installing Berry Life OS on iPhone, iPad & MacBook (No Coding!)

Because Apple restricts direct App Store app installs from outside a Mac + Xcode, **Berry Life OS** is packaged as a **standalone, offline-capable app (PWA)** with your custom berry-pink icon. Once installed, it opens **full-screen with its own Home Screen / Dock icon** and works **offline**.

## Step 1 — Put the App Online

For **local-only storage**, deploy the static files to any static host.

For **Cloudflare + Supabase sync**:
1. In Cloudflare, create a **Workers & Pages → Pages** project and connect this GitHub repository.
2. Use no build command and set the output directory to `.`. Keep the included `wrangler.toml` for the Pages build configuration; Pages automatically deploys the files under `functions/`.
3. Use the `https://<project>.pages.dev` address; a custom domain is not required.

### Configure the Supabase vault
1. In Supabase, create the vault table, then add a server-side login rate limiter:
   ```sql
   create table public.single_vault (
     id text primary key,
     state_json jsonb not null,
     updated_at timestamptz not null default now()
   );
   alter table public.single_vault enable row level security;

   create table public.tracker_login_attempts (
     ip_hash text primary key check (ip_hash ~ '^[0-9a-f]{64}$'),
     window_started_at timestamptz not null,
     attempts integer not null check (attempts between 1 and 5)
   );
   alter table public.tracker_login_attempts enable row level security;
   revoke all on public.tracker_login_attempts from public, anon, authenticated;

   create or replace function public.tracker_allow_login_attempt(p_ip_hash text)
   returns boolean
   language plpgsql
   security definer
   set search_path = ''
   as $$
   declare
     current_window timestamptz;
     current_attempts integer;
   begin
     if p_ip_hash !~ '^[0-9a-f]{64}$' then return false; end if;
     perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_ip_hash, 0));
     select window_started_at, attempts
       into current_window, current_attempts
       from public.tracker_login_attempts
       where ip_hash = p_ip_hash
       for update;
     if not found then
       insert into public.tracker_login_attempts values (p_ip_hash, pg_catalog.now(), 1);
       return true;
     end if;
     if current_window <= pg_catalog.now() - interval '1 minute' then
       update public.tracker_login_attempts
         set window_started_at = pg_catalog.now(), attempts = 1
         where ip_hash = p_ip_hash;
       return true;
     end if;
     if current_attempts < 5 then
       update public.tracker_login_attempts
         set attempts = current_attempts + 1
         where ip_hash = p_ip_hash;
       return true;
     end if;
     return false;
   end;
   $$;
   revoke all on function public.tracker_allow_login_attempt(text) from public, anon, authenticated;
   grant execute on function public.tracker_allow_login_attempt(text) to service_role;
   ```
2. In the Cloudflare Pages project settings, add these values for **Production** (and Preview if needed):
   - `SUPABASE_URL`: the Supabase project URL.
   - `SUPABASE_SERVICE_ROLE_KEY`: the Supabase service-role key, stored as a secret.
   - `APP_PASSCODE`: your six-digit login code, stored as a secret.
   - `SESSION_SECRET`: a random secret of at least 32 bytes, stored as a secret. Generate one with `openssl rand -base64 32`.
3. Redeploy. The app will prompt for the passcode, then sync one shared `primary` vault through authenticated Pages Functions. Login attempts are limited to five per IP per minute using the Supabase function above. This setup is for a single-owner app, not separate user accounts. The service-role key is never sent to the browser; do not put it in `app.js`, `index.html`, or a public `config.js`.

The login is rate-limited to five attempts per minute per IP, and sessions expire after 12 hours. A six-digit code has limited entropy; use a unique code and do not reuse it elsewhere.

## Step 2 — Install on Each Apple Device

### iPhone
1. Open your **`https://...`** link in **Safari**.
2. Tap the **Share** button (square with arrow pointing up).
3. Tap **Add to Home Screen** → **Add**.
4. **Berry OS** now appears on your Home Screen with the berry-pink icon and opens full-screen!

### iPad
1. Open the same link in **Safari**.
2. Tap the **Share** icon in the toolbar.
3. Tap **Add to Home Screen** → **Add**.

### MacBook
1. **Safari (macOS Sonoma+):** Open the link → menu bar **File → Add to Dock…** → **Add**.
2. **Chrome / Edge:** Click the **Install Berry Life OS** icon in the right side of the address bar (or the **Install App** button inside the app sidebar).

## Your Data & Privacy
- In local-only mode, data is stored in the browser on that device. With Cloudflare sync configured, app records are also stored in the Supabase `single_vault` table. Uploaded photos remain in IndexedDB on each device.
- Finance and Health have an in-app PIN lock (default `1234`; change it in settings). That PIN is a local UI lock, not encryption. The six-digit login passcode protects access to the cloud sync API; it is separate from the in-app PIN.
- To move data manually, use **Export & Settings → Full JSON Backup** and restore it on the other device.
- Export to **CSV**, **Excel (`.xls`)**, or **Print / Save PDF** anytime.
