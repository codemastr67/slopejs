(() => {
  'use strict';
  const loader = document.currentScript;
  if (!loader || !loader.src) return;

  const host = document.createElement('div');
  host.setAttribute('data-myinstants-embed', 'true');
  host.style.cssText = 'display:block;width:100%;min-height:640px;background:#fff;color:#212529;';
  loader.insertAdjacentElement('afterend', host);

  const shadow = host.attachShadow({mode:'open'});
  const status = document.createElement('div');
  status.textContent = 'Loading MyInstants sound library…';
  status.style.cssText = 'padding:14px;font:14px Arial,sans-serif;color:#555;';
  shadow.appendChild(status);

  function scopeStylesheet(css) {
    return css.replace(/(^|})\s*([^{}]+)\{/g, (whole, boundary, selector) => {
      if (selector.trim().startsWith('@')) return whole;
      const scoped = selector.split(',').map(part => {
        let value = part;
        value = value.replace(/^(\s*)(?:html|body|:root)\b/i, '$1:host');
        value = value.replace(/(\s+)(?:html|body|:root)\b/gi, '$1:host');
        return value;
      }).join(',');
      return boundary + scoped + '{';
    });
  }

  const pageURL = 'https://raw.githubusercontent.com/codemastr67/slopejs/main/myinstants/index.html';
  const appURL = 'https://raw.githubusercontent.com/codemastr67/slopejs/main/myinstants/app.js';

  fetch(pageURL, {mode:'cors',cache:'no-store'})
    .then(response => {
      if (!response.ok) throw new Error('Page fetch failed: HTTP ' + response.status);
      return response.text();
    })
    .then(source => {
      const page = new DOMParser().parseFromString(source, 'text/html');
      const pageContent = document.createElement('div');
      pageContent.className = 'myinstants-embed-content';

      page.head.querySelectorAll('style').forEach(original => {
        const style = document.createElement('style');
        style.textContent = scopeStylesheet(original.textContent || '');
        shadow.appendChild(style);
      });

      Array.from(page.body.childNodes).forEach(node => {
        if (node.nodeType === 1 && node.tagName === 'SCRIPT') return;
        pageContent.appendChild(document.importNode(node, true));
      });

      const styleNodes = Array.from(shadow.childNodes).filter(node => node.nodeType === 1 && node.tagName === 'STYLE');
      shadow.replaceChildren(...styleNodes);
      shadow.appendChild(pageContent);

      const appScript = document.createElement('script');
      appScript.src = appURL + '?v=4';
      appScript.async = false;
      appScript.__myinstantsRoot = shadow;
      appScript.addEventListener('error', () => {
        status.textContent = 'MyInstants app.js could not load. Try refreshing the page.';
        status.style.color = '#b02a37';
        shadow.appendChild(status);
      });
      appScript.addEventListener('load', () => {
        if (status.isConnected) status.remove();
      });
      window.addEventListener('error', event => {
        if (event.filename && event.filename.indexOf('/myinstants/app.js') !== -1) {
          status.textContent = 'MyInstants script error: ' + (event.message || 'Unknown error');
          status.style.color = '#b02a37';
          shadow.appendChild(status);
        }
      });
      document.head.appendChild(appScript);
    })
    .catch(error => {
      status.textContent = 'MyInstants could not load: ' + (error && error.message ? error.message : 'network error');
      status.style.color = '#b02a37';
      shadow.appendChild(status);
    });
})();