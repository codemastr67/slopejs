(() => {
  'use strict';
  const loader = document.currentScript;
  if (!loader || !loader.src) return;
  const base = new URL('.', loader.src);
  const host = document.createElement('div');
  host.setAttribute('data-myinstants-embed', 'true');
  host.style.display = 'block';
  host.style.width = '100%';
  host.style.minHeight = '640px';
  loader.insertAdjacentElement('afterend', host);

  const shadow = host.attachShadow({mode:'open'});
  const loading = document.createElement('div');
  loading.textContent = 'Loading MyInstants sound library…';
  loading.style.cssText = 'padding:18px;font:14px Arial,sans-serif;color:#555';
  shadow.appendChild(loading);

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

  fetch('https://raw.githubusercontent.com/codemastr67/slopejs/main/myinstants/index.html', {mode:'cors', cache:'no-store'})
    .then(response => {
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return response.text();
    })
    .then(source => {
      const page = new DOMParser().parseFromString(source, 'text/html');
      shadow.replaceChildren();

      const hostStyle = document.createElement('style');
      hostStyle.textContent = ':host{display:block;width:100%;min-height:640px;color-scheme:light;font-family:Arial,sans-serif}';
      shadow.appendChild(hostStyle);

      page.head.querySelectorAll('style').forEach(original => {
        const style = document.createElement('style');
        style.textContent = scopeStylesheet(original.textContent || '');
        shadow.appendChild(style);
      });

      const content = document.createElement('div');
      content.className = 'myinstants-embed-content';
      Array.from(page.body.childNodes).forEach(node => {
        if (node.nodeType === 1 && node.tagName === 'SCRIPT') return;
        content.appendChild(document.importNode(node, true));
      });
      shadow.appendChild(content);

      const app = document.createElement('script');
      app.src = new URL('app.js', base).href;
      app.async = false;
      app.__myinstantsRoot = shadow;
      app.addEventListener('error', () => {
        const message = document.createElement('div');
        message.textContent = 'MyInstants could not load its app script. Refresh and try again.';
        message.style.cssText = 'padding:18px;color:#b02a37;font:14px Arial,sans-serif';
        shadow.appendChild(message);
      });
      document.head.appendChild(app);
    })
    .catch(error => {
      loading.textContent = 'MyInstants could not load: ' + (error?.message || 'network error');
      loading.style.color = '#b02a37';
    });
})();