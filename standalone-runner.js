'use strict';

const fs = require('fs');
const path = require('path');

function resolveUserdataDir() {
  const candidates = [
    process.env.PARTY_QUIZ_USERDATA_DIR,
    '/userdata',
    path.join(__dirname, 'userdata')
  ].filter(Boolean);

  for (const dir of candidates) {
    try {
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.accessSync(dir, fs.constants.W_OK);
      return dir;
    } catch (err) {
      if (dir === process.env.PARTY_QUIZ_USERDATA_DIR) {
        throw new Error(`Geconfigureerde userdata-map is niet schrijfbaar: ${dir}`);
      }
    }
  }

  throw new Error('Geen schrijfbare userdata-map gevonden.');
}

const userdataDir = resolveUserdataDir();
const settingsFile = path.join(userdataDir, 'homey-settings.json');
let memorySettings = {};
try {
  if (fs.existsSync(settingsFile)) {
    const parsed = JSON.parse(fs.readFileSync(settingsFile, 'utf8'));
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error('Instellingenbestand moet een JSON-object bevatten.');
    }
    memorySettings = parsed;
  }
} catch (err) {
  throw new Error(`Instellingenbestand kon niet worden geladen: ${err.message}`);
}

function saveSettingsToDisk() {
  const tempPath = `${settingsFile}.${process.pid}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(memorySettings, null, 2), { encoding: 'utf8', mode: 0o600 });
  fs.renameSync(tempPath, settingsFile);
}

class MockFlowCard {
  constructor(id, type) {
    this.id = id;
    this.type = type;
    this.runListener = null;
    this.autocompleteListeners = {};
  }
  async trigger(tokens = {}, state = {}) {
    return { id: this.id, tokens, state };
  }
  registerRunListener(fn) {
    this.runListener = fn;
    return this;
  }
  registerArgumentAutocompleteListener(name, fn) {
    this.autocompleteListeners[name] = fn;
    return this;
  }
}

const homeyRuntime = {
  settings: {
    get(key) {
      return memorySettings[key];
    },
    set(key, val) {
      memorySettings[key] = val;
      saveSettingsToDisk();
    },
    unset(key) {
      delete memorySettings[key];
      saveSettingsToDisk();
    },
    getKeys() {
      return Object.keys(memorySettings);
    }
  },
  flow: {
    _triggers: {},
    _conditions: {},
    _actions: {},
    getTriggerCard(id) {
      if (!this._triggers[id]) this._triggers[id] = new MockFlowCard(id, 'trigger');
      return this._triggers[id];
    },
    getConditionCard(id) {
      if (!this._conditions[id]) this._conditions[id] = new MockFlowCard(id, 'condition');
      return this._conditions[id];
    },
    getActionCard(id) {
      if (!this._actions[id]) this._actions[id] = new MockFlowCard(id, 'action');
      return this._actions[id];
    }
  }
};

global.__HOMEY_SHIM__ = {
  App: class HomeyAppBase {
    constructor() {
      this.homey = homeyRuntime;
      this.homey.app = this;
    }
    log(...args) {
      console.log('[Homey.App]', ...args);
    }
    error(...args) {
      console.error('[Homey.App ERROR]', ...args);
    }
  }
};

const PartyQuizApp = require('./app');
const appInstance = new PartyQuizApp();
appInstance.onInit().catch(err => {
  console.error('Fatal init error:', err);
  process.exit(1);
});
