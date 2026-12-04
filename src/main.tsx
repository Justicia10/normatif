import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import "@fontsource/nunito/600.css";
import "@fontsource/nunito/700.css";
import "@fontsource/nunito/800.css";
import "@fontsource/nunito/900.css";
import "./styles/tokens.css";
import "./styles/global.css";
import "./styles/components.css";
import "./styles/pages.css";
import "./styles/motion.css";
import "./styles/theme.css";
import "./styles/print.css";
import { App } from "./app/App";
import { SessionProvider } from "./state/SessionContext";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* HashRouter: pages keep working after a refresh on static hosting such as GitHub Pages. */}
    <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <SessionProvider>
        <App />
      </SessionProvider>
    </HashRouter>
  </StrictMode>,
);
