import { describe, it, expect } from 'vitest';
import { renderJsonValue } from '../../src/html/jsonViewer';

describe('renderJsonValue', () => {
  it('renders null', () => {
    const html = renderJsonValue(null);
    expect(html).toContain('json-null');
    expect(html).toContain('null');
  });

  it('renders boolean true', () => {
    const html = renderJsonValue(true);
    expect(html).toContain('json-bool-true');
    expect(html).toContain('true');
  });

  it('renders boolean false', () => {
    const html = renderJsonValue(false);
    expect(html).toContain('json-bool-false');
    expect(html).toContain('false');
  });

  it('renders number', () => {
    const html = renderJsonValue(42);
    expect(html).toContain('json-number');
    expect(html).toContain('42');
  });

  it('renders short string', () => {
    const html = renderJsonValue('hello');
    expect(html).toContain('json-string');
    expect(html).toContain('hello');
  });

  it('renders long string with pre-wrap', () => {
    const long = 'a'.repeat(101);
    const html = renderJsonValue(long);
    expect(html).toContain('json-string-long');
  });

  it('renders date string', () => {
    const html = renderJsonValue('2026-01-15');
    expect(html).toContain('json-date');
    expect(html).toContain('Jan');
  });

  it('renders rate object', () => {
    const html = renderJsonValue({ value: 30, unit: 'bps' });
    expect(html).toContain('denna-rate');
    expect(html).toContain('30 bps');
  });

  it('renders amount object', () => {
    const html = renderJsonValue({ value: 1000000, currency: 'USD' });
    expect(html).toContain('denna-amount');
    expect(html).toContain('USD');
  });

  it('renders duration object', () => {
    const html = renderJsonValue({ value: 24, unit: 'months' });
    expect(html).toContain('denna-duration');
    expect(html).toContain('24 months');
  });

  it('renders address object', () => {
    const html = renderJsonValue({ value: '0xabcd', format: 'evm' });
    expect(html).toContain('json-address');
    expect(html).toContain('evm');
    expect(html).toContain('0xabcd');
  });

  it('renders primitive array as pills', () => {
    const html = renderJsonValue(['a', 'b', 'c']);
    expect(html).toContain('json-primitive-array');
    expect(html).toContain('json-primitive-item');
    expect(html).toContain('a');
    expect(html).toContain('b');
    expect(html).toContain('c');
  });

  it('renders empty array', () => {
    const html = renderJsonValue([]);
    expect(html).toContain('json-empty');
  });

  it('renders uniform object array as table', () => {
    const html = renderJsonValue([
      { name: 'Alpha', score: 10 },
      { name: 'Beta', score: 20 },
    ]);
    expect(html).toContain('<table');
    expect(html).toContain('name');
    expect(html).toContain('score');
    expect(html).toContain('Alpha');
    expect(html).toContain('Beta');
  });

  it('renders object as key-value pairs', () => {
    const html = renderJsonValue({ foo: 'bar', count: 5 });
    expect(html).toContain('json-key');
    expect(html).toContain('foo');
    expect(html).toContain('bar');
    expect(html).toContain('count');
    expect(html).toContain('5');
  });

  it('renders nested objects with indentation class', () => {
    const html = renderJsonValue({ outer: { inner: 'deep' } }, 0);
    expect(html).toContain('json-nested');
    expect(html).toContain('inner');
    expect(html).toContain('deep');
  });

  it('renders mixed array as indexed list', () => {
    const html = renderJsonValue([1, 'two', { three: 3 }]);
    expect(html).toContain('json-array-index');
    expect(html).toContain('0');
    expect(html).toContain('1');
    expect(html).toContain('two');
    expect(html).toContain('three');
  });

  it('escapes HTML in string values', () => {
    const html = renderJsonValue('<script>alert("xss")</script>');
    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;');
  });

  it('escapes HTML in object keys', () => {
    const html = renderJsonValue({ '<b>key</b>': 'val' });
    expect(html).not.toContain('<b>key</b>');
    expect(html).toContain('&lt;b&gt;');
  });
});
