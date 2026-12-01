import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import '@fontsource-variable/inter';

import App from '@/app/App';

import '@/styles/tokens.css';
import '@/styles/reset.css';
import '@/styles/typography.css';
import '@/styles/global.css';
import '@/styles/utilities.css';
import '@/styles/animations.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
    throw new Error('Root element was not found.');
}

createRoot(rootElement).render(
    <StrictMode>
        <App />
    </StrictMode>,
);
