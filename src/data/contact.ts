export const contactContent = {
    sectionLabel: '05 / CONTACT',

    title: 'Contact Me.',

    introduction:
        'Feel free to reach out for collaboration, opportunities or just a technical discussion.',

    privacyNotice:
        'Your name, email and message are processed by Formspree and used to respond to your enquiry. Please do not include sensitive information.',
} as const;

export const contactLimits = {
    name: 100,

    email: 254,

    message: 3000,
} as const;

export function getContactEndpoint(
    formId: unknown,
): string | undefined {
    if (typeof formId !== 'string') {
        return undefined;
    }

    const normalizedId = formId.trim();

    // accept only a valid form identifier
    if (!/^[a-zA-Z0-9]+$/.test(normalizedId)) {
        return undefined;
    }

    return `https://formspree.io/f/${normalizedId}`;
}

export const contactEndpoint = getContactEndpoint(
    import.meta.env.VITE_CONTACT_FORM_ID,
);