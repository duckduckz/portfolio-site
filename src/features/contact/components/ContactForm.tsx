import { useId, useState } from 'react';

import type { FormEvent } from 'react';

import { ArrowRight } from 'lucide-react';

import { contactContent, contactLimits } from '@/data/contact';

import type {
    ContactErrors,
    ContactField,
    ContactMessage,
    ContactSubmissionState,
} from '@/types/contact';

import { sendContactMessage } from '../services/contactService';

import { validateContact } from '../utils/validateContact';

import styles from '../pages/ContactPage.module.css';

interface ContactFormProps {
    readonly endpoint: string | undefined;
}

const initialValues: ContactMessage = {
    name: '',
    email: '',
    message: '',
};

export function ContactForm({ endpoint }: ContactFormProps) {
    const formId = useId();

    const [values, setValues] = useState<ContactMessage>(initialValues);

    const [errors, setErrors] = useState<ContactErrors>({});

    const [submission, setSubmission] = useState<ContactSubmissionState>({
        status: 'idle',
    });

    const isSending = submission.status === 'sending';

    function updateField(field: ContactField, value: string) {
        setValues((previous) => ({
            ...previous,
            [field]: value,
        }));

        setErrors((previous) => {
            const next = { ...previous };

            delete next[field];

            return next;
        });

        if (submission.status === 'success' || submission.status === 'error') {
            setSubmission({
                status: 'idle',
            });
        }
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!endpoint || isSending) {
            return;
        }

        const form = event.currentTarget;

        const validationErrors = validateContact(values);

        setErrors(validationErrors);

        setSubmission({
            status: 'idle',
        });

        const invalidFields = Object.keys(validationErrors);

        if (invalidFields.length > 0) {
            const firstInvalidField = form.elements.namedItem(invalidFields[0]!);

            if (firstInvalidField instanceof HTMLElement) {
                firstInvalidField.focus();
            }

            return;
        }

        const formData = new FormData(form);

        const honeypot = String(formData.get('_gotcha') ?? '');

        setSubmission({
            status: 'sending',
        });

        const result = await sendContactMessage(endpoint, values, honeypot);

        if (result.ok) {
            setValues(initialValues);

            setErrors({});

            setSubmission({
                status: 'success',

                message: 'Thank you. Your message has been submitted.',
            });

            return;
        }

        setSubmission({
            status: 'error',

            message: result.message,
        });
    }

    return (
        <form
            className={styles.form}
            aria-label="Contact form"
            aria-busy={isSending}
            aria-describedby={`${formId}-privacy`}
            noValidate
            onSubmit={handleSubmit}
        >
            <fieldset className={styles.formFields} disabled={isSending}>
                <div className={styles.field}>
                    <label htmlFor={`${formId}-name`} className={styles.fieldLabel}>
                        Name
                    </label>

                    <input
                        id={`${formId}-name`}
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your name"
                        className={styles.input}
                        value={values.name}
                        maxLength={contactLimits.name}
                        required
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? `${formId}-name-error` : undefined}
                        onChange={(event) => {
                            updateField('name', event.target.value);
                        }}
                    />

                    {errors.name && (
                        <p id={`${formId}-name-error`} className={styles.fieldError}>
                            {errors.name}
                        </p>
                    )}
                </div>

                <div className={styles.field}>
                    <label htmlFor={`${formId}-email`} className={styles.fieldLabel}>
                        Email
                    </label>

                    <input
                        id={`${formId}-email`}
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="your.email@example.com"
                        className={styles.input}
                        value={values.email}
                        maxLength={contactLimits.email}
                        required
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? `${formId}-email-error` : undefined}
                        onChange={(event) => {
                            updateField('email', event.target.value);
                        }}
                    />

                    {errors.email && (
                        <p id={`${formId}-email-error`} className={styles.fieldError}>
                            {errors.email}
                        </p>
                    )}
                </div>

                <div className={styles.field}>
                    <label htmlFor={`${formId}-message`} className={styles.fieldLabel}>
                        Message
                    </label>

                    <textarea
                        id={`${formId}-message`}
                        name="message"
                        placeholder="Write your message..."
                        className={styles.textarea}
                        value={values.message}
                        maxLength={contactLimits.message}
                        rows={5}
                        required
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? `${formId}-message-error` : undefined}
                        onChange={(event) => {
                            updateField('message', event.target.value);
                        }}
                    />

                    {errors.message && (
                        <p id={`${formId}-message-error`} className={styles.fieldError}>
                            {errors.message}
                        </p>
                    )}
                </div>

                <div hidden>
                    <label htmlFor={`${formId}-gotcha`}>Leave this field empty</label>

                    <input
                        id={`${formId}-gotcha`}
                        type="text"
                        name="_gotcha"
                        autoComplete="off"
                        tabIndex={-1}
                    />
                </div>
            </fieldset>

            {Object.keys(errors).length > 0 && (
                <p role="alert" className={styles.feedback} data-kind="error">
                    Please check the highlighted fields.
                </p>
            )}

            <button type="submit" className={styles.submitButton} disabled={isSending || !endpoint}>
                <span>{isSending ? 'Sending...' : 'Send Message'}</span>

                <ArrowRight size={21} strokeWidth={1.7} aria-hidden="true" />
            </button>

            {!endpoint && (
                <p className={styles.feedback}>
                    The contact form is currently unavailable. Please use the email link instead.
                </p>
            )}

            {submission.status === 'success' && (
                <p role="status" className={styles.feedback} data-kind="success">
                    {submission.message}
                </p>
            )}

            {submission.status === 'error' && (
                <p role="alert" className={styles.feedback} data-kind="error">
                    {submission.message}
                </p>
            )}

            <p id={`${formId}-privacy`} className={styles.privacyNotice}>
                {endpoint
                    ? contactContent.privacyNotice
                    : 'You can contact me directly using the email address provided.'}
            </p>
        </form>
    );
}
