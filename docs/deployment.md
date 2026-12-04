## Contact form configuration

The portfolio uses Formspree for contact message delivery.

Configure the following public build-time environment
variable:

`VITE_CONTACT_FORM_ID`

The value must contain only the configured Formspree
form identifier.

If the identifier is absent, the contact form disables
submission while retaining direct contact links.

Production deployment must provide the variable before
the Vite build is executed.

Do not place SMTP credentials, API secrets or private
tokens in Vite environment variables.

Configure spam protection and verify email delivery
after deploying the website.

## Resume document

The public resume is available at:

`/assets/documents/resume.pdf`

The approved public PDF must exist before building
the production application.

Never include confidential documents in the public
asset directory.