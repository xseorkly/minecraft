(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const pressed = el => el.getAttribute('aria-pressed') === 'true';

  function toggle(el, render) {
    el.addEventListener('click', () => {
      el.setAttribute('aria-pressed', String(!pressed(el)));
      render();
    });
  }

  function lamp(el, on, prefix) {
    el.classList.toggle('on', on);
    el.textContent = prefix + (on ? 1 : 0);
  }

  /* Laboratoire logique ET / OU / NON */
  if ($('logic')) {
    const a = $('a'), b = $('b'), gate = $('gate');
    const render = () => {
      const A = pressed(a), B = pressed(b);
      const v = gate.value === 'ET' ? A && B : gate.value === 'OU' ? A || B : !A;
      a.textContent = 'A = ' + Number(A);
      b.textContent = 'B = ' + Number(B);
      b.disabled = gate.value === 'NON';
      lamp($('bulb'), v, 'S = ');
      $('logictext').textContent = v ? 'Lampe allumée' : 'Lampe éteinte';
    };
    toggle(a, render); toggle(b, render);
    gate.addEventListener('change', render);
    render();
  }

  /* Modèle du programme MakeCode */
  if ($('program')) {
    const a = $('pa'), b = $('pb'), rule = $('rule');
    const render = () => {
      const A = pressed(a), B = pressed(b);
      const v = rule.value === 'a' ? A : rule.value === 'and' ? A && B : A || B;
      a.textContent = 'Présence = ' + Number(A);
      b.textContent = 'Autorisation = ' + Number(B);
      lamp($('pbulb'), v, '');
      $('ptext').textContent = v ? 'Accès ouvert' : 'Accès fermé';
    };
    toggle(a, render); toggle(b, render);
    rule.addEventListener('change', render);
    render();
  }

  /* Calcul de consommation */
  if ($('energy')) {
    const ids = ['count', 'watts', 'before', 'after'];
    const calc = () => {
      const v = ids.map(x => Number($(x).value));
      const [n, w, before, after] = v;
      if (v.some(x => !Number.isFinite(x)) || n < 1 || w < 1 || before < 0 || before > 24 || after < 0 || after > 24) {
        $('energyresult').textContent = 'Valeurs hors limites.';
        return;
      }
      const x = n * w * before * 365 / 1000, y = n * w * after * 365 / 1000;
      const f = t => t.toLocaleString('fr-FR', { maximumFractionDigits: 2 });
      $('energyresult').textContent = 'Avant : ' + f(x) + ' kWh/an · Après : ' + f(y) + ' kWh/an · Écart (avant − après) : ' + f(x - y) + ' kWh/an';
    };
    ids.forEach(x => $(x).addEventListener('input', calc));
    calc();
  }

  /* Brouillons : conservés dans l’onglet uniquement (postes partagés) */
  document.querySelectorAll('[data-save]').forEach(el => {
    const key = 'redstone-' + el.dataset.save;
    try { localStorage.removeItem(key); } catch (e) { /* anciennes versions */ }
    try {
      el.value = sessionStorage.getItem(key) || '';
      el.addEventListener('input', () => { try { sessionStorage.setItem(key, el.value); } catch (e) { } });
    } catch (e) { }
    const clear = document.createElement('button');
    clear.type = 'button';
    clear.className = 'alt clearbtn noprint';
    clear.textContent = 'Effacer ma réponse';
    clear.addEventListener('click', () => {
      el.value = '';
      try { sessionStorage.removeItem(key); } catch (e) { }
      el.focus();
    });
    el.insertAdjacentElement('afterend', clear);
  });

  /* Copier un programme */
  const wireCopy = root => root.querySelectorAll('[data-copy]').forEach(btn => btn.addEventListener('click', async () => {
    const src = $(btn.dataset.copy);
    try {
      await navigator.clipboard.writeText(src.textContent);
      btn.textContent = 'Copié';
    } catch (e) {
      const r = document.createRange();
      r.selectNodeContents(src);
      const s = getSelection();
      s.removeAllRanges(); s.addRange(r);
      btn.textContent = 'Texte sélectionné : Ctrl+C';
    }
  }));
  wireCopy(document);

  /* Espace professeur */
  if ($('unlock')) {
    const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
    const status = $('status');

    const lock = () => {
      $('teacher').innerHTML = '';
      $('teacher').hidden = true;
      $('gatebox').hidden = false;
      history.replaceState(null, '', location.pathname);
      $('pwd').focus();
    };

    const wireTeacher = () => {
      const again = $('lockagain');
      if (again) again.addEventListener('click', lock);
      wireCopy($('teacher'));
      document.querySelectorAll('[data-print]').forEach(b => b.addEventListener('click', () => {
        const src = $(b.dataset.print);
        if (!src) return;
        const w = window.open('', '_blank');
        if (!w) { status.textContent = 'Autorisez les fenêtres contextuelles pour imprimer.'; return; }
        const css = new URL('../assets/style.css', location.href).href;
        w.document.open();
        w.document.write('<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Évaluation Redstone Road</title><link rel="stylesheet" href="' + css + '"></head><body><main class="worksheet">' + src.innerHTML + '</main></body></html>');
        w.addEventListener('load', () => w.print(), { once: true });
        w.document.close();
      }));
      if (location.hash) {
        const target = $(decodeURIComponent(location.hash.slice(1)));
        if (target) target.scrollIntoView();
      }
    };

    $('unlock').addEventListener('submit', async e => {
      e.preventDefault();
      status.textContent = 'Vérification…';
      if (!globalThis.crypto?.subtle) {
        status.textContent = 'Ce navigateur ne permet pas le déchiffrement. Utilisez HTTPS ou localhost.';
        return;
      }
      let html;
      try {
        const p = JSON.parse($('payload').textContent);
        const raw = await crypto.subtle.importKey('raw', new TextEncoder().encode($('pwd').value), 'PBKDF2', false, ['deriveKey']);
        const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: bytes(p.salt), iterations: 250000, hash: 'SHA-256' }, raw, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
        html = new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(p.nonce) }, key, bytes(p.cipher)));
      } catch (err) {
        status.textContent = 'Mot de passe incorrect ou contenu indisponible.';
        $('pwd').select();
        return;
      }
      $('teacher').innerHTML = html;
      $('teacher').hidden = false;
      $('gatebox').hidden = true;
      $('pwd').value = '';
      status.textContent = '';
      try { wireTeacher(); } catch (err) { console.error(err); }
    });
  }
})();
