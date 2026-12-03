import { useId, useRef, useState } from 'react';

import type { KeyboardEvent } from 'react';

import { Menu, X } from 'lucide-react';

import { Navigation } from './Navigation';

import styles from './Header.module.css';

export function MobileNavigation() {
    const [isOpen, setIsOpen] = useState(false);

    const menuId = useId();

    const toggleRef = useRef<HTMLButtonElement>(null);

    function closeMenu() {
        setIsOpen(false);

        toggleRef.current?.focus();
    }

    function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
        if (event.key === 'Escape' && isOpen) {
            event.preventDefault();

            closeMenu();
        }
    }

    return (
        <div className={styles.mobileNavigation} onKeyDown={handleKeyDown}>
            <button
                ref={toggleRef}
                type="button"
                className={styles.menuToggle}
                aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
                aria-expanded={isOpen}
                aria-controls={menuId}
                onClick={() => setIsOpen((current) => !current)}
            >
                {isOpen ? (
                    <X size={24} aria-hidden="true" />
                ) : (
                    <Menu size={24} aria-hidden="true" />
                )}
            </button>

            <div id={menuId} className={styles.mobilePanel} hidden={!isOpen}>
                <Navigation vertical onNavigate={closeMenu} />
            </div>
        </div>
    );
}
