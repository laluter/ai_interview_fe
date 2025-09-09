import React from "react";
import ReactDOM from "react-dom/client";
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./index.css";  
import App from './App.jsx';
import attachMock from "./mocks/mockServer";


if (import.meta.env.MODE !== "production" && !window.__MOCK_ATTACHED__) {
  attachMock();
  window.__MOCK_ATTACHED__ = true;
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

async function enableMocksIfNeeded() {
  if (import.meta.env.VITE_USE_MOCK === "true") {
    const { default: attachMock } = await import("./mocks/mockServer.js");
    attachMock();
    console.log("%c Mock API enabled ", "background: #000; color: #0f0");
  }
}

enableMocksIfNeeded().then(() => {
  createRoot(document.getElementById("root")).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
});

if (import.meta.env.VITE_USE_MOCK === "true") {
  const { default: attachMock } = await import("./mocks/mockServer.js");
  attachMock();
}
