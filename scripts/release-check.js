'use strict';

const fs = require('node:fs');
const path = require('node:path');

const rootDir = path.resolve(__dirname, '..');
const failures = [];

function check(condition, message) {
  if (!condition) failures.push(message);
}

function readJson(relativePath) {
  try {
    return JSON.parse(fs.readFileSync(path.join(rootDir, relativePath), 'utf8'));
  } catch (err) {
    failures.push(`${relativePath}: ${err.message}`);
    return null;
  }
}

function readText(relativePath) {
  try {
    return fs.readFileSync(path.join(rootDir, relativePath), 'utf8');
  } catch (err) {
    failures.push(`${relativePath}: ${err.message}`);
    return '';
  }
}

function isShortSingleSentence(value) {
  if (typeof value !== 'string' || value.trim().length === 0 || value.length > 120) return false;
  const endings = value.match(/[.!?](?=\s|$)/g) || [];
  return endings.length === 1;
}

function checkFlowTranslations(value, location) {
  if (!value || typeof value !== 'object') return;
  if (typeof value.nl === 'string' && typeof value.en === 'string') {
    for (const locale of ['de', 'fr']) {
      check(
        typeof value[locale] === 'string' && value[locale].trim().length > 0,
        `${location}: ${locale} translation is required.`
      );
      if (typeof value[locale] === 'string') {
        check(
          !/\p{L}\?\p{L}/u.test(value[locale]) && !value[locale].includes('\uFFFD'),
          `${location}: ${locale} translation contains corrupted characters.`
        );
      }
    }
  }
  for (const [key, child] of Object.entries(value)) {
    checkFlowTranslations(child, `${location}.${key}`);
  }
}

const manifest = readJson('app.json');
const composedManifest = readJson('.homeycompose/app.json');
const packageJson = readJson('package.json');
const packageLock = readJson('package-lock.json');
const sampleQuizzes = readJson('userdata/quizzes.json');
const homeyChangelog = readJson('.homeychangelog.json');

if (manifest && composedManifest && packageJson && packageLock) {
  check(
    manifest.version === composedManifest.version &&
      manifest.version === packageJson.version &&
      manifest.version === packageLock.packages?.['']?.version,
    'app.json, .homeycompose/app.json, package.json, and package-lock.json versions must match.'
  );
}

if (manifest && homeyChangelog) {
  const releaseNotes = homeyChangelog[manifest.version];
  check(
    releaseNotes && ['nl', 'en', 'de', 'fr'].every(
      locale => typeof releaseNotes[locale] === 'string' && releaseNotes[locale].trim().length > 0
    ),
    `.homeychangelog.json must include non-empty nl, en, de, and fr release notes for ${manifest.version}.`
  );
}

