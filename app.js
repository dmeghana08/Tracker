(() => {
  'use strict';

  /* =====================================================================
     1. ICONS (crisp inline SVGs, zero external deps)
  ===================================================================== */
  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    check: '<path d="m5 12 5 5L20 7"/>',
    tasks: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m8 10 2 2 4-4M8 15h8"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    flame: '<path d="M12 2c1 4-2 6-2 9a4 4 0 1 0 8 0c0-3-2-5-3-7-1 2-1.5 2.5-3-2z"/><path d="M12 22a6 6 0 0 1-6-6c0-4 3-7 6-11"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>',
    wallet: '<path d="M3 7a3 3 0 0 1 3-3h12a2 2 0 0 1 2 2v2"/><path d="M3 7v11a3 3 0 0 0 3 3h13a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2H6a3 3 0 0 1-3-3z"/><circle cx="16.5" cy="14.5" r="1"/>',
    dumbbell: '<path d="M6 7v10M18 7v10M3 9v6M21 9v6M6 12h12"/>',
    apple: '<path d="M12 7c2-3 6-2 7 2 1 5-2 11-5 11-1 0-1.5-.5-2-.5s-1 .5-2 .5c-3 0-6-6-5-11 1-4 5-5 7-2z"/><path d="M12 7c0-2 1-4 3-4"/>',
    drop: '<path d="M12 3s7 7.2 7 12a7 7 0 0 1-14 0c0-4.8 7-12 7-12z"/>',
    heart: '<path d="M12 20.5S4 15.2 4 9.2A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8 3.2c0 6-8 11.3-8 11.3z"/>',
    sparkle: '<path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7z"/><path d="m19 3 .7 2.3L22 6l-2.3.7L19 9l-.7-2.3L16 6l2.3-.7z"/>',
    bag: '<path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
    leaf: '<path d="M5 19c8 0 14-6 14-14-8 0-14 6-14 14z"/><path d="M5 19 13 11"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h12"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    unlock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 7.6-1.6"/>',
    sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
    sunset: '<path d="M12 3v3M5.6 6.6l2.1 2.1M18.4 6.6l-2.1 2.1M4 15h16M7 15a5 5 0 0 1 10 0M6 19h12"/>',
    download: '<path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3h.1a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13M9 7V4h6v3"/>',
    chevL: '<path d="m15 6-6 6 6 6"/>',
    chevR: '<path d="m9 6 6 6-6 6"/>',
    chevU: '<path d="m6 15 6-6 6 6"/>',
    chevD: '<path d="m6 9 6 6 6-6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    alert: '<path d="M12 3 2.5 20h19L12 3z"/><path d="M12 10v4M12 17h.01"/>',
    arrowR: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
    wand: '<path d="M4 20 17 7m-4-2 2 2m3-4-1 1M19 9l1-1M14 2v1.5M22 10h-1.5"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3z"/><path d="m9 12 2 2 4-4"/>',
  };
  const icon = (name, size = 16, cls = '') =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="${cls}" style="flex-shrink:0">${ICONS[name] || ''}</svg>`;

  /* =====================================================================
     2. UTILITIES & LOCAL DATE HELPERS (Monday-start everywhere)
  ===================================================================== */
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const uid = (p = 'id') => `${p}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;

  const toISO = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const todayISO = () => toISO(new Date());
  const parseISO = (s) => {
    const [y, m, d] = (s || todayISO()).split('-').map(Number);
    return new Date(y, m - 1, d);
  };
  const addDaysISO = (base, n) => {
    const dt = parseISO(base);
    dt.setDate(dt.getDate() + n);
    return toISO(dt);
  };
  const diffDays = (a, b) => Math.round((parseISO(a) - parseISO(b)) / 86400000);
  const getMondayISO = (iso) => {
    const dt = parseISO(iso);
    const day = dt.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    dt.setDate(dt.getDate() + diff);
    return toISO(dt);
  };
  const fmtDate = (iso, style = 'short') => {
    if (!iso) return '—';
    const dt = parseISO(iso);
    if (style === 'short') return dt.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    if (style === 'long') return dt.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'long' });
    if (style === 'month') return dt.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
    return iso;
  };
  const detectPeriod = () => {
    const h = new Date().getHours();
    if (h < 12) return 'morning';
    if (h < 17) return 'afternoon';
    return 'evening';
  };
  const currentMonthKey = () => todayISO().slice(0, 7);

  /* =====================================================================
     3. MODULE METADATA (12 isolated module-owned databases)
  ===================================================================== */
  const MODULES = [
    { id: 'dashboard', label: 'Dashboard', icon: 'home', db: null, group: 'Core' },
    { id: 'calendar',  label: 'Global Calendar', icon: 'calendar', db: 'calendar', group: 'Core' },
    { id: 'ai',        label: 'AI Assistant', icon: 'sparkle', db: null, group: 'Core' },
    { id: 'tasks',     label: 'Tasks', icon: 'tasks', db: 'tasks', group: 'Productivity', color: '#B8336A' },
    { id: 'projects',  label: 'Projects & Goals', icon: 'target', db: 'projects', group: 'Productivity', color: '#8A2959' },
    { id: 'habits',    label: 'Habits', icon: 'flame', db: 'habits', group: 'Productivity', color: '#C74B7D' },
    { id: 'journal',   label: 'Journal & Notes', icon: 'book', db: 'journal', group: 'Productivity', color: '#7D5482' },
    { id: 'finance',   label: 'Finance', icon: 'wallet', db: 'finance', group: 'Private', private: true, color: '#2F7555' },
    { id: 'health',    label: 'Health', icon: 'heart', db: 'health', group: 'Private', private: true, color: '#B42348' },
    { id: 'fitness',   label: 'Fitness & Body', icon: 'dumbbell', db: 'fitness', group: 'Wellness', color: '#C45379' },
    { id: 'nutrition', label: 'Nutrition', icon: 'apple', db: 'nutrition', group: 'Wellness', color: '#AE681E' },
    { id: 'selfcare',  label: 'Self-Care', icon: 'sparkle', db: 'selfcare', group: 'Wellness', color: '#D86492' },
    { id: 'inventory', label: 'Inventory & Wishlist', icon: 'bag', db: 'inventory', group: 'Lifestyle', color: '#9E4C72' },
    { id: 'homepets',  label: 'Home & Pets', icon: 'leaf', db: 'homepets', group: 'Lifestyle', color: '#4E7D5E' },
    { id: 'settings',  label: 'Config & Settings', icon: 'settings', db: null, group: 'System', private: true },
  ];

  const DB_LABELS = {
    tasks: 'Tasks', projects: 'Projects & Goals', habits: 'Habits', calendar: 'Calendar & Events',
    finance: 'Finance', fitness: 'Fitness', nutrition: 'Nutrition', health: 'Health',
    selfcare: 'Self-Care', inventory: 'Inventory', homepets: 'Home & Pets', journal: 'Journal & Notes'
  };

  const DEFAULT_WIDGETS = [
    { id: 'overdue',     title: 'Overdue Tasks Alert',        visible: true, size: 'full',    periods: ['morning','afternoon','evening'] },
    { id: 'tasks',       title: 'Today’s Tasks & Priorities', visible: true, size: 'half',    periods: ['morning','afternoon','evening'] },
    { id: 'schedule',    title: 'Today’s Calendar & Schedule',visible: true, size: 'half',    periods: ['morning','afternoon','evening'] },
    { id: 'habits',      title: 'Habits & Streaks',           visible: true, size: 'compact', periods: ['morning','afternoon','evening'] },
    { id: 'water',       title: 'Water Intake',               visible: true, size: 'compact', periods: ['morning','afternoon','evening'] },
    { id: 'finance',     title: 'Finance & Monthly Budget',   visible: true, size: 'compact', periods: ['afternoon','evening','morning'] },
    { id: 'selfcare',    title: 'Self-Care Routines',         visible: true, size: 'half',    periods: ['morning','evening','afternoon'] },
    { id: 'wellness',    title: 'Fitness & Nutrition',        visible: true, size: 'half',    periods: ['afternoon','morning','evening'] },
    { id: 'goals',       title: 'Goals & Progress',           visible: true, size: 'compact', periods: ['morning','afternoon','evening'] },
    { id: 'appointments',title: 'Upcoming Appointments',      visible: true, size: 'compact', periods: ['morning','afternoon','evening'] },
    { id: 'reminders',   title: 'Reminders & Alerts',         visible: true, size: 'compact', periods: ['morning','afternoon','evening'] },
    { id: 'quicknotes',  title: 'Quick Notes & Brain Dump',   visible: true, size: 'full',    periods: ['evening','morning','afternoon'] },
  ];

  const DEFAULT_FINANCE_CATEGORIES = ['Groceries', 'Dining', 'Beauty', 'Bills', 'Transport', 'Shopping', 'Health', 'Pets', 'Salary'];
  const DEFAULT_INVENTORY_CATEGORIES = ['Skincare', 'Haircare', 'Bodycare', 'Makeup', 'Nail Supplies', 'Supplements', 'Clothing', 'Pet Supplies', 'Home Supplies', 'Electronics'];
  const DEFAULT_NOTE_CATEGORIES = ['Ideas', 'Meeting Notes', 'Recipes', 'Books & Movies', 'Documents', 'Private Notes'];

  const ARRAY_DB_KEYS = {
    tasks: ['items'],
    projects: ['items'],
    habits: ['items'],
    calendar: ['events'],
    finance: ['accounts', 'transactions', 'bills', 'loans', 'savingsGoals', 'investments'],
    fitness: ['weights', 'routines', 'history', 'gallery'],
    nutrition: ['waterHistory', 'logs', 'savedMeals'],
    health: ['meds', 'appointments', 'labs', 'vitals', 'photos'],
    selfcare: ['skincareAM', 'skincarePM', 'haircare', 'bodycare', 'nailOral', 'appointments'],
    inventory: ['items', 'wishlist'],
    homepets: ['chores', 'plants', 'pets', 'travel', 'birthdays'],
    journal: ['brainDump', 'checkIns', 'shoppingList', 'notes'],
  };

  /* =====================================================================
     4. STATE, SNAPSHOT MERGE & SUPABASE SINGLE-VAULT SYNC
  ===================================================================== */
  const STORAGE_KEY = 'berry_life_os_v2';
  const DEVICE_KEY = 'berry_device_id_v1';
  const syncEnabled = window.__TRACKER_SYNC_ENABLED === true;

  function buildEmptyState() {
    const now = new Date().toISOString();
    return {
      meta: {
        version: '2.0.0',
        theme: 'blush',
        userName: '',
        currencySymbol: '₹',
        periodOverride: 'auto',
        pin: '1234',
        privacyLocked: true,
        deviceId: getOrCreateDeviceId(),
        updatedAt: now,
        lastSaved: now,
        lastBackup: null,
        widgets: JSON.parse(JSON.stringify(DEFAULT_WIDGETS)),
      },
      sync: { tombstones: {}, lastMergedAt: null },
      dbs: {
        tasks: { items: [] },
        projects: { items: [] },
        habits: { items: [] },
        calendar: { events: [] },
        finance: {
          monthlyBudget: 0,
          categories: [...DEFAULT_FINANCE_CATEGORIES],
          categoryBudgets: {},
          accounts: [],
          transactions: [],
          bills: [],
          loans: [],
          savingsGoals: [],
          investments: [],
        },
        fitness: {
          weights: [],
          measurements: {
            waist: 0, lowerAbdomen: 0, hips: 0, bust: 0, underbust: 0,
            arms: 0, thighs: 0, calves: 0, neck: 0, bodyFat: 0
          },
          routines: [],
          history: [],
          gallery: [],
        },
        nutrition: {
          targets: { calories: 2000, protein: 100, carbs: 220, fat: 65, waterMl: 2500 },
          waterTodayMl: 0,
          waterHistory: [],
          logs: [],
          savedMeals: [],
          mealPlan: { Mon: '', Tue: '', Wed: '', Thu: '', Fri: '', Sat: '', Sun: '' },
        },
        health: {
          meds: [],
          appointments: [],
          labs: [],
          vitals: [],
          allergies: '',
          photos: [],
          cycle: { lastPeriodStart: '', avgCycleLen: 28, periodLen: 5, logs: [] }
        },
        selfcare: { skincareAM: [], skincarePM: [], haircare: [], bodycare: [], nailOral: [], appointments: [] },
        inventory: { wishlistLimit: 0, categories: [...DEFAULT_INVENTORY_CATEGORIES], items: [], wishlist: [] },
        homepets: { chores: [], plants: [], pets: [], travel: [], birthdays: [] },
        journal: { brainDump: [], checkIns: [], shoppingList: [], categories: [...DEFAULT_NOTE_CATEGORIES], notes: [] }
      }
    };
  }

  function getOrCreateDeviceId() {
    try {
      let id = localStorage.getItem(DEVICE_KEY);
      if (!id) {
        id = 'dev_' + Math.random().toString(36).slice(2, 10);
        localStorage.setItem(DEVICE_KEY, id);
      }
      return id;
    } catch (_) {
      return 'dev_local';
    }
  }

  function ensureSyncMeta(s) {
    const now = new Date().toISOString();
    s.meta.deviceId = s.meta.deviceId || getOrCreateDeviceId();
    s.meta.updatedAt = s.meta.updatedAt || now;
    s.sync = s.sync || { tombstones: {}, lastMergedAt: null };
    s.sync.tombstones = s.sync.tombstones || {};
    for (const [dbKey, fields] of Object.entries(ARRAY_DB_KEYS)) {
      const db = s.dbs?.[dbKey];
      if (!db) continue;
      for (const field of fields) {
        const arr = db[field];
        if (!Array.isArray(arr)) continue;
        arr.forEach((item, idx) => {
          if (item && typeof item === 'object') {
            if (!item.id) item.id = `${dbKey}_${field}_${idx}`;
            if (!item.updatedAt) item.updatedAt = now;
          }
        });
      }
    }
    return s;
  }

  function normalizeState(raw) {
    const base = buildEmptyState();
    if (!raw || typeof raw !== 'object') return ensureSyncMeta(base);
    const mergedMeta = { ...base.meta, ...(raw.meta || {}) };
    if (!Array.isArray(mergedMeta.widgets) || !mergedMeta.widgets.length) {
      mergedMeta.widgets = JSON.parse(JSON.stringify(DEFAULT_WIDGETS));
    }
    if (!mergedMeta.pin) mergedMeta.pin = '1234';
    const dbs = {};
    for (const k of Object.keys(base.dbs)) {
      dbs[k] = { ...base.dbs[k], ...((raw.dbs && raw.dbs[k]) || {}) };
    }
    dbs.nutrition.targets = { ...base.dbs.nutrition.targets, ...(dbs.nutrition.targets || {}) };
    dbs.nutrition.mealPlan = { ...base.dbs.nutrition.mealPlan, ...(dbs.nutrition.mealPlan || {}) };
    dbs.fitness.measurements = { ...base.dbs.fitness.measurements, ...(dbs.fitness.measurements || {}) };
    dbs.health.cycle = { ...base.dbs.health.cycle, ...(dbs.health.cycle || {}) };
    return ensureSyncMeta({
      meta: mergedMeta,
      sync: { tombstones: {}, lastMergedAt: null, ...(raw.sync || {}) },
      dbs
    });
  }

  function recordTombstone(dbKey, field, id) {
    if (!id) return;
    state.sync = state.sync || { tombstones: {}, lastMergedAt: null };
    state.sync.tombstones[`${dbKey}.${field}.${id}`] = new Date().toISOString();
  }

  function buildSnapshotPayload(currentState) {
    const copy = JSON.parse(JSON.stringify(currentState));
    delete copy.meta.pin;
    copy.snapshotMeta = { schema: 1, exportedAt: new Date().toISOString(), deviceId: getOrCreateDeviceId() };
    return copy;
  }

  function mergeRecordArrays(localArr = [], remoteArr = [], prefix, tombstones = {}) {
    const map = new Map();
    const put = (item) => {
      if (!item || !item.id) return;
      const tomb = tombstones[`${prefix}.${item.id}`];
      if (tomb && Date.parse(tomb) >= Date.parse(item.updatedAt || 0)) return;
      const prev = map.get(item.id);
      if (!prev || Date.parse(item.updatedAt || 0) >= Date.parse(prev.updatedAt || 0)) {
        map.set(item.id, item);
      }
    };
    localArr.forEach(put);
    remoteArr.forEach(put);
    return Array.from(map.values());
  }

  function mergeStates(localRaw, remoteRaw) {
    const local = ensureSyncMeta(normalizeState(localRaw));
    const remote = ensureSyncMeta(normalizeState(remoteRaw));
    const tombstones = { ...(local.sync?.tombstones || {}) };
    for (const [k, ts] of Object.entries(remote.sync?.tombstones || {})) {
      if (!tombstones[k] || Date.parse(ts) > Date.parse(tombstones[k])) tombstones[k] = ts;
    }

    const merged = buildEmptyState();
    const localPin = local.meta.pin;
    const localLocked = local.meta.privacyLocked;
    const remoteNewer = Date.parse(remote.meta.updatedAt || 0) > Date.parse(local.meta.updatedAt || 0);
    merged.meta = {
      ...local.meta,
      ...(remoteNewer ? {
        userName: remote.meta.userName ?? local.meta.userName,
        currencySymbol: remote.meta.currencySymbol ?? local.meta.currencySymbol,
        periodOverride: remote.meta.periodOverride ?? local.meta.periodOverride,
        theme: remote.meta.theme ?? local.meta.theme,
      } : {}),
      pin: localPin,
      privacyLocked: localLocked,
      deviceId: getOrCreateDeviceId(),
      updatedAt: new Date().toISOString(),
    };

    for (const [dbKey, fields] of Object.entries(ARRAY_DB_KEYS)) {
      merged.dbs[dbKey] = { ...local.dbs[dbKey], ...remote.dbs[dbKey] };
      for (const field of fields) {
        merged.dbs[dbKey][field] = mergeRecordArrays(
          local.dbs[dbKey]?.[field] || [],
          remote.dbs[dbKey]?.[field] || [],
          `${dbKey}.${field}`,
          tombstones
        );
      }
    }

    merged.dbs.finance.monthlyBudget = remoteNewer ? remote.dbs.finance.monthlyBudget : local.dbs.finance.monthlyBudget;
    merged.dbs.finance.categoryBudgets = { ...local.dbs.finance.categoryBudgets, ...remote.dbs.finance.categoryBudgets };
    merged.dbs.nutrition.targets = remoteNewer ? remote.dbs.nutrition.targets : local.dbs.nutrition.targets;
    merged.dbs.nutrition.mealPlan = { ...local.dbs.nutrition.mealPlan, ...remote.dbs.nutrition.mealPlan };
    merged.dbs.health.cycle = remoteNewer ? remote.dbs.health.cycle : local.dbs.health.cycle;
    merged.dbs.health.allergies = remote.dbs.health.allergies || local.dbs.health.allergies;
    merged.sync = { tombstones, lastMergedAt: new Date().toISOString() };
    return merged;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.dbs && parsed.meta) return normalizeState(parsed);
      }
    } catch (_) {}
    return buildEmptyState();
  }

  let state = loadState();
  let deferredInstallPrompt = null;
  let isOnline = navigator.onLine !== false;
  let mediaCache = {};
  let sbPushTimer = null;
  let sbApplyingRemote = false;

  async function sbPushNow() {
    if (!syncEnabled || sbApplyingRemote || !isOnline) return;
    const payload = buildSnapshotPayload(state);
    try {
      const response = await fetch('./api/vault', {
        method: 'PUT',
        credentials: 'same-origin',
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(`Request failed (${response.status})`);
    } catch (error) {
      toast('Cloud save failed: ' + error.message, 'warn');
    }
  }

  function saveState() {
    try {
      const now = new Date().toISOString();
      state.meta.lastSaved = now;
      state.meta.updatedAt = now;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
    if (syncEnabled && !sbApplyingRemote) {
      clearTimeout(sbPushTimer);
      sbPushTimer = setTimeout(sbPushNow, 800);
    }
  }

  async function sbPullState() {
    if (!syncEnabled || !isOnline) return;
    try {
      const response = await fetch('./api/vault', {
        credentials: 'same-origin',
        cache: 'no-store',
      });
      if (!response.ok) throw new Error(`Request failed (${response.status})`);
      const data = await response.json();

      const localPin = state.meta.pin || '1234';
      const localLocked = state.meta.privacyLocked;
      if (data?.stateJson) {
        sbApplyingRemote = true;
        try {
          state = mergeStates(state, data.stateJson);
          state.meta.pin = localPin;
          state.meta.privacyLocked = localLocked;
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } finally {
          sbApplyingRemote = false;
        }
      } else {
        await sbPushNow();
      }
    } catch (error) {
      toast('Cloud load failed: ' + error.message, 'warn');
    }
  }

  /* =====================================================================
     5. INDEXEDDB PHOTO STORAGE
  ===================================================================== */
  const IDB_NAME = 'berry_life_os_media_v1';
  const IDB_STORE = 'photos';
  function openMediaDB() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) return reject(new Error('no-idb'));
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(IDB_STORE);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  async function idbSetPhoto(key, dataUrl) {
    mediaCache[key] = dataUrl;
    try {
      const db = await openMediaDB();
      await new Promise((res, rej) => {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put(dataUrl, key);
        tx.oncomplete = res; tx.onerror = () => rej(tx.error);
      });
    } catch (_) {}
  }
  async function idbLoadAllPhotos() {
    try {
      const db = await openMediaDB();
      await new Promise((res) => {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const store = tx.objectStore(IDB_STORE);
        const keysReq = store.getAllKeys();
        keysReq.onsuccess = () => {
          const keys = keysReq.result || [];
          if (!keys.length) return res();
          let left = keys.length;
          keys.forEach(k => {
            const g = store.get(k);
            g.onsuccess = () => { if (g.result) mediaCache[k] = g.result; if (--left === 0) res(); };
            g.onerror = () => { if (--left === 0) res(); };
          });
        };
        keysReq.onerror = () => res();
      });
    } catch (_) {}
  }
  function resizeImageFile(file, maxW = 900, quality = 0.82) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxW / img.width);
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  /* =====================================================================
     6. UI STATE, HELPERS & TOASTS
  ===================================================================== */
  const ui = {
    route: 'dashboard',
    calView: 'month',
    calAnchor: todayISO(),
    calFilters: { tasks: true, calendar: true, finance: true, health: true, selfcare: true, fitness: true, homepets: true, inventory: true },
    scTab: 'skincare',
    jnTab: 'inbox',
    noteFilter: 'All',
    qaTab: 'magic',
    restTimer: { sec: 0, running: false, interval: null, defaultSec: 90 },
  };

  const getPeriod = () => state.meta.periodOverride === 'auto' ? detectPeriod() : state.meta.periodOverride;
  const isLocked = () => !!state.meta.privacyLocked && !!state.meta.pin;
  const fmtCurrency = (n) => {
    const sym = state.meta.currencySymbol || '₹';
    const num = Number(n) || 0;
    return (num < 0 ? '-' : '') + sym + Math.abs(Math.round(num)).toLocaleString('en-IN');
  };

  function toast(msg, kind = 'ok') {
    const host = document.getElementById('toasts');
    if (!host) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `${icon(kind === 'warn' ? 'alert' : 'check', 15)}<span>${esc(msg)}</span>`;
    host.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transform = 'translateY(6px)'; el.style.transition = 'all .2s'; setTimeout(() => el.remove(), 220); }, 2800);
  }

  /* =====================================================================
     7. GLOBAL CALENDAR PROJECTION & DOMAIN COMPUTATIONS
  ===================================================================== */
  function getProjectedEvents() {
    const evts = [];
    const locked = isLocked();

    state.dbs.calendar.events.forEach(e => evts.push({ id: e.id, ownerDb: 'calendar', ownerRoute: 'calendar', date: e.date, time: e.time || '09:00', title: e.title, sub: e.category || 'Event', color: '#8A2959', done: false, private: false }));
    state.dbs.tasks.items.forEach(x => { if (x.due) evts.push({ id: x.id, ownerDb: 'tasks', ownerRoute: 'tasks', date: x.due, time: x.time || '10:00', title: x.title, sub: `Priority: ${x.priority}`, color: '#B8336A', done: x.status === 'done', private: false }); });
    state.dbs.fitness.routines.forEach(w => { if (w.scheduledDate) evts.push({ id: w.id, ownerDb: 'fitness', ownerRoute: 'fitness', date: w.scheduledDate, time: w.time || '07:15', title: w.name, sub: `${w.durationMin || 0} min workout`, color: '#C45379', done: false, private: false }); });
    state.dbs.selfcare.appointments.forEach(a => evts.push({ id: a.id, ownerDb: 'selfcare', ownerRoute: 'selfcare', date: a.date, time: a.time || '14:00', title: a.title, sub: `${a.salon || ''} · ${fmtCurrency(a.cost)}`, color: '#D86492', done: false, private: false }));
    state.dbs.homepets.chores.forEach(c => { if (c.nextDue) evts.push({ id: c.id, ownerDb: 'homepets', ownerRoute: 'homepets', date: c.nextDue, time: '18:00', title: c.title, sub: 'Home chore', color: '#4E7D5E', done: c.done, private: false }); });
    state.dbs.homepets.plants.forEach(p => { if (p.nextDue) evts.push({ id: p.id, ownerDb: 'homepets', ownerRoute: 'homepets', date: p.nextDue, time: '08:00', title: `Water ${p.name.split('(')[0].trim()}`, sub: 'Plant care', color: '#4E7D5E', done: false, private: false }); });
    state.dbs.homepets.birthdays.forEach(b => { if (b.date) evts.push({ id: b.id, ownerDb: 'homepets', ownerRoute: 'homepets', date: b.date, time: '09:00', title: `Birthday: ${b.name}`, sub: b.giftIdea || '', color: '#7D5482', done: false, private: false }); });
    state.dbs.inventory.items.forEach(it => {
      if (it.expiryDate && diffDays(it.expiryDate, todayISO()) <= 35 && diffDays(it.expiryDate, todayISO()) >= -7) {
        evts.push({ id: it.id + '_exp', ownerDb: 'inventory', ownerRoute: 'inventory', date: it.expiryDate, time: '09:00', title: `Expiry: ${it.name}`, sub: `${it.brand || ''} (${it.category || ''})`, color: '#9E4C72', done: false, private: false });
      }
    });

    if (!locked) {
      state.dbs.finance.bills.forEach(b => { if (b.due) evts.push({ id: b.id, ownerDb: 'finance', ownerRoute: 'finance', date: b.due, time: '10:00', title: `Bill Due: ${b.title}`, sub: fmtCurrency(b.amount), color: '#2F7555', done: b.paid, private: true }); });
      state.dbs.health.appointments.forEach(a => { if (a.date) evts.push({ id: a.id, ownerDb: 'health', ownerRoute: 'health', date: a.date, time: a.time || '10:30', title: a.title, sub: a.doctor || '', color: '#B42348', done: false, private: true }); });
      if (state.dbs.health.cycle.lastPeriodStart && state.dbs.health.cycle.avgCycleLen) {
        const nextPeriod = addDaysISO(state.dbs.health.cycle.lastPeriodStart, Number(state.dbs.health.cycle.avgCycleLen));
        evts.push({ id: 'cyc_pred', ownerDb: 'health', ownerRoute: 'health', date: nextPeriod, time: '08:00', title: 'Predicted Cycle Start', sub: `${state.dbs.health.cycle.avgCycleLen}-day cycle estimate`, color: '#B42348', done: false, private: true });
      }
    }
    return evts.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  }

  function computeFinanceStats() {
    const mk = currentMonthKey();
    const txs = state.dbs.finance.transactions.filter(x => (x.date || '').startsWith(mk));
    const income = txs.filter(x => x.type === 'income').reduce((a, b) => a + (Number(b.amount) || 0), 0);
    const expenses = txs.filter(x => x.type === 'expense').reduce((a, b) => a + (Number(b.amount) || 0), 0);
    const byCat = {};
    txs.filter(x => x.type === 'expense').forEach(x => { byCat[x.category] = (byCat[x.category] || 0) + (Number(x.amount) || 0); });
    const assets = state.dbs.finance.accounts.filter(a => Number(a.balance) > 0).reduce((s, a) => s + Number(a.balance), 0)
      + state.dbs.finance.investments.reduce((s, i) => s + (Number(i.value) || 0), 0);
    const liabilities = Math.abs(state.dbs.finance.accounts.filter(a => Number(a.balance) < 0).reduce((s, a) => s + Number(a.balance), 0))
      + state.dbs.finance.loans.reduce((s, l) => s + (Number(l.principal) || 0), 0);
    const budget = Number(state.dbs.finance.monthlyBudget) || 0;
    return { income, expenses, byCat, assets, liabilities, netWorth: assets - liabilities, budgetPct: budget > 0 ? Math.min(100, Math.round((expenses / budget) * 100)) : 0 };
  }

  function computeCycleInfo() {
    const c = state.dbs.health.cycle;
    if (!c.lastPeriodStart) return { configured: false, dayOfCycle: 0, daysLeft: 0, phase: 'Not set', nextStart: '' };
    const avgLen = Number(c.avgCycleLen) || 28;
    const periodLen = Number(c.periodLen) || 5;
    const dayOfCycle = Math.max(1, diffDays(todayISO(), c.lastPeriodStart) + 1);
    const phase = dayOfCycle <= periodLen ? 'Menstrual' : (dayOfCycle >= 12 && dayOfCycle <= 16) ? 'Ovulatory' : (dayOfCycle > 16 ? 'Luteal' : 'Follicular');
    return { configured: true, dayOfCycle, daysLeft: avgLen - dayOfCycle + 1, phase, nextStart: addDaysISO(c.lastPeriodStart, avgLen) };
  }

  function parseNaturalLanguage(raw) {
    const s = raw.trim();
    const low = s.toLowerCase();
    const t = todayISO();
    const now = new Date().toISOString();
    const sym = (state.meta.currencySymbol || '₹').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const expM = s.match(new RegExp(`(?:spent|paid|bought|expense|${sym}|rs\\.?)\\s*(?:${sym}|rs\\.?)?\\s*(\\d[\\d,]*)`, 'i'));
    if (expM && new RegExp(`spent|paid|bought|expense|${sym}|\\brs\\b`, 'i').test(s)) {
      const amount = parseInt(expM[1].replace(/,/g, ''), 10);
      const cats = state.dbs.finance.categories || DEFAULT_FINANCE_CATEGORIES;
      return { kind: 'expense', data: { type: 'expense', title: s, category: cats[0] || 'Shopping', amount, date: t, account: state.dbs.finance.accounts[0]?.name || '', updatedAt: now } };
    }
    return { kind: 'braindump', data: { text: s, created: t, updatedAt: now } };
  }

  function commitParsedCapture(parsed) {
    if (parsed.kind === 'expense') {
      state.dbs.finance.transactions.unshift({ id: uid('fin'), ...parsed.data });
      toast(`Saved ${fmtCurrency(parsed.data.amount)} in Finance`);
    } else {
      state.dbs.journal.brainDump.unshift({ id: uid('bdm'), ...parsed.data });
      toast('Captured in Brain-Dump Inbox');
    }
    saveState(); renderAll();
  }

  /* =====================================================================
     8. CHROME & VIEWS
  ===================================================================== */
  function renderSidebar() {
    const groups = ['Core', 'Productivity', 'Private', 'Wellness', 'Lifestyle', 'System'];
    document.getElementById('sidebar').innerHTML = `
      <div class="flex items-center gap-2.5 px-2 pt-1">
        <img src="./icons/icon-192.png" alt="Berry Life OS" class="app-icon-img" />
        <div class="min-w-0">
          <div class="font-display font-bold text-[17px] leading-tight">Berry Life OS</div>
          <div class="text-[12px]" style="color:var(--ink-faint)">${syncEnabled ? 'Supabase Sync' : 'Local Mode'}</div>
        </div>
      </div>
      <button data-action="open-quickadd" class="btn-primary w-full py-2.5 px-3 flex items-center justify-center gap-2 text-[13.5px]">${icon('plus', 16)} <span>Quick Add</span></button>
      <nav class="flex flex-col gap-4 flex-1">
        ${groups.map(g => `<div>
          <div class="px-3 mb-1.5 text-[12px] font-semibold uppercase tracking-wider flex items-center justify-between" style="color:var(--ink-faint)"><span>${g}</span>${(g === 'Private' || g === 'System') ? icon(isLocked() ? 'lock' : 'unlock', 12) : ''}</div>
          <div class="flex flex-col gap-0.5">
            ${MODULES.filter(m => m.group === g).map(m => `
              <button class="nav-item ${ui.route === m.id ? 'active' : ''}" data-action="nav" data-route="${m.id}">
                ${icon(m.icon, 16)}<span class="truncate flex-1">${m.label}</span>${m.private && isLocked() ? icon('lock', 13) : ''}
              </button>
            `).join('')}
          </div>
        </div>`).join('')}
      </nav>
      <div class="card-soft p-3 text-[12px]" style="color:var(--ink-muted)">
        <div class="flex items-center justify-between font-semibold mb-0.5" style="color:var(--ink)"><span>${icon('shield', 14)} Vault</span><span class="chip ${isOnline ? 'chip-sage' : 'chip-amber'}">${isOnline ? 'Online' : 'Offline'}</span></div>
        <div>PIN stays local · ${esc(state.meta.currencySymbol || '₹')}</div>
      </div>
    `;
  }

  function renderTopbar() {
    const activeMod = MODULES.find(m => m.id === ui.route) || MODULES[0];
    document.getElementById('topbar').innerHTML = `
      <div class="flex items-center justify-between gap-2 max-w-[1440px] mx-auto">
        <div class="flex items-center gap-2.5 min-w-0">
          <img src="./icons/icon-192.png" alt="Berry OS" class="mobile-only app-icon-img" style="width:32px;height:32px;border-radius:9px" />
          <div class="font-display font-bold text-[18px] md:text-[20px] truncate">${esc(activeMod.label)}</div>
        </div>
        <div class="flex items-center gap-1.5 md:gap-2">
          <button data-action="toggle-lock" class="${isLocked() ? 'btn-soft' : 'btn-outline'} px-2.5 py-1.5 text-[12.5px] flex items-center gap-1.5">${icon(isLocked() ? 'lock' : 'unlock', 14)}<span class="hidden md:inline">${isLocked() ? 'Locked' : 'Unlocked'}</span></button>
          <button data-action="toggle-theme" class="btn-outline p-1.5">${icon(state.meta.theme === 'blush' ? 'moon' : 'sun', 16)}</button>
          <button data-action="open-quickadd" class="btn-primary mobile-only p-1.5">${icon('plus', 18)}</button>
        </div>
      </div>
    `;
  }

  function renderMobileNav() {
    const items = [
      { id: 'dashboard', label: 'Home', icon: 'home' },
      { id: 'tasks', label: 'Tasks', icon: 'tasks' },
      { id: 'calendar', label: 'Calendar', icon: 'calendar' },
      { id: 'ai', label: 'AI', icon: 'sparkle' },
      { id: '__more', label: 'More', icon: 'menu' },
    ];
    document.getElementById('mobileNav').innerHTML = `<div class="grid grid-cols-5 gap-1">${items.map(it => `<button data-action="${it.id === '__more' ? 'open-mobile-more' : 'nav'}" data-route="${it.id}" class="flex flex-col items-center gap-0.5 py-1.5 rounded-xl" style="color:${ui.route === it.id ? 'var(--berry)' : 'var(--ink-muted)'}">${icon(it.icon, 19)}<span class="text-[12px]">${it.label}</span></button>`).join('')}</div>`;
  }

  function renderLockedGate(name) {
    return `<div class="card p-10 text-center max-w-md mx-auto mt-6 space-y-4"><div class="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center" style="background:var(--berry-soft);color:var(--berry)">${icon('lock', 26)}</div><h2 class="font-display font-bold text-[22px]">${esc(name)} is Locked</h2><button data-action="toggle-lock" class="btn-primary px-5 py-2.5 text-[13.5px]">Unlock with PIN</button></div>`;
  }

  function renderDashboard() {
    const t = todayISO();
    const tasksToday = state.dbs.tasks.items.filter(x => x.due === t);
    const fs = computeFinanceStats();
    const cyc = computeCycleInfo();
    return `
      <div class="space-y-5">
        <section class="hero-banner p-5 md:p-7">
          <h1 class="font-display text-[28px] md:text-[34px] font-bold">Welcome${state.meta.userName ? `, ${esc(state.meta.userName)}` : ''}</h1>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
            <div class="card p-3.5"><div class="text-[12px]" style="color:var(--ink-faint)">Tasks Today</div><div class="text-[20px] font-bold num">${tasksToday.filter(x=>x.status==='done').length}/${tasksToday.length}</div></div>
            <div class="card p-3.5"><div class="text-[12px]" style="color:var(--ink-faint)">Water</div><div class="text-[20px] font-bold num">${state.dbs.nutrition.waterTodayMl || 0} ml</div></div>
            <div class="card p-3.5"><div class="text-[12px]" style="color:var(--ink-faint)">Month Spend</div><div class="text-[20px] font-bold num">${isLocked() ? '••' : fmtCurrency(fs.expenses)}</div></div>
            <div class="card p-3.5"><div class="text-[12px]" style="color:var(--ink-faint)">Cycle</div><div class="text-[20px] font-bold num">${isLocked() ? '••' : (cyc.configured ? `Day ${cyc.dayOfCycle}` : 'Not set')}</div></div>
          </div>
        </section>
        <div class="grid md:grid-cols-2 gap-4">
          <div class="card p-5 space-y-2">
            <div class="flex justify-between items-center mb-2"><h2 class="font-display font-bold text-[18px]">Today’s Tasks</h2><button data-action="nav" data-route="tasks" class="btn-ghost text-[12px]">All</button></div>
            ${tasksToday.length ? tasksToday.map(x => `<div class="flex items-center gap-2.5 p-2 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)"><button class="check-circle ${x.status==='done'?'done':''}" data-action="toggle-task" data-id="${x.id}">${x.status==='done'?icon('check',12):''}</button><span class="text-[13.5px] ${x.status==='done'?'line-through opacity-55':''}">${esc(x.title)}</span></div>`).join('') : `<div class="text-[13px] py-4 text-center" style="color:var(--ink-faint)">No tasks for today.</div>`}
          </div>
          <div class="card p-5 space-y-2">
            <div class="flex justify-between items-center mb-2"><h2 class="font-display font-bold text-[18px]">Quick Brain Dump</h2><button data-action="nav" data-route="journal" class="btn-ghost text-[12px]">Journal</button></div>
            <form data-submit="quick-braindump" class="flex gap-2"><input name="text" class="input flex-1" placeholder="Capture a thought…" /><button class="btn-primary px-4 py-2 text-[13px]">Save</button></form>
          </div>
        </div>
      </div>
    `;
  }

  function renderTasks() {
    const t = todayISO();
    return `<div class="space-y-4"><div class="card p-5"><form data-submit="add-task" class="grid md:grid-cols-12 gap-2.5"><input name="title" required class="input md:col-span-5" placeholder="New task" /><input name="due" type="date" value="${t}" class="input md:col-span-3" /><select name="priority" class="input md:col-span-2"><option value="high">High</option><option value="medium" selected>Medium</option><option value="low">Low</option></select><button class="btn-primary md:col-span-2 py-2 text-[13px]">Add</button></form></div><div class="card p-5 space-y-2">${state.dbs.tasks.items.map(x => `<div class="flex items-center justify-between gap-2 p-3 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)"><div class="flex items-center gap-3"><button class="check-circle ${x.status==='done'?'done':''}" data-action="toggle-task" data-id="${x.id}">${x.status==='done'?icon('check',12):''}</button><div><div class="font-medium text-[14px] ${x.status==='done'?'line-through opacity-55':''}">${esc(x.title)}</div><div class="text-[12px]" style="color:var(--ink-faint)">Due ${fmtDate(x.due)} · ${x.priority}</div></div></div><button data-action="del-task" data-id="${x.id}" class="btn-ghost p-1.5">${icon('trash',14)}</button></div>`).join('')}</div></div>`;
  }

  function renderFinance() {
    if (isLocked()) return renderLockedGate('Finance');
    const fs = computeFinanceStats();
    const f = state.dbs.finance;
    return `<div class="space-y-4"><div class="grid grid-cols-2 lg:grid-cols-3 gap-3"><div class="card p-4"><div class="text-[12px]" style="color:var(--ink-faint)">Net Worth</div><div class="text-[22px] font-bold num">${fmtCurrency(fs.netWorth)}</div></div><div class="card p-4"><div class="text-[12px]" style="color:var(--ink-faint)">Income</div><div class="text-[22px] font-bold num" style="color:var(--sage)">${fmtCurrency(fs.income)}</div></div><div class="card p-4"><div class="text-[12px]" style="color:var(--ink-faint)">Expenses</div><div class="text-[22px] font-bold num" style="color:var(--crimson)">${fmtCurrency(fs.expenses)}</div></div></div><div class="card p-5"><form data-submit="add-finance" class="grid md:grid-cols-12 gap-2.5"><select name="type" class="input md:col-span-2"><option value="expense">Expense</option><option value="income">Income</option></select><input name="title" required class="input md:col-span-4" placeholder="Description" /><input name="amount" type="number" min="1" required class="input md:col-span-2" placeholder="Amount" /><select name="category" class="input md:col-span-3">${(f.categories||DEFAULT_FINANCE_CATEGORIES).map(c=>`<option>${esc(c)}</option>`).join('')}</select><button class="btn-primary md:col-span-1 py-2 text-[13px]">Add</button></form></div><div class="card p-5 space-y-2">${f.transactions.map(tx=>`<div class="flex justify-between p-2.5 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)"><div><div class="font-medium text-[13.5px]">${esc(tx.title)}</div><div class="text-[12px]" style="color:var(--ink-faint)">${fmtDate(tx.date)} · ${esc(tx.category||'')}</div></div><span class="font-bold num">${tx.type==='income'?'+':'-'}${fmtCurrency(tx.amount)}</span></div>`).join('')}</div></div>`;
  }

  function renderSettings() {
    if (isLocked()) return renderLockedGate('Config & Settings');
    const f = state.dbs.finance;
    return `
      <div class="space-y-4">
        <div class="grid lg:grid-cols-2 gap-4">
          <div class="card p-5 space-y-3">
            <h2 class="font-display font-bold text-[19px]">General & Privacy Config</h2>
            <form data-submit="save-prefs" class="space-y-3">
              <div class="grid grid-cols-2 gap-2.5">
                <div><label class="text-[12px] font-semibold">Your Name</label><input name="userName" value="${esc(state.meta.userName)}" class="input mt-1" /></div>
                <div><label class="text-[12px] font-semibold">Currency</label><input name="currencySymbol" value="${esc(state.meta.currencySymbol || '₹')}" maxlength="4" class="input mt-1" /></div>
              </div>
              <div class="grid grid-cols-2 gap-2.5">
                <div><label class="text-[12px] font-semibold">Current PIN (to change)</label><input name="currentPin" type="password" inputmode="numeric" maxlength="8" placeholder="Required to change" class="input mt-1 num" /></div>
                <div><label class="text-[12px] font-semibold">New PIN</label><input name="pin" type="password" inputmode="numeric" maxlength="8" placeholder="Leave blank to keep" class="input mt-1 num" /></div>
              </div>
              <div><label class="text-[12px] font-semibold">Time-of-Day Mode</label><select name="periodOverride" class="input mt-1"><option value="auto" ${state.meta.periodOverride==='auto'?'selected':''}>Automatic</option><option value="morning" ${state.meta.periodOverride==='morning'?'selected':''}>Morning</option><option value="afternoon" ${state.meta.periodOverride==='afternoon'?'selected':''}>Afternoon</option><option value="evening" ${state.meta.periodOverride==='evening'?'selected':''}>Evening</option></select></div>
              <button class="btn-primary px-4 py-2 text-[13px]">Save Preferences</button>
            </form>
          </div>
          <div class="card p-5 space-y-3">
            <h2 class="font-display font-bold text-[19px]">Exports & Backup</h2>
            <div class="grid sm:grid-cols-2 gap-2.5">
              <button data-action="export-csv" class="btn-soft py-2.5 px-3 text-[13px]">Export CSV</button>
              <button data-action="export-excel" class="btn-soft py-2.5 px-3 text-[13px]">Export Excel</button>
              <button data-action="export-pdf" class="btn-soft py-2.5 px-3 text-[13px]">Print / PDF</button>
              <button data-action="export-json" class="btn-primary py-2.5 px-3 text-[13px]">JSON Backup (No PIN)</button>
            </div>
            <div class="pt-2 border-t flex flex-wrap gap-2" style="border-color:var(--border)">
              <label class="btn-outline px-3 py-2 text-[12.5px] cursor-pointer">Restore & Merge JSON<input id="restoreFile" type="file" accept=".json" class="hidden" /></label>
              <button data-action="clear-all-data" class="btn-ghost px-3 py-2 text-[12.5px]" style="color:var(--crimson)">Clear All Data</button>
            </div>
          </div>
        </div>
        <div class="card p-5 space-y-3">
          <h3 class="font-display font-bold text-[18px]">Finance Configuration</h3>
          <form data-submit="save-finance-config" class="grid md:grid-cols-12 gap-2.5">
            <input name="monthlyBudget" type="number" value="${f.monthlyBudget || 0}" class="input md:col-span-3 num" placeholder="Monthly budget" />
            <input name="categories" value="${esc((f.categories || []).join(', '))}" class="input md:col-span-7" placeholder="Categories" />
            <button class="btn-soft md:col-span-2 py-2 text-[13px]">Save</button>
          </form>
        </div>
      </div>
    `;
  }

  function renderGenericModule(route) {
    const mod = MODULES.find(m => m.id === route) || MODULES[0];
    if (mod.private && isLocked()) return renderLockedGate(mod.label);
    return `<div class="card p-6 space-y-2"><h2 class="font-display font-bold text-[20px]">${esc(mod.label)}</h2><p class="text-[13.5px]" style="color:var(--ink-muted)">Use Quick Add or Config & Settings to manage data in this module.</p></div>`;
  }

  function renderAll() {
    document.getElementById('app').setAttribute('data-berry-theme', state.meta.theme);
    renderSidebar();
    renderTopbar();
    renderMobileNav();
    const view = document.getElementById('view');
    if (ui.route === 'dashboard') view.innerHTML = renderDashboard();
    else if (ui.route === 'tasks') view.innerHTML = renderTasks();
    else if (ui.route === 'finance') view.innerHTML = renderFinance();
    else if (ui.route === 'settings') view.innerHTML = renderSettings();
    else view.innerHTML = renderGenericModule(ui.route);

    const rf = document.getElementById('restoreFile');
    if (rf) rf.onchange = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          state = mergeStates(state, parsed);
          saveState(); renderAll(); toast('Merged snapshot into local state!');
        } catch (_) { toast('Invalid JSON snapshot', 'warn'); }
      };
      reader.readAsText(file);
    };
  }

  /* =====================================================================
     9. EXPORTS & MODALS
  ===================================================================== */
  function downloadBlob(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 200);
  }
  function exportCSV() {
    const rows = [['Module','Title','Date','Category','Amount/Status']];
    state.dbs.tasks.items.forEach(x => rows.push(['Tasks', x.title, x.due, x.priority, x.status]));
    state.dbs.finance.transactions.forEach(x => rows.push(['Finance', x.title, x.date, x.category, `${x.type==='income'?'+':'-'}${x.amount}`]));
    downloadBlob('\uFEFF' + rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g,'""')}"`).join(',')).join('\n'), `life-os-${todayISO()}.csv`, 'text/csv;charset=utf-8;');
    toast('Downloaded CSV');
  }
  function exportExcel() {
    const rows = state.dbs.finance.transactions.map(x => `<tr><td>${esc(x.title)}</td><td>${x.date}</td><td>${esc(x.category)}</td><td>${x.type==='income'?'':'-'}${x.amount}</td></tr>`).join('');
    downloadBlob(`\uFEFF<html><body><table border="1">${rows}</table></body></html>`, `life-os-${todayISO()}.xls`, 'application/vnd.ms-excel');
    toast('Downloaded Excel');
  }
  function exportJSON() {
    state.meta.lastBackup = new Date().toISOString();
    saveState();
    downloadBlob(JSON.stringify(buildSnapshotPayload(state), null, 2), `life-os-backup-${todayISO()}.json`, 'application/json');
    toast('JSON backup downloaded (PIN excluded)');
  }

  function openModal(html, maxW = 'max-w-lg') {
    document.getElementById('modalRoot').innerHTML = `<div class="modal-backdrop" data-action="modal-bg-close"><div class="modal-panel ${maxW} p-5 md:p-6" onclick="event.stopPropagation()">${html}</div></div>`;
  }
  const closeModal = () => { document.getElementById('modalRoot').innerHTML = ''; };

  function openQuickAdd() {
    openModal(`<div class="flex justify-between items-center mb-3"><h3 class="font-display font-bold text-[20px]">Quick Add</h3><button data-action="close-modal" class="btn-ghost p-1">${icon('x',18)}</button></div><form data-submit="ai-capture" class="space-y-3"><textarea name="text" rows="3" required class="input" placeholder="E.g. Spent ₹450 on groceries today"></textarea><button class="btn-primary w-full py-2.5 text-[13.5px]">Save</button></form>`);
  }

  function openPinUnlock() {
    openModal(`<div class="flex justify-between items-center mb-3"><h3 class="font-display font-bold text-[19px]">Unlock Private Vault</h3><button data-action="close-modal" class="btn-ghost p-1">${icon('x',18)}</button></div><form data-submit="unlock-pin" class="space-y-3"><input name="pin" type="password" inputmode="numeric" autofocus required class="input text-center text-[20px] tracking-[0.4em] num" placeholder="••••" /><button class="btn-primary w-full py-2.5 text-[13.5px]">Unlock</button></form>`, 'max-w-xs');
  }

  function openMobileMore() {
    openModal(`<div class="flex justify-between items-center mb-3"><h3 class="font-display font-bold text-[19px]">All Modules</h3><button data-action="close-modal" class="btn-ghost p-1">${icon('x',18)}</button></div><div class="grid grid-cols-2 gap-2">${MODULES.map(m => `<button data-action="search-jump" data-route="${m.id}" class="p-3 rounded-xl border flex items-center gap-2 text-left" style="background:var(--bg-soft);border-color:var(--border)">${icon(m.icon,16)}<span class="text-[13px] truncate">${m.label}</span></button>`).join('')}</div>`);
  }

  /* =====================================================================
     10. EVENTS & BOOT
  ===================================================================== */
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const act = btn.dataset.action;
    if (act === 'modal-bg-close' && e.target === btn) return closeModal();
    if (act === 'close-modal') return closeModal();
    if (act === 'nav') { ui.route = btn.dataset.route; return renderAll(); }
    if (act === 'search-jump') { closeModal(); ui.route = btn.dataset.route; return renderAll(); }
    if (act === 'toggle-theme') { state.meta.theme = state.meta.theme === 'blush' ? 'velvet' : 'blush'; saveState(); return renderAll(); }
    if (act === 'toggle-lock') {
      if (isLocked()) return openPinUnlock();
      state.meta.privacyLocked = true; saveState(); renderAll(); toast('Locked');
      return;
    }
    if (act === 'open-quickadd') return openQuickAdd();
    if (act === 'open-mobile-more') return openMobileMore();
    if (act === 'toggle-task') {
      const x = state.dbs.tasks.items.find(i => i.id === btn.dataset.id);
      if (x) { x.status = x.status === 'done' ? 'todo' : 'done'; x.updatedAt = new Date().toISOString(); saveState(); renderAll(); }
    } else if (act === 'del-task') {
      recordTombstone('tasks', 'items', btn.dataset.id);
      state.dbs.tasks.items = state.dbs.tasks.items.filter(i => i.id !== btn.dataset.id);
      saveState(); renderAll();
    } else if (['export-csv','export-excel','export-json','export-pdf','clear-all-data'].includes(act)) {
      if (isLocked()) { toast('Unlock with PIN first', 'warn'); return; }
      if (act === 'export-csv') exportCSV();
      else if (act === 'export-excel') exportExcel();
      else if (act === 'export-json') exportJSON();
      else if (act === 'export-pdf') window.print();
      else { state = buildEmptyState(); saveState(); renderAll(); toast('All data cleared'); }
    }
  });

  document.addEventListener('submit', (e) => {
    const form = e.target.closest('form[data-submit]');
    if (!form) return;
    e.preventDefault();
    const kind = form.dataset.submit;
    const fd = new FormData(form);
    const val = (k) => String(fd.get(k) || '').trim();
    const now = new Date().toISOString();

    if (kind === 'ai-capture') {
      commitParsedCapture(parseNaturalLanguage(val('text')));
      closeModal();
    } else if (kind === 'quick-braindump') {
      if (!val('text')) return;
      state.dbs.journal.brainDump.unshift({ id: uid('bdm'), text: val('text'), created: todayISO(), updatedAt: now });
      form.reset(); saveState(); renderAll(); toast('Saved');
    } else if (kind === 'add-task') {
      state.dbs.tasks.items.unshift({ id: uid('tsk'), title: val('title'), due: val('due') || todayISO(), priority: val('priority') || 'medium', status: 'todo', updatedAt: now });
      saveState(); renderAll(); toast('Task added');
    } else if (kind === 'add-finance') {
      state.dbs.finance.transactions.unshift({ id: uid('fin'), type: val('type') || 'expense', title: val('title'), amount: parseFloat(val('amount')) || 0, category: val('category'), date: todayISO(), updatedAt: now });
      saveState(); renderAll(); toast('Logged');
    } else if (kind === 'save-finance-config') {
      state.dbs.finance.monthlyBudget = parseFloat(val('monthlyBudget')) || 0;
      const cats = val('categories').split(',').map(s => s.trim()).filter(Boolean);
      if (cats.length) state.dbs.finance.categories = cats;
      saveState(); renderAll(); toast('Finance config saved');
    } else if (kind === 'unlock-pin') {
      if (val('pin') === state.meta.pin) { state.meta.privacyLocked = false; saveState(); closeModal(); renderAll(); toast('Unlocked'); }
      else toast('Incorrect PIN', 'warn');
    } else if (kind === 'save-prefs') {
      state.meta.userName = val('userName');
      state.meta.currencySymbol = val('currencySymbol') || '₹';
      state.meta.periodOverride = val('periodOverride') || 'auto';
      const newPin = val('pin');
      const currentPin = val('currentPin');
      if (newPin) {
        if (state.meta.pin && currentPin !== state.meta.pin) {
          toast('Current PIN is incorrect — PIN not changed', 'warn');
          return;
        }
        state.meta.pin = newPin;
        toast('Preferences & PIN updated');
      } else {
        toast('Preferences saved');
      }
      saveState(); renderAll();
    }
  });

  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstallPrompt = e; });
  window.addEventListener('online', () => { isOnline = true; sbPullState().then(() => renderAll()); renderAll(); });
  window.addEventListener('offline', () => { isOnline = false; renderAll(); });

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => {}); });
  }

  renderAll();
  idbLoadAllPhotos().then(() => { if (Object.keys(mediaCache).length) renderAll(); });
  sbPullState().then(() => renderAll());
})();
