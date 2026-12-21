'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const api = require('../api');
const PartyQuizApp = require('../app');
const AdminSecurity = require('../lib/AdminSecurity');
const PushManager = require('../lib/PushManager');
const QuizEngine = require('../lib/QuizEngine');

function createSettingsPage({ standalone = false, failSettings = false, locale = 'nl', passwordError = false } = {}) {
  const elements = new Map();
  function element(id) {
    if (!elements.has(id)) {
      elements.set(id, {
        value: '', checked: false, textContent: '', style: {}, children: [], listeners: {},
        addEventListener(event, listener) { this.listeners[event] = listener; },
        replaceChildren() { this.children = []; },
        appendChild(child) {
          this.children.push(child);
          if (child.selected) this.value = child.value;
        }
      });
    }
    return elements.get(id);
  }

  const calls = [];
  const location = { reloadCount: 0, reload() { this.reloadCount++; } };
  const config = {
    publicBaseUrl: 'https://quiz.example',
    adminBaseUrl: 'http://192.168.178.67:3456',
    serverPort: 3456,
    vapidSubject: 'mailto:test@example.com', soundEnabled: true, defaultQuizId: 'two',
    appLanguage: ''
  };
  const quizzes = [{ id: 'one', title: 'Eerste quiz' }, { id: 'two', title: 'Tweede quiz' }];
  const settings = {
    serverConfig: config,
    runtimeServerPort: 3456,
    localBaseUrl: 'http://192.168.178.67:3456',
    adminBaseUrl: 'http://192.168.178.67:3456',
    webBaseUrl: 'https://quiz.example',
    vapidPublicKey: 'public',
    detectedLanIp: '192.0.2.1',
    subscriptionCount: 1
  };
  const homey = {
    ready() { calls.push('ready'); },
    __(key, tokens = {}) {
      const translations = require(path.join('..', 'locales', `${locale}.json`));
      const result = key.split('.').reduce((value, part) => value && value[part], translations);
      assert.equal(typeof result, 'string', `Missing Homey translation ${locale}:${key}`);
      return result.replace(/__([a-z]+)__/g, (match, name) => tokens[name] ?? match);
    },
    openURL(url) { calls.push(['openURL', url]); },
    api(method, url, body, callback) {
      calls.push([method, url, body]);
      if (failSettings && url === '/settings/access') return callback(new Error('Homey niet bereikbaar'));
      if (url === '/settings/access') return callback(null, { settings, quizzes });
      if (passwordError && url === '/settings/password') return callback(new Error('Het beheerderswachtwoord moet 6 tot 256 tekens bevatten.'));
      callback(null, { success: true });
    }
  };
  const context = {
    document: { getElementById: element, createElement: () => ({}), head: { appendChild() {} } },
    location,
    confirm: () => true,
    homeyScriptFailed: standalone,
    fetch: async (url, options) => {
      calls.push([(options && options.method) || 'GET', url]);
      const data = url === '/api/quizzes' ? { quizzes } : settings;
      return { ok: true, text: async () => JSON.stringify(data) };
    }
  };
  context.window = context;
  const html = fs.readFileSync(path.join(__dirname, '..', 'settings', 'index.html'), 'utf8');
  const script = html.match(/<script>\s*([\s\S]*?)<\/script>/);
  assert.ok(script, 'Settings script ontbreekt');
  vm.runInNewContext(script[1], context);
  return { context, homey, calls, element, location };
}

const flush = () => new Promise(resolve => setImmediate(resolve));

