/**
 * Moon Phases Pro v2.0 - Security Suite & Hardening Engine
 * Production-grade security architecture:
 * - Cryptographic Token & Nonce Generation (Web Crypto API)
 * - Input Sanitization & XSS Defense
 * - Rate Limiting & Brute-Force Protection
 * - Session Idle Inactivity Monitor & Lockout (IdleDetector)
 * - IndexedDB Security Audit Logger & Export
 * - Security Control Panel UI
 */

(function () {
  'use strict';

  const SECURITY_VERSION = '2.0.0-PRO';
  const DB_NAME = 'moon-security-audit-db';
  const DB_VERSION = 1;
  const STORE_NAME = 'audit_logs';

  // --- 1. CRYPTOGRAPHIC TOKEN & NONCE ENGINE ---
  const CryptoEngine = {
    generateNonce(length = 32) {
      const array = new Uint8Array(length);
      window.crypto.getRandomValues(array);
      return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
    },

    async hashData(message) {
      const msgUint8 = new TextEncoder().encode(message);
      const hashBuffer = await window.crypto.subtle.digest('SHA-256', msgUint8);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    }
  };

  // --- 2. INPUT SANITIZATION & XSS DEFENSE ---
  const Sanitizer = {
    sanitizeText(str) {
      if (typeof str !== 'string') return '';
      return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#x27;')
        .replace(/\//g, '&#x2F;');
    },

    sanitizeCoordinates(lat, lon) {
      const parsedLat = parseFloat(lat);
      const parsedLon = parseFloat(lon);
      if (isNaN(parsedLat) || parsedLat < -90 || parsedLat > 90) return null;
      if (isNaN(parsedLon) || parsedLon < -180 || parsedLon > 180) return null;
      return { lat: parsedLat, lon: parsedLon };
    }
  };

  // --- 3. RATE LIMITING ENGINE ---
  class RateLimiter {
    constructor(maxAttempts = 5, windowMs = 60000) {
      this.maxAttempts = maxAttempts;
      this.windowMs = windowMs;
      this.attempts = new Map();
    }

    check(key) {
      const now = Date.now();
      const record = this.attempts.get(key) || { count: 0, resetTime: now + this.windowMs };

      if (now > record.resetTime) {
        record.count = 1;
        record.resetTime = now + this.windowMs;
      } else {
        record.count += 1;
      }

      this.attempts.set(key, record);

      if (record.count > this.maxAttempts) {
        const remainingTime = Math.ceil((record.resetTime - now) / 1000);
        SecurityAuditLogger.log('RATE_LIMIT_EXCEEDED', `Rate limit exceeded for action [${key}]. Locked for ${remainingTime}s.`, 'WARN');
        return { allowed: false, remainingTime };
      }

      return { allowed: true, remainingTime: 0 };
    }
  }

  // --- 4. INDEXEDDB SECURITY AUDIT LOGGER ---
  const SecurityAuditLogger = {
    db: null,

    async init() {
      return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);
        request.onupgradeneeded = (event) => {
          const db = event.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            const store = db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
            store.createIndex('timestamp', 'timestamp', { unique: false });
            store.createIndex('severity', 'severity', { unique: false });
          }
        };

        request.onsuccess = (event) => {
          this.db = event.target.result;
          this.log('SYSTEM_INIT', 'Moon Phases Pro Security Suite initialized with production headers and crypto engine.', 'INFO');
          resolve();
        };

        request.onerror = (event) => {
          console.warn('Security Audit Logger DB initialization warning:', event.target.error);
          resolve();
        };
      });
    },

    async log(action, details, severity = 'INFO') {
      const safeAction = typeof action === 'string' ? action.slice(0, 120) : '';
      const safeDetails = typeof details === 'string' ? details.slice(0, 500) : '';
      const entry = {
        timestamp: new Date().toISOString(),
        action: safeAction,
        details: safeDetails,
        severity: ['INFO', 'WARN', 'DANGER'].includes(severity) ? severity : 'INFO',
        userAgent: navigator.userAgent.substring(0, 120),
        sessionNonce: window.__SECURITY_SESSION_NONCE__ || 'UNINITIALIZED'
      };

      if (!this.db) {
        console.log(`[SECURITY AUDIT - ${entry.severity}] ${entry.action}: ${entry.details}`);
        return;
      }

      try {
        const tx = this.db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        store.add(entry);
      } catch (err) {
        console.warn('Failed to record security audit log:', err);
      }
    },

    async getLogs(limit = 50) {
      if (!this.db) return [];
      return new Promise((resolve) => {
        try {
          const tx = this.db.transaction(STORE_NAME, 'readonly');
          const store = tx.objectStore(STORE_NAME);
          const request = store.openCursor(null, 'prev');
          const logs = [];

          request.onsuccess = (event) => {
            const cursor = event.target.result;
            if (cursor && logs.length < limit) {
              logs.push(cursor.value);
              cursor.continue();
            } else {
              resolve(logs);
            }
          };
          request.onerror = () => resolve([]);
        } catch {
          resolve([]);
        }
      });
    },

    async exportLogsJSON() {
      const logs = await this.getLogs(500);
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(logs, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `security-audit-report-${Date.now()}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    }
  };

  // --- 5. SESSION IDLE DETECTOR (IdleDetector) ---
  const IDLE_STORAGE_LAST_ACTIVITY_KEY = 'mpp_security_last_activity';
  const IDLE_STORAGE_LOCKED_KEY = 'mpp_security_locked';

  class IdleDetector {
    constructor(idleMinutes = 15, warningSeconds = 60, options = {}) {
      this.idleMinutes = Math.max(1, Number(idleMinutes) || 15);
      this.idleMs = this.idleMinutes * 60 * 1000;
      const requestedWarningMs = Math.max(5, Number(warningSeconds) || 60) * 1000;
      this.warningMs = Math.min(requestedWarningMs, Math.max(5000, this.idleMs - 5000));
      this.warningSeconds = Math.round(this.warningMs / 1000);
      this.throttleMs = typeof options.throttleMs === 'number' ? options.throttleMs : 1000;

      this.timer = null;
      this.warningInterval = null;
      this.remainingSeconds = this.warningSeconds;
      this.isLocked = false;
      this.isWarningVisible = false;
      this.lastActivityAt = Date.now();
      this.lastPersistedAt = 0;
      this._lastScreenX = null;
      this._lastScreenY = null;
      this._previousFocusEl = null;
      this._boundListeners = [];

      this._restoreSharedState();
      this.initListeners();
      this.evaluateState({ fromWake: false });
    }

    _readStorage(key) {
      try {
        return window.localStorage ? window.localStorage.getItem(key) : null;
      } catch {
        return null;
      }
    }

    _writeStorage(key, value) {
      try {
        if (window.localStorage) window.localStorage.setItem(key, String(value));
      } catch {
        // Storage unavailable (private mode / strict quota) — continue in-memory
      }
    }

    _restoreSharedState() {
      const storedActivity = Number(this._readStorage(IDLE_STORAGE_LAST_ACTIVITY_KEY));
      const storedLocked = this._readStorage(IDLE_STORAGE_LOCKED_KEY) === 'true';
      const now = Date.now();

      // Sync recent activity across tabs; treat an expired previous visit (not locked) as a fresh session
      if (Number.isFinite(storedActivity) && storedActivity > 0 && storedActivity <= now && (now - storedActivity) < this.idleMs) {
        this.lastActivityAt = storedActivity;
      } else {
        this.lastActivityAt = now;
        this._writeStorage(IDLE_STORAGE_LAST_ACTIVITY_KEY, now);
      }
      this.lastPersistedAt = this.lastActivityAt;
      this.isLocked = storedLocked;
    }

    _addListener(target, type, handler, opts) {
      target.addEventListener(type, handler, opts);
      this._boundListeners.push({ target, type, handler, opts });
    }

    _isRealPointerMove(e) {
      if (!e || typeof e.screenX !== 'number' || typeof e.screenY !== 'number') return true;
      if (this._lastScreenX === null || this._lastScreenY === null) {
        this._lastScreenX = e.screenX;
        this._lastScreenY = e.screenY;
        return false; // Ignore initial coordinate snapshot without real travel
      }
      const moved = Math.abs(e.screenX - this._lastScreenX) >= 4 || Math.abs(e.screenY - this._lastScreenY) >= 4;
      if (moved) {
        this._lastScreenX = e.screenX;
        this._lastScreenY = e.screenY;
      }
      return moved;
    }

    initListeners() {
      // Passive/active activity events reset the idle clock ONLY before the warning opens
      const passiveEvents = ['pointermove', 'mousemove', 'wheel', 'scroll', 'touchmove'];
      passiveEvents.forEach(evt => {
        this._addListener(window, evt, (e) => {
          if (evt === 'pointermove' || evt === 'mousemove') {
            if (!this._isRealPointerMove(e)) return;
          }
          // Do NOT silently dismiss an active security warning via jitter or stray scroll
          if (this.isLocked || this.isWarningVisible) return;
          this.handleUserActivity({ explicit: false });
        }, { passive: true });
      });

      const activeEvents = ['pointerdown', 'touchstart', 'keydown'];
      activeEvents.forEach(evt => {
        const listenerOpts = evt === 'keydown' ? { passive: false } : { passive: true };
        this._addListener(window, evt, (e) => {
          if (this.isLocked) {
            if (evt === 'keydown' && e && e.key === 'Tab') {
              this._trapDialogFocus('session-locked-modal', e);
            }
            return;
          }
          if (this.isWarningVisible) {
            // Keep warning open until explicit confirmation (button click or Escape)
            if (evt === 'keydown' && e) {
              if (e.key === 'Tab') {
                this._trapDialogFocus('idle-warning-modal', e);
              } else if (e.key === 'Escape') {
                e.preventDefault();
                this.handleUserActivity({ explicit: true });
              }
            }
            return;
          }
          this.handleUserActivity({ explicit: false });
        }, listenerOpts);
      });

      // Re-evaluate wall-clock elapsed time immediately on wake, tab refocus, or bfcache restore
      const wakeHandler = () => this.evaluateState({ fromWake: true });
      this._addListener(document, 'visibilitychange', () => {
        if (!document.hidden) wakeHandler();
      });
      this._addListener(window, 'focus', wakeHandler);
      this._addListener(window, 'pageshow', wakeHandler);

      // Cross-tab synchronization so activity/lock state stays consistent across open tabs
      this._addListener(window, 'storage', (e) => {
        if (!e) return;
        if (e.key === IDLE_STORAGE_LOCKED_KEY) {
          if (e.newValue === 'true' && !this.isLocked) {
            this.lockSession({ broadcast: false, reason: 'Session locked from another active tab.' });
          } else if (e.newValue === 'false' && this.isLocked) {
            this.unlockSession({ broadcast: false });
          }
        } else if (e.key === IDLE_STORAGE_LAST_ACTIVITY_KEY) {
          const syncedAt = Number(e.newValue);
          if (Number.isFinite(syncedAt) && syncedAt > this.lastActivityAt) {
            this.lastActivityAt = syncedAt;
            if (!this.isLocked) {
              if (this.isWarningVisible) this.hideWarning({ restoreFocus: true });
              this.evaluateState({ fromWake: false });
            }
          }
        }
      });
    }

    _trapDialogFocus(modalId, e) {
      const modal = document.getElementById(modalId);
      if (!modal || modal.classList.contains('hidden')) return;
      const focusables = Array.from(modal.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'));
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    handleUserActivity(options = { explicit: true }) {
      if (this.isLocked) return;
      const isExplicit = !options || options.explicit !== false;
      if (this.isWarningVisible && !isExplicit) return;

      const now = Date.now();
      // Always advance wall-clock idle timestamp, but throttle timer/storage churn
      this.lastActivityAt = now;

      if (this.isWarningVisible && isExplicit) {
        this.hideWarning({ restoreFocus: true });
        this._writeStorage(IDLE_STORAGE_LAST_ACTIVITY_KEY, now);
        this.lastPersistedAt = now;
        this.scheduleNextCheck();
        return;
      }

      if (now - this.lastPersistedAt >= this.throttleMs || !this.timer) {
        this.lastPersistedAt = now;
        this._writeStorage(IDLE_STORAGE_LAST_ACTIVITY_KEY, now);
        this.scheduleNextCheck();
      }
    }

    resetTimer() {
      this.lastActivityAt = Date.now();
      this.lastPersistedAt = this.lastActivityAt;
      this._writeStorage(IDLE_STORAGE_LAST_ACTIVITY_KEY, this.lastActivityAt);
      if (this.isWarningVisible) this.hideWarning({ restoreFocus: true });
      this.scheduleNextCheck();
    }

    _clearTimers() {
      if (this.timer) {
        clearTimeout(this.timer);
        this.timer = null;
      }
      if (this.warningInterval) {
        clearInterval(this.warningInterval);
        this.warningInterval = null;
      }
    }

    scheduleNextCheck() {
      if (this.timer) {
        clearTimeout(this.timer);
        this.timer = null;
      }
      if (this.isLocked || this.isWarningVisible) return;

      const elapsed = Date.now() - this.lastActivityAt;
      const timeUntilWarning = Math.max(0, (this.idleMs - this.warningMs) - elapsed);
      this.timer = setTimeout(() => {
        this.timer = null;
        this.evaluateState({ fromWake: false });
      }, timeUntilWarning);
    }

    evaluateState({ fromWake = false } = {}) {
      if (this.isLocked) {
        this._clearTimers();
        const lockModal = document.getElementById('session-locked-modal');
        if (lockModal && lockModal.classList.contains('hidden')) {
          lockModal.classList.remove('hidden');
        }
        return;
      }

      const now = Date.now();
      const elapsed = now - this.lastActivityAt;
      const remainingMs = this.idleMs - elapsed;

      if (remainingMs <= 0) {
        this.lockSession({
          broadcast: true,
          reason: fromWake
            ? `Session locked on wake after ${Math.round(elapsed / 60000)} minutes of inactivity.`
            : `Session locked due to ${this.idleMinutes} minutes of inactivity.`
        });
        return;
      }

      if (remainingMs <= this.warningMs) {
        this.showWarning(remainingMs);
        return;
      }

      if (this.isWarningVisible) {
        this.hideWarning({ restoreFocus: true });
      }
      this.scheduleNextCheck();
    }

    _updateWarningUI(remainingMs) {
      const secs = Math.max(0, Math.ceil(remainingMs / 1000));
      this.remainingSeconds = secs;

      const countdownEl = document.getElementById('idle-countdown-timer');
      if (countdownEl) countdownEl.textContent = String(secs);

      const barEl = document.getElementById('idle-countdown-progress');
      if (barEl) {
        const pct = Math.max(0, Math.min(100, (remainingMs / this.warningMs) * 100));
        barEl.style.width = `${pct.toFixed(1)}%`;
      }
    }

    showWarning(remainingMsOverride) {
      if (this.isLocked) return;
      const modal = document.getElementById('idle-warning-modal');
      const remainingMs = typeof remainingMsOverride === 'number'
        ? remainingMsOverride
        : Math.max(0, this.idleMs - (Date.now() - this.lastActivityAt));

      if (remainingMs <= 0) {
        this.lockSession();
        return;
      }

      if (!modal) {
        // Fallback when DOM modal hasn't mounted yet: keep timer alive to re-check accurately
        if (this.timer) clearTimeout(this.timer);
        this.timer = setTimeout(() => this.evaluateState({ fromWake: false }), Math.min(1000, remainingMs));
        return;
      }

      const openingFresh = !this.isWarningVisible;
      this.isWarningVisible = true;
      this._updateWarningUI(remainingMs);

      if (openingFresh) {
        this._previousFocusEl = document.activeElement;
        modal.classList.remove('hidden');
        SecurityAuditLogger.log(
          'SESSION_IDLE_WARNING',
          `Inactivity warning shown (${Math.ceil(remainingMs / 1000)}s remaining before lock).`,
          'INFO'
        );
        const cancelBtn = document.getElementById('cancel-idle-btn');
        if (cancelBtn) cancelBtn.focus();
      }

      if (this.warningInterval) clearInterval(this.warningInterval);
      // Poll at 250ms against wall-clock Date.now() so countdown never drifts or lags
      this.warningInterval = setInterval(() => {
        if (this.isLocked || !this.isWarningVisible) {
          clearInterval(this.warningInterval);
          this.warningInterval = null;
          return;
        }
        const liveRemainingMs = this.idleMs - (Date.now() - this.lastActivityAt);
        if (liveRemainingMs <= 0) {
          clearInterval(this.warningInterval);
          this.warningInterval = null;
          this.lockSession();
        } else {
          this._updateWarningUI(liveRemainingMs);
        }
      }, 250);
    }

    hideWarning({ restoreFocus = false } = {}) {
      this.isWarningVisible = false;
      const modal = document.getElementById('idle-warning-modal');
      if (modal) modal.classList.add('hidden');
      if (this.warningInterval) {
        clearInterval(this.warningInterval);
        this.warningInterval = null;
      }
      if (restoreFocus && this._previousFocusEl && typeof this._previousFocusEl.focus === 'function') {
        try { this._previousFocusEl.focus(); } catch {}
        this._previousFocusEl = null;
      }
    }

    lockSession({ broadcast = true, reason = null } = {}) {
      if (this.isLocked) return;
      this.isLocked = true;
      this._clearTimers();
      this.hideWarning({ restoreFocus: false });

      if (broadcast) {
        this._writeStorage(IDLE_STORAGE_LOCKED_KEY, 'true');
      }

      SecurityAuditLogger.log(
        'SESSION_IDLE_TIMEOUT',
        reason || `Session locked due to ${this.idleMinutes} minutes of inactivity.`,
        'WARN'
      );

      const lockModal = document.getElementById('session-locked-modal');
      if (lockModal) {
        lockModal.classList.remove('hidden');
        const unlockBtn = document.getElementById('unlock-session-btn');
        if (unlockBtn) unlockBtn.focus();
      }
    }

    unlockSession({ broadcast = true } = {}) {
      this.isLocked = false;
      const lockModal = document.getElementById('session-locked-modal');
      if (lockModal) lockModal.classList.add('hidden');
      if (broadcast) {
        this._writeStorage(IDLE_STORAGE_LOCKED_KEY, 'false');
      }
      SecurityAuditLogger.log('SESSION_UNLOCKED', 'User restored session activity.', 'INFO');
      this.resetTimer();
      if (this._previousFocusEl && typeof this._previousFocusEl.focus === 'function') {
        try { this._previousFocusEl.focus(); } catch {}
        this._previousFocusEl = null;
      }
    }

    getStatus() {
      const remainingMs = Math.max(0, this.idleMs - (Date.now() - this.lastActivityAt));
      return {
        isLocked: this.isLocked,
        isWarningVisible: this.isWarningVisible,
        lastActivityAt: this.lastActivityAt,
        remainingMs,
        remainingSeconds: Math.ceil(remainingMs / 1000)
      };
    }

    destroy() {
      this._clearTimers();
      this._boundListeners.forEach(({ target, type, handler, opts }) => {
        target.removeEventListener(type, handler, opts);
      });
      this._boundListeners = [];
    }
  }

  // --- 6. SECURITY CONTROL PANEL UI ---
  const SecurityControlPanel = {
    init() {
      this.injectStyles();
      this.injectModals();
      this.bindEvents();
    },

    injectStyles() {
      if (document.getElementById('security-suite-styles')) return;
      const styleTag = document.createElement('style');
      styleTag.id = 'security-suite-styles';
      styleTag.textContent = `
        .sec-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.25rem 0.65rem;
          border-radius: 9999px;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.025em;
          backdrop-filter: blur(8px);
        }
        .sec-badge-green { background: rgba(34, 197, 94, 0.15); color: #4ade80; border: 1px solid rgba(34, 197, 94, 0.3); }
        .sec-badge-yellow { background: rgba(234, 179, 8, 0.15); color: #facc15; border: 1px solid rgba(234, 179, 8, 0.3); }
        .sec-badge-red { background: rgba(239, 68, 68, 0.15); color: #f87171; border: 1px solid rgba(239, 68, 68, 0.3); }

        .sec-modal-backdrop {
          position: fixed;
          top: 0; left: 0; width: 100vw; height: 100vh;
          background: rgba(0, 0, 0, 0.82);
          backdrop-filter: blur(12px);
          z-index: 99999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
        }
        .sec-modal-backdrop.hidden, .sec-modal-backdrop[hidden] {
          display: none !important;
        }

        .sec-modal-card {
          background: rgba(24, 24, 27, 0.95);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 1.25rem;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
          width: 100%;
          max-width: 640px;
          max-height: 90vh;
          overflow-y: auto;
          color: #f4f4f5;
        }
      `;
      document.head.appendChild(styleTag);
    },

    injectModals() {
      if (document.getElementById('security-suite-modals')) return;
      const container = document.createElement('div');
      container.id = 'security-suite-modals';
      container.innerHTML = `
        <!-- IDLE WARNING MODAL -->
        <div id="idle-warning-modal" class="sec-modal-backdrop hidden" role="alertdialog" aria-modal="true" aria-labelledby="idle-warning-title" aria-describedby="idle-warning-desc">
          <div class="sec-modal-card p-6 text-center max-w-md">
            <div class="w-16 h-16 rounded-full bg-yellow-500/20 text-yellow-400 mx-auto flex items-center justify-center mb-4 text-2xl border border-yellow-500/30" aria-hidden="true">
              🛡️
            </div>
            <h3 id="idle-warning-title" class="text-xl font-bold mb-2">Security Inactivity Timeout</h3>
            <p id="idle-warning-desc" class="text-gray-300 text-sm mb-4">
              For security compliance, your session will automatically lock in
              <strong id="idle-countdown-timer" class="text-yellow-400 text-lg tabular-nums font-mono">60</strong> seconds due to inactivity.
            </p>
            <div class="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden mb-5" aria-hidden="true">
              <div id="idle-countdown-progress" class="h-full bg-yellow-400 transition-[width] duration-200 ease-linear" style="width: 100%;"></div>
            </div>
            <button type="button" id="cancel-idle-btn" class="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 font-semibold text-white shadow-lg hover:from-blue-500 hover:to-indigo-500 transition">
              I'm Still Here
            </button>
          </div>
        </div>

        <!-- SESSION LOCKED MODAL -->
        <div id="session-locked-modal" class="sec-modal-backdrop hidden" role="alertdialog" aria-modal="true" aria-labelledby="session-locked-title" aria-describedby="session-locked-desc">
          <div class="sec-modal-card p-6 text-center max-w-md">
            <div class="w-16 h-16 rounded-full bg-red-500/20 text-red-400 mx-auto flex items-center justify-center mb-4 text-2xl border border-red-500/30" aria-hidden="true">
              🔒
            </div>
            <h3 id="session-locked-title" class="text-xl font-bold mb-2">Session Secured</h3>
            <p id="session-locked-desc" class="text-gray-300 text-sm mb-5">
              Your session was temporarily locked due to extended idle time. Click below to resume viewing lunar data safely.
            </p>
            <button type="button" id="unlock-session-btn" class="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 font-semibold text-white shadow-lg hover:from-emerald-500 hover:to-teal-500 transition">
              Resume Session
            </button>
          </div>
        </div>

        <!-- SECURITY CONTROL PANEL & AUDIT LOG MODAL -->
        <div id="security-panel-modal" class="sec-modal-backdrop hidden" role="dialog" aria-modal="true" aria-labelledby="security-panel-title">
          <div class="sec-modal-card p-6">
            <div class="flex items-center justify-between border-b border-gray-800 pb-4 mb-4">
              <div class="flex items-center gap-3">
                <span class="text-2xl" aria-hidden="true">🛡️</span>
                <div>
                  <h3 id="security-panel-title" class="text-lg font-bold">Security Suite & Compliance Panel</h3>
                  <p class="text-xs text-gray-400">Moon Phases Pro v${SECURITY_VERSION}</p>
                </div>
              </div>
              <button type="button" id="close-sec-panel-btn" class="text-gray-400 hover:text-white text-xl font-bold p-1" aria-label="Close security panel">&times;</button>
            </div>

            <!-- SECURITY HEALTH STATS -->
            <div class="grid grid-cols-3 gap-3 mb-6 text-center">
              <div class="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800">
                <span class="text-xs text-gray-400 block mb-1">Client Checks</span>
                <span id="sec-health-score" class="text-gray-300 font-extrabold text-lg">-- / 100</span>
              </div>
              <div class="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800">
                <span class="text-xs text-gray-400 block mb-1">Script Integrity</span>
                <span id="sec-sri-badge" class="font-bold text-xs sec-badge sec-badge-yellow">CHECKING</span>
              </div>
              <div class="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800">
                <span class="text-xs text-gray-400 block mb-1">Session Nonce</span>
                <span id="sec-nonce-display" class="text-gray-300 font-mono text-xs truncate block max-w-[100px] mx-auto">...</span>
              </div>
            </div>

            <!-- AUDIT LOG TABLE -->
            <div class="flex items-center justify-between mb-3">
              <h4 class="text-sm font-semibold text-gray-300">Live Security Audit Stream</h4>
              <button id="export-sec-logs-btn" class="text-xs py-1.5 px-3 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-blue-400 font-medium transition flex items-center gap-1 border border-zinc-700">
                📥 Export JSON
              </button>
            </div>

            <div class="bg-zinc-950/80 border border-zinc-800 rounded-xl overflow-hidden mb-4 max-h-60 overflow-y-auto">
              <table class="w-full text-left text-xs text-gray-300">
                <thead class="bg-zinc-900 text-gray-400 font-mono text-[11px] border-b border-zinc-800">
                  <tr>
                    <th class="p-2">Time</th>
                    <th class="p-2">Action</th>
                    <th class="p-2">Details</th>
                    <th class="p-2 text-right">Severity</th>
                  </tr>
                </thead>
                <tbody id="sec-audit-log-rows">
                  <tr><td colspan="4" class="p-4 text-center text-gray-500">Loading audit records...</td></tr>
                </tbody>
              </table>
            </div>

            <div class="text-xs text-gray-500 text-center border-t border-zinc-800 pt-3">
              Press <kbd class="px-1.5 py-0.5 rounded bg-zinc-800 border border-zinc-700 text-gray-300">⌘ / Ctrl + Shift + S</kbd> anywhere to toggle this panel.
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(container);
    },

    bindEvents() {
      const cancelIdleBtn = document.getElementById('cancel-idle-btn');
      if (cancelIdleBtn) {
        cancelIdleBtn.addEventListener('click', () => {
          if (window.__IDLE_DETECTOR__) window.__IDLE_DETECTOR__.handleUserActivity({ explicit: true });
        });
      }

      const unlockBtn = document.getElementById('unlock-session-btn');
      if (unlockBtn) {
        unlockBtn.addEventListener('click', () => {
          if (window.__IDLE_DETECTOR__) window.__IDLE_DETECTOR__.unlockSession();
        });
      }

      const closePanelBtn = document.getElementById('close-sec-panel-btn');
      if (closePanelBtn) {
        closePanelBtn.addEventListener('click', () => this.togglePanel(false));
      }

      const exportBtn = document.getElementById('export-sec-logs-btn');
      if (exportBtn) {
        exportBtn.addEventListener('click', () => SecurityAuditLogger.exportLogsJSON());
      }

      // Keyboard shortcut Cmd/Ctrl + Shift + S
      window.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 's') {
          e.preventDefault();
          this.togglePanel();
        }
      });
    },

    async togglePanel(show) {
      const modal = document.getElementById('security-panel-modal');
      if (!modal) return;

      const isVisible = !modal.classList.contains('hidden');
      const shouldShow = typeof show === 'boolean' ? show : !isVisible;

      if (shouldShow) {
        const nonceDisplay = document.getElementById('sec-nonce-display');
        if (nonceDisplay) {
          nonceDisplay.textContent = (window.__SECURITY_SESSION_NONCE__ || '').substring(0, 10) + '...';
        }
        const report = CodeIntegrityManager.verifyRuntimeIntegrity({ log: false });
        this.updateHealthUI(report);
        await this.renderLogs();
        modal.classList.remove('hidden');
        SecurityAuditLogger.log('SECURITY_PANEL_OPENED', 'Security Suite Control Panel accessed.', 'INFO');
      } else {
        modal.classList.add('hidden');
      }
    },

    updateHealthUI(report) {
      const scoreEl = document.getElementById('sec-health-score');
      const badgeEl = document.getElementById('sec-sri-badge');
      if (!report) return;

      if (scoreEl) {
        scoreEl.textContent = `${report.score} / 100`;
        scoreEl.className = report.score >= 90
          ? 'text-emerald-400 font-extrabold text-lg'
          : report.score >= 70
            ? 'text-yellow-400 font-extrabold text-lg'
            : 'text-red-400 font-extrabold text-lg';
      }

      if (badgeEl) {
        if (report.isTampered) {
          badgeEl.textContent = 'TAMPERED';
          badgeEl.className = 'font-bold text-xs sec-badge sec-badge-red';
          badgeEl.title = report.tamperDetails.join('; ');
        } else if (report.missingSriCount > 0) {
          badgeEl.textContent = `${report.missingSriCount} NO SRI`;
          badgeEl.className = 'font-bold text-xs sec-badge sec-badge-yellow';
          badgeEl.title = report.tamperDetails.join('; ');
        } else {
          badgeEl.textContent = 'VERIFIED';
          badgeEl.className = 'font-bold text-xs sec-badge sec-badge-green';
          badgeEl.title = 'All external scripts carry SRI integrity attributes.';
        }
      }
    },

    async renderLogs() {
      const rowsContainer = document.getElementById('sec-audit-log-rows');
      if (!rowsContainer) return;

      const decodeLegacyEntities = (str) => String(str ?? '')
        .replace(/&#x2F;/gi, '/')
        .replace(/&#x27;/gi, "'")
        .replace(/&quot;/g, '"')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&');

      const logs = await SecurityAuditLogger.getLogs(30);
      rowsContainer.textContent = '';

      if (!logs.length) {
        const emptyRow = document.createElement('tr');
        const emptyCell = document.createElement('td');
        emptyCell.colSpan = 4;
        emptyCell.className = 'p-4 text-center text-gray-500';
        emptyCell.textContent = 'No security audit events logged yet.';
        emptyRow.appendChild(emptyCell);
        rowsContainer.appendChild(emptyRow);
        return;
      }

      const frag = document.createDocumentFragment();
      logs.forEach(log => {
        const tr = document.createElement('tr');
        tr.className = 'border-b border-zinc-900/60 hover:bg-zinc-900/40';

        const tdTime = document.createElement('td');
        tdTime.className = 'p-2 font-mono text-gray-400';
        tdTime.textContent = new Date(log.timestamp).toLocaleTimeString();

        const tdAction = document.createElement('td');
        tdAction.className = 'p-2 font-semibold text-gray-200';
        tdAction.textContent = decodeLegacyEntities(log.action);

        const cleanDetails = decodeLegacyEntities(log.details);
        const tdDetails = document.createElement('td');
        tdDetails.className = 'p-2 text-gray-400 max-w-[220px] truncate';
        tdDetails.title = cleanDetails;
        tdDetails.textContent = cleanDetails;

        const tdSeverity = document.createElement('td');
        tdSeverity.className = 'p-2 text-right';
        const badge = document.createElement('span');
        const sev = ['INFO', 'WARN', 'DANGER'].includes(log.severity) ? log.severity : 'INFO';
        badge.className = `sec-badge ${sev === 'DANGER' ? 'sec-badge-red' : sev === 'WARN' ? 'sec-badge-yellow' : 'sec-badge-green'}`;
        badge.textContent = sev;
        tdSeverity.appendChild(badge);

        tr.append(tdTime, tdAction, tdDetails, tdSeverity);
        frag.appendChild(tr);
      });
      rowsContainer.appendChild(frag);
    }
  };

  // --- 7. CODE INTEGRITY & ANTI-TAMPERING ENGINE ---
  const CodeIntegrityManager = {
    // Known native function signatures to prevent monkey-patching / hook tampering
    nativeSignatures: {
      fetch: window.fetch ? window.fetch.toString() : '',
      getRandomValues: window.crypto && window.crypto.getRandomValues ? window.crypto.getRandomValues.toString() : ''
    },

    verifyRuntimeIntegrity({ log = true } = {}) {
      let isTampered = false;
      let score = 100;
      const tamperDetails = [];

      // 1. Check if native Crypto API was hooked or overridden
      if (window.crypto && window.crypto.getRandomValues) {
        if (!window.crypto.getRandomValues.toString().includes('[native code]')) {
          isTampered = true;
          score -= 50;
          tamperDetails.push('Crypto API (getRandomValues) hooked by external script');
        }
      }

      // 2. Check transport security (allow localhost/127.0.0.1 for local development)
      const host = window.location && window.location.hostname ? window.location.hostname : '';
      const isLocalDev = host === 'localhost' || host === '127.0.0.1';
      if (window.location && window.location.protocol !== 'https:' && !isLocalDev) {
        score -= 15;
        tamperDetails.push('Page is not served over HTTPS');
      }

      // 3. Check Subresource Integrity on external script tags
      const scripts = Array.from(document.querySelectorAll('script[src]'));
      const externalScriptsWithoutSRI = scripts.filter(s => {
        const src = s.getAttribute('src') || '';
        return /^https?:\/\//i.test(src) && !s.hasAttribute('integrity');
      });

      const missingSriCount = externalScriptsWithoutSRI.length;
      if (missingSriCount > 0) {
        score -= Math.min(45, missingSriCount * 15);
        const missingList = externalScriptsWithoutSRI.map(s => s.getAttribute('src')).join(', ');
        tamperDetails.push(`${missingSriCount} external script(s) missing Subresource Integrity (SRI): ${missingList}`);
      }

      score = Math.max(0, Math.min(100, score));

      // 4. Log Integrity Audit Event with accurate severity
      if (log) {
        if (isTampered) {
          SecurityAuditLogger.log('CODE_TAMPERING_DETECTED', tamperDetails.join('; '), 'DANGER');
        } else if (tamperDetails.length > 0) {
          SecurityAuditLogger.log('CODE_INTEGRITY_WARNING', tamperDetails.join('; '), 'WARN');
        } else {
          SecurityAuditLogger.log(
            'CODE_INTEGRITY_VERIFIED',
            `Runtime integrity verified. ${scripts.length} script(s) passed checks.`,
            'INFO'
          );
        }
      }

      return { isTampered, missingSriCount, score, tamperDetails };
    },

    freezeCoreObjects() {
      try {
        if (window.SunCalc) Object.freeze(window.SunCalc);
      } catch (err) {
        console.warn('Object freeze warning:', err);
      }
    }
  };

  // --- INITIALIZATION ---
  async function initSecuritySuite() {
    // Generate Session Nonce
    window.__SECURITY_SESSION_NONCE__ = CryptoEngine.generateNonce(16);

    // Initialize Audit Logger
    await SecurityAuditLogger.init();

    // Verify Code & Runtime Integrity
    const initialIntegrityReport = CodeIntegrityManager.verifyRuntimeIntegrity();
    CodeIntegrityManager.freezeCoreObjects();

    // Initialize Security Control Panel before IdleDetector so modals exist immediately
    // (critical if restoring a locked/expired session from another tab or prior visit)
    SecurityControlPanel.init();
    SecurityControlPanel.updateHealthUI(initialIntegrityReport);

    // Initialize Idle Detector (15 min idle, 60s warning)
    window.__IDLE_DETECTOR__ = new IdleDetector(15, 60);

    // Global Public API (Frozen against shallow & static-helper tampering)
    const publicAPI = {
      version: SECURITY_VERSION,
      CryptoEngine: Object.freeze(CryptoEngine),
      Sanitizer: Object.freeze(Sanitizer),
      RateLimiter: new RateLimiter(5, 60000),
      AuditLogger: SecurityAuditLogger,
      IdleDetector: window.__IDLE_DETECTOR__,
      CodeIntegrity: CodeIntegrityManager,
      openPanel: () => SecurityControlPanel.togglePanel(true)
    };

    window.SecuritySuite = Object.freeze(publicAPI);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSecuritySuite);
  } else {
    initSecuritySuite();
  }
})();
