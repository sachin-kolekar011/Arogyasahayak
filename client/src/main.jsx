import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css'; // Import your Tailwind CSS and global styles
// import './../public/assets/styles/global.css'; // or './styles/global.css'

// This ensures Font Awesome is loaded if you installed it via npm
import '@fortawesome/fontawesome-free/css/all.min.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);