import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { ContactMessage } from '@/types/contact';

import { sendContactMessage } from './contactService';

const endpoint = 'https://formspree.io/f/example123';

const message: ContactMessage = {
    name: 'Example Visitor',

    email: 'visitor@example.com',

    message: 'I would like to discuss a project opportunity.',
};

const fetchMock = vi.fn<typeof fetch>();

describe('sendContactMessage', () => {
    beforeEach(() => {
        fetchMock.mockReset();

        vi.stubGlobal('fetch', fetchMock);
    });

    afterEach(() => {
        vi.unstubAllGlobals();

        vi.useRealTimers();
    });

    it('submits the configured contact message', async () => {
        fetchMock.mockResolvedValue(
            new Response(null, {
                status: 200,
            }),
        );

        const result = await sendContactMessage(endpoint, message);

        expect(result).toEqual({
            ok: true,
        });

        expect(fetchMock).toHaveBeenCalledTimes(1);

        const [requestUrl, options] = fetchMock.mock.calls[0]!;

        expect(requestUrl).toBe(endpoint);

        expect(options?.method).toBe('POST');

        expect(options?.headers).toEqual({
            Accept: 'application/json',
        });

        const body = options?.body;

        expect(body).toBeInstanceOf(FormData);

        if (!(body instanceof FormData)) {
            throw new Error('expected FormData request body');
        }

        expect(body.get('name')).toBe(message.name);

        expect(body.get('email')).toBe(message.email);

        expect(body.get('message')).toBe(message.message);

        expect(body.get('_gotcha')).toBe('');
    });

    it('normalizes submitted values', async () => {
        fetchMock.mockResolvedValue(
            new Response(null, {
                status: 200,
            }),
        );

        await sendContactMessage(endpoint, {
            name: '  Example Visitor  ',

            email: '  visitor@example.com  ',

            message: '  Hello.  ',
        });

        const body = fetchMock.mock.calls[0]?.[1]?.body;

        if (!(body instanceof FormData)) {
            throw new Error('expected FormData request body');
        }

        expect(body.get('name')).toBe('Example Visitor');

        expect(body.get('email')).toBe('visitor@example.com');

        expect(body.get('message')).toBe('Hello.');
    });

    it('includes the honeypot value for provider filtering', async () => {
        fetchMock.mockResolvedValue(
            new Response(null, {
                status: 200,
            }),
        );

        await sendContactMessage(endpoint, message, 'unexpected value');

        const body = fetchMock.mock.calls[0]?.[1]?.body;

        if (!(body instanceof FormData)) {
            throw new Error('expected FormData request body');
        }

        expect(body.get('_gotcha')).toBe('unexpected value');
    });

    it('handles a rate-limited submission', async () => {
        fetchMock.mockResolvedValue(
            new Response(null, {
                status: 429,
            }),
        );

        const result = await sendContactMessage(endpoint, message);

        expect(result).toEqual({
            ok: false,

            message: expect.stringContaining('Too many requests'),
        });
    });

    it.each([400, 403, 422, 500, 503])(
        'handles an unsuccessful HTTP response: %s',
        async (status) => {
            fetchMock.mockResolvedValue(
                new Response(null, {
                    status,
                }),
            );

            const result = await sendContactMessage(endpoint, message);

            expect(result).toEqual({
                ok: false,

                message: expect.stringContaining('could not be submitted'),
            });
        },
    );

    it('handles a network failure', async () => {
        fetchMock.mockRejectedValue(new TypeError('Failed to fetch'));

        const result = await sendContactMessage(endpoint, message);

        expect(result).toEqual({
            ok: false,

            message: expect.stringContaining('Unable to confirm submission'),
        });
    });

    it('handles a timed-out request', async () => {
        vi.useFakeTimers();

        fetchMock.mockImplementation((_url, options) => {
            return new Promise<Response>((_resolve, reject) => {
                options?.signal?.addEventListener(
                    'abort',
                    () => {
                        reject(new DOMException('Request aborted', 'AbortError'));
                    },
                    {
                        once: true,
                    },
                );
            });
        });

        const pending = sendContactMessage(endpoint, message);

        await vi.advanceTimersByTimeAsync(15000);

        const result = await pending;

        expect(result).toEqual({
            ok: false,

            message: expect.stringContaining('timed out'),
        });
    });
});
