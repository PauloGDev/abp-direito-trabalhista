import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { AppShell } from "./shared/layout/AppShell";
import { HomePage } from "./modules/home/pages/HomePage";
import { applyBrand } from "./core/theme/applyBrand";
import { appConfig } from "./config/app.config";
import { projectData } from "./config/project.data";
import "./styles/index.css";
import "./styles/abp.css";

applyBrand({
  ...appConfig.brand,
  colors: {
    ...appConfig.brand.colors,
    primary: projectData.theme.primary,
    accent: appConfig.brand.colors.accent,
  },
});
document.documentElement.style.setProperty("--gold", projectData.theme.primary);
document.documentElement.style.setProperty("--black", projectData.theme.secondary);

const app = <StrictMode><AppShell><HomePage /></AppShell></StrictMode>;
const container = document.getElementById("root");

// Em produção o HTML já chega pré-renderizado (scripts/prerender.js); no modo dev o root está vazio.
if (container.hasChildNodes()) hydrateRoot(container, app);
else createRoot(container).render(app);
