import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { AppShell } from "./shared/layout/AppShell";
import { HomePage } from "./modules/home/pages/HomePage";

// Usado somente no build (scripts/prerender.js) para entregar o conteúdo no HTML inicial.
export function render() {
  return renderToString(<StrictMode><AppShell><HomePage /></AppShell></StrictMode>);
}
