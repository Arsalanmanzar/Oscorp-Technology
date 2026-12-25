import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { AppLayout } from './App';
export { getRouteSEO, renderSeoHeadTags } from './seo';

export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <AppLayout />
    </StaticRouter>
  );
}
