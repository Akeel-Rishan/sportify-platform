import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const [origin, chromePath, axePath, mode = 'development'] = process.argv.slice(2);
assert.match(origin ?? '', /^http:\/\/(?:127\.0\.0\.1|localhost):\d+$/);
assert.ok(mode === 'development' || mode === 'production');
assert.ok(chromePath);
const evidence = resolve('test-results/step15/english-only');
await mkdir(evidence, { recursive: true });
const browserProfile = await mkdtemp(join(evidence, 'chrome-'));
const chrome = spawn(
  chromePath,
  [
    '--headless=new',
    '--remote-debugging-address=127.0.0.1',
    '--remote-debugging-port=0',
    '--no-first-run',
    '--disable-background-networking',
    '--disable-component-update',
    `--user-data-dir=${browserProfile}`,
    'about:blank',
  ],
  { stdio: 'ignore', windowsHide: true },
);
let chromeError;
chrome.on('error', (error) => {
  chromeError = error;
});
let socket;
let nextId = 0;
const commands = new Map();
const browserErrors = [];
const externalRequests = new Set();
const headings = { home: 'Development Foundation', gallery: 'Component gallery' };
const legacyCookie = 'sportify_locale';

async function waitFor(check, label) {
  for (let attempt = 0; attempt < 150; attempt++) {
    const result = await check();
    if (result) return result;
    await delay(150);
  }
  throw new Error(`Timed out waiting for ${label}.`);
}

function send(method, params = {}) {
  const id = ++nextId;
  return new Promise((resolveCommand, reject) => {
    const timer = setTimeout(() => {
      commands.delete(id);
      reject(new Error(`Chromium command timed out: ${method}`));
    }, 30000);
    commands.set(id, (error, result) => {
      clearTimeout(timer);
      if (error) reject(new Error(`${method}: ${error.message}`));
      else resolveCommand(result);
    });
    socket.send(JSON.stringify({ id, method, params }));
  });
}

async function run(expression) {
  const result = await send('Runtime.evaluate', {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  if (result.exceptionDetails)
    throw new Error(result.exceptionDetails.exception?.description ?? 'Page evaluation failed.');
  return result.result.value;
}

async function ready(surface) {
  const title = headings[surface];
  await waitFor(
    () =>
      run(`document.documentElement.lang === 'en' &&
    document.querySelector('h1')?.textContent === ${JSON.stringify(title)} &&
    document.readyState === 'complete'`),
    surface,
  );
  assert.equal(
    await run("document.querySelector('.locale-form, .locale-options, [name=locale]')"),
    null,
  );
  await run('document.fonts.ready.then(() => true)');
  if (surface === 'gallery')
    await waitFor(
      () => run("document.querySelector('.example-form input[type=text]')?.matches(':enabled')"),
      'interactive demo',
    );
}

async function viewport(width, height) {
  await send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: false,
  });
}

async function keyboard(key, shift = false) {
  const keyCode = { Tab: 9, Enter: 13, Escape: 27, ' ': 32, ArrowRight: 39 }[key];
  const params = {
    key,
    code: key === ' ' ? 'Space' : key,
    modifiers: shift ? 8 : 0,
    windowsVirtualKeyCode: keyCode,
  };
  await send(
    'Input.dispatchKeyEvent',
    key === 'Enter'
      ? { ...params, type: 'keyDown', text: '\r', unmodifiedText: '\r' }
      : { ...params, type: 'rawKeyDown' },
  );
  await send('Input.dispatchKeyEvent', { ...params, type: 'keyUp' });
}

async function tabTo(selector) {
  for (let tab = 0; tab < 45; tab++) {
    if (await run(`document.activeElement?.matches(${JSON.stringify(selector)})`)) return;
    await keyboard('Tab');
  }
  throw new Error(`Keyboard focus did not reach ${selector}`);
}

async function snapshot(name) {
  const { data } = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: false,
  });
  await writeFile(join(evidence, name + '.png'), Buffer.from(data, 'base64'));
}

