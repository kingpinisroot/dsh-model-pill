import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

test('dock reads the committed selection of its own session and releases its registrations', () => {
  let row, render, options, labels;
  const cleanup = [];
  runInNewContext(readFileSync('client.js', 'utf8'), {
    window: { __ModuleLoader__: { load(value) { row = value; } } },
  });
  const manifest = JSON.parse(readFileSync('package.json'));
  assert.equal(row.id, manifest.name);
  const stores = { first: {}, second: {} };
  row.factory(name => {
    assert.equal(name, 'react');
    return { createElement: (tag, props, text) => ({ tag, props, text }) };
  }).apply({
    modelDirectories: { directoryFor: id => ({ store: stores[id] }) },
    effect: fn => cleanup.push(fn()),
    locale: { register(ns, values) { labels = values; return () => { labels = null; }; } },
    slots: {
      inject(name, register) { assert.equal(name, 'conversation.composer.dock'); cleanup.push(register()); },
      register(opts, component) { options = opts; render = component; return () => { render = null; }; },
    },
  });
  for (const id of Object.keys(stores)) assert.equal(options.inject(id).hooks.directory, stores[id]);
  for (const file of readdirSync('locale')) {
    assert.equal(labels[file.split('.')[0]].label, JSON.parse(readFileSync('locale/' + file)).meta.title);
  }
  const current = { provider: 'custom/route', model: 'auto' };
  const display = (status, selection) => render({
    useDirectory: select => select({ status, current: selection, pending: { provider: 'other', model: 'new' } }),
    t: key => labels.de[key],
  });
  for (const status of ['loading', 'error', 'idle']) assert.equal(display(status, current), null);
  assert.equal(display('ready', null), null);
  for (const status of ['ready', 'selecting']) {
    const pill = display(status, current);
    assert.equal(pill.text, 'custom/route / auto');
    assert.equal(pill.props.title, labels.de.label + ' · ' + pill.text);
  }
  cleanup.reverse().forEach(dispose => dispose());
  assert.equal(render, null);
  assert.equal(labels, null);
});
