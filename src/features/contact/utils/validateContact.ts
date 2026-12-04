import { contactLimits } from '@/data/contact';

import type {
    ContactErrors,
    ContactMessage,
} from '@/types/contact';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeContactMessage(
    values: ContactMessage,
): ContactMessage {
    return {
        name: values.name.trim(),

        email: values.email.trim(),

        message: values.message.trim(),
    };
}

export function validateContact(
    values: ContactMessage,
): ContactErrors {
    const normalized = normalizeContactMessage(values);

    const errors: ContactErrors = {};

    if (!normalized.name) {
        errors.name = 'Please enter your name.';
    } else if (normalized.name.length > contactLimits.name) {
        errors.name =
            `Name must contain at most ${contactLimits.name} characters.`;
    }

    if (!normalized.email) {
        errors.email = 'Please enter your email address.';
    } else if (
        normalized.email.length > contactLimits.email ||
        !emailPattern.test(normalized.email)
    ) {
        errors.email = 'Please enter a valid email address.';
    }

    if (!normalized.message) {
        errors.message = 'Please enter a message.';
    } else if (
        normalized.message.length > contactLimits.message
    ) {
        errors.message =
            `Message must contain at most ${contactLimits.message} characters.`;
    }

    return errors;
}