async function inspectTypography() {
  const { root } = await send('DOM.getDocument');
  const { nodeId } = await send('DOM.querySelector', { nodeId: root.nodeId, selector: 'h1' });
  const { fonts } = await send('CSS.getPlatformFontsForNode', { nodeId });
  assert.ok(
    fonts.some((font) => font.isCustomFont && font.familyName.includes('Manrope')),
    `Expected Manrope, got ${JSON.stringify(fonts)}`,
  );
}

async function inspectLayouts(surface) {
  for (const [size, width, height] of [
    ['desktop', 1366, 1000],
    ['tablet', 768, 900],
    ['phone', 360, 950],
  ]) {
    await viewport(width, height);
    await noPageOverflow();
    if (size !== 'tablet') await snapshot(`${surface}-${size}`);
  }
  await run("document.documentElement.style.fontSize = '200%'; true");
  await noPageOverflow();
  await run("document.documentElement.style.fontSize = ''; true");
}

async function noPageOverflow() {
  const overflows = await run(`(() => {
    const root = document.documentElement;
    if (root.scrollWidth === root.clientWidth) return [];
    return [[root.clientWidth, root.scrollWidth], ...[...document.querySelectorAll('body *')].filter(element => {
      const rect = element.getBoundingClientRect();
      return rect.right > root.clientWidth + 1 && !element.closest('.table-scroll');
    }).map(element => [element.tagName, element.className, Math.round(element.getBoundingClientRect().right)])];
  })()`);
  assert.deepEqual(overflows, []);
}

async function audit(source) {
  await run(source);
  const violations =
    await run(`axe.run({ runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } })
      .then(result => result.violations.map(({ id, nodes }) => ({
        id, nodes: nodes.map(({target, failureSummary}) => ({target, failureSummary}))
      })))`);
  assert.deepEqual(violations, []);
}

