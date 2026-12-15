/* ==========================================================================
   ui.js — capa de dificultad para testing de UI (window.UI).

   API pública:
     UI.flag(name)                 → ¿está activa la flag? (siempre false en nivel 0)
     UI.loader.show() / hide()     → #loadingOverlay (.is-visible)
     UI.modal.open(id) / close(id) → modales (.is-open), foco atrapado, ESC
     UI.toast(msg, type)           → 'success' | 'error' | 'info'
     UI.delay(ms | [min,max])      → Promise que se resuelve tras la espera
   Helpers usados por las páginas:
     UI.busy, UI.selectLoading, UI.fillSelect, UI.retryable,
     UI.confirmTransfer, UI.showAccountOpened
   Con nivel 0 todos los helpers se comportan como el original (sin efectos).
   ========================================================================== */
(function (window, document, $) {
  'use strict';

  var cfg = window.UI_CONFIG || { level: 0, flags: {}, delays: {} };
  var flags = cfg.flags || {};
  var delays = cfg.delays || {};
  var UI = (window.UI = { config: cfg, level: cfg.level || 0 });

  var reducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var MODAL_MS = reducedMotion && UI.level < 3 ? 0 : delays.modalMs || 300;

  UI.flag = function (name) {
    return UI.level > 0 && !!flags[name];
  };

  UI.random = function (min, max) {
    return Math.floor(min + Math.random() * (max - min + 1));
  };

  /** UI.delay(500) · UI.delay([300, 800]) · UI.delay() → latencia configurada si randomLatency */
  UI.delay = function (ms) {
    var wait = 0;
    if (typeof ms === 'number') wait = ms;
    else if ($.isArray(ms)) wait = UI.random(ms[0], ms[1]);
    else if (UI.flag('randomLatency')) wait = UI.random(delays.minMs || 0, delays.maxMs || 0);
    return new Promise(function (resolve) { setTimeout(resolve, wait); });
  };

  /** getElementById que también busca dentro de los <pb-confirm-dialog> (Shadow DOM). */
  UI.byId = function (id) {
    var el = document.getElementById(id);
    if (el) return el;
    var hosts = document.querySelectorAll('pb-confirm-dialog');
    for (var i = 0; i < hosts.length; i++) {
      if (hosts[i].shadowRoot) {
        el = hosts[i].shadowRoot.getElementById(id);
        if (el) return el;
      }
    }
    return null;
  };

  /** Formato del original: 50 → "$50.00"; 1234.5 → "$1,234.50"; -5 → "-$5.00" */
  window.formatCurrency = window.formatCurrency || function (amount) {
    var n = Number(amount);
    if (isNaN(n)) return '$0.00';
    var sign = n < 0 ? '-' : '';
    var fixed = Math.abs(n).toFixed(2).split('.');
    return sign + '$' + fixed[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '.' + fixed[1];
  };

  // ------------------------------------------------------------------------
  // 1. Loader global: visible mientras haya peticiones AJAX pendientes
  // ------------------------------------------------------------------------
  var pending = 0;
  UI.loader = {
    show: function () {
      var el = document.getElementById('loadingOverlay');
      if (!el) return;
      el.classList.add('is-visible');
      el.setAttribute('aria-hidden', 'false');
      el.setAttribute('aria-busy', 'true');
    },
    hide: function () {
      var el = document.getElementById('loadingOverlay');
      if (!el) return;
      el.classList.remove('is-visible');
      el.setAttribute('aria-hidden', 'true');
      el.removeAttribute('aria-busy');
    },
    pending: function () { return pending; }
  };

  if (UI.flag('loader')) {
    $(document)
      .ajaxSend(function () {
        pending++;
        UI.loader.show();
      })
      .ajaxComplete(function () {
        pending = Math.max(0, pending - 1);
        if (!pending) UI.loader.hide();
      });
  }

  // ------------------------------------------------------------------------
  // 2. Estado de los selects
  // ------------------------------------------------------------------------
  UI.selectLoading = function ($select) {
    if (!UI.flag('selectLoadingState')) return;
    $select.prop('disabled', true).attr('aria-busy', 'true').empty()
      .append($('<option>').val('').text('Loading accounts...'));
  };

  /** Rellena el select. Nivel ≥ 2: de una en una cada 150 ms. Devuelve una Promise. */
  UI.fillSelect = function ($select, values) {
    function done() {
      $select.prop('disabled', false).removeAttr('aria-busy');
    }
    function option(v) {
      return $('<option>').val(v).text(v);
    }
    if (!UI.flag('slowSelectOptions')) {
      $select.empty();
      $.each(values, function (i, v) { $select.append(option(v)); });
      if (UI.flag('selectLoadingState')) done();
      return Promise.resolve();
    }
    return new Promise(function (resolve) {
      var i = 0;
      var cleared = false;
      (function next() {
        if (i >= values.length) {
          if (!cleared) $select.empty();
          done();
          resolve();
          return;
        }
        setTimeout(function () {
          if (!cleared) {
            $select.empty();
            cleared = true;
          }
          $select.append(option(values[i++]));
          next();
        }, delays.selectOptionMs || 150);
      })();
    });
  };

  // ------------------------------------------------------------------------
  // 3. Botones en proceso
  // ------------------------------------------------------------------------
  UI.busy = function (button, busy) {
    if (!UI.flag('busyButtons')) return;
    var $b = $(button);
    if (!$b.length) return;
    var isInput = $b.is('input');
    if (busy) {
      if ($b.data('uiBusy')) return;
      $b.data('uiBusy', true).data('uiLabel', isInput ? $b.val() : $b.html());
      $b.prop('disabled', true).attr('aria-busy', 'true').addClass('is-busy');
      if (isInput) {
        $b.val('PROCESSING...');
        $('<span class="mini-spinner" data-testid="miniSpinner" aria-hidden="true"></span>').insertAfter($b);
      } else {
        $b.html('<span class="mini-spinner" aria-hidden="true"></span> PROCESSING...');
      }
    } else {
      if (!$b.data('uiBusy')) return;
      if (isInput) {
        $b.val($b.data('uiLabel'));
        $b.next('.mini-spinner').remove();
      } else {
        $b.html($b.data('uiLabel'));
      }
      $b.prop('disabled', false).removeAttr('aria-busy').removeClass('is-busy').removeData('uiBusy');
    }
  };

  // ------------------------------------------------------------------------
  // 4. Modales: is-visible (display) + is-open (animación), ESC, foco atrapado
  // ------------------------------------------------------------------------
  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  var openStack = [];

  function focusables(modal) {
    return Array.prototype.filter.call(modal.querySelectorAll(FOCUSABLE), function (el) {
      return el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length > 0;
    });
  }

  UI.modal = {
    open: function (id, opts) {
      var el = UI.byId(id);
      if (!el) return null;
      opts = opts || {};
      el._ui = {
        returnFocus: opts.returnFocus || el.getRootNode().activeElement || document.activeElement,
        onEscape: opts.onEscape || null
      };
      clearTimeout(el._uiCloseTimer);
      el.classList.add('is-visible');
      el.setAttribute('aria-hidden', 'false');
      void el.offsetWidth; // reflow para que la transición arranque
      el.classList.add('is-open');
      if (openStack.indexOf(el) < 0) openStack.push(el);
      var first = opts.initialFocus ? UI.byId(opts.initialFocus) : focusables(el)[0];
      if (first) first.focus();
      return el;
    },
    close: function (id) {
      var el = typeof id === 'string' ? UI.byId(id) : id;
      if (!el) return;
      el.classList.remove('is-open');
      el.setAttribute('aria-hidden', 'true');
      openStack = openStack.filter(function (m) { return m !== el; });
      el._uiCloseTimer = setTimeout(function () {
        if (!el.classList.contains('is-open')) el.classList.remove('is-visible');
      }, MODAL_MS);
      var back = el._ui && el._ui.returnFocus;
      if (back && typeof back.focus === 'function') back.focus();
    },
    isOpen: function (id) {
      var el = UI.byId(id);
      return !!(el && el.classList.contains('is-open'));
    }
  };

  document.addEventListener('keydown', function (e) {
    var top = openStack[openStack.length - 1];
    if (!top) return;
    if (e.key === 'Escape' || e.key === 'Esc') {
      e.preventDefault();
      if (top._ui && top._ui.onEscape) top._ui.onEscape();
      else UI.modal.close(top);
      return;
    }
    if (e.key !== 'Tab') return;
    var items = focusables(top);
    if (!items.length) {
      e.preventDefault();
      return;
    }
    var active = top.getRootNode().activeElement;
    var first = items[0];
    var last = items[items.length - 1];
    if (!top.contains(active)) {
      e.preventDefault();
      first.focus();
    } else if (e.shiftKey && active === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
    }
  }, true);

  /** Modal de confirmación de transferencia. Resuelve true (CONFIRM) o false (CANCEL / X / ESC). */
  UI.confirmTransfer = function (p) {
    return new Promise(function (resolve) {
      var modal = UI.byId('confirmTransferModal');
      if (!modal) return resolve(true);
      UI.byId('confirmAmount').textContent = p.amountText;
      UI.byId('confirmFrom').textContent = p.fromAccountId;
      UI.byId('confirmTo').textContent = p.toAccountId;
      var settled = false;
      function finish(ok) {
        if (settled) return;
        settled = true;
        UI.byId('confirmTransferBtn').onclick = null;
        UI.byId('cancelTransferBtn').onclick = null;
        UI.byId('closeTransferModal').onclick = null;
        UI.modal.close(modal);
        resolve(ok);
      }
      UI.byId('confirmTransferBtn').onclick = function () { finish(true); };
      UI.byId('cancelTransferBtn').onclick = function () { finish(false); };
      UI.byId('closeTransferModal').onclick = function () { finish(false); };
      UI.modal.open('confirmTransferModal', {
        returnFocus: p.returnFocus,
        initialFocus: 'confirmTransferBtn',
        onEscape: function () { finish(false); }
      });
    });
  };

  /** Modal de éxito de Open Account. Resuelve al cerrarlo. */
  UI.showAccountOpened = function (accountId) {
    return new Promise(function (resolve) {
      var modal = UI.byId('accountOpenedModal');
      if (!modal) return resolve();
      UI.byId('modalNewAccountId').textContent = accountId;
      function close() {
        UI.byId('closeAccountModal').onclick = null;
        UI.modal.close(modal);
        resolve();
      }
      UI.byId('goToActivityBtn').onclick = function () {
        window.location.href = '/parabank/activity.htm?id=' + encodeURIComponent(accountId);
      };
      UI.byId('closeAccountModal').onclick = close;
      UI.modal.open('accountOpenedModal', { onEscape: close, initialFocus: 'closeAccountModal' });
    });
  };

  // ------------------------------------------------------------------------
  // 5. Toasts
  // ------------------------------------------------------------------------
  UI.toast = function (message, type) {
    if (!UI.flag('toasts')) return null;
    var container = document.getElementById('toastContainer');
    if (!container) return null;
    type = type || 'info';
    var $toast = $('<div class="toast" role="alert" data-testid="toast"></div>')
      .addClass('toast-' + type)
      .attr('data-type', type);
    $('<span class="toast-message"></span>').text(message).appendTo($toast);
    function remove() {
      $toast.addClass('is-leaving');
      setTimeout(function () { $toast.remove(); }, reducedMotion && UI.level < 3 ? 0 : 200);
    }
    if (UI.flag('autoDismissToasts')) {
      setTimeout(remove, delays.toastMs || 4000);
    } else {
      $('<button type="button" class="toast-close" aria-label="Close notification">&times;</button>')
        .on('click', remove)
        .appendTo($toast);
    }
    $toast.appendTo(container);
    return $toast[0];
  };

  // ------------------------------------------------------------------------
  // 6. Errores intermitentes: 503 → #retryBanner con #retryBtn (misma petición)
  // ------------------------------------------------------------------------
  /**
   * @param {function(): jqXHR} run  crea la petición (se vuelve a llamar al reintentar)
   * @param {jQuery} [$button]       botón a marcar como "en proceso"
   * @returns jQuery promise (done/fail) del intento que termina sin 503
   */
  UI.retryable = function (run, $button) {
    var deferred = $.Deferred();
    function hideRetry() {
      $('#retryBanner').hide();
    }
    function attempt() {
      UI.busy($button, true);
      run()
        .done(function (data, status, xhr) {
          hideRetry();
          deferred.resolve(data, status, xhr);
        })
        .fail(function (xhr, status, err) {
          if (xhr.status === 503 && UI.flag('intermittentErrors') && $('#retryBanner').length) {
            var json = xhr.responseJSON;
            if (!json) {
              try { json = JSON.parse(xhr.responseText); } catch (e) { json = null; }
            }
            var msg = (json && json.message) || 'Service temporarily unavailable';
            $('#retryMessage').text(msg);
            $('#retryBanner').show();
            UI.toast(msg, 'error');
            $('#retryBtn').off('click.retry').one('click.retry', function () {
              hideRetry();
              attempt();
            }).trigger('focus');
          } else {
            hideRetry();
            deferred.reject(xhr, status, err);
          }
        })
        .always(function () {
          UI.busy($button, false);
        });
    }
    attempt();
    return deferred.promise();
  };

  // ------------------------------------------------------------------------
  // 7. Web Component <pb-confirm-dialog> (nivel 3): Shadow DOM abierto
  // ------------------------------------------------------------------------
  if (window.customElements && !window.customElements.get('pb-confirm-dialog')) {
    window.customElements.define('pb-confirm-dialog', class PbConfirmDialog extends HTMLElement {
      connectedCallback() {
        if (this.shadowRoot) return;
        var root = this.attachShadow({ mode: 'open' });
        var tpl = document.getElementById(this.getAttribute('template'));
        if (tpl) root.appendChild(tpl.content.cloneNode(true));
      }
    });
  }

  // ------------------------------------------------------------------------
  // Inicialización al cargar el DOM
  // ------------------------------------------------------------------------
  $(function () {
    // Render retrasado de #rightPanel (nivel ≥ 2)
    if (UI.flag('delayedRender')) {
      UI.delay([delays.renderMinMs || 300, delays.renderMaxMs || 800]).then(function () {
        document.body.classList.add('ui-rendered');
      });
    }

    // Banner de cookies (nivel ≥ 2)
    var $banner = $('#cookieBanner');
    if ($banner.length) {
      $('#acceptCookies, #rejectCookies').on('click', function () {
        var choice = this.id === 'acceptCookies' ? 'accepted' : 'rejected';
        document.cookie = 'pb_cookie_consent=' + choice + '; path=/parabank; max-age=31536000; samesite=lax';
        $.ajax({ url: '/parabank/cookie-consent', type: 'POST', data: { choice: choice }, global: false });
        $banner.remove();
        $('#cookieOverlay').remove();
      });
    }

    // Modal de Términos en Register (nivel ≥ 2)
    if (document.getElementById('termsModal')) {
      var $check = $('#acceptTerms');
      var $acceptBtn = $('#acceptTermsBtn');
      var accepted = $check.prop('checked');
      var openTerms = function () {
        UI.modal.open('termsModal', { returnFocus: $check[0], initialFocus: 'termsContent' });
      };
      $('#openTermsLink').on('click', function (e) {
        e.preventDefault();
        openTerms();
      });
      // El checkbox solo se marca aceptando en el modal (después ya se puede desmarcar)
      $check.on('click', function (e) {
        if (!accepted && this.checked) {
          e.preventDefault();
          openTerms();
        }
      });
      $('#termsContent').on('scroll', function () {
        if (this.scrollTop + this.clientHeight >= this.scrollHeight - 2) {
          $acceptBtn.prop('disabled', false).removeAttr('aria-disabled');
        }
      });
      $acceptBtn.on('click', function () {
        accepted = true;
        $check.prop('checked', true);
        UI.modal.close('termsModal');
      });
      $('#closeTermsModal').on('click', function () { UI.modal.close('termsModal'); });
    }

    // Aviso de sesión por expirar (nivel 3)
    if (UI.flag('sessionWarning') && document.getElementById('sessionWarningModal')) {
      var warnTimer = null;
      var countdownTimer = null;
      var logout = function () { window.location.href = '/parabank/logout.htm'; };
      var schedule = function () {
        clearTimeout(warnTimer);
        warnTimer = setTimeout(openWarning, (delays.sessionWarningSeconds || 120) * 1000);
      };
      var keep = function () {
        clearInterval(countdownTimer);
        UI.modal.close('sessionWarningModal');
        $.ajax({ url: '/parabank/session/keepalive', type: 'GET', cache: false, global: false })
          .done(schedule)
          .fail(logout);
      };
      var openWarning = function () {
        var left = delays.sessionCountdownSeconds || 30;
        $('#sessionCountdown').text(left);
        UI.modal.open('sessionWarningModal', { onEscape: keep, initialFocus: 'keepSessionBtn' });
        countdownTimer = setInterval(function () {
          left -= 1;
          $('#sessionCountdown').text(Math.max(left, 0));
          if (left <= 0) {
            clearInterval(countdownTimer);
            logout();
          }
        }, 1000);
      };
      $('#keepSessionBtn').on('click', keep);
      $('#logoutNowBtn').on('click', logout);
      schedule();
    }
  });
})(window, document, jQuery);
