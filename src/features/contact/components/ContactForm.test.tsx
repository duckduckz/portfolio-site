import { act, render, screen } from '@testing-library/react';

import userEvent from '@testing-library/user-event';

import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { ContactSubmissionResult } from '@/types/contact';

import { sendContactMessage } from '../services/contactService';

import { ContactForm } from './ContactForm';

vi.mock('../services/contactService', () => ({
    sendContactMessage: vi.fn(),
}));

const endpoint = 'https://formspree.io/f/example123';

const sendMock = vi.mocked(sendContactMessage);

async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
    await user.type(
        screen.getByRole('textbox', {
            name: 'Name',
        }),
        'Example Visitor',
    );

    await user.type(
        screen.getByRole('textbox', {
            name: 'Email',
        }),
        'visitor@example.com',
    );

    await user.type(
        screen.getByRole('textbox', {
            name: 'Message',
        }),
        'I would like to discuss a project opportunity.',
    );
}

describe('ContactForm', () => {
    beforeEach(() => {
        sendMock.mockReset();
    });

    it('renders the three required form fields', () => {
        render(<ContactForm endpoint={endpoint} />);

        for (const name of ['Name', 'Email', 'Message']) {
            expect(
                screen.getByRole('textbox', {
                    name,
                }),
            ).toBeRequired();
        }

        expect(
            screen.getByRole('button', {
                name: 'Send Message',
            }),
        ).toBeEnabled();
    });

    it('disables submission when the endpoint is unavailable', () => {
        render(<ContactForm endpoint={undefined} />);

        expect(
            screen.getByRole('button', {
                name: 'Send Message',
            }),
        ).toBeDisabled();

        expect(screen.getByText(/contact form is currently unavailable/i)).toBeInTheDocument();

        expect(sendMock).not.toHaveBeenCalled();
    });

    it('validates empty fields before submitting', async () => {
        const user = userEvent.setup();

        render(<ContactForm endpoint={endpoint} />);

        await user.click(
            screen.getByRole('button', {
                name: 'Send Message',
            }),
        );

        expect(screen.getByText('Please enter your name.')).toBeInTheDocument();

        expect(screen.getByText('Please enter your email address.')).toBeInTheDocument();

        expect(screen.getByText('Please enter a message.')).toBeInTheDocument();

        expect(
            screen.getByRole('textbox', {
                name: 'Name',
            }),
        ).toHaveFocus();

        expect(sendMock).not.toHaveBeenCalled();
    });

    it('marks invalid email addresses', async () => {
        const user = userEvent.setup();

        render(<ContactForm endpoint={endpoint} />);

        await user.type(
            screen.getByRole('textbox', {
                name: 'Name',
            }),
            'Example Visitor',
        );

        await user.type(
            screen.getByRole('textbox', {
                name: 'Email',
            }),
            'invalid-email',
        );

        await user.type(
            screen.getByRole('textbox', {
                name: 'Message',
            }),
            'Hello there.',
        );

        await user.click(
            screen.getByRole('button', {
                name: 'Send Message',
            }),
        );

        expect(
            screen.getByRole('textbox', {
                name: 'Email',
            }),
        ).toHaveAttribute('aria-invalid', 'true');

        expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument();

        expect(sendMock).not.toHaveBeenCalled();
    });

    it('submits valid form values and clears the fields', async () => {
        const user = userEvent.setup();

        sendMock.mockResolvedValue({
            ok: true,
        });

        render(<ContactForm endpoint={endpoint} />);

        await fillValidForm(user);

        await user.click(
            screen.getByRole('button', {
                name: 'Send Message',
            }),
        );

        expect(sendMock).toHaveBeenCalledWith(
            endpoint,
            {
                name: 'Example Visitor',

                email: 'visitor@example.com',

                message: 'I would like to discuss a project opportunity.',
            },
            '',
        );

        expect(await screen.findByRole('status')).toHaveTextContent(
            'Thank you. Your message has been submitted.',
        );

        for (const name of ['Name', 'Email', 'Message']) {
            expect(
                screen.getByRole('textbox', {
                    name,
                }),
            ).toHaveValue('');
        }
    });

    it('preserves entered values when submission fails', async () => {
        const user = userEvent.setup();

        sendMock.mockResolvedValue({
            ok: false,

            message: 'Unable to confirm submission.',
        });

        render(<ContactForm endpoint={endpoint} />);

        await fillValidForm(user);

        await user.click(
            screen.getByRole('button', {
                name: 'Send Message',
            }),
        );

        expect(await screen.findByRole('alert')).toHaveTextContent('Unable to confirm submission.');

        expect(
            screen.getByRole('textbox', {
                name: 'Name',
            }),
        ).toHaveValue('Example Visitor');

        expect(
            screen.getByRole('textbox', {
                name: 'Email',
            }),
        ).toHaveValue('visitor@example.com');

        expect(
            screen.getByRole('textbox', {
                name: 'Message',
            }),
        ).toHaveValue('I would like to discuss a project opportunity.');

        expect(
            screen.getByRole('button', {
                name: 'Send Message',
            }),
        ).toBeEnabled();
    });

    it('disables the form while submission is pending', async () => {
        const user = userEvent.setup();

        let resolveSubmission!: (result: ContactSubmissionResult) => void;

        sendMock.mockImplementation(() => {
            return new Promise<ContactSubmissionResult>((resolve) => {
                resolveSubmission = resolve;
            });
        });

        render(<ContactForm endpoint={endpoint} />);

        await fillValidForm(user);

        await user.click(
            screen.getByRole('button', {
                name: 'Send Message',
            }),
        );

        expect(
            screen.getByRole('button', {
                name: 'Sending...',
            }),
        ).toBeDisabled();

        expect(
            screen.getByRole('form', {
                name: 'Contact form',
            }),
        ).toHaveAttribute('aria-busy', 'true');

        expect(
            screen.getByRole('textbox', {
                name: 'Message',
            }),
        ).toBeDisabled();

        expect(sendMock).toHaveBeenCalledTimes(1);

        await act(async () => {
            resolveSubmission({
                ok: true,
            });
        });

        expect(
            screen.getByRole('button', {
                name: 'Send Message',
            }),
        ).toBeEnabled();

        expect(screen.getByRole('status')).toHaveTextContent('Your message has been submitted.');
    });
});