function createTempUserdata(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'party-quiz-settings-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test('new Homey flow cards register and use player context and quiz completion', async t => {
  const app = new PartyQuizApp();
  const triggers = new Map();
  const conditions = new Map();
  const actions = new Map();
  const fired = [];
  const timelineMessages = [];
  const card = () => ({
    registerRunListener(listener) { this.run = listener; },
    registerArgumentAutocompleteListener(name, listener) { this.autocomplete = listener; },
    async trigger(tokens, state) { fired.push({ tokens, state }); }
  });
  app.homey = { flow: {
    getTriggerCard(id) { const result = card(); triggers.set(id, result); return result; },
    getConditionCard(id) { const result = card(); conditions.set(id, result); return result; },
    getActionCard(id) { const result = card(); actions.set(id, result); return result; }
  }, notifications: {
    async createNotification(notification) { timelineMessages.push(notification); }
  } };
  app.log = () => {};
  app.triggerCards = {};
  app.quizEngine = new QuizEngine({
    onFlowTrigger: (id, tokens, state) => app._fireHomeyFlowTrigger(id, tokens, state)
  });
  t.after(() => app.quizEngine._clearTimers());
  app._registerFlowCards();

  const missing = conditions.get('is_last_answer_missing');
  assert.ok(missing && triggers.has('quiz_finished'));
  app.quizEngine.selectQuizForLobby({ id: 'quiz', title: 'Testquiz', questions: [
    { id: 'q', question: 'Vraag?', options: ['A', 'B', 'C', 'D'], correctIndex: 0 }
  ] });
  app.quizEngine.joinOrReconnectPlayer({ playerId: 'player', name: 'Speler', socketId: 'one' });
  assert.ok((await missing.autocomplete('Speler')).some(player => player.id === 'player'));
  app.quizEngine.nextStep();
  assert.equal(await missing.run({ player: { id: '__trigger__' } }, { playerId: 'player' }), true);
  app.quizEngine.nextStep();
  const beforeFinish = fired.length;
  app.quizEngine.nextStep();
  assert.equal(fired.length, beforeFinish + 2);
  assert.deepEqual(fired[fired.length - 1], { tokens: { quiz_naam: 'Testquiz' }, state: {} });

  assert.equal(await actions.get('send_timeline_message').run({ bericht: 'De quiz begint nu!' }), true);
  assert.deepEqual(timelineMessages, [{ excerpt: 'De quiz begint nu!' }]);
  await assert.rejects(
    actions.get('send_timeline_message').run({ bericht: '   ' }),
    /mag niet leeg zijn/
  );
});

test('Homey settings view becomes ready and uses its API for loading and saving', async () => {
  const page = createSettingsPage();
  assert.equal(page.calls.length, 0);
  page.context.onHomeyReady(page.homey);
  await flush();
  assert.equal(page.calls[0], 'ready');
  assert.ok(page.calls.some(call => Array.isArray(call) && call[1] === '/settings/access'));
  assert.equal(page.element('selectDefaultQuiz').value, 'two');
  assert.equal(page.element('selectAppLanguage').value, '');
  assert.equal(page.element('inputPublicUrl').value, 'https://quiz.example');
  assert.equal(page.element('inputAdminBaseUrl').value, 'http://192.168.178.67:3456');
  assert.equal(page.element('linkAdmin').href, 'http://192.168.178.67:3456/admin');
  page.element('selectDefaultQuiz').value = 'one';
  await page.element('btnSaveAll').listeners.click();
  const save = page.calls.find(call => Array.isArray(call) && call[0] === 'POST' && call[1] === '/settings');
  assert.equal(save[2].defaultQuizId, 'one');
  assert.equal(save[2].appLanguage, '');
  assert.equal(save[2].adminBaseUrl, 'http://192.168.178.67:3456');
  await page.element('btnTestPush').listeners.click();
  assert.ok(page.calls.some(call => Array.isArray(call) && call[1] === '/settings/push/test'));
  await page.element('btnRegenKeys').listeners.click();
  assert.ok(page.calls.some(call => Array.isArray(call) && call[1] === '/settings/push/regenerate'));
  page.element('linkAdmin').listeners.click({ preventDefault() {} });
  assert.ok(page.calls.some(call => Array.isArray(call) && call[1] === 'http://192.168.178.67:3456/admin'));
});

test('Homey app settings save a language override and reload the settings page', async () => {
  const page = createSettingsPage();
  page.context.onHomeyReady(page.homey);
  await flush();
  page.element('selectAppLanguage').value = 'nl';
  await page.element('btnSaveAll').listeners.click();
  const save = page.calls.find(call => Array.isArray(call) && call[0] === 'POST' && call[1] === '/settings');
  assert.equal(save[2].appLanguage, 'nl');
  assert.equal(page.location.reloadCount, 1);
});

test('Homey API failures are displayed rather than using the standalone API', async () => {
  const page = createSettingsPage({ failSettings: true });
  page.context.onHomeyReady(page.homey);
  await flush();
  assert.match(page.element('settingsSavedMsg').textContent, /Homey niet bereikbaar/);
  assert.ok(!page.calls.some(call => Array.isArray(call) && call[1].startsWith('/api/')));
});

