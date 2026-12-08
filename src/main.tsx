import { hydrate, render } from "preact";
import App from "./index";

const root = document.getElementById("root")!;
if (root.firstElementChild) {
  hydrate(<App />, root);
} else {
  render(<App />, root);
}

if (import.meta.env.PROD && "serviceWorker" in navigator) {
  navigator.serviceWorker.register("/sw.js").catch(console.error);
}
