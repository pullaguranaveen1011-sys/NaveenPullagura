/**
 * Contact Form Controller
 * Honest Email-Client Flow (no backend):
 * - :user-invalid and :user-valid validation states
 * - WeakMap interaction state tracking for fallbacks
 * - Synchronized aria-invalid states
 * - 1-Click direct email copy with tactile feedback
 * - Live prefilled mailto: link generation without claiming backend delivery
 */

const CONTACT_EMAIL = 'pullaguranaveen1011@gmail.com';

export function setupContactForm(scope = document) {
  const form = scope.querySelector('#contact-form');
  const successState = scope.querySelector('#contact-success-state');
  const resetBtn = scope.querySelector('#success-reset-btn');
  const copyBtn = scope.querySelector('#copy-email-btn');
  const fallbackMailLink = scope.querySelector('#fallback-mail-link');
  const preparedMailBtn = scope.querySelector('#prepared-mailto-btn');
  const successTitle = scope.querySelector('#contact-success-state .success-title');
  const dynamicDesc = scope.querySelector('#success-dynamic-desc');
  const recapSender = scope.querySelector('#recap-topic');
  const recapStatus = scope.querySelector('#recap-status');
  let handlerCheckTimer = null;

  if (!form) return;

  // 1. WeakMap interaction tracker for modern form validation fallback
  const dirtyState = new WeakMap();

  const syncAria = (input) => {
    if (!input || !input.checkValidity) return;
    const isInvalid = input.matches(':user-invalid') || input.classList.contains('user-invalid-fallback');
    input.setAttribute('aria-invalid', isInvalid ? 'true' : 'false');
  };

  const updateValidationClasses = (input) => {
    if (!input || !input.checkValidity) return;
    const isValid = input.checkValidity();
    input.classList.toggle('user-invalid-fallback', !isValid);
    input.classList.toggle('user-valid-fallback', isValid);
    syncAria(input);
  };

  const handleInputEvent = (e) => {
    const input = e.target;
    if (!input.matches?.('input, textarea')) return;

    if (e.type === 'input') {
      const state = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false };
      state.hasInteracted = true;
      dirtyState.set(input, state);

      if (state.hasBlurred) {
        updateValidationClasses(input);
      }
      updateFallbackMailto();
    } else if (e.type === 'blur') {
      const state = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false };
      state.hasBlurred = true;
      dirtyState.set(input, state);

      if (state.hasInteracted || input.value.trim().length > 0) {
        updateValidationClasses(input);
      }
    }
  };

  form.addEventListener('input', handleInputEvent);
  form.addEventListener('blur', handleInputEvent, true);

  // Synchronize native :user-invalid state with ARIA attributes
  document.addEventListener('blur', (e) => {
    if (e.target && e.target.matches?.('#contact-form input, #contact-form textarea')) {
      syncAria(e.target);
    }
  }, true);

  document.addEventListener('input', (e) => {
    if (e.target && e.target.matches?.('#contact-form input, #contact-form textarea')) {
      if (e.target.hasAttribute('aria-invalid')) syncAria(e.target);
    }
  });

  // 2. Dynamic mailto link builder from the actual 3 form fields
  function buildMailtoHref() {
    const nameInput = form.querySelector('#contact-name');
    const emailInput = form.querySelector('#contact-email');
    const messageInput = form.querySelector('#contact-message');

    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const message = messageInput ? messageInput.value.trim() : '';

    let subject = 'Design Inquiry';
    if (name) subject += ` - ${name}`;

    let body = message ? `${message}\n\n` : '';
    if (name || email) {
      body += `---\nFrom: ${name || 'Not provided'}\nReply Email: ${email || 'Not provided'}`;
    }

    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function updateFallbackMailto() {
    const href = buildMailtoHref();
    if (fallbackMailLink) fallbackMailLink.href = href;
    if (preparedMailBtn) preparedMailBtn.href = href;
    return href;
  }

  // 3. One-Click Direct Email Copy Button with Tooltip / State Feedback
  if (copyBtn) {
    let copyTimeout = null;
    copyBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      const emailToCopy = CONTACT_EMAIL;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(emailToCopy);
        } else {
          const tempInput = document.createElement('input');
          tempInput.value = emailToCopy;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }

        copyBtn.classList.add('is-copied');
        const textSpan = copyBtn.querySelector('.copy-btn-text');
        if (textSpan) textSpan.textContent = 'Copied! ✓';

        clearTimeout(copyTimeout);
        copyTimeout = setTimeout(() => {
          copyBtn.classList.remove('is-copied');
          if (textSpan) textSpan.textContent = 'Copy';
        }, 2200);
      } catch (err) {
        console.warn('Clipboard write failed, fallback triggered', err);
        window.location.href = `mailto:${emailToCopy}`;
      }
    });
  }

  // 4. Form Submission Handler (Attempt mailto launch honestly — never claim confirmed delivery or app open)
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let firstInvalid = null;

    inputs.forEach((input) => {
      const isValid = input.checkValidity();
      const state = dirtyState.get(input) || { hasInteracted: true, hasBlurred: true };
      state.hasInteracted = true;
      state.hasBlurred = true;
      dirtyState.set(input, state);
      updateValidationClasses(input);

      if (!isValid && !firstInvalid) {
        firstInvalid = input;
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    clearTimeout(handlerCheckTimer);

    const formData = new FormData(form);
    const senderName = String(formData.get('name') || '').trim();
    const senderEmail = String(formData.get('email') || '').trim();
    const mailtoUrl = updateFallbackMailto();

    if (successTitle) {
      successTitle.textContent = 'Attempted to Open Email App';
    }
    if (dynamicDesc) {
      dynamicDesc.textContent = `A mailto request to ${CONTACT_EMAIL} was triggered, but browsers cannot confirm whether a mail app opened. If nothing appeared, copy ${CONTACT_EMAIL} from the Direct Email card on the left and send your note manually.`;
    }
    if (recapSender) {
      recapSender.textContent = senderEmail ? `${senderName} (${senderEmail})` : senderName || 'Included in email link';
    }
    if (recapStatus) {
      recapStatus.textContent = 'Mail app launch attempted (not confirmed)';
    }

    form.style.display = 'none';
    if (successState) {
      successState.dataset.preparedMailto = mailtoUrl;
      successState.dataset.mailtoOutcome = 'attempted';
      successState.style.display = 'flex';
      successState.setAttribute('aria-hidden', 'false');
    }

    let leftFocus = false;
    const markLeftFocus = () => { leftFocus = true; };
    window.addEventListener('blur', markLeftFocus, { once: true });
    document.addEventListener('visibilitychange', markLeftFocus, { once: true });

    let blockedImmediate = false;
    try {
      if (preparedMailBtn) {
        preparedMailBtn.click();
      } else {
        window.location.href = mailtoUrl;
      }
    } catch {
      blockedImmediate = true;
    }

    if (blockedImmediate) {
      window.removeEventListener('blur', markLeftFocus);
      document.removeEventListener('visibilitychange', markLeftFocus);
      if (recapStatus) {
        recapStatus.textContent = 'Mail link blocked here; use direct email';
      }
      if (dynamicDesc) {
        dynamicDesc.textContent = `Opening external email links is blocked in this view. Copy ${CONTACT_EMAIL} from the Direct Email card on the left (or use Copy) to email directly.`;
      }
      if (successState) {
        successState.dataset.mailtoOutcome = 'blocked';
      }
      return;
    }

    handlerCheckTimer = setTimeout(() => {
      window.removeEventListener('blur', markLeftFocus);
      document.removeEventListener('visibilitychange', markLeftFocus);
      if (!leftFocus && document.visibilityState === 'visible') {
        if (recapStatus) {
          recapStatus.textContent = 'Attempted; no email-app switch detected';
        }
        if (dynamicDesc) {
          dynamicDesc.textContent = `No email window switch was detected (often blocked in embedded previews or when no mail handler is set). Copy ${CONTACT_EMAIL} from the Direct Email card to email directly, or retry below.`;
        }
        if (successState) {
          successState.dataset.mailtoOutcome = 'no-handler-detected';
        }
      }
    }, 450);
  });

  // 5. Reset Handler (Edit Note)
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      clearTimeout(handlerCheckTimer);
      if (successState) {
        successState.style.display = 'none';
        successState.setAttribute('aria-hidden', 'true');
      }
      form.style.display = 'block';

      const firstInput = form.querySelector('#contact-name');
      if (firstInput) firstInput.focus();
    });
  }

  // Initial mailto setup
  updateFallbackMailto();
}