test('Homey password can be replaced using only the new password field', async () => {
  const page = createSettingsPage();
  page.context.onHomeyReady(page.homey);
  await flush();
  page.element('inputNewPassword').value = 'new-password';
  await page.element('btnPassword').listeners.click();
  const request = page.calls.find(call => Array.isArray(call) && call[1] === '/settings/password');
  assert.equal(request[2].newPassword, 'new-password');
  assert.deepEqual(Object.keys(request[2]), ['newPassword']);
  assert.equal(page.element('passwordMessage').textContent, 'Wachtwoord opgeslagen.');
});

test('Homey settings translate password success and validation without the web translation script', async () => {
  const page = createSettingsPage({ locale: 'en' });
  page.context.onHomeyReady(page.homey);
  await flush();
  page.element('inputNewPassword').value = 'new-password';
  await page.element('btnPassword').listeners.click();
  assert.equal(page.element('passwordMessage').textContent, 'Password saved.');

  const invalid = createSettingsPage({ locale: 'en', passwordError: true });
  invalid.context.onHomeyReady(invalid.homey);
  await flush();
  invalid.element('inputNewPassword').value = 'short';
  await invalid.element('btnPassword').listeners.click();
  assert.equal(invalid.element('passwordMessage').textContent, '❌ The administrator password must contain 6 to 256 characters.');
});

test('standalone settings use the existing web API', async () => {
  const page = createSettingsPage({ standalone: true });
  await flush();
  assert.equal(page.element('selectDefaultQuiz').value, 'two');
  assert.ok(page.calls.some(call => call[1] === '/api/settings'));
  assert.ok(page.calls.some(call => call[1] === '/api/quizzes'));
});

test('Homey API uses app settings and push operations', async () => {
  let saved;
  const app = {
    quizzes: [],
    getAppSettings: () => ({ serverConfig: { defaultQuizId: 'two' } }),
    _saveServerConfig: body => { saved = body; return body; },
    sendTestPush: async body => ({ success: true, result: body }),
    pushManager: { regenerateVapidKeys: () => 'new-public-key' }
  };
  const homey = { app };
  assert.equal((await api.getAdminData({ homey })).settings.serverConfig.defaultQuizId, 'two');
  await api.saveSettings({ homey, body: { defaultQuizId: 'one' } });
  assert.equal(saved.defaultQuizId, 'one');
  assert.equal((await api.testPush({ homey, body: { message: 'test' } })).result.message, 'test');
  assert.equal((await api.regenerateVapid({ homey })).publicKey, 'new-public-key');
});

test('configured default quiz survives loading server settings', t => {
  const app = new PartyQuizApp();
  app.userdataDir = createTempUserdata(t);
  const stored = { serverConfig: { defaultQuizId: 'two' } };
  app.homey = { settings: {
    get: key => stored[key],
    set: (key, value) => { stored[key] = value; }
  } };
  app.log = () => {};
  const config = app._loadServerConfig();
  assert.equal(config.defaultQuizId, 'two');
  assert.equal(stored.serverConfig.defaultQuizId, 'two');
});

test('app language override persists, takes precedence, and rejects unsupported values', t => {
  const app = new PartyQuizApp();
  app.userdataDir = createTempUserdata(t);
  const stored = { serverConfig: { appLanguage: 'nl' } };
  app.homey = {
    settings: {
      get: key => stored[key],
      set: (key, value) => { stored[key] = value; }
    },
    i18n: { getLanguage: () => 'en-US' }
  };
  app.log = () => {};
  app.serverConfig = app._loadServerConfig();
  assert.equal(app._getAppLanguage(), 'nl');

  app._saveServerConfig({ appLanguage: 'fr-FR' });
  assert.equal(app.serverConfig.appLanguage, 'fr');
  assert.equal(stored.serverConfig.appLanguage, 'fr');
  assert.equal(JSON.parse(fs.readFileSync(
    path.join(app.userdataDir, 'server-config.json'),
    'utf8'
  )).appLanguage, 'fr');

  app._saveServerConfig({ appLanguage: '' });
  assert.equal(app._getAppLanguage(), 'en');
  assert.throws(() => app._saveServerConfig({ appLanguage: 'es' }), /app-taal/);
  assert.equal(app.serverConfig.appLanguage, '');
});

