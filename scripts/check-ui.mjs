import assert from 'node:assert/strict';
import { writeFile, mkdtemp, mkdir, rm, readdir } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { once } from 'node:events';

const base = process.env.YODATA_URL || 'http://127.0.0.1:3000';
const artifactPath = '/tmp/yodata-qa';
await mkdir(artifactPath, { recursive: true });
const profile = await mkdtemp('/tmp/yodata-chrome-');
const chrome = spawn('google-chrome', ['--headless=new', '--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu', '--disable-background-networking', '--disable-extensions', '--no-first-run', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
process.on('exit', () => chrome.kill());
const browserUrl = await new Promise((resolve, reject) => {
  let output = '';
  const timer = setTimeout(() => reject(new Error('Chrome startup timeout')), 15000);
  chrome.once('error', error => { clearTimeout(timer); reject(error); });
  chrome.stderr.on('data', chunk => {
    output += chunk;
    const match = output.match(/DevTools listening on (ws:\/\/[^\s]+)/);
    if (match) { clearTimeout(timer); resolve(match[1]); }
  });
});
const endpoint = 'http://127.0.0.1:' + new URL(browserUrl).port;
const tab = await fetch(endpoint + '/json/new?about:blank', { method: 'PUT' }).then(r => r.json());
const socket = new WebSocket(tab.webSocketDebuggerUrl);
await once(socket, 'open');
let sequence = 0;
const pending = new Map();
const errors = [];
const evidence = [];
socket.addEventListener('message', ({ data }) => {
  const message = JSON.parse(data);
  if (message.id) {
    const callbacks = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) callbacks.reject(new Error(JSON.stringify(message.error)));
    else callbacks.resolve(message.result);
  } else if (message.method === 'Runtime.exceptionThrown') {
    errors.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text);
  } else if (message.method === 'Log.entryAdded' && message.params.entry.level === 'error') errors.push(message.params.entry.text);
});
function send(method, params = {}) {
  const id = ++sequence;
  return new Promise((resolve, reject) => { pending.set(id, { resolve, reject }); socket.send(JSON.stringify({ id, method, params })); });
}
async function evaluate(expression) {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true, userGesture: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  return result.result.value;
}
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
async function viewport(width, height = 960) {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  await pause(180);
}
async function screenshot(name, fullPage = false) {
  const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: fullPage, ...(fullPage ? { clip: { x: 0, y: 0, width: await evaluate('innerWidth'), height: await evaluate('document.documentElement.scrollHeight'), scale: 1 } } : {}) });
  await writeFile(`${artifactPath}/${name}.png`, Buffer.from(data, 'base64'));
}
async function key(key, code, value, modifiers = 0) {
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode: value, modifiers, ...(key === 'Enter' ? { text: '\r' } : key === ' ' ? { text: ' ' } : {}) });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: value, modifiers });
  await pause(30);
}
async function click(selector) {
  await evaluate(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'center',behavior:'instant'})`);
  const point = await evaluate(`(() => {const r=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()`);
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', ...point, button: 'left', clickCount: 1 });
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', ...point, button: 'left', clickCount: 1 });
}
function pass(message) { evidence.push(message); console.log('PASS:', message); }
async function scene(index) {
  await evaluate(`window.scrollTo({top:document.querySelectorAll('.story-step')[${index}].getBoundingClientRect().top+scrollY-innerHeight*.25,behavior:'instant'})`);
  await pause(220);
  const opacities = await evaluate("[...document.querySelectorAll('.story-panel')].map(n=>Number(getComputedStyle(n).opacity))");
  assert.ok(opacities[index] > .95, `scene ${index} must be visible: ${opacities}`);
  assert.ok(opacities.every((v,i) => i === index || v < .05), `other scenes must be hidden: ${opacities}`);
}

try {
  await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'dark' }] });
  await viewport(1440);
  await send('Page.navigate', { url: base });
  for (let i = 0; i < 80; i++) {
    if (await evaluate("document.readyState==='complete' && !!document.querySelector('h1')")) break;
    await pause(200);
  }
  await pause(500);
  assert.equal(await evaluate("document.querySelectorAll('.story-step').length"), 4, 'four distinct service chapters');
  assert.equal(await evaluate("document.querySelectorAll('.service-item').length"), 6);
  assert.equal(await evaluate("document.querySelectorAll('h1').length"), 1);
  assert.equal(await evaluate("document.querySelectorAll('.theme-toggle').length"), 1, 'a keyboard-accessible theme control must exist');
  assert.equal(await evaluate("getComputedStyle(document.querySelector('.brand-mark')).backgroundColor"), 'rgba(0, 0, 0, 0)', 'logo wrapper must be transparent');
  const duplicateIds = await evaluate("[...document.querySelectorAll('[id]')].map(n=>n.id).filter((id,i,ids)=>ids.indexOf(id)!==i)");
  assert.deepEqual(duplicateIds, [], 'document IDs must be unique');
  assert.deepEqual(await evaluate("[...document.querySelectorAll('a[href^=\"#\"]')].map(a=>a.hash.slice(1)).filter(id=>!document.getElementById(id))"), []);
  assert.equal(await evaluate("document.querySelector('.scroll-story').dataset.scrollMode"), 'native');
  const bounds = await evaluate(`(() => {
    const host=document.querySelector('.story-panels').getBoundingClientRect();
    return [...document.querySelectorAll('.story-panel')].map(panel=>{
      const animation=panel.getAnimations()[0];
      animation.cancel();
      const visual=panel.firstElementChild.getBoundingClientRect();
      const caption=panel.lastElementChild.getBoundingClientRect();
      return {visualBottom:visual.bottom-host.top,captionBottom:caption.bottom-host.top,height:host.height};
    });
  })()`);
  assert.ok(bounds.every(b=>b.visualBottom<=b.height+1&&b.captionBottom<=b.height+1), 'pinned scenes and captions must fit: '+JSON.stringify(bounds));
  // Reconfigure after the geometry probe cancelled animations.
  await viewport(1441); await viewport(1440);
  pass('every pinned visual and caption fits the workspace');
  await screenshot('hero-1440');
  for (const index of [0, 1, 2, 3, 2, 0, 3]) await scene(index);
  pass('native scroll: four scenes, reverse scrolling and direct jumps');
  // At a transition the animation must have fractional progress, not a discrete reveal.
  const transition = await evaluate(`(() => {
    const node=document.querySelector('.scroll-story');
    const second=node.querySelectorAll('.story-step')[1];
    window.scrollTo({top:second.getBoundingClientRect().top+scrollY-innerHeight*.5,behavior:'instant'});
    return true;
  })()`);
  assert.ok(transition);
  await pause(200);
  const blend = await evaluate("[...document.querySelectorAll('.story-panel')].map(n=>Number(getComputedStyle(n).opacity))");
  assert.ok(blend.some(n=>n>.05&&n<.95), 'scene transition must interpolate: ' + blend);
  await scene(1); await screenshot('story-statistics');
  await scene(2); await screenshot('story-model');
  const slidePosition = await evaluate(`(() => {
    const target=document.querySelector('.services-section .section-heading');
    const r=target.getBoundingClientRect();
    const shift=new DOMMatrixReadOnly(getComputedStyle(target).transform).m42;
    return {top:r.top+scrollY-shift,height:r.height};
  })()`);
  for (const fraction of [.2, 1.2, .2]) {
    await evaluate(`window.scrollTo({top:${slidePosition.top}-innerHeight+${slidePosition.height}*${fraction},behavior:'instant'})`);
    await pause(160);
    const shift = await evaluate("new DOMMatrixReadOnly(getComputedStyle(document.querySelector('.services-section .section-heading')).transform).m42");
    if(fraction<1)assert.ok(shift>3&&shift<32,'sliding must interpolate when entering: '+shift);
    else assert.ok(Math.abs(shift)<.1,'sliding must finish at its natural position: '+shift);
  }
  pass('section sliding follows scroll continuously and replays when scrolling back');
  await evaluate("window.scrollTo({top:0,behavior:'instant'})");
  await screenshot('page-1440', true);

  for (let i = 0; i < 6; i++) {
    const selector = `.service-item:nth-child(${i + 1}) summary`;
    await click(selector);
    assert.equal(await evaluate(`document.querySelectorAll('.service-item')[${i}].open`), true);
    await evaluate(`document.querySelector(${JSON.stringify(selector)}).focus()`);
    await key('Enter', 'Enter', 13);
    assert.equal(await evaluate(`document.querySelectorAll('.service-item')[${i}].open`), false);
    pass(`service ${i + 1}: click opens, Enter closes`);
  }
  for (let i = 0; i < 5; i++) {
    await click(`.faq-item:nth-child(${i + 1}) summary`);
    assert.equal(await evaluate(`document.querySelectorAll('.faq-item')[${i}].open`), true);
    await key(' ', 'Space', 32);
    assert.equal(await evaluate(`document.querySelectorAll('.faq-item')[${i}].open`), false);
    pass(`FAQ ${i + 1}: click opens, Space closes`);
  }

  const anchorCount = await evaluate("document.querySelectorAll('a[href^=\"#\"]').length");
  for (let i = 0; i < anchorCount; i++) {
    const result = await evaluate(`(() => {const a=document.querySelectorAll('a[href^="#"]')[${i}];a.click();return {hash:a.hash,actual:location.hash,label:a.textContent.trim()}})()`);
    assert.equal(result.actual, result.hash);
    pass(`anchor ${result.label}: ${result.hash}`);
  }
  const external = await evaluate("[...document.querySelectorAll('a[target=\"_blank\"]')].map(a=>({href:a.href,label:a.textContent.trim()}))");
  await evaluate("document.querySelectorAll('.service-item').forEach(d=>d.open=true)");
  for (let i = 0; i < external.length; i++) {
    const before = new Set((await send('Target.getTargets')).targetInfos.map(t => t.targetId));
    const result = await evaluate(`(() => {const a=document.querySelectorAll('a[target="_blank"]')[${i}];a.click();return {rel:a.rel,href:a.href}})()`);
    assert.ok(result.rel.includes('noopener') && result.rel.includes('noreferrer'));
    const url = new URL(result.href);
    if (url.hostname === 'wa.me') { assert.equal(url.pathname, '/6285189345001'); assert.ok(url.searchParams.get('text').startsWith('Halo YOData,')); }
    await pause(80);
    const popup = (await send('Target.getTargets')).targetInfos.find(t => t.type === 'page' && !before.has(t.targetId));
    assert.ok(popup, 'external control opens tab: ' + external[i].label);
    await send('Target.closeTarget', { targetId: popup.targetId });
    pass(`external ${external[i].label}: opens ${url.hostname}${url.pathname}`);
  }
  const downloads = await evaluate("[...document.querySelectorAll('a[download]')].map(a=>a.getAttribute('href'))");
  assert.equal(downloads.length, 5);
  await mkdir(profile + '/downloads');
  await send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: profile + '/downloads' });
  for (let i = 0; i < downloads.length; i++) {
    assert.equal((await fetch(base + downloads[i])).status, 200);
    await evaluate(`document.querySelectorAll('a[download]')[${i}].click()`);
    pass(`download ${downloads[i]}: HTTP 200 and download activated`);
  }
  for(let i=0;i<30;i++){if((await readdir(profile+'/downloads')).filter(n=>n.endsWith('.csv')).length===5)break;await pause(100);}
  assert.equal((await readdir(profile+'/downloads')).filter(n=>n.endsWith('.csv')).length,5);
  await evaluate("document.querySelectorAll('details').forEach(d=>d.open=false)");

  for (const theme of ['dark','light']) {
    await click('.theme-toggle');
    if(await evaluate('document.documentElement.dataset.theme')!==theme)await click('.theme-toggle');
    assert.equal(await evaluate('document.documentElement.dataset.theme'),theme);
    assert.equal(await evaluate("document.querySelector('.theme-toggle').getAttribute('aria-pressed')"),String(theme==='light'));
    assert.equal(await evaluate('localStorage.getItem("yodata-theme")'),theme);
    const contrastFailures = await evaluate(`(() => {
    const rgb = value => (value.match(/[\\d.]+/g)||[]).map(Number);
    const luminance = color => color.slice(0,3).map(c=>{c/=255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4}).reduce((n,c,i)=>n+c*[.2126,.7152,.0722][i],0);
    return [...document.querySelectorAll('body *')].filter(n=>[...n.childNodes].some(c=>c.nodeType===3&&c.textContent.trim())&&n.getBoundingClientRect().height>0).flatMap(n=>{
      const s=getComputedStyle(n); if(s.visibility==='hidden'||s.display==='none')return [];
      let parent=n,bg;
      while(parent){const c=rgb(getComputedStyle(parent).backgroundColor);if(c.length>=3&&(c.length===3||c[3]===1)){bg=c;break}parent=parent.parentElement}
      if(!bg)return [];
      const fg=rgb(s.color);if(fg.length<3)return [];
      const a=luminance(fg),b=luminance(bg),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
      const large=parseFloat(s.fontSize)>=24||(parseFloat(s.fontSize)>=18.66&&parseInt(s.fontWeight)>=700);
      return ratio+0.01<(large?3:4.5)?[{text:n.textContent.trim().slice(0,55),ratio,color:s.color}]:[];
    });
  })()`);
    assert.deepEqual(contrastFailures, [], `${theme} text contrast`);
    pass(`${theme}: toggle state, saved preference and computed text contrast pass`);

  for (const width of [320, 360, 390, 600, 768, 1024, 1100, 1280, 1440]) {
    await viewport(width);
    assert.ok(await evaluate('document.documentElement.scrollWidth<=innerWidth'), 'page overflow at ' + width);
    await evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)");
    assert.ok(await evaluate('document.documentElement.scrollWidth<=innerWidth'), 'expanded content overflow at ' + width);
    assert.ok(await evaluate("[...document.querySelectorAll('.site-header a,.site-header button')].filter(n=>n.getBoundingClientRect().height>0).every(n=>{const r=n.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.height>=44})"), 'header targets must fit at '+width);
    assert.ok(await evaluate("[...document.querySelectorAll('.process-list li > span')].every(n=>{const range=document.createRange();range.selectNodeContents(n);const rects=[...range.getClientRects()];return rects.every(r=>Math.abs(r.top-rects[0].top)<1)})"), 'process numbers must stay on one line at '+width);
    await evaluate("document.querySelectorAll('details').forEach(d=>d.open=false)");
    if ([360, 768, 1440].includes(width)) {await evaluate("window.scrollTo({top:0,behavior:'instant'})");await screenshot(`${theme}-page-${width}`,true);}
    pass(`${theme} responsive ${width}px: closed and expanded content without overflow`);
  }
  }
  await send('Page.reload'); await pause(650);
  assert.equal(await evaluate('document.documentElement.dataset.theme'),'light','saved light theme survives reload');
  await evaluate("localStorage.removeItem('yodata-theme')");
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] });
  await send('Page.reload'); await pause(650);
  assert.equal(await evaluate('document.documentElement.dataset.theme'),'light','system light preference is used without a saved choice');
  const blockedStorage=await send('Page.addScriptToEvaluateOnNewDocument',{source:"Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Blocked','SecurityError')}})"});
  await send('Page.reload'); await pause(650);
  await click('.theme-toggle');
  assert.equal(await evaluate('document.documentElement.dataset.theme'),'dark','toggle still works without localStorage');
  await send('Page.removeScriptToEvaluateOnNewDocument',{identifier:blockedStorage.identifier});
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'dark' }] });
  await send('Page.reload'); await pause(650);
  assert.equal(await evaluate('document.documentElement.dataset.theme'),'dark');
  await evaluate("document.querySelector('.theme-toggle').focus()");await key('Enter','Enter',13);
  assert.equal(await evaluate('document.documentElement.dataset.theme'),'light');
  await key(' ','Space',32);
  assert.equal(await evaluate('document.documentElement.dataset.theme'),'dark');
  pass('theme survives reload, follows system on first visit, works without storage, and toggles with Enter/Space');
  await viewport(390);
  await evaluate("window.scrollTo({top:0,behavior:'instant'})");
  await click('.menu-toggle');
  assert.equal(await evaluate("document.querySelector('.menu-toggle').getAttribute('aria-expanded')"), 'true');
  await key('Escape', 'Escape', 27);
  assert.equal(await evaluate("document.querySelector('.menu-toggle').getAttribute('aria-expanded')"), 'false');
  assert.equal(await evaluate("document.activeElement.classList.contains('menu-toggle')"), true);
  await key('Tab', 'Tab', 9);
  assert.equal(await evaluate("document.activeElement.closest('.hero')!==null"), true);
  await key('Tab', 'Tab', 9, 8);
  assert.equal(await evaluate("document.activeElement.classList.contains('menu-toggle')"), true);
  await click('.menu-toggle'); await click('.nav-links a');
  assert.equal(await evaluate("document.querySelector('.menu-toggle').getAttribute('aria-expanded')"), 'false');
  await key('Tab', 'Tab', 9);
  await evaluate("document.querySelector('.footer-links a[href*=\"tiktok\"]').focus()");
  assert.equal(await evaluate("getComputedStyle(document.activeElement).outlineStyle!=='none'"), true);
  pass('mobile menu opens, Escape restores focus, Tab/Shift+Tab work, navigation closes, TikTok has keyboard focus');

  for (const [width, size] of [[1440,'125%'],[390,'200%'],[1440,'200%']]) {
    await viewport(width); await evaluate(`document.documentElement.style.fontSize='${size}'`); await pause(250);
    assert.ok(await evaluate('document.documentElement.scrollWidth<=innerWidth'), `${size} text overflow at ${width}`);
    assert.equal(await evaluate("document.querySelector('.scroll-story').dataset.enhanced"), 'false');
    assert.ok(await evaluate("[...document.querySelectorAll('.inline-visual')].every(n=>n.getBoundingClientRect().height>100)"));
    await evaluate("document.documentElement.style.fontSize=''"); await pause(200);
  }
  await viewport(1440, 600);
  assert.equal(await evaluate("document.querySelector('.scroll-story').dataset.enhanced"), 'false');
  await viewport(1440);
  pass('125%/200% text and short viewports use complete inline figures');

  const fallback = await send('Page.addScriptToEvaluateOnNewDocument', { source: 'delete window.ViewTimeline' });
  await send('Page.reload'); await pause(750);
  assert.equal(await evaluate("document.querySelector('.scroll-story').dataset.scrollMode"), 'fallback');
  for (const i of [0, 1, 3, 0]) await scene(i);
  await send('Page.removeScriptToEvaluateOnNewDocument', { identifier: fallback.identifier });
  pass('ViewTimeline unavailable: scroll-driven fallback follows forward, backward and direct jumps');

  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] }); await pause(200);
  assert.equal(await evaluate("getComputedStyle(document.querySelector('.services-section .section-heading')).animationName"),'none','reduced motion disables section sliding');
  assert.equal(await evaluate("document.querySelector('.scroll-story').dataset.enhanced"), 'false');
  assert.ok(await evaluate("[...document.querySelectorAll('.inline-visual')].every(n=>n.getBoundingClientRect().height>100)"));
  await send('Emulation.setEmulatedMedia', { features: [] });
  await send('Emulation.setScriptExecutionDisabled', { value: true }); await send('Page.reload'); await pause(500);
  assert.ok(await evaluate("[...document.querySelectorAll('.inline-visual')].every(n=>n.getBoundingClientRect().height>100)"));
  assert.equal(await evaluate("document.querySelectorAll('.service-item').length"),6);
  pass('reduced motion and no JavaScript retain all four figures and six services');
  assert.deepEqual(errors, [], 'browser console/page errors');
  pass('no browser console or page errors');
  await writeFile(`${artifactPath}/results.json`, JSON.stringify({ base, evidence, errors }, null, 2));
} finally {
  await send('Emulation.setScriptExecutionDisabled', { value: false });
  await send('Page.close'); socket.close();
  if (chrome.exitCode === null) { const exited = once(chrome, 'exit'); chrome.kill(); await exited; }
  await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
