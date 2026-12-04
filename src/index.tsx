import "./global.css";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";

const rootDiv = document.getElementById("root");
if (!rootDiv) {
  throw new Error("Root element not found");
}

const reactRoot = ReactDOM.createRoot(rootDiv);

reactRoot.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