test('platform runtime PORT cannot replace or reuse the persisted webserver port', t => {
  const userdataDir = createTempUserdata(t);
  fs.writeFileSync(
    path.join(userdataDir, 'server-config.json'),
    JSON.stringify({ serverPort: 4860, publicBaseUrl: '' }),
    'utf8'
  );
  const previousPort = process.env.PORT;
  const previousExplicitPort = process.env.PARTY_QUIZ_PORT;
  process.env.PORT = '4860';
  delete process.env.PARTY_QUIZ_PORT;
  try {
    const values = {};
    const app = new PartyQuizApp();
    app.userdataDir = userdataDir;
    app.homey = { settings: {
      get: key => values[key],
      set: (key, value) => { values[key] = value; }
    } };
    app.log = () => {};

    app.serverConfig = app._loadServerConfig();

    assert.equal(app.serverConfig.serverPort, 3456);
    assert.equal(app.getRuntimeServerPort(), 3456);
    assert.equal(values.serverConfig.serverPort, 3456);
    assert.equal(JSON.parse(fs.readFileSync(
      path.join(userdataDir, 'server-config.json'),
      'utf8'
    )).serverPort, 3456);
  } finally {
    if (previousPort === undefined) delete process.env.PORT;
    else process.env.PORT = previousPort;
    if (previousExplicitPort === undefined) delete process.env.PARTY_QUIZ_PORT;
    else process.env.PARTY_QUIZ_PORT = previousExplicitPort;
  }
});

test('explicit PARTY_QUIZ_PORT changes runtime only without being persisted', t => {
  const app = new PartyQuizApp();
  app.userdataDir = createTempUserdata(t);
  const values = { serverConfig: { serverPort: 3456 } };
  app.homey = { settings: {
    get: key => values[key],
    set: (key, value) => { values[key] = value; }
  } };
  app.log = () => {};
  const previousExplicitPort = process.env.PARTY_QUIZ_PORT;
  process.env.PARTY_QUIZ_PORT = '4567';
  try {
    app.serverConfig = app._loadServerConfig();
    app.pushManager = {
      getPublicKey: () => 'public',
      subscriptions: new Map()
    };
    assert.equal(app.serverConfig.serverPort, 3456);
    assert.equal(app.getRuntimeServerPort(), 4567);
    const settings = app.getAppSettings();
    assert.equal(settings.runtimeServerPort, 4567);
    assert.equal(values.serverConfig.serverPort, 3456);
  } finally {
    if (previousExplicitPort === undefined) delete process.env.PARTY_QUIZ_PORT;
    else process.env.PARTY_QUIZ_PORT = previousExplicitPort;
  }
});

test('Homey quiz settings are authoritative over userdata, including an empty list', t => {
  for (const settingsQuizzes of [
    [{ id: 'settings-new', title: 'Nieuwe quiz', questions: [] }],
    []
  ]) {
    const userdataDir = createTempUserdata(t);
    const filePath = path.join(userdataDir, 'quizzes.json');
    const fileQuizzes = [{ id: 'file-old', title: 'Oude quiz', questions: [] }];
    fs.writeFileSync(filePath, JSON.stringify(fileQuizzes), 'utf8');
    const values = { quizzes: settingsQuizzes };
    const app = new PartyQuizApp();
    app.userdataDir = userdataDir;
    app.quizzesFilePath = filePath;
    app.homey = { settings: {
      get: key => values[key],
      set: (key, value) => { values[key] = value; }
    } };
    app.log = () => {};

    const loaded = app._loadQuizzes();
    assert.deepEqual(loaded, settingsQuizzes);
    assert.deepEqual(values.quizzes, settingsQuizzes);
    assert.deepEqual(JSON.parse(fs.readFileSync(filePath, 'utf8')), settingsQuizzes);
  }
});

test('configured public HTTPS origin is trusted through a rewritten proxy host', () => {
  const app = new PartyQuizApp();
  app.serverConfig = { publicBaseUrl: 'https://quiz.example' };

  assert.equal(app._sameOrigin({
    protocol: 'http',
    headers: { origin: 'https://quiz.example', host: '127.0.0.1:3456' }
  }), true);
  assert.equal(app._sameOrigin({
    protocol: 'http',
    headers: { origin: 'https://attacker.example', host: '127.0.0.1:3456' }
  }), false);
});