try {
  const port = await waitFor(async () => {
    if (chromeError) throw chromeError;
    if (chrome.exitCode !== null) throw new Error(`Chromium exited ${chrome.exitCode}.`);
    return readFile(join(browserProfile, 'DevToolsActivePort'), 'utf8').then(
      (file) => file.split('\n')[0],
      () => null,
    );
  }, 'Chromium DevTools');
  const targets = await fetch(`http://127.0.0.1:${port}/json/list`).then((response) =>
    response.json(),
  );
  const target = targets.find((entry) => entry.type === 'page');
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolveOpen, reject) => {
    socket.addEventListener('open', resolveOpen, { once: true });
    socket.addEventListener('error', reject, { once: true });
  });
  socket.addEventListener('message', ({ data }) => {
    const event = JSON.parse(data);
    if (event.id) {
      commands.get(event.id)?.(event.error, event.result);
      commands.delete(event.id);
    } else if (event.method === 'Runtime.exceptionThrown') {
      browserErrors.push(
        event.params.exceptionDetails.exception?.description ?? event.params.exceptionDetails.text,
      );
    } else if (event.method === 'Runtime.consoleAPICalled' && event.params.type === 'error') {
      browserErrors.push(event.params.args.map((arg) => arg.value ?? arg.description).join(' '));
    } else if (event.method === 'Network.requestWillBeSent') {
      const url = new URL(event.params.request.url);
      if (/^https?:$/.test(url.protocol) && url.origin !== origin) externalRequests.add(url.origin);
    }
  });
  await Promise.all(
    ['Page', 'Runtime', 'Network', 'DOM'].map((domain) => send(domain + '.enable')),
  );
  await send('CSS.enable');
  await viewport(1366, 950);
  await send('Page.navigate', { url: origin + '/' });
  await ready('home');
  const rendered = await fetch(origin + '/', {
    headers: { Cookie: legacyCookie + '=si', 'Accept-Language': 'ta,si;q=0.9' },
  });
  assert.equal(rendered.status, 200);
  const markup = await rendered.text();
  assert.match(markup, /<html lang="en"/);
  assert.ok(markup.includes(`>${headings.home}</h1>`));
  assert.equal(rendered.headers.get('set-cookie'), null);
  assert.equal((await fetch(origin + '/si')).status, 404);
  for (const asset of ['noto-sans-sinhala.woff2', 'noto-sans-tamil.woff2']) {
    assert.equal((await fetch(origin + '/fonts/' + asset)).status, 404);
  }

  if (mode === 'production') {
    assert.equal((await fetch(origin + '/foundation')).status, 404);
    assert.equal(await run('!!document.querySelector(\'a[href="/foundation"]\')'), false);
    console.log(
      'PASS production gallery 404, fixed English HTML, no preference cookie or legacy font assets',
    );
  } else {
    assert.ok(axePath);
    const axe = await readFile(axePath, 'utf8');
    await keyboard('Tab');
    assert.equal(await run("document.activeElement.matches('.skip-link')"), true);
    await keyboard('Enter');
    assert.equal(await run('document.activeElement.id'), 'content');
    await run('document.activeElement.blur(); window.scrollTo(0, 0); true');

    await inspectTypography();
    await audit(axe);
    await inspectLayouts('home');

    await send('Page.navigate', { url: origin + '/foundation' });
    await ready('gallery');
    await inspectTypography();
    await audit(axe);
    await inspectLayouts('gallery');
    assert.equal(
      await run(
        "document.querySelector('.table-scroll').scrollWidth > document.querySelector('.table-scroll').clientWidth",
      ),
      true,
    );
    await tabTo('button[aria-haspopup=dialog]');
    await keyboard('Enter');
    assert.equal(await run("document.activeElement.closest('dialog[open]') !== null"), true);
    // Chromium can pass through its own browser chrome at the focus boundary.
    for (const reverse of [false, true, true, false]) {
      await keyboard('Tab', reverse);
      assert.equal(
        await run(
          "document.activeElement === document.body || document.activeElement.closest('dialog[open]') !== null",
        ),
        true,
      );
    }
    await audit(axe);
    await snapshot('dialog-phone');
    await keyboard('Escape');
    assert.equal(
      await run(
        "document.querySelector('dialog[open]') === null && document.activeElement.matches('button[aria-haspopup=dialog]')",
      ),
      true,
    );

    await send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
    });
    assert.equal(
      await run("getComputedStyle(document.querySelector('.spinner')).animationName"),
      'none',
    );
    await tabTo('input[type=checkbox]');
    await keyboard(' ');
    assert.equal(await run("document.querySelector('input[type=checkbox]').checked"), false);
    await tabTo('input[type=radio]:checked');
    await keyboard('ArrowRight');
    assert.equal(await run("document.querySelector('input[type=radio]:checked').value"), 'compact');
    await tabTo('.example-form button[type=submit]');
    await keyboard('Enter');
    await waitFor(
      () =>
        run(`document.activeElement.getAttribute('aria-invalid') === 'true' &&
      document.activeElement.getAttribute('aria-describedby').split(' ').every(id => document.getElementById(id))`),
      'form error focus and associations',
    );
    await audit(axe);
    const sampleName = 'කමල් அருண் <example>';
    await send('Input.insertText', { text: sampleName });
    await keyboard('Enter');
    await waitFor(
      () =>
        run(`document.activeElement.textContent.includes(${JSON.stringify(sampleName)}) &&
        document.querySelector('.example-form example') === null`),
      'form success with Unicode text and no interpreted HTML',
    );
    await snapshot('unicode-form-phone');
    await tabTo('.alert.tone--danger .button');
    await keyboard('Enter');
    await waitFor(
      () => run("document.activeElement.textContent.includes('Example reloaded')"),
      'retry feedback focus',
    );
    assert.equal(await run("document.querySelector('button[aria-busy=true]').disabled"), true);
    await audit(axe);
    console.log(
      'PASS English SSR, Manrope, Unicode names, keyboard, dialog, feedback, 360/768/1366 layout, 200% text, reduced motion and 5 axe scans',
    );
  }
  const { cookies } = await send('Network.getCookies', { urls: [origin] });
  assert.ok(!cookies.some((cookie) => cookie.name === legacyCookie));
  assert.deepEqual(browserErrors, []);
  assert.deepEqual([...externalRequests], []);
} finally {
  socket?.close();
  chrome.kill();
}