if (manifest) {
  check(
    typeof manifest.id === 'string' &&
      /^[a-z0-9-]+(?:\.[a-z0-9-]+){2,}$/.test(manifest.id),
    'app.json: id must be a lowercase, reverse-domain app ID.'
  );
  check(
    typeof manifest.id === 'string' && !/(athom|homey)/i.test(manifest.id),
    'app.json: id must not contain Athom or Homey.'
  );
  check(
    packageJson && packageJson.name === manifest.id,
    'package.json: name must match the Homey app ID.'
  );

  for (const locale of ['nl', 'en', 'de', 'fr']) {
    check(
      typeof manifest.name?.[locale] === 'string' && manifest.name[locale].trim().length > 0,
      `app.json: name.${locale} is required.`
    );
    check(
      isShortSingleSentence(manifest.description?.[locale]),
      `app.json: description.${locale} must be one short sentence (maximum 120 characters).`
    );
  }
  checkFlowTranslations(manifest.description, 'app.json.description');
  checkFlowTranslations(manifest.flow, 'app.json.flow');

  const authorEmail = manifest.author?.email;
  const supportUrls = [
    manifest.bugs?.url,
    manifest.community?.url,
    manifest.source
  ].filter(value => typeof value === 'string' && value.trim().length > 0);
  check(
    (typeof authorEmail === 'string' && authorEmail.includes('@')) || supportUrls.length > 0,
    'app.json: provide a support email, support/community URL, or source URL.'
  );
  for (const url of supportUrls) {
    check(/^https:\/\//i.test(url), `app.json: support URL must use HTTPS: ${url}`);
  }
  if (authorEmail) {
    check(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(authorEmail), 'app.json: author.email is invalid.');
  }

  const manifestKeys = [
    'id', 'version', 'compatibility', 'sdk', 'platforms', 'name', 'description',
    'category', 'brandColor', 'permissions', 'images', 'author', 'bugs',
    'homeyCommunityTopicId', 'source'
  ];
  for (const key of manifestKeys) {
    check(
      composedManifest && JSON.stringify(manifest[key]) === JSON.stringify(composedManifest[key]),
      `app.json: ${key} differs from .homeycompose/app.json; rebuild the manifest.`
    );
  }

  const imageDimensions = {
    small: [250, 175],
    large: [500, 350],
    xlarge: [1000, 700]
  };
  for (const [size, [expectedWidth, expectedHeight]] of Object.entries(imageDimensions)) {
    const imageRef = manifest.images && manifest.images[size];
    check(typeof imageRef === 'string', `app.json: images.${size} is required.`);
    if (typeof imageRef !== 'string') continue;

    const imagePath = path.resolve(rootDir, imageRef.replace(/^[/\\]+/, ''));
    const relativePath = path.relative(rootDir, imagePath);
    check(
      relativePath && !relativePath.startsWith('..') && !path.isAbsolute(relativePath),
      `app.json: images.${size} must reference an asset inside the repository.`
    );
    if (!relativePath || relativePath.startsWith('..') || path.isAbsolute(relativePath)) continue;

    try {
      const image = fs.readFileSync(imagePath);
      const hasPngSignature = image.length >= 24 &&
        image.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
      check(hasPngSignature, `${imageRef} must be a valid PNG.`);
      if (hasPngSignature) {
        check(
          image.readUInt32BE(16) === expectedWidth && image.readUInt32BE(20) === expectedHeight,
          `${imageRef} must be ${expectedWidth}x${expectedHeight}px.`
        );
      }
    } catch (err) {
      failures.push(`${imageRef}: ${err.message}`);
    }
  }
}

const icon = readText('assets/icon.svg');
check(/<svg\b/i.test(icon) && /\bviewBox=/i.test(icon), 'assets/icon.svg must be a valid SVG with a viewBox.');
check(/\bstroke=/i.test(icon), 'assets/icon.svg must use line-based strokes.');
check(/\bfill="none"/i.test(icon), 'assets/icon.svg must not be a solid filled icon.');
check(!/<image\b/i.test(icon), 'assets/icon.svg must not embed a raster image.');
check(!/<rect\b[^>]*\bfill=(?!"none")[^>]*>/i.test(icon), 'assets/icon.svg must not contain a filled background.');

if (Array.isArray(sampleQuizzes)) {
  check(sampleQuizzes.length > 0, 'userdata/quizzes.json must include an English sample quiz.');
  for (const [quizIndex, quiz] of sampleQuizzes.entries()) {
    if (!quiz || typeof quiz !== 'object' || Array.isArray(quiz)) {
      check(false, `Quiz ${quizIndex + 1} must be an object.`);
      continue;
    }
    check(quiz.language === 'en', `Quiz "${quiz.id}" must declare language "en".`);
    check(
      typeof quiz.title === 'string' && quiz.title.trim().length > 0 &&
        !/(athom|homey)/i.test(quiz.title),
      `Quiz "${quiz.id}" must have a title that does not contain Athom or Homey.`
    );
    check(
      typeof quiz.description === 'string' && quiz.description.trim().length > 0,
      `Quiz "${quiz.id}" must have a description.`
    );
    check(
      Array.isArray(quiz.questions) && quiz.questions.length > 0,
      `Quiz "${quiz.id}" must contain at least one question.`
    );
    const questions = Array.isArray(quiz.questions) ? quiz.questions : [];
    for (const [index, question] of questions.entries()) {
      if (!question || typeof question !== 'object' || Array.isArray(question)) {
        check(false, `Quiz "${quiz.id}", question ${index + 1} must be an object.`);
        continue;
      }
      check(
        typeof question.question === 'string' && question.question.trim().length > 0,
        `Quiz "${quiz.id}", question ${index + 1} must contain question text.`
      );
      check(
        Array.isArray(question.options) && question.options.length === 4 &&
          question.options.every(option => typeof option === 'string' && option.trim().length > 0),
        `Quiz "${quiz.id}", question ${index + 1} must contain four answer options.`
      );
      check(
        Number.isInteger(question.correctIndex) && question.correctIndex >= 0 && question.correctIndex <= 3,
        `Quiz "${quiz.id}", question ${index + 1} has an invalid correctIndex.`
      );
    }
  }
} else if (sampleQuizzes) {
  check(false, 'userdata/quizzes.json must contain an array of sample quizzes.');
}

const translations = readText('public/i18n.js');
const requiredTranslations = [
  ["'Welkom bij Party Quiz!': 'Welcome to Party Quiz!'", 'welcome page'],
  ["'Beheerder aanmelden': 'Administrator sign in'", 'administrator sign-in page'],
  ["'Doe mee aan de quiz': 'Join the quiz'", 'player join page'],
  ["'Nieuw beheerderswachtwoord': 'New administrator password'", 'administrator password settings'],
  ["'New administrator password': 'Neues Administratorkennwort'", 'German administrator password settings'],
  ["'New administrator password': 'Nouveau mot de passe administrateur'", 'French administrator password settings']
];
for (const [translation, label] of requiredTranslations) {
  check(translations.includes(translation), `public/i18n.js is missing the English ${label} translation.`);
}

const localizedPages = [
  'public/index.html',
  'public/login.html',
  'public/admin/index.html',
  'public/host/index.html',
  'public/play/index.html'
];
for (const page of localizedPages) {
  check(
    /<script\b[^>]*src=["']\/i18n\.js["']/i.test(readText(page)),
    `${page} must load the shared English translation script.`
  );
}
const settingsHtml = readText('settings/index.html');
const settingsKeys = [...settingsHtml.matchAll(/data-i18n="settings\.([^"]+)"/g)].map(match => match[1]);
check(settingsKeys.length > 0, 'settings/index.html must use Homey translation keys.');
for (const locale of ['nl', 'en', 'de', 'fr']) {
  const localeData = readJson(`locales/${locale}.json`);
  for (const key of settingsKeys) {
    check(
      typeof localeData?.settings?.[key] === 'string' && localeData.settings[key].trim().length > 0,
      `locales/${locale}.json: settings.${key} is required.`
    );
  }
}
check(
  /localizedTranslations\s*=\s*\{\s*de:\s*\{/s.test(translations) &&
    /fr:\s*\{/.test(translations),
  'public/i18n.js must provide German and French translations.'
);

if (packageJson && packageJson.dependencies?.xlsx) {
  check(
    !String(packageJson.dependencies.xlsx).includes('0.18.5'),
    'package.json must not use the vulnerable xlsx 0.18.5 release.'
  );
}
if (packageLock && packageLock.packages) {
  for (const [packagePath, dependency] of Object.entries(packageLock.packages)) {
    if (/node_modules\/xlsx$/i.test(packagePath)) {
      check(
        dependency.version !== '0.18.5',
        'package-lock.json must not contain the vulnerable xlsx 0.18.5 release.'
      );
    }
  }
  const multer = packageLock.packages['node_modules/multer'];
  check(
    packageJson && /^\^?2\./.test(packageJson.dependencies?.multer || '') &&
      multer && /^2\./.test(multer.version),
    'Multer must be installed from the maintained 2.x release line.'
  );
}

if (failures.length > 0) {
  console.error('Homey release preflight failed:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log('Homey release preflight passed.');
}
