import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import '@fontsource-variable/inter';

import App from '@/app/App';

import '@/styles/tokens.css';
import '@/styles/typography.css';
import '@/styles/global.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
    throw new Error('Root element was not found.');
}

createRoot(rootElement).render(
    <StrictMode>
        <App />
    </StrictMode>,
);
