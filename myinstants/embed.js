(() => {
  'use strict';
  const loader = document.currentScript;
  if (!loader || !loader.src) return;
  const host = document.createElement('div');
  host.id = 'myinstants-embedded';
  host.style.cssText = 'display:block;width:100%;min-height:600px;background:#fff;color:#212529;';
  loader.insertAdjacentElement('afterend', host);
  const status = document.createElement('div');
  status.textContent = 'Loading MyInstants…';
  status.style.cssText = 'padding:14px;font:14px Arial,sans-serif;color:#555;';
  host.appendChild(status);
  fetch('https://raw.githubusercontent.com/codemastr67/slopejs/main/myinstants/index.html', {mode:'cors',cache:'no-store'})
    .then(response => {
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return response.text();
    })
    .then(source => {
      const page = new DOMParser().parseFromString(source, 'text/html');
      host.innerHTML = '';
      page.head.querySelectorAll('style').forEach(original => {
        const style = document.createElement('style');
        style.textContent = original.textContent || '';
        document.head.appendChild(style);
      });
      const content = document.createElement('div');
      Array.from(page.body.childNodes).forEach(node => {
        if (node.nodeType === 1 && node.tagName === 'SCRIPT') return;
        content.appendChild(document.importNode(node, true));
      });
      host.appendChild(content);
      const sourceScript = page.querySelector('script');
      if (!sourceScript) throw new Error('The sound library app script is missing.');
      const appScript = document.createElement('script');
      appScript.textContent = sourceScript.textContent;
      document.body.appendChild(appScript);
    })
    .catch(error => {
      status.textContent = 'MyInstants could not load: ' + (error && error.message ? error.message : 'network error');
      status.style.color = '#b02a37';
    });
})();