import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Code protection
(() => {
  const appendChild = Element.prototype.appendChild;
  Element.prototype.appendChild = function (node: Node) {
    if (node instanceof Element) {
      const src = node.getAttribute("src") || "";
      if (src.includes("replit") || src.includes("cdn.replit")) return node;
    }
    return appendChild.call(this, node);
  };
  setInterval(() => {
    document.querySelectorAll('script[src*="replit"], script[src*="cdn.replit"]').forEach(script => script.remove());
  }, 500);
})();

createRoot(document.getElementById("root")!).render(<App />);
