// Run with node --test tests/live-reading.mjs and an external Playwright install.
// PLAYWRIGHT_PATH can point at its index.mjs. No dependency is needed by MDView.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, writeFile, copyFile, rm, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';

const { chromium, webkit } = await import(process.env.PLAYWRIGHT_PATH || 'playwright');
for (const engine of [chromium, webkit]) test(engine.name(), async t => {
    const dir = await mkdtemp(join(tmpdir(), 'mdview-'));
    t.after(() => rm(dir, { recursive: true, force: true }));
    for (const name of ['open', 'xdg-open']) await symlink('/usr/bin/true', join(dir, name));
    const socket = createServer().listen(0, '127.0.0.1');
    await once(socket, 'listening');
    const { port } = socket.address();
    socket.close();
    const file = join(dir, 'note.md');
    await copyFile('demo/demo-image.png', join(dir, 'demo-image.png'));
    const demo = await readFile('demo/demo.md', 'utf8');
    const save = text => writeFile(file, text);
    await save(demo);
    let server;
    async function start() {
        server = spawn(process.execPath, ['server.js', '--port', port, '--root', dir], {
            env: { ...process.env, PATH: dir + ':' + process.env.PATH }
        });
        await once(server.stdout, 'data');
    }
    t.after(() => server?.kill());
    await start();
    const browser = await engine.launch();
    t.after(() => browser.close());
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    page.setDefaultTimeout(7500);
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    const one = selector => page.locator(selector).first();
    const wait = selector => one(selector).waitFor({ state: 'attached' });
    const top = selector => one(selector).evaluate(el => el.getBoundingClientRect().top);
    const scroll = () => one('#content').evaluate(el => el.scrollTop);
    await page.goto('http://127.0.0.1:' + port + '/view?path=' + encodeURIComponent(file) + '#code-highlighting');
    await wait('#live-status.live');
    assert.equal(await one('#live-status').innerText(), 'Live');
    assert.equal(await page.locator('.recent').count(), 0);
    assert.equal(await page.locator('.katex').count(), 4);
    assert.equal(await page.locator('.mermaid svg').count(), 2);
    assert.equal(await one('#toc-list [aria-current]').innerText(), 'Code Highlighting');
    await one('#toc-list a[href="#tables"]').click();
    await wait('#toc-list a[href="#tables"][aria-current]');
    const position = await top('#tables');
    assert.equal(await top('#header'), 0);
    const changed = demo.replace('## Features Overview', 'A new introduction.\n\n## Features Overview')
        .replace('Python example:', 'Our Python example:');
    await save(changed);
    await wait('#markdown-content p.recent');
    assert.ok(Math.abs(await top('#tables') - position) <= 2);
    assert.equal(await page.locator('#markdown-content > .recent').count(), 2);
    assert.equal(await page.locator('#toc-list .recent').count(), 2);
    assert.equal(await page.locator('.katex').count(), 4);
    assert.equal(await page.locator('.mermaid svg').count(), 2);
    assert.match(await one('#live-status').innerText(), /Updated/);
    await save(demo);
    await page.getByText('A new introduction.').waitFor({ state: 'detached' });
    assert.ok(Math.abs(await top('#tables') - position) <= 2);
    // A short last section must have room to scroll above the window edge.
    await one('#toc-list a[href="#conclusion"]').click();
    await wait('#toc-list a[href="#conclusion"][aria-current]');
    const clearance = () => page.evaluate(() => {
        const pane = document.querySelector('#content');
        const last = document.querySelector('#markdown-content').lastElementChild;
        return (pane.getBoundingClientRect().bottom - last.getBoundingClientRect().bottom) / pane.clientHeight;
    });
    assert.ok(await clearance() >= 0.4);
    assert.equal(await top('#header'), 0);

    // Moving away from the end releases live following, even if the last line is visible.
    const end = await scroll();
    await page.mouse.move(800, 480);
    await page.mouse.wheel(0, -160);
    await page.waitForFunction(y => document.querySelector('#content').scrollTop < y - 80, end);
    const away = await scroll();
    await save(demo + '\n\nReading above the end.');
    await page.getByText('Reading above the end.').waitFor();
    assert.ok(Math.abs(await scroll() - away) <= 2);

    await one('[aria-label="Toggle Table of Contents"]').click();
    await one('#content').evaluate(el => el.scrollTop = el.scrollHeight);
    await save(demo + '\n\nMore writing.');
    await page.getByText('More writing.').waitFor();
    assert.ok(await page.evaluate(() => atEnd()));
    assert.equal(await one('#toc-sidebar').isVisible(), false);
    const same = await one('#markdown-content h1').elementHandle();
    await page.evaluate(() => window.refreshContent());
    assert.ok(await same.evaluate(node => node.isConnected));
    assert.ok(await page.evaluate(() => atEnd()));
    await one('[aria-label="Toggle Dark Mode"]').click();
    for (const selector of ['.mermaid svg', '.mermaid:last-of-type svg', '#markdown-content img']) {
        const media = one(selector);
        await media.scrollIntoViewIfNeeded();
        const before = await scroll();
        if (selector.includes('img')) await media.press('Enter');
        else await media.click();
        await wait('#inspect[open]');
        await page.keyboard.press('+');
        await page.keyboard.press('ArrowLeft');
        assert.match(await one('#stage > *').evaluate(el => el.style.transform), /48px.*scale\(1.25\)/);
        await one('[data-key="0"]').click();
        await page.keyboard.press('Escape');
        await one('#inspect').waitFor({ state: 'hidden' });
        assert.equal(await scroll(), before);
    }
    server.kill();
    await once(server, 'exit');
    await wait('#live-status.reconnecting');
    await save(demo + '\n\nWhile offline.');
    await start();
    await page.getByText('While offline.').waitFor();
    await wait('#live-status.live');
    const repeated = Array.from({length: 60}, (_, i) =>
        '## Section ' + i + '\n\nPending.\n\nDetails ' + i + '.\n\n').join('');
    await save(repeated);
    await wait('#section-20');
    await page.reload();
    await wait('#live-status.live');
    const anchor = '#section-20 + p';
    await one(anchor).evaluate(el => {
        const pane = document.querySelector('#content');
        pane.scrollTop += el.getBoundingClientRect().top - pane.getBoundingClientRect().top;
    });
    const y = await top(anchor);
    await save('## New section\n\nPending.\n\n' + repeated);
    await wait('#new-section');
    assert.ok(Math.abs(await top(anchor) - y) <= 2);
    assert.deepEqual(await page.locator('#toc-list .recent').allTextContents(), ['New section']);
    await one('#content').evaluate(el => el.scrollTop = 0);
    await page.setViewportSize({ width: 390, height: 800 });
    await page.waitForFunction(() => getComputedStyle(document.querySelector('#content')).flexDirection === 'column');
    assert.ok(await one('#header').evaluate(el => el.offsetHeight < 130));
    await page.reload();
    await wait('#live-status.live');
    await one('#content').evaluate(el => el.scrollTop = el.scrollHeight);
    assert.ok(await clearance() >= 0.4);
    await one('[aria-label="Toggle Table of Contents"]').click();
    assert.ok(await one('#toc-sidebar').evaluate(el => el.offsetHeight > 120));
    await one('#file-input').setInputFiles({name:'quick.md',mimeType:'text/markdown',buffer:Buffer.from('# Static')});
    await wait('#live-status.static');
    await save('# Another document');
    assert.equal(await one('#markdown-content h1').innerText(), 'Static');
    await one('#file-input').setInputFiles({name:'second.md',mimeType:'text/markdown',buffer:Buffer.from('# Second')});
    await page.waitForURL('**/view?name=second.md');
    await page.goBack();
    await page.reload();
    await wait('#live-status.static');
    assert.equal(await one('#file-name').innerText(), 'quick.md');
    assert.equal(await one('#markdown-content h1').innerText(), 'Static');
    assert.deepEqual(errors, []);
});