test('server settings survive a Homey settings reset after an app update', t => {
  const userdataDir = createTempUserdata(t);
  const createApp = settings => {
    const app = new PartyQuizApp();
    app.userdataDir = userdataDir;
    app.quizzes = [{ id: 'quiz', title: 'Quiz' }];
    app.homey = { settings: {
        get: key => settings[key],
        set: (key, value) => { settings[key] = value; }
    } };
    app.log = () => {};
    app.serverConfig = app._loadServerConfig();
    return app;
  };

  const app = createApp({
    serverConfig: {
      publicBaseUrl: 'https://quiz.example',
      serverPort: 4567,
      soundEnabled: false,
      vapidSubject: 'mailto:partyquiz@homey.local',
      defaultQuizId: 'quiz'
    },
    vapidSubject: 'mailto:contact@example.com'
  });
  assert.equal(app.serverConfig.vapidSubject, 'mailto:contact@example.com');
  app._saveServerConfig({
    publicBaseUrl: 'https://quiz.example/',
    serverPort: 4567,
    soundEnabled: false,
    vapidSubject: 'mailto:contact@example.com',
    defaultQuizId: 'quiz'
  });

  const updatedApp = createApp({});
  assert.equal(updatedApp.serverConfig.publicBaseUrl, 'https://quiz.example');
  assert.equal(updatedApp.serverConfig.serverPort, 4567);
  assert.equal(updatedApp.serverConfig.soundEnabled, false);
  assert.equal(updatedApp.serverConfig.vapidSubject, 'mailto:contact@example.com');
  assert.equal(updatedApp.serverConfig.defaultQuizId, 'quiz');
  assert.equal(updatedApp.homey.settings.get('vapidSubject'), 'mailto:contact@example.com');
  assert.deepEqual(
    JSON.parse(fs.readFileSync(path.join(userdataDir, 'server-config.json'), 'utf8')),
    updatedApp.serverConfig
  );
});

test('password, VAPID keys, subscriptions and VAPID contact survive an app restart', () => {
  const values = {};
  const settings = {
    get: key => values[key],
    set: (key, value) => { values[key] = value; }
  };
  const firstSecurity = new AdminSecurity(settings);
  firstSecurity.setPassword('persistent-password');
  settings.set('vapidSubject', 'mailto:updates@example.com');
  const subscription = {
    endpoint: 'https://fcm.googleapis.com/fcm/send/persistent',
    keys: { auth: 'auth', p256dh: 'p256dh' }
  };
  const firstPush = new PushManager({ homey: { settings }, log: () => {} });
  firstPush.init();
  assert.equal(firstPush.saveSubscription('player', subscription), true);
  const storedKeys = structuredClone(values.vapidKeys);
  const storedHash = structuredClone(values.adminPasswordHash);

  const updatedSecurity = new AdminSecurity(settings);
  const updatedPush = new PushManager({ homey: { settings }, log: () => {} });
  updatedPush.init();

  assert.equal(updatedSecurity.verify('persistent-password'), true);
  assert.deepEqual(values.adminPasswordHash, storedHash);
  assert.deepEqual(values.vapidKeys, storedKeys);
  assert.equal(updatedPush.getPublicKey(), storedKeys.publicKey);
  assert.equal(updatedPush.vapidSubject, 'mailto:updates@example.com');
  assert.deepEqual(updatedPush.subscriptions.get('player'), subscription);
});

test('persisted player sessions restore push identity without storing the raw secret', () => {
  const values = {};
  const settings = {
    get: key => values[key],
    set: (key, value) => { values[key] = value; }
  };
  const app = new PartyQuizApp();
  app.homey = { settings };
  app.playerSecrets = new Map();
  app.playerSessions = {};
  app._savePlayerSession('player', 'opaque-player-secret');

  assert.equal(JSON.stringify(values.playerSessions).includes('opaque-player-secret'), false);
  assert.equal(values.playerSessions.player.secretHash.length, 64);

  const restartedApp = new PartyQuizApp();
  restartedApp.homey = { settings };
  restartedApp.playerSecrets = new Map();
  restartedApp.playerSessions = restartedApp._loadPlayerSessions();
  assert.equal(restartedApp._isValidPlayerSecret('player', 'opaque-player-secret'), true);
  assert.equal(restartedApp._isValidPlayerSecret('player', 'wrong-secret'), false);
});

