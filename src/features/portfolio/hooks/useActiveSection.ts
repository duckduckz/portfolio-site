import { useEffect, useState } from 'react';

import { useLocation } from 'react-router';

import { getRouteSection, routes, sectionIds } from '@/app/routes';

import type { NavigationId } from '@/types/navigation';

interface ActiveSectionSnapshot {
    readonly locationKey: string;
    readonly section: NavigationId;
}

export function useActiveSection(): NavigationId | null {
    const location = useLocation();

    const [snapshot, setSnapshot] = useState<ActiveSectionSnapshot | null>(null);

    const routeSection = getRouteSection(location.pathname, location.hash);

    const pathname = location.pathname;
    const locationKey = location.key;

    useEffect(() => {
        if (pathname !== routes.home) {
            return;
        }

        let frameId: number | null = null;

        function updateActiveSection() {
            frameId = null;

            const header = document.querySelector<HTMLElement>('[data-site-header]');

            const headerBottom = header?.getBoundingClientRect().bottom ?? 0;

            const activationLine = headerBottom + 32;

            let currentSection: NavigationId = 'home';
            let foundSection = false;

            for (const id of sectionIds) {
                const section = document.getElementById(id);

                if (!section) {
                    continue;
                }

                const bounds = section.getBoundingClientRect();

                if (bounds.height <= 0) {
                    continue;
                }

                foundSection = true;

                if (bounds.top <= activationLine) {
                    currentSection = id;
                }
            }

            if (!foundSection) {
                return;
            }

            const documentHeight = document.documentElement.scrollHeight;

            const scrollPosition = window.scrollY + window.innerHeight;

            const isAtBottom = window.scrollY > 0 && scrollPosition >= documentHeight - 4;

            const contactSection = document.getElementById('contact');

            if (
                isAtBottom &&
                contactSection &&
                contactSection.getBoundingClientRect().top < window.innerHeight
            ) {
                currentSection = 'contact';
            }

            setSnapshot((previous) => {
                if (previous?.locationKey === locationKey && previous.section === currentSection) {
                    return previous;
                }

                return {
                    locationKey,
                    section: currentSection,
                };
            });
        }

        function scheduleUpdate() {
            if (frameId !== null) {
                return;
            }

            frameId = window.requestAnimationFrame(updateActiveSection);
        }

        window.addEventListener('scroll', scheduleUpdate, { passive: true });

        window.addEventListener('resize', scheduleUpdate);

        const observer =
            typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleUpdate) : null;

        for (const id of sectionIds) {
            const section = document.getElementById(id);

            if (section) {
                observer?.observe(section);
            }
        }

        scheduleUpdate();

        return () => {
            window.removeEventListener('scroll', scheduleUpdate);

            window.removeEventListener('resize', scheduleUpdate);

            observer?.disconnect();

            if (frameId !== null) {
                window.cancelAnimationFrame(frameId);
            }
        };
    }, [pathname, locationKey]);

    if (pathname !== routes.home) {
        return routeSection;
    }

    if (snapshot?.locationKey === locationKey) {
        return snapshot.section;
    }

    return routeSection;
}
