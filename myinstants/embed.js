(() => {
  'use strict';

  const loader = document.currentScript;
  if (!loader || !loader.src) return;

  // Use the same host, Shadow DOM, page import, and inline app execution
  // sequence as the successful Inline Diagnostic 2.0.
  const host = document.createElement('div');
  host.setAttribute('data-myinstants-embed', 'true');
  host.style.cssText = 'display:block;width:100%;min-height:700px;box-sizing:border-box;background:#222!important;color:#eee!important;color-scheme:dark!important;';
  loader.insertAdjacentElement('afterend', host);

  const shadow = host.attachShadow({mode:'open'});
  const loading = document.createElement('div');
  loading.textContent = 'Loading MyInstants sound library…';
  loading.style.cssText = 'box-sizing:border-box;width:100%;padding:14px;background:#222!important;color:#eee!important;font:14px Arial,sans-serif;';
  shadow.appendChild(loading);

  const base = 'https://raw.githubusercontent.com/codemastr67/slopejs/main/myinstants/';

  function scopeCSS(css) {
    return css.replace(/(^|})\s*([^{}]+)\{/g, function (all, before, selector) {
      if (selector.trim().startsWith('@')) return all;
      const scoped = selector.split(',').map(function (part) {
        return part
          .replace(/^(\s*)(?:html|body|:root)\b/i, '$1:host')
          .replace(/(\s+)(?:html|body|:root)\b/gi, '$1:host');
      }).join(',');
      return before + scoped + '{';
    });
  }

  function showFailure(message) {
    loading.textContent = 'MyInstants could not load: ' + message;
    loading.style.setProperty('color', '#ff7777', 'important');
    loading.style.setProperty('background', '#222', 'important');
    if (!loading.isConnected) shadow.appendChild(loading);
  }

  fetch(base + 'index.html?embed=' + Date.now(), {cache:'no-store'})
    .then(function (response) {
      if (!response.ok) throw new Error('index.html returned HTTP ' + response.status);
      return response.text();
    })
    .then(function (html) {
      const parsed = new DOMParser().parseFromString(html, 'text/html');

      const pageWrap = document.createElement('div');
      pageWrap.className = 'mi-page-wrap';
      pageWrap.style.cssText = 'display:block!important;width:100%!important;min-height:700px!important;background:#222!important;color:#eee!important;color-scheme:dark!important;';

      const styles = [];
      parsed.head.querySelectorAll('style').forEach(function (original) {
        const style = document.createElement('style');
        style.textContent = scopeCSS(original.textContent || '');
        styles.push(style);
      });

      const forcedTheme = document.createElement('style');
      forcedTheme.textContent =
        ':host{display:block!important;min-height:700px!important;background:#222!important;color:#eee!important;color-scheme:dark!important}' +
        '.mi-page-wrap{display:block!important;min-height:700px!important;background:#222!important;color:#eee!important}' +
        '#content{background:#15202b!important;color:#eee!important;min-height:100vh!important}' +
        '.bg-bar,footer{background:#1e2732!important;color:#eee!important}';
      styles.push(forcedTheme);

      Array.from(parsed.body.childNodes).forEach(function (node) {
        if (node.nodeType === 1 && node.tagName === 'SCRIPT') return;
        pageWrap.appendChild(document.importNode(node, true));
      });

      // Exact ordering used by the working diagnostic: all imported CSS,
      // then the explicit dark override, then the imported page markup.
      shadow.replaceChildren.apply(shadow, styles.concat([pageWrap]));

      const content = shadow.querySelector('#content');
      if (content) {
        content.style.setProperty('background-color', '#15202b', 'important');
        content.style.setProperty('color', '#eee', 'important');
        content.style.setProperty('min-height', '100vh', 'important');
      }

      const nav = shadow.querySelector('.bg-bar');
      if (nav) nav.style.setProperty('background-color', '#1e2732', 'important');

      const footer = shadow.querySelector('footer');
      if (footer) {
        footer.style.setProperty('background-color', '#1e2732', 'important');
        footer.style.setProperty('color', '#c5cbd2', 'important');
      }

      loading.textContent = 'Loading sound catalogue…';
      shadow.appendChild(loading);

      // Match Diagnostic 2.0: fetch app.js as text and inject it as an
      // inline script with the Shadow Root attached to document.currentScript.
      return fetch(base + 'app.js?embed=' + Date.now(), {cache:'no-store'})
        .then(function (response) {
          if (!response.ok) throw new Error('app.js returned HTTP ' + response.status);
          return response.text();
        })
        .then(function (appSource) {
          const appScript = document.createElement('script');
          appScript.type = 'text/javascript';
          appScript.__myinstantsRoot = shadow;
          appScript.textContent = appSource;
          document.head.appendChild(appScript);
          loading.remove();
        });
    })
    .catch(function (error) {
      showFailure(error && error.message ? error.message : String(error));
    });

  window.addEventListener('error', function (event) {
    if (event.filename && event.filename.indexOf('app.js') !== -1) {
      showFailure(event.message || 'Application script error');
    }
  });
  window.addEventListener('unhandledrejection', function (event) {
    const reason = event.reason && event.reason.message ? event.reason.message : String(event.reason || 'Unknown error');
    showFailure(reason);
  });
})();
