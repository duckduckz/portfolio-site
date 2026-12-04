import { contactContent, contactEndpoint } from '@/data/contact';

import { assets } from '@/lib/assets';

import { PageHeading } from '@/components/ui/PageHeading';

import { Illustration } from '@/components/ui/Illustration';

import { ContactForm } from '../components/ContactForm';

import { ContactInformation } from '../components/ContactInformation';

import styles from './ContactPage.module.css';

export function ContactPage() {
    return (
        <div className={styles.page}>
            <div className={styles.introduction}>
                <PageHeading
                    sectionLabel={contactContent.sectionLabel}
                    title={contactContent.title}
                    headingLevel={2}
                />

                <p className={styles.introductionText}>{contactContent.introduction}</p>
            </div>

            <div className={styles.contactLayout}>
                <div className={styles.formPanel}>
                    <ContactForm endpoint={contactEndpoint} />
                </div>

                <ContactInformation />

                <div className={styles.artwork}>
                    <Illustration
                        src={assets.illustrations.contactDeveloper}
                        alt="Developer wearing glasses beside a laptop and a sleeping cat"
                        width={1400}
                        height={933}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className={styles.illustration}
                    />
                </div>
            </div>
        </div>
    );
}
