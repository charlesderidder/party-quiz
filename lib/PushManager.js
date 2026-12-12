'use strict';

const webPush = require('web-push');

class PushManager {
  /**
   * @param {object} options
   * @param {object} options.homey - Homey instance
   * @param {function} options.log - Logger function
   * @param {function} options.onRealtimePush - Optional socket fallback broadcaster
   */
  constructor({ homey, log, onRealtimePush }) {
    this.homey = homey;
    this.log = log || console.log;
    this.onRealtimePush = onRealtimePush || (() => {});
    this.subscriptions = new Map(); // playerId -> PushSubscription object
    this.vapidKeys = null;
    this.vapidSubject = 'mailto:partyquiz@homey.local';
  }

  /**
   * Initializes VAPID keys from Homey.settings or generates a fresh pair on first start
   */
  init() {
    let storedKeys = this.homey.settings.get('vapidKeys');
    if (!storedKeys || !storedKeys.publicKey || !storedKeys.privateKey) {
      this.log('[PushManager] Geen VAPID-keys gevonden. Nieuwe VAPID-keys genereren...');
      storedKeys = webPush.generateVAPIDKeys();
      this.homey.settings.set('vapidKeys', storedKeys);
      this.log('[PushManager] Nieuwe VAPID-keys opgeslagen in Homey.settings.');
    } else {
      this.log('[PushManager] Bestaande VAPID-keys geladen uit Homey.settings.');
    }

    this.vapidKeys = storedKeys;

    const customSubject = this.homey.settings.get('vapidSubject');
    if (PushManager.isValidVapidSubject(customSubject)) this.vapidSubject = customSubject;

    this._applyVapidDetails();

    // Load persisted subscriptions if available
    const savedSubs = this.homey.settings.get('pushSubscriptions') || {};
    for (const [playerId, sub] of Object.entries(savedSubs)) {
      if (PushManager.isAllowedSubscription(sub)) {
        this.subscriptions.set(playerId, sub);
      } else {
        this.log(`[PushManager] Ongeldig opgeslagen push-abonnement voor ${playerId} genegeerd.`);
      }
    }
  }

  getPublicKey() {
    return this.vapidKeys ? this.vapidKeys.publicKey : null;
  }

  static isValidVapidSubject(subject) {
    if (typeof subject !== 'string' || subject !== subject.trim()) return false;
    if (subject.startsWith('mailto:')) {
      return /^mailto:[^@\s]+@[^@\s]+\.[^@\s]+$/.test(subject);
    }
    try {
      const url = new URL(subject);
      return url.protocol === 'https:' && Boolean(url.hostname) &&
        !url.username && !url.password;
    } catch (err) {
      return false;
    }
  }

  setVapidSubject(subject) {
    if (!PushManager.isValidVapidSubject(subject)) {
      throw new Error('VAPID-subject moet een geldig mailto:- of HTTPS-adres zijn.');
    }
    this.vapidSubject = subject;
    this._applyVapidDetails();
  }

  _applyVapidDetails() {
    if (!this.vapidKeys) return;
    webPush.setVapidDetails(
      this.vapidSubject,
      this.vapidKeys.publicKey,
      this.vapidKeys.privateKey
    );
  }

  static isAllowedSubscription(subscription) {
    let endpoint;
    try {
      endpoint = new URL(subscription && subscription.endpoint);
    } catch (err) {
      return false;
    }
    const host = endpoint.hostname.toLowerCase();
    if (endpoint.protocol !== 'https:' || endpoint.port || endpoint.username || endpoint.password) return false;
    if (!host || host === 'localhost' || host.endsWith('.local') || host.endsWith('.invalid') || host.includes(' ')) return false;
    const keys = subscription.keys;
    if (!keys || typeof keys !== 'object' ||
        typeof keys.auth !== 'string' || !keys.auth ||
        typeof keys.p256dh !== 'string' || !keys.p256dh) return false;
    return host.includes('.') &&
      (host === 'fcm.googleapis.com' || host === 'updates.push.services.mozilla.com' ||
       host === 'push.services.mozilla.com' || host === 'android.googleapis.com' ||
       host.endsWith('.push.apple.com') || host === 'notify.windows.com' ||
       host.endsWith('.notify.windows.com') || host.endsWith('.notify.microsoft.com') ||
       !/^(\d+\.){3}\d+$/.test(host));
  }

  regenerateVapidKeys() {
    this.vapidKeys = webPush.generateVAPIDKeys();
    this.homey.settings.set('vapidKeys', this.vapidKeys);
    this.subscriptions.clear();
    this.homey.settings.set('pushSubscriptions', {});
    this._applyVapidDetails();
    this.log('[PushManager] VAPID-keys opnieuw gegenereerd.');
    return this.vapidKeys.publicKey;
  }

