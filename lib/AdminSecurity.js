'use strict';

const crypto = require('crypto');

class AdminSecurity {
  constructor(settings) {
    this.settings = settings;
    this.sessions = new Map();
    this.attempts = new Map();
  }

  isConfigured() {
    return Boolean(this.settings.get('adminPasswordHash'));
  }

  setPassword(password) {
    if (typeof password !== 'string' || password.length < 6 || password.length > 256) {
      throw new Error('Het beheerderswachtwoord moet 6 tot 256 tekens bevatten.');
    }
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(password, salt, 64).toString('hex');
    this.settings.set('adminPasswordHash', { salt, hash });
    this.sessions.clear();
    this.attempts.clear();
  }

  verify(password) {
    const record = this.settings.get('adminPasswordHash');
    if (!record || typeof password !== 'string' || password.length > 256 ||
        typeof record.salt !== 'string' || !/^[0-9a-f]{128}$/.test(record.hash || '')) {
      return false;
    }
    const expected = Buffer.from(record.hash, 'hex');
    const actual = crypto.scryptSync(password, record.salt, expected.length);
    return crypto.timingSafeEqual(actual, expected);
  }

  authenticateDetails(password, address) {
    const now = Date.now();
    for (const [key, value] of this.attempts) {
      if (value.until <= now) this.attempts.delete(key);
    }
    const attempt = this.attempts.get(address);
    if (!this.isConfigured()) {
      return { ok: false, reason: 'not_configured' };
    }
    if (attempt && attempt.count >= 5) {
      const seconds = Math.max(1, Math.ceil((attempt.until - now) / 1000));
      return { ok: false, reason: 'locked', retryAfterSeconds: seconds };
    }
    if (!this.verify(password)) {
      this.attempts.set(address, { count: attempt ? attempt.count + 1 : 1, until: attempt ? attempt.until : now + 15 * 60 * 1000 });
      return { ok: false, reason: 'invalid' };
    }
    this.attempts.delete(address);
    return { ok: true };
  }

  authenticate(password, address) {
    return this.authenticateDetails(password, address).ok;
  }

  createSession() {
    const now = Date.now();
    for (const [token, expiry] of this.sessions) {
      if (expiry <= now) this.sessions.delete(token);
    }
    const token = crypto.randomBytes(32).toString('hex');
    this.sessions.set(token, now + 8 * 60 * 60 * 1000);
    return token;
  }

  sessionFromRequest(req) {
    const match = /(?:^|;\s*)party_quiz_admin=([a-f0-9]{64})(?:;|$)/.exec(req.headers.cookie || '');
    if (!match) return false;
    const expiry = this.sessions.get(match[1]);
    if (!expiry || expiry <= Date.now()) {
      this.sessions.delete(match[1]);
      return false;
    }
    return true;
  }
}

module.exports = AdminSecurity;
