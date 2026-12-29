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
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10.3 21a2 2 0 0 0 3.4 0"/>',
    download: '<path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3h.1a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13M9 7V4h6v3"/>',
    chevL: '<path d="m15 6-6 6 6 6"/>',
    chevR: '<path d="m9 6 6 6-6 6"/>',
    chevU: '<path d="m6 15 6-6 6 6"/>',
    chevD: '<path d="m6 9 6 6 6-6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    alert: '<path d="M12 3 2.5 20h19L12 3z"/><path d="M12 10v4M12 17h.01"/>',
    arrowR: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
    wand: '<path d="M4 20 17 7m-4-2 2 2m3-4-1 1M19 9l1-1M14 2v1.5M22 10h-1.5"/>',
    eyeOff: '<path d="M3 3l18 18"/><path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"/><path d="M9.9 5.1A9.8 9.8 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 4.2M6.2 6.2C3.7 8 2 12 2 12s4 7 10 7c1.4 0 2.7-.3 3.9-.8"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3z"/><path d="m9 12 2 2 4-4"/>',
    refresh: '<path d="M20 11a8 8 0 1 0 2 5.3"/><path d="M20 4v7h-7"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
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
    { id: 'settings',  label: 'Config & Settings', icon: 'settings', db: null, group: 'System' },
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
  function buildEmptyState() {
    const now = new Date().toISOString();
    return {
      meta: {
        version: '2.0.0',
        theme: 'blush',
        userName: '',
        currencySymbol: '₹',
        periodOverride: 'auto',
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
          cycle: {
            lastPeriodStart: '',
            avgCycleLen: 28,
            periodLen: 5,
            logs: [],
          }
        },
        selfcare: {
          skincareAM: [],
          skincarePM: [],
          haircare: [],
          bodycare: [],
          nailOral: [],
          appointments: [],
        },
        inventory: {
          wishlistLimit: 0,
          categories: [...DEFAULT_INVENTORY_CATEGORIES],
          items: [],
          wishlist: [],
        },
        homepets: {
          chores: [],
          plants: [],
          pets: [],
          travel: [],
          birthdays: [],
        },
        journal: {
          brainDump: [],
          checkIns: [],
          shoppingList: [],
          categories: [...DEFAULT_NOTE_CATEGORIES],
          notes: [],
        }
      }
    };
  }

  function normalizeState(raw) {
    const base = buildEmptyState();
    if (!raw || typeof raw !== 'object') return ensureSyncMeta(base);
    const mergedMeta = { ...base.meta, ...(raw.meta || {}) };
    delete mergedMeta.pin;
    delete mergedMeta.privacyLocked;
    if (!Array.isArray(mergedMeta.widgets) || !mergedMeta.widgets.length) {
      mergedMeta.widgets = JSON.parse(JSON.stringify(DEFAULT_WIDGETS));
    }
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
      dbs,
    });
  }

  function getOrCreateDeviceId() {
    try {
      let id = localStorage.getItem('berry_device_id_v1');
      if (!id) {
        id = 'dev_' + Math.random().toString(36).slice(2, 10);
        localStorage.setItem('berry_device_id_v1', id);
      }
      return id;
    } catch (_) {
      return 'dev_local';
    }
  }

  function ensureSyncMeta(currentState) {
    const now = new Date().toISOString();
    currentState.meta.deviceId = currentState.meta.deviceId || getOrCreateDeviceId();
    currentState.meta.updatedAt = currentState.meta.updatedAt || now;
    currentState.sync = currentState.sync || { tombstones: {}, lastMergedAt: null };
    currentState.sync.tombstones = currentState.sync.tombstones || {};
    for (const [dbKey, fields] of Object.entries(ARRAY_DB_KEYS)) {
      const db = currentState.dbs?.[dbKey];
      if (!db) continue;
      for (const field of fields) {
        const records = db[field];
        if (!Array.isArray(records)) continue;
        records.forEach((record, index) => {
          if (!record || typeof record !== 'object') return;
          if (!record.id) record.id = `${dbKey}_${field}_${index}`;
          if (!record.updatedAt) record.updatedAt = now;
        });
      }
    }
    return currentState;
  }

  function recordTombstone(dbKey, field, id) {
    if (!id) return;
    state.sync.tombstones[`${dbKey}.${field}.${id}`] = new Date().toISOString();
  }

  function buildSnapshotPayload(currentState) {
    const copy = JSON.parse(JSON.stringify(ensureSyncMeta(currentState)));
    copy.snapshotMeta = {
      schema: 1,
      exportedAt: new Date().toISOString(),
      deviceId: getOrCreateDeviceId(),
    };
    return copy;
  }

  function mergeRecordArrays(localRecords = [], remoteRecords = [], prefix, tombstones = {}) {
    const merged = new Map();
    const addRecord = (record) => {
      if (!record?.id) return;
      const deletedAt = tombstones[`${prefix}.${record.id}`];
      if (deletedAt && Date.parse(deletedAt) >= Date.parse(record.updatedAt || 0)) return;
      const existing = merged.get(record.id);
      if (!existing || Date.parse(record.updatedAt || 0) >= Date.parse(existing.updatedAt || 0)) {
        merged.set(record.id, record);
      }
    };
    localRecords.forEach(addRecord);
    remoteRecords.forEach(addRecord);
    return Array.from(merged.values());
  }

  function mergeStates(localRaw, remoteRaw) {
    const local = ensureSyncMeta(normalizeState(localRaw));
    const remote = ensureSyncMeta(normalizeState(remoteRaw));
    const tombstones = { ...local.sync.tombstones };
    for (const [key, deletedAt] of Object.entries(remote.sync.tombstones)) {
      if (!tombstones[key] || Date.parse(deletedAt) > Date.parse(tombstones[key])) {
        tombstones[key] = deletedAt;
      }
    }

    const remoteIsNewer = Date.parse(remote.meta.updatedAt || 0) > Date.parse(local.meta.updatedAt || 0);
    const merged = buildEmptyState();
    merged.meta = {
      ...local.meta,
      ...(remoteIsNewer ? {
        userName: remote.meta.userName ?? local.meta.userName,
        currencySymbol: remote.meta.currencySymbol ?? local.meta.currencySymbol,
        periodOverride: remote.meta.periodOverride ?? local.meta.periodOverride,
        theme: remote.meta.theme ?? local.meta.theme,
      } : {}),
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
    merged.dbs.finance.monthlyBudget = remoteIsNewer
      ? remote.dbs.finance.monthlyBudget
      : local.dbs.finance.monthlyBudget;
    merged.dbs.finance.categoryBudgets = {
      ...local.dbs.finance.categoryBudgets,
      ...remote.dbs.finance.categoryBudgets,
    };
    merged.dbs.nutrition.targets = remoteIsNewer
      ? remote.dbs.nutrition.targets
      : local.dbs.nutrition.targets;
    merged.dbs.nutrition.mealPlan = {
      ...local.dbs.nutrition.mealPlan,
      ...remote.dbs.nutrition.mealPlan,
    };
    merged.dbs.health.cycle = remoteIsNewer
      ? remote.dbs.health.cycle
      : local.dbs.health.cycle;
    merged.dbs.health.allergies = remote.dbs.health.allergies || local.dbs.health.allergies;
    merged.sync = { tombstones, lastMergedAt: new Date().toISOString() };
    return merged;
  }

  function fmtCurrency(n) {
    const sym = state.meta.currencySymbol || '₹';
    const num = Number(n) || 0;
    const sign = num < 0 ? '-' : '';
    return sign + sym + Math.abs(Math.round(num)).toLocaleString('en-IN');
  }

  /* =====================================================================
     5. STATE PERSISTENCE (localStorage + Supabase vault + IndexedDB photos)
  ===================================================================== */
  const STORAGE_KEY = 'berry_life_os_v2';
  let state = loadState();
  let deferredInstallPrompt = null;
  let isOnline = navigator.onLine !== false;
  let mediaCache = {};
  const syncEnabled = window.__TRACKER_SYNC_ENABLED === true;
  let sbPushTimer = null;
  let sbApplyingRemote = false;
  let lastPersistedState = JSON.parse(JSON.stringify(state));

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
    mobileMoreOpen: false,
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.dbs && parsed.meta) return normalizeState(parsed);
      }
    } catch (_) {}
    return ensureSyncMeta(buildEmptyState());
  }

  async function sbPushNow() {
    if (!syncEnabled || sbApplyingRemote || !isOnline) return;
    try {
      const response = await fetch('./api/vault', {
        method: 'PUT',
        credentials: 'same-origin',
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildSnapshotPayload(state)),
      });
      if (!response.ok) throw new Error(`Request failed (${response.status})`);
    } catch (error) {
      toast('Cloud save failed: ' + error.message, 'warn');
    }
  }

  function stampChangedRecords(previousState, currentState, now) {
    ensureSyncMeta(currentState);
    for (const [dbKey, fields] of Object.entries(ARRAY_DB_KEYS)) {
      for (const field of fields) {
        const previousRecords = previousState?.dbs?.[dbKey]?.[field] || [];
        const currentRecords = currentState.dbs?.[dbKey]?.[field] || [];
        const previousById = new Map(previousRecords.filter((record) => record?.id).map((record) => [record.id, record]));
        const currentIds = new Set(currentRecords.filter((record) => record?.id).map((record) => record.id));
        for (const record of currentRecords) {
          const previousRecord = previousById.get(record?.id);
          if (!previousRecord || JSON.stringify(previousRecord) !== JSON.stringify(record)) {
            record.updatedAt = now;
          }
        }
        for (const previousRecord of previousRecords) {
          if (previousRecord?.id && !currentIds.has(previousRecord.id)) {
            recordTombstone(dbKey, field, previousRecord.id);
          }
        }
      }
    }
  }

  function saveState() {
    try {
      const now = new Date().toISOString();
      stampChangedRecords(lastPersistedState, state, now);
      state.meta.lastSaved = now;
      state.meta.updatedAt = now;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      lastPersistedState = JSON.parse(JSON.stringify(state));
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
      if (data?.stateJson) {
        sbApplyingRemote = true;
        try {
          state = mergeStates(state, data.stateJson);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          lastPersistedState = JSON.parse(JSON.stringify(state));
        } finally {
          sbApplyingRemote = false;
        }
        await sbPushNow();
      } else {
        await sbPushNow();
      }
    } catch (error) {
      toast('Cloud load failed: ' + error.message, 'warn');
    }
  }

  const getPeriod = () => state.meta.periodOverride === 'auto' ? detectPeriod() : state.meta.periodOverride;
  /* =====================================================================
     6. TOASTS & NOTIFICATIONS
  ===================================================================== */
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
     7. GLOBAL CALENDAR PROJECTION ENGINE (Read-only across 12 DBs)
  ===================================================================== */
  function getProjectedEvents() {
    const evts = [];

    state.dbs.calendar.events.forEach(e => evts.push({
      id: e.id, ownerDb: 'calendar', ownerRoute: 'calendar', date: e.date, time: e.time || '09:00',
      title: e.title, sub: e.category || 'Event', color: '#8A2959', done: false, private: false
    }));

    state.dbs.tasks.items.forEach(x => {
      if (x.due) evts.push({
        id: x.id, ownerDb: 'tasks', ownerRoute: 'tasks', date: x.due, time: x.time || '10:00',
        title: x.title, sub: `Priority: ${x.priority}`, color: '#B8336A', done: x.status === 'done', private: false
      });
    });

    state.dbs.fitness.routines.forEach(w => {
      if (w.scheduledDate) evts.push({
        id: w.id, ownerDb: 'fitness', ownerRoute: 'fitness', date: w.scheduledDate, time: w.time || '07:15',
        title: w.name, sub: `${w.durationMin || 0} min workout`, color: '#C45379', done: false, private: false
      });
    });

    state.dbs.selfcare.appointments.forEach(a => evts.push({
      id: a.id, ownerDb: 'selfcare', ownerRoute: 'selfcare', date: a.date, time: a.time || '14:00',
      title: a.title, sub: `${a.salon || ''} · ${fmtCurrency(a.cost)}`, color: '#D86492', done: false, private: false
    }));
    state.dbs.selfcare.haircare.forEach(h => {
      if (h.nextDate) evts.push({ id: h.id, ownerDb: 'selfcare', ownerRoute: 'selfcare', date: h.nextDate, time: '19:30', title: `Haircare: ${h.title}`, sub: h.freq || '', color: '#D86492', done: h.done, private: false });
    });
    state.dbs.selfcare.bodycare.forEach(b => {
      if (b.nextDate) evts.push({ id: b.id, ownerDb: 'selfcare', ownerRoute: 'selfcare', date: b.nextDate, time: '20:00', title: `Bodycare: ${b.title}`, sub: b.freq || '', color: '#D86492', done: b.done, private: false });
    });

    state.dbs.homepets.chores.forEach(c => {
      if (c.nextDue) evts.push({ id: c.id, ownerDb: 'homepets', ownerRoute: 'homepets', date: c.nextDue, time: '18:00', title: c.title, sub: 'Home chore', color: '#4E7D5E', done: c.done, private: false });
    });
    state.dbs.homepets.plants.forEach(p => {
      if (p.nextDue) evts.push({ id: p.id, ownerDb: 'homepets', ownerRoute: 'homepets', date: p.nextDue, time: '08:00', title: `Water ${p.name.split('(')[0].trim()}`, sub: 'Plant care', color: '#4E7D5E', done: false, private: false });
    });
    state.dbs.homepets.pets.forEach(pt => {
      const label = (pt.name || 'Pet').split(' ')[0];
      if (pt.grooming) evts.push({ id: pt.id+'_g', ownerDb: 'homepets', ownerRoute: 'homepets', date: pt.grooming, time: '11:00', title: `${label} Grooming`, sub: 'Pet care', color: '#4E7D5E', done: false, private: false });
      if (pt.dewormDue) evts.push({ id: pt.id+'_d', ownerDb: 'homepets', ownerRoute: 'homepets', date: pt.dewormDue, time: '09:00', title: `${label} Deworming`, sub: 'Pet health', color: '#4E7D5E', done: false, private: false });
    });
    state.dbs.homepets.birthdays.forEach(b => {
      if (b.date) evts.push({ id: b.id, ownerDb: 'homepets', ownerRoute: 'homepets', date: b.date, time: '09:00', title: `Birthday: ${b.name}`, sub: b.giftIdea || '', color: '#7D5482', done: false, private: false });
    });
    state.dbs.homepets.travel.forEach(tr => {
      if (tr.startISO) evts.push({ id: tr.id, ownerDb: 'homepets', ownerRoute: 'homepets', date: tr.startISO, time: '08:00', title: `Trip: ${tr.trip}`, sub: tr.dates || '', color: '#7D5482', done: false, private: false });
    });

    state.dbs.inventory.items.forEach(it => {
      if (it.expiryDate && diffDays(it.expiryDate, todayISO()) <= 35 && diffDays(it.expiryDate, todayISO()) >= -7) {
        evts.push({ id: it.id+'_exp', ownerDb: 'inventory', ownerRoute: 'inventory', date: it.expiryDate, time: '09:00', title: `Expiry: ${it.name}`, sub: `${it.brand || ''} (${it.category || ''})`, color: '#9E4C72', done: false, private: false });
      }
    });

    state.dbs.finance.bills.forEach(b => {
      if (b.due) evts.push({ id: b.id, ownerDb: 'finance', ownerRoute: 'finance', date: b.due, time: '10:00', title: `Bill Due: ${b.title}`, sub: fmtCurrency(b.amount), color: '#2F7555', done: b.paid, private: true });
    });
    state.dbs.finance.loans.forEach(l => {
      if (l.nextDue) evts.push({ id: l.id, ownerDb: 'finance', ownerRoute: 'finance', date: l.nextDue, time: '10:00', title: `EMI: ${l.name}`, sub: fmtCurrency(l.emi), color: '#2F7555', done: false, private: true });
    });
    state.dbs.health.appointments.forEach(a => {
      if (a.date) evts.push({ id: a.id, ownerDb: 'health', ownerRoute: 'health', date: a.date, time: a.time || '10:30', title: a.title, sub: a.doctor || '', color: '#B42348', done: false, private: true });
    });
    if (state.dbs.health.cycle.lastPeriodStart && state.dbs.health.cycle.avgCycleLen) {
      const nextPeriod = addDaysISO(state.dbs.health.cycle.lastPeriodStart, Number(state.dbs.health.cycle.avgCycleLen));
      evts.push({ id: 'cyc_pred', ownerDb: 'health', ownerRoute: 'health', date: nextPeriod, time: '08:00', title: 'Predicted Cycle Start', sub: `${state.dbs.health.cycle.avgCycleLen}-day cycle estimate`, color: '#B42348', done: false, private: true });
    } else {
      state.dbs.finance.bills.forEach(b => evts.push({ id: b.id, ownerDb: 'finance', ownerRoute: 'finance', date: b.due, time: '10:00', title: 'Private Finance Reminder', sub: 'Locked', color: '#2F7555', done: b.paid, private: true }));
      state.dbs.health.appointments.forEach(a => evts.push({ id: a.id, ownerDb: 'health', ownerRoute: 'health', date: a.date, time: a.time || '10:30', title: 'Private Health Event', sub: 'Locked', color: '#B42348', done: false, private: true }));
    }

    return evts.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  }

  /* =====================================================================
     8. ON-DEVICE AI HELPERS
  ===================================================================== */
  function parseNaturalLanguage(raw) {
    const s = raw.trim();
    const low = s.toLowerCase();
    const t = todayISO();
    const sym = (state.meta.currencySymbol || '₹').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    const waterM = low.match(/(?:drank|water|had)\s*(\d+(?:\.\d+)?)\s*(ml|l|litre|liter|glass|glasses)/i);
    if (waterM) {
      let val = parseFloat(waterM[1]);
      const unit = waterM[2].toLowerCase();
      if (unit.startsWith('l')) val = Math.round(val * 1000);
      else if (unit.startsWith('glass')) val = Math.round(val * 250);
      return { db: 'nutrition', kind: 'water', label: `Log ${val} ml water`, data: { ml: val } };
    }

    const wtM = low.match(/weight\s*(?:is|=|:)?\s*(\d{2,3}(?:\.\d+)?)\s*kg/i);
    if (wtM) {
      return { db: 'fitness', kind: 'weight', label: `Log weight: ${parseFloat(wtM[1])} kg`, data: { kg: parseFloat(wtM[1]), date: t } };
    }

    const expRegex = new RegExp(`(?:spent|paid|bought|expense|${sym}|rs\\.?)\\s*(?:${sym}|rs\\.?)?\\s*(\\d[\\d,]*)`, 'i');
    const expM = s.match(expRegex);
    if (expM && new RegExp(`spent|paid|bought|expense|${sym}|\\brs\\b`, 'i').test(s)) {
      const amount = parseInt(expM[1].replace(/,/g, ''), 10);
      const cats = state.dbs.finance.categories || DEFAULT_FINANCE_CATEGORIES;
      let category = cats[0] || 'Shopping';
      const matchCat = (name) => { const found = cats.find(c => c.toLowerCase() === name.toLowerCase()); if (found) category = found; };
      if (/grocer|veg|milk|fruit|zepto|blinkit|instamart/i.test(low)) matchCat('Groceries');
      else if (/coffee|cafe|lunch|dinner|food|swiggy|zomato|matcha|breakfast/i.test(low)) matchCat('Dining');
      else if (/uber|ola|auto|cab|metro|petrol|flight/i.test(low)) matchCat('Transport');
      else if (/serum|skincare|salon|nail|facial|lip|hair|nykaa/i.test(low)) matchCat('Beauty');
      else if (/bill|wifi|electric|recharge|netflix|icloud/i.test(low)) matchCat('Bills');
      else if (/cat|dog|pet|vet/i.test(low)) matchCat('Pets');
      else if (/med|pharma|doctor|lab|vitamin/i.test(low)) matchCat('Health');

      let date = t;
      if (/yesterday/i.test(low)) date = addDaysISO(t, -1);
      else if (/tomorrow/i.test(low)) date = addDaysISO(t, 1);

      const defaultAcct = state.dbs.finance.accounts[0]?.name || '';
      let title = s.replace(/^(i\s+)?(spent|paid|bought)\s*/i, '').replace(new RegExp(`${sym}\\s*\\d[\\d,]*`, 'i'), '').replace(/rs\.?\s*\d[\d,]*/i, '').replace(/\bon\b/i, '').replace(/\b(today|yesterday|tomorrow)\b/i, '').trim();
      title = title ? title.charAt(0).toUpperCase() + title.slice(1) : `${category} Expense`;
      return { db: 'finance', kind: 'expense', label: `Expense: ${fmtCurrency(amount)} · ${category}`, data: { type: 'expense', title, category, amount, date, account: defaultAcct } };
    }

    if (/remind.*(?:take|med|vitamin|supplement|pill|tablet)|took\s+(?:my\s+)?(?:vitamin|iron|magnesium)/i.test(low)) {
      const name = s.replace(/remind\s*me\s*to\s*(take)?/i, '').replace(/took\s*(my)?/i, '').trim() || 'Supplement';
      return { db: 'health', kind: 'med', label: `Add Health Supplement: ${name}`, data: { name, type: 'Supplement', dose: '1 dose', time: '09:00', withFood: 'After meal', takenToday: /took/i.test(low) } };
    }

    if (/tomorrow|today|high priority|urgent|buy\s|call\s|email\s|book\s|finish\s|submit\s|pack\s/i.test(low)) {
      let due = t;
      if (/tomorrow/i.test(low)) due = addDaysISO(t, 1);
      const priority = /high|urgent|asap/i.test(low) ? 'high' : (/low|later/i.test(low) ? 'low' : 'medium');
      const title = s.replace(/\b(high priority|low priority|medium priority|urgent|tomorrow|today)\b/gi, '').replace(/\s+/g, ' ').trim();
      return { db: 'tasks', kind: 'task', label: `Task (${priority}): ${title}`, data: { title: title || s, due, time: '10:00', priority, status: 'todo', projectId: null, estMin: 30, actMin: 0, recur: 'none', subtasks: [] } };
    }

    return { db: 'journal', kind: 'braindump', label: 'Save to Brain-Dump Inbox', data: { text: s, created: t } };
  }

  function commitParsedCapture(parsed) {
    const d = parsed.data;
    if (parsed.kind === 'water') {
      state.dbs.nutrition.waterTodayMl += d.ml;
      const row = state.dbs.nutrition.waterHistory.find(r => r.date === todayISO());
      if (row) row.ml = state.dbs.nutrition.waterTodayMl;
      else state.dbs.nutrition.waterHistory.push({ date: todayISO(), ml: state.dbs.nutrition.waterTodayMl });
      toast(`Added ${d.ml} ml water to Nutrition`);
    } else if (parsed.kind === 'weight') {
      state.dbs.fitness.weights.push({ date: d.date, kg: d.kg });
      toast(`Logged ${d.kg} kg in Fitness`);
    } else if (parsed.kind === 'expense') {
      state.dbs.finance.transactions.unshift({ id: uid('fin'), ...d });
      toast(`Saved ${fmtCurrency(d.amount)} (${d.category}) in Finance`);
    } else if (parsed.kind === 'med') {
      state.dbs.health.meds.push({ id: uid('med'), ...d });
      toast(`Added ${d.name} to Health`);
    } else if (parsed.kind === 'task') {
      state.dbs.tasks.items.unshift({ id: uid('tsk'), ...d });
      toast('Added task to Tasks DB');
    } else {
      state.dbs.journal.brainDump.unshift({ id: uid('bdm'), ...d });
      toast('Captured in Brain-Dump Inbox');
    }
    saveState();
    renderAll();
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
    const daysLeft = avgLen - dayOfCycle + 1;
    let phase = 'Follicular';
    if (dayOfCycle <= periodLen) phase = 'Menstrual';
    else if (dayOfCycle >= 12 && dayOfCycle <= 16) phase = 'Ovulatory';
    else if (dayOfCycle > 16) phase = 'Luteal';
    const nextStart = addDaysISO(c.lastPeriodStart, avgLen);
    return { configured: true, dayOfCycle, daysLeft, phase, nextStart };
  }

  function generateGroceryFromMealPlan() {
    const plan = state.dbs.nutrition.mealPlan;
    const set = new Set();
    Object.values(plan).forEach(mealName => {
      const found = state.dbs.nutrition.savedMeals.find(m => m.name === mealName);
      if (found && Array.isArray(found.ingredients)) found.ingredients.forEach(i => set.add(i));
    });
    const existing = new Set(state.dbs.journal.shoppingList.map(x => x.text.toLowerCase()));
    let added = 0;
    set.forEach(item => {
      if (!existing.has(item.toLowerCase())) {
        state.dbs.journal.shoppingList.push({ id: uid('sh'), text: item, done: false });
        added++;
      }
    });
    saveState();
    toast(added ? `Added ${added} meal-plan items to Shopping List!` : 'No new ingredients found in saved meals.');
    renderAll();
  }

  function generateAIInsights() {
    const t = todayISO();
    const out = [];
    const overdue = state.dbs.tasks.items.filter(x => x.status !== 'done' && x.due && x.due < t);
    if (overdue.length) {
      out.push({ tag: 'Overdue Rescue', color: 'crimson', title: `${overdue.length} overdue task${overdue.length > 1 ? 's' : ''} need attention`, body: `Top priority: “${overdue[0].title}”. Reschedule or mark complete.`, action: 'open-route:tasks', actionLabel: 'Review overdue' });
    }
    const expiring = state.dbs.inventory.items.filter(i => i.expiryDate && diffDays(i.expiryDate, t) <= 30 && diffDays(i.expiryDate, t) >= 0);
    if (expiring.length) {
      out.push({ tag: 'Expiry Alert', color: 'amber', title: `${expiring.length} product${expiring.length > 1 ? 's' : ''} expiring within 30 days`, body: expiring.map(e => `${e.name} (${diffDays(e.expiryDate, t)}d left)`).join(' · '), action: 'open-route:inventory', actionLabel: 'Open Inventory' });
    }
    if (state.dbs.finance.transactions.length || state.dbs.finance.monthlyBudget > 0) {
      const fs = computeFinanceStats();
      const topCat = Object.entries(fs.byCat).sort((a, b) => b[1] - a[1])[0];
      out.push({ tag: 'Spending Pattern', color: 'sage', title: `Used ${fs.budgetPct}% of monthly budget (${fmtCurrency(fs.expenses)})`, body: topCat ? `Highest category: ${topCat[0]} at ${fmtCurrency(topCat[1])}. Net worth: ${fmtCurrency(fs.netWorth)}.` : `Net worth: ${fmtCurrency(fs.netWorth)}.`, action: 'open-route:finance', actionLabel: 'View Finance' });
      const missedMeds = state.dbs.health.meds.filter(m => !m.takenToday);
      if (missedMeds.length) {
        out.push({ tag: 'Health Check', color: 'crimson', title: `${missedMeds.length} supplement/med${missedMeds.length > 1 ? 's' : ''} still unchecked`, body: missedMeds.map(m => m.name).join(', '), action: 'open-route:health', actionLabel: 'Open Health' });
      }
    }
    const waterTarget = Number(state.dbs.nutrition.targets.waterMl) || 0;
    const waterGap = waterTarget - (Number(state.dbs.nutrition.waterTodayMl) || 0);
    if (waterTarget > 0 && waterGap > 0) {
      out.push({ tag: 'Hydration', color: 'berry', title: `${waterGap} ml left to reach your water goal`, body: 'Log a quick glass to stay on pace.', action: 'add-water:250', actionLabel: 'Log +250 ml' });
    }
    const plantsDue = state.dbs.homepets.plants.filter(p => p.nextDue && p.nextDue <= t);
    if (plantsDue.length) {
      out.push({ tag: 'Home Care', color: 'sage', title: `${plantsDue.length} plant${plantsDue.length > 1 ? 's' : ''} need watering today`, body: plantsDue.map(p => p.name.split('(')[0].trim()).join(', '), action: 'open-route:homepets', actionLabel: 'Water now' });
    }
    if (!out.length) {
      out.push({ tag: 'Ready', color: 'plum', title: 'Workspace is clean & ready', body: 'Add tasks, configure budgets and targets in Config & Settings, or use Quick Add.', action: 'open-route:settings', actionLabel: 'Configure App' });
    }
    return out;
  }

  /* =====================================================================
     9. RENDER CHROME (Sidebar, Topbar, Mobile Nav)
  ===================================================================== */
  function renderSidebar() {
    const groups = ['Core', 'Productivity', 'Private', 'Wellness', 'Lifestyle', 'System'];
    const overdueCount = state.dbs.tasks.items.filter(x => x.status !== 'done' && x.due && x.due < todayISO()).length;
    document.getElementById('sidebar').innerHTML = `
      <div class="flex items-center gap-2.5 px-2 pt-1">
        <img src="./icons/icon-192.png" alt="Berry Life OS" class="app-icon-img" />
        <div class="min-w-0">
          <div class="font-display font-bold text-[17px] leading-tight">Berry Life OS</div>
          <div class="text-[12px]" style="color:var(--ink-faint)">12 DBs · Configurable</div>
        </div>
      </div>

      <button data-action="open-quickadd" class="btn-primary w-full py-2.5 px-3 flex items-center justify-center gap-2 text-[13.5px]">
        ${icon('plus', 16)} <span>Quick Add / Capture</span>
      </button>

      <nav class="flex flex-col gap-4 flex-1">
        ${groups.map(g => {
          const items = MODULES.filter(m => m.group === g);
          return `<div>
            <div class="px-3 mb-1.5 text-[12px] font-semibold uppercase tracking-wider" style="color:var(--ink-faint)">
              <span>${g}</span>
            </div>
            <div class="flex flex-col gap-0.5">
              ${items.map(m => `
                <button class="nav-item ${ui.route === m.id ? 'active' : ''}" data-action="nav" data-route="${m.id}">
                  ${icon(m.icon, 16)}
                  <span class="truncate flex-1">${m.label}</span>
                  ${m.id === 'tasks' && overdueCount ? `<span class="chip chip-crimson num" style="padding:1px 7px;font-size:12px">${overdueCount}</span>` : ''}
                </button>
              `).join('')}
            </div>
          </div>`;
        }).join('')}
      </nav>

      <div class="space-y-2">
        <button data-action="open-install" class="btn-soft w-full py-2 px-3 text-[12.5px] flex items-center justify-center gap-2">
          ${icon('download', 14)} <span>Install App on Device</span>
        </button>
        <div class="card-soft p-3 text-[12px]" style="color:var(--ink-muted)">
          <div class="flex items-center justify-between gap-1 font-semibold mb-0.5" style="color:var(--ink)">
            <span class="flex items-center gap-1.5">${icon('shield', 14)} Tracker data</span>
            <span class="chip ${isOnline ? 'chip-sage' : 'chip-amber'}" style="padding:1px 7px">${isOnline ? 'Online' : 'Offline'}</span>
          </div>
          <div>${syncEnabled ? 'Cloud sync enabled' : 'Local storage'} · ${esc(state.meta.currencySymbol || '₹')}</div>
        </div>
      </div>
    `;
  }

  function renderTopbar() {
    const activeMod = MODULES.find(m => m.id === ui.route) || MODULES[0];
    const p = getPeriod();
    document.getElementById('topbar').innerHTML = `
      <div class="flex items-center justify-between gap-2 max-w-[1440px] mx-auto">
        <div class="flex items-center gap-2.5 min-w-0">
          <img src="./icons/icon-192.png" alt="Berry OS" class="mobile-only app-icon-img" style="width:32px;height:32px;border-radius:9px" />
          <div class="min-w-0">
            <div class="font-display font-bold text-[18px] md:text-[20px] truncate">${esc(activeMod.label)}</div>
            <div class="text-[12px] truncate hidden sm:block" style="color:var(--ink-faint)">${fmtDate(todayISO(), 'long')} · ${activeMod.db ? `Owning DB: ${DB_LABELS[activeMod.db]}` : 'Unified Hub · 12 Isolated Databases'}</div>
          </div>
        </div>

        <div class="flex items-center gap-1.5 md:gap-2">
          <button data-action="open-search" class="btn-outline px-2.5 md:px-3 py-1.5 text-[12.5px] flex items-center gap-2" title="Global Search (Ctrl/Cmd+K)">
            ${icon('search', 14)}
            <span class="hidden lg:inline" style="color:var(--ink-faint)">Search all 12 DBs…</span>
          </button>

          <div class="seg hidden xl:inline-flex" title="Preview Dynamic Time-of-Day Dashboard">
            ${['morning','afternoon','evening'].map(mode => `
              <button class="${p === mode ? 'active' : ''}" data-action="set-period" data-period="${mode}">${mode === 'morning' ? 'AM' : mode === 'afternoon' ? 'Day' : 'PM'}</button>
            `).join('')}
          </div>

          <button data-action="toggle-theme" class="btn-outline p-1.5" title="Switch Blush Light / Velvet Berry Dark">
            ${icon(state.meta.theme === 'blush' ? 'moon' : 'sun', 16)}
          </button>

          ${ui.route === 'dashboard' ? `
            <button data-action="open-customize" class="btn-soft px-2.5 py-1.5 text-[12.5px] flex items-center gap-1.5" title="Rearrange, resize, hide/show widgets">
              ${icon('sliders', 14)}
              <span class="hidden sm:inline">Customize</span>
            </button>
          ` : ''}

          <button data-action="open-quickadd" class="btn-primary mobile-only p-1.5" title="Quick Add">${icon('plus', 18)}</button>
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
    document.getElementById('mobileNav').innerHTML = `
      <div class="grid grid-cols-5 gap-1">
        ${items.map(it => {
          const active = ui.route === it.id;
          return `<button data-action="${it.id === '__more' ? 'open-mobile-more' : 'nav'}" data-route="${it.id}" class="flex flex-col items-center gap-0.5 py-1.5 rounded-xl" style="color:${active ? 'var(--berry)' : 'var(--ink-muted)'};background:${active ? 'var(--berry-soft)' : 'transparent'}">
            ${icon(it.icon, 19)}
            <span class="text-[12px] font-medium">${it.label}</span>
          </button>`;
        }).join('')}
      </div>
    `;
  }

  /* =====================================================================
     10. DASHBOARD VIEW
  ===================================================================== */
  function renderDashboard() {
    const p = getPeriod();
    const who = state.meta.userName ? `, ${esc(state.meta.userName)}` : '';
    const greetings = {
      morning: { greet: `Good morning${who}`, sub: 'Start gentle — review your AM routine, top priorities, and morning check-in.', icon: 'sun', checkType: 'morning', checkLabel: 'Morning Check-In' },
      afternoon: { greet: `Good afternoon${who}`, sub: 'Stay centered — keep an eye on focus blocks, hydration pace, and meals.', icon: 'sunset', checkType: 'morning', checkLabel: 'Midday Check-In' },
      evening: { greet: `Good evening${who}`, sub: 'Unwind & reflect — complete PM self-care, gratitude, and tomorrow’s setup.', icon: 'moon', checkType: 'evening', checkLabel: 'Evening Check-In' },
    };
    const g = greetings[p];
    const t = todayISO();
    const tasksToday = state.dbs.tasks.items.filter(x => x.due === t);
    const doneToday = tasksToday.filter(x => x.status === 'done').length;
    const habitsDone = state.dbs.habits.items.filter(h => h.doneToday).length;
    const waterTarget = Number(state.dbs.nutrition.targets.waterMl) || 1;
    const waterPct = Math.min(100, Math.round(((Number(state.dbs.nutrition.waterTodayMl) || 0) / waterTarget) * 100));
    const cyc = computeCycleInfo();

    const widgets = state.meta.widgets.filter(w => w.visible);

    return `
      <div class="space-y-5">
        <section class="hero-banner p-5 md:p-7">
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
            <div class="space-y-1.5">
              <div class="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider" style="color:var(--berry)">
                ${icon(g.icon, 15)} <span>${p} mode · ${fmtDate(t, 'long')}</span>
              </div>
              <h1 class="font-display text-[28px] md:text-[34px] font-bold leading-tight">${g.greet}</h1>
              <p class="text-[14px] max-w-2xl" style="color:var(--ink-muted)">${g.sub}</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button data-action="open-checkin" data-type="${g.checkType}" class="btn-primary px-4 py-2 text-[13px] flex items-center gap-2">
                ${icon('heart', 15)} <span>${g.checkLabel}</span>
              </button>
              <button data-action="open-quickadd" data-tab="expense" class="btn-outline px-3.5 py-2 text-[13px] flex items-center gap-1.5">
                ${icon('wallet', 14)} <span>+ Expense</span>
              </button>
              <button data-action="open-quickadd" data-tab="task" class="btn-outline px-3.5 py-2 text-[13px] flex items-center gap-1.5">
                ${icon('tasks', 14)} <span>+ Task</span>
              </button>
              <button data-action="open-quickadd" data-tab="health" class="btn-outline px-3.5 py-2 text-[13px] flex items-center gap-1.5">
                ${icon('drop', 14)} <span>+ Health Log</span>
              </button>
            </div>
          </div>

          <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mt-5 relative z-10">
            <div class="rounded-2xl px-4 py-3 border" style="background:var(--bg-elev);border-color:var(--border)">
              <div class="text-[12px]" style="color:var(--ink-faint)">Tasks Today</div>
              <div class="text-[20px] font-bold num mt-0.5">${doneToday}/${tasksToday.length}</div>
            </div>
            <div class="rounded-2xl px-4 py-3 border" style="background:var(--bg-elev);border-color:var(--border)">
              <div class="text-[12px]" style="color:var(--ink-faint)">Habits Completed</div>
              <div class="text-[20px] font-bold num mt-0.5">${habitsDone}/${state.dbs.habits.items.length}</div>
            </div>
            <div class="rounded-2xl px-4 py-3 border" style="background:var(--bg-elev);border-color:var(--border)">
              <div class="text-[12px]" style="color:var(--ink-faint)">Hydration Pace</div>
              <div class="text-[20px] font-bold num mt-0.5">${waterPct}%</div>
            </div>
            <div class="rounded-2xl px-4 py-3 border" style="background:var(--bg-elev);border-color:var(--border)">
              <div class="text-[12px]" style="color:var(--ink-faint)">Cycle</div>
              <div class="text-[20px] font-bold num mt-0.5">${cyc.configured ? `Day ${cyc.dayOfCycle}` : 'Not set'}</div>
            </div>
          </div>
        </section>

        <section class="dash-grid">
          ${widgets.map(w => renderWidget(w, p)).join('')}
        </section>
      </div>
    `;
  }

  function renderWidget(w, period) {
    const spanCls = w.size === 'full' ? 'span-full' : (w.size === 'half' ? 'span-half' : 'span-compact');
    const t = todayISO();

    if (w.id === 'overdue') {
      const overdue = state.dbs.tasks.items.filter(x => x.status !== 'done' && x.due && x.due < t);
      if (!overdue.length) return '';
      return `
        <div class="card p-4 md:p-5 ${spanCls}" style="background:var(--crimson-soft);border-color:var(--crimson)">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div class="flex items-center gap-2 font-semibold" style="color:var(--crimson)">
              ${icon('alert', 17)} <span>${overdue.length} Overdue Task${overdue.length > 1 ? 's' : ''}</span>
            </div>
            <button data-action="nav" data-route="tasks" class="btn-outline px-3 py-1 text-[12px]">View all tasks</button>
          </div>
          <div class="grid md:grid-cols-2 gap-2.5">
            ${overdue.map(x => `
              <div class="flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 border" style="background:var(--bg-elev);border-color:var(--border)">
                <div class="flex items-center gap-2.5 min-w-0">
                  <button class="check-circle" data-action="toggle-task" data-id="${x.id}"></button>
                  <div class="min-w-0">
                    <div class="font-medium text-[13.5px] truncate">${esc(x.title)}</div>
                    <div class="text-[12px]" style="color:var(--crimson)">Due ${fmtDate(x.due)} · ${x.priority} priority</div>
                  </div>
                </div>
                <button data-action="open-reschedule" data-id="${x.id}" class="btn-soft px-2.5 py-1 text-[12px] whitespace-nowrap">Reschedule</button>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    if (w.id === 'tasks') {
      const list = state.dbs.tasks.items.filter(x => x.due === t || (x.status !== 'done' && x.due && x.due < t)).slice(0, 6);
      return `
        <div class="card p-5 ${spanCls}">
          <div class="flex items-center justify-between mb-3.5">
            <h2 class="font-display font-bold text-[18px]">Today’s Tasks & Priorities</h2>
            <button data-action="nav" data-route="tasks" class="btn-ghost px-2 py-1 text-[12px] flex items-center gap-1">Open ${icon('arrowR', 13)}</button>
          </div>
          <div class="space-y-2">
            ${list.length ? list.map(x => `
              <div class="flex items-center gap-3 p-2.5 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)">
                <button class="check-circle ${x.status === 'done' ? 'done' : ''}" data-action="toggle-task" data-id="${x.id}">${x.status === 'done' ? icon('check', 12) : ''}</button>
                <div class="min-w-0 flex-1">
                  <div class="text-[13.5px] font-medium truncate ${x.status === 'done' ? 'line-through opacity-55' : ''}">${esc(x.title)}</div>
                  <div class="text-[12px]" style="color:var(--ink-faint)">${x.time || 'Anytime'} · ${x.estMin || 0} min</div>
                </div>
                <span class="chip ${x.priority === 'high' ? 'chip-crimson' : x.priority === 'medium' ? 'chip-amber' : 'chip-neutral'}">${x.priority}</span>
              </div>
            `).join('') : `<div class="text-[13px] py-4 text-center" style="color:var(--ink-faint)">No tasks for today yet.</div>`}
          </div>
        </div>
      `;
    }

    if (w.id === 'schedule') {
      const evts = getProjectedEvents().filter(e => e.date === t).slice(0, 6);
      return `
        <div class="card p-5 ${spanCls}">
          <div class="flex items-center justify-between mb-3.5">
            <div>
              <h2 class="font-display font-bold text-[18px]">Today’s Schedule</h2>
              <div class="text-[12px]" style="color:var(--ink-faint)">Projected from all 12 DBs</div>
            </div>
            <button data-action="nav" data-route="calendar" class="btn-ghost px-2 py-1 text-[12px] flex items-center gap-1">Calendar ${icon('arrowR', 13)}</button>
          </div>
          <div class="space-y-2">
            ${evts.length ? evts.map(e => `
              <button data-action="nav" data-route="${e.ownerRoute}" class="w-full text-left flex items-center gap-3 p-2.5 rounded-xl border hover:opacity-90" style="background:var(--bg-soft);border-color:var(--border)">
                <div class="text-[12px] font-semibold num w-12 shrink-0" style="color:var(--berry)">${esc(e.time)}</div>
                <div class="w-1 h-8 rounded-full shrink-0" style="background:${e.color}"></div>
                <div class="min-w-0 flex-1">
                  <div class="text-[13.5px] font-medium truncate ${e.done ? 'line-through opacity-55' : ''}">${esc(e.title)}</div>
                  <div class="text-[12px] truncate" style="color:var(--ink-faint)">${DB_LABELS[e.ownerDb]} · ${esc(e.sub)}</div>
                </div>
              </button>
            `).join('') : `<div class="text-[13px] py-4 text-center" style="color:var(--ink-faint)">No scheduled events today.</div>`}
          </div>
        </div>
      `;
    }

    if (w.id === 'habits') {
      return `
        <div class="card p-5 ${spanCls}">
          <div class="flex items-center justify-between mb-3">
            <h2 class="font-display font-bold text-[17px]">Habits & Streaks</h2>
            <button data-action="nav" data-route="habits" class="btn-ghost px-2 py-1 text-[12px]">All</button>
          </div>
          <div class="space-y-2.5">
            ${state.dbs.habits.items.length ? state.dbs.habits.items.slice(0, 4).map(h => `
              <div class="flex items-center justify-between gap-2">
                <button data-action="toggle-habit" data-id="${h.id}" class="flex items-center gap-2.5 min-w-0 text-left">
                  <span class="check-circle ${h.doneToday ? 'done' : ''}">${h.doneToday ? icon('check', 12) : ''}</span>
                  <span class="text-[13px] truncate ${h.doneToday ? 'line-through opacity-60' : ''}">${esc(h.name)}</span>
                </button>
                <span class="chip chip-berry num">${h.streak || 0}d</span>
              </div>
            `).join('') : `<div class="text-[13px] py-4 text-center" style="color:var(--ink-faint)">No habits configured yet.</div>`}
          </div>
        </div>
      `;
    }

    if (w.id === 'water') {
      const ml = Number(state.dbs.nutrition.waterTodayMl) || 0;
      const target = Number(state.dbs.nutrition.targets.waterMl) || 2500;
      const pct = Math.min(100, Math.round((ml / target) * 100));
      const r = 36, c = 2 * Math.PI * r, off = c - (pct / 100) * c;
      return `
        <div class="card p-5 ${spanCls} flex flex-col justify-between">
          <div class="flex items-center justify-between mb-2">
            <h2 class="font-display font-bold text-[17px]">Water Intake</h2>
            <span class="chip chip-berry num">${pct}%</span>
          </div>
          <div class="flex items-center gap-4 my-2">
            <svg width="90" height="90" viewBox="0 0 90 90" class="shrink-0">
              <circle cx="45" cy="45" r="${r}" fill="none" stroke="var(--bg-pill)" stroke-width="9"/>
              <circle cx="45" cy="45" r="${r}" fill="none" stroke="var(--berry)" stroke-width="9" stroke-linecap="round"
                stroke-dasharray="${c}" stroke-dashoffset="${off}" transform="rotate(-90 45 45)"/>
              <text x="45" y="49" text-anchor="middle" fill="var(--ink)" font-size="14" font-weight="700" class="num">${(ml/1000).toFixed(2)}L</text>
            </svg>
            <div class="space-y-1">
              <div class="text-[13px] font-semibold num">${ml} / ${target} ml</div>
              <div class="text-[12px]" style="color:var(--ink-faint)">${Math.max(0, target - ml)} ml left today</div>
            </div>
          </div>
          <div class="flex gap-2 mt-1">
            <button data-action="add-water" data-ml="250" class="btn-soft flex-1 py-1.5 text-[12px]">+250 ml</button>
            <button data-action="add-water" data-ml="500" class="btn-soft flex-1 py-1.5 text-[12px]">+500 ml</button>
          </div>
        </div>
      `;
    }

    if (w.id === 'finance') {
      const fs = computeFinanceStats();
      return `
        <div class="card p-5 ${spanCls}">
          <div class="flex items-center justify-between mb-3">
            <h2 class="font-display font-bold text-[17px]">Finance Summary</h2>
            <button data-action="nav" data-route="finance" class="btn-ghost px-2 py-1 text-[12px] flex items-center gap-1">Open</button>
          </div>
          <div class="space-y-2.5">
            <div class="flex items-baseline justify-between">
              <span class="text-[12px]" style="color:var(--ink-faint)">Month Spend</span>
              <span class="text-[20px] font-bold num">${fmtCurrency(fs.expenses)}</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${fs.budgetPct}%"></div></div>
            <div class="flex justify-between text-[12px] num" style="color:var(--ink-muted)">
              <span>Budget ${fmtCurrency(state.dbs.finance.monthlyBudget)}</span>
              <span>${fs.budgetPct}% used</span>
            </div>
            <div class="pt-2 border-t flex justify-between text-[12.5px]" style="border-color:var(--border)">
              <span style="color:var(--ink-faint)">Net Worth</span>
              <span class="font-semibold num" style="color:var(--sage)">${fmtCurrency(fs.netWorth)}</span>
            </div>
          </div>
        </div>
      `;
    }

    if (w.id === 'selfcare') {
      const isPM = period === 'evening';
      const steps = isPM ? state.dbs.selfcare.skincarePM : state.dbs.selfcare.skincareAM;
      return `
        <div class="card p-5 ${spanCls}">
          <div class="flex items-center justify-between mb-3">
            <div>
              <h2 class="font-display font-bold text-[17px]">Self-Care · ${isPM ? 'PM Skincare' : 'AM Skincare'}</h2>
              <div class="text-[12px]" style="color:var(--ink-faint)">Auto-switched for ${period} mode</div>
            </div>
            <button data-action="nav" data-route="selfcare" class="btn-ghost px-2 py-1 text-[12px]">All</button>
          </div>
          <div class="space-y-2">
            ${steps.length ? steps.slice(0, 4).map(s => `
              <button data-action="toggle-sc-step" data-list="${isPM ? 'skincarePM' : 'skincareAM'}" data-id="${s.id}" class="w-full text-left flex items-center gap-2.5 p-2 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)">
                <span class="check-circle ${s.done ? 'done' : ''}">${s.done ? icon('check', 12) : ''}</span>
                <span class="text-[12px] font-semibold w-4" style="color:var(--berry)">${s.order || ''}.</span>
                <span class="text-[13px] truncate flex-1 ${s.done ? 'line-through opacity-55' : ''}">${esc(s.step)} — <span style="color:var(--ink-muted)">${esc(s.product)}</span></span>
              </button>
            `).join('') : `<div class="text-[13px] py-4 text-center" style="color:var(--ink-faint)">No routine steps added yet.</div>`}
          </div>
        </div>
      `;
    }

    if (w.id === 'wellness') {
      const logs = state.dbs.nutrition.logs.filter(l => l.date === t);
      const tot = logs.reduce((a, b) => ({ cal: a.cal + (Number(b.cal)||0), p: a.p + (Number(b.p)||0), c: a.c + (Number(b.c)||0), f: a.f + (Number(b.f)||0) }), { cal: 0, p: 0, c: 0, f: 0 });
      const tg = state.dbs.nutrition.targets;
      const latestW = state.dbs.fitness.weights[state.dbs.fitness.weights.length - 1];
      return `
        <div class="card p-5 ${spanCls}">
          <div class="flex items-center justify-between mb-3">
            <h2 class="font-display font-bold text-[17px]">Fitness & Nutrition</h2>
            <div class="flex gap-1">
              <button data-action="nav" data-route="fitness" class="btn-ghost px-2 py-1 text-[12px]">Fitness</button>
              <button data-action="nav" data-route="nutrition" class="btn-ghost px-2 py-1 text-[12px]">Nutrition</button>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-3 mb-3">
            <div class="p-3 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)">
              <div class="text-[12px]" style="color:var(--ink-faint)">Calories Today</div>
              <div class="text-[18px] font-bold num">${tot.cal} <span class="text-[12px] font-normal" style="color:var(--ink-faint)">/ ${tg.calories || 0}</span></div>
            </div>
            <div class="p-3 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)">
              <div class="text-[12px]" style="color:var(--ink-faint)">Latest Weight</div>
              <div class="text-[18px] font-bold num">${latestW ? `${latestW.kg} kg` : '—'}</div>
            </div>
          </div>
          <div class="space-y-2 text-[12px]">
            ${[['Protein', tot.p, tg.protein || 1, '#B8336A'], ['Carbs', tot.c, tg.carbs || 1, '#D86492'], ['Fat', tot.f, tg.fat || 1, '#8A2959']].map(([lbl, v, mx, col]) => `
              <div>
                <div class="flex justify-between mb-1"><span>${lbl}</span><span class="num font-semibold">${v}g / ${mx}g</span></div>
                <div class="progress-track" style="height:6px"><div class="progress-fill" style="width:${Math.min(100, Math.round((v/mx)*100))}%;background:${col}"></div></div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    if (w.id === 'goals') {
      return `
        <div class="card p-5 ${spanCls}">
          <div class="flex items-center justify-between mb-3">
            <h2 class="font-display font-bold text-[17px]">Goals & Progress</h2>
            <button data-action="nav" data-route="projects" class="btn-ghost px-2 py-1 text-[12px]">Open</button>
          </div>
          <div class="space-y-3">
            ${state.dbs.projects.items.length ? state.dbs.projects.items.map(pr => `
              <div>
                <div class="flex justify-between text-[13px] mb-1"><span class="font-medium truncate pr-2">${esc(pr.title)}</span><span class="num font-semibold" style="color:var(--berry)">${pr.progress || 0}%</span></div>
                <div class="progress-track" style="height:7px"><div class="progress-fill" style="width:${pr.progress || 0}%"></div></div>
              </div>
            `).join('') : `<div class="text-[13px] py-4 text-center" style="color:var(--ink-faint)">No projects or goals yet.</div>`}
          </div>
        </div>
      `;
    }

    if (w.id === 'appointments') {
      const appts = [
        ...state.dbs.selfcare.appointments.map(a => ({ title: a.title, sub: a.salon || '', date: a.date, time: a.time, route: 'selfcare' })),
        ...state.dbs.health.appointments.map(a => ({ title: a.title, sub: a.doctor || '', date: a.date, time: a.time, route: 'health' })),
      ].sort((a, b) => (a.date || '').localeCompare(b.date || '')).slice(0, 4);
      return `
        <div class="card p-5 ${spanCls}">
          <div class="flex items-center justify-between mb-3">
            <h2 class="font-display font-bold text-[17px]">Upcoming Appointments</h2>
          </div>
          <div class="space-y-2">
            ${appts.length ? appts.map(a => `
              <button data-action="nav" data-route="${a.route}" class="w-full text-left p-2.5 rounded-xl border flex justify-between items-center gap-2" style="background:var(--bg-soft);border-color:var(--border)">
                <div class="min-w-0">
                  <div class="text-[13px] font-medium truncate">${esc(a.title)}</div>
                  <div class="text-[12px] truncate" style="color:var(--ink-faint)">${esc(a.sub)}</div>
                </div>
                <span class="chip chip-berry num">${fmtDate(a.date)}</span>
              </button>
            `).join('') : `<div class="text-[13px] py-4 text-center" style="color:var(--ink-faint)">No upcoming appointments.</div>`}
          </div>
        </div>
      `;
    }

    if (w.id === 'reminders') {
      const insights = generateAIInsights().slice(0, 3);
      return `
        <div class="card p-5 ${spanCls}">
          <div class="flex items-center justify-between mb-3">
            <h2 class="font-display font-bold text-[17px]">Reminders & Alerts</h2>
            <button data-action="nav" data-route="ai" class="btn-ghost px-2 py-1 text-[12px]">AI View</button>
          </div>
          <div class="space-y-2">
            ${insights.map(ins => `
              <div class="p-2.5 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)">
                <div class="text-[12.5px] font-semibold">${esc(ins.title)}</div>
                <div class="text-[12px] mt-0.5" style="color:var(--ink-muted)">${esc(ins.body)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    if (w.id === 'quicknotes') {
      return `
        <div class="card p-5 ${spanCls}">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h2 class="font-display font-bold text-[17px]">Quick Notes & Brain Dump</h2>
            <button data-action="nav" data-route="journal" class="btn-ghost px-2 py-1 text-[12px]">Open Journal & Notes</button>
          </div>
          <form data-submit="quick-braindump" class="flex gap-2 mb-3">
            <input name="text" class="input flex-1" placeholder="Capture a thought, idea, or expense…" />
            <button type="submit" class="btn-primary px-4 py-2 text-[13px] whitespace-nowrap">Save</button>
          </form>
          <div class="flex flex-wrap gap-2">
            ${state.dbs.journal.brainDump.slice(0, 4).map(b => `
              <span class="chip chip-neutral py-1.5 px-3">${esc(b.text)}</span>
            `).join('')}
          </div>
        </div>
      `;
    }

    return '';
  }

  /* =====================================================================
     11. GLOBAL CALENDAR
  ===================================================================== */
  function renderCalendar() {
    const allEvts = getProjectedEvents().filter(e => ui.calFilters[e.ownerDb] !== false);
    const anchor = ui.calAnchor;
    const weekStart = getMondayISO(anchor);
    const filterKeys = ['tasks','calendar','finance','health','selfcare','fitness','homepets','inventory'];

    let body = '';
    if (ui.calView === 'month') {
      const d = parseISO(anchor);
      const firstOfMonth = new Date(d.getFullYear(), d.getMonth(), 1);
      const startISO = getMondayISO(toISO(firstOfMonth));
      const cells = Array.from({ length: 42 }, (_, i) => addDaysISO(startISO, i));
      body = `
        <div class="grid grid-cols-7 gap-1 mb-1.5 text-center text-[12px] font-semibold" style="color:var(--ink-faint)">
          ${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(w => `<div class="py-1">${w}</div>`).join('')}
        </div>
        <div class="grid grid-cols-7 gap-1.5">
          ${cells.map(iso => {
            const inMonth = parseISO(iso).getMonth() === d.getMonth();
            const isToday = iso === todayISO();
            const dayEvts = allEvts.filter(e => e.date === iso);
            return `<div class="min-h-[84px] md:min-h-[104px] rounded-2xl p-1.5 md:p-2 border transition" style="background:${isToday ? 'var(--berry-soft)' : 'var(--bg-elev)'};border-color:${isToday ? 'var(--berry)' : 'var(--border)'};opacity:${inMonth ? 1 : 0.45}">
              <div class="text-[12px] font-semibold num mb-1 flex justify-between items-center">
                <span style="color:${isToday ? 'var(--berry)' : 'var(--ink)'}">${parseISO(iso).getDate()}</span>
                ${dayEvts.length > 2 ? `<span class="text-[12px]" style="color:var(--ink-faint)">${dayEvts.length}</span>` : ''}
              </div>
              <div class="space-y-1">
                ${dayEvts.slice(0, 2).map(e => `
                  <button data-action="nav" data-route="${e.ownerRoute}" title="${esc(e.title)} (${DB_LABELS[e.ownerDb]})" class="w-full text-left truncate px-1.5 py-0.5 rounded-md text-[12px] text-white" style="background:${e.color};opacity:${e.done ? 0.5 : 1}">${esc(e.title)}</button>
                `).join('')}
                ${dayEvts.length > 2 ? `<div class="text-[12px] px-1" style="color:var(--berry)">+${dayEvts.length - 2} more</div>` : ''}
              </div>
            </div>`;
          }).join('')}
        </div>
      `;
    } else if (ui.calView === 'week') {
      const days = Array.from({ length: 7 }, (_, i) => addDaysISO(weekStart, i));
      body = `
        <div class="grid grid-cols-1 md:grid-cols-7 gap-2.5">
          ${days.map((iso, i) => {
            const isToday = iso === todayISO();
            const dayEvts = allEvts.filter(e => e.date === iso);
            return `<div class="card p-3 min-h-[150px]" style="border-color:${isToday ? 'var(--berry)' : 'var(--border)'}">
              <div class="flex justify-between items-center mb-2 pb-1.5 border-b" style="border-color:var(--border)">
                <span class="text-[12px] font-semibold" style="color:${isToday ? 'var(--berry)' : 'var(--ink-muted)'}">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]}</span>
                <span class="text-[13px] font-bold num">${parseISO(iso).getDate()}</span>
              </div>
              <div class="space-y-1.5">
                ${dayEvts.length ? dayEvts.map(e => `
                  <button data-action="nav" data-route="${e.ownerRoute}" class="w-full text-left p-2 rounded-xl text-white text-[12px]" style="background:${e.color};opacity:${e.done ? 0.55 : 1}">
                    <div class="font-semibold num opacity-90">${e.time}</div>
                    <div class="truncate">${esc(e.title)}</div>
                  </button>
                `).join('') : `<div class="text-[12px] py-3" style="color:var(--ink-faint)">Free day</div>`}
              </div>
            </div>`;
          }).join('')}
        </div>
      `;
    } else if (ui.calView === 'day') {
      const dayEvts = allEvts.filter(e => e.date === anchor);
      body = `
        <div class="grid lg:grid-cols-3 gap-4">
          <div class="lg:col-span-2 card p-5 space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h3 class="font-display font-bold text-[19px]">${fmtDate(anchor, 'long')}</h3>
              <button data-action="ai-timeblock" class="btn-soft px-3 py-1.5 text-[12px] flex items-center gap-1.5">${icon('wand', 14)} AI Time-Block Day</button>
            </div>
            ${dayEvts.length ? dayEvts.map(e => `
              <div class="flex items-center gap-3 p-3 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)">
                <div class="num font-bold text-[13px] w-14 shrink-0" style="color:var(--berry)">${e.time}</div>
                <div class="w-1.5 h-10 rounded-full shrink-0" style="background:${e.color}"></div>
                <div class="flex-1 min-w-0">
                  <div class="font-semibold text-[14px]">${esc(e.title)}</div>
                  <div class="text-[12px]" style="color:var(--ink-faint)">Owned by <strong>${DB_LABELS[e.ownerDb]}</strong> · ${esc(e.sub)}</div>
                </div>
                <button data-action="nav" data-route="${e.ownerRoute}" class="btn-outline px-2.5 py-1 text-[12px]">Open DB</button>
              </div>
            `).join('') : `<div class="text-[13px] py-8 text-center" style="color:var(--ink-faint)">No events scheduled for ${fmtDate(anchor)}.</div>`}
          </div>
          <div class="card p-5">
            <h3 class="font-display font-bold text-[17px] mb-2">Add Standalone Event</h3>
            <form data-submit="add-cal-event" class="space-y-2.5">
              <input name="title" required class="input" placeholder="Event title" />
              <div class="grid grid-cols-2 gap-2">
                <input name="date" type="date" value="${anchor}" class="input" />
                <input name="time" type="time" value="16:00" class="input" />
              </div>
              <input name="category" class="input" placeholder="Category (e.g. Work, Personal, Social)" />
              <button type="submit" class="btn-primary w-full py-2 text-[13px]">Add to Calendar DB</button>
            </form>
          </div>
        </div>
      `;
    } else {
      const upcoming = allEvts.filter(e => e.date >= addDaysISO(todayISO(), -2)).slice(0, 30);
      body = `
        <div class="card p-4 md:p-5 space-y-2">
          ${upcoming.length ? upcoming.map(e => `
            <div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)">
              <div class="flex items-center gap-3 min-w-0">
                <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${e.color}"></span>
                <div class="min-w-0">
                  <div class="font-medium text-[13.5px] truncate">${esc(e.title)}</div>
                  <div class="text-[12px]" style="color:var(--ink-faint)">${DB_LABELS[e.ownerDb]} · ${esc(e.sub)}</div>
                </div>
              </div>
              <div class="flex items-center gap-2">
                <span class="chip chip-neutral num">${fmtDate(e.date)} · ${e.time}</span>
                <button data-action="nav" data-route="${e.ownerRoute}" class="btn-ghost px-2 py-1 text-[12px]">Go</button>
              </div>
            </div>
          `).join('') : `<div class="text-[13px] py-8 text-center" style="color:var(--ink-faint)">No upcoming events.</div>`}
        </div>
      `;
    }

    return `
      <div class="space-y-4">
        <div class="card p-4 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2">
            <button data-action="cal-shift" data-dir="-1" class="btn-outline p-1.5">${icon('chevL', 16)}</button>
            <button data-action="cal-today" class="btn-soft px-3 py-1.5 text-[12.5px]">Today</button>
            <button data-action="cal-shift" data-dir="1" class="btn-outline p-1.5">${icon('chevR', 16)}</button>
            <span class="font-display font-bold text-[18px] ml-2">${fmtDate(anchor, 'month')}</span>
          </div>
          <div class="seg">
            ${['day','week','month','agenda'].map(v => `<button class="${ui.calView === v ? 'active' : ''}" data-action="cal-view" data-view="${v}">${v[0].toUpperCase()+v.slice(1)}</button>`).join('')}
          </div>
        </div>
        <div class="flex items-center gap-1.5 overflow-x-auto no-scroll pb-1">
          <span class="text-[12px] font-medium mr-1 whitespace-nowrap" style="color:var(--ink-faint)">Modules:</span>
          ${filterKeys.map(k => `
            <button data-action="cal-filter" data-db="${k}" class="chip cursor-pointer ${ui.calFilters[k] !== false ? 'chip-berry' : 'chip-neutral'}">${DB_LABELS[k]}</button>
          `).join('')}
        </div>
        ${body}
      </div>
    `;
  }

  /* =====================================================================
     12. TASKS, PROJECTS & GOALS, HABITS
  ===================================================================== */
  function renderTasks() {
    const t = todayISO();
    const items = state.dbs.tasks.items;
    const overdue = items.filter(x => x.status !== 'done' && x.due && x.due < t);
    const today = items.filter(x => x.status !== 'done' && x.due === t);
    const upcoming = items.filter(x => x.status !== 'done' && x.due > t);
    const done = items.filter(x => x.status === 'done');

    const groupHTML = (title, list, accent) => list.length ? `
      <div class="card p-5 space-y-2.5">
        <div class="flex items-center justify-between">
          <h3 class="font-display font-bold text-[18px]" style="color:${accent || 'var(--ink)'}">${title}</h3>
          <span class="chip chip-neutral num">${list.length}</span>
        </div>
        ${list.map(x => `
          <div class="p-3 rounded-xl border space-y-2" style="background:var(--bg-soft);border-color:var(--border)">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-3 min-w-0 flex-1">
                <button class="check-circle ${x.status === 'done' ? 'done' : ''}" data-action="toggle-task" data-id="${x.id}">${x.status === 'done' ? icon('check', 12) : ''}</button>
                <div class="min-w-0">
                  <div class="font-medium text-[14px] ${x.status === 'done' ? 'line-through opacity-55' : ''}">${esc(x.title)}</div>
                  <div class="text-[12px] flex flex-wrap gap-x-2" style="color:var(--ink-faint)">
                    <span>Due ${fmtDate(x.due)} ${x.time || ''}</span>
                    <span>· Est ${x.estMin || 0}m / Act ${x.actMin || 0}m</span>
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-1.5">
                <span class="chip ${x.priority === 'high' ? 'chip-crimson' : x.priority === 'medium' ? 'chip-amber' : 'chip-neutral'}">${x.priority}</span>
                ${x.status !== 'done' ? `<button data-action="open-reschedule" data-id="${x.id}" class="btn-outline px-2 py-1 text-[12px]">Reschedule</button>` : ''}
                <button data-action="del-task" data-id="${x.id}" class="btn-ghost p-1.5" title="Delete">${icon('trash', 14)}</button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    ` : '';

    return `
      <div class="space-y-4">
        <div class="card p-5">
          <h2 class="font-display font-bold text-[18px] mb-3">Add New Task</h2>
          <form data-submit="add-task" class="grid md:grid-cols-12 gap-2.5">
            <input name="title" required class="input md:col-span-4" placeholder="What needs to happen?" />
            <input name="due" type="date" value="${t}" class="input md:col-span-2" />
            <input name="time" type="time" value="10:00" class="input md:col-span-2" />
            <select name="priority" class="input md:col-span-2">
              <option value="high">High priority</option>
              <option value="medium" selected>Medium priority</option>
              <option value="low">Low priority</option>
            </select>
            <button type="submit" class="btn-primary md:col-span-2 py-2 text-[13px]">Add Task</button>
          </form>
        </div>
        ${groupHTML('Overdue — Needs Action', overdue, 'var(--crimson)')}
        ${groupHTML('Today', today, 'var(--berry)')}
        ${groupHTML('Upcoming', upcoming)}
        ${groupHTML('Completed', done, 'var(--sage)')}
      </div>
    `;
  }

  function renderProjects() {
    return `
      <div class="space-y-4">
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          ${state.dbs.projects.items.map(pr => `
            <div class="card p-5 flex flex-col gap-3">
              <div class="flex justify-between items-start gap-2">
                <div>
                  <span class="chip chip-berry mb-2">${esc(pr.category || 'Goal')}</span>
                  <h3 class="font-display font-bold text-[18px]">${esc(pr.title)}</h3>
                  <div class="text-[12px] mt-0.5" style="color:var(--ink-faint)">Target: ${fmtDate(pr.targetDate)}</div>
                </div>
                <span class="text-[18px] font-bold num" style="color:var(--berry)">${pr.progress || 0}%</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${pr.progress || 0}%"></div></div>
              <div class="space-y-1.5 pt-1">
                ${(pr.milestones || []).map(ms => `
                  <button data-action="toggle-milestone" data-proj="${pr.id}" data-ms="${ms.id}" class="w-full text-left flex items-center gap-2 text-[13px]">
                    <span class="check-circle ${ms.done ? 'done' : ''}" style="width:18px;height:18px">${ms.done ? icon('check', 11) : ''}</span>
                    <span class="${ms.done ? 'line-through opacity-55' : ''}">${esc(ms.text)}</span>
                  </button>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
        <div class="card p-5">
          <h3 class="font-display font-bold text-[18px] mb-3">Create New Project / Goal</h3>
          <form data-submit="add-project" class="grid md:grid-cols-12 gap-2.5">
            <input name="title" required class="input md:col-span-5" placeholder="Goal or project title" />
            <input name="category" class="input md:col-span-3" placeholder="Category" />
            <input name="targetDate" type="date" value="${addDaysISO(todayISO(), 45)}" class="input md:col-span-2" />
            <button type="submit" class="btn-primary md:col-span-2 py-2 text-[13px]">Create</button>
          </form>
        </div>
      </div>
    `;
  }

  function renderHabits() {
    return `
      <div class="space-y-4">
        <div class="card p-5 space-y-3">
          <div>
            <h2 class="font-display font-bold text-[19px]">Daily & Weekly Habits</h2>
            <div class="text-[12px]" style="color:var(--ink-faint)">Checkboxes, numeric targets, streaks & consistency</div>
          </div>
          <div class="space-y-2.5">
            ${state.dbs.habits.items.length ? state.dbs.habits.items.map(h => {
              const hist = Array.isArray(h.history) && h.history.length ? h.history : [!!h.doneToday];
              const consistency = Math.round((hist.filter(Boolean).length / hist.length) * 100);
              return `<div class="p-3.5 rounded-2xl border flex flex-wrap items-center justify-between gap-3" style="background:var(--bg-soft);border-color:var(--border)">
                <div class="flex items-center gap-3 min-w-0">
                  <button class="check-circle ${h.doneToday ? 'done' : ''}" data-action="toggle-habit" data-id="${h.id}">${h.doneToday ? icon('check', 12) : ''}</button>
                  <div class="min-w-0">
                    <div class="font-semibold text-[14px]">${esc(h.name)}</div>
                    <div class="text-[12px]" style="color:var(--ink-faint)">${h.freq} · ${h.type === 'number' ? `${h.value}/${h.target} ${h.unit || ''}` : 'Checkbox'} · ${consistency}% consistency</div>
                  </div>
                </div>
                <div class="flex items-center gap-3">
                  <div class="flex gap-1">
                    ${hist.map(ok => `<span class="w-4 h-4 rounded-md" style="background:${ok ? 'var(--berry)' : 'var(--bg-pill)'}"></span>`).join('')}
                  </div>
                  <span class="chip chip-berry num">${h.streak || 0}d streak</span>
                </div>
              </div>`;
            }).join('') : `<div class="text-[13px] py-4 text-center" style="color:var(--ink-faint)">No habits yet. Add one below.</div>`}
          </div>
        </div>
        <div class="card p-5">
          <h3 class="font-display font-bold text-[17px] mb-3">Add Habit</h3>
          <form data-submit="add-habit" class="grid md:grid-cols-12 gap-2.5">
            <input name="name" required class="input md:col-span-5" placeholder="Habit name" />
            <select name="freq" class="input md:col-span-3"><option>Daily</option><option>Weekly</option><option>Monthly</option></select>
            <input name="target" type="number" min="1" value="1" class="input md:col-span-2" placeholder="Target" />
            <button type="submit" class="btn-primary md:col-span-2 py-2 text-[13px]">Add Habit</button>
          </form>
        </div>
      </div>
    `;
  }

  /* =====================================================================
     13. FINANCE & HEALTH
  ===================================================================== */
  function renderFinance() {
    const fs = computeFinanceStats();
    const f = state.dbs.finance;
    const cats = f.categories && f.categories.length ? f.categories : DEFAULT_FINANCE_CATEGORIES;

    return `
      <div class="space-y-4">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
          ${[
            ['Net Worth', fmtCurrency(fs.netWorth), 'Assets minus liabilities', 'var(--berry)'],
            ['Month Income', fmtCurrency(fs.income), 'Credited this month', 'var(--sage)'],
            ['Month Expenses', fmtCurrency(fs.expenses), `${fs.budgetPct}% of ${fmtCurrency(f.monthlyBudget)} budget`, 'var(--crimson)'],
            ['Investments', fmtCurrency(f.investments.reduce((s,i)=>s+(Number(i.value)||0),0)), `${f.investments.length} holdings`, 'var(--plum)'],
          ].map(([k, v, sub, col]) => `
            <div class="card p-4">
              <div class="text-[12px]" style="color:var(--ink-faint)">${k}</div>
              <div class="text-[22px] font-bold num mt-1" style="color:${col}">${v}</div>
              <div class="text-[12px] mt-0.5" style="color:var(--ink-muted)">${sub}</div>
            </div>
          `).join('')}
        </div>

        <div class="card p-5">
          <h3 class="font-display font-bold text-[18px] mb-3">Record Expense or Income (${esc(state.meta.currencySymbol || '₹')})</h3>
          <form data-submit="add-finance" class="grid md:grid-cols-12 gap-2.5">
            <select name="type" class="input md:col-span-2"><option value="expense">Expense</option><option value="income">Income</option></select>
            <input name="title" required class="input md:col-span-3" placeholder="Description" />
            <input name="amount" type="number" min="1" required class="input md:col-span-2" placeholder="Amount" />
            <select name="category" class="input md:col-span-2">
              ${cats.map(c => `<option>${esc(c)}</option>`).join('')}
            </select>
            <select name="account" class="input md:col-span-2">
              <option value="">No account</option>
              ${f.accounts.map(a => `<option>${esc(a.name)}</option>`).join('')}
            </select>
            <button type="submit" class="btn-primary md:col-span-1 py-2 text-[13px]">Add</button>
          </form>
        </div>

        <div class="grid lg:grid-cols-2 gap-4">
          <div class="card p-5 space-y-3">
            <div class="flex justify-between items-center">
              <h3 class="font-display font-bold text-[18px]">Budget vs Actual</h3>
              <button data-action="nav" data-route="settings" class="btn-ghost px-2 py-1 text-[12px]">Configure</button>
            </div>
            ${Object.keys(f.categoryBudgets).length ? Object.entries(f.categoryBudgets).map(([cat, bud]) => {
              const spent = fs.byCat[cat] || 0;
              const budNum = Number(bud) || 1;
              const pct = Math.min(100, Math.round((spent / budNum) * 100));
              return `<div>
                <div class="flex justify-between text-[13px] mb-1">
                  <span>${esc(cat)}</span>
                  <span class="num font-semibold" style="color:${spent > budNum ? 'var(--crimson)' : 'var(--ink)'}">${fmtCurrency(spent)} / ${fmtCurrency(budNum)}</span>
                </div>
                <div class="progress-track" style="height:7px"><div class="progress-fill" style="width:${pct}%;background:${spent > budNum ? 'var(--crimson)' : 'var(--berry)'}"></div></div>
              </div>`;
            }).join('') : `<div class="text-[13px] py-4 text-center" style="color:var(--ink-faint)">No category budgets set yet. Configure them in Config & Settings.</div>`}
          </div>

          <div class="card p-5 space-y-4">
            <div>
              <h3 class="font-display font-bold text-[18px] mb-2">Accounts & Credit Cards</h3>
              <div class="space-y-2">
                ${f.accounts.length ? f.accounts.map(a => `
                  <div class="p-3 rounded-xl border flex justify-between items-center" style="background:var(--bg-soft);border-color:var(--border)">
                    <div>
                      <div class="font-medium text-[13.5px]">${esc(a.name)}</div>
                      <div class="text-[12px]" style="color:var(--ink-faint)">${esc(a.type || '')}${a.dueDate ? ` · Due ${fmtDate(a.dueDate)}` : ''}</div>
                    </div>
                    <span class="font-bold num" style="color:${Number(a.balance) < 0 ? 'var(--crimson)' : 'var(--sage)'}">${fmtCurrency(a.balance)}</span>
                  </div>
                `).join('') : `<div class="text-[13px] py-2" style="color:var(--ink-faint)">No accounts configured yet.</div>`}
              </div>
            </div>
            <div>
              <h4 class="font-semibold text-[14px] mb-2">Loans & Recurring Bills</h4>
              <div class="space-y-1.5 text-[13px]">
                ${f.loans.map(l => `<div class="flex justify-between p-2.5 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)"><span>${esc(l.name)} · ${l.rate || 0}%</span><span class="num">EMI ${fmtCurrency(l.emi)} · Bal ${fmtCurrency(l.principal)}</span></div>`).join('')}
                ${f.bills.map(b => `<div class="flex justify-between items-center p-2.5 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)">
                  <button data-action="toggle-bill" data-id="${b.id}" class="flex items-center gap-2">
                    <span class="check-circle ${b.paid ? 'done' : ''}" style="width:18px;height:18px">${b.paid ? icon('check', 10) : ''}</span>
                    <span class="${b.paid ? 'line-through opacity-55' : ''}">${esc(b.title)} (${fmtDate(b.due)})</span>
                  </button>
                  <span class="num font-semibold">${fmtCurrency(b.amount)}</span>
                </div>`).join('')}
              </div>
            </div>
          </div>
        </div>

        <div class="grid lg:grid-cols-2 gap-4">
          <div class="card p-5">
            <h3 class="font-display font-bold text-[18px] mb-3">Recent Transactions</h3>
            <div class="space-y-2 max-h-[340px] overflow-y-auto pr-1">
              ${f.transactions.length ? f.transactions.map(tx => `
                <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)">
                  <div class="min-w-0">
                    <div class="font-medium text-[13.5px] truncate">${esc(tx.title)}</div>
                    <div class="text-[12px]" style="color:var(--ink-faint)">${fmtDate(tx.date)} · ${esc(tx.category || '')}${tx.account ? ` · ${esc(tx.account)}` : ''}</div>
                  </div>
                  <span class="font-bold num shrink-0" style="color:${tx.type === 'income' ? 'var(--sage)' : 'var(--ink)'}">${tx.type === 'income' ? '+' : '-'}${fmtCurrency(tx.amount)}</span>
                </div>
              `).join('') : `<div class="text-[13px] py-4 text-center" style="color:var(--ink-faint)">No transactions recorded yet.</div>`}
            </div>
          </div>

          <div class="card p-5 space-y-4">
            <div>
              <h3 class="font-display font-bold text-[18px] mb-2">Savings Goals</h3>
              <div class="space-y-2.5">
                ${f.savingsGoals.map(g => {
                  const target = Number(g.target) || 1;
                  const pct = Math.min(100, Math.round(((Number(g.current)||0) / target) * 100));
                  return `<div>
                    <div class="flex justify-between text-[13px] mb-1"><span>${esc(g.name)}</span><span class="num">${fmtCurrency(g.current)} / ${fmtCurrency(g.target)} (${pct}%)</span></div>
                    <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
                  </div>`;
                }).join('')}
              </div>
            </div>
            <div>
              <h4 class="font-semibold text-[14px] mb-2">Investment Portfolio</h4>
              <div class="space-y-1.5">
                ${f.investments.map(inv => `
                  <div class="flex justify-between p-2.5 rounded-xl border text-[13px]" style="background:var(--bg-soft);border-color:var(--border)">
                    <div><div class="font-medium">${esc(inv.name)}</div><div class="text-[12px]" style="color:var(--ink-faint)">${esc(inv.type || '')}</div></div>
                    <div class="text-right"><div class="font-bold num">${fmtCurrency(inv.value)}</div>${inv.gainPct ? `<div class="text-[12px] num" style="color:var(--sage)">+${inv.gainPct}%</div>` : ''}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderHealth() {
    const h = state.dbs.health;
    const cyc = computeCycleInfo();

    return `
      <div class="space-y-4">
        <div class="grid lg:grid-cols-3 gap-4">
          <div class="card p-5 space-y-3" style="background:var(--berry-grad)">
            <div class="flex justify-between items-center">
              <h2 class="font-display font-bold text-[19px]">Cycle Tracker</h2>
              <span class="chip chip-berry">${cyc.phase}</span>
            </div>
            ${cyc.configured ? `
              <div class="flex items-center gap-4">
                <div class="w-20 h-20 rounded-full flex flex-col items-center justify-center text-white shadow-md shrink-0" style="background:var(--berry-btn)">
                  <span class="text-[12px] opacity-90">Day</span>
                  <span class="text-[24px] font-bold num leading-none">${cyc.dayOfCycle}</span>
                </div>
                <div class="text-[13px] space-y-1">
                  <div><strong>Next period:</strong> ${fmtDate(cyc.nextStart)}</div>
                  <div style="color:var(--ink-muted)">Avg cycle: ${h.cycle.avgCycleLen} days · Flow: ${h.cycle.periodLen}d</div>
                </div>
              </div>
            ` : `<div class="text-[13px]" style="color:var(--ink-muted)">Set your last period start date in Config & Settings to enable predictions.</div>`}
            <form data-submit="add-cycle-log" class="grid grid-cols-3 gap-2 pt-2 border-t" style="border-color:var(--border)">
              <select name="flow" class="input"><option>None</option><option>Spotting</option><option>Light</option><option>Medium</option><option>Heavy</option></select>
              <select name="mood" class="input"><option>Calm</option><option>Focused</option><option>Low energy</option><option>Irritable</option></select>
              <button type="submit" class="btn-primary text-[12px]">Log Today</button>
            </form>
          </div>

          <div class="card p-5 lg:col-span-2 space-y-3">
            <div class="flex justify-between items-center">
              <h2 class="font-display font-bold text-[19px]">Medications & Supplements</h2>
              <span class="chip chip-berry num">${h.meds.filter(m=>m.takenToday).length}/${h.meds.length} taken</span>
            </div>
            <form data-submit="add-med" class="grid sm:grid-cols-12 gap-2 pb-2 border-b" style="border-color:var(--border)">
              <input name="name" required class="input sm:col-span-4" placeholder="Add med or supplement" />
              <input name="dose" class="input sm:col-span-2" placeholder="Dose" />
              <input name="time" type="time" value="09:00" class="input sm:col-span-2" />
              <input name="withFood" class="input sm:col-span-2" placeholder="Timing note" />
              <button type="submit" class="btn-primary sm:col-span-2 py-2 text-[12px]">Add</button>
            </form>
            <div class="space-y-2">
              ${h.meds.map(m => `
                <div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)">
                  <div class="flex items-center gap-3">
                    <button class="check-circle ${m.takenToday ? 'done' : ''}" data-action="toggle-med" data-id="${m.id}">${m.takenToday ? icon('check', 12) : ''}</button>
                    <div>
                      <div class="font-semibold text-[14px]">${esc(m.name)} <span class="text-[12px] font-normal" style="color:var(--ink-faint)">· ${esc(m.dose || '')}</span></div>
                      <div class="text-[12px]" style="color:var(--ink-muted)">${m.time || ''} · ${esc(m.withFood || '')}</div>
                    </div>
                  </div>
                  <span class="chip chip-neutral">${esc(m.type || 'Supplement')}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="grid lg:grid-cols-3 gap-4">
          <div class="card p-5 space-y-2.5">
            <h3 class="font-display font-bold text-[18px]">BP, Glucose & Symptoms</h3>
            <form data-submit="add-vital" class="space-y-2">
              <div class="grid grid-cols-2 gap-2">
                <input name="bp" class="input" placeholder="BP (e.g. 118/76)" />
                <input name="glucose" class="input" placeholder="Glucose (mg/dL)" />
              </div>
              <input name="symptom" class="input" placeholder="Symptom or note" />
              <button type="submit" class="btn-soft w-full py-1.5 text-[12.5px]">Log Reading</button>
            </form>
            <div class="space-y-1.5 pt-2">
              ${h.vitals.slice(0, 4).map(v => `<div class="p-2.5 rounded-xl border text-[12.5px]" style="background:var(--bg-soft);border-color:var(--border)"><strong>${fmtDate(v.date)}</strong> · BP ${esc(v.bp)} · Glucose ${esc(v.glucose)}<div style="color:var(--ink-muted)">${esc(v.symptom)}</div></div>`).join('')}
            </div>
          </div>

          <div class="card p-5 space-y-2.5">
            <h3 class="font-display font-bold text-[18px]">Lab Report History</h3>
            ${h.labs.map(l => `
              <div class="flex justify-between items-center p-2.5 rounded-xl border text-[13px]" style="background:var(--bg-soft);border-color:var(--border)">
                <div><div class="font-medium">${esc(l.test)}</div><div class="text-[12px]" style="color:var(--ink-faint)">${fmtDate(l.date)}</div></div>
                <div class="text-right"><div class="font-bold num">${esc(l.value)}</div><span class="chip chip-neutral">${esc(l.status || '')}</span></div>
              </div>
            `).join('')}
            ${h.allergies ? `<div class="text-[12px] pt-2" style="color:var(--ink-muted)"><strong>Allergies:</strong> ${esc(h.allergies)}</div>` : ''}
            <div class="pt-2 border-t flex items-center justify-between gap-2" style="border-color:var(--border)">
              <span class="text-[12px] font-semibold">Prescriptions & Lab Photos</span>
              <label class="btn-soft px-2.5 py-1 text-[12px] cursor-pointer">+ Upload<input type="file" accept="image/*" id="healthPhotoInput" class="hidden" /></label>
            </div>
            ${(h.photos || []).length ? `<div class="grid grid-cols-2 gap-2">${(h.photos || []).map(p => mediaCache[p.key] ? `<img src="${mediaCache[p.key]}" alt="${esc(p.label)}" class="photo-thumb" style="height:90px" />` : ``).join('')}</div>` : ``}
          </div>

          <div class="card p-5 space-y-2.5">
            <h3 class="font-display font-bold text-[18px]">Medical Appointments</h3>
            ${h.appointments.length ? h.appointments.map(a => `
              <div class="p-3 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)">
                <div class="font-semibold text-[13.5px]">${esc(a.title)}</div>
                <div class="text-[12px]" style="color:var(--berry)">${fmtDate(a.date)} · ${a.time || ''}</div>
                <div class="text-[12px]" style="color:var(--ink-muted)">${esc(a.doctor || '')} ${a.notes ? `· ${esc(a.notes)}` : ''}</div>
              </div>
            `).join('') : `<div class="text-[13px] py-4 text-center" style="color:var(--ink-faint)">No appointments logged.</div>`}
          </div>
        </div>
      </div>
    `;
  }

  /* =====================================================================
     14. FITNESS & NUTRITION
  ===================================================================== */
  function renderFitness() {
    const fit = state.dbs.fitness;
    const weights = fit.weights.slice(-8);
    const hasWeights = weights.length > 0;
    const minW = hasWeights ? Math.min(...weights.map(x => Number(x.kg))) - 0.5 : 0;
    const maxW = hasWeights ? Math.max(...weights.map(x => Number(x.kg))) + 0.5 : 1;
    const pts = weights.map((w, i) => {
      const x = 20 + (i / Math.max(1, weights.length - 1)) * 280;
      const y = 95 - ((Number(w.kg) - minW) / Math.max(0.1, maxW - minW)) * 75;
      return `${x},${y}`;
    }).join(' ');
    const avgW = hasWeights ? (weights.reduce((s, x) => s + Number(x.kg), 0) / weights.length).toFixed(1) : '—';
    const rt = ui.restTimer;

    return `
      <div class="space-y-4">
        <div class="grid lg:grid-cols-3 gap-4">
          <div class="card p-5 lg:col-span-2">
            <div class="flex flex-wrap justify-between items-center gap-2 mb-2">
              <div>
                <h2 class="font-display font-bold text-[19px]">Weight Trend & Average</h2>
                <div class="text-[12px]" style="color:var(--ink-faint)">Metric units (kg) · Avg: <strong class="num">${avgW} kg</strong></div>
              </div>
              <form data-submit="add-weight" class="flex gap-2">
                <input name="kg" type="number" step="0.1" required class="input w-24 py-1.5" placeholder="kg" />
                <button type="submit" class="btn-primary px-3 py-1.5 text-[12px]">Log</button>
              </form>
            </div>
            ${hasWeights ? `
              <svg viewBox="0 0 320 115" class="w-full h-32">
                <polyline points="${pts}" fill="none" stroke="var(--berry)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                ${weights.map((w, i) => {
                  const x = 20 + (i / Math.max(1, weights.length - 1)) * 280;
                  const y = 95 - ((Number(w.kg) - minW) / Math.max(0.1, maxW - minW)) * 75;
                  return `<circle cx="${x}" cy="${y}" r="4.5" fill="var(--bg-elev)" stroke="var(--berry)" stroke-width="2.5"/>
                          <text x="${x}" y="${y - 9}" text-anchor="middle" font-size="11" fill="var(--ink)" font-weight="600">${w.kg}</text>`;
                }).join('')}
              </svg>
            ` : `<div class="text-[13px] py-10 text-center" style="color:var(--ink-faint)">Log a weight entry above to render your trend chart.</div>`}
          </div>

          <div class="card p-5 flex flex-col justify-between items-center text-center" style="background:var(--berry-grad)">
            <div class="text-[12px] font-semibold uppercase tracking-wider" style="color:var(--berry)">Workout Rest Timer</div>
            <div id="restTimerReadout" class="font-display text-[44px] font-bold num leading-none my-2">${String(Math.floor(rt.sec / 60)).padStart(2,'0')}:${String(rt.sec % 60).padStart(2,'0')}</div>
            <div class="flex gap-1.5 mb-3">
              ${[45,60,90,120].map(s => `<button data-action="timer-set" data-sec="${s}" class="chip chip-neutral cursor-pointer num">${s}s</button>`).join('')}
            </div>
            <div class="flex gap-2 w-full">
              <button data-action="timer-toggle" class="btn-primary flex-1 py-2 text-[13px]">${rt.running ? 'Pause' : 'Start'}</button>
              <button data-action="timer-reset" class="btn-outline px-3 py-2 text-[13px]">Reset</button>
            </div>
          </div>
        </div>

        <div class="card p-5">
          <h3 class="font-display font-bold text-[18px] mb-3">Body Measurements (cm) & Body-Fat %</h3>
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            ${Object.entries(fit.measurements).map(([k, v]) => `
              <div class="p-3 rounded-xl border text-center" style="background:var(--bg-soft);border-color:var(--border)">
                <div class="text-[12px] capitalize" style="color:var(--ink-faint)">${k.replace(/([A-Z])/g, ' $1')}</div>
                <div class="text-[18px] font-bold num mt-0.5">${v || 0}${k === 'bodyFat' ? '%' : ' cm'}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="card p-5 space-y-3">
          <div class="flex flex-wrap justify-between items-center gap-2">
            <div>
              <h3 class="font-display font-bold text-[18px]">Chronological Progress Gallery</h3>
              <div class="text-[12px]" style="color:var(--ink-faint)">Stored privately in IndexedDB on this device</div>
            </div>
            <label class="btn-soft px-3 py-1.5 text-[12.5px] cursor-pointer flex items-center gap-1.5">
              ${icon('plus', 14)} Upload Progress Photo
              <input type="file" accept="image/*" id="progressPhotoInput" class="hidden" />
            </label>
          </div>
          <div class="grid sm:grid-cols-3 gap-3">
            ${fit.gallery.length ? fit.gallery.map((g, i) => {
              const imgUrl = g.photoKey ? mediaCache[g.photoKey] : null;
              return `<div class="rounded-2xl p-4 border flex flex-col justify-between gap-2" style="background:linear-gradient(145deg, var(--berry-soft), var(--bg-elev));border-color:var(--border)">
                <span class="chip chip-berry w-fit">Stage ${i+1} · ${fmtDate(g.date)}</span>
                ${imgUrl ? `<img src="${imgUrl}" alt="${esc(g.label)}" class="photo-thumb" />` : ``}
                <div class="mt-1">
                  <div class="font-display font-bold text-[16px]">${esc(g.label)}</div>
                  <div class="text-[12.5px]" style="color:var(--ink-muted)">${esc(g.note || '')}</div>
                </div>
              </div>`;
            }).join('') : `<div class="text-[13px] py-4 col-span-3 text-center" style="color:var(--ink-faint)">No progress photos uploaded yet.</div>`}
          </div>
        </div>
      </div>
    `;
  }

  function renderNutrition() {
    const n = state.dbs.nutrition;
    const t = todayISO();
    const todayLogs = n.logs.filter(l => l.date === t);
    const tot = todayLogs.reduce((a, b) => ({ cal: a.cal + (Number(b.cal)||0), p: a.p + (Number(b.p)||0), c: a.c + (Number(b.c)||0), f: a.f + (Number(b.f)||0) }), { cal: 0, p: 0, c: 0, f: 0 });
    const tg = n.targets;

    return `
      <div class="space-y-4">
        <div class="grid lg:grid-cols-3 gap-4">
          <div class="card p-5 lg:col-span-2 space-y-3">
            <div class="flex flex-wrap justify-between items-center gap-2">
              <h2 class="font-display font-bold text-[19px]">Daily Calories & Macros</h2>
              <div class="flex items-center gap-2">
                <span class="chip chip-berry num">${tot.cal} / ${tg.calories || 0} kcal</span>
                <button data-action="open-targets" class="btn-outline px-2.5 py-1 text-[12px]">Edit Targets</button>
              </div>
            </div>
            <div class="grid sm:grid-cols-3 gap-3">
              ${[['Protein', tot.p, tg.protein || 1, '#B8336A'], ['Carbs', tot.c, tg.carbs || 1, '#D86492'], ['Fat', tot.f, tg.fat || 1, '#8A2959']].map(([l, v, mx, col]) => `
                <div class="p-3 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)">
                  <div class="flex justify-between text-[13px] mb-1.5"><span>${l}</span><span class="num font-bold">${v}/${mx}g</span></div>
                  <div class="progress-track"><div class="progress-fill" style="width:${Math.min(100, Math.round((v/mx)*100))}%;background:${col}"></div></div>
                </div>
              `).join('')}
            </div>
            <form data-submit="add-food" class="grid sm:grid-cols-12 gap-2 pt-2">
              <select name="meal" class="input sm:col-span-2"><option>Breakfast</option><option>Lunch</option><option>Snack</option><option>Dinner</option></select>
              <input name="name" required class="input sm:col-span-4" placeholder="Food or saved meal" />
              <input name="cal" type="number" required class="input sm:col-span-2" placeholder="kcal" />
              <input name="p" type="number" class="input sm:col-span-1" placeholder="P" />
              <input name="c" type="number" class="input sm:col-span-1" placeholder="C" />
              <button type="submit" class="btn-primary sm:col-span-2 py-2 text-[12.5px]">Log Food</button>
            </form>
            <div class="space-y-1.5">
              ${todayLogs.map(l => `
                <div class="flex justify-between items-center p-2.5 rounded-xl border text-[13px]" style="background:var(--bg-soft);border-color:var(--border)">
                  <div><strong>${esc(l.meal)}:</strong> ${esc(l.name)}</div>
                  <div class="num text-[12px]" style="color:var(--ink-muted)">${l.cal} kcal · P${l.p} C${l.c} F${l.f}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="card p-5 space-y-3">
            <h3 class="font-display font-bold text-[18px]">Water Log History</h3>
            <div class="text-[22px] font-bold num" style="color:var(--berry)">${n.waterTodayMl || 0} / ${tg.waterMl || 0} ml</div>
            <div class="flex gap-2">
              <button data-action="add-water" data-ml="250" class="btn-soft flex-1 py-1.5 text-[12px]">+250 ml</button>
              <button data-action="add-water" data-ml="500" class="btn-soft flex-1 py-1.5 text-[12px]">+500 ml</button>
            </div>
            <div class="flex items-end justify-between gap-2 h-28 pt-2">
              ${n.waterHistory.map(w => {
                const ht = Math.min(100, Math.round(((Number(w.ml)||0) / (Number(tg.waterMl)||1)) * 100));
                return `<div class="flex-1 flex flex-col items-center gap-1">
                  <div class="w-full rounded-t-lg" style="height:${Math.max(10, ht * 0.8)}px;background:${w.date === t ? 'var(--berry)' : 'var(--border-strong)'}" title="${w.ml} ml"></div>
                  <span class="text-[12px]" style="color:var(--ink-faint)">${parseISO(w.date).getDate()}</span>
                </div>`;
              }).join('')}
            </div>
          </div>
        </div>

        <div class="card p-5 space-y-3">
          <div class="flex flex-wrap justify-between items-center gap-2">
            <div>
              <h3 class="font-display font-bold text-[18px]">Weekly Meal Plan (Mon–Sun)</h3>
              <div class="text-[12px]" style="color:var(--ink-faint)">Configure meals in Config & Settings, then generate groceries into Journal & Notes</div>
            </div>
            <button data-action="gen-grocery" class="btn-primary px-4 py-2 text-[13px] flex items-center gap-1.5">${icon('sparkle', 14)} Generate Grocery List</button>
          </div>
          <div class="grid sm:grid-cols-2 lg:grid-cols-7 gap-2">
            ${Object.entries(n.mealPlan).map(([day, meal]) => `
              <div class="p-3 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)">
                <div class="text-[12px] font-bold mb-1" style="color:var(--berry)">${day}</div>
                <div class="text-[12.5px] font-medium">${esc(meal || 'Not set')}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  /* =====================================================================
     15. SELF-CARE, INVENTORY, HOME & PETS, JOURNAL & NOTES
  ===================================================================== */
  function renderSelfCare() {
    const sc = state.dbs.selfcare;
    const tab = ui.scTab;

    let body = '';
    if (tab === 'skincare') {
      const col = (title, list, key) => `
        <div class="card p-5 space-y-2.5">
          <h3 class="font-display font-bold text-[18px]">${title}</h3>
          ${list.length ? list.map(s => `
            <button data-action="toggle-sc-step" data-list="${key}" data-id="${s.id}" class="w-full text-left p-3 rounded-xl border flex items-start gap-3" style="background:var(--bg-soft);border-color:var(--border)">
              <span class="check-circle mt-0.5 ${s.done ? 'done' : ''}">${s.done ? icon('check', 12) : ''}</span>
              <div class="min-w-0 flex-1">
                <div class="font-semibold text-[13.5px] ${s.done ? 'line-through opacity-55' : ''}">${s.order || ''}. ${esc(s.step)} — ${esc(s.product)}</div>
                <div class="text-[12px]" style="color:var(--ink-faint)">${esc(s.freq || '')}${s.actives ? ` · Actives: ${esc(s.actives)}` : ''}</div>
              </div>
            </button>
          `).join('') : `<div class="text-[13px] py-4 text-center" style="color:var(--ink-faint)">No steps configured yet.</div>`}
        </div>`;
      body = `<div class="grid lg:grid-cols-2 gap-4">${col('AM Skincare Routine', sc.skincareAM, 'skincareAM')}${col('PM Skincare Routine', sc.skincarePM, 'skincarePM')}</div>`;
    } else if (tab === 'hairbody') {
      body = `
        <div class="grid lg:grid-cols-2 gap-4">
          <div class="card p-5 space-y-2.5">
            <h3 class="font-display font-bold text-[18px]">Haircare Routine</h3>
            ${sc.haircare.length ? sc.haircare.map(h => `<div class="p-3 rounded-xl border flex justify-between items-center" style="background:var(--bg-soft);border-color:var(--border)"><div><div class="font-medium">${esc(h.title)}</div><div class="text-[12px]" style="color:var(--ink-faint)">${esc(h.freq || '')} · Next ${fmtDate(h.nextDate)}</div></div><span class="chip chip-berry">Hair</span></div>`).join('') : `<div class="text-[13px] py-4 text-center" style="color:var(--ink-faint)">No haircare items yet.</div>`}
          </div>
          <div class="card p-5 space-y-2.5">
            <h3 class="font-display font-bold text-[18px]">Bodycare, Nail & Oral Care</h3>
            ${sc.bodycare.map(b => `<div class="p-3 rounded-xl border flex justify-between items-center" style="background:var(--bg-soft);border-color:var(--border)"><div><div class="font-medium">${esc(b.title)}</div><div class="text-[12px]" style="color:var(--ink-faint)">${esc(b.freq || '')} · Next ${fmtDate(b.nextDate)}</div></div><span class="chip chip-plum">Body</span></div>`).join('')}
            ${sc.nailOral.map(n => `<div class="p-3 rounded-xl border flex justify-between items-center" style="background:var(--bg-soft);border-color:var(--border)"><div><div class="font-medium">${esc(n.title)}</div><div class="text-[12px]" style="color:var(--ink-faint)">${esc(n.freq || '')}</div></div><span class="chip chip-neutral">${esc(n.cat || '')}</span></div>`).join('')}
          </div>
        </div>
      `;
    } else {
      body = `
        <div class="card p-5 space-y-3">
          <div class="flex justify-between items-center"><h3 class="font-display font-bold text-[18px]">Beauty & Healthcare Appointments</h3><span class="chip chip-berry num">Total: ${fmtCurrency(sc.appointments.reduce((s,a)=>s+(Number(a.cost)||0),0))}</span></div>
          <form data-submit="add-sc-appt" class="grid md:grid-cols-12 gap-2 pb-2 border-b" style="border-color:var(--border)">
            <input name="title" required class="input md:col-span-4" placeholder="Appointment title" />
            <input name="salon" class="input md:col-span-3" placeholder="Clinic or salon" />
            <input name="date" type="date" value="${addDaysISO(todayISO(), 5)}" class="input md:col-span-2" />
            <input name="cost" type="number" class="input md:col-span-2" placeholder="Cost" />
            <button type="submit" class="btn-primary md:col-span-1 py-2 text-[12px]">Add</button>
          </form>
          <div class="grid md:grid-cols-3 gap-3">
            ${sc.appointments.map(a => `
              <div class="p-4 rounded-2xl border" style="background:var(--bg-soft);border-color:var(--border)">
                <div class="font-semibold">${esc(a.title)}</div>
                <div class="text-[12px] mt-0.5" style="color:var(--ink-muted)">${esc(a.salon || '')}</div>
                <div class="flex justify-between items-center mt-3">
                  <span class="chip chip-berry num">${fmtDate(a.date)} · ${a.time || ''}</span>
                  <span class="font-bold num">${fmtCurrency(a.cost)}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    return `
      <div class="space-y-4">
        <div class="seg">
          <button class="${tab === 'skincare' ? 'active' : ''}" data-action="sc-tab" data-tab="skincare">Skincare AM/PM</button>
          <button class="${tab === 'hairbody' ? 'active' : ''}" data-action="sc-tab" data-tab="hairbody">Hair · Body · Nails · Oral</button>
          <button class="${tab === 'appts' ? 'active' : ''}" data-action="sc-tab" data-tab="appts">Appointments & Cost</button>
        </div>
        ${body}
      </div>
    `;
  }

  function renderInventory() {
    const inv = state.dbs.inventory;
    const cats = inv.categories && inv.categories.length ? inv.categories : DEFAULT_INVENTORY_CATEGORIES;
    const wishTotal = inv.wishlist.reduce((s, w) => s + (Number(w.estPrice) || 0), 0);
    const limit = Number(inv.wishlistLimit) || 0;
    const pct = limit > 0 ? Math.min(100, Math.round((wishTotal / limit) * 100)) : 0;

    return `
      <div class="space-y-4">
        <div class="card p-5">
          <div class="flex flex-wrap justify-between items-center gap-2 mb-3">
            <h2 class="font-display font-bold text-[19px]">Product Inventory, Expiry & PAO Tracking</h2>
            <span class="chip chip-berry num">${inv.items.length} products tracked</span>
          </div>
          <form data-submit="add-inv" class="grid md:grid-cols-12 gap-2 mb-4 pb-3 border-b" style="border-color:var(--border)">
            <input name="name" required class="input md:col-span-3" placeholder="Product name" />
            <input name="brand" class="input md:col-span-2" placeholder="Brand" />
            <select name="category" class="input md:col-span-2">${cats.map(c => `<option>${esc(c)}</option>`).join('')}</select>
            <input name="price" type="number" class="input md:col-span-1" placeholder="Price" />
            <input name="expiryDate" type="date" class="input md:col-span-2" title="Expiry date" />
            <button type="submit" class="btn-primary md:col-span-2 py-2 text-[12px]">+ Add Product</button>
          </form>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-[13px] min-w-[680px]">
              <thead>
                <tr class="border-b text-[12px]" style="border-color:var(--border);color:var(--ink-faint)">
                  <th class="py-2 pr-3">Product</th><th class="py-2 pr-3">Category</th><th class="py-2 pr-3">Price</th>
                  <th class="py-2 pr-3">Opened / PAO</th><th class="py-2 pr-3">Expiry</th><th class="py-2 pr-3">Qty</th><th class="py-2">Rating</th>
                </tr>
              </thead>
              <tbody>
                ${inv.items.length ? inv.items.map(it => {
                  const daysLeft = it.expiryDate ? diffDays(it.expiryDate, todayISO()) : 999;
                  return `<tr class="border-b" style="border-color:var(--border)">
                    <td class="py-2.5 pr-3"><div class="font-medium">${esc(it.name)}</div><div class="text-[12px]" style="color:var(--ink-faint)">${esc(it.brand || '')}</div></td>
                    <td class="py-2.5 pr-3"><span class="chip chip-neutral">${esc(it.category || '')}</span></td>
                    <td class="py-2.5 pr-3 num font-medium">${fmtCurrency(it.price)}</td>
                    <td class="py-2.5 pr-3 text-[12px]">${it.openedDate ? fmtDate(it.openedDate) : '—'}${it.paoMonths ? ` · ${it.paoMonths}M` : ''}</td>
                    <td class="py-2.5 pr-3">${it.expiryDate ? `<span class="chip ${daysLeft <= 25 ? 'chip-crimson' : 'chip-sage'} num">${fmtDate(it.expiryDate)} (${daysLeft}d)</span>` : '—'}</td>
                    <td class="py-2.5 pr-3 num">${it.qty || 1}</td>
                    <td class="py-2.5" style="color:var(--berry)">${'★'.repeat(it.rating || 0)}${'☆'.repeat(Math.max(0, 5 - (it.rating || 0)))}</td>
                  </tr>`;
                }).join('') : `<tr><td colspan="7" class="py-6 text-center" style="color:var(--ink-faint)">No products tracked yet.</td></tr>`}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card p-5 space-y-3">
          <div class="flex flex-wrap justify-between items-center gap-2">
            <div>
              <h3 class="font-display font-bold text-[18px]">Wishlist & Spending Limit</h3>
              <div class="text-[12px] num" style="color:var(--ink-muted)">Planned total: ${fmtCurrency(wishTotal)} / Limit: ${fmtCurrency(limit)}</div>
            </div>
            ${limit > 0 ? `<span class="chip ${wishTotal > limit ? 'chip-crimson' : 'chip-sage'} num">${pct}% of limit</span>` : ''}
          </div>
          ${limit > 0 ? `<div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>` : ''}
          <form data-submit="add-wish" class="grid md:grid-cols-12 gap-2 pb-2 border-b" style="border-color:var(--border)">
            <input name="name" required class="input md:col-span-5" placeholder="Add wishlist item" />
            <input name="category" class="input md:col-span-3" placeholder="Category" />
            <input name="estPrice" type="number" class="input md:col-span-2" placeholder="Est. price" />
            <button type="submit" class="btn-soft md:col-span-2 py-2 text-[12px]">+ Wishlist</button>
          </form>
          <div class="grid md:grid-cols-3 gap-3">
            ${inv.wishlist.map(w => `
              <div class="p-3.5 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)">
                <div class="font-semibold text-[13.5px]">${esc(w.name)}</div>
                <div class="flex justify-between items-center mt-2 text-[12px]">
                  <span class="chip chip-neutral">${esc(w.category || '')} · ${esc(w.priority || 'Medium')}</span>
                  <span class="font-bold num">${fmtCurrency(w.estPrice)}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderHomePets() {
    const hp = state.dbs.homepets;
    return `
      <div class="space-y-4">
        <div class="grid lg:grid-cols-2 gap-4">
          <div class="card p-5 space-y-2.5">
            <h2 class="font-display font-bold text-[18px]">Home Cleaning & Laundry</h2>
            <form data-submit="add-chore" class="flex gap-2 pb-1">
              <input name="title" required class="input flex-1" placeholder="Add chore or laundry task" />
              <button type="submit" class="btn-soft px-3 py-1.5 text-[12px]">Add</button>
            </form>
            ${hp.chores.map(c => `
              <button data-action="toggle-chore" data-id="${c.id}" class="w-full text-left p-3 rounded-xl border flex items-center justify-between gap-2" style="background:var(--bg-soft);border-color:var(--border)">
                <div class="flex items-center gap-2.5">
                  <span class="check-circle ${c.done ? 'done' : ''}">${c.done ? icon('check', 12) : ''}</span>
                  <div><div class="font-medium text-[13.5px] ${c.done ? 'line-through opacity-55' : ''}">${esc(c.title)}</div><div class="text-[12px]" style="color:var(--ink-faint)">${esc(c.freq || '')} · Due ${fmtDate(c.nextDue)}</div></div>
                </div>
              </button>
            `).join('')}
          </div>

          <div class="card p-5 space-y-2.5">
            <h2 class="font-display font-bold text-[18px]">Plant Watering Schedules</h2>
            <form data-submit="add-plant" class="grid grid-cols-12 gap-2 pb-1">
              <input name="name" required class="input" style="grid-column:span 7" placeholder="Add plant" />
              <input name="every" type="number" min="1" value="5" class="input" style="grid-column:span 3" placeholder="Days" />
              <button type="submit" class="btn-soft" style="grid-column:span 2;font-size:12px">Add</button>
            </form>
            ${hp.plants.map(p => {
              const due = p.nextDue && p.nextDue <= todayISO();
              return `<div class="p-3 rounded-xl border flex items-center justify-between gap-2" style="background:var(--bg-soft);border-color:var(--border)">
                <div>
                  <div class="font-medium text-[13.5px]">${esc(p.name)}</div>
                  <div class="text-[12px]" style="color:${due ? 'var(--crimson)' : 'var(--ink-faint)'}">${due ? 'Needs water today!' : `Next: ${fmtDate(p.nextDue)}`} · every ${p.waterEveryDays}d</div>
                </div>
                <button data-action="water-plant" data-id="${p.id}" class="btn-soft px-3 py-1.5 text-[12px]">Watered</button>
              </div>`;
            }).join('')}
          </div>
        </div>

        <div class="grid lg:grid-cols-3 gap-4">
          <div class="card p-5 space-y-2.5">
            <h3 class="font-display font-bold text-[18px]">Pet Care</h3>
            <form data-submit="add-pet" class="grid grid-cols-2 gap-2 pb-1">
              <input name="name" required class="input col-span-2" placeholder="Pet name" />
              <input name="feeding" class="input col-span-2" placeholder="Feeding notes (optional)" />
              <label class="text-[11px] space-y-1" style="color:var(--ink-muted)">Grooming
                <input name="grooming" type="date" class="input" />
              </label>
              <label class="text-[11px] space-y-1" style="color:var(--ink-muted)">Deworming
                <input name="dewormDue" type="date" class="input" />
              </label>
              <input name="monthlyExpense" type="number" min="0" step="0.01" class="input col-span-2" placeholder="Average monthly spend (optional)" />
              <button type="submit" class="btn-soft col-span-2 px-3 py-1.5 text-[12px]">Add Pet</button>
            </form>
            ${hp.pets.length ? hp.pets.map(pt => `
              <div class="p-3.5 rounded-xl border space-y-1.5 text-[13px]" style="background:var(--bg-soft);border-color:var(--border)">
                <div class="font-display font-bold text-[16px]">${esc(pt.name)}</div>
                ${pt.feeding ? `<div><strong>Feeding:</strong> ${esc(pt.feeding)}</div>` : ''}
                ${pt.grooming ? `<div><strong>Grooming:</strong> ${fmtDate(pt.grooming)}</div>` : ''}
                ${pt.dewormDue ? `<div><strong>Deworming:</strong> ${fmtDate(pt.dewormDue)}</div>` : ''}
                ${pt.monthlyExpense ? `<div><strong>Avg Monthly Spend:</strong> <span class="num">${fmtCurrency(pt.monthlyExpense)}</span></div>` : ''}
              </div>
            `).join('') : `<div class="text-[13px] py-4 text-center" style="color:var(--ink-faint)">No pets added yet.</div>`}
          </div>

          <div class="card p-5 space-y-2.5">
            <h3 class="font-display font-bold text-[18px]">Travel & Packing</h3>
            <form data-submit="add-trip" class="space-y-2 pb-1">
              <input name="trip" required class="input" placeholder="Trip name or destination" />
              <div class="grid grid-cols-2 gap-2">
                <label class="text-[11px] space-y-1" style="color:var(--ink-muted)">Start date
                  <input name="startISO" type="date" required class="input" />
                </label>
                <label class="text-[11px] space-y-1" style="color:var(--ink-muted)">End date
                  <input name="endISO" type="date" class="input" />
                </label>
              </div>
              <textarea name="packing" rows="2" class="input" placeholder="Packing list (one item per line)"></textarea>
              <button type="submit" class="btn-soft w-full px-3 py-1.5 text-[12px]">Add Trip</button>
            </form>
            ${hp.travel.length ? hp.travel.map(tr => `
              <div class="p-3 rounded-xl border space-y-2" style="background:var(--bg-soft);border-color:var(--border)">
                <div class="font-semibold">${esc(tr.trip)}</div>
                <div class="text-[12px]" style="color:var(--berry)">${esc(tr.dates || '')}</div>
                ${(tr.packing || []).map(pk => `
                  <button data-action="toggle-pack" data-trip="${tr.id}" data-pk="${pk.id}" class="flex items-center gap-2 text-[12.5px]">
                    <span class="check-circle ${pk.done ? 'done' : ''}" style="width:17px;height:17px">${pk.done ? icon('check', 10) : ''}</span>
                    <span class="${pk.done ? 'line-through opacity-55' : ''}">${esc(pk.text)}</span>
                  </button>
                `).join('')}
              </div>
            `).join('') : `<div class="text-[13px] py-4 text-center" style="color:var(--ink-faint)">No trips planned yet.</div>`}
          </div>

          <div class="card p-5 space-y-2.5">
            <h3 class="font-display font-bold text-[18px]">Birthdays & Social</h3>
            <form data-submit="add-birthday" class="space-y-2 pb-1">
              <input name="name" required class="input" placeholder="Name" />
              <input name="date" type="date" required class="input" aria-label="Birthday date" />
              <input name="giftIdea" class="input" placeholder="Gift idea (optional)" />
              <button type="submit" class="btn-soft w-full px-3 py-1.5 text-[12px]">Add Birthday</button>
            </form>
            ${hp.birthdays.length ? hp.birthdays.map(b => `
              <div class="p-3 rounded-xl border flex justify-between items-center gap-2" style="background:var(--bg-soft);border-color:var(--border)">
                <div><div class="font-medium text-[13.5px]">${esc(b.name)}</div>${b.giftIdea ? `<div class="text-[12px]" style="color:var(--ink-faint)">Gift: ${esc(b.giftIdea)}</div>` : ''}</div>
                <span class="chip chip-berry num">${fmtDate(b.date)}</span>
              </div>
            `).join('') : `<div class="text-[13px] py-4 text-center" style="color:var(--ink-faint)">No birthdays saved yet.</div>`}
          </div>
        </div>
      </div>
    `;
  }

  function renderJournal() {
    const j = state.dbs.journal;
    const cats = ['All', ...(j.categories && j.categories.length ? j.categories : DEFAULT_NOTE_CATEGORIES)];
    return `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="seg">
            <button class="${ui.jnTab === 'inbox' ? 'active' : ''}" data-action="jn-tab" data-tab="inbox">Brain Dump & Journal</button>
            <button class="${ui.jnTab === 'shopping' ? 'active' : ''}" data-action="jn-tab" data-tab="shopping">Shopping List (${j.shoppingList.filter(x=>!x.done).length})</button>
            <button class="${ui.jnTab === 'notes' ? 'active' : ''}" data-action="jn-tab" data-tab="notes">Notes Library</button>
          </div>
          <div class="flex gap-2">
            <button data-action="open-review" class="btn-outline px-3 py-1.5 text-[12.5px]">Weekly Review</button>
            <button data-action="voice-capture" class="btn-soft px-3 py-1.5 text-[12.5px] flex items-center gap-1.5">${icon('mic', 14)} Voice Capture</button>
          </div>
        </div>

        ${ui.jnTab === 'inbox' ? `
          <div class="grid lg:grid-cols-2 gap-4">
            <div class="card p-5 space-y-3">
              <h2 class="font-display font-bold text-[18px]">Brain-Dump Inbox</h2>
              <form data-submit="quick-braindump" class="flex gap-2">
                <input name="text" required class="input flex-1" placeholder="Type anything… convert to Task or Expense later!" />
                <button type="submit" class="btn-primary px-4 py-2 text-[13px]">Capture</button>
              </form>
              <div class="space-y-2">
                ${j.brainDump.map(b => `
                  <div class="p-3 rounded-xl border flex flex-wrap items-center justify-between gap-2" style="background:var(--bg-soft);border-color:var(--border)">
                    <span class="text-[13.5px]">${esc(b.text)}</span>
                    <div class="flex gap-1.5">
                      <button data-action="convert-dump" data-id="${b.id}" class="btn-soft px-2.5 py-1 text-[12px]">→ Task</button>
                      <button data-action="del-dump" data-id="${b.id}" class="btn-ghost p-1">${icon('trash', 13)}</button>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="card p-5 space-y-3">
              <div class="flex justify-between items-center">
                <h2 class="font-display font-bold text-[18px]">Daily Journal & Check-Ins</h2>
                <button data-action="open-checkin" data-type="${getPeriod() === 'evening' ? 'evening' : 'morning'}" class="btn-soft px-3 py-1.5 text-[12px]">New Check-In</button>
              </div>
              <div class="space-y-2.5">
                ${j.checkIns.length ? j.checkIns.map(ci => `
                  <div class="p-3.5 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)">
                    <div class="flex justify-between items-center mb-1">
                      <span class="chip chip-berry capitalize">${ci.type} · ${esc(ci.mood)}</span>
                      <span class="text-[12px] num" style="color:var(--ink-faint)">${fmtDate(ci.date)} · Energy ${ci.energy}/5</span>
                    </div>
                    <p class="text-[13.5px]">${esc(ci.text)}</p>
                  </div>
                `).join('') : `<div class="text-[13px] py-4 text-center" style="color:var(--ink-faint)">No check-ins yet.</div>`}
              </div>
            </div>
          </div>
        ` : ui.jnTab === 'shopping' ? `
          <div class="card p-5 space-y-3 max-w-2xl">
            <div class="flex justify-between items-center">
              <h2 class="font-display font-bold text-[18px]">Shopping List</h2>
              <button data-action="gen-grocery" class="btn-soft px-3 py-1.5 text-[12px]">+ Sync from Meal Plan</button>
            </div>
            <form data-submit="add-shopping" class="flex gap-2">
              <input name="text" required class="input flex-1" placeholder="Add grocery or shopping item…" />
              <button type="submit" class="btn-primary px-4 py-2 text-[13px]">Add</button>
            </form>
            <div class="space-y-2">
              ${j.shoppingList.map(s => `
                <button data-action="toggle-shop" data-id="${s.id}" class="w-full text-left flex items-center gap-2.5 p-2.5 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)">
                  <span class="check-circle ${s.done ? 'done' : ''}">${s.done ? icon('check', 12) : ''}</span>
                  <span class="${s.done ? 'line-through opacity-55' : ''}">${esc(s.text)}</span>
                </button>
              `).join('')}
            </div>
          </div>
        ` : `
          <div class="space-y-3">
            <div class="flex gap-1.5 overflow-x-auto no-scroll">
              ${cats.map(c => `<button data-action="note-filter" data-cat="${esc(c)}" class="chip cursor-pointer ${ui.noteFilter === c ? 'chip-berry' : 'chip-neutral'}">${esc(c)}</button>`).join('')}
            </div>
            <form data-submit="add-note" class="card p-4 grid md:grid-cols-12 gap-2">
              <input name="title" required class="input md:col-span-3" placeholder="Note title" />
              <select name="category" class="input md:col-span-2">${cats.filter(c=>c!=='All').map(c=>`<option>${esc(c)}</option>`).join('')}</select>
              <input name="body" required class="input md:col-span-5" placeholder="Write your note…" />
              <button type="submit" class="btn-primary md:col-span-2 py-2 text-[12.5px]">Add Note</button>
            </form>
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              ${j.notes.filter(n => ui.noteFilter === 'All' || n.category === ui.noteFilter).map(n => `
                <div class="card p-5 space-y-2">
                  <span class="chip chip-plum">${esc(n.category)}</span>
                  <h3 class="font-display font-bold text-[17px]">${esc(n.title)}</h3>
                  <p class="text-[13px]" style="color:var(--ink-muted)">${esc(n.body)}</p>
                </div>
              `).join('')}
            </div>
          </div>
        `}
      </div>
    `;
  }

  /* =====================================================================
     16. AI ASSISTANT & IN-APP CONFIG / SETTINGS
  ===================================================================== */
  function renderAI() {
    const insights = generateAIInsights();
    const sym = esc(state.meta.currencySymbol || '₹');
    return `
      <div class="space-y-4">
        <div class="hero-banner p-5 md:p-6">
          <div class="relative z-10 space-y-3">
            <div class="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider" style="color:var(--berry)">${icon('sparkle', 15)} On-Device Smart Assistant</div>
            <h2 class="font-display font-bold text-[24px]">Turn plain sentences into structured Life OS records</h2>
            <form data-submit="ai-capture" class="flex flex-col sm:flex-row gap-2">
              <input name="text" required class="input flex-1" placeholder='Try: "Spent ${sym}850 on groceries today" or "Buy supplies tomorrow high priority"' />
              <button type="submit" class="btn-primary px-5 py-2.5 text-[13.5px] flex items-center justify-center gap-1.5">${icon('wand', 15)} Parse & Save</button>
            </form>
          </div>
        </div>

        <div class="grid md:grid-cols-2 gap-4">
          ${insights.map(ins => `
            <div class="card p-5 flex flex-col justify-between gap-3">
              <div>
                <span class="chip chip-${ins.color} mb-2">${esc(ins.tag)}</span>
                <h3 class="font-display font-bold text-[18px]">${esc(ins.title)}</h3>
                <p class="text-[13.5px] mt-1" style="color:var(--ink-muted)">${esc(ins.body)}</p>
              </div>
              <button data-action="ai-insight-act" data-act="${ins.action}" class="btn-soft px-3.5 py-1.5 text-[12.5px] w-fit">${esc(ins.actionLabel)}</button>
            </div>
          `).join('')}
        </div>

        <div class="card p-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 class="font-display font-bold text-[18px]">Generate Monthly Progress Summary</h3>
            <div class="text-[13px]" style="color:var(--ink-muted)">Uses your live records across all 12 databases.</div>
          </div>
          <button data-action="export-pdf" class="btn-primary px-4 py-2 text-[13px]">Print / Save PDF Report</button>
        </div>
      </div>
    `;
  }

  function renderSettings() {
    const f = state.dbs.finance;
    const n = state.dbs.nutrition;
    const h = state.dbs.health;
    const dbStats = Object.keys(state.dbs).map(k => ({
      name: DB_LABELS[k],
      key: k,
      count: Object.values(state.dbs[k]).reduce((s, v) => s + (Array.isArray(v) ? v.length : 0), 0)
    }));

    return `
      <div class="space-y-4">
        <div class="grid lg:grid-cols-2 gap-4">
          <!-- General Preferences -->
          <div class="card p-5 space-y-3">
            <h2 class="font-display font-bold text-[19px]">General Preferences</h2>
            <form data-submit="save-prefs" class="space-y-3">
              <div class="grid grid-cols-2 gap-2.5">
                <div>
                  <label class="text-[12px] font-semibold" style="color:var(--ink-muted)">Your Name</label>
                  <input name="userName" value="${esc(state.meta.userName)}" placeholder="Optional" class="input mt-1" />
                </div>
                <div>
                  <label class="text-[12px] font-semibold" style="color:var(--ink-muted)">Currency Symbol</label>
                  <input name="currencySymbol" value="${esc(state.meta.currencySymbol || '₹')}" maxlength="4" class="input mt-1" />
                </div>
              </div>
              <div>
                <label class="text-[12px] font-semibold" style="color:var(--ink-muted)">Time-of-Day Mode</label>
                <select name="periodOverride" class="input mt-1">
                  <option value="auto" ${state.meta.periodOverride === 'auto' ? 'selected' : ''}>Automatic</option>
                  <option value="morning" ${state.meta.periodOverride === 'morning' ? 'selected' : ''}>Morning</option>
                  <option value="afternoon" ${state.meta.periodOverride === 'afternoon' ? 'selected' : ''}>Afternoon</option>
                  <option value="evening" ${state.meta.periodOverride === 'evening' ? 'selected' : ''}>Evening</option>
                </select>
              </div>
              <button type="submit" class="btn-primary px-4 py-2 text-[13px]">Save Preferences</button>
            </form>
          </div>

          <!-- Exports & Reset -->
          <div class="card p-5 space-y-3">
            <h2 class="font-display font-bold text-[19px]">Exports, Backup & Reset</h2>
            <p class="text-[13px]" style="color:var(--ink-muted)">Auto-saved locally on ${new Date(state.meta.lastSaved).toLocaleString('en-IN')}.</p>
            <div class="grid sm:grid-cols-2 gap-2.5">
              <button data-action="export-csv" class="btn-soft py-2.5 px-3 text-[13px] flex items-center justify-center gap-2">${icon('download', 15)} Export CSV</button>
              <button data-action="export-excel" class="btn-soft py-2.5 px-3 text-[13px] flex items-center justify-center gap-2">${icon('download', 15)} Export Excel (.xls)</button>
              <button data-action="export-pdf" class="btn-soft py-2.5 px-3 text-[13px] flex items-center justify-center gap-2">${icon('download', 15)} Print / Save PDF</button>
              <button data-action="export-json" class="btn-primary py-2.5 px-3 text-[13px] flex items-center justify-center gap-2">${icon('shield', 15)} Full JSON Backup</button>
            </div>
            <div class="pt-2 border-t flex flex-wrap items-center gap-2" style="border-color:var(--border)">
              <label class="btn-outline px-3 py-2 text-[12.5px] cursor-pointer">
                Restore JSON Backup
                <input id="restoreFile" type="file" accept=".json" class="hidden" />
              </label>
              <button data-action="clear-all-data" class="btn-ghost px-3 py-2 text-[12.5px]" style="color:var(--crimson)">Clear All Data</button>
            </div>
          </div>
        </div>

        <!-- Finance & Inventory Config -->
        <div class="grid lg:grid-cols-2 gap-4">
          <div class="card p-5 space-y-3">
            <h3 class="font-display font-bold text-[18px]">Finance Configuration</h3>
            <form data-submit="save-finance-config" class="space-y-2.5">
              <div class="grid grid-cols-2 gap-2">
                <div><label class="text-[12px] font-semibold">Monthly Budget</label><input name="monthlyBudget" type="number" value="${f.monthlyBudget || 0}" class="input mt-1 num" /></div>
                <div><label class="text-[12px] font-semibold">Wishlist Limit</label><input name="wishlistLimit" type="number" value="${state.dbs.inventory.wishlistLimit || 0}" class="input mt-1 num" /></div>
              </div>
              <div>
                <label class="text-[12px] font-semibold">Expense Categories (comma-separated)</label>
                <input name="categories" value="${esc((f.categories || []).join(', '))}" class="input mt-1" />
              </div>
              <button type="submit" class="btn-soft px-4 py-2 text-[13px]">Save Finance Config</button>
            </form>

            <div class="pt-2 border-t space-y-2" style="border-color:var(--border)">
              <div class="text-[12px] font-semibold">Accounts & Cards</div>
              <form data-submit="add-account" class="grid grid-cols-12 gap-2">
                <input name="name" required class="input col-span-5" placeholder="Account name" />
                <input name="type" class="input col-span-3" placeholder="Bank/UPI/CC" />
                <input name="balance" type="number" step="any" class="input col-span-2" placeholder="Bal" />
                <button type="submit" class="btn-primary col-span-2 text-[12px]">Add</button>
              </form>
              <div class="flex flex-wrap gap-1.5">
                ${f.accounts.map(a => `<span class="chip chip-neutral">${esc(a.name)} (${fmtCurrency(a.balance)}) <button data-action="del-account" data-id="${a.id}" class="ml-1 font-bold">×</button></span>`).join('')}
              </div>
            </div>

            <div class="pt-2 border-t space-y-2" style="border-color:var(--border)">
              <div class="text-[12px] font-semibold">Category Budgets</div>
              <form data-submit="set-cat-budget" class="grid grid-cols-12 gap-2">
                <select name="category" class="input col-span-6">${(f.categories || DEFAULT_FINANCE_CATEGORIES).map(c=>`<option>${esc(c)}</option>`).join('')}</select>
                <input name="amount" type="number" min="0" required class="input col-span-4" placeholder="Budget" />
                <button type="submit" class="btn-soft col-span-2 text-[12px]">Set</button>
              </form>
              <div class="flex flex-wrap gap-1.5">
                ${Object.entries(f.categoryBudgets).map(([k, v]) => `<span class="chip chip-berry">${esc(k)}: ${fmtCurrency(v)}</span>`).join('')}
              </div>
            </div>
          </div>

          <!-- Nutrition, Meal Plan & Health Config -->
          <div class="card p-5 space-y-3">
            <h3 class="font-display font-bold text-[18px]">Nutrition, Meal Plan & Health Config</h3>
            <form data-submit="save-targets" class="grid grid-cols-3 gap-2">
              <div><label class="text-[12px] font-semibold">Calories</label><input name="calories" type="number" value="${n.targets.calories || 0}" class="input mt-1 num" /></div>
              <div><label class="text-[12px] font-semibold">Water (ml)</label><input name="waterMl" type="number" value="${n.targets.waterMl || 0}" class="input mt-1 num" /></div>
              <div><label class="text-[12px] font-semibold">Protein (g)</label><input name="protein" type="number" value="${n.targets.protein || 0}" class="input mt-1 num" /></div>
              <div><label class="text-[12px] font-semibold">Carbs (g)</label><input name="carbs" type="number" value="${n.targets.carbs || 0}" class="input mt-1 num" /></div>
              <div><label class="text-[12px] font-semibold">Fat (g)</label><input name="fat" type="number" value="${n.targets.fat || 0}" class="input mt-1 num" /></div>
              <div class="flex items-end"><button type="submit" class="btn-soft w-full py-2 text-[12.5px]">Save Targets</button></div>
            </form>

            <form data-submit="save-meal-plan" class="pt-2 border-t space-y-2" style="border-color:var(--border)">
              <div class="text-[12px] font-semibold">Weekly Meal Plan</div>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                ${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => `
                  <div><label class="text-[11px]" style="color:var(--ink-faint)">${d}</label><input name="meal_${d}" value="${esc(n.mealPlan[d] || '')}" class="input py-1 text-[12px]" /></div>
                `).join('')}
              </div>
              <button type="submit" class="btn-soft px-3 py-1.5 text-[12px]">Save Meal Plan</button>
            </form>

            <form data-submit="save-health-config" class="pt-2 border-t space-y-2" style="border-color:var(--border)">
              <div class="text-[12px] font-semibold">Cycle & Allergies</div>
              <div class="grid grid-cols-3 gap-2">
                <div><label class="text-[11px]" style="color:var(--ink-faint)">Last Period</label><input name="lastPeriodStart" type="date" value="${esc(h.cycle.lastPeriodStart || '')}" class="input py-1 text-[12px]" /></div>
                <div><label class="text-[11px]" style="color:var(--ink-faint)">Cycle (days)</label><input name="avgCycleLen" type="number" value="${h.cycle.avgCycleLen || 28}" class="input py-1 text-[12px] num" /></div>
                <div><label class="text-[11px]" style="color:var(--ink-faint)">Period (days)</label><input name="periodLen" type="number" value="${h.cycle.periodLen || 5}" class="input py-1 text-[12px] num" /></div>
              </div>
              <input name="allergies" value="${esc(h.allergies || '')}" placeholder="Allergies / notes" class="input py-1.5 text-[12.5px]" />
              <button type="submit" class="btn-soft px-3 py-1.5 text-[12px]">Save Health Config</button>
            </form>
          </div>
        </div>

        <div class="card p-5">
          <h3 class="font-display font-bold text-[18px] mb-3">12 Isolated Core Databases</h3>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
            ${dbStats.map(d => `
              <div class="p-3 rounded-xl border flex justify-between items-center" style="background:var(--bg-soft);border-color:var(--border)">
                <span class="text-[13px] font-medium truncate">${esc(d.name)}</span>
                <span class="chip chip-berry num">${d.count}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  /* =====================================================================
     17. MODALS
  ===================================================================== */
  function openModal(html, maxW = 'max-w-lg') {
    document.getElementById('modalRoot').innerHTML = `
      <div class="modal-backdrop" data-action="modal-bg-close">
        <div class="modal-panel ${maxW} p-5 md:p-6" onclick="event.stopPropagation()">${html}</div>
      </div>
    `;
  }
  const closeModal = () => { document.getElementById('modalRoot').innerHTML = ''; };

  function openQuickAdd(tab = 'magic') {
    ui.qaTab = tab;
    const t = todayISO();
    const tabs = [['magic','AI Capture'],['task','Task'],['expense','Expense'],['journal','Journal'],['habit','Habit'],['health','Health']];
    const cats = state.dbs.finance.categories && state.dbs.finance.categories.length ? state.dbs.finance.categories : DEFAULT_FINANCE_CATEGORIES;
    openModal(`
      <div class="flex items-center justify-between mb-3">
        <h3 class="font-display font-bold text-[20px]">Universal Quick Add</h3>
        <button data-action="close-modal" class="btn-ghost p-1">${icon('x', 18)}</button>
      </div>
      <div class="flex gap-1 overflow-x-auto no-scroll mb-4">
        ${tabs.map(([k, lbl]) => `<button data-action="qa-tab" data-tab="${k}" class="chip cursor-pointer ${tab === k ? 'chip-berry' : 'chip-neutral'}">${lbl}</button>`).join('')}
      </div>
      ${tab === 'magic' ? `
        <form data-submit="ai-capture" class="space-y-3">
          <textarea name="text" rows="3" required class="input" placeholder="E.g. “Spent ${esc(state.meta.currencySymbol || '₹')}850 on groceries today” or “Drank 500ml water”"></textarea>
          <div class="flex gap-2">
            <button type="submit" class="btn-primary flex-1 py-2.5 text-[13.5px] flex items-center justify-center gap-1.5">${icon('sparkle', 15)} Auto-Route & Save</button>
            <button type="button" data-action="voice-capture" class="btn-soft px-3">${icon('mic', 16)}</button>
          </div>
        </form>
      ` : tab === 'task' ? `
        <form data-submit="add-task" class="space-y-2.5">
          <input name="title" required class="input" placeholder="Task title" />
          <div class="grid grid-cols-3 gap-2">
            <input name="due" type="date" value="${t}" class="input" />
            <input name="time" type="time" value="11:00" class="input" />
            <select name="priority" class="input"><option value="high">High</option><option value="medium" selected>Medium</option><option value="low">Low</option></select>
          </div>
          <button type="submit" class="btn-primary w-full py-2.5 text-[13.5px]">Save Task</button>
        </form>
      ` : tab === 'expense' ? `
        <form data-submit="add-finance" class="space-y-2.5">
          <input type="hidden" name="type" value="expense" />
          <input name="title" required class="input" placeholder="What did you spend on?" />
          <div class="grid grid-cols-2 gap-2">
            <input name="amount" type="number" required min="1" class="input" placeholder="Amount" />
            <select name="category" class="input">${cats.map(c=>`<option>${esc(c)}</option>`).join('')}</select>
          </div>
          <select name="account" class="input">
            <option value="">No account</option>
            ${state.dbs.finance.accounts.map(a=>`<option>${esc(a.name)}</option>`).join('')}
          </select>
          <button type="submit" class="btn-primary w-full py-2.5 text-[13.5px]">Log Expense</button>
        </form>
      ` : tab === 'journal' ? `
        <form data-submit="quick-braindump" class="space-y-2.5">
          <textarea name="text" rows="3" required class="input" placeholder="Write a quick note, gratitude, or brain dump…"></textarea>
          <button type="submit" class="btn-primary w-full py-2.5 text-[13.5px]">Save to Journal Inbox</button>
        </form>
      ` : tab === 'habit' ? `
        <form data-submit="add-habit" class="space-y-2.5">
          <input name="name" required class="input" placeholder="Habit name" />
          <div class="grid grid-cols-2 gap-2">
            <select name="freq" class="input"><option>Daily</option><option>Weekly</option><option>Monthly</option></select>
            <input name="target" type="number" min="1" value="1" class="input" />
          </div>
          <button type="submit" class="btn-primary w-full py-2.5 text-[13.5px]">Add Habit</button>
        </form>
      ` : `
        <form data-submit="add-vital" class="space-y-2.5">
          <div class="grid grid-cols-2 gap-2">
            <input name="bp" class="input" placeholder="BP (118/76)" />
            <input name="glucose" class="input" placeholder="Glucose (mg/dL)" />
          </div>
          <input name="symptom" class="input" placeholder="Symptom or health note" />
          <button type="submit" class="btn-primary w-full py-2.5 text-[13.5px]">Save Health Log</button>
        </form>
      `}
    `);
  }

  function openSearch() {
    openModal(`
      <div class="flex items-center justify-between mb-3">
        <h3 class="font-display font-bold text-[19px]">Global Search (12 Databases)</h3>
        <button data-action="close-modal" class="btn-ghost p-1">${icon('x', 18)}</button>
      </div>
      <input id="globalSearchInput" class="input mb-3" placeholder="Search tasks, notes, products, routines, bills…" autofocus />
      <div id="globalSearchResults" class="space-y-2 max-h-[340px] overflow-y-auto text-[13px]" style="color:var(--ink-muted)">Type to search across all unlocked databases…</div>
    `, 'max-w-xl');
    setTimeout(() => {
      const inp = document.getElementById('globalSearchInput');
      if (inp) { inp.focus(); inp.addEventListener('input', runGlobalSearch); }
    }, 30);
  }

  function runGlobalSearch() {
    const q = (document.getElementById('globalSearchInput')?.value || '').trim().toLowerCase();
    const out = document.getElementById('globalSearchResults');
    if (!out) return;
    if (!q) { out.innerHTML = 'Type to search across all unlocked databases…'; return; }
    const hits = [];
    const push = (db, route, title, sub) => {
      if ((title + ' ' + sub).toLowerCase().includes(q)) hits.push({ db, route, title, sub });
    };
    state.dbs.tasks.items.forEach(x => push('Tasks', 'tasks', x.title, `Due ${x.due}`));
    state.dbs.projects.items.forEach(x => push('Projects', 'projects', x.title, x.category || ''));
    state.dbs.habits.items.forEach(x => push('Habits', 'habits', x.name, x.freq || ''));
    state.dbs.inventory.items.forEach(x => push('Inventory', 'inventory', x.name, x.brand || ''));
    state.dbs.selfcare.skincareAM.concat(state.dbs.selfcare.skincarePM).forEach(x => push('Self-Care', 'selfcare', x.product, x.step || ''));
    state.dbs.journal.notes.forEach(x => push('Notes', 'journal', x.title, x.body || ''));
    state.dbs.journal.brainDump.forEach(x => push('Brain Dump', 'journal', x.text, 'Inbox'));
    state.dbs.homepets.plants.forEach(x => push('Home & Pets', 'homepets', x.name, 'Plant'));
    state.dbs.finance.transactions.forEach(x => push('Finance', 'finance', x.title, `${fmtCurrency(x.amount)} · ${x.category || ''}`));
    state.dbs.health.meds.forEach(x => push('Health', 'health', x.name, x.dose || ''));
    out.innerHTML = hits.length ? hits.slice(0, 18).map(h => `
      <button data-action="search-jump" data-route="${h.route}" class="w-full text-left p-2.5 rounded-xl border flex justify-between items-center gap-2" style="background:var(--bg-soft);border-color:var(--border)">
        <div class="min-w-0"><div class="font-medium truncate" style="color:var(--ink)">${esc(h.title)}</div><div class="text-[12px] truncate">${esc(h.sub)}</div></div>
        <span class="chip chip-berry">${h.db}</span>
      </button>
    `).join('') : `<div class="py-6 text-center">No matches found.</div>`;
  }

  function openCustomize() {
    const ws = state.meta.widgets;
    openModal(`
      <div class="flex items-center justify-between mb-3">
        <div>
          <h3 class="font-display font-bold text-[20px]">Customize Dashboard</h3>
          <div class="text-[12px]" style="color:var(--ink-faint)">Show/hide, reorder, and resize homepage sections</div>
        </div>
        <button data-action="close-modal" class="btn-ghost p-1">${icon('x', 18)}</button>
      </div>
      <div class="space-y-2 max-h-[60vh] overflow-y-auto pr-1">
        ${ws.map((w, i) => `
          <div class="p-2.5 rounded-xl border flex flex-wrap items-center justify-between gap-2" style="background:var(--bg-soft);border-color:var(--border)">
            <button data-action="w-toggle" data-idx="${i}" class="flex items-center gap-2.5 min-w-0 flex-1 text-left">
              <span class="check-circle ${w.visible ? 'done' : ''}" style="width:18px;height:18px">${w.visible ? icon('check', 10) : ''}</span>
              <span class="text-[13px] font-medium truncate">${esc(w.title)}</span>
            </button>
            <div class="flex items-center gap-1">
              <select data-change="w-size" data-idx="${i}" class="input py-1 px-2 text-[12px] w-24">
                <option value="compact" ${w.size === 'compact' ? 'selected' : ''}>Compact</option>
                <option value="half" ${w.size === 'half' ? 'selected' : ''}>Half</option>
                <option value="full" ${w.size === 'full' ? 'selected' : ''}>Full</option>
              </select>
              <button data-action="w-move" data-idx="${i}" data-dir="-1" class="btn-outline p-1" ${i === 0 ? 'disabled style="opacity:.4"' : ''}>${icon('chevU', 14)}</button>
              <button data-action="w-move" data-idx="${i}" data-dir="1" class="btn-outline p-1" ${i === ws.length - 1 ? 'disabled style="opacity:.4"' : ''}>${icon('chevD', 14)}</button>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="flex justify-between mt-4 pt-3 border-t" style="border-color:var(--border)">
        <button data-action="w-reset" class="btn-ghost px-3 py-1.5 text-[12.5px]">Reset default layout</button>
        <button data-action="close-modal" class="btn-primary px-4 py-1.5 text-[13px]">Done</button>
      </div>
    `, 'max-w-xl');
  }

  function openCheckIn(type = 'morning') {
    openModal(`
      <div class="flex items-center justify-between mb-3">
        <h3 class="font-display font-bold text-[20px] capitalize">${type} Check-In</h3>
        <button data-action="close-modal" class="btn-ghost p-1">${icon('x', 18)}</button>
      </div>
      <form data-submit="add-checkin" class="space-y-3">
        <input type="hidden" name="type" value="${type}" />
        <div class="grid grid-cols-2 gap-2.5">
          <div><label class="text-[12px] font-semibold" style="color:var(--ink-muted)">Mood</label><select name="mood" class="input mt-1"><option>Calm</option><option>Energised</option><option>Grateful</option><option>Focused</option><option>Tired</option><option>Stressed</option></select></div>
          <div><label class="text-[12px] font-semibold" style="color:var(--ink-muted)">Energy (1–5)</label><input name="energy" type="number" min="1" max="5" value="3" class="input mt-1 num" /></div>
        </div>
        <div><label class="text-[12px] font-semibold" style="color:var(--ink-muted)">Notes</label><textarea name="text" rows="4" required class="input mt-1" placeholder="Write a few lines…"></textarea></div>
        <button type="submit" class="btn-primary w-full py-2.5 text-[13.5px]">Save Check-In</button>
      </form>
    `);
  }

  function openReschedule(id) {
    const task = state.dbs.tasks.items.find(x => x.id === id);
    if (!task) return;
    openModal(`
      <div class="flex items-center justify-between mb-3">
        <h3 class="font-display font-bold text-[19px]">Reschedule Task</h3>
        <button data-action="close-modal" class="btn-ghost p-1">${icon('x', 18)}</button>
      </div>
      <p class="text-[13.5px] mb-3" style="color:var(--ink-muted)">${esc(task.title)}</p>
      <form data-submit="reschedule-task" class="space-y-3">
        <input type="hidden" name="id" value="${task.id}" />
        <div class="flex gap-2">
          <button type="button" data-action="quick-resched" data-id="${task.id}" data-days="0" class="btn-soft flex-1 py-1.5 text-[12px]">Today</button>
          <button type="button" data-action="quick-resched" data-id="${task.id}" data-days="1" class="btn-soft flex-1 py-1.5 text-[12px]">Tomorrow</button>
          <button type="button" data-action="quick-resched" data-id="${task.id}" data-days="3" class="btn-soft flex-1 py-1.5 text-[12px]">+3 Days</button>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <input name="due" type="date" value="${addDaysISO(todayISO(), 1)}" class="input" />
          <input name="time" type="time" value="${task.time || '10:00'}" class="input" />
        </div>
        <button type="submit" class="btn-primary w-full py-2.5 text-[13.5px]">Confirm New Date</button>
      </form>
    `);
  }

  function openInstallModal() {
    openModal(`
      <div class="flex items-center justify-between mb-3">
        <div class="flex items-center gap-2.5">
          <img src="./icons/icon-192.png" alt="Berry Life OS" class="app-icon-img" />
          <div>
            <h3 class="font-display font-bold text-[20px]">Install Berry Life OS</h3>
            <div class="text-[12px]" style="color:var(--ink-faint)">Full-screen offline app</div>
          </div>
        </div>
        <button data-action="close-modal" class="btn-ghost p-1">${icon('x', 18)}</button>
      </div>
      ${deferredInstallPrompt ? `<button data-action="trigger-pwa-install" class="btn-primary w-full py-3 text-[14px] mb-4 flex items-center justify-center gap-2">${icon('download', 16)} Install App Now</button>` : ''}
      <div class="space-y-2.5 text-[13px]">
        <div class="p-3 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)"><div class="font-bold mb-1">iPhone & iPad (Safari)</div><div style="color:var(--ink-muted)">Share → <strong>Add to Home Screen</strong> → <strong>Add</strong>.</div></div>
        <div class="p-3 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)"><div class="font-bold mb-1">MacBook (Safari)</div><div style="color:var(--ink-muted)"><strong>File → Add to Dock…</strong> → <strong>Add</strong>.</div></div>
        <div class="p-3 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)"><div class="font-bold mb-1">Chrome / Edge / Android</div><div style="color:var(--ink-muted)">Click the <strong>Install</strong> icon in the address bar.</div></div>
      </div>
    `);
  }

  function openTargetsModal() {
    const tg = state.dbs.nutrition.targets;
    openModal(`
      <div class="flex items-center justify-between mb-3">
        <h3 class="font-display font-bold text-[19px]">Edit Calorie & Macro Targets</h3>
        <button data-action="close-modal" class="btn-ghost p-1">${icon('x', 18)}</button>
      </div>
      <form data-submit="save-targets" class="space-y-3">
        <div class="grid grid-cols-2 gap-2.5">
          <div><label class="text-[12px] font-semibold">Calories (kcal)</label><input name="calories" type="number" value="${tg.calories || 0}" class="input mt-1 num" /></div>
          <div><label class="text-[12px] font-semibold">Water Goal (ml)</label><input name="waterMl" type="number" value="${tg.waterMl || 0}" class="input mt-1 num" /></div>
          <div><label class="text-[12px] font-semibold">Protein (g)</label><input name="protein" type="number" value="${tg.protein || 0}" class="input mt-1 num" /></div>
          <div><label class="text-[12px] font-semibold">Carbs (g)</label><input name="carbs" type="number" value="${tg.carbs || 0}" class="input mt-1 num" /></div>
          <div><label class="text-[12px] font-semibold">Fat (g)</label><input name="fat" type="number" value="${tg.fat || 0}" class="input mt-1 num" /></div>
        </div>
        <button type="submit" class="btn-primary w-full py-2.5 text-[13.5px]">Save Targets</button>
      </form>
    `, 'max-w-sm');
  }

  function openReviewModal() {
    const doneTasks = state.dbs.tasks.items.filter(x => x.status === 'done').length;
    const overdue = state.dbs.tasks.items.filter(x => x.status !== 'done' && x.due < todayISO()).length;
    const avgHab = state.dbs.habits.items.length
      ? Math.round(state.dbs.habits.items.reduce((s, h) => {
          const hist = Array.isArray(h.history) && h.history.length ? h.history : [!!h.doneToday];
          return s + (hist.filter(Boolean).length / hist.length);
        }, 0) / state.dbs.habits.items.length * 100)
      : 0;
    const fs = computeFinanceStats();
    openModal(`
      <div class="flex items-center justify-between mb-3">
        <h3 class="font-display font-bold text-[20px]">Weekly & Monthly Snapshot</h3>
        <button data-action="close-modal" class="btn-ghost p-1">${icon('x', 18)}</button>
      </div>
      <div class="grid grid-cols-2 gap-2.5 mb-3">
        <div class="p-3 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)"><div class="text-[12px]" style="color:var(--ink-faint)">Tasks Completed</div><div class="text-[20px] font-bold num">${doneTasks}</div></div>
        <div class="p-3 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)"><div class="text-[12px]" style="color:var(--ink-faint)">Overdue Pending</div><div class="text-[20px] font-bold num" style="color:var(--crimson)">${overdue}</div></div>
        <div class="p-3 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)"><div class="text-[12px]" style="color:var(--ink-faint)">Habit Consistency</div><div class="text-[20px] font-bold num" style="color:var(--berry)">${avgHab}%</div></div>
        <div class="p-3 rounded-xl border" style="background:var(--bg-soft);border-color:var(--border)"><div class="text-[12px]" style="color:var(--ink-faint)">Water Today</div><div class="text-[20px] font-bold num">${state.dbs.nutrition.waterTodayMl || 0} ml</div></div>
      </div>
      <div class="p-3 rounded-xl border mb-3 text-[13px]" style="background:var(--bg-soft);border-color:var(--border)"><strong>Month Finance:</strong> Spent ${fmtCurrency(fs.expenses)} · Income ${fmtCurrency(fs.income)} · Net Worth ${fmtCurrency(fs.netWorth)}</div>
      <form data-submit="add-checkin" class="space-y-2.5">
        <input type="hidden" name="type" value="weekly-review" />
        <input type="hidden" name="mood" value="Reflective" />
        <input type="hidden" name="energy" value="3" />
        <textarea name="text" rows="3" required class="input" placeholder="Biggest win this week & #1 focus for next week…"></textarea>
        <button type="submit" class="btn-primary w-full py-2.5 text-[13.5px]">Save Review to Journal</button>
      </form>
    `);
  }

  function openMobileMore() {
    openModal(`
      <div class="flex items-center justify-between mb-3">
        <h3 class="font-display font-bold text-[19px]">All Life OS Modules</h3>
        <button data-action="close-modal" class="btn-ghost p-1">${icon('x', 18)}</button>
      </div>
      <div class="grid grid-cols-2 gap-2">
        ${MODULES.map(m => `
          <button data-action="search-jump" data-route="${m.id}" class="p-3 rounded-xl border flex items-center gap-2.5 text-left ${ui.route === m.id ? 'font-semibold' : ''}" style="background:${ui.route === m.id ? 'var(--berry-soft)' : 'var(--bg-soft)'};border-color:var(--border);color:${ui.route === m.id ? 'var(--berry)' : 'var(--ink)'}">
            ${icon(m.icon, 16)}
            <span class="text-[13px] truncate">${m.label}</span>
          </button>
        `).join('')}
      </div>
    `);
  }

  /* =====================================================================
     18. EXPORTS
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
    const rows = [['Module','Title','Date','Category/Priority','Amount/Status']];
    state.dbs.tasks.items.forEach(x => rows.push(['Tasks', x.title, x.due, x.priority, x.status]));
    state.dbs.finance.transactions.forEach(x => rows.push(['Finance', x.title, x.date, x.category, `${x.type === 'income' ? '+' : '-'}${x.amount}`]));
    const csv = '\uFEFF' + rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g,'""')}"`).join(',')).join('\n');
    downloadBlob(csv, `life-os-${todayISO()}.csv`, 'text/csv;charset=utf-8;');
    toast('Downloaded CSV export!');
  }
  function exportExcel() {
    const rows = state.dbs.tasks.items.map(x => `<tr><td>Tasks</td><td>${esc(x.title)}</td><td>${x.due}</td><td>${x.priority}</td><td>${x.status}</td></tr>`).join('')
      + state.dbs.finance.transactions.map(x => `<tr><td>Finance</td><td>${esc(x.title)}</td><td>${x.date}</td><td>${esc(x.category)}</td><td>${x.type === 'income' ? '' : '-'}${x.amount}</td></tr>`).join('');
    const html = `<html><head><meta charset="UTF-8"/></head><body><table border="1"><tr><th>Module</th><th>Title</th><th>Date</th><th>Category</th><th>Amount/Status</th></tr>${rows}</table></body></html>`;
    downloadBlob('\uFEFF' + html, `life-os-${todayISO()}.xls`, 'application/vnd.ms-excel');
    toast('Downloaded Excel (.xls) workbook!');
  }
  function exportJSON() {
    state.meta.lastBackup = new Date().toISOString();
    saveState();
    downloadBlob(JSON.stringify(state, null, 2), `life-os-backup-${todayISO()}.json`, 'application/json');
    toast('Full JSON backup downloaded!');
  }

  /* =====================================================================
     19. MASTER RENDER
  ===================================================================== */
  function renderAll() {
    document.getElementById('app').setAttribute('data-berry-theme', state.meta.theme);
    renderSidebar();
    renderTopbar();
    renderMobileNav();
    const map = {
      dashboard: renderDashboard, calendar: renderCalendar, ai: renderAI,
      tasks: renderTasks, projects: renderProjects, habits: renderHabits,
      journal: renderJournal, finance: renderFinance, health: renderHealth,
      fitness: renderFitness, nutrition: renderNutrition, selfcare: renderSelfCare,
      inventory: renderInventory, homepets: renderHomePets, settings: renderSettings
    };
    document.getElementById('view').innerHTML = (map[ui.route] || renderDashboard)();

    const rf = document.getElementById('restoreFile');
    if (rf) rf.onchange = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (parsed.dbs && parsed.meta) { state = normalizeState(parsed); saveState(); renderAll(); toast('Backup restored!'); }
          else toast('Invalid backup file', 'warn');
        } catch (_) { toast('Could not parse JSON', 'warn'); }
      };
      reader.readAsText(file);
    };

    const pp = document.getElementById('progressPhotoInput');
    if (pp) pp.onchange = async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const dataUrl = await resizeImageFile(file);
        const key = uid('prog');
        await idbSetPhoto(key, dataUrl);
        state.dbs.fitness.gallery.push({ date: todayISO(), label: `Check-in ${fmtDate(todayISO())}`, note: 'Uploaded photo', photoKey: key });
        saveState(); renderAll(); toast('Progress photo saved offline!');
      } catch (_) { toast('Could not read image', 'warn'); }
    };

    const hp = document.getElementById('healthPhotoInput');
    if (hp) hp.onchange = async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const dataUrl = await resizeImageFile(file, 1000, 0.85);
        const key = uid('rx');
        await idbSetPhoto(key, dataUrl);
        state.dbs.health.photos = state.dbs.health.photos || [];
        state.dbs.health.photos.unshift({ date: todayISO(), label: file.name, key });
        saveState(); renderAll(); toast('Prescription/lab photo stored privately!');
      } catch (_) { toast('Could not read image', 'warn'); }
    };
  }

  /* =====================================================================
     20. REST TIMER LOOP
  ===================================================================== */
  function updateTimerDisplay() {
    const el = document.getElementById('restTimerReadout');
    if (el) el.textContent = `${String(Math.floor(ui.restTimer.sec / 60)).padStart(2,'0')}:${String(ui.restTimer.sec % 60).padStart(2,'0')}`;
  }
  function startTimer() {
    if (ui.restTimer.sec <= 0) ui.restTimer.sec = ui.restTimer.defaultSec;
    ui.restTimer.running = true;
    clearInterval(ui.restTimer.interval);
    ui.restTimer.interval = setInterval(() => {
      ui.restTimer.sec--;
      if (ui.restTimer.sec <= 0) {
        ui.restTimer.sec = 0; ui.restTimer.running = false; clearInterval(ui.restTimer.interval);
        toast('Rest timer done — next set!');
        renderAll();
      } else updateTimerDisplay();
    }, 1000);
    renderAll();
  }

  /* =====================================================================
     21. EVENT DELEGATION
  ===================================================================== */
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const act = btn.dataset.action;

    if (act === 'modal-bg-close' && e.target === btn) { closeModal(); return; }
    if (act === 'close-modal') { closeModal(); return; }
    if (act === 'nav') { ui.route = btn.dataset.route; window.scrollTo({ top: 0, behavior: 'smooth' }); renderAll(); return; }
    if (act === 'search-jump') { closeModal(); ui.route = btn.dataset.route; window.scrollTo({ top: 0 }); renderAll(); return; }
    if (act === 'toggle-theme') { state.meta.theme = state.meta.theme === 'blush' ? 'velvet' : 'blush'; saveState(); renderAll(); return; }
    if (act === 'set-period') { state.meta.periodOverride = btn.dataset.period; saveState(); renderAll(); return; }
    if (act === 'open-quickadd') { openQuickAdd(btn.dataset.tab || 'magic'); return; }
    if (act === 'qa-tab') { openQuickAdd(btn.dataset.tab); return; }
    if (act === 'open-search') { openSearch(); return; }
    if (act === 'open-customize') { openCustomize(); return; }
    if (act === 'open-checkin') { openCheckIn(btn.dataset.type || 'morning'); return; }
    if (act === 'open-reschedule') { openReschedule(btn.dataset.id); return; }
    if (act === 'open-mobile-more') { openMobileMore(); return; }
    if (act === 'open-install') { openInstallModal(); return; }
    if (act === 'open-targets') { openTargetsModal(); return; }
    if (act === 'open-review') { openReviewModal(); return; }
    if (act === 'trigger-pwa-install' && deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      deferredInstallPrompt.userChoice.then(() => { deferredInstallPrompt = null; closeModal(); renderAll(); });
      return;
    }

    if (act === 'toggle-task') {
      const x = state.dbs.tasks.items.find(i => i.id === btn.dataset.id);
      if (x) { x.status = x.status === 'done' ? 'todo' : 'done'; if (x.status === 'done' && !x.actMin) x.actMin = x.estMin || 0; saveState(); renderAll(); }
    } else if (act === 'del-task') {
      state.dbs.tasks.items = state.dbs.tasks.items.filter(i => i.id !== btn.dataset.id); saveState(); renderAll();
    } else if (act === 'quick-resched') {
      const x = state.dbs.tasks.items.find(i => i.id === btn.dataset.id);
      if (x) { x.due = addDaysISO(todayISO(), parseInt(btn.dataset.days, 10)); saveState(); closeModal(); renderAll(); toast(`Rescheduled to ${fmtDate(x.due)}`); }
    } else if (act === 'toggle-milestone') {
      const pr = state.dbs.projects.items.find(p => p.id === btn.dataset.proj);
      const ms = pr?.milestones.find(m => m.id === btn.dataset.ms);
      if (ms) {
        ms.done = !ms.done;
        pr.progress = pr.milestones.length ? Math.round((pr.milestones.filter(m => m.done).length / pr.milestones.length) * 100) : 0;
        saveState(); renderAll();
      }
    } else if (act === 'toggle-habit') {
      const h = state.dbs.habits.items.find(i => i.id === btn.dataset.id);
      if (h) {
        h.doneToday = !h.doneToday;
        h.streak = Math.max(0, (h.streak || 0) + (h.doneToday ? 1 : -1));
        h.history = Array.isArray(h.history) && h.history.length ? h.history : [false,false,false,false,false,false,false];
        h.history[h.history.length - 1] = h.doneToday;
        if (h.doneToday && h.type === 'number') h.value = h.target;
        saveState(); renderAll();
      }
    } else if (act === 'add-water') {
      const ml = parseInt(btn.dataset.ml, 10);
      state.dbs.nutrition.waterTodayMl = (Number(state.dbs.nutrition.waterTodayMl) || 0) + ml;
      const row = state.dbs.nutrition.waterHistory.find(r => r.date === todayISO());
      if (row) row.ml = state.dbs.nutrition.waterTodayMl;
      else state.dbs.nutrition.waterHistory.push({ date: todayISO(), ml: state.dbs.nutrition.waterTodayMl });
      saveState(); renderAll(); toast(`+${ml} ml logged`);
    } else if (act === 'gen-grocery') {
      generateGroceryFromMealPlan();
    } else if (act === 'toggle-bill') {
      const b = state.dbs.finance.bills.find(x => x.id === btn.dataset.id);
      if (b) { b.paid = !b.paid; saveState(); renderAll(); }
    } else if (act === 'toggle-med') {
      const m = state.dbs.health.meds.find(x => x.id === btn.dataset.id);
      if (m) { m.takenToday = !m.takenToday; saveState(); renderAll(); }
    } else if (act === 'sc-tab') { ui.scTab = btn.dataset.tab; renderAll(); }
    else if (act === 'toggle-sc-step') {
      const s = state.dbs.selfcare[btn.dataset.list]?.find(x => x.id === btn.dataset.id);
      if (s) { s.done = !s.done; saveState(); renderAll(); }
    } else if (act === 'toggle-chore') {
      const c = state.dbs.homepets.chores.find(x => x.id === btn.dataset.id);
      if (c) { c.done = !c.done; saveState(); renderAll(); }
    } else if (act === 'water-plant') {
      const p = state.dbs.homepets.plants.find(x => x.id === btn.dataset.id);
      if (p) { p.lastWatered = todayISO(); p.nextDue = addDaysISO(todayISO(), p.waterEveryDays || 5); saveState(); renderAll(); toast('Plant marked watered!'); }
    } else if (act === 'toggle-pack') {
      const tr = state.dbs.homepets.travel.find(x => x.id === btn.dataset.trip);
      const pk = tr?.packing.find(x => x.id === btn.dataset.pk);
      if (pk) { pk.done = !pk.done; saveState(); renderAll(); }
    } else if (act === 'jn-tab') { ui.jnTab = btn.dataset.tab; renderAll(); }
    else if (act === 'note-filter') { ui.noteFilter = btn.dataset.cat; renderAll(); }
    else if (act === 'toggle-shop') {
      const s = state.dbs.journal.shoppingList.find(x => x.id === btn.dataset.id);
      if (s) { s.done = !s.done; saveState(); renderAll(); }
    } else if (act === 'convert-dump') {
      const idx = state.dbs.journal.brainDump.findIndex(x => x.id === btn.dataset.id);
      if (idx > -1) {
        const [item] = state.dbs.journal.brainDump.splice(idx, 1);
        state.dbs.tasks.items.unshift({ id: uid('tsk'), title: item.text, due: todayISO(), time: '15:00', priority: 'medium', status: 'todo', projectId: null, estMin: 20, actMin: 0, recur: 'none', subtasks: [] });
        saveState(); renderAll(); toast('Converted brain dump into Task!');
      }
    } else if (act === 'del-dump') {
      state.dbs.journal.brainDump = state.dbs.journal.brainDump.filter(x => x.id !== btn.dataset.id);
      saveState(); renderAll();
    } else if (act === 'del-account') {
      state.dbs.finance.accounts = state.dbs.finance.accounts.filter(a => a.id !== btn.dataset.id);
      saveState(); renderAll();
    } else if (act === 'voice-capture') {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) { toast('Voice capture is not supported in this browser.', 'warn'); return; }
      const rec = new SR();
      rec.lang = 'en-IN';
      toast('Listening… speak now');
      rec.onresult = (ev) => { commitParsedCapture(parseNaturalLanguage(ev.results[0][0].transcript)); closeModal(); };
      rec.onerror = () => toast('Microphone not available.', 'warn');
      rec.start();
    } else if (act === 'cal-view') { ui.calView = btn.dataset.view; renderAll(); }
    else if (act === 'cal-today') { ui.calAnchor = todayISO(); renderAll(); }
    else if (act === 'cal-shift') {
      const dir = parseInt(btn.dataset.dir, 10);
      if (ui.calView === 'month') { const d = parseISO(ui.calAnchor); d.setMonth(d.getMonth() + dir); ui.calAnchor = toISO(d); }
      else if (ui.calView === 'week') ui.calAnchor = addDaysISO(ui.calAnchor, dir * 7);
      else ui.calAnchor = addDaysISO(ui.calAnchor, dir);
      renderAll();
    } else if (act === 'cal-filter') {
      const db = btn.dataset.db; ui.calFilters[db] = ui.calFilters[db] === false; renderAll();
    } else if (act === 'ai-timeblock') {
      const slots = ['09:00','11:30','14:00','16:00','18:30'];
      let i = 0;
      state.dbs.tasks.items.filter(x => x.status !== 'done' && x.due === ui.calAnchor).forEach(x => { x.time = slots[i % slots.length]; i++; });
      saveState(); renderAll(); toast('Tasks arranged into time blocks!');
    } else if (act === 'timer-set') { ui.restTimer.defaultSec = parseInt(btn.dataset.sec, 10); ui.restTimer.sec = ui.restTimer.defaultSec; renderAll(); }
    else if (act === 'timer-toggle') {
      if (ui.restTimer.running) { ui.restTimer.running = false; clearInterval(ui.restTimer.interval); renderAll(); }
      else startTimer();
    } else if (act === 'timer-reset') {
      ui.restTimer.running = false; clearInterval(ui.restTimer.interval); ui.restTimer.sec = ui.restTimer.defaultSec; renderAll();
    } else if (act === 'ai-insight-act') {
      const [kind, val] = btn.dataset.act.split(':');
      if (kind === 'open-route') { ui.route = val; renderAll(); }
      else if (kind === 'add-water') { state.dbs.nutrition.waterTodayMl = (Number(state.dbs.nutrition.waterTodayMl) || 0) + parseInt(val, 10); saveState(); renderAll(); toast(`+${val} ml logged!`); }
    } else if (act === 'w-toggle') {
      const i = parseInt(btn.dataset.idx, 10); state.meta.widgets[i].visible = !state.meta.widgets[i].visible; saveState(); renderAll(); openCustomize();
    } else if (act === 'w-move') {
      const i = parseInt(btn.dataset.idx, 10), d = parseInt(btn.dataset.dir, 10), j = i + d;
      if (j >= 0 && j < state.meta.widgets.length) {
        const tmp = state.meta.widgets[i]; state.meta.widgets[i] = state.meta.widgets[j]; state.meta.widgets[j] = tmp;
        saveState(); renderAll(); openCustomize();
      }
    } else if (act === 'w-reset') {
      state.meta.widgets = JSON.parse(JSON.stringify(DEFAULT_WIDGETS)); saveState(); renderAll(); openCustomize(); toast('Dashboard layout reset');
    } else if (act === 'export-csv') exportCSV();
    else if (act === 'export-excel') exportExcel();
    else if (act === 'export-json') exportJSON();
    else if (act === 'export-pdf') window.print();
    else if (act === 'clear-all-data') {
      state = buildEmptyState(); saveState(); renderAll(); toast('All data cleared');
    }
  });

  document.addEventListener('change', (e) => {
    const el = e.target;
    if (el.dataset.change === 'w-size') {
      state.meta.widgets[parseInt(el.dataset.idx, 10)].size = el.value;
      saveState(); renderAll(); openCustomize();
    }
  });

  document.addEventListener('submit', (e) => {
    const form = e.target.closest('form[data-submit]');
    if (!form) return;
    e.preventDefault();
    const kind = form.dataset.submit;
    const fd = new FormData(form);
    const val = (k) => String(fd.get(k) || '').trim();

    if (kind === 'ai-capture') {
      commitParsedCapture(parseNaturalLanguage(val('text')));
      form.reset();
      if (document.getElementById('modalRoot').innerHTML) closeModal();
    } else if (kind === 'quick-braindump') {
      const txt = val('text');
      if (!txt) return;
      if (/spent|₹|rs\b/i.test(txt)) commitParsedCapture(parseNaturalLanguage(txt));
      else { state.dbs.journal.brainDump.unshift({ id: uid('bdm'), text: txt, created: todayISO() }); saveState(); toast('Saved to Brain-Dump Inbox'); }
      form.reset(); closeModal(); renderAll();
    } else if (kind === 'add-task') {
      state.dbs.tasks.items.unshift({ id: uid('tsk'), title: val('title'), due: val('due') || todayISO(), time: val('time') || '10:00', priority: val('priority') || 'medium', status: 'todo', projectId: null, estMin: 30, actMin: 0, recur: 'none', subtasks: [] });
      saveState(); closeModal(); renderAll(); toast('Task added!');
    } else if (kind === 'reschedule-task') {
      const x = state.dbs.tasks.items.find(i => i.id === val('id'));
      if (x) { x.due = val('due'); x.time = val('time'); saveState(); closeModal(); renderAll(); toast(`Rescheduled to ${fmtDate(x.due)}`); }
    } else if (kind === 'add-project') {
      state.dbs.projects.items.push({ id: uid('prj'), title: val('title'), category: val('category') || 'Goal', targetDate: val('targetDate'), progress: 0, milestones: [] });
      saveState(); renderAll(); toast('Goal created!');
    } else if (kind === 'add-habit') {
      state.dbs.habits.items.push({ id: uid('hab'), name: val('name'), freq: val('freq') || 'Daily', type: parseInt(val('target'), 10) > 1 ? 'number' : 'check', target: parseInt(val('target'), 10) || 1, value: 0, unit: '', streak: 0, doneToday: false, history: [false,false,false,false,false,false,false] });
      saveState(); closeModal(); renderAll(); toast('Habit added!');
    } else if (kind === 'add-finance') {
      const type = val('type') || 'expense';
      const amt = parseFloat(val('amount')) || 0;
      state.dbs.finance.transactions.unshift({ id: uid('fin'), type, title: val('title'), amount: amt, category: val('category'), date: todayISO(), account: val('account') });
      saveState(); closeModal(); renderAll(); toast(`${type === 'income' ? 'Income' : 'Expense'} ${fmtCurrency(amt)} logged!`);
    } else if (kind === 'add-cal-event') {
      state.dbs.calendar.events.push({ id: uid('evt'), title: val('title'), date: val('date'), time: val('time'), durationMin: 60, category: val('category') || 'Event', notes: '' });
      saveState(); renderAll(); toast('Event added to Calendar DB');
    } else if (kind === 'add-weight') {
      const kg = parseFloat(val('kg'));
      if (kg) { state.dbs.fitness.weights.push({ date: todayISO(), kg }); saveState(); renderAll(); toast(`Logged ${kg} kg!`); }
    } else if (kind === 'add-food') {
      state.dbs.nutrition.logs.push({ id: uid('nl'), date: todayISO(), meal: val('meal'), name: val('name'), cal: parseInt(val('cal'), 10) || 0, p: parseInt(val('p'), 10) || 0, c: parseInt(val('c'), 10) || 0, f: 0 });
      saveState(); renderAll(); toast('Meal logged!');
    } else if (kind === 'add-cycle-log') {
      state.dbs.health.cycle.logs.unshift({ date: todayISO(), flow: val('flow'), cramps: 'None', mood: val('mood') });
      saveState(); renderAll(); toast('Cycle log saved');
    } else if (kind === 'add-vital') {
      state.dbs.health.vitals.unshift({ date: todayISO(), bp: val('bp') || '—', glucose: val('glucose') || '—', symptom: val('symptom') || 'None' });
      saveState(); closeModal(); renderAll(); toast('Health log saved');
    } else if (kind === 'add-shopping') {
      state.dbs.journal.shoppingList.push({ id: uid('sh'), text: val('text'), done: false });
      saveState(); renderAll();
    } else if (kind === 'add-checkin') {
      state.dbs.journal.checkIns.unshift({ id: uid('ci'), date: todayISO(), type: val('type'), mood: val('mood'), energy: parseInt(val('energy'), 10) || 3, text: val('text') });
      saveState(); closeModal(); renderAll(); toast('Check-in saved to Journal!');
    } else if (kind === 'add-med') {
      state.dbs.health.meds.push({ id: uid('med'), name: val('name'), type: 'Supplement', dose: val('dose') || '', time: val('time') || '09:00', withFood: val('withFood') || '', takenToday: false });
      saveState(); renderAll(); toast('Added to Health!');
    } else if (kind === 'save-targets') {
      state.dbs.nutrition.targets = {
        calories: parseInt(val('calories'), 10) || 0,
        waterMl: parseInt(val('waterMl'), 10) || 0,
        protein: parseInt(val('protein'), 10) || 0,
        carbs: parseInt(val('carbs'), 10) || 0,
        fat: parseInt(val('fat'), 10) || 0,
      };
      saveState(); closeModal(); renderAll(); toast('Nutrition targets updated!');
    } else if (kind === 'save-meal-plan') {
      ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].forEach(d => { state.dbs.nutrition.mealPlan[d] = val(`meal_${d}`); });
      saveState(); renderAll(); toast('Weekly meal plan saved!');
    } else if (kind === 'save-health-config') {
      state.dbs.health.cycle.lastPeriodStart = val('lastPeriodStart');
      state.dbs.health.cycle.avgCycleLen = parseInt(val('avgCycleLen'), 10) || 28;
      state.dbs.health.cycle.periodLen = parseInt(val('periodLen'), 10) || 5;
      state.dbs.health.allergies = val('allergies');
      saveState(); renderAll(); toast('Health config saved!');
    } else if (kind === 'save-finance-config') {
      state.dbs.finance.monthlyBudget = parseFloat(val('monthlyBudget')) || 0;
      state.dbs.inventory.wishlistLimit = parseFloat(val('wishlistLimit')) || 0;
      const cats = val('categories').split(',').map(s => s.trim()).filter(Boolean);
      if (cats.length) state.dbs.finance.categories = cats;
      saveState(); renderAll(); toast('Finance config saved!');
    } else if (kind === 'add-account') {
      state.dbs.finance.accounts.push({ id: uid('acc'), name: val('name'), type: val('type') || 'Account', balance: parseFloat(val('balance')) || 0 });
      saveState(); renderAll(); toast('Account added!');
    } else if (kind === 'set-cat-budget') {
      state.dbs.finance.categoryBudgets[val('category')] = parseFloat(val('amount')) || 0;
      saveState(); renderAll(); toast('Category budget updated!');
    } else if (kind === 'add-sc-appt') {
      state.dbs.selfcare.appointments.push({ id: uid('sa'), title: val('title'), salon: val('salon') || '', date: val('date'), time: '14:00', cost: parseFloat(val('cost')) || 0 });
      saveState(); renderAll(); toast('Appointment added!');
    } else if (kind === 'add-inv') {
      state.dbs.inventory.items.unshift({ id: uid('inv'), name: val('name'), brand: val('brand') || '', category: val('category'), purchaseDate: todayISO(), price: parseFloat(val('price')) || 0, openedDate: todayISO(), paoMonths: 0, expiryDate: val('expiryDate'), qty: 1, rating: 0, repurchase: false });
      saveState(); renderAll(); toast('Added product to Inventory!');
    } else if (kind === 'add-wish') {
      state.dbs.inventory.wishlist.push({ id: uid('wl'), name: val('name'), category: val('category') || '', estPrice: parseFloat(val('estPrice')) || 0, priority: 'Medium' });
      saveState(); renderAll(); toast('Added to Wishlist!');
    } else if (kind === 'add-chore') {
      state.dbs.homepets.chores.push({ id: uid('ch'), title: val('title'), freq: 'Weekly', nextDue: todayISO(), done: false });
      saveState(); renderAll(); toast('Chore added!');
    } else if (kind === 'add-plant') {
      const every = parseInt(val('every'), 10) || 5;
      state.dbs.homepets.plants.push({ id: uid('pl'), name: val('name'), waterEveryDays: every, lastWatered: todayISO(), nextDue: addDaysISO(todayISO(), every) });
      saveState(); renderAll(); toast('Plant schedule added!');
    } else if (kind === 'add-pet') {
      state.dbs.homepets.pets.push({
        id: uid('pet'),
        name: val('name'),
        feeding: val('feeding'),
        grooming: val('grooming'),
        dewormDue: val('dewormDue'),
        monthlyExpense: parseFloat(val('monthlyExpense')) || 0,
      });
      saveState(); renderAll(); toast('Pet added!');
    } else if (kind === 'add-trip') {
      const startISO = val('startISO');
      const endISO = val('endISO');
      if (endISO && endISO < startISO) {
        toast('Trip end date must be on or after the start date.');
        return;
      }
      const packing = val('packing').split(/\r?\n/).map(text => text.trim()).filter(Boolean)
        .map(text => ({ id: uid('pk'), text, done: false }));
      const dates = endISO ? `${fmtDate(startISO)} – ${fmtDate(endISO)}` : fmtDate(startISO);
      state.dbs.homepets.travel.push({
        id: uid('trip'),
        trip: val('trip'),
        startISO,
        endISO,
        dates,
        packing,
      });
      saveState(); renderAll(); toast('Trip added!');
    } else if (kind === 'add-birthday') {
      state.dbs.homepets.birthdays.push({
        id: uid('bday'),
        name: val('name'),
        date: val('date'),
        giftIdea: val('giftIdea'),
      });
      saveState(); renderAll(); toast('Birthday added!');
    } else if (kind === 'add-note') {
      state.dbs.journal.notes.unshift({ id: uid('nt'), title: val('title'), category: val('category'), body: val('body') });
      saveState(); renderAll(); toast('Note saved!');
    } else if (kind === 'save-prefs') {
      state.meta.userName = val('userName');
      state.meta.currencySymbol = val('currencySymbol') || '₹';
      state.meta.periodOverride = val('periodOverride') || 'auto';
      saveState(); renderAll(); toast('Preferences saved!');
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
    if (e.key === 'Escape') closeModal();
  });

  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstallPrompt = e; renderAll(); });
  window.addEventListener('appinstalled', () => { deferredInstallPrompt = null; toast('Berry Life OS installed!'); renderAll(); });
  window.addEventListener('online', () => { isOnline = true; sbPullState().then(() => renderAll()); renderAll(); toast('Back online'); });
  window.addEventListener('offline', () => { isOnline = false; renderAll(); toast('Working offline — changes saved locally'); });

  const params = new URLSearchParams(window.location.search);
  const startRoute = params.get('route');
  if (startRoute && MODULES.some(m => m.id === startRoute)) ui.route = startRoute;

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => {}); });
  }

  renderAll();
  if (params.get('quickadd') === '1') openQuickAdd('magic');
  idbLoadAllPhotos().then(() => { if (Object.keys(mediaCache).length) renderAll(); });
  sbPullState().then(() => renderAll());
})();
