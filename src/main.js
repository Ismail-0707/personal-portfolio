import React from 'react';
import { createRoot } from 'react-dom/client';
import { createPortfolio } from './portfolio.js';
import './styles.css';
const Portfolio = createPortfolio(React, {photo: './profile.webp', resume: './resume.pdf', contactKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY});
createRoot(document.getElementById('root')).render(React.createElement(Portfolio));
