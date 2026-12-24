// Build-time only: scripts/prerender.mjs imports the SSR bundle of this file
// (vite build --ssr) and renders each route to static HTML, so search engines
// and AI fetchers see the real page content without running JavaScript.
import React from "react";
import { renderToString } from "react-dom/server";
import { App } from "./main.jsx";

export function render(path) {
  return renderToString(
    <React.StrictMode>
      <App path={path} />
    </React.StrictMode>
  );
}
