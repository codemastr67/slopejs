(() => {
  'use strict';

  const loader = document.currentScript;
  if (!loader || !loader.src) return;

  const PAGE_URL = 'https://raw.githubusercontent.com/codemastr67/slopejs/main/myinstants/index.html';
  const APP_URL = 'https://raw.githubusercontent.com/codemastr67/slopejs/main/myinstants/app.js';

  const report = {
    diagnostic: 'MyInstants visual diagnostic 1.0',
    startedAt: new Date().toISOString(),
    stage: 'starting',
    pageSource: PAGE_URL,
    appSource: APP_URL,
    checks: {},
    colors: {},
    sizes: {},
    errors: [],
    notes: []
  };

  const host = document.createElement('div');
  host.setAttribute('data-myinstants-diagnostic', 'true');
  host.style.cssText = 'display:block!important;box-sizing:border-box!important;width:100%!important;min-height:780px!important;background-color:#222!important;color:#f5f5f5!important;color-scheme:dark!important;border:4px solid #ff00cc!important;overflow:visible!important;';
  loader.insertAdjacentElement('afterend', host);

  const shadow = host.attachShadow({mode:'open'});
  const panel = document.createElement('section');
  panel.style.cssText = 'display:block!important;box-sizing:border-box!important;margin:10px!important;padding:14px!important;background:#111!important;color:#fff!important;border:3px solid #ffd400!important;border-radius:8px!important;font:14px/1.45 monospace!important;position:relative!important;z-index:2147483000!important;max-width:100%!important;overflow-wrap:anywhere!important;';
  const heading = document.createElement('div');
  heading.textContent = 'MYINSTANTS DIAGNOSTIC 1.0 — THIS PANEL SHOULD BE DARK';
  heading.style.cssText = 'font:bold 17px/1.4 Arial,sans-serif!important;color:#ffd400!important;margin-bottom:8px!important;';
  const stageLine = document.createElement('div');
  stageLine.style.cssText = 'font:bold 14px Arial,sans-serif!important;color:#7dff9b!important;margin-bottom:8px!important;';
  const pre = document.createElement('pre');
  pre.style.cssText = 'white-space:pre-wrap!important;overflow-wrap:anywhere!important;margin:8px 0!important;padding:10px!important;background:#242424!important;color:#fff!important;border:1px solid #666!important;font:12px/1.45 monospace!important;max-height:460px!important;overflow:auto!important;';
  const buttons = document.createElement('div');
  buttons.style.cssText = 'display:flex!important;gap:8px!important;flex-wrap:wrap!important;margin-top:8px!important;';
  const makeButton = (label, action) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.style.cssText = 'padding:8px 12px!important;background:#ffd400!important;color:#111!important;border:0!important;border-radius:4px!important;font:bold 13px Arial,sans-serif!important;cursor:pointer!important;';
    b.addEventListener('click', action);
    return b;
  };

  function setStage(value) {
    report.stage = value;
    stageLine.textContent = 'Stage: ' + value;
    render();
  }
  function render() {
    pre.textContent = JSON.stringify(report, null, 2);
  }
  function colorOf(element) {
    if (!element) return 'MISSING';
    try {
      const s = getComputedStyle(element);
      return {
        backgroundColor: s.backgroundColor,
        backgroundImage: s.backgroundImage,
        color: s.color,
        display: s.display,
        minHeight: s.minHeight,
        height: s.height
      };
    } catch (e) {
      return 'ERROR: ' + (e.message || String(e));
    }
  }
  function refreshMeasurements() {
    const pageContent = shadow.querySelector('.myinstants-embed-content');
    const content = pageContent && pageContent.querySelector('#content');
    const nav = pageContent && pageContent.querySelector('.bg-bar');
    const footer = pageContent && pageContent.querySelector('footer');
    const parent = host.parentElement;
    report.colors = {
      googleSitesDocumentElement: colorOf(document.documentElement),
      googleSitesBody: colorOf(document.body),
      embedParent: colorOf(parent),
      embedHost: colorOf(host),
      shadowPageWrapper: colorOf(pageContent),
      myinstantsNavbar: colorOf(nav),
      myinstantsMainContent: colorOf(content),
      myinstantsFooter: colorOf(footer)
    };
    const rect = host.getBoundingClientRect();
    report.sizes = {
      hostWidth: Math.round(rect.width),
      hostHeight: Math.round(rect.height),
      parentTag: parent ? parent.tagName : 'none',
      parentClass: parent && typeof parent.className === 'string' ? parent.className : '',
      parentId: parent && parent.id ? parent.id : '',
      scriptParentTag: loader.parentElement ? loader.parentElement.tagName : 'none'
    };
    report.checks.pageSourceLoaded = !!pageContent;
    report.checks.embeddedMainContentFound = !!content;
    report.checks.navbarFound = !!nav;
    report.checks.forcedThemeStyleExists = !!shadow.querySelector('style[data-diag-forced-theme]');
    report.checks.contentInlineBackground = content ? content.style.getPropertyValue('background-color') : 'NO #content';
    report.checks.contentInlinePriority = content ? content.style.getPropertyPriority('background-color') : '';
    report.checks.hostInlineBackground = host.style.backgroundColor;
    report.checks.googleSitesBodyIsWhite = !!document.body && getComputedStyle(document.body).backgroundColor === 'rgb(255, 255, 255)';
    report.checks.myinstantsMainContentIsWhite = !!content && getComputedStyle(content).backgroundColor === 'rgb(255, 255, 255)';
    report.checks.pageWrapperIsWhite = !!pageContent && getComputedStyle(pageContent).backgroundColor === 'rgb(255, 255, 255)';
    render();
  }

  const copyButton = makeButton('Copy diagnostic report', async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(report, null, 2));
      copyButton.textContent = 'Copied';
    } catch (e) {
      report.notes.push('Clipboard copy failed: ' + (e.message || String(e)));
      render();
    }
  });
  const refreshButton = makeButton('Refresh measurements', refreshMeasurements);
  buttons.append(copyButton, refreshButton);
  panel.append(heading, stageLine, pre, buttons);
  shadow.appendChild(panel);

  function addError(where, error) {
    const message = error && error.message ? error.message : String(error);
    report.errors.push({where, message, at:new Date().toISOString()});
    render();
  }
  window.addEventListener('error', event => {
    addError('window error', event.message || 'Unknown window error');
  });
  window.addEventListener('unhandledrejection', event => {
    addError('unhandled promise rejection', event.reason || 'Unknown rejection');
  });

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

  async function start() {
    try {
      setStage('fetching index.html from GitHub');
      const response = await fetch(PAGE_URL + '?diagnostic=' + Date.now(), {mode:'cors',cache:'no-store'});
      report.checks.pageHttpStatus = response.status;
      if (!response.ok) throw new Error('index.html request failed with HTTP ' + response.status);
      const source = await response.text();
      report.checks.pageSourceCharacters = source.length;

      const parsed = new DOMParser().parseFromString(source, 'text/html');
      report.checks.sourceHasDarkThemeStyle = !!parsed.querySelector('#myinstants-forced-dark-theme');
      report.checks.sourceHasInlineBodyDarkStyle = /<body[^>]*background:#222/i.test(source);
      report.checks.sourceHasMainContentDarkStyle = /id=["']content["'][^>]*background:#15202b/i.test(source);

      const pageContent = document.createElement('div');
      pageContent.className = 'myinstants-embed-content';
      pageContent.style.cssText = 'display:block!important;width:100%!important;min-height:700px!important;background-color:#222!important;color:#e1e1e1!important;color-scheme:dark!important;';

      const styleElements = [];
      parsed.head.querySelectorAll('style').forEach((original, index) => {
        const style = document.createElement('style');
        style.textContent = scopeStylesheet(original.textContent || '');
        style.dataset.diagSourceStyle = String(index);
        styleElements.push(style);
        shadow.appendChild(style);
      });
      report.checks.stylesheetsFoundInSource = styleElements.length;
      report.checks.sourceForcedStyleLoaded = styleElements.some(s => s.textContent.includes('color-scheme:dark'));

      const forcedTheme = document.createElement('style');
      forcedTheme.dataset.diagForcedTheme = 'true';
      forcedTheme.textContent = ':host{display:block!important;min-height:700px!important;background-color:#222!important;color:#e1e1e1!important;color-scheme:dark!important}.myinstants-embed-content{display:block!important;width:100%!important;min-height:700px!important;background-color:#222!important;color:#e1e1e1!important}#content{background-color:#15202b!important;color:#e1e1e1!important;min-height:100vh!important}.bg-bar,footer{background-color:#1e2732!important;color:#e1e1e1!important}';
      shadow.appendChild(forcedTheme);

      Array.from(parsed.body.childNodes).forEach(node => {
        if (node.nodeType === 1 && node.tagName === 'SCRIPT') return;
        pageContent.appendChild(document.importNode(node, true));
      });
      pageContent.insertBefore(panel, pageContent.firstChild);
      shadow.replaceChildren(...styleElements, forcedTheme, pageContent);

      const content = pageContent.querySelector('#content');
      const nav = pageContent.querySelector('.bg-bar');
      const footer = pageContent.querySelector('footer');
      if (content) {
        content.style.setProperty('background-color','#15202b','important');
        content.style.setProperty('color','#e1e1e1','important');
        content.style.setProperty('min-height','100vh','important');
      } else {
        report.notes.push('The imported source does not contain an element with id="content".');
      }
      if (nav) nav.style.setProperty('background-color','#1e2732','important');
      if (footer) footer.style.setProperty('background-color','#1e2732','important');

      report.checks.mainContentInlineStyleApplied = !!content && content.style.getPropertyValue('background-color') === '#15202b';
      report.checks.forcedThemeRulePresentAfterSourceStyles = shadow.lastElementChild === pageContent && !!forcedTheme.parentNode;
      report.checks.shadowRootCreated = !!host.shadowRoot;
      setStage('page markup and styles mounted');

      refreshMeasurements();
      await new Promise(resolve => setTimeout(resolve, 300));
      refreshMeasurements();
      await new Promise(resolve => setTimeout(resolve, 1200));
      refreshMeasurements();

      setStage('loading MyInstants app.js');
      const appScript = document.createElement('script');
      appScript.src = APP_URL + '?diagnostic=1';
      appScript.async = false;
      appScript.__myinstantsRoot = shadow;
      appScript.addEventListener('load', () => {
        report.checks.appScriptLoaded = true;
        setStage('app.js loaded — diagnostics active');
        refreshMeasurements();
      });
      appScript.addEventListener('error', () => {
        report.checks.appScriptLoaded = false;
        addError('app.js script load', 'Could not load ' + appScript.src);
        setStage('app.js failed to load');
      });
      document.head.appendChild(appScript);
      window.setTimeout(() => {
        refreshMeasurements();
        if (!report.checks.appScriptLoaded) report.notes.push('app.js has not reported a load event after 5 seconds.');
        render();
      }, 5000);
    } catch (error) {
      addError('diagnostic startup', error);
      setStage('diagnostic startup failed');
    }
  }

  setStage('diagnostic script loaded');
  start();
})();