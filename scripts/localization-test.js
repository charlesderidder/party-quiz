'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const PartyQuizApp = require('../app');
const FileImporter = require('../lib/FileImporter');
const i18nSource = fs.readFileSync(path.join(__dirname, '..', 'public', 'i18n.js'), 'utf8');

async function loadTranslations(language) {
  const document = {
    body: { nodeType: 1, hasAttribute: () => false, querySelectorAll: () => [] },
    head: { nodeType: 1, hasAttribute: () => false, querySelectorAll: () => [] },
    documentElement: {},
    createTreeWalker: () => ({ nextNode: () => null }),
    querySelectorAll: () => []
  };
  const context = {
    document,
    navigator: { language },
    Node: { ELEMENT_NODE: 1, TEXT_NODE: 3 },
    NodeFilter: { SHOW_TEXT: 4 },
    MutationObserver: class {
      observe() {}
    },
    Event: class {},
    dispatchEvent() {},
    fetch: async () => ({
      ok: true,
      json: async () => ({ language: language.slice(0, 2).toLowerCase() })
    })
  };
  context.window = context;
  vm.runInNewContext(i18nSource, context);
  await new Promise(resolve => setImmediate(resolve));
  return context.PartyQuizI18n;
}

test('settings and server messages are translated in all supported UI languages', async () => {
  const expected = {
    nl: ['Nieuw beheerderswachtwoord', 'Nieuw beheerderswachtwoord'],
    en: ['Nieuw beheerderswachtwoord', 'New administrator password'],
    de: ['Nieuw beheerderswachtwoord', 'Neues Administratorkennwort'],
    fr: ['Nieuw beheerderswachtwoord', 'Nouveau mot de passe administrateur']
  };
  for (const [locale, [source, translated]] of Object.entries(expected)) {
    const i18n = await loadTranslations(`${locale}-${locale.toUpperCase()}`);
    assert.equal(i18n.language, locale);
    assert.equal(i18n.t(source), translated);
  }

  const settingsTitles = {
    nl: '🔒 Beheerderswachtwoord',
    en: '🔒 Administrator password',
    de: '🔒 Administratorkennwort',
    fr: '🔒 Mot de passe administrateur'
  };
  for (const [locale, translated] of Object.entries(settingsTitles)) {
    const i18n = await loadTranslations(`${locale}-${locale.toUpperCase()}`);
    assert.equal(i18n.t('🔒 Beheerderswachtwoord'), translated);
  }
  const languageLabels = {
    nl: ['🌐 App-taal', 'Automatisch (Homey / browser)', ['Nederlands', 'Engels', 'Duits', 'Frans']],
    en: ['🌐 App language', 'Automatic (Homey / browser)', ['Dutch', 'English', 'German', 'French']],
    de: ['🌐 App-Sprache', 'Automatisch (Homey / Browser)', ['Niederländisch', 'Englisch', 'Deutsch', 'Französisch']],
    fr: ['🌐 Langue de l’application', 'Automatique (Homey / navigateur)', ['Néerlandais', 'Anglais', 'Allemand', 'Français']]
  };
  for (const [locale, [title, automatic, languageNames]] of Object.entries(languageLabels)) {
    const i18n = await loadTranslations(`${locale}-${locale.toUpperCase()}`);
    assert.equal(i18n.t('🌐 App-taal'), title);
    assert.equal(i18n.t('Automatisch (Homey / browser)'), automatic);
    for (const [index, source] of ['Nederlands', 'Engels', 'Duits', 'Frans'].entries()) {
      assert.equal(i18n.t(source), languageNames[index]);
    }
    for (const [locale, expected] of Object.entries({
      en: '❌ Saving failed: Invalid public HTTPS URL.',
      de: '❌ Speichern fehlgeschlagen: Ungültige öffentliche HTTPS-URL.',
      fr: '❌ Échec de l’enregistrement : URL HTTPS publique non valide.'
    })) {
      const i18n = await loadTranslations(`${locale}-${locale.toUpperCase()}`);
      assert.equal(i18n.t('❌ Opslaan mislukt: Ongeldige publieke HTTPS-URL.'), expected);
    }
  }

  const german = await loadTranslations('de-DE');
  assert.equal(
    german.t('Het beheerderswachtwoord moet 6 tot 256 tekens bevatten.'),
    'Das Administratorkennwort muss 6 bis 256 Zeichen lang sein.'
  );
  assert.equal(
    german.t('Te veel pogingen. Probeer het over 3 minuten opnieuw.'),
    'Zu viele Versuche. Bitte versuche es in 3 Minuten erneut.'
  );
  const reverseProxyHint = '). Draai je Homey Self-Hosted Server achter een reverse proxy met Let\'s Encrypt-certificaat (Nginx Proxy Manager, Caddy, Synology Application Portal, Traefik)? Vul dan hieronder de publieke HTTPS-URL in. De QR-code op';
  assert.equal(
    german.t(reverseProxyHint),
    '). Homey Self-Hosted Server läuft hinter einem Reverse Proxy mit Let’s-Encrypt-Zertifikat (Nginx Proxy Manager, Caddy, Synology Application Portal, Traefik)? Gib unten die öffentliche HTTPS-URL ein. Der QR-Code unter'
  );
  const french = await loadTranslations('fr-FR');
  assert.equal(
    french.t('Het beheerderswachtwoord moet 6 tot 256 tekens bevatten.'),
    'Le mot de passe administrateur doit contenir entre 6 et 256 caractères.'
  );
  assert.equal(
    french.t('Er is nog geen beheerderswachtwoord ingesteld. Stel het eerste wachtwoord in via de app-instellingen.'),
    'Aucun mot de passe administrateur n’a été défini. Définissez le premier mot de passe dans les paramètres de l’application.'
  );
  assert.equal(
    french.t(reverseProxyHint),
    '). Homey Self-Hosted Server fonctionne derrière un proxy inverse avec un certificat Let’s Encrypt (Nginx Proxy Manager, Caddy, Synology Application Portal, Traefik) ? Saisissez ci-dessous l’URL HTTPS publique. Le code QR sur'
  );
});

