import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App.jsx'

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <BrowserRouter basename="/classical-music-themed-escape-room">
      <App />
    </BrowserRouter>
  </React.StrictMode>
);