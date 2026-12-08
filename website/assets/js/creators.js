/*
 * Creator application form: a two-step dialog. Applications go to the Apps Script web app
 * (tools/bug-report-script.gs), which adds them to the "Creator applications" tab of the
 * Underdog Google Doc and emails the owner.
 */
(function () {
  const cfg = window.UNDERDOG || {};
  const dlg = document.getElementById('apply');
  const form = document.getElementById('apply-form');
  if (!dlg || !form) return;
  const steps = [...form.querySelectorAll('fieldset[data-step]')];
  const bars = [...form.querySelectorAll('.progress span')];
  const back = form.querySelector('[data-back]');
  const next = form.querySelector('[data-next]');
  const submit = form.querySelector('[data-submit]');
  const foot = form.querySelector('[data-foot]');
  const done = form.querySelector('[data-done]');
  let step = 0;

  const show = (i) => {
    step = i;
    steps.forEach((s, j) => (s.hidden = j !== i));
    bars.forEach((b, j) => b.classList.toggle('on', j <= i));
    back.hidden = i === 0;
    next.hidden = i === steps.length - 1;
    submit.hidden = i !== steps.length - 1;
    form.querySelector('.apply-body').scrollTop = 0;
  };

  const open = () => {
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else dlg.setAttribute('open', '');
    show(0);
    setTimeout(() => form.querySelector('#f-name')?.focus(), 50);
  };
  const close = () => (dlg.close ? dlg.close() : dlg.removeAttribute('open'));
  document.querySelectorAll('[data-apply]').forEach((b) => b.addEventListener('click', open));
  form.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', close));
  dlg.addEventListener('click', (e) => e.target === dlg && close()); // click outside
  if (location.hash === '#apply') open();

  // ----- Validation (per step) -----
  const checkStep = (i) => {
    const fs = steps[i];
    const err = fs.querySelector('[data-error]');
    let first = null;
    let msg = '';
    fs.querySelectorAll('.invalid').forEach((el) => el.classList.remove('invalid'));
    fs.querySelectorAll('input[required], select[required], textarea[required]').forEach((el) => {
      const bad =
        el.type === 'checkbox' ? !el.checked : el.type === 'email' ? !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim()) : !el.value.trim();
      if (bad) {
        el.classList.add('invalid');
        first = first || el;
      }
    });
    const url = fs.querySelector('input[type=url]');
    if (url && url.value.trim() && !/^https?:\/\/\S+\.\S+/.test(url.value.trim())) {
      url.classList.add('invalid');
      first = first || url;
      msg = 'The profile link should start with https://';
    }
    if (i === 1) {
      if (!fs.querySelector('input[name=style]:checked')) {
        msg = msg || 'Pick at least one kind of content.';
        first = first || fs.querySelector('input[name=style]');
      }
      if (!fs.querySelector('input[name=ugcBefore]:checked')) {
        msg = msg || 'Tell us if you have made brand content before.';
        first = first || fs.querySelector('input[name=ugcBefore]');
      }
    }
    if (first && !msg) msg = first.type === 'email' ? 'Please enter a valid email.' : first.type === 'checkbox' ? 'Please tick the box to continue.' : 'Please fill in the fields marked *.';
    err.textContent = first ? msg : '';
    if (first) first.focus();
    return !first;
  };

  next.addEventListener('click', () => checkStep(step) && show(step + 1));
  back.addEventListener('click', () => show(step - 1));

  // ----- Submit -----
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!checkStep(step)) return;
    const fd = new FormData(form);
    if (fd.get('website')) return; // spam bot filled the hidden field
    const data = {};
    for (const [k, v] of fd.entries()) {
      if (k === 'website') continue;
      data[k] = data[k] ? data[k] + ', ' + v : String(v).trim();
    }
    const err = steps[step].querySelector('[data-error]');
    if (localStorage.getItem('underdogApplied') === data.email) {
      err.textContent = 'You already applied with this email. Thanks, we have it!';
      return;
    }
    const lines = [
      `[CREATOR APPLICATION] ${data.platform} ${data.handle} · ${data.followers} followers`,
      `Name: ${data.name} · Email: ${data.email} · Country: ${data.country}`,
      `Profile: ${data.profileUrl || '(none)'} · Typical views: ${data.avgViews || '(not given)'}`,
      `Other platforms: ${data.otherPlatforms || '(none)'} ${data.otherHandles ? '· ' + data.otherHandles : ''}`,
      `Content: ${data.style || ''} · Languages: ${data.languages || '(not given)'} · Brand content before: ${data.ugcBefore}`,
      `Examples: ${data.examples ? data.examples.replace(/\s*\n\s*/g, ' | ') : '(none)'}`,
      `Idea: ${data.idea}`,
      `Heard from: ${data.heardFrom || '(not given)'} · 18+: yes · Consent to contact: yes`,
    ];
    submit.disabled = true;
    submit.textContent = 'Sending…';
    try {
      if (!cfg.formUrl) throw new Error('no form address');
      // text/plain keeps it a "simple" request (no CORS preflight), which Apps Script needs.
      await fetch(cfg.formUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ kind: 'creator', text: lines.join('\n'), fields: data, name: data.name, at: new Date().toISOString(), context: 'website creators page', device: navigator.userAgent }),
      });
      localStorage.setItem('underdogApplied', data.email);
      window.udTrack && window.udTrack('creator_application_sent', { platform: data.platform, followers: data.followers });
      steps.forEach((s) => (s.hidden = true));
      foot.hidden = true;
      form.querySelector('.progress').hidden = true;
      done.hidden = false;
      window.underdogConfetti && window.underdogConfetti(100);
    } catch {
      err.textContent = cfg.contactEmail
        ? `Couldn't send right now. Check your connection and try again, or email us at ${cfg.contactEmail}.`
        : "Couldn't send right now. Check your connection and try again.";
    } finally {
      submit.disabled = false;
      submit.textContent = 'Send application';
    }
  });
})();
