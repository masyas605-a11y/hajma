import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import HajmaApp from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HajmaApp />
  </StrictMode>
);
