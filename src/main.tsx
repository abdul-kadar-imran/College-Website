import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

console.log("main.tsx loaded"); // ✅ confirms JS is loaded

const rootElement = document.getElementById('root');
console.log("root element:", rootElement); // ✅ confirms DOM exists

if (!rootElement) {
  console.error("Root element not found!");
} else {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
