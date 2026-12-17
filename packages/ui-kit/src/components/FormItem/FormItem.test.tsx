import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Input } from '../Input/Input';
import { FormItem } from './FormItem';

describe('FormItem labels', () => {
  it('associates a generated label with an Input control', () => {
    const markup = renderToStaticMarkup(<FormItem label="Name"><Input /></FormItem>);
    const id = markup.match(/<input[^>]*\sid="([^"]+)"/)?.[1];
    expect(id).toBeTruthy();
    expect(markup).toContain(`for="${id}"`);
  });

  it('preserves an existing control ID', () => {
    const markup = renderToStaticMarkup(
      <FormItem label="City"><select id="city"><option>Москва</option></select></FormItem>,
    );
    expect(markup).toContain('for="city"');
    expect(markup).toMatch(/<select[^>]*\sid="city"/);
  });
});
