import { render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';

import { ResumeButton } from '@/components/ui/ResumeButton';

describe('ResumeButton', () => {
    it('disables the action when the resume is unavailable', () => {
        render(<ResumeButton />);

        expect(
            screen.getByRole('button', {
                name: 'Resume (not available yet)',
            }),
        ).toBeDisabled();

        expect(screen.queryByRole('link')).not.toBeInTheDocument();
    });

    it('renders a download link when the resume is configured', () => {
        const resumeUrl = '/assets/documents/resume.pdf';

        render(<ResumeButton resumeUrl={resumeUrl} />);

        const link = screen.getByRole('link', {
            name: 'Resume',
        });

        expect(link).toHaveAttribute('href', resumeUrl);

        expect(link).toHaveAttribute('download');
    });
});