test('invalid settings cannot replace persisted values and valid VAPID contact updates live', t => {
  const app = new PartyQuizApp();
  app.userdataDir = createTempUserdata(t);
  const values = {};
  app.homey = { settings: {
    get: key => values[key],
    set: (key, value) => { values[key] = value; }
  } };
  app.log = () => {};
  app.serverConfig = {
    publicBaseUrl: 'https://quiz.example',
    serverPort: 3456,
    soundEnabled: true,
    vapidSubject: 'mailto:old@example.com',
    defaultQuizId: 'quiz'
  };
  app.quizzes = [{ id: 'quiz', title: 'Quiz' }];
  let liveSubject = app.serverConfig.vapidSubject;
  app.pushManager = {
    vapidSubject: liveSubject,
    setVapidSubject(subject) {
      if (!PushManager.isValidVapidSubject(subject)) throw new Error('invalid subject');
      liveSubject = subject;
      this.vapidSubject = subject;
    }
  };

  app._saveServerConfig({ vapidSubject: 'mailto:new@example.com' });
  assert.equal(app.serverConfig.vapidSubject, 'mailto:new@example.com');
  assert.equal(liveSubject, 'mailto:new@example.com');
  assert.equal(values.vapidSubject, 'mailto:new@example.com');
  const persisted = fs.readFileSync(path.join(app.userdataDir, 'server-config.json'), 'utf8');

  assert.throws(
    () => app._saveServerConfig({ vapidSubject: '' }),
    /VAPID-subject/
  );
  assert.throws(
    () => app._saveServerConfig({ publicBaseUrl: 'http://insecure.example' }),
    /https/i
  );
  assert.throws(
    () => app._saveServerConfig({ adminBaseUrl: 'http://192.168.178.67:3456/admin' }),
    /zonder pad/i
  );
  assert.equal(app.serverConfig.vapidSubject, 'mailto:new@example.com');
  assert.equal(values.vapidSubject, 'mailto:new@example.com');
  assert.equal(fs.readFileSync(path.join(app.userdataDir, 'server-config.json'), 'utf8'), persisted);
});

test('standalone initial password does not replace persisted password across updates', t => {
  const userdataDir = createTempUserdata(t);
  const original = {
    adminPasswordHash: { salt: 'preserved-salt', hash: 'a'.repeat(128) },
    serverConfig: { publicBaseUrl: 'https://quiz.example' }
  };
  const settingsPath = path.join(userdataDir, 'homey-settings.json');
  fs.writeFileSync(settingsPath, JSON.stringify(original), 'utf8');
  const source = fs.readFileSync(path.join(__dirname, '..', 'standalone-runner.js'), 'utf8');
  const sandbox = {
    __dirname: path.join(__dirname, '..'),
    console: { log() {}, error() {} },
    process: {
      pid: process.pid,
      env: {
        PARTY_QUIZ_ADMIN_PASSWORD: 'initial-environment-password',
        PARTY_QUIZ_USERDATA_DIR: userdataDir
      },
      exit() {}
    }
  };
  sandbox.global = sandbox;
  sandbox.require = id => {
    if (id === './app') {
      return class PartyQuizApp {
        async onInit() {}
      };
    }
    return require(id);
  };

  vm.runInNewContext(source, sandbox);
  assert.deepEqual(JSON.parse(fs.readFileSync(settingsPath, 'utf8')), original);
});

test('host applies and persists the saved sound setting', async () => {
  const elements = new Map();
  const requests = [];
  const element = id => {
    if (!elements.has(id)) {
      elements.set(id, {
        style: {}, hidden: false, textContent: '', innerHTML: '', href: '',
        dataset: {}, value: '', classList: {
          toggle() {}, add() {}, remove() {}
        },
        listeners: {},
        addEventListener(name, listener) { this.listeners[name] = listener; }
      });
    }
    return elements.get(id);
  };
  const socket = {
    connected: true,
    handlers: {},
    emitted: [],
    on(name, handler) { this.handlers[name] = handler; },
    timeout() { return this; },
    emit(event, payload, callback) { this.emitted.push({ event, payload, callback }); }
  };
  const context = {
    io: () => socket,
    console: { error() {}, log() {} },
    alert() {},
    fetch: async (url, options = {}) => {
      requests.push([url, options]);
      if (url === '/api/state') {
        return {
          ok: true,
          async json() {
            return {
              phase: 'lobby', quizzes: [], quizId: null, playUrl: 'https://quiz.example/play',
              leaderboard: [], stateRevision: 5, serverConfig: { soundEnabled: false }
            };
          }
        };
      }
      if (url.startsWith('/api/qr')) {
        return { ok: true, async json() { return { playUrl: 'https://quiz.example/play', qrDataUrl: 'data:image/png;base64,test' }; } };
      }
      return { ok: true, async json() { return {}; } };
    },
    setTimeout,
    clearTimeout,
    document: {
      body: { classList: { toggle() {} } },
      getElementById: element,
      querySelectorAll: () => []
    }
  };
  context.window = context;
  context.window.addEventListener = () => {};
  const source = fs.readFileSync(path.join(__dirname, '..', 'public', 'host', 'host.js'), 'utf8');
  vm.runInNewContext(source, context);
  await flush();
  await flush();

  assert.equal(element('btnToggleSound').textContent, '🔇 Geluid Uit');
  await element('btnToggleSound').listeners.click({ currentTarget: element('btnToggleSound') });
  await flush();
  const save = requests.find(([url, options]) =>
    url === '/api/settings' && options.method === 'POST'
  );
  assert.ok(save);
  assert.equal(JSON.parse(save[1].body).soundEnabled, true);

  element('btnNextQuestion').listeners.click();
  element('btnNextQuestion').listeners.click();
  assert.equal(socket.emitted.length, 1);
  socket.emitted[0].callback(null, { success: true, state: {
    phase: 'question', stateRevision: 6, serverConfig: { soundEnabled: true },
    leaderboard: [], quizzes: [], quizId: null, playUrl: 'https://quiz.example/play',
    question: { id: 'q', question: 'Vraag?', options: ['A', 'B', 'C', 'D'] }
  } });
  element('btnNextQuestion').listeners.click();
  assert.equal(socket.emitted.length, 2);
});

