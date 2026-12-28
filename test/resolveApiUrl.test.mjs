import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveApiUrl, LIVE_API_URL, LIVE_DEMO_HOST } from '../src/config/resolveApiUrl.js';

const at = (hostname) => ({ hostname, origin: `https://${hostname}` });

test('a configured address wins everywhere', () => {
    assert.equal(resolveApiUrl('https://my.node/api/', at(LIVE_DEMO_HOST)), 'https://my.node/api');
});

test('our public demo keeps the live address', () => {
    assert.equal(resolveApiUrl(undefined, at(LIVE_DEMO_HOST)), LIVE_API_URL);
});

test('any other host never falls back to live', () => {
    for (const host of ['localhost', 'dev.example.org', 'staging.react.oportal.oasisomniverse.one'])
        assert.equal(resolveApiUrl('', at(host)), `https://${host}/api`);
});
