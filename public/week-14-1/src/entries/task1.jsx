import React from 'react';
import { createRoot } from 'react-dom/client';
import App from '../components/Portfolio.jsx';
createRoot(document.getElementById('root')).render(<App commitCount={3} />);
