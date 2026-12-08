import { renderToString } from "preact-render-to-string";
import App from "./components/app";

export function renderPage() {
  return renderToString(<App />);
}
