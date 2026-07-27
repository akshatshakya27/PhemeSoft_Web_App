import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const redirectTarget = new URLSearchParams(window.location.search).get("redirect");

if (redirectTarget) {
	window.history.replaceState({}, "", redirectTarget);
}

createRoot(document.getElementById("root")!).render(<App />);