test('Homey settings translation keys exist in every supported locale', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'settings', 'index.html'), 'utf8');
  const keys = [...html.matchAll(/data-i18n="settings\.([^"]+)"/g)].map(match => match[1]);
  assert.ok(keys.length > 30);
  const dutch = require('../locales/nl.json').settings;
  for (const locale of ['nl', 'en', 'de', 'fr']) {
    const settings = require(`../locales/${locale}.json`).settings;
    assert.deepEqual(Object.keys(settings).sort(), Object.keys(dutch).sort());
    for (const key of keys) {
      assert.equal(typeof settings[key], 'string', `${locale}: settings.${key}`);
      assert.ok(settings[key].trim(), `${locale}: settings.${key}`);
    }
  }
  assert.equal(require('../locales/en.json').settings.newPassword, 'New administrator password');
});

test('Homey language detection supports Dutch, English, German, and French locales', () => {
  const app = new PartyQuizApp();
  app.serverConfig = { appLanguage: '' };
  for (const [locale, expected] of [
    ['nl-NL', 'nl'],
    ['en-GB', 'en'],
    ['de-DE', 'de'],
    ['fr-CA', 'fr'],
    ['es-ES', null]
  ]) {
    app.homey = { i18n: { getLanguage: () => locale } };
    assert.equal(app._getAppLanguage(), expected);
  }
  app.serverConfig.appLanguage = 'nl';
  app.homey = { i18n: { getLanguage: () => 'en-US' } };
  assert.equal(app._getAppLanguage(), 'nl');
  app.serverConfig.appLanguage = '';
  app.homey = {};
  assert.equal(app._getAppLanguage(), null);
});

test('locale and sample endpoints honor Homey and browser language preferences', async t => {
  let homeyLanguage = null;
  const app = new PartyQuizApp();
  app.homey = { i18n: { getLanguage: () => homeyLanguage } };
  app.serverConfig = { appLanguage: '' };
  app.log = () => {};
  await app._startWebServer({ host: '127.0.0.1', port: 0 });
  t.after(() => app.io.close());
  const baseUrl = `http://127.0.0.1:${app.httpServer.address().port}`;

  homeyLanguage = 'fr-FR';
  let response = await fetch(`${baseUrl}/api/i18n?language=de-DE`);
  assert.deepEqual(await response.json(), { language: 'fr' });

  homeyLanguage = null;
  response = await fetch(`${baseUrl}/api/i18n?language=de-DE`);
  assert.deepEqual(await response.json(), { language: 'de' });
  response = await fetch(`${baseUrl}/api/i18n`, { headers: { 'Accept-Language': 'fr-CH,fr;q=0.9' } });
  assert.deepEqual(await response.json(), { language: 'fr' });

  app.serverConfig.appLanguage = 'nl';
  homeyLanguage = 'en-US';
  response = await fetch(`${baseUrl}/api/i18n?language=fr-FR`);
  assert.deepEqual(await response.json(), { language: 'nl' });
  response = await fetch(`${baseUrl}/api/samples/json`, { headers: { 'Accept-Language': 'de-DE' } });
  assert.match(response.headers.get('content-disposition'), /party-quiz-sample-nl\.json/);
  assert.equal((await response.json()).title, 'Voorbeeldquiz');

  app.serverConfig.appLanguage = '';
  homeyLanguage = null;
  response = await fetch(`${baseUrl}/api/samples/json`, { headers: { 'Accept-Language': 'de-DE' } });
  assert.match(response.headers.get('content-disposition'), /party-quiz-sample-de\.json/);
  assert.equal((await response.json()).title, 'Party-Quiz-Beispiel');
  response = await fetch(`${baseUrl}/api/samples/json?lang=fr-FR`);
  assert.match(response.headers.get('content-disposition'), /party-quiz-sample-fr\.json/);
  assert.equal((await response.json()).title, 'Exemple de Party Quiz');
});

test('sample quizzes are available in all supported languages', () => {
  const titles = {
    nl: 'Voorbeeldquiz',
    en: 'Party Quiz Sample',
    de: 'Party-Quiz-Beispiel',
    fr: 'Exemple de Party Quiz'
  };
  for (const [locale, title] of Object.entries(titles)) {
    const sample = JSON.parse(FileImporter.generateSampleJson(locale));
    assert.equal(sample.title, title);
    assert.equal(sample.questions.length, 1);
    assert.equal(sample.questions[0].options[sample.questions[0].correctIndex], 'Amsterdam');
  }
});