  saveSubscription(playerId, subscription) {
    if (!playerId || !PushManager.isAllowedSubscription(subscription)) return false;
    this.subscriptions.set(playerId, subscription);
    this._persistSubscriptions();
    this.log(`[PushManager] Web Push abonnement geregistreerd voor speler ${playerId}`);
    return true;
  }

  removeSubscription(playerId) {
    this.removeSubscriptions([playerId]);
  }

  removeSubscriptions(playerIds) {
    const idsToRemove = new Set(playerIds);
    let changed = false;
    for (const playerId of idsToRemove) {
      if (this.subscriptions.has(playerId)) {
        changed = true;
        break;
      }
    }
    if (changed) {
      this._persistSubscriptions(idsToRemove);
      for (const playerId of idsToRemove) this.subscriptions.delete(playerId);
    }
  }

  _persistSubscriptions(excludedPlayerIds = null) {
    const obj = {};
    for (const [id, sub] of this.subscriptions.entries()) {
      if (excludedPlayerIds && excludedPlayerIds.has(id)) continue;
      obj[id] = sub;
    }
    this.homey.settings.set('pushSubscriptions', obj);
  }

  /**
   * Sends a Web Push notification to a specific player
   */
  async sendToPlayer(playerId, payloadObj, { realtime = true } = {}) {
    // Also emit over Socket.io so players on non-HTTPS LAN still get an in-app push banner
    if (realtime) this.onRealtimePush(playerId, payloadObj);

    const sub = this.subscriptions.get(playerId);
    if (!sub) return { sent: false, reason: 'no_subscription' };

    const payload = JSON.stringify({
      title: payloadObj.title || 'Party Quiz',
      body: payloadObj.body || '',
      icon: payloadObj.icon || '/assets/icon.svg',
      badge: '/assets/icon.svg',
      tag: payloadObj.tag || 'homey-quiz-update',
      data: {
        url: payloadObj.url || '/play',
        ...payloadObj.data
      }
    });

    try {
      await webPush.sendNotification(sub, payload, { TTL: 60 });
      return { sent: true };
    } catch (err) {
      this.log(`[PushManager] Fout bij versturen Web Push naar ${playerId}: ${err.message}`);
      if (err.statusCode === 404 || err.statusCode === 410) {
        this.removeSubscription(playerId);
      }
      return { sent: false, reason: err.message };
    }
  }

  /**
   * Broadcasts a Web Push notification to all subscribed players
   */
  async sendToAll(payloadObj, activePlayerIds = null) {
    // Broadcast realtime fallback to everyone if no specific list
    if (!activePlayerIds) {
      this.onRealtimePush('ALL', payloadObj);
    }

    const notifications = [];
    for (const playerId of activePlayerIds || this.subscriptions.keys()) {
      notifications.push(this.sendToPlayer(playerId, payloadObj));
    }

    const results = await Promise.allSettled(notifications);
    let sentCount = 0;
    for (const result of results) {
      if (result.status === 'fulfilled' && result.value.sent) sentCount++;
    }
    return { total: notifications.length, sent: sentCount };
  }

  /**
   * Sends personalized round summary Web Push notifications after each question
   */
  async sendRoundResultsToPlayers(playersList, questionNumber, totalQuestions) {
    const top3 = playersList.slice(0, 3);
    const medals = ['🥇', '🥈', '🥉'];
    const top3Text = top3
      .map((p, idx) => `${medals[idx]} ${p.name} (${p.score})`)
      .join(' • ');

    const promises = playersList.map(player => {
      let statusHeader = '⏰ Geen antwoord';
      if (player.lastAnswerIndex !== null && player.lastAnswerIndex !== undefined) {
        statusHeader = player.lastAnswerCorrect
          ? `✅ Goed! (+${player.lastPointsEarned} pt)`
          : '❌ Helaas, fout antwoord (0 pt)';
      }

      const rankDeltaText =
        player.rankDelta > 0
          ? `🔼 +${player.rankDelta}`
          : player.rankDelta < 0
          ? `🔽 ${player.rankDelta}`
          : '➖';

      const title = `Vraag ${questionNumber}/${totalQuestions}: ${statusHeader}`;
      const body = `Jij staat op plek #${player.position} (${rankDeltaText}) met ${player.score} pt.\nTop 3: ${top3Text}`;

      return this.sendToPlayer(player.id, {
        title,
        body,
        tag: `quiz-round-${questionNumber}`,
        data: {
          questionNumber,
          correct: player.lastAnswerCorrect,
          pointsEarned: player.lastPointsEarned,
          score: player.score,
          position: player.position,
          top3: top3.map(t => ({ name: t.name, score: t.score, position: t.position }))
        }
      });
    });

    await Promise.allSettled(promises);
  }
}

module.exports = PushManager;
