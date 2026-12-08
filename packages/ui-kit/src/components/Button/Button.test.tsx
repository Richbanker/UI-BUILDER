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

describe('Button loading behavior', () => {
  it('disables the button and exposes its busy state while loading', () => {
    const markup = renderToStaticMarkup(<Button isLoading>Save</Button>);

    expect(markup).toMatch(/<button[^>]*disabled/);
    expect(markup).toMatch(/<button[^>]*aria-busy="true"/);
    expect(markup).toContain('Loading...');
  });

  it('keeps an explicitly disabled button disabled when idle', () => {
    const markup = renderToStaticMarkup(<Button disabled>Save</Button>);

    expect(markup).toMatch(/<button[^>]*disabled/);
    expect(markup).not.toContain('aria-busy="true"');
    expect(markup).toContain('Save');
  });

  it('does not mark an ordinary idle button as busy or disabled', () => {
    const markup = renderToStaticMarkup(<Button>Save</Button>);

    expect(markup).not.toMatch(/<button[^>]*disabled/);
    expect(markup).not.toContain('aria-busy="true"');
  });

  it('preserves an explicit busy state when isLoading is not set', () => {
    const markup = renderToStaticMarkup(<Button aria-busy>Save</Button>);

    expect(markup).toMatch(/<button[^>]*aria-busy="true"/);
  });
});
