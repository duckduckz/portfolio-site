import type {
    ContactMessage,
    ContactSubmissionResult,
} from '@/types/contact';

import { normalizeContactMessage } from '../utils/validateContact';

const requestTimeout = 15000;

export async function sendContactMessage(
    endpoint: string,
    values: ContactMessage,
    honeypot = '',
): Promise<ContactSubmissionResult> {
    const normalized = normalizeContactMessage(values);

    const formData = new FormData();

    formData.set('name', normalized.name);

    formData.set('email', normalized.email);

    formData.set('message', normalized.message);

    formData.set('_gotcha', honeypot);

    const controller = new AbortController();

    const timeout = setTimeout(() => {
        controller.abort();
    }, requestTimeout);

    try {
        const response = await fetch(endpoint, {
            method: 'POST',

            headers: {
                Accept: 'application/json',
            },

            body: formData,

            signal: controller.signal,

            redirect: 'error',
        });

        if (response.status === 429) {
            return {
                ok: false,

                message:
                    'Too many requests. Please try again later or contact me directly by email.',
            };
        }

        if (!response.ok) {
            return {
                ok: false,

                message:
                    'Your message could not be submitted. Please try again or contact me directly by email.',
            };
        }

        return {
            ok: true,
        };
    } catch {
        if (controller.signal.aborted) {
            return {
                ok: false,

                message:
                    'The request timed out. Submission could not be confirmed. Please try again later.',
            };
        }

        return {
            ok: false,

            message:
                'Unable to confirm submission. Please check your connection or contact me directly by email.',
        };
    } finally {
        clearTimeout(timeout);
    }
}