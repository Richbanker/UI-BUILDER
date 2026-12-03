import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Button } from './Button';

describe('Button form behavior', () => {
  it('renders an action button without making it a submit control', () => {
    const markup = renderToStaticMarkup(<form><Button>Preview</Button></form>);

    expect(markup).toMatch(/<button[^>]*type="button"/);
  });

  it('preserves explicit form submit buttons', () => {
    const markup = renderToStaticMarkup(<form><Button type="submit">Save</Button></form>);

    expect(markup).toMatch(/<button[^>]*type="submit"/);
  });
});