test('deleting the last quiz clears the active quiz and timers', t => {
  const app = new PartyQuizApp();
  app.userdataDir = createTempUserdata(t);
  app.quizzesFilePath = path.join(app.userdataDir, 'quizzes.json');
  const values = {};
  app.homey = { settings: {
    get: key => values[key],
    set: (key, value) => { values[key] = value; }
  } };
  app.log = () => {};
  app.quizzes = [{ id: 'only', title: 'Enige quiz', questions: [
    { id: 'q', question: 'Vraag?', options: ['A', 'B', 'C', 'D'], correctIndex: 0, timeLimit: 20 }
  ] }];
  app.serverConfig = { defaultQuizId: 'only' };
  app.quizEngine = new QuizEngine({});
  app.quizEngine.selectQuizForLobby(app.quizzes[0]);
  app.quizEngine.nextStep();
  app._saveServerConfig = () => {};

  assert.equal(app._deleteQuiz('only'), true);
  assert.deepEqual(app.quizzes, []);
  assert.equal(app.quizEngine.activeQuiz, null);
  assert.equal(app.quizEngine.phase, 'lobby');
  assert.equal(app.quizEngine.tickInterval, null);
  assert.equal(app.quizEngine.allAnsweredTimeout, null);
});

test('configured default quiz is selected when the app starts', async () => {
  const app = new PartyQuizApp();
  const values = {};
  app.homey = { settings: { get: key => values[key], set: (key, value) => { values[key] = value; } } };
  app.log = () => {};
  app._resolveUserdataDir = () => '.';
  app._loadQuizzes = () => [
    { id: 'one', title: 'Eerste quiz', questions: [] },
    { id: 'two', title: 'Tweede quiz', questions: [] }
  ];
  app._loadServerConfig = () => ({ defaultQuizId: 'two' });
  app._registerFlowCards = () => {};
  app._startWebServer = async () => {};
  await app.onInit();
  assert.equal(app.quizEngine.activeQuiz.id, 'two');
});

test('English sample quiz is the fallback unless a default is configured', () => {
  const app = new PartyQuizApp();
  app.quizzes = [
    { id: 'quiz_homey_smarthome', title: 'Nederlandse quiz' },
    { id: 'quiz_homey_smarthome_en', language: 'en', title: 'English quiz' },
    { id: 'custom', title: 'Custom quiz' }
  ];
  app.serverConfig = { defaultQuizId: '' };
  assert.equal(app._getInitialQuiz().id, 'quiz_homey_smarthome_en');

  app.serverConfig.defaultQuizId = 'custom';
  assert.equal(app._getInitialQuiz().id, 'custom');
});

