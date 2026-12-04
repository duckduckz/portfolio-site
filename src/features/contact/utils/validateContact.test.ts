import { describe, expect, it } from 'vitest';

import { contactLimits, getContactEndpoint } from '@/data/contact';

import type { ContactMessage } from '@/types/contact';

import { normalizeContactMessage, validateContact } from './validateContact';

const validMessage: ContactMessage = {
    name: 'Example Visitor',

    email: 'visitor@example.com',

    message: 'I would like to discuss a project opportunity.',
};

describe('normalizeContactMessage', () => {
    it('removes surrounding whitespace', () => {
        expect(
            normalizeContactMessage({
                name: '  Example Visitor  ',

                email: '  visitor@example.com  ',

                message: '  Hello there.  ',
            }),
        ).toEqual({
            name: 'Example Visitor',

            email: 'visitor@example.com',

            message: 'Hello there.',
        });
    });

    it('preserves line breaks inside a message', () => {
        expect(
            normalizeContactMessage({
                ...validMessage,

                message: '  Hello.\n\nThank you.  ',
            }).message,
        ).toBe('Hello.\n\nThank you.');
    });
});

describe('validateContact', () => {
    it('accepts a valid contact message', () => {
        expect(validateContact(validMessage)).toEqual({});
    });

    it('rejects empty fields', () => {
        expect(
            validateContact({
                name: '',
                email: '',
                message: '',
            }),
        ).toEqual({
            name: 'Please enter your name.',

            email: 'Please enter your email address.',

            message: 'Please enter a message.',
        });
    });

    it('rejects whitespace-only fields', () => {
        const errors = validateContact({
            name: '   ',
            email: '   ',
            message: '   ',
        });

        expect(errors.name).toBeDefined();

        expect(errors.email).toBeDefined();

        expect(errors.message).toBeDefined();
    });

    it.each([
        'invalid-email',
        'visitor@',
        '@example.com',
        'visitor@example',
        'visitor name@example.com',
    ])('rejects invalid email addresses: %s', (email) => {
        const errors = validateContact({
            ...validMessage,
            email,
        });

        expect(errors.email).toBeDefined();
    });

    it('rejects names exceeding the maximum length', () => {
        const errors = validateContact({
            ...validMessage,

            name: 'a'.repeat(contactLimits.name + 1),
        });

        expect(errors.name).toBeDefined();
    });

    it('rejects email addresses exceeding the maximum length', () => {
        const errors = validateContact({
            ...validMessage,

            email: `${'a'.repeat(255)}@example.com`,
        });

        expect(errors.email).toBeDefined();
    });

    it('rejects messages exceeding the maximum length', () => {
        const errors = validateContact({
            ...validMessage,

            message: 'a'.repeat(contactLimits.message + 1),
        });

        expect(errors.message).toBeDefined();
    });

    it('accepts values at the maximum supported lengths', () => {
        expect(
            validateContact({
                ...validMessage,

                name: 'a'.repeat(contactLimits.name),

                message: 'a'.repeat(contactLimits.message),
            }),
        ).toEqual({});
    });
});

describe('getContactEndpoint', () => {
    it('constructs the configured form endpoint', () => {
        expect(getContactEndpoint('example123')).toBe('https://formspree.io/f/example123');
    });

    it('normalizes surrounding whitespace', () => {
        expect(getContactEndpoint('  example123  ')).toBe('https://formspree.io/f/example123');
    });

    it.each([undefined, null, '', ' ', 123, 'https://example.com', '../invalid'])(
        'rejects invalid configuration: %s',
        (formId) => {
            expect(getContactEndpoint(formId)).toBeUndefined();
        },
    );
});