test('Dutch sample quizzes are removed from persisted quizzes while English and custom quizzes remain', t => {
  for (const storageType of ['userdata', 'homey-settings']) {
    const userdataDir = createTempUserdata(t);
    const filePath = path.join(userdataDir, 'quizzes.json');
    const sourceQuizzes = [
      { id: 'quiz_homey_smarthome', title: 'Nederlandse Homey Quiz' },
      { id: 'quiz_homey_smarthome_en', language: 'en', title: 'Smart Home Party Quiz' },
      { id: 'quiz_nl_pubquiz', title: 'Nederlandse Pubquiz' },
      { id: 'quiz_en_pubquiz', language: 'en', title: 'English Pub Quiz' },
      { id: 'my_custom_quiz', title: 'Eigen quiz' }
    ];
    const values = {};
    if (storageType === 'userdata') {
      fs.writeFileSync(filePath, JSON.stringify(sourceQuizzes), 'utf8');
    } else {
      values.quizzes = sourceQuizzes;
    }

    const app = new PartyQuizApp();
    app.userdataDir = userdataDir;
    app.quizzesFilePath = filePath;
    app.homey = { settings: {
      get: key => values[key],
      set: (key, value) => { values[key] = value; }
    } };
    app.log = () => {};

    const quizzes = app._loadQuizzes();
    assert.deepEqual(quizzes.map(quiz => quiz.id), [
      'quiz_homey_smarthome_en', 'quiz_en_pubquiz', 'my_custom_quiz'
    ]);
    assert.deepEqual(values.quizzes, quizzes);
    assert.deepEqual(JSON.parse(fs.readFileSync(filePath, 'utf8')), quizzes);
  }
});

test('saving the default selects it in the lobby without interrupting an active quiz', t => {
  const app = new PartyQuizApp();
  app.userdataDir = createTempUserdata(t);
  const values = {};
  app.homey = { settings: { set: (key, value) => { values[key] = value; } } };
  app.serverConfig = { defaultQuizId: 'one' };
  app.quizzes = [{ id: 'one', title: 'Eerste', questions: [] }, { id: 'two', title: 'Tweede', questions: [] }];
  const selected = [];
  app.quizEngine = {
    phase: 'lobby',
    activeQuiz: app.quizzes[0],
    selectQuizForLobby(quiz) { selected.push(quiz.id); this.activeQuiz = quiz; }
  };
  app._saveServerConfig({ defaultQuizId: 'two' });
  assert.deepEqual(selected, ['two']);
  assert.equal(values.serverConfig.defaultQuizId, 'two');
  app._saveServerConfig({ defaultQuizId: 'two' });
  assert.deepEqual(selected, ['two']);
  app.quizEngine.phase = 'question';
  app._saveServerConfig({ defaultQuizId: 'one' });
  assert.deepEqual(selected, ['two']);
  assert.equal(values.serverConfig.defaultQuizId, 'one');
  assert.throws(() => app._saveServerConfig({ defaultQuizId: 'missing' }), /niet gevonden/);
  assert.equal(values.serverConfig.defaultQuizId, 'one');
});

test('navigation is only shown for an admin session and marks the current page', async () => {
  const source = fs.readFileSync(path.join(__dirname, '..', 'public', 'admin-navigation.js'), 'utf8');
  async function render(authenticated, logoutFails = false) {
    const body = [];
    const redirects = [];
    const document = {
      head: { appendChild() {} },
      body: { prepend: node => body.push(node) },
      createElement: () => ({
        children: [], attributes: {},
        setAttribute(name, value) { this.attributes[name] = value; },
        addEventListener(name, fn) { this[name] = fn; },
        appendChild(node) { this.children.push(node); }
      })
    };
    vm.runInNewContext(source, {
      document, location: { pathname: '/settings/index.html', replace: url => redirects.push(url) },
      fetch: async url => url === '/api/logout'
        ? { ok: !logoutFails, status: 500 }
        : { ok: true, json: async () => ({ authenticated }) },
      console: { error() {} }
    });
    await flush();
    return { body, redirects };
  }
  assert.equal((await render(false)).body.length, 0);
  const { body, redirects } = await render(true);
  const [nav] = body;
  assert.deepEqual(nav.children.slice(0, 5).map(link => link.href),
    ['/', '/play', '/host', '/admin', '/settings']);
  assert.equal(nav.children.find(link => link.href === '/settings').attributes['aria-current'], 'page');
  assert.equal(nav.children[5].textContent, 'Afmelden');
  await nav.children[5].click();
  assert.deepEqual(redirects, ['/']);
  const failed = await render(true, true);
  await failed.body[0].children[5].click();
  assert.equal(failed.body[0].children[6].hidden, false);
  assert.match(failed.body[0].children[6].textContent, /mislukt/);
  assert.deepEqual(failed.redirects, []);
});